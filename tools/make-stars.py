# The stars one sees without a telescope: plugins/solar/stars.bin.   python3 -I tools/make-stars.py <a new empty folder>
#
# From Wikidata (CC0): every item with a visual magnitude below 4.6 and a place in the sky (J2000), less what is no star (clusters, galaxies, novae,
# planets). Parts of one double star that lie on each other for the eye count once, the brightest of them. The numbers of stars agree with those of
# the Bright Star Catalogue: 48 above magnitude 2, 174 above 3, 512 above 4.
#
# Six bytes for each star, the brightest first: right ascension (16 bit, 65536 = 360 degrees), declination (16 bit signed, 32767 = 90 degrees),
# magnitude ((m + 2) * 32), colour B-V ((c + 0.5) * 64; 255: not known).
import json, math, os, struct, sys, time, urllib.parse, urllib.request
OUT, WORK = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "plugins/solar/stars.bin"), sys.argv[1]
AGENT, V, B = {"User-Agent": "star-list-script/1.0", "Accept": "application/sparql-results+json"}, "Q4892529", "Q6746395"
def ask(url, q): return json.load(urllib.request.urlopen(urllib.request.Request(url, data=urllib.parse.urlencode({"query": q, "format": "json"}).encode(), headers=AGENT), timeout=100))["results"]["bindings"]
def kept(name, make):   # what was asked once is not asked again
    path = os.path.join(WORK, name)
    if not os.path.exists(path): json.dump(make(), open(path, "w"))
    return json.load(open(path))
# a search through millions of magnitudes: QLever answers it in a second, Wikidata's own service gives up after 60
rows = kept("stars.json", lambda: ask("https://qlever.dev/api/wikidata", "PREFIX wdt: <http://www.wikidata.org/prop/direct/> PREFIX p: <http://www.wikidata.org/prop/> PREFIX ps: <http://www.wikidata.org/prop/statement/> PREFIX pq: <http://www.wikidata.org/prop/qualifier/> SELECT ?star ?ra ?dec ?mag ?band WHERE { ?star p:P1215 ?s . ?s ps:P1215 ?mag . FILTER(?mag < 4.6) ?star wdt:P6257 ?ra . ?star wdt:P6258 ?dec . OPTIONAL { ?s pq:P1227 ?band } }"))
stars = {}
for r in rows:
    e = stars.setdefault(r["star"]["value"].rsplit("/", 1)[1], {"at": (float(r["ra"]["value"]), float(r["dec"]["value"])), V: [], B: []}); band = r.get("band", {}).get("value", "").rsplit("/", 1)[-1]
    if band in (V, B): e[band].append(float(r["mag"]["value"]))
stars = {k: e for k, e in stars.items() if e[V]}
def kinds():
    out, ids = {}, list(stars)
    for i in range(0, len(ids), 350):
        for x in ask("https://query.wikidata.org/sparql", 'SELECT ?s ?t WHERE { VALUES ?s { ' + " ".join("wd:" + x for x in ids[i:i + 350]) + ' } ?s wdt:P31/rdfs:label ?t . FILTER(LANG(?t)="en") }'): out.setdefault(x["s"]["value"].rsplit("/", 1)[1], []).append(x["t"]["value"])
        time.sleep(2)
    return out
kind, NOT = kept("kinds.json", kinds), ("cluster", "galaxy", "region", "nebula", "nova", "planet", "asterism", "association", "remnant", "cloud", "group", "stream", "black hole", "quasar", "pulsar")
middle = lambda l: sorted(l)[len(l) // 2]
def unit(a, d): a, d = math.radians(a), math.radians(d); return (math.cos(d) * math.cos(a), math.cos(d) * math.sin(a), math.sin(d))
seen, out = [], []
for k, e in sorted(stars.items(), key=lambda s: middle(s[1][V])):
    if any(n in t.lower() for t in kind.get(k, []) for n in NOT): continue
    u = unit(*e["at"])
    if any(sum(p * q for p, q in zip(u, w)) > math.cos(math.radians(0.035)) for w in seen): continue
    seen.append(u); v = middle(e[V]); c = 255 if not e[B] else max(0, min(254, round((middle(e[B]) - v + 0.5) * 64)))
    out.append(struct.pack("<HhBB", round(e["at"][0] / 360 * 65536) % 65536, round(e["at"][1] / 90 * 32767), max(0, min(255, round((v + 2) * 32))), c))
open(OUT, "wb").write(b"".join(out)); print(len(out), "stars,", len(out) * 6, "bytes")
