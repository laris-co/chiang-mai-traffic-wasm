"""Chiang Mai International Airport in detail -> plugins/airport/airport.json, in metres: x is east and z south of the middle
of the old city, one decimal. Up is not in the file: the map is flat, heights count from the ground.

  uv run --no-project --with shapely python -I tools/make-airport.py raw/airport-osm.json web/buildings.bin plugins/airport/airport.json

raw/airport-osm.json is the answer of the Overpass API (https://overpass-api.de/api/interpreter) to this question:

  [out:json][timeout:90][bbox:18.7455,98.9585,18.7880,98.9715];
  (nwr[aeroway]; nwr[building]; nwr[amenity=parking]; nwr[landuse=grass]; nwr[man_made]; way[barrier]; way[highway=service];);
  out geom;

What comes from where:
- runway, thresholds, taxiway names, widths and surfaces, stand coordinates, bridges by stand, radio aids: AIP Thailand, VTCC AD 2,
  AIRAC AMDT 13/26 of 24 December 2026, https://aip.caat.or.th/ , with its aerodrome, parking and ground movement charts.
  The runway is not OpenStreetMap's: that one is 3100 m long, from threshold to threshold, and lies up to 2.7 m too far west.
  Threshold 18 is displaced, so the pavement goes on for 300 m to the north of it.
- all other lines and outlines: OpenStreetMap, (c) OpenStreetMap contributors, ODbL. Its lines of the taxiways lie within 2 m of the
  painted ones on an aerial picture, but for parts of A, C, D, F, G, H and P: those are drawn anew or moved here (NEW_LINES, MOVED), so that
  an aircraft that follows the lines of this file rolls on the paint.
- heights: OpenStreetMap's, else the ones the map has already (web/buildings.bin, mostly estimated by Google), else a guess by
  the kind of building. For the towers and the car park, where those are missing or wrong, the length of the shadow on an aerial
  picture of 10 January 2026 was measured, with the sun 45.0 degrees high. That method gives 21 m for a building that Google puts
  at 22 m. Every building says in "from" which of the four it is: "osm", "overture+google", "guess" or "aerial".
Aerial pictures were only looked at. What was read off one is a number in the tables below, and it says so there: the joints between
asphalt and concrete, seven of the holding positions, the windsocks, the PAPI, the heights marked "aerial", and where the painted lines
of the taxiways and of stand 1 lie. The picture itself lies 0.4 m too far east, measured on the runway's side stripes: that is taken off.

The file. Points are [x, z], areas do not repeat their first point.
  runway      ends (where the pavement ends), thresholds, elevation (above sea level), surfaces, shoulder (on each side), beyond (pavement
              beyond the ends), pads (two wide places, closed), papi (distance from the threshold)
  taxiways    centre lines with name, width and surface; paved: all pavement with its shoulders; surfaces: what aircraft roll on, by surface
  stands      p: the way in, it ends at the AIP's point (stand 1: where the new line ends, 15 m south of it); second: the way in from the other side; largest aircraft; bridge
  holds       holding positions; along points to the runway
  bridges     from the terminal to the aircraft's door
  buildings   id: OpenStreetMap's, or minus the number in web/buildings.bin, or 0; h: height; from: see above; head: the wider top of a tower
              with its radius and lower edge
  roads       centre lines, w = width; aids: radio aids, masts and windsocks; works: building sites
  aprons, parking, grass, gates, tanks, fence, outline (the border)"""
import collections, json, math, os, sys
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union
from shapely.strtree import STRtree

osm, houses, out = sys.argv[1:4]
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-city.py
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
flat = lambda lat, lon: ((lon - LON) * KX, (LAT - lat) * KZ)
def dms(north, east):   # "184651.80", "0985746.52", as the AIP writes them
    d = lambda s, k: int(s[:k]) + int(s[k:k + 2]) / 60 + float(s[k + 2:]) / 3600
    return flat(d(north, 2), d(east, 3))
r1 = lambda p: [round(p[0], 1) + 0.0, round(p[1], 1) + 0.0]
def line(pts):   # one decimal, no point twice in a row
    keep = []
    for p in map(r1, pts):
        if not keep or p != keep[-1]: keep.append(p)
    return keep
each = lambda g: list(getattr(g, "geoms", [g]))   # the parts of a shape
ring = lambda pts: (lambda k: k[:-1] if k[0] == k[-1] else k)(line(pts))   # an outline without its first point again at the end

# ---------- what the AIP says
WIDTH, DISPLACED, SHOULDER = 45, 300, 7.5   # the shoulders are not in the AIP: OpenStreetMap's grass begins 30 m from the centre line on both sides
T18, T36 = dms("184651.80", "0985746.52"), dms("184510.94", "0985746.26")
CONCRETE36 = 100   # "100 m from THR 36 is concrete", and so are the 300 m before threshold 18; the rest is asphalt
TAXIWAY = {   # name: width, surface. P1 to P4 are not in the AIP's table: 23 m is the gap in the grass, the asphalt is seen on aerial pictures
    "A": (23, "concrete"), "B": (23, "asphalt"), "C": (23, "asphalt"), "D": (28, "asphalt"), "E": (28, "asphalt"), "F": (23, "concrete"),
    "G": (23, "asphalt"), "H": (23, "concrete"), "P": (23, "concrete"), "P5": (35, "concrete"), "P6": (35, "concrete"), "Q": (23, "concrete"),
    "P1": (23, "asphalt"), "P2": (23, "asphalt"), "P3": (23, "asphalt"), "P4": (23, "asphalt")}
