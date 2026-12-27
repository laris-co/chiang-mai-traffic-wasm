# How much sun Chiang Mai gets: plugins/sun/nasa.json.   python3 -I tools/make-sun.py <a new empty folder>
#
# From NASA POWER (https://power.larc.nasa.gov/, funded through the NASA Earth Science Division): what satellites saw of clouds and haze, turned into
# sunlight on the ground, for every hour of 2016 to 2025. The cell round Chiang Mai is one degree wide, some 100 km: one figure for the whole city.
# Made from it: a typical day for each month, hour by hour in the time of Chiang Mai, in watts for a square metre.
#   beam   straight from the Sun, on a surface that faces it       sky    from the rest of the sky, on level ground
#   flat   both together on level ground                            clear  the same if there never were a cloud
import datetime, json, os, sys, time, urllib.request
LAT, LON, YEARS, WORK = 18.79, 98.99, range(2016, 2026), sys.argv[1]
NAMES = {"beam": "ALLSKY_SFC_SW_DNI", "sky": "ALLSKY_SFC_SW_DIFF", "flat": "ALLSKY_SFC_SW_DWN", "clear": "CLRSKY_SFC_SW_DWN"}
URL = "https://power.larc.nasa.gov/api/temporal/hourly/point?parameters=" + ",".join(NAMES.values()) + f"&community=RE&longitude={LON}&latitude={LAT}&format=JSON&time-standard=UTC&start=%d0101&end=%d1231"
total, version = {}, ""
for y in YEARS:   # it gives a year at a time
    path = os.path.join(WORK, f"y{y}.json")
    if not os.path.exists(path):
        with urllib.request.urlopen(urllib.request.Request(URL % (y, y), headers={"User-Agent": "sun-map-script/1.0"}), timeout=120) as r: open(path, "wb").write(r.read())
        time.sleep(1)
    d = json.load(open(path)); p, version = d["properties"]["parameter"], d["header"]["api"]["version"]
    for t in p[NAMES["flat"]]:
        row = [p[n][t] for n in NAMES.values()]
        if min(row) < 0: continue   # -999: not known
        at = datetime.datetime.strptime(t, "%Y%m%d%H") + datetime.timedelta(hours=7); s = total.setdefault((at.month, at.hour), [0] * 5)
        for i, v in enumerate(row): s[i] += v
        s[4] += 1
out = {"source": f"NASA Langley Research Center, POWER Project, Hourly API {version}, {min(YEARS)} to {max(YEARS)}", "url": "https://power.larc.nasa.gov/", "read": "2026-12-27", "unit": "W/m2, mean of the hour that begins then, time of Chiang Mai", "place": [LAT, LON]}
for i, n in enumerate(NAMES): out[n] = [[round(total[(m, h)][i] / total[(m, h)][4]) for h in range(24)] for m in range(1, 13)]
line = lambda v: json.dumps(v, separators=(",", ":"))
text = "{\n" + ",\n".join(f'  "{k}": ' + ("[\n    " + ",\n    ".join(map(line, v)) + "\n  ]" if k in NAMES else json.dumps(v)) for k, v in out.items()) + "\n}\n"
path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "plugins/sun/nasa.json"); open(path, "w").write(text)
print(sum(s[4] for s in total.values()), "hours,", len(text), "bytes; kWh for a square metre of level ground a day:", [round(sum(r) / 1000, 2) for r in json.loads(text)["flat"]])
