"""A real satellite picture as the ground: plugins/satellite/near.jpg (the city and the airport, 18 km), mid.jpg (120 km), wide.jpg
(920 km, as far as the live sky reaches) and satellite.json, which says where each one lies and what it was made from.

  uv run --no-project --with rasterio --with numpy --with pillow python -I tools/make-satellite.py raw/satellite/ plugins/satellite/

It needs nothing but the network. The pictures are from Sentinel-2, the satellites of the European Copernicus programme, which
anybody may use, change and pass on with the notice in CREDIT. They are read straight from the public bucket of the Registry of
Open Data on AWS, only the parts and the sizes that are needed: about 2 GB. What was read stays in raw/satellite/ (git ignores
raw/), so a second run takes a few minutes. READERS=8 in the environment reads fewer files at a time than the usual 16.

Rows and columns are linear in our metres (x east, z south, see make-city.py), so a picture needs only its box to lie right.
near.jpg and mid.jpg are one pass of one satellite on one clear morning, DAY, moved by the metre or two that the runway was off its
place. wide.jpg is five neighbouring passes, each about 300 km wide. Where the clearest morning of a pass had clouds or haze, other
mornings stand in, first of November and December, then of January and February of the same year; the passes are then brought to
the light of the one over Chiang Mai. So wide.jpg is a picture of a season, not of one moment. All three go through the same tone
curve and pass into each other.

For another year or place: set SEASONS, look for the clearest day of every pass (the catalogue has the clouds of each scene) and
put it into PASSES. The numbers in the files are the share of the light that the ground sends back, times 10,000 (level 2A)."""
import collections, io, json, math, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import rasterio
from PIL import Image
from rasterio.transform import Affine, array_bounds
from rasterio.warp import Resampling, reproject, transform_bounds
from rasterio.windows import from_bounds

raw, out = sys.argv[1:3]
os.makedirs(raw, exist_ok=True); os.makedirs(out, exist_ok=True)
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif", GDAL_HTTP_TIMEOUT="60", GDAL_HTTP_MAX_RETRY="5", GDAL_HTTP_RETRY_DELAY="1")
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-city.py
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
CATALOGUE = "https://earth-search.aws.element84.com/v1/search"
BUCKET = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/"
CREDIT = "Contains modified Copernicus Sentinel data 2026"
LICENCE = "Copernicus Sentinel data: free, full and open access (Regulation (EU) No 377/2014 and Commission Delegated Regulation (EU) No 1159/2013), https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice"
COLOURS = ("B04", "B03", "B02")   # red, green, blue
NEAR, MID, WIDE = (9000, 1800), (60000, 2000), (460000, 2048)   # metres from the middle to an edge, pixels along an edge
# The clearest morning of each pass (they are numbered by their orbit) between 15 November and 27 December 2026, from west to east
PASSES = {"047": "2026-12-10", "004": "2026-12-12", "104": "2026-12-11", "061": "2026-11-28", "018": "2026-12-08"}
HOME = "104"; DAY = PASSES[HOME]   # the pass over Chiang Mai
SEASONS = (("2026-11-15", "2026-12-27"), ("2026-01-01", "2026-02-12"))


# ---------- the catalogue and the files
Scene = collections.namedtuple("Scene", "id cloud empty box")   # cloud and empty in per cent; box: west, south, east, north
def catalogue(start, end):   # every scene of these days that touches wide.jpg: { (pass, tile): { day: [Scene, ...] } }
    half = WIDE[0] + 3000; box = [LON - half / KX, LAT - half / KZ, LON + half / KX, LAT + half / KZ]
    found, after = collections.defaultdict(lambda: collections.defaultdict(list)), None
    while True:
        ask = {"collections": ["sentinel-2-l2a"], "bbox": box, "datetime": f"{start}T00:00:00Z/{end}T23:59:59Z", "limit": 250, "fields": {"exclude": ["assets", "links"],
               "include": ["id", "bbox", "properties.datetime", "properties.eo:cloud_cover", "properties.s2:nodata_pixel_percentage", "properties.s2:product_uri", "properties.grid:code"]}}
        if after: ask["next"] = after
        page = json.load(urllib.request.urlopen(urllib.request.Request(CATALOGUE, json.dumps(ask).encode(), {"content-type": "application/json"}), timeout=60))
        for f in page["features"]:
            p = f["properties"]; strip = re.search(r"_R(\d{3})_", p["s2:product_uri"]).group(1)
            if strip in PASSES: found[strip, p["grid:code"][5:]][p["datetime"][:10]].append(Scene(f["id"], p["eo:cloud_cover"], p["s2:nodata_pixel_percentage"], f["bbox"]))
        after = next((l["body"].get("next") for l in page["links"] if l["rel"] == "next"), None)
        if not after or not page["features"]: return found