# Where the surface changes along a taxiway (read off an aerial picture), or where D, P5 and P6 end and the curves begin that lead on to P and Q:
# axis (0 = x, 1 = z) and places on it, then width and surface of the parts in rising order.
PARTS = {"P": (1, (806, 1854), ((23, "concrete"), (23, "asphalt"), (23, "concrete"))), "E": (0, (-2218,), ((28, "asphalt"), (28, "concrete"))),
         "G": (0, (-2251,), ((23, "asphalt"), (23, "concrete"))), "D": (0, (-2210,), ((28, "asphalt"), (23, "asphalt"))),
         "P5": (0, (-2145, -2091), ((23, "concrete"), (35, "concrete"), (23, "concrete"))),
         "P6": (0, (-2145, -2100), ((23, "concrete"), (35, "concrete"), (23, "concrete")))}
STANDS = """1 184615.50 0985801.50 ATR72 | 2 184614.18 0985802.17 B737-400 | 3 184613.59 0985803.05 B747-400 | 3A 184613.00 0985802.17 B737-400
 | 4 184611.23 0985803.05 B747-400 | 5 184608.82 0985803.05 B747-400 | 6 184606.51 0985803.04 B747-400 | 7 184604.16 0985803.03 B747-400
 | 8 184601.81 0985803.03 B747-400 | 9 184600.03 0985802.92 B737-900 | 10 184559.44 0985803.02 B747-400 | 11 184558.86 0985802.91 ATR72
 | 12 184557.68 0985802.90 B737-900 | 13 184557.09 0985803.02 B747-400 | 14 184556.50 0985802.91 ATR72 | 15 184555.32 0985802.98 B737-900
 | 16 184555.01 0985803.00 A300 | 17 184554.11 0985802.98 DH8D | 18 184553.21 0985802.99 A300 | 19 184552.90 0985802.98 B737-900
 | 20L 184550.99 0985802.78 A320neo | 20 184550.11 0985802.92 B747-400 | 20R 184549.23 0985802.77 A320neo
 | VIP1 184618.54 0985756.76 - | VIP2 184618.54 0985757.56 -"""
BRIDGES = ("3", "4", "5", "6", "7", "8")   # the stands with a passenger bridge
LIKE = {"20L": "17", "20": "18", "20R": "17"}   # OpenStreetMap lacks the lines of these three; the parking chart draws them like those of 17 and 18
# Stand 1 was painted anew: on the aerial picture of 10 January 2026 the line that the AIP's point and OpenStreetMap still have is taken off, and a
# new one leads straight east to a stop bar 15 m south of that point. Both ways in, read off that picture; between taxiway and number no line is seen
ANEW = {"1": ([(-2097.7, 1945.5), (-2094.6, 1938.2), (-2091.1, 1932.7), (-2084.4, 1929), (-2078.4, 1928.8), (-2072.9, 1930.8), (-2068.4, 1932.6), (-1984.6, 1932.6)],
              [(-2093, 1952.8), (-2088.6, 1948.3), (-2083.9, 1944.2), (-2077.9, 1940.3), (-2074.1, 1935.6), (-2072.6, 1932.6), (-2068.4, 1932.6)])}
# How far from the runway's centre line the holding position is painted, on the taxiway's own centre line. The parking chart has 91 m
# for E; the others are read off an aerial picture. On the slanting taxiways the whole bar has to be 90 m away, so its middle is further.
HOLD = {"A": 103.7, "B": 90, "C": 90, "D": 125, "E": 90, "F": 90, "G": 90, "H": 132}
PAPI = {"18": 398, "36": 398}   # metres from the threshold, read off an aerial picture; the AIP has only the angle and "both sides"
AIDS = [("localizer", "184707.4", "0985746.6", 2.3), ("glide path", "184521.6", "0985742.1", None), ("DVOR/DME", "184558.0", "0985740.4", 5),
        ("TACAN", "184631.9", "0985738.7", None), ("antenna", "184555.7", "0985740.6", 9), ("LLWAS", "184456.2", "0985738.2", 18),
        ("LLWAS", "184534.9", "0985739.0", 15), ("LLWAS", "184659.2", "0985740.2", 12)]   # height = the AIP's top above sea level less the runway's there
WINDSOCKS = [(-2316, 1219), (-2328, 3452)]   # each in a white ring of 9 m radius; "WDI" on the ground movement chart, the place read off an aerial picture
FUEL = 2550   # m3 in five Jet A-1 tanks (AD 2.4)
# since 2 April 2026, to 14 June 2028 (AIP SUP A20/26): "new cargo terminal, control post 2 and ground service equipment area"
WORKS = ["184546.62 0985804.00", "184553.81 0985804.06", "184553.91 0985808.34", "184548.82 0985808.13", "184544.76 0985805.36", "184546.61 0985805.22"]

