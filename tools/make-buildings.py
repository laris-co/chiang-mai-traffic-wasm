"""Building outlines and heights -> web/buildings.bin, the small file the page reads.

  uv run --no-project --with shapely --with numpy --with rasterio python -I tools/make-buildings.py raw/ web/buildings.bin 18.750 98.936 18.850 99.037

Reads  raw/overture.geojson   outlines from Overture Maps (they come from OpenStreetMap, Google Open Buildings and Microsoft)
       raw/heights.npy, .json heights from Google Open Buildings 2.5D Temporal (heights.py)
       raw/nature.json        the grounds of temples and other places of worship, from OpenStreetMap (cut-osm.py)

Height of a building: the one Overture gives; else its floors times 3.2 m; else the middle value of Google's height raster
inside its outline; else, where none of these exists, 4.5 m, and it is marked as assumed.

The file: "CMB1", u32 number of buildings, u32 number of corners, then numbers of 7 bits a byte (LEB128, little end first),
signed ones folded (0, -1, 1, -2, ... -> 0, 1, 2, 3, ...). All lengths in decimetres; x is east and z south of the middle of the old city.
  dx, dz        first corner, from the first corner of the building before it (signed)
  corners       3 or more
  height * 4 + flags   1 = a place of worship, 2 = the height is assumed
  dx, dz        to every next corner (signed)"""
import collections, json, math, os, sys
import numpy as np
from rasterio.features import rasterize
from rasterio.transform import from_origin
from rasterio.warp import transform
from shapely.geometry import Polygon, box, shape
from shapely.strtree import STRtree

raw, out = sys.argv[1:3]
S, W, N, E = map(float, sys.argv[3:7])
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-city.py
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
SMALLEST, SURE, FLOOR, LOW, HIGH, NONE = 20, 0.7, 3.2, 2.5, 120, 4.5   # m2, confidence of Google's outlines, metres
metres = lambda lon, lat: ((lon - LON) * KX, (LAT - lat) * KZ)

# ---------- outlines
frame = box(*metres(W, N), *metres(E, S))
grounds = [Polygon([metres(p["lon"], p["lat"]) for p in e["geometry"]]).buffer(0)
           for e in json.load(open(os.path.join(raw, "nature.json")))["elements"]
           if e["type"] == "way" and len(e["geometry"]) > 3 and (e["tags"].get("amenity") == "place_of_worship" or e["tags"].get("landuse") == "religious")]
tree, rows, why = STRtree(grounds), [], collections.Counter()
for f in json.load(open(os.path.join(raw, "overture.geojson")))["features"]:
    p, g = f["properties"], shape(f["geometry"])
    source = p["sources"][0]
    if p.get("is_underground"): why["underground"] += 1; continue
    if (source.get("confidence") or 1) < SURE: why["not sure"] += 1; continue
    for part in [g] if g.geom_type == "Polygon" else g.geoms:
        poly = Polygon([metres(*c[:2]) for c in part.exterior.coords])
        if not poly.is_valid: poly = poly.buffer(0)
        if poly.geom_type != "Polygon" or poly.area < SMALLEST: why["too small"] += 1; continue
        poly = poly.simplify(0.4)
        middle = poly.centroid
        if not frame.contains(middle): why["outside"] += 1; continue
        holy = p.get("subtype") == "religious" or p.get("class") in ("temple", "church", "chapel", "mosque", "shrine", "pagoda")
        holy = holy or any(grounds[k].contains(middle) for k in tree.query(middle))
        given = p.get("height") or (p.get("num_floors") or 0) * FLOOR
        rows.append({"poly": poly, "lonlat": part.exterior.coords, "holy": holy, "h": given, "from": source["dataset"]})

# ---------- heights: every outline is painted on the raster's grid with its own number, then the values under each number are taken
info, (height, sure) = json.load(open(os.path.join(raw, "heights.json"))), np.load(os.path.join(raw, "heights.npy"))
lon, lat, ends = [], [], [0]
for r in rows:
    for c in r["lonlat"]: lon.append(c[0]); lat.append(c[1])
    ends.append(len(lon))
x, y = map(np.array, transform("EPSG:4326", info["crs"], lon, lat))
grid = from_origin(info["left"], info["top"], info["step"], info["step"])
paint = rasterize([({"type": "Polygon", "coordinates": [list(zip(x[a:b], y[a:b]))]}, k + 1) for k, (a, b) in enumerate(zip(ends, ends[1:]))],
                  out_shape=height.shape, transform=grid, fill=0, dtype="int32")
use = (paint > 0) & (sure > 0.4) & (height > 0)
order = np.argsort(paint[use], kind="stable")
who, val = paint[use][order], height[use][order]
starts = np.flatnonzero(np.r_[True, who[1:] != who[:-1]])
measured = {int(who[s]) - 1: float(np.median(v)) for s, v in zip(starts, np.split(val, starts[1:]))}
kinds = collections.Counter()
for k, r in enumerate(rows):
    r["assumed"] = False
    if r["h"]: kinds["given or floors"] += 1
    elif k in measured: r["h"] = measured[k]; kinds["raster"] += 1
    else: r["h"] = NONE; r["assumed"] = True; kinds["assumed"] += 1
    r["h"] = min(max(r["h"], LOW), HIGH)

# ---------- the file, along strips of 250 m so that one building's corner is near the last one's
def put(buf, v):
    while v > 127: buf.append(v & 127 | 128); v >>= 7
    buf.append(v)
fold = lambda v: v * 2 if v >= 0 else -v * 2 - 1
data, px, pz, corners, n = bytearray(), 0, 0, 0, 0
def place(r):
    x, z = r["poly"].exterior.coords[0]
    strip = math.floor(z / 250)
    return strip, x if strip % 2 else -x
for r in sorted(rows, key=place):
    pts = []
    for a, b in r["poly"].exterior.coords[:-1]:
        q = (round(a * 10), round(b * 10))
        if not pts or q != pts[-1]: pts.append(q)
    if pts[0] == pts[-1]: pts.pop()
    if len(pts) < 3: continue
    put(data, fold(pts[0][0] - px)); put(data, fold(pts[0][1] - pz))
    put(data, len(pts)); put(data, round(r["h"] * 10) * 4 + (1 if r["holy"] else 0) + (2 if r["assumed"] else 0))
    for (a, b), (c, d) in zip(pts, pts[1:]): put(data, fold(c - a)); put(data, fold(d - b))
    (px, pz), corners, n = pts[0], corners + len(pts), n + 1
with open(out, "wb") as f: f.write(b"CMB1" + n.to_bytes(4, "little") + corners.to_bytes(4, "little") + data)

h = sorted(r["h"] for r in rows)
print("buildings", n, "corners", corners, "bytes", os.path.getsize(out), "places of worship", sum(r["holy"] for r in rows))
print("outlines from", dict(collections.Counter(r["from"] for r in rows)), "left out", dict(why))
print("height from", dict(kinds), "median %.1f  90%% %.1f  99%% %.1f  highest %.1f m" % (h[len(h) // 2], h[int(len(h) * .9)], h[int(len(h) * .99)], h[-1]))