def read(scene, band, level=None, area=None):
    """One band of one scene, with where it lies. level: 0 is a pixel of 20 m, 3 one of 160 m, None the full 10 m (the files carry
    their own smaller copies; for the classes, "SCL", it is twice that). area: only what lies in this box of the tile's own metres."""
    name = os.path.join(raw, f"{scene}-{band}-{'full' if level is None else level}{'-part' if area else ''}.npz")
    if not os.path.exists(name):
        tile, day = scene.split("_")[1:3]
        url = f"{BUCKET}{int(tile[:2])}/{tile[2]}/{tile[3:]}/{day[:4]}/{int(day[4:6])}/{scene}/{band}.tif"
        for again in range(4):
            try:
                with rasterio.open(url, **({} if level is None else {"OVERVIEW_LEVEL": level})) as r:
                    if area:
                        w, s, e, n = r.bounds; part = from_bounds(max(w, area[0]), max(s, area[1]), min(e, area[2]), min(n, area[3]), r.transform).round_offsets().round_lengths()
                        data, lies = r.read(1, window=part), r.window_transform(part)
                    else: data, lies = r.read(1), r.transform
                    crs = r.crs.to_epsg()
                break
            except rasterio.errors.RasterioError:
                if again == 3: raise
                time.sleep(1 + again)
        np.savez_compressed(name + ".part.npz", data=data, lies=np.array(lies[:6]), crs=crs); os.replace(name + ".part.npz", name)
    f = np.load(name)
    return f["data"], Affine(*f["lies"]), f"EPSG:{f['crs']}"


# ---------- grids
def grid(size, dx=0, dz=0):   # our metres as a map of longitude and latitude; dx, dz: how far the scene lies east and south of the map
    half, n = size; s = 2 * half / n
    return Affine(s / KX, 0, LON + (dx - half) / KX, 0, -s / KZ, LAT - (dz - half) / KZ)
def warp(data, lies, crs, to, shape, how):
    r = np.zeros(shape, "f4"); reproject(data.astype("f4"), r, src_transform=lies, src_crs=crs, dst_transform=to, dst_crs="EPSG:4326", resampling=how); return r