# ---------- what the ids in OpenStreetMap are, by the names on the AIP's charts
PART = {125662885: "P1", 125662881: "P2", 125662886: "P3", 550157933: "P4", 125662889: "C", 201104658: "D", 201104660: "D", 550157944: "D", 550157929: "E",
        550157930: "E", 550157931: "Q", 550157932: "Q", 550157942: "P5", 550157943: "P5", 125663398: "P6", 125663400: "P6", 550156401: "P6",
        550157937: "F", 550157938: "F", 550157939: "F", 550157940: "F", 550157934: "G", 550157936: "G"}
DISPLACED_WAY, FAST_EXIT = 550156389, 201104658   # the first is drawn as a taxiway but it is the runway's displaced 300 m
ON_CONCRETE = (550157929, 550157930, 550157934, 550157936)   # curves of E and G beyond the joint
# C, D and H where they meet the runway, drawn anew: OpenStreetMap's lines lie up to 12 m beside the paint there, and D leaves the runway 80 m too
# early. Way: the point from which on its line is replaced, and the new points, a few numbers read off an aerial picture; the last one lies on the
# runway's line. The painted curves pass within 0.4 m of the round line through them.
NEW_LINES = {22913054: ((-2378.1, 972.8), [(-2372.8, 970.6), (-2388.3, 974.7), (-2402.1, 983), (-2413.4, 994.4), (-2419.9, 1010), (-2422, 1022)]),
             125662889: ((-2378.1, 972.8), [(-2372.8, 970.6), (-2387.9, 966), (-2401.8, 958.1), (-2411.9, 945.7), (-2418.4, 931), (-2420.9, 921), (-2422, 910)]),
             201104660: ((-2337.8, 1365.3), [(-2328.7, 1360), (-2341, 1375), (-2354.1, 1382.8), (-2371.7, 1386.5), (-2389.4, 1383.7), (-2402.8, 1377.2), (-2413.4, 1366.7), (-2418.2, 1354), (-2421.3, 1338), (-2422, 1326)]),
             201104659: ((-2337.8, 1365.3), [(-2328.7, 1360)]),
             550156397: ((-2208.6, 3696.8), [(-2209.3, 3696.1), (-2297, 3847.6), (-2305.6, 3863), (-2317, 3875.6), (-2331.8, 3883.8), (-2349.3, 3886.3), (-2429, 3886.3)]),
             550157936: ((-2208.6, 3696.8), [(-2209.3, 3696.1)])}   # from G to H: only its end, which lies on H
# The rapid exit itself needs only three numbers from the picture. It is a circle of 550 m, the least that ICAO Annex 14 allows such an exit: where it
# touches the runway's direction (metres from threshold 18, and to the east of the centre line) and the angle at which it goes straight on to P.
# Drawn like that it lies within 0.2 m of the paint all along (49 places from the runway to the holding position were measured).
EXIT_D = {"way": 201104658, "radius": 550, "at": 866.5, "beside": 1, "angle": 30.75}
# The other lines: x and z of points on OpenStreetMap's line, and how far to the east and to the south the paint lies from there. With them P keeps
# its 240 m from the runway's centre line all along. What lies within 15 m moves with the line, further away less and less.
MOVED = [[(-2185.4, 2480, 0, 0), (-2188.2, 2700, 2.1, 0), (-2190.8, 2877, 4.1, 0), (-2190.7, 3200, 3.3, 0), (-2190.6, 3605, 2.1, 0), (-2193, 3660, 0, 0)],   # P
         [(-2187.6, 793.9, 0, 0), (-2199.4, 774, 2.4, -1.6), (-2335, 544.2, 2.4, -1.8), (-2350, 523.7, 2, -1.5), (-2367.7, 513.4, 0, 1), (-2396, 515.5, 1, 2), (-2420.9, 534.9, 0, 2)],   # A
         [(-2426, 1868.6, 0, -0.4), (-2380, 1869, 0, -0.5), (-2230, 1870.6, 0, -1.2), (-2205, 1870.7, 0, -1.2), (-2184, 1872.9, 0, 0)], [(-2426.8, 2926.7, 0, -2.4), (-2382, 2926.4, 0, -2.1), (-2235, 2925.1, 0, -0.4), (-2200, 2925, 0, 0)],   # E, F
         [(-2428.6, 3640, 0, -3.2), (-2382, 3639, 0, -2.4), (-2294, 3637, 0, 0), (-2255, 3636.2, 0, 0.9), (-2235, 3635.8, 0, 1), (-2205, 3635, 0, 0)]]   # G
APRON = {22913058: "South apron and north apron", 125662888: "RTAF apron", 388972004: "RTAF north apron"}
KIND = {58309446: ("terminal", "Passenger terminal"), 786472126: ("terminal", ""), 385426184: ("cargo", "Cargo terminal"), 385426188: ("cargo", "Cargo terminal"),
        385426187: ("cargo", "Airport customs"), 96775230: ("hangar", "RTAF hangar"), 550163296: ("fire", "Fire station"), 550163297: ("fire", "Fire station"),
        844520608: ("fire", "RTAF fire station"), 823465317: ("tower", "Tower of the Meteorological Center"), 982814268: ("other", "Northern Meteorological Center"),
        106083757: ("other", "AEROTHAI office"), 550156392: ("other", "AEROTHAI office"), 789187360: ("other", "Ground service equipment station"),
        878220773: ("other", "Car park building"), 550145415: ("other", "Airport office")}
