"""Cut the roads, the water and the green of one area out of an OpenStreetMap extract.

  uv run --no-project --with osmium python -I tools/cut-osm.py thailand-latest.osm.pbf 18.750 98.936 18.850 99.037 raw/

The extract: https://download.geofabrik.de/asia/thailand.html (.osm.pbf). The four numbers are south, west, north, east.
Writes raw/roads.json and raw/nature.json, which make-city.py reads. Data (c) OpenStreetMap contributors, ODbL."""
import json, os, sys
import osmium

src = sys.argv[1]
S, W, N, E = map(float, sys.argv[2:6])
out = sys.argv[6]

ROAD = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"}
ROAD |= {k + "_link" for k in list(ROAD)}
AREA = (("natural", "water"), ("leisure", "park"), ("amenity", "place_of_worship"), ("landuse", "religious"))
POINT = (("natural", "tree"), ("historic", "city_gate"))

roads, nature = [], []
inside = lambda line: any(S <= p["lat"] <= N and W <= p["lon"] <= E for p in line)
geo = lambda nodes: [{"lat": round(n.lat, 7), "lon": round(n.lon, 7)} for n in nodes]
has = lambda t, pairs: any(t.get(k) == v for k, v in pairs)

keys = osmium.filter.KeyFilter("highway", "natural", "leisure", "historic", "amenity", "landuse")
for o in osmium.FileProcessor(src).with_areas().with_filter(keys):
    t = o.tags
    if o.is_node():
        if has(t, POINT) and S <= o.lat <= N and W <= o.lon <= E:
            nature.append({"type": "node", "lat": o.lat, "lon": o.lon, "tags": dict(t)})
    elif o.is_way():
        if t.get("highway") in ROAD:
            line = geo([n for n in o.nodes if n.location.valid()])
            if len(line) > 1 and inside(line):
                roads.append({"type": "way", "id": o.id, "geometry": line, "tags": dict(t)})
    elif o.is_area() and has(t, AREA):
        for ring in o.outer_rings():
            line = geo(ring)
            if inside(line):
                nature.append({"type": "way", "id": o.orig_id(), "geometry": line, "tags": dict(t)})

os.makedirs(out, exist_ok=True)
stamp = osmium.io.Reader(src).header().get("osmosis_replication_timestamp")
for name, rows in (("roads", roads), ("nature", nature)):
    with open(os.path.join(out, name + ".json"), "w") as f:
        json.dump({"source": os.path.basename(src), "timestamp": stamp, "elements": rows}, f, ensure_ascii=False)
    print(name, len(rows))
print("extract of", stamp)