def box(a, r):   # the mean of (2r + 1)² pixels, by running sums
    n = 2 * r + 1; c = np.pad(a.astype("f8"), ((r + 1, r), (r + 1, r)), mode="edge").cumsum(0).cumsum(1)
    return ((c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / n / n).astype("f4")
soft = lambda a, r: box(box(a, r), r)
def enlarge(a, n):   # a small grid, one value for the middle of each cell, onto n x n pixels
    return np.asarray(Image.fromarray(a.astype("f4"), "F").resize((n, n), Image.BICUBIC))


# ---------- wide.jpg: five passes, and the mornings that fill the holes under their clouds
CLOUD = (3, 8, 9, 10, 11)   # classes of "SCL": the shadow of a cloud, cloud perhaps, cloud surely, thin high cloud, and snow, which here is always fog in a valley
white = lambda red, blue: (blue > 0.13) & (blue > 0.75 * red)   # fog that the classes miss: no ground here is as white as that over half a kilometre
def mornings(job):   # what to read for one tile: mornings until every place was clear once, two at least, the one with the clearest air first: [(rank, scene id), ...]
    (strip, tile), seasons = job
    cloud = lambda day: sum(s.cloud * (100 - s.empty) for s in day) / max(1e-9, sum(100 - s.empty for s in day))
    order = [d for d in (seasons[0].get(PASSES[strip]),) if d]
    for s in seasons: order += sorted((d for day, d in s.items() if day != PASSES[strip]), key=cloud)[:6]
    use, hidden, seen, idle = [], None, None, 0
    for day in order:
        kinds = [read(s.id, "SCL", 3)[0] for s in day]; there = np.any([k > 0 for k in kinds], 0); clear = [(k > 0) & (box(np.isin(k, CLOUD), 3) < 0.02) for k in kinds]
        if hidden is None: hidden = seen = there
        if len(use) > 1 and (hidden & np.any(clear, 0)).sum() < 0.15 * hidden.sum(): continue   # not worth reading
        r, g, b = ([read(s.id, c, 3)[0][:2 * len(kinds[0]):2, :2 * len(kinds[0]):2] / 1e4 for s in day] for c in COLOURS)
        clear = [c & (box(white(x, y), 3) < 0.02) for c, x, y in zip(clear, r, b)]; plants = [c & (k == 4) for c, k in zip(clear, kinds)]
        # In clear air plants send back about half as much blue as green. Much more is haze, much less is haze that was reckoned out twice.
        blue, green = (np.concatenate([v[k] for v, k in zip(c, plants)]) for c in (b, g)); clear = np.any(clear, 0)
        use.append((abs(math.log(max(np.median(blue) / np.median(green), 0.01) / 0.5)) + 1 - clear.sum() / seen.sum() if len(blue) > 500 else 9, [s.id for s in day]))
        before = hidden.sum(); hidden = hidden & ~clear; idle += hidden.sum() > 0.85 * before   # white roofs are white on every morning
        if len(use) > 1 and (hidden.sum() < 0.002 * seen.sum() or idle > 3): break
    b = seasons[0].get(PASSES[strip], [Scene("", 0, 0, (0, 0, 0, 0))])[0].box; half = MID[0] + 5000
    mid = strip == HOME and b[0] < LON + half / KX and b[2] > LON - half / KX and b[1] < LAT + half / KZ and b[3] > LAT - half / KZ   # around the city the morning of mid.jpg comes first
    use = use[:1] * mid + sorted(use[mid:], key=lambda u: u[0])
    return [(rank, i, mid and rank == 0) for rank, (_, ids) in enumerate(use) for i in ids]

def place(job):   # one scene on the wide grid: which part of it, the colours, where it has any, how much of each pixel is cloud, how much water
    rank, scene, fixed = job; (half, n), s = WIDE, 2 * WIDE[0] / WIDE[1]
    bands = [read(scene, b, 3) for b in COLOURS]; _, lies, crs = bands[0]; full = np.all([b[0] > 0 for b in bands], 0)
    w, so, e, no = transform_bounds(crs, "EPSG:4326", *array_bounds(*full.shape, lies))
    c0, c1 = (int(np.clip(((v - LON) * KX + half) / s + more, 0, n)) for v, more in ((w, -1), (e, 2)))
    r0, r1 = (int(np.clip(((LAT - v) * KZ + half) / s + more, 0, n)) for v, more in ((no, -1), (so, 2)))
    if c0 >= c1 or r0 >= r1: return None
    onto = lambda a, t: warp(a, t, crs, grid(WIDE) * Affine.translation(c0, r0), (r1 - r0, c1 - c0), Resampling.average)
    kinds, kt, _ = read(scene, "SCL", 3); h, w = r1 - r0, c1 - c0
    inside = np.minimum(np.minimum(np.arange(w), np.arange(w)[::-1])[None, :], np.minimum(np.arange(h), np.arange(h)[::-1])[:, None])   # tiles overlap by 22 pixels: one fades into the other
    colour = np.stack([onto(b[0] * full, lies) for b in bands]) / 1e4
    return rank, fixed, (r0, r1, c0, c1), colour, (onto(full, lies) > 0.98) * np.clip(inside, 0.01, 20).astype("f4"), np.maximum(onto(np.isin(kinds, CLOUD), kt), white(colour[0], colour[2])), onto(kinds == 6, kt)

def level(parts):
    """The air was reckoned for every tile by itself, so in haze two neighbours of the same morning can differ. Where they overlap they show the
    same ground: this finds one small step of light for each tile that makes them agree best. The tiles of mid.jpg stay as they are."""
    m = len(parts); A, B = np.zeros((m, m)), np.zeros((m, 3))
    for i, (_, _, p, ci, ki, mi, _) in enumerate(parts):
        for j, (_, _, q, cj, kj, mj, _) in enumerate(parts[:i]):
            r0, r1, c0, c1 = max(p[0], q[0]), min(p[1], q[1]), max(p[2], q[2]), min(p[3], q[3])
            if r1 - r0 < 5 or c1 - c0 < 5: continue
            u, v = ((slice(r0 - w[0], r1 - w[0]), slice(c0 - w[2], c1 - w[2])) for w in (p, q)); k = (ki[u] > 0) & (kj[v] > 0) & (mi[u] < 0.01) & (mj[v] < 0.01)
            if k.sum() < 150: continue
            d, w = np.median(ci[(slice(None), *u)][:, k] - cj[(slice(None), *v)][:, k], 1), min(k.sum() / 1000, 5)
            A[i, i] += w; A[j, j] += w; A[i, j] -= w; A[j, i] -= w; B[i] -= w * d; B[j] += w * d
    return np.linalg.solve(A + np.diag([1000.0 if f else 0.05 for _, f, *_ in parts]), B)

def one_pass(jobs):   # the colours of one strip, where it has any, and how sure it is that no cloud is in the way (0 to 1)
    n, layers = WIDE[1], {}; parts = [r for r in pool.map(place, jobs) if r]; wet = np.zeros((n, n), "f4")
    for rank in sorted({r[0] for r in parts}):
        here = [r for r in parts if r[0] == rank]; steps = level(here)
        c, k, m = layers[rank] = np.zeros((3, n, n), "f4"), np.zeros((n, n), "f4"), np.zeros((n, n), "f4")
        for (_, _, (r0, r1, c0, c1), colour, w, cloud, water), step_ in zip(here, steps):
            if rank == 0: wet[r0:r1, c0:c1] = np.maximum(wet[r0:r1, c0:c1], water)
            w = w * np.where(cloud > 0.03, 1e-3, 1)   # where tiles overlap, one without a cloud counts
            c[:, r0:r1, c0:c1] += np.maximum(colour + step_[:, None, None].astype("f4"), colour * 0.4) * w; k[r0:r1, c0:c1] += w; m[r0:r1, c0:c1] += cloud * w
        c /= np.maximum(k, 1e-6); m /= np.maximum(k, 1e-6)
        if rank == 0: print(f"  {len(here)} tiles brought to one light, by {np.abs(steps).mean():.4f} on the average, {np.abs(steps).max():.4f} at most", flush=True)
    del parts; base = None
    for rank in sorted(layers):
        c, k, m = layers.pop(rank); there = k > 0
        clear = 1 - np.clip(2 * box((box(m, 1) > 0.03) | ~there, 3), 0, 1)   # 0 under a cloud and beside it, 1 three pixels further on
        if base is None: base, sure, seen = c, clear, there; continue
        both = ((sure > 0.99) & (clear > 0.99)).astype("f4"); near, far = soft(both, 40) + 1e-9, soft(both, 160) + 1e-9; w = near / (near + 1e-3)
        for b in range(3):   # this morning takes on the light of the first one around the hole
            d = (base[b] - c[b]) * both; c[b] = np.maximum(c[b] + w * soft(d, 40) / near + (1 - w) * soft(d, 160) / far, c[b] * 0.4)
        veil = np.clip((soft(base[2], 2) - soft(c[2], 2) - 0.015) / 0.01, 0, 1) * (soft(wet, 3) < 0.05)   # bluer than on this morning: a veil of cloud that the classes missed. Not over water, which has other colours every day
        take = np.where(there, np.maximum(clear * np.maximum(1 - sure, veil), 0.9 * (1 - sure) * (1 - clear) * veil), 0); take = np.where(seen, take, there)
        base += (c - base) * take; sure = np.maximum(sure, clear); seen = seen | there
    return base, seen, sure

AIR = np.array([0.65, 0.83, 1], "f4")[:, None, None]   # haze is strongest in the blue and weakest in the red
def haze(c, there):
    """How much blue light the air still adds, seen in the darkest things of every square of 14 km: forest and shade send back hardly any.
    Less than nothing where it was reckoned out twice. Water does not count, it is blue by itself."""
    blue, m, dark = c[2], 32, 0.016; n = len(blue) // m; cell = np.where(there & (blue < 1.3 * c[0]), blue, np.nan)[:n * m, :n * m].reshape(n, m, n, m).transpose(0, 2, 1, 3).reshape(n, n, m * m)
    some = np.isfinite(cell).sum(2) > 200; low = np.full((n, n), 9, "f4"); low[some] = np.nanpercentile(cell[some], 5, axis=1)
    wall = np.pad(low, 1, mode="edge"); least = np.min([wall[1 + i:n + 1 + i, 1 + j:n + 1 + j] for i in (-1, 0, 1) for j in (-1, 0, 1)], 0)   # fields have no dark things: the darkest of the squares around
    even = lambda v: box(np.where(v < 9, v, 0), 1) / np.maximum(box((v < 9).astype("f4"), 1), 1e-6)
    return enlarge(np.where(box(some.astype("f4"), 1) > 0, np.clip(even(least) - dark, 0, 0.03) + np.clip(even(low) - dark, -0.015, 0), 0) * 0.6, len(blue))
def without(c, air): return np.maximum(c - air * AIR, 0.5 * c)

def join(strips):   # the pass over Chiang Mai stays as it is; its neighbours, one after the other, are brought to its light where they overlap
    n = WIDE[1]; order = list(PASSES); h = order.index(HOME); x = np.arange(n)
    total, weight = np.zeros((3, n, n), "f4"), np.zeros((n, n), "f4")
    ends = {o: (np.where(t.any(1), t.argmax(1), 0), np.where(t.any(1), n - 1 - t[:, ::-1].argmax(1), 0)) for o, (_, t, _) in strips.items()}
    for a, b in [(order[i], order[i - 1]) for i in range(h, 0, -1)] + [(order[i], order[i + 1]) for i in range(h, len(order) - 1)]:
        (ca, ta, sa), (cb, tb, sb) = strips[a], strips[b]; both = ta & tb & (sa > 0.99) & (sb > 0.99); m = 32
        rows, k = [], []
        for r in range(0, n, m):
            q = both[r:r + m]; k.append(float(q.sum() > 200)); rows.append(np.median(ca[:, r:r + m][:, q] - cb[:, r:r + m][:, q], 1) if k[-1] else np.zeros(3))
        rows, k = np.array(rows), np.array(k); g = np.exp(-0.5 * ((np.arange(len(k))[:, None] - np.arange(len(k))) / 3) ** 2) * k   # smooth over some 40 km
        change = np.array([np.interp(np.arange(n), (np.arange(len(k)) + 0.5) * m, v) for v in ((g @ rows) / np.maximum(g.sum(1), 1e-9)[:, None]).T])   # band, row
        l, r = ends[b]; t = np.clip((x - l[:, None]) / np.maximum(r - l, 1)[:, None], 0, 1); t = t if order.index(b) < order.index(a) else 1 - t   # 1 beside a, 0 at the far side
        cb[:] = np.maximum(cb + change[:, :, None] * t, 0.4 * cb)
        print(f"  pass {b} beside {a}: changed by", " ".join(f"{v:+.4f}" for v in change.mean(1)), "(red, green, blue) at that edge", flush=True)
    for o, (c, t, s) in strips.items():
        l, r = ends[o]; edge = np.minimum(np.where(l[:, None] > 0, x - l[:, None] + 1, n), np.where(r[:, None] < n - 1, r[:, None] - x + 1, n))
        w = t * np.clip(edge / 60, 0.001, 1) * (s ** 2 + 1e-4); total += c * w; weight += w
    return total / np.maximum(weight, 1e-9), weight > 0


# ---------- near.jpg and mid.jpg: one pass
def square(size, level, how, dx=0, dz=0):   # the colours of a square, the scenes it is made of, and how much of it stays empty
    half, n = size; w, s, e, no = LON - half / KX, LAT - half / KZ, LON + half / KX, LAT + half / KZ
    here = [c for (o, _), days in seasons[0].items() if o == HOME for c in days.get(DAY, []) if c.box[0] < e and c.box[2] > w and c.box[1] < no and c.box[3] > s]
    whole = [c for c in here if c.box[0] < w and c.box[2] > e and c.box[1] < s and c.box[3] > no]; use = sorted(c.id for c in whole[:1] or here)   # one scene, when the square lies in it
    area = transform_bounds("EPSG:4326", "EPSG:32647", w, s, e, no); area = (area[0] - 200, area[1] - 200, area[2] + 200, area[3] + 200)
    parts = dict(zip([(i, b) for i in use for b in COLOURS], pool.map(lambda j: read(*j, level, area), [(i, b) for i in use for b in COLOURS])))
    total, weight = np.zeros((3, n, n), "f4"), np.zeros((n, n), "f4")
    for i in use:
        bands = [parts[i, b] for b in COLOURS]; _, at, crs = bands[0]; h, w = bands[0][0].shape; full = np.all([b[0] > 0 for b in bands], 0)
        inside = np.minimum(np.minimum(np.arange(w), np.arange(w)[::-1])[None, :], np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]) + 1.0   # neighbours overlap by 10 km: one fades into the other
        k = np.clip(warp(np.minimum(inside, 500) * full, at, crs, grid(size, dx, dz), (n, n), Resampling.bilinear), 0, None)
        for b in range(3): total[b] += warp(bands[b][0], at, crs, grid(size, dx, dz), (n, n), how) * k
        weight += k
    return total / np.maximum(weight, 1e-9) / 1e4, use, float((weight <= 0).mean())