HEIGHT = {878220773: (25.5, "aerial"), 823465317: (27, "aerial"), 125662879: (5.5, "guess")}   # the last is one of two like rows of aircraft shelters; Google saw it half open
# Towers without a building of their own in OpenStreetMap: id there (0 = none), name, x, z, half the width or radius, height, corners.
# The old control tower is the one on the AIP's charts and in OpenStreetMap. The new one was a finished shell in January 2026: its crane had stood at
# 184618.00N 0985802.90E (AIP SUP A2/25), 15 m from here; the place is the one where Google's height raster of 2023 has it.
TOWERS = [(5313879460, "Control tower", -2041.5, 1837, 4.5, 23, 4), (0, "New control tower (being built)", -1956, 1844, 4, 43, 8)]
HEAD = {0: {"r": 8, "from": 35}}   # its top is a round drum, twice as wide as the shaft
RADAR = (550157947, "Radar station (SSR)", 28)
NEW_OFFICE, OLD_CAR_PARK = Point(-1915, 1837), 844519063   # the new tower and its office building stand where OpenStreetMap still has a car park
HUTS = [Point(-2008, 1179), Point(-2632, 3579)]   # two huts Google has no height for; they are there on the aerial picture
GUESS = {"terminal": 12, "tower": 25, "hangar": 10, "cargo": 10, "fire": 6, "fuel": 5, "roof": 4.5, "military": 5, "other": 5}

# ---------- reading
data = json.load(open(osm))
ways, nodes = {}, []
for e in data["elements"]:
    t = e.get("tags") or {}
    if e["type"] == "node": nodes.append((t, flat(e["lat"], e["lon"]), e["id"]))
    elif e["type"] == "way": ways[e["id"]] = (dict(ways[e["id"]][0], **t) if e["id"] in ways else t, [flat(p["lat"], p["lon"]) for p in e["geometry"]])
    else:
        for m in e["members"]:   # the parts of a building or of the border: they take the tags of the whole
            if m["type"] == "way" and m["role"] != "inner" and m.get("geometry"):
                g, own = [flat(p["lat"], p["lon"]) for p in m["geometry"]], ways.get(m["ref"], ({}, 0))[0]
                ways[m["ref"]] = ({**(t if t.get("building") else {}), **own, "part of": t.get("aeroway", "")}, g)
def of(key, *values): return [(k, t, g) for k, (t, g) in ways.items() if key in t and (not values or t[key] in values)]
border = [g for _, t, g in of("part of", "aerodrome")]
outline = border.pop(0)
while border:   # the pieces of the border, end to end
    k = min(range(len(border)), key=lambda i: min(math.dist(outline[-1], border[i][0]), math.dist(outline[-1], border[i][-1])))
    g = border.pop(k)
    outline = outline + (g if math.dist(outline[-1], g[0]) < math.dist(outline[-1], g[-1]) else g[::-1])[1:]
inside = Polygon(outline).buffer(0)

