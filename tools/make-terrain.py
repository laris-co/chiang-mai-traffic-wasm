"""The real ground around the city map, as far as the live sky reaches (460 km): plugins/satellite/terrain.bin.gz and terrain.json
(the heights), ground.jpg and ground-small.jpg (the satellite picture that lies on them, and a smaller one for phones).

  uv run --no-project --with rasterio --with numpy --with pillow python -I tools/make-terrain.py raw/ web/city.json plugins/satellite/

The colours come from the pictures of make-satellite.py, so that runs first, with raw/satellite/ as its folder. After that this needs
some 200 MB from the network, and keeps them in raw/terrain/. "heights" or "picture" as a last word makes only that half.

One grid carries everything: RAYS lines run out from the middle of the old city, RINGS rings lie across them. Ring 0 is the border of
the city map itself, a rectangle; from there on the rings grow rounder and wider, and the last one is a circle of 460 km. A cell is as
wide as it is long and grows with the distance: 50 m beside the city, 170 m at 20 km, 500 m at 60 km, 3.8 km at the rim. So one mesh
and one picture are enough, without a seam anywhere, and the hole for the city has the right shape by itself.

(Two axes that both stretch by a sinh would be simpler to write down. But north, south, east and west of the city their cells are
slivers, and so are the pixels of the picture: 200 km out more than forty times as long as wide. Measured with as many points, that
surface is 1.3 to 1.6 times as far off the true one, at every distance.)"""
import gzip, io, json, math, os, sys, time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import rasterio
from PIL import Image
from rasterio.windows import Window

raw, city, out = sys.argv[1:4]; parts = sys.argv[4:] or ["heights", "picture"]
os.makedirs(os.path.join(raw, "terrain"), exist_ok=True); os.makedirs(out, exist_ok=True)
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif", GDAL_HTTP_TIMEOUT="60", GDAL_HTTP_MAX_RETRY="5", GDAL_HTTP_RETRY_DELAY="1")
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-city.py
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
X0, Z0, X1, Z1 = json.load(open(city))["box"]   # the city map. It is flat, and so is the airport on it
BASE = 312        # metres above the sea where the map has its height 0: the middle of the runway
REACH = 460000    # metres from the middle to the last ring
SOFT = 1500       # metres from the border of the map until the ground is as high as it really is
RAYS, RINGS = 768, 532   # both can be halved: a phone takes every second one
EASE = 3000       # metres. The rings grow like (distance + EASE): without it they would lie closer together beside the city than the sources can fill
STEP = 0.5        # metres: what a whole number in terrain.bin.gz stands for
CREDIT = "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved"
LIABLE = "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30"
t0 = time.time(); say = lambda text: print(f"{time.time() - t0:5.0f} s  {text}", flush=True)


# ---------- the grid
turn = 2 * math.pi
CORNERS = [math.atan2(Z0, X1), math.atan2(Z1, X1), math.atan2(Z1, X0), math.atan2(Z0, X0) + turn]; CORNERS.append(CORNERS[0] + turn)   # north-east, south-east, south-west, north-west: with x east and z south that is the way a clock goes
def sides(n):   # how many rays each of the four sides gets: even numbers, by the angle it takes up. So a ray meets every corner
    share = np.diff(CORNERS) / turn * n; k = 2 * np.rint(share / 2).astype(int); k[np.argmax(np.abs(share - k))] += n - k.sum(); return [0, *np.cumsum(k).tolist()]
FIRST = sides(RAYS)
def lies(ray, ring):   # where the points of the grid are. ray, ring: arrays that fit together, in whole or broken numbers
    t = np.interp(ray, FIRST, CORNERS); side = np.clip(np.searchsorted(FIRST, ray, "right") - 1, 0, 3); c, s = np.cos(t), np.sin(t)
    edge = np.select([side == 0, side == 1, side == 2], [X1 / np.where(side == 0, c, 1), Z1 / np.where(side == 1, s, 1), X0 / np.where(side == 2, c, 1)], Z0 / np.where(side == 3, s, 1))
    r = (edge + EASE) * ((REACH + EASE) / (edge + EASE)) ** (ring / RINGS) - EASE
    return r * c, r * s