def without_air(c, size):   # the same haze as in wide.jpg goes from the same place
    half, n = size; m = WIDE[1]; a, b = ((v + WIDE[0]) / (2 * WIDE[0]) * m for v in (-half, half))
    return without(c, np.asarray(Image.fromarray(home_air, "F").resize((n, n), Image.BICUBIC, box=(a, a, b, b))))
RUNWAY = (-2421.6, 801.5), (-2429.2, 3901.3)   # the two thresholds, from the AIP of Thailand (VTCC AD 2.12), in our metres
def measure(c):
    """How far east and south of the map the picture lies, in metres, measured on the runway. Across it, asphalt, shoulders and grass are
    the same on both sides, so the middle line is where the profile is its own mirror picture. Along it, the white paint begins at
    one threshold and ends at the other."""
    blue, (half, n) = c[2], NEAR; s = 2 * half / n; (xa, za), (xb, zb) = RUNWAY; middle = lambda z: xa + (z - za) / (zb - za) * (xb - xa)
    def at(x, z):
        u, v = (np.asarray(x) + half) / s - 0.5, (np.asarray(z) + half) / s - 0.5; i, j = np.floor(u).astype(int), np.floor(v).astype(int); f, g = u - i, v - j
        return (blue[j, i] * (1 - f) + blue[j, i + 1] * f) * (1 - g) + (blue[j + 1, i] * (1 - f) + blue[j + 1, i + 1] * f) * g
    z, k = np.arange(950, 3750, 5.0)[:, None], np.arange(-60, 60.1, 2.5)
    def lopsided(e): p = np.median(at(middle(z) + e + k, z), 0); return ((p - p[::-1]) ** 2).sum()
    east = min(np.arange(-20, 20.01, 0.1), key=lopsided)
    z = np.arange(700, 4001, 1.0); p = np.mean([at(middle(z) + east + o, z) for o in np.arange(-12.5, 12.6, 2.5)], 0); part = lambda a, b: p[(z >= a) & (z < b)]
    first = z[(z > 770) & (p >= (np.median(part(740, 785)) + part(805, 850).max()) / 2)].min()
    last = z[(z < 3940) & (p >= (np.median(part(3930, 3990)) + part(3850, 3895).max()) / 2)].max()
    return float(east), float(((first - za) + (last - zb)) / 2), (float(first - za), float(last - zb))