def houses_of_the_map(path):   # readBuildings of web/buildings.js
    b = open(path, "rb").read()
    n, at, x0, z0 = int.from_bytes(b[4:8], "little"), 12, 0, 0
    def whole():
        nonlocal at
        v = s = 0
        while True:
            c = b[at]; at += 1; v |= (c & 127) << s; s += 7
            if c < 128: return v
    signed = lambda: (lambda v: -(v + 1) // 2 if v & 1 else v // 2)(whole())
    for _ in range(n):
        x0 += signed(); z0 += signed(); m, h = whole(), whole(); x, z = x0, z0; p = [(x / 10, z / 10)]
        for _ in range(m - 1): x += signed(); z += signed(); p.append((x / 10, z / 10))
        yield p, (h >> 2) / 10, h & 2
near = box(*inside.bounds).buffer(250)
known = [(g if g.is_valid else g.buffer(0), h, sure, i) for i, (g, h, sure) in enumerate((Polygon(p), h, not f) for p, h, f in houses_of_the_map(houses)) if near.contains(Point(g.exterior.coords[0]))]
tree = STRtree([k[0] for k in known])

# ---------- the runway
long = math.dist(T18, T36)
ux, uz = (T36[0] - T18[0]) / long, (T36[1] - T18[1]) / long   # along the runway, to the south
on = lambda d: (T18[0] + ux * d, T18[1] + uz * d)   # the point on the centre line d metres south of threshold 18
along = lambda p: (p[0] - T18[0]) * ux + (p[1] - T18[1]) * uz
across = lambda p: (p[0] - T18[0]) * uz - (p[1] - T18[1]) * ux   # metres east of the centre line
runway = {"name": "18/36", "width": WIDTH, "ends": {"north": r1(on(-DISPLACED)), "south": r1(T36)}, "thresholds": {"18": r1(T18), "36": r1(T36)},
          "elevation": {"18": 315.74, "36": 306.944}, "shoulder": SHOULDER,
          "surfaces": [{"from": r1(on(a)), "to": r1(on(b)), "surface": s} for a, b, s in
                       ((-DISPLACED, 0, "concrete"), (0, long - CONCRETE36, "asphalt"), (long - CONCRETE36, long, "concrete"))]}

# ---------- taxiways: named, joined to the runway's real centre line, with the official widths
for k, (old, new) in NEW_LINES.items():
    t, g = ways[k]; i = next(i for i, p in enumerate(g) if math.dist(p, old) < 0.2)
    ways[k] = (t, g[:i] + new if i else new)
def exit_d(way, radius, at, beside, angle):   # from the straight part to the runway
    turn, spot = math.radians(angle), lambda d, e: (on(d)[0] + uz * e, on(d)[1] - ux * e)   # d metres south of threshold 18, e metres east of the centre line
    return [spot(at - radius * math.sin(a), beside + radius * (1 - math.cos(a))) for a in (turn * k / 10 for k in range(10, 1, -1))] + [spot(at - 29.5, beside + 0.5), on(at - 14.5)]   # its last metres are eased a little
ways[EXIT_D["way"]] = (ways[EXIT_D["way"]][0], [NEW_LINES[201104659][1][-1]] + exit_d(**EXIT_D))
def split(g, axis, at):   # a line cut in two where it passes a value of x or z, the part with the smaller values first
    if g[0][axis] > g[-1][axis]: g = g[::-1]
    i = next((i for i in range(len(g) - 1) if g[i][axis] <= at <= g[i + 1][axis]), None)
    if i is None: return (g, []) if g[-1][axis] < at else ([], g)
    a, b = g[i], g[i + 1]; f = (at - a[axis]) / (b[axis] - a[axis]); mid = (a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)
    return g[:i + 1] + [mid], [mid] + g[i + 1:]
def onto_runway(g):   # an end that is on OpenStreetMap's centre line moves to the real one; an end that stops short of it goes on to it
    for _ in range(2):
        g = g[::-1]
        d, a = abs(across(g[-1])), along(g[-1])
        if d < WIDTH / 2 + 10 and -DISPLACED - 5 < a < long + 5: g = (g[:-1] if d < 4 else g) + [on(a)]
    return g
concrete = unary_union([Polygon(g) for _, _, g in of("aeroway", "apron")])
taxiways = []
for k, t, g in of("aeroway", "taxiway"):
    if k == DISPLACED_WAY: continue
    ref = t.get("ref") or PART.get(k, "")
    if ref == "A":   # its curve onto the runway is the first bit of the displaced 300 m
        rest = ways[DISPLACED_WAY][1]
        g = g + rest[1:next(i for i, p in enumerate(rest) if abs(across(p)) < 4) + 1]
    g = onto_runway(g)
    width, surface = TAXIWAY.get(ref, (23, "concrete"))   # without a name: only the line along the RTAF apron
    if k in PART and k != FAST_EXIT: width = min(width, 23)   # a curve is only the line that a nose wheel follows
    if k in ON_CONCRETE: surface = "concrete"
    parts = [(width, surface, g)]
    if ref in PARTS and k not in PART:
        axis, places, kinds = PARTS[ref]; parts = []
        for at, (w, s) in zip(places + (math.inf,), kinds):
            head, g = split(g, axis, at) if at < math.inf else (g, [])
            parts.append((w, s, head))
    if ref in ("P1", "P2", "P3", "P4"):   # beyond the edge of the apron its concrete goes on
        parts = [(width, kind, list(q.coords)) for kind, cut in ((surface, LineString(g).difference(concrete)), ("concrete", LineString(g).intersection(concrete)))
                 for q in each(cut) if q.length > 1]
    for w, s, p in parts:
        if len(p) > 1: taxiways.append({"ref": ref, "width": w, "surface": s, "p": line(p)})
again = True
while again:   # pieces of one taxiway that go straight on into each other become one line
    again = False
    for a in taxiways:
        for b in taxiways:
            if a is b or (a["ref"], a["width"], a["surface"]) != (b["ref"], b["width"], b["surface"]): continue
            for p, q in ((a["p"], b["p"]), (a["p"], b["p"][::-1]), (a["p"][::-1], b["p"])):
                if p[-1] != q[0]: continue
                turn = abs((math.atan2(p[-1][1] - p[-2][1], p[-1][0] - p[-2][0]) - math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]) + math.pi) % (2 * math.pi) - math.pi)
                if turn < math.radians(25) and not again: a["p"] = p + q[1:]; taxiways.remove(b); again = True
        if again: break
taxiways.sort(key=lambda t: (t["ref"] == "", t["ref"], -LineString(t["p"]).length))
aprons = [{"name": APRON.get(k, ""), "surface": "concrete", "p": ring(g), "holes": []} for k, t, g in of("aeroway", "apron")]

