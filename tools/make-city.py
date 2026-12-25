"""Roads, water, parks, trees and gates -> web/city.json, in metres: x is east and z south of the middle of the old city.

  uv run --no-project --with shapely python -I tools/make-city.py raw/ web/city.json 18.750 98.936 18.850 99.037

Reads raw/roads.json and raw/nature.json (cut-osm.py). Everything is cut off at the edge of the area.
Data (c) OpenStreetMap contributors, ODbL."""
import collections, json, math, os, sys
from shapely.geometry import LineString, Polygon, box

raw, out = sys.argv[1:3]
S, W, N, E = map(float, sys.argv[3:7])
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-buildings.py
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
flat = lambda g: (round((g["lon"] - LON) * KX, 1), round((LAT - g["lat"]) * KZ, 1))
load = lambda name: json.load(open(os.path.join(raw, name + ".json")))
x0, z0 = flat({"lon": W, "lat": N}); x1, z1 = flat({"lon": E, "lat": S})
frame = box(x0, z0, x1, z1)
inside = lambda p: x0 <= p[0] <= x1 and z0 <= p[1] <= z1

def once(line):   # no point twice in a row
    keep = []
    for p in line:
        p = (round(p[0], 1), round(p[1], 1))
        if not keep or p != keep[-1]: keep.append(p)
    return keep
def cut(line):    # the pieces of a road inside the area, in driving order; a road that is all inside stays as it is, point for point
    if all(map(inside, line)): return [once(line)]
    pieces, now = [], []
    for a, b in zip(line, line[1:]):
        if a == b: continue
        part = LineString([a, b]).intersection(frame)
        if part.is_empty or part.geom_type != "LineString":
            if now: pieces.append(now); now = []
            continue
        p, q = part.coords[0], part.coords[-1]
        if (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2 > (q[0] - a[0]) ** 2 + (q[1] - a[1]) ** 2: p, q = q, p
        if not now: now = [a if inside(a) else p]
        now.append(b if inside(b) else q)
        if not inside(b): pieces.append(now); now = []
    if now: pieces.append(now)
    return [k for k in map(once, pieces) if len(k) > 1]
def areas(e, small):   # an area cut at the edge, its outline a little simpler
    if len(e["geometry"]) < 4: return []
    g = Polygon([flat(p) for p in e["geometry"]]).buffer(0).intersection(frame).simplify(0.5)
    parts = [g] if g.geom_type == "Polygon" else [k for k in getattr(g, "geoms", []) if k.geom_type == "Polygon"]
    return [once(k.exterior.coords[:-1]) for k in parts if k.area > small]
def lanes(t):
    try: return int(float(t.get("lanes", "0").split(";")[0]))
    except ValueError: return 0

roads, nature = load("roads"), load("nature")
R = []
for e in roads["elements"]:
    t = e["tags"]
    line = [flat(g) for g in e["geometry"]]
    if t.get("oneway") == "-1": line.reverse()   # one-way against the direction it was drawn in
    one = t.get("oneway") in ("yes", "1", "true", "-1") or t.get("junction") == "roundabout" or t["highway"].startswith("motorway")
    for p in cut(line):
        R.append({"k": t["highway"], "n": t.get("name", ""), "one": one, "lanes": lanes(t), "p": p})
water, parks, trees, gates = [], [], [], []
for e in nature["elements"]:
    t = e["tags"]
    if e["type"] == "node":
        if t.get("natural") == "tree": trees.append(flat(e))
        elif t.get("historic") == "city_gate": gates.append({"n": t.get("name", ""), "en": t.get("name:en", ""), "at": flat(e)})
    elif t.get("natural") == "water": water += areas(e, 30)
    elif t.get("leisure") == "park": parks += areas(e, 100)
city = {"credit": "© OpenStreetMap contributors (ODbL)", "extract": roads["timestamp"], "origin": [LAT, LON], "box": [x0, z0, x1, z1],
        "roads": R, "water": water, "parks": parks, "trees": trees, "gates": gates}
with open(out, "w") as f: json.dump(city, f, ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in city.items() if isinstance(v, list)}, os.path.getsize(out), "bytes")
print("roads by kind", dict(collections.Counter(r["k"] for r in R)), "one-way", sum(r["one"] for r in R))
print("gates", [g["n"] for g in gates], "km of road %.0f" % (sum(LineString(r["p"]).length for r in R) / 1000))
