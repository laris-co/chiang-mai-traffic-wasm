"""Read the building heights of one area out of Google's Open Buildings 2.5D Temporal set (year 2023), straight from the public
bucket: only the part of the four or so tiles that covers the area is fetched, at one value every 2 metres.

  uv run --no-project --with rasterio --with numpy python -I tools/heights.py 18.750 98.936 18.850 99.037 raw/

The four numbers are south, west, north, east. Writes raw/heights.npy (height in metres, presence 0 to 1) and raw/heights.json
(where its corner lies). Data: https://sites.research.google/gr/open-buildings/temporal/ , CC BY 4.0 or ODbL, as you prefer.

The tile list below is the one of UTM zone 47 north (EPSG:32647), which holds northern Thailand. Another place needs the
list of its own zone: gs://open-buildings-temporal-data/v1/manifests/"""
import json, os, sys, urllib.request
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds

S, W, N, E = map(float, sys.argv[1:5])
out = sys.argv[5]
BUCKET, LIST, CRS, STEP = "https://storage.googleapis.com/", "open-buildings-temporal-data/v1/manifests/31_EPSG_32647_2023_06_30.json", "EPSG:32647", 2.0

x0, y0, x1, y1 = transform_bounds("EPSG:4326", CRS, W, S, E, N)
x0, y0, x1, y1 = np.floor(x0 / STEP) * STEP, np.floor(y0 / STEP) * STEP, np.ceil(x1 / STEP) * STEP, np.ceil(y1 / STEP) * STEP
grid = np.zeros((2, int((y1 - y0) / STEP), int((x1 - x0) / STEP)), "f4")

tiles = json.load(urllib.request.urlopen(BUCKET + LIST))
read = []
for tile in tiles["tilesets"][0]["sources"]:
    t, d = tile["affineTransform"], tile["dimensions"]
    left, top = t["translateX"], t["translateY"]
    right, bottom = left + d["width"] * t["scaleX"], top + d["height"] * t["scaleY"]
    a, b, c, e = max(left, x0), max(bottom, y0), min(right, x1), min(top, y1)
    if a >= c or b >= e:
        continue
    url = (tiles["uriPrefix"] + tile["uris"][0]).replace("gs://", BUCKET)
    with rasterio.open("/vsicurl/" + url) as r:
        shape = (2, round((e - b) / STEP), round((c - a) / STEP))
        # bands: 1 how many buildings, 2 height, 3 how sure it is that a building stands here
        part = r.read((2, 3), window=from_bounds(a, b, c, e, r.transform), out_shape=shape, resampling=Resampling.nearest)
    row, col = round((y1 - e) / STEP), round((a - x0) / STEP)
    grid[:, row:row + shape[1], col:col + shape[2]] = np.where(np.isfinite(part) & (part > -90), part, 0)
    read.append(url.split("/")[-2] + "/" + url.split("/")[-1])
    print(read[-1], part.shape, flush=True)

os.makedirs(out, exist_ok=True)
np.save(os.path.join(out, "heights.npy"), grid)
with open(os.path.join(out, "heights.json"), "w") as f:
    json.dump({"crs": CRS, "left": float(x0), "top": float(y1), "step": STEP, "tiles": read, "year": 2023}, f, indent=1)
sure = grid[1] > 0.5
print("built-up share %.3f" % sure.mean(), "height there, median / 90% / 99% / highest:", np.percentile(grid[0][sure], [50, 90, 99, 100]).round(1).tolist())