# ---------- stands: the line comes from OpenStreetMap, the point where it ends from the AIP
drawn = [g for _, _, g in of("aeroway", "parking_position")]
stands, shape_of = [], {}
for ref, north, east, largest in (s.split() for s in STANDS.split("|")):
    stop, like = dms(north, east), LIKE.get(ref)
    if ref.startswith("VIP"):   # P4 ends at the first. The second has no line in any source: a straight one of 40 m, nose to the south as on the chart
        p4 = ways[125662882][1]
        g, second = (p4[-2:-1] if ref == "VIP1" else [(stop[0], stop[1] - 40)]), None
    elif like:
        g, second = [[(x, z + stop[1] - shape_of[like][2]) for x, z in s] for s in shape_of[like][:2]]
    else:
        g = min(drawn, key=lambda g: min(math.dist(stop, g[0]), math.dist(stop, g[-1])))
        second = next(q for q in drawn if q is not g and (q[0] in g[1:-1] or q[-1] in g[1:-1]))   # the way in from the other side
        if second[0] in g[1:-1]: second = second[::-1]
        if math.dist(stop, g[0]) < math.dist(stop, g[-1]): g = g[::-1]
        g = g[:g.index(second[-1]) + 1]   # the straight part is drawn anew, from where the two curves meet to the stop
        if min(LineString(t["p"]).distance(Point(g[0])) for t in taxiways) > 3:   # stand 10: its curve begins beside the taxiway; the start of the other one, mirrored
            g = [(second[0][0], 2 * g[-1][1] - second[0][1])] + g
        shape_of[ref] = (g, second, stop[1])
    s = {"ref": ref, "p": line(g + [stop])}
    if second: s["second"] = line(second)
    if ref in ANEW: s["p"], s["second"] = map(line, ANEW[ref])
    if largest != "-": s["largest"] = largest
    if ref in BRIDGES: s["bridge"] = True
    stands.append(s)

# ---------- gates, bridges
gates = sorted(({"ref": t["ref"], "at": r1(p)} for t, p, _ in nodes if t.get("aeroway") == "gate"), key=lambda g: int(g["ref"]))
hall = Polygon(ways[58309446][1])
bridges = []   # drawn up to the stand's line; cut back to 2 m beside it, where an A320 or a 737 has its door
for k, t, g in of("aeroway", "jet_bridge"):
    if hall.distance(Point(g[0])) > hall.distance(Point(g[-1])): g = g[::-1]
    at = min((s for s in stands if s["ref"] in BRIDGES), key=lambda s: LineString(s["p"]).distance(Point(g[-1])))
    cut = LineString(g).difference(LineString(at["p"]).buffer(2))
    bridges.append({"ref": at["ref"], "p": line(each(cut)[0].coords)})
bridges.sort(key=lambda b: b["ref"])

# ---------- buildings and tanks
farm = Polygon(next(g for _, t, g in of("aeroway", "fuel")))
wanted = unary_union([inside, farm.buffer(1), box(-1790, 1800, -1645, 2425)])   # inside the border, the fuel farm, and the terminal's forecourt with the car park building
def height(poly, t, kind, k):
    if k in HEIGHT: return HEIGHT[k]
    if t.get("height"): return float(t["height"].split()[0]), "osm"
    if t.get("building:levels"): return float(t["building:levels"]) * 3.2, "osm"
    hits = [(poly.intersection(known[i][0]).area, known[i][1]) for i in tree.query(poly) if known[i][2]]
    if sum(a for a, _ in hits) > 0.3 * poly.area: return sum(a * h for a, h in hits) / sum(a for a, _ in hits), "overture+google"
    return GUESS[kind], "guess"
def is_round(g):   # 10 corners or more, all as far from the middle
    c = Polygon(g).centroid; r = [math.dist((c.x, c.y), p) for p in g[:-1]]
    return len(r) > 9 and max(r) - min(r) < 0.6 and (c.x, c.y, sum(r) / len(r))
buildings, tanks, seen = [], [], []
for k, t, g in sorted(of("building"), key=lambda w: w[0]):
    if len(g) < 4: continue
    poly = Polygon(g)
    if not poly.is_valid: poly = poly.buffer(0)
    if poly.geom_type != "Polygon" or not wanted.contains(poly.centroid): continue
    seen.append(poly)
    kind, name = KIND.get(k, ("", ""))
    if farm.contains(poly.centroid):
        if (c := is_round(g)) and c[2] < 6: tanks.append(c); continue
        kind = "fuel"
    if not kind:
        kind = "hangar" if "hangar" in (t["building"], t.get("aeroway")) else "roof" if t["building"] == "roof" else \
               "military" if poly.centroid.y < 1812 and inside.contains(poly.centroid) and poly.centroid.x > -2200 else "other"
    h, how = height(poly, t, kind, k)
    buildings.append({"id": k, "kind": kind, "name": name, "p": ring(poly.exterior.coords), "holes": [ring(q.coords) for q in poly.interiors], "h": round(h, 1), "from": how})
pavement = unary_union([LineString(t["p"]).buffer(t["width"] / 2 + 5) for t in taxiways] + [LineString([on(-DISPLACED), on(long)]).buffer(40), concrete.buffer(-3)])
for g, h, sure, i in known:   # real buildings that OpenStreetMap lacks are taken from the map's own outlines, with their number there as a negative id
    if not wanted.contains(g.centroid) or sum(g.intersection(q).area for q in seen) > 0.2 * g.area: continue
    m = g.minimum_rotated_rectangle.exterior.coords; a, b = math.dist(m[0], m[1]), math.dist(m[1], m[2])
    if farm.contains(g.centroid) and 60 < g.area < 80 and max(a, b) < 1.1 * min(a, b):   # two of the five tanks; their outlines lie 4.4 m too far east of the three in OpenStreetMap
        tanks.append((g.centroid.x - 4.4, g.centroid.y, math.sqrt(g.area / math.pi))); continue
    hut = any(g.contains(p) for p in HUTS)
    if not (sure or hut) or g.area < 30 or g.intersects(pavement): continue   # without a height, or on a taxiway: cars, aircraft, red paint taken for a roof
    kind = "fuel" if farm.contains(g.centroid) else "military" if g.centroid.y < 1812 and inside.contains(g.centroid) and g.centroid.x > -2200 else "other"
    name = "New office building beside the new control tower" if g.contains(NEW_OFFICE) else ""
    buildings.append({"id": -i, "kind": kind, "name": name, "p": ring(g.exterior.coords), "holes": [], "h": 3.5 if hut else round(h, 1), "from": "guess" if hut else "overture+google"})