# ---------- colours and files
def tone(c):
    """From the share of light sent back to the colours of a screen: a gentle curve that lifts the dark forest and never burns a bright
    roof, the usual sRGB one, and a little more colour, because the lifting takes some away. The same for all three pictures."""
    c = (1 - np.exp(-3.6 * np.maximum(c, 0))) / (1 - math.exp(-3.6)); c = np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - 0.055)
    grey = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]
    return ((grey + (c - grey) * 1.08) * 255 + 0.5).clip(0, 255).astype("u1")
def save(name, c, most):   # the best quality that stays under so many bytes
    im = Image.fromarray(tone(c).transpose(1, 2, 0)); lo, hi, best = 40, 95, None
    while lo <= hi:
        q = (lo + hi) // 2; f = io.BytesIO(); im.save(f, "JPEG", quality=q, optimize=True, progressive=True, comment=CREDIT)
        if f.tell() < most: best, lo = (q, f.getvalue()), q + 1
        else: hi = q - 1
    with open(os.path.join(out, name), "wb") as f: f.write(best[1])
    print(f"{name}: {im.size[0]} x {im.size[1]}, quality {best[0]}, {len(best[1]):,} bytes", flush=True)


t0 = time.time(); step = lambda text: print(f"{time.time() - t0:5.0f} s  {text}", flush=True)
pool = ThreadPoolExecutor(int(os.environ.get("READERS", 16)))
seasons = [catalogue(*s) for s in SEASONS]
tiles = sorted(seasons[0]); step(f"the catalogue: {sum(len(d) for s in seasons for days in s.values() for d in days.values())} scenes of {len(tiles)} tiles")
chosen = dict(zip(tiles, pool.map(mornings, [(t, [s.get(t, {}) for s in seasons]) for t in tiles]))); used = [i for t in tiles for _, i, _ in chosen[t]]
step(f"{len(used)} of them are needed for wide.jpg")
strips = {}
for o in PASSES:
    strips[o] = one_pass([j for t in tiles if t[0] == o for j in chosen[t]]); c, there, sure = strips[o]; air = haze(c, there)
    c[:] = without(c, air)
    if o == HOME: home_air = air
    step(f"pass {o}: {there.mean():.1%} of the picture, still under a cloud {((sure < 0.5) & there).sum() / there.sum():.2%}, haze taken away: blue {air[there].mean():.4f}, at most {air[there].max():.4f}")