# ---------- the elevation: the Copernicus DEM. Its files at 30 m carry smaller copies of themselves; the 90 m edition has a licence that is not as free
BUCKET = "/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/"
LEVELS = ((30, 30000), (60, 80000), (120, 170000), (240, 463000))   # metres a pixel, and how far to each side it is read
def tile(job):   # the part of a tile of 1 x 1 degree that lies in this window of the whole; None where there is only sea
    lat, lon, metres, (top, left, bottom, right), kind = job; n = 3600 * 30 // metres; name = f"Copernicus_DSM_COG_10_N{lat:02}_00_E{lon:03}_00_"; file = f"{BUCKET}{name}DEM/" + (f"{name}DEM.tif" if kind == "DEM" else f"AUXFILES/{name}WBM.tif")
    r0, c0 = max(0, top - (89 - lat) * n), max(0, left - lon * n); r1, c1 = min(n, bottom - (89 - lat) * n), min(n, right - lon * n)
    if r0 >= r1 or c0 >= c1: return None
    for again in range(4):
        try:
            with rasterio.open(file, **({} if metres == 30 else {"OVERVIEW_LEVEL": int(math.log2(metres // 60))})) as f:
                assert f.shape == (n, n) and f.crs.to_epsg() == 4326; return (89 - lat) * n + r0 - top, lon * n + c0 - left, f.read(1, window=Window(c0, r0, c1 - c0, r1 - r0))
        except rasterio.errors.RasterioError as e:
            if "404" in str(e): return None
            if again == 3: raise
            time.sleep(1 + again)
def level(metres, half):   # one copy, joined: the heights, what is water (1 sea, 2 lake, 3 river), and the longitude and latitude of the first pixel's middle
    n = 3600 * 30 // metres; dy, dx = half / KZ, half / KX; both = []
    top, left, bottom, right = (math.floor((90 - LAT - dy) * n), math.floor((LON - dx) * n), math.ceil((90 - LAT + dy) * n), math.ceil((LON + dx) * n))   # counted in pixels from 90° north and 0° east
    for kind, sea, form in (("DEM", 0, "f4"), ("WBM", 1, "u1")):
        name = os.path.join(raw, "terrain", f"{metres}m-{kind}.npz")
        if not os.path.exists(name):
            a = np.full((bottom - top, right - left), sea, form); got = list(pool.map(tile, [(la, lo, metres, (top, left, bottom, right), kind) for la in range(math.floor(LAT - dy), math.floor(LAT + dy) + 1) for lo in range(math.floor(LON - dx), math.floor(LON + dx) + 1)]))
            for g in got:
                if g: a[g[0]:g[0] + g[2].shape[0], g[1]:g[1] + g[2].shape[1]] = g[2]
            np.savez_compressed(name + ".part.npz", a=a); os.replace(name + ".part.npz", name); say(f"{kind} at {metres} m a pixel: {len(got)} tiles, {sum(g is None for g in got)} of them only sea")
        both.append(np.load(name)["a"])
    more = (metres / 30 - 1) / 2 / 3600   # a pixel of a smaller copy is the mean of several: its middle lies between theirs
    return *both, left / n + more, 90 - top / n - more, 1 / n
def copies(x, z):   # for every place the finest copy that covers it, and where in it
    r = np.hypot(x, z); left = np.ones(x.shape, bool)
    for (metres, half), (a, w, west, north, step) in zip(LEVELS, dem):
        m = left & (r < half - 500) if metres < 240 else left; yield m, a, w, (north - LAT + z[m] / KZ) / step, (LON + x[m] / KX - west) / step; left = left & ~m
def height(x, z):   # metres above the sea
    h = np.zeros(x.shape, "f4")
    for m, a, _, v, u in copies(x, z):
        i, j = np.clip(v.astype(int), 0, a.shape[0] - 2), np.clip(u.astype(int), 0, a.shape[1] - 2); f, g = np.clip(v - i, 0, 1), np.clip(u - j, 0, 1)
        h[m] = (a[i, j] * (1 - g) + a[i, j + 1] * g) * (1 - f) + (a[i + 1, j] * (1 - g) + a[i + 1, j + 1] * g) * f
    return h
def water(x, z):   # is it the sea or a lake? (A river falls, and it is narrower than a cell)
    k = np.zeros(x.shape, bool)
    for m, _, w, v, u in copies(x, z): c = w[np.clip(np.rint(v).astype(int), 0, w.shape[0] - 1), np.clip(np.rint(u).astype(int), 0, w.shape[1] - 1)]; k[m] = (c == 1) | (c == 2)
    return k

def fit(F, q, around):
    """Heights for the ends of the cells (axis 0) from q samples in every cell, so that the surface which is straight between them lies as
    near to all samples as it can. Plain means would round off every ridge twice."""
    n = len(F) // q; u = (np.arange(q) + 0.5) / q; C = F.reshape(n, q, -1); up, down = (np.einsum("nqk,q->nk", C, w) / q for w in (u, 1 - u)); d, o = (u * u).sum() / q, (u * (1 - u)).sum() / q
    m = n if around else n + 1; M, b, i = np.zeros((m, m)), np.zeros((m, C.shape[2])), np.arange(n); j = (i + 1) % m
    M[i, i] += d; M[j, j] += d; M[i, j] += o; M[j, i] += o; b[i] += down; b[j] += up
    return np.linalg.solve(M, b).reshape(m, *F.shape[1:])

def of_cells(a, how):   # from the cells (ring, ray) to the points: of the four cells around each
    p = np.pad(a, ((1, 1), (0, 0)), mode="edge"); return how([p[:-1], p[1:], np.roll(p, 1, 1)[:-1], np.roll(p, 1, 1)[1:]], 0)

if "heights" in parts:
    pool = ThreadPoolExecutor(12); dem = [level(*l) for l in LEVELS]
    q = 6; ray, ring = (np.arange(RAYS * q) + 0.5) / q, (np.arange(RINGS * q) + 0.5) / q; fine, wet = np.empty((RINGS * q, RAYS * q), "f4"), np.empty((RINGS * q, RAYS * q), bool)   # six by six samples in every cell
    for i in range(0, len(ring), 256):
        x, z = lies(ray, ring[i:i + 256, None]); away = np.hypot(np.maximum(np.maximum(X0 - x, x - X1), 0), np.maximum(np.maximum(Z0 - z, z - Z1), 0)); k = np.clip(away / SOFT, 0, 1)
        fine[i:i + 256] = (height(x, z) - BASE) * k * k * (3 - 2 * k); wet[i:i + 256] = water(x, z) & (away > SOFT)   # from the flat map into the real height
    cell = lambda a: a.reshape(RINGS, q, RAYS, q); h = fit(fit(fine, q, False).T, q, True).T
    h = np.clip(h, of_cells(cell(fine).min((1, 3)), np.min), of_cells(cell(fine).max((1, 3)), np.max))   # the best fit swings out beside a cliff
    # Water is level: a point with a lake around it takes the height of the lake, or the shore would pull the water up the hills
    share = of_cells(cell(wet).mean((1, 3)), np.mean); lake = of_cells(cell(fine * wet).mean((1, 3)), np.mean) / np.maximum(share, 1e-9); h = np.where(share > 0.3, lake, h)
    # A summit keeps its height: the point of the grid that is nearest to it is lifted there
    in_cell = cell(fine).transpose(0, 2, 1, 3).reshape(RINGS, RAYS, q * q); high, where = in_cell.max(2), in_cell.argmax(2); p = np.pad(high, ((1, 1), (0, 0)), mode="edge"); top = np.all([high >= np.roll(p, (i, j), (0, 1))[1:-1] for i in (-1, 0, 1) for j in (-1, 0, 1)], 0) & ~cell(wet).any((1, 3))
    i, j = np.nonzero(top); a = i + (where[i, j] // q >= q / 2), (j + (where[i, j] % q >= q / 2)) % RAYS; before = h[a]; np.maximum.at(h, a, high[i, j]); h[0] = 0
    say(f"{RAYS} rays x {RINGS} rings, {np.diff(FIRST).tolist()} on the four sides; {len(i)} summits lifted by {np.mean(high[i, j] - before):.0f} m on the average; {int((share > 0.3).sum())} points on lakes and the sea")
    v = np.rint(h / STEP).astype(int); v[0] = 0
    up, left = np.vstack([v[:1] * 0, v[:-1]]), np.hstack([v[:, :1] * 0, v[:, :-1]]); d = v - ((left + up) >> 1); d = np.where(d < 0, -2 * d - 1, 2 * d).astype("<u2")
    data = (d & 255).astype("u1").tobytes() + (d >> 8).astype("u1").tobytes()
    with open(os.path.join(out, "terrain.bin.gz"), "wb") as f: f.write(gzip.compress(data, 9, mtime=0))
    say(f"terrain.bin.gz: {os.path.getsize(os.path.join(out, 'terrain.bin.gz')):,} bytes; heights from {h.min():.0f} to {h.max():.0f} m over the map")


# ---------- the picture. make-satellite.py has joined hundreds of scenes of Sentinel-2 to three calm, cloudless ones. Their colours are
# taken as they are; what is finer than their pixels comes from the scenes themselves, as far as the grid can show it
W, H = 5120, 3328   # pixels: along the ring (74 m at 60 km) and outwards
MOST = {"ground.jpg": 3_300_000, "ground-small.jpg": 900_000}   # bytes
SUN = (155.3, 44.6)   # where it stood over Chiang Mai when the satellite came by: degrees from north, degrees up (the catalogue says it of every scene)
RELIEF = 1.25       # how strongly the slopes are lit and shaded in the picture. 1 is what the sun does; the rest makes up for what the scenes have too little (see light)
EAST, SOUTH = 1.8, 1.1   # metres: how far the scenes lie beside the map, as make-satellite.py measures it on the runway
BANDS = ("B04", "B03", "B02")   # red, green, blue
S2 = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/"

SHARE = 1 - math.exp(-3.6)
def tone(c):   # from the share of light that the ground sends back to the colours of a screen, 0 to 1: the curve of make-satellite.py
    c = (1 - np.exp(-3.6 * np.maximum(c, 0))) / SHARE; c = np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - 0.055)
    grey = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]; return np.clip(grey + (c - grey) * 1.08, 0, 1)
def shares(name):   # and back
    c = np.asarray(Image.open(os.path.join(out, name)).convert("RGB")).transpose(2, 0, 1) / 255; grey = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]; c = np.clip(grey + (c - grey) / 1.08, 0, 1)
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4); return (-np.log(1 - np.minimum(c, 0.995) * SHARE) / 3.6).astype("f4")

def box(a, r):   # the mean of (2r + 1)² pixels
    m = 2 * r + 1; c = np.pad(a.astype("f8"), [(0, 0)] * (a.ndim - 2) + [(r + 1, r), (r + 1, r)], mode="edge").cumsum(-2).cumsum(-1)
    return ((c[..., m:, m:] - c[..., :-m, m:] - c[..., m:, :-m] + c[..., :-m, :-m]) / m / m).astype("f4")
down = lambda a, k: a.reshape(*a.shape[:-2], a.shape[-2] // k, k, a.shape[-1] // k, k).mean((-3, -1))
up = lambda a, k: np.stack([np.asarray(Image.fromarray(b, "F").resize((b.shape[1] * k, b.shape[0] * k), Image.BICUBIC)) for b in a])
middle = lambda a, r: a[:, a.shape[1] // 2 - r:a.shape[1] // 2 + r, a.shape[2] // 2 - r:a.shape[2] // 2 + r]
smooth = lambda t: (lambda k: k * k * (3 - 2 * k))(np.clip(t, 0, 1))

def scene(name, metres, half=None):
    """The files with the colours of one scene, metres wide a pixel (10, or one of the smaller copies that they carry), as far as half to
    each side of the city. make-satellite.py keeps what it has read, and so does this; only what is missing comes from the network."""
    def band(b):
        ready = os.path.join(raw, "satellite", f"{name}-{b}-{'3' if metres == 160 else '0-part' if metres == 20 else 'no'}.npz"); file = ready if os.path.exists(ready) else os.path.join(raw, "terrain", f"{name}-{b}-{metres}m.npz"); place, day = name.split("_")[1:3]
        if not os.path.exists(file):
            with rasterio.open(f"{S2}{int(place[:2])}/{place[2]}/{place[3:]}/{day[:4]}/{int(day[4:6])}/{name}/{b}.tif", **({} if metres == 10 else {"OVERVIEW_LEVEL": int(math.log2(metres // 20))})) as f:
                w, s, e, n = transform_bounds("EPSG:4326", f.crs, LON - half / KX, LAT - half / KZ, LON + half / KX, LAT + half / KZ); o = f.bounds; part = from_bounds(max(w, o[0]), max(s, o[1]), min(e, o[2]), min(n, o[3]), f.transform).round_offsets().round_lengths()
                np.savez_compressed(file + ".part.npz", data=f.read(1, window=part), lies=np.array(f.window_transform(part)[:6]), crs=f.crs.to_epsg())
            os.replace(file + ".part.npz", file)
        return np.load(file)
    return [band(b) for b in BANDS]

def sharpen(coarse, half, k, rough, scenes):
    """The coarse picture (half: metres from its middle to an edge) with k times as many pixels. Its colours stay as they are on squares of
    rough x rough of its pixels; what is finer comes from the scenes. (Not less than 2 x 2: a JPEG has the colours only that fine.)
    Of several scenes the one that looks most like the coarse picture counts most, so clouds have no say."""
    n = coarse.shape[1]; s = 2 * half / n / k; big = k * rough; base = up(coarse, k); plain = up(down(coarse, rough), big) - base; total, weight = np.zeros((3, n * k, n * k), "f4"), np.zeros((n, n), "f4")
    def one(job):
        f = scene(*job); at, crs = Affine(*f[0]["lies"]), f"EPSG:{f[0]['crs']}"; w, so, e, no = transform_bounds(crs, "EPSG:4326", at.c, at.f - 109800, at.c + 109800, at.f)   # a scene is a square of 109.8 km
        c0, c1 = (int(np.clip(math.floor(((v - LON) * KX - EAST + half) / (s * big)) + m, 0, n // rough)) * rough for v, m in ((w, 0), (e, 1))); r0, r1 = (int(np.clip(math.floor(((LAT - v) * KZ - SOUTH + half) / (s * big)) + m, 0, n // rough)) * rough for v, m in ((no, 0), (so, 1)))
        if c1 - c0 < 8 or r1 - r0 < 8: return None   # it lies outside
        a = np.stack([b["data"] for b in f]).astype("f4") / 1e4; full = (a > 0).all(0)   # the share of the light that the ground sends back
        to = Affine(s / KX, 0, LON + (EAST - half) / KX, 0, -s / KZ, LAT - (SOUTH - half) / KZ) * Affine.translation(c0 * k, r0 * k)
        def warp(b, how): r = np.zeros(((r1 - r0) * k, (c1 - c0) * k), "f4"); reproject(b.astype("f4"), r, src_transform=at, src_crs=crs, dst_transform=to, dst_crs="EPSG:4326", resampling=how); return r
        fine = np.stack([warp(b, Resampling.cubic) for b in a]); whole = box((down(warp(full, Resampling.bilinear), big) > 0.999).astype("f4"), 1) > 0.999; there = np.repeat(np.repeat(whole, rough, 0), rough, 1).astype("f4")
        shown = coarse[:, r0:r1, c0:c1].mean(0); d = (down(fine, k).mean(0) - shown) * there; d = box(d - box(d, 12) / np.maximum(box(there, 12), 1e-3), 1)
        like = np.exp(-3 * (d / (0.004 + 0.05 * shown)) ** 2) * there   # judged by the brightness alone: a cloud is bright in every colour, and the colours of a JPEG are rough
        return (r0, r1, c0, c1), fine - up(down(fine, big), big), like
    for r in pool.map(one, scenes):
        if r is None: continue
        (r0, r1, c0, c1), detail, like = r; place = (slice(None), slice(r0 * k, r1 * k), slice(c0 * k, c1 * k)); total[place] += (detail + plain[place]) * np.repeat(np.repeat(like, k, 0), k, 1); weight[r0:r1, c0:c1] += like
    say(f"{2 * half / 1000:.0f} km at {s:.0f} m a pixel, from {len(scenes)} scenes; no finer detail in {(weight < 0.05).mean():.1%} of it")
    return np.maximum(base + total / np.repeat(np.repeat(np.maximum(weight, 0.05), k, 0), k, 1), 0.3 * base)

def pyramid(a, times):
    copies = [a.astype("f4")]
    for _ in range(times): b = copies[-1]; m = b.shape[1] // 2 * 2; copies.append(down(b[:, :m, :m], 2))
    return copies
def sample(copies, half, x, z, metres):   # the colours at these places, from the copy whose pixels are about as wide as those of the picture
    a = copies[int(np.clip(math.log2(max(metres / (2 * half / copies[0].shape[1]), 1)), 0, len(copies) - 1))]; n = a.shape[1]; u, v = (x + half) / (2 * half) * n - 0.5, (z + half) / (2 * half) * n - 0.5
    i, j = np.clip(np.floor(v).astype(int), 0, n - 2), np.clip(np.floor(u).astype(int), 0, n - 2); f, g = np.clip(v - i, 0, 1).astype("f4"), np.clip(u - j, 0, 1).astype("f4")
    return (a[:, i, j] * (1 - g) + a[:, i, j + 1] * g) * (1 - f) + (a[:, i + 1, j] * (1 - g) + a[:, i + 1, j + 1] * g) * f

def light(x, z, metres):
    """How much more or less light a slope gets than level ground, from the elevation model. The scenes do not show it: their level 2A has
    the sun on the slopes evened out, even a little too much (measured in the forest, shaded slopes are 5 to 15% brighter than sunny
    ones). And at 60 km a cell of the mesh is as wide as a valley: what the mesh cannot show, the picture shows."""
    d = 0.75 * metres; gx, gz = (height(x + d, z) - height(x - d, z)) / (2 * d), (height(x, z + d) - height(x, z - d)) / (2 * d); az, el = (math.radians(v) for v in SUN)
    lit = np.maximum((-gx * math.sin(az) * math.cos(el) + gz * math.cos(az) * math.cos(el) + math.sin(el)) / np.sqrt(gx * gx + gz * gz + 1), 0) / math.sin(el)
    return (0.35 + 0.65 * lit) ** RELIEF

sentinel = json.load(open(os.path.join(out, "satellite.json")))
if "picture" in parts:
    from rasterio.transform import Affine
    from rasterio.warp import Resampling, reproject, transform_bounds
    from rasterio.windows import from_bounds
    pool = ThreadPoolExecutor(8); dem = [level(*l) for l in LEVELS]; mid, wide = shares("mid.jpg"), shares("wide.jpg")
    home = next(l for l in sentinel["layers"] if l["file"] == "mid.jpg")["source"].split(", "); kept = os.path.join(raw, "satellite"); region = sorted(f[:-10] for f in os.listdir(kept) if f.endswith("-B02-3.npz") and all(os.path.exists(os.path.join(kept, f.replace("B02", b))) for b in BANDS)) if os.path.isdir(kept) else []   # without what make-satellite.py keeps, the far part stays as sharp as wide.jpg
    pixel = 920000 / wide.shape[1]; north = sharpen(middle(wide, 690), 690 * pixel, 3, 2, [(i, 160) for i in region])   # beyond 310 km a pixel of the picture is as wide as one of wide.jpg
    valley = sharpen(middle(north, 700), 700 * pixel / 3, 2, 2, [(i, 80, 106000) for i in home])
    basin = sharpen(mid, 60000, 3, 4, [(i, 20, 60200) for i in home])
    near = sharpen(middle(mid, 272), 16320, 6, 4, [(i, 10, 16600) for i in home if i[7:9] in ("MA", "NA")])
    sources = [(pyramid(a, 1), half) for a, half in ((wide, 460000), (north, 690 * pixel), (valley, 700 * pixel / 3), (basin, 60000), (near, 16320))]
    picture, shade = np.zeros((3, H, W), "f4"), np.zeros((H, W), "f4")
    def some(a):   # 32 rows, each pixel from two by two places
        rows = np.arange(a, min(a + 32, H)); x, z = lies((np.arange(W) + 0.5) / W * RAYS, (rows + 0.5)[:, None] / H * RINGS); metres = float(np.median(np.hypot(x, z))) * turn / W; total = 0
        away = np.hypot(np.maximum(np.maximum(X0 - x, x - X1), 0), np.maximum(np.maximum(Z0 - z, z - Z1), 0)); shade[rows] = 1 + (light(x, z, metres) - 1) * smooth(away / SOFT)
        for p in (0.25, 0.75):
            for q in (0.25, 0.75):
                x, z = lies((np.arange(W) + p) / W * RAYS, (rows + q)[:, None] / H * RINGS); m = np.maximum(np.abs(x), np.abs(z)); c = 0
                for i, (copies, half) in enumerate(sources):   # the finest that covers the place, passing softly into the next one
                    if i and m.min() > half: continue
                    s = sample(copies, half, x, z, metres / 2); c = s if not i else c + (s - c) * smooth((half * 0.99 - m) / (half * 0.1))
                total = total + c
        picture[:, rows] = total / 4
    list(pool.map(some, range(0, H, 32))); picture *= shade
    last = H * 97 // 100; far = np.pad(picture[:, last:], ((0, 0), (0, 0), (400, 400)), mode="wrap").cumsum(2, dtype="f8"); far = ((far[:, :, 800:] - far[:, :, :-800])[:, :, :W] / 800).astype("f4")   # the last row goes on beyond the rim: there it is a mean along the ring, else every bright field became a ray
    picture[:, last:] += (far - picture[:, last:]) * smooth(np.arange(H - last) / (H - last - 1) * 1.2)[None, :, None]; say("the picture is sampled")
    for name, most in MOST.items():
        im = Image.fromarray((tone(picture if name == "ground.jpg" else down(picture, 2)) * 255 + 0.5).astype("u1").transpose(1, 2, 0)); lo, hi, best = 30, 95, None
        while lo <= hi:   # the best quality that stays under so many bytes
            q = (lo + hi) // 2; f = io.BytesIO(); im.save(f, "JPEG", quality=q, optimize=True, progressive=True)
            if f.tell() < most: best, lo = (q, f.getvalue()), q + 1
            else: hi = q - 1
        with open(os.path.join(out, name), "wb") as f: f.write(best[1])
        say(f"{name}: {im.size[0]} x {im.size[1]}, quality {best[0]}, {len(best[1]):,} bytes")

with open(os.path.join(out, "terrain.json"), "w") as f:
    json.dump({"rays": RAYS, "rings": RINGS, "corners": FIRST[:4], "box": [X0, Z0, X1, Z1], "reach": REACH, "ease": EASE, "base": BASE, "step": STEP,
        "grid": "Ring 0 is the border of the box. Ray corners[0] goes through its north-east corner, corners[1] south-east, [2] south-west, [3] north-west; the angles between two corners are even. A point lies (edge + ease) * ((reach + ease) / (edge + ease)) ^ (ring / rings) - ease metres from (0, 0), edge being where its ray leaves the box.",
        "packing": "rings + 1 rows of rays numbers, each minus the mean (rounded down) of the one before it and the one above it (0 where there is none), folded (0, -1, 1, -2, ... are 0, 1, 2, 3, ...), 16 bit: all low bytes, then all high bytes; gzip. A number is a height over base, in steps.",
        "credit": CREDIT, "liability": LIABLE, "licence": "Copernicus WorldDEM-30, Full, Free & Open: https://copernicus-dem-30m.s3.amazonaws.com/readme.html",
        "picture": {"files": {"ground.jpg": [W, H], "ground-small.jpg": [W // 2, H // 2]}, "lies": "Left to right along the rays, from ray 0 to ray 0 again; top to bottom along the rings, from the border of the box to the rim. Both even.",
                    "credit": sentinel["credit"], "licence": sentinel["layers"][0]["licence"], "source": "Sentinel-2, the scenes in satellite.json; light and shade of the slopes from the elevation model"}}, f, indent=1, ensure_ascii=False)
