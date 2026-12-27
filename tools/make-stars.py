# The stars one sees without a telescope, plugins/solar/stars.bin, and what they are called, plugins/solar/names.json.
#     python3 -I tools/make-stars.py <a new empty folder>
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

# ---------- names.json: { "stars": [[right ascension, declination, name, other name, constellation], ...],
#                           "figures": [[constellation, name, other name, rank 1 to 3, [ra, dec] of the name, [[ra, dec, ra, dec, ...], ...]], ...] }
# The lines of the constellations and where their names stand: d3-celestial, (c) 2015 Olaf Frohn, BSD 3-Clause (NOTICE.md). Their Thai names: the
# labels of Wikidata (CC0). Those of the stars: the same, and where Wikidata has none in Thai the usual name in Thai letters, written by hand.
# Other names are what people in Thailand call them; each was looked up: in the Thai Wikipedia, and for the Pleiades at NSTDA, which gives the
# name of the north of Thailand.
D3 = "https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/"
def load(url): return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": AGENT["User-Agent"]}), timeout=60))
lines, places = kept("lines.json", lambda: load(D3 + "constellations.lines.json")), kept("cons.json", lambda: load(D3 + "constellations.json"))
thai = kept("thai.json", lambda: {x["en"]["value"]: x.get("th", {}).get("value", "") for x in ask("https://query.wikidata.org/sparql", 'SELECT ?c ?en ?th WHERE { ?c wdt:P31 wd:Q8928 . ?c rdfs:label ?en . FILTER(LANG(?en)="en") OPTIONAL { ?c rdfs:label ?th . FILTER(LANG(?th)="th") } }')})
thai.update({"Aries": "กลุ่มดาวแกะ", "Cancer": "กลุ่มดาวปู", "Corona Austrina": thai["Corona Australis"], "Serpens Caput": thai["Serpens"], "Serpens Cauda": thai["Serpens"]})
ALSO = {"Ori": "ดาวเต่า", "UMa": "ดาวจระเข้", "Cas": "ดาวค้างคาว", "Tau": "ดาวธง"}
NAMES = """101.3 -16.7 ซิริอุส|ดาวโจร|CMa; 96.0 -52.7 คาโนปัส||Car; 219.9 -60.8 แอลฟาคนครึ่งม้า||Cen; 213.9 19.2 ดวงแก้ว|อาร์คทูรัส|Boo; 279.2 38.8 เวกา||Lyr;
79.2 46.0 คาเพลลา||Aur; 78.6 -8.2 ไรเจล||Ori; 114.8 5.2 โปรซิออน||CMi; 88.8 7.4 บีเทลจุส||Ori; 24.4 -57.2 อะเคอร์นาร์||Eri; 211.0 -60.4 เบตาคนครึ่งม้า||Cen;
297.7 8.9 อัลแตร์||Aql; 186.65 -63.1 แอลฟากางเขนใต้||Cru; 69.0 16.5 อัลดิบาแรน|โรหิณี|Tau; 247.35 -26.4 ปาริชาต|แอนทาเรส|Sco; 201.3 -11.2 รวงข้าว|สไปกา|Vir;
116.3 28.0 พอลลักซ์||Gem; 344.4 -29.6 โฟมัลฮอต||PsA; 310.4 45.3 เดเนบ||Cyg; 191.9 -59.7 เบตากางเขนใต้||Cru; 152.1 12.0 หัวใจสิงห์|เรกูลัส|Leo; 104.7 -29.0 อะดารา||CMa;
113.65 31.9 แคสเตอร์||Gem; 263.4 -37.1 ชอลา||Sco; 81.3 6.35 เบลลาทริกซ์||Ori; 187.8 -57.1 แกมมากางเขนใต้||Cru; 81.6 28.6 เอลแนท||Tau; 84.05 -1.2 อัลนิลัม||Ori;
193.5 55.96 อะลิออท||UMa; 165.9 61.75 ดูเบ||UMa; 206.9 49.3 อัลไคด์||UMa; 200.98 54.93 มิซาร์||UMa; 141.9 -8.7 อัลฟาร์ด||Hya; 37.95 89.26 ดาวเหนือ||UMi; 31.8 23.5 ฮามาล||Ari;
10.9 -18.0 ดิฟดา||Cet; 2.1 29.1 แอลเฟราทซ์||And; 177.3 14.6 เดเนโบลา||Leo; 47.04 40.96 แอลกอล||Per; 222.7 74.2 โคแคบ||UMi; 263.7 12.6 ราสอัลเฮก||Oph; 56.87 24.1 ดาวลูกไก่|ดาววี|Tau"""
table = [struct.unpack("<HhBB", o) for o in out]; table = [(a / 65536 * 360, d / 32767 * 90, m / 32 - 2) for a, d, m, c in table]
def star(row):
    where, name = row.strip().split(" ", 2)[:2], row.strip().split(" ", 2)[2]; a, d = map(float, where); u = unit(a, d)
    near = [t for t in table if sum(p * q for p, q in zip(u, unit(t[0], t[1]))) > math.cos(math.radians(0.25))]; t = min(near, key=lambda t: t[2]); return [round(t[0], 2), round(t[1], 2), *name.split("|")]
turn = lambda ra: round(ra % 360, 2)
shape, figures = {}, []
for f in lines["features"]: shape.setdefault(f["id"], []).append([[v for ra, dec in part for v in (turn(ra), round(dec, 2))] for part in f["geometry"]["coordinates"]])
for f in places["features"]:
    n, i = f["properties"]["name"], f["id"]; ra, dec = f["geometry"]["coordinates"]
    figures.append([i, thai[n].removeprefix("กลุ่มดาว"), ALSO.get(i, ""), int(f["properties"]["rank"]), [turn(ra), round(dec, 2)], shape[i].pop(0)])
assert not any(shape.values()) and all(f[1] for f in figures)
line = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))
text = '{"stars":[\n' + ",\n".join(map(line, map(star, NAMES.split(";")))) + '\n],"figures":[\n' + ",\n".join(map(line, figures)) + "\n]}\n"
open(os.path.join(os.path.dirname(OUT), "names.json"), "w", encoding="utf8").write(text); print(len(json.loads(text)["stars"]), "names of stars,", len(figures), "figures,", len(text.encode()), "bytes")