wide, there = join(strips); step(f"wide: {(~there).sum()} pixels empty")
near, near_from, _ = square(NEAR, None, Resampling.cubic); east, south, ends = measure(near)
step(f"the scene lies {east:.1f} m east and {south:.1f} m south of the runway of the AIP (its two ends: {ends[0]:+.1f} and {ends[1]:+.1f} m); it is moved by that much")
near, near_from, empty = square(NEAR, None, Resampling.cubic, east, south); left = measure(near); step(f"left over: {left[0]:+.1f} m east, {left[1]:+.1f} m south; empty {empty:.1%}")
mid, mid_from, empty = square(MID, 0, Resampling.average, east, south); step(f"mid: {', '.join(mid_from)}; empty {empty:.1%}")
near, mid = without_air(near, NEAR), without_air(mid, MID)
save("near.jpg", near, 1_300_000); save("mid.jpg", mid, 1_200_000); save("wide.jpg", wide, 1_000_000)

by_day = collections.defaultdict(set)
for i in used: sat, tile, day = i.split("_")[:3]; by_day[f"{day[:4]}-{day[4:6]}-{day[6:]} {sat}"].add(tile)
layer = lambda name, size, date, source, **more: {"file": name, "box": [-size[0], -size[0], size[0], size[0]], "metres": round(2 * size[0] / size[1], 1), "date": date, "source": source, "licence": LICENCE, **more}
layers = [layer("near.jpg", NEAR, DAY, ", ".join(near_from), moved=[round(-east, 1), round(-south, 1)]), layer("mid.jpg", MID, DAY, ", ".join(mid_from), moved=[round(-east, 1), round(-south, 1)]),
          layer("wide.jpg", WIDE, f"{min(by_day)[:10]}/{max(by_day)[:10]}", "Sentinel-2 L2A, first of all the passes " + ", ".join(f"R{o} of {d}" for o, d in PASSES.items()) + "; every scene that was used is in scenes, by day and satellite",
                scenes={k: " ".join(sorted(v)) for k, v in sorted(by_day.items())})]
with open(os.path.join(out, "satellite.json"), "w") as f: f.write('{ "credit": ' + json.dumps(CREDIT) + ',\n  "layers": [\n    ' + ",\n    ".join(json.dumps(l) for l in layers) + " ] }\n")
step("done")