for k, name, x, z, r, h, n in TOWERS:
    turn = math.pi / n; far = r / math.cos(turn)
    corners = [(x + far * math.cos(turn + i * 2 * turn), z + far * math.sin(turn + i * 2 * turn)) for i in range(n)]
    buildings.append(dict({"id": k, "kind": "tower", "name": name, "p": ring(corners), "holes": [], "h": h, "from": "aerial"}, **({"head": HEAD[k]} if k in HEAD else {})))
buildings.append({"id": RADAR[0], "kind": "tower", "name": RADAR[1], "p": ring(ways[RADAR[0]][1]), "holes": [], "h": RADAR[2], "from": "aerial"})
tall = FUEL / sum(math.pi * r * r for _, _, r in tanks)   # all as high as each other: the AIP has only what they hold together
tanks = [{"at": r1((x, z)), "r": round(r, 1), "h": round(tall, 1)} for x, z, r in sorted(tanks, key=lambda q: q[1])]

# ---------- the ground: grass, and what is paved
def areas(rows, area):
    for k, t, g in rows:
        if len(g) < 4: continue
        for q in each(Polygon(g).buffer(0).intersection(area)):
            if q.geom_type == "Polygon" and q.area > 20: yield {"p": ring(q.exterior.coords)}
def outlines(g, small, hole, **more):
    return [{**more, "p": ring(q.exterior.coords), "holes": [ring(h.coords) for h in q.interiors if Polygon(h).area > hole]} for q in each(g) if q.area > small]
grass = list(areas(of("landuse", "grass"), inside))
lawn = unary_union([Polygon(g["p"]).buffer(0) for g in grass])
strip = lambda p, w: LineString(p).buffer(w / 2, cap_style="flat")
strips = {k: [strip(t["p"], t["width"]) for t in taxiways if t["surface"] == k] for k in ("concrete", "asphalt")}
bare = strip([on(-DISPLACED), on(long)], WIDTH)
main = max((Polygon(a["p"]) for a in aprons), key=lambda q: q.area)
# "paved": all that is paved around the runway, the taxiways and the aprons, with the shoulders, the round corners and the stretches beyond the
# runway's ends. It is what the grass leaves free there, so no width had to be guessed.
taxi = unary_union(strips["concrete"] + strips["asphalt"])
reach = unary_union([taxi.buffer(24), main.buffer(24), strip([on(-DISPLACED - 40), on(long + 110)], 130)]).buffer(12).buffer(-12).intersection(inside)   # the last two steps close narrow gaps
paved = unary_union([reach.difference(lawn).buffer(-2).buffer(2), taxi, bare, concrete]).simplify(0.3)
# "surfaces": what aircraft roll on, joined by surface: the strips of the taxiways, the aprons, and every place that taxiway lines enclose without
# any grass in it. Whoever paints these over "paved" needs no strips.
net = unary_union([LineString(t["p"]).buffer(0.3) for t in taxiways] + [LineString([on(-DISPLACED), on(long)]).buffer(0.3)])
for hole in (Polygon(h) for g in each(net) for h in g.interiors):
    if hole.intersection(lawn).area < 0.05 * hole.area:
        strips[min(taxiways, key=lambda t: LineString(t["p"]).distance(hole.representative_point()))["surface"]].append(hole.buffer(0.5))
strips["concrete"] += [concrete, paved.intersection(box(-2175, 1854, -2110, 1925))]   # the second: between P, Q and the apron it is all concrete
rolled = {k: unary_union(g).buffer(8).buffer(-8) for k, g in strips.items()}
rolled["asphalt"] = rolled["asphalt"].difference(rolled["concrete"])
surfaces = [q for k, g in rolled.items() for q in outlines(g.intersection(paved).difference(bare).buffer(-0.2).buffer(0.2).simplify(0.15), 20, 5, surface=k)]
def moved(p, closed=False):   # a line, or the outline of a pavement, moved as MOVED says; a long side gets a point every 40 m, or its middle would stay behind
    def move(q):
        if closed and abs(across(q)) < WIDTH / 2 + 3: return q   # at the runway the pavement ends where it ends
        far, a, b, t = 45, None, None, 0
        for a1, b1 in (pair for row in MOVED for pair in zip(row, row[1:])):
            l = math.dist(a1[:2], b1[:2]); f = min(1, max(0, ((q[0] - a1[0]) * (b1[0] - a1[0]) + (q[1] - a1[1]) * (b1[1] - a1[1])) / l ** 2)); d = math.dist(q, (a1[0] + (b1[0] - a1[0]) * f, a1[1] + (b1[1] - a1[1]) * f))
            if d < far: far, a, b, t = d, a1, b1, f
        share = min(1, (45 - far) / 30); return q if a is None else (q[0] + (a[2] + (b[2] - a[2]) * t) * share, q[1] + (a[3] + (b[3] - a[3]) * t) * share)
    out = []
    for i, a in enumerate(p):
        b = p[(i + 1) % len(p)]; n = 1 if not closed and i == len(p) - 1 else math.ceil(math.dist(a, b) / 40) or 1
        part = [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(n)]; to = list(map(move, part))
        out += to if any(math.dist(q, r) > 0.05 for q, r in zip(to, part)) else [a]
    return out
for t in taxiways: t["p"] = line(moved(t["p"]))
for q in surfaces: q["p"] = ring(moved(q["p"], True)); q["holes"] = [ring(moved(h, True)) for h in q["holes"]]
free = lambda a, b: LineString([on(a), on(b)]).difference(lawn).length
runway["beyond"] = {"north": round(free(-DISPLACED - 60, -DISPLACED)), "south": round(free(long, long + 150))}   # metres of pavement beyond the ends, as wide as the runway with its shoulders
runway["papi"] = PAPI
west = paved.difference(strip([on(-400), on(long + 200)], WIDTH + 2 * SHOULDER + 2)).buffer(-4, join_style="mitre").buffer(4, join_style="mitre").simplify(0.5)
runway["pads"] = [{"p": ring(q.exterior.coords), "closed": True} for q in each(west) if q.area > 1000 and across(q.centroid.coords[0]) < 0]   # marked with a yellow cross

# ---------- holding positions, on the moved lines
holds = []
for ref, away in HOLD.items():
    for t in taxiways:
        if t["ref"] != ref or abs(across(t["p"][0])) > 1 and abs(across(t["p"][-1])) > 1 or LineString(t["p"]).length < 150: continue
        g = t["p"] if abs(across(t["p"][-1])) < 1 else t["p"][::-1]   # towards the runway
        for a, b in zip(g, g[1:]):
            if across(a) >= away > across(b):
                f, l = (across(a) - away) / (across(a) - across(b)), math.dist(a, b)
                holds.append({"ref": ref, "at": r1((a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)), "along": [round((b[0] - a[0]) / l, 3), round((b[1] - a[1]) / l, 3)]})
                break

# ---------- roads, car parks, fence
grounds = unary_union([inside.buffer(12), wanted])   # the road that follows the fence on the outside is one of the airport's
no_road = paved.difference(main.buffer(24))   # OpenStreetMap has a road on the shoulders of the taxiways; there is none to be seen
def road_width(t):
    if t.get("width"): return float(t["width"].split()[0])
    if t.get("lanes"): return max(4, 3.2 * int(t["lanes"]))
    return {"parking_aisle": 5, "driveway": 4.5}.get(t.get("service"), 4 if t.get("oneway") == "yes" else 6)
roads = []
for k, t, g in of("highway", "service"):
    road = LineString(g)
    for q in each(road.intersection(grounds.difference(no_road))):   # short remains go, and stubs of streets that only touch the fence; a short road that is all there stays
        if q.geom_type != "LineString" or q.length < (min(15, 0.9 * road.length) if wanted.contains(q) else 60): continue
        r = {"w": round(road_width(t), 1), "p": line(q.coords)}
        if t.get("bridge") == "yes" or t.get("layer", "0") > "0": r["bridge"] = True
        if t.get("tunnel") or t.get("layer", "0").startswith("-"): r["tunnel"] = True
        roads.append(r)
parking = list(areas([w for w in of("amenity", "parking") if "building" not in w[1] and w[0] != OLD_CAR_PARK], grounds))
fence = [dict({"p": line(g)}, **({"wall": True} if t["barrier"] == "wall" else {})) for k, t, g in of("barrier", "fence", "wall") if t.get("part of") == "aerodrome"]

airport = {"credit": "© OpenStreetMap contributors (ODbL 1.0); runway, thresholds, stands, widths, radio aids: AIP Thailand, VTCC AD 2, "
                     "AIRAC AMDT 13/26 of 24 December 2026; heights: Google Open Buildings 2.5D Temporal, Overture Maps",
           "extract": data["osm3s"]["timestamp_osm_base"][:10], "runway": runway, "taxiways": taxiways, "aprons": aprons, "stands": stands,
           "holds": holds, "gates": gates, "bridges": bridges, "buildings": buildings, "tanks": tanks, "roads": roads, "parking": parking,
           "grass": grass, "paved": outlines(paved, 100, 30), "surfaces": surfaces, "fence": fence, "outline": ring(outline),
           "aids": [dict({"kind": k, "at": r1(dms(n, e))}, **({"h": h} if h else {})) for k, n, e, h in AIDS] + [{"kind": "windsock", "at": list(p)} for p in WINDSOCKS],
           "works": [{"what": "new cargo terminal", "until": "2028-06-14", "p": ring(dms(*c.split()) for c in WORKS)}]}
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
with open(out, "w") as f: json.dump(airport, f, ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in airport.items() if isinstance(v, list)}, os.path.getsize(out), "bytes")
print("taxiways", [(t["ref"], t["width"], t["surface"][:4], round(LineString(t["p"]).length)) for t in taxiways])
print("holds", [(h["ref"], h["at"]) for h in holds])
print("buildings by kind", dict(collections.Counter(b["kind"] for b in buildings)), "heights from", dict(collections.Counter(b["from"] for b in buildings)))
print("tanks", tanks)
