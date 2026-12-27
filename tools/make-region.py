"""The land under the radar view: borders, coast, rivers, lakes, main roads, towns, airports and mountains within 470 km of Chiang
Mai -> plugins/sky/region.json, in metres: x is east and z south of the middle of the old city, the same as in make-city.py.

  uv run --no-project --with shapely python -I tools/make-region.py raw/region/ plugins/sky/region.json

What is not yet in raw/region/ is fetched first (about 90 MB, each answer into a folder of its own): lines, towns, mountains and
runways from OpenStreetMap through the Overpass API, airports from OurAirports. When a server is busy, run it again later: it goes
on where it stopped. For newer data, start with an empty folder.

  countries, provinces, states   lines: the borders between countries and, as the last line, the coast; between provinces of Thailand;
                                 between states of Myanmar and provinces of Laos. Each border is there once; where borders meet,
                                 they share a point.
  lakes                          outlines; the first point is not repeated at the end
  airports                       runway: its two ends; scheduled: do airlines fly there
  size                           1 large, 2 middle, 3 small; a town with size 1 is a big city or the capital of a province

Data (c) OpenStreetMap contributors, ODbL 1.0, and so is region.json. Airports: OurAirports, public domain."""
import collections, csv, heapq, json, math, os, sys, time, urllib.parse, urllib.request
from email.utils import parsedate_to_datetime
from shapely.geometry import LineString, MultiLineString, MultiPoint, Point, Polygon
from shapely.ops import linemerge, nearest_points, polygonize, snap, unary_union

raw, out = sys.argv[1:3]
LAT, LON, FAR = 18.7883, 98.9859, 470000   # the middle of the old city, as in make-city.py; the edge of the map in metres
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110640
flat = lambda p: ((p["lon"] - LON) * KX, (LAT - p["lat"]) * KZ)
disc = Point(0, 0).buffer(FAR, quad_segs=180)
BOX = "(%.2f,%.2f,%.2f,%.2f)" % (LAT - FAR / KZ, LON - FAR / KX, LAT + FAR / KZ, LON + FAR / KX)   # south, west, north, east

# ---------- what goes on the map. The numbers are those of OpenStreetMap: relations for rivers and roads, nodes for towns and mountains
RIVERS = {227319: "แม่น้ำปิง", 11700349: "แม่น้ำวัง", 14030694: "แม่น้ำยม", 227210: "แม่น้ำน่าน", 9068461: "แม่น้ำกก", 215354: "แม่น้ำโขง", 215411: "แม่น้ำสาละวิน",
          228039: "แม่น้ำเมย", 227317: "แม่น้ำเจ้าพระยา", 229599: "แม่น้ำป่าสัก", 231955: "แม่น้ำอิรวดี", 233960: "แม่น้ำสะโตง"}
UPPER = ("แม่น้ำปิง", "แม่น้ำวัง")   # their relations begin half way down; the pieces above are found by name
ROADS = {228025: "1", 229622: "2", 2548942: "11", 19326458: "12", 19346315: "21", 14119845: "32", 2587146: "101", 19329957: "105", 2560166: "106",
         2533782: "107", 563014: "108", 19337446: "117", 2547716: "118"}   # and 1095 to Pai, which has no relation
LAKES = {"relation": {227374: "เขื่อนภูมิพล", 897924: "ทะเลสาบดอยเต่า", 227259: "เขื่อนสิริกิติ์", 5657979: "กว๊านพะเยา", 193489: "เขื่อนแม่กวงอุดมธารา",
                      227395: "เขื่อนแม่งัดสมบูรณ์ชล", 897923: "เขื่อนกิ่วลม", 7341844: "เขื่อนกิ่วลม", 3278856: "เขื่อนกิ่วคอหมา", 5957111: "เขื่อนแควน้อยบำรุงแดน", 11353973: "บึงบอระเพ็ด",
                      1120619: "เขื่อนอุบลรัตน์", 412334: "เขื่อนศรีนครินทร์", 412878: "เขื่อนวชิราลงกรณ", 2052782: "เขื่อนน้ำงึม", 5661748: "ทะเลสาบอินเล", 1074396: "", 3534401: ""},
         "way": {37662246: "อ่างเก็บน้ำแม่จาง", 231467658: "ทะเลบัวแดง", 1102882058: ""}}
TOWNS = """1 178056220 เชียงใหม่ Chiang Mai; 1 306247723 ลำพูน Lamphun; 1 206600521 ลำปาง Lampang; 1 249246784 เชียงราย Chiang Rai; 1 367367305 พะเยา Phayao
1 409978675 แพร่ Phrae; 1 924671402 น่าน Nan; 1 301515447 แม่ฮ่องสอน Mae Hong Son; 1 114123970 อุตรดิตถ์ Uttaradit; 1 249060596 ตาก Tak
1 249060591 สุโขทัย Sukhothai; 1 8643175475 พิษณุโลก Phitsanulok; 1 409704578 กำแพงเพชร Kamphaeng Phet; 1 409975309 พิจิตร Phichit
1 407997799 เพชรบูรณ์ Phetchabun; 1 408089150 เลย Loei; 1 114123787 นครสวรรค์ Nakhon Sawan; 1 409983708 อุทัยธานี Uthai Thani; 1 942030709 ชัยนาท Chai Nat
1 114123525 สิงห์บุรี Sing Buri; 1 409694129 ชัยภูมิ Chaiyaphum; 1 408351677 หนองบัวลำภู Nong Bua Lam Phu; 1 257903226 หนองคาย Nong Khai; 1 257903167 อุดรธานี Udon Thani
2 301213036 แม่สอด Mae Sot; 2 144024975 แม่สาย Mae Sai; 2 144025461 เชียงแสน Chiang Saen; 2 297974342 เชียงของ Chiang Khong; 2 2419121469 เชียงคำ Chiang Kham
2 1225959577 ฝาง Fang; 2 262585787 ปาย Pai; 2 301560655 แม่สะเรียง Mae Sariang; 2 5973908360 จอมทอง Chom Thong; 2 206609271 เถิน Thoen; 2 114123973 เด่นชัย Den Chai
2 252195890 สวรรคโลก Sawankhalok; 2 2327043257 ตะพานหิน Taphan Hin; 2 3188221372 หล่มสัก Lom Sak; 2 484166139 เชียงคาน Chiang Khan; 2 7359270013 ตาคลี Takhli
2 114123990 ปัว Pua; 2 1221293707 พาน Phan; 2 3280748400 วิเชียรบุรี Wichian Buri; 2 493900173 ชุมแพ Chum Phae; 2 408340122 วังสะพุง Wang Saphung
3 249531515 แม่ริม Mae Rim; 3 242919474 สันกำแพง San Kamphaeng; 3 255372180 ดอยสะเก็ด Doi Saket; 3 892618535 สันป่าตอง San Pa Tong; 3 259429700 หางดง Hang Dong
3 144100015 เชียงดาว Chiang Dao; 3 258485255 พร้าว Phrao; 3 1287231656 แม่แจ่ม Mae Chaem; 3 256683834 ฮอด Hot; 3 798823333 อมก๋อย Omkoi; 3 1604736460 แม่อาย Mae Ai
3 2141076046 ไชยปราการ Chai Prakan; 3 14201588385 เวียงแหง Wiang Haeng; 3 2012042065 ป่าซาง Pa Sang; 3 798824858 ลี้ Li; 3 8193710975 เวียงป่าเป้า Wiang Pa Pao
3 2145146157 แม่สรวย Mae Suai; 3 144025853 แม่จัน Mae Chan; 3 2419121471 เทิง Thoeng; 3 8164100935 แจ้ห่ม Chae Hom; 3 2200740900 วังเหนือ Wang Nuea; 3 1696032985 งาว Ngao
3 2314544342 แม่เมาะ Mae Mo; 3 900110333 เกาะคา Ko Kha; 3 6149690298 แม่พริก Mae Phrik; 3 301516444 ขุนยวม Khun Yuam; 3 9176735978 แม่ลาน้อย Mae La Noi; 3 2550717927 ปง Pong
3 5382073453 ดอกคำใต้ Dok Kham Tai; 3 3210143322 ลอง Long; 3 912871338 วังชิ้น Wang Chin; 3 1758054363 ร้องกวาง Rong Kwang; 3 1188706656 สอง Song; 3 3556353362 เวียงสา Wiang Sa
3 8170192791 นาน้อย Na Noi; 3 1214573441 ท่าวังผา Tha Wang Pha; 3 1304580537 น้ำปาด Nam Pat; 3 2024384932 ท่าปลา Tha Pla; 3 912901435 ทุ่งเสลี่ยม Thung Saliam
3 7359269989 ศรีสัชนาลัย Si Satchanalai; 3 2960844892 คีรีมาศ Khiri Mat; 3 912800961 บ้านตาก Ban Tak; 3 912777032 สามเงา Sam Ngao; 3 797793122 แม่ระมาด Mae Ramat
3 795685876 พบพระ Phop Phra; 3 795761644 อุ้มผาง Umphang; 3 1250749698 นครไทย Nakhon Thai; 3 1272886418 วังทอง Wang Thong; 3 1068830365 บางระกำ Bang Rakam
3 739783171 พรานกระต่าย Phran Kratai; 3 8111261629 ขาณุวรลักษบุรี Khanu Woralaksaburi; 3 1440441242 บางมูลนาก Bang Mun Nak; 3 301380175 ชุมแสง Chum Saeng
3 114123782 หนองบัว Nong Bua; 3 939206394 ลาดยาว Lat Yao; 3 939011259 บ้านไร่ Ban Rai; 3 407980265 หนองไผ่ Nong Phai; 3 1202843508 ด่านซ้าย Dan Sai; 3 2338940199 ภูเรือ Phu Ruea
3 2052497357 ปากชม Pak Chom; 3 493888845 บ้านผือ Ban Phue; 3 408342341 นากลาง Na Klang; 3 493900170 ภูเขียว Phu Khiao; 3 423739006 ลำนารายณ์ Lam Narai; 3 2615205967 ตากฟ้า Tak Fa
3 301319510 สังขละบุรี Sangkhla Buri; 3 301330673 ทองผาภูมิ Thong Pha Phum; 3 493891722 กุมภวาปี Kumphawapi; 3 493891721 หนองหาน Nong Han; 3 493885052 โพนพิสัย Phon Phisai
1 26576175 ย่างกุ้ง Yangon; 1 26576218 มัณฑะเลย์ Mandalay; 1 315390382 เนปยีดอ Naypyidaw; 1 5262829690 ตองยี Taunggyi; 1 26576210 พะโค Bago; 1 3202260566 มะละแหม่ง Mawlamyine
1 3744936806 พะอัน Hpa-An; 1 26576174 ลอยกอ Loikaw; 1 26576172 มะกเว Magway; 1 3436429602 เชียงตุง Kengtung; 1 122739684 เวียงจันทน์ Vientiane; 1 116056557 หลวงพระบาง Luang Prabang
1 132714958 หลวงน้ำทา Luang Namtha; 1 127799783 เมืองไซ Muang Xay; 1 132724948 พงสาลี Phongsaly; 1 300086614 ไชยบุรี Sayaboury; 1 297975116 ห้วยทราย Houayxay
1 133221690 โพนสวรรค์ Phonsavan; 1 300088501 โพนโฮง Phonhong; 1 2371160930 อะนุวง Anouvong; 1 469623440 เชียงรุ่ง Jinghong
2 249249716 ท่าขี้เหล็ก Tachileik; 2 790702923 เมียวดี Myawaddy; 2 26576214 ตองอู Taungoo; 2 26576183 แปร Pyay; 2 26576181 สะเทิม Thaton; 2 26576230 ฮีนตาดะ Hinthada
2 26576223 เมะทีลา Meiktila; 2 26576173 ปยีนอู้ลวีน Pyin Oo Lwin; 2 1452955147 วังเวียง Vang Vieng; 2 469626042 เมืองฮาย Menghai; 2 469626059 เมืองล้า Mengla
2 469623539 หลานชาง Lancang; 2 1752769319 ปางคำ Pangkham
3 4799135499 เมืองสาด Mong Hsat; 3 1219279080 เมืองพยาก Mong Hpayak; 3 4796627466 เมืองยอง Mong Yawng; 3 2121413974 เมืองลา Mong La; 3 4799584056 เมืองยาง Mong Yang
3 4796848762 เมืองโต๋น Mong Ton; 3 1177393937 เมืองปั่น Mong Pan; 3 4165365833 เมืองนาย Mong Nai; 3 3427959706 น้ำจ๋าง Namsang; 3 3810051988 ปางหลวง Panglong
3 2149922677 กุ๋นเหง Kunhing; 3 4799156885 เมืองเป็ง Mong Ping; 3 1152869508 บอละแค Bawlakhe; 3 26576225 ไจโท Kyaikto; 3 1953833015 เย่ Ye; 3 487092879 สี่ป้อ Hsipaw
3 777404512 บ่อเต็น Boten; 3 573463051 ปากแบ่ง Pakbeng; 3 669621175 ปากลาย Paklay; 3 1330653259 หงสา Hongsa; 3 1312803384 แก่นท้าว Kenthao; 3 1319742868 เวียงพูคา Vieng Phouka
3 297704490 เมืองสิง Muang Sing; 3 469623935 เมืองแลม Menglian"""
PEAKS = """2565 259288817 ดอยอินทนนท์; 2285 9259617985 ดอยผ้าห่มปก; 2225 4021010779 ดอยหลวงเชียงดาว; 2102 2082776266 ภูสอยดาว; 2031 8244751264 ดอยลังกาหลวง
1980 9436624196 ดอยภูคา; 1964 13200749603 เขาโมโกจู; 1929 2955539177 ดอยม่อนจอง; 1928 9444644428 ดอยอ่างขาง; 1768 13546915174 ภูทับเบิก; 1694 2082765051 ดอยหลวง
1628 1227377722 ภูชี้ฟ้า; 1601 2082718893 ดอยสุเทพ; 1373 11558454538 ดอยขุนตาล; 1365 1311831575 ภูเรือ; 1316 1673820216 ภูกระดึง; 1200 3266940492 เขาหลวง
2820 560066104 ภูเบี้ย; 1518 597397918 เขาโปะป้า"""   # height in metres
AIRPORTS = """1 VTCC เชียงใหม่; 1 VTCT เชียงราย; 1 VTUD อุดรธานี; 2 VTPP พิษณุโลก; 2 VTCL ลำปาง; 2 VTCN น่าน; 2 VTPO สุโขทัย; 2 VTPM แม่สอด; 2 VTUL เลย
2 VTCH แม่ฮ่องสอน; 2 VTPB เพชรบูรณ์; 2 VTCP แพร่; 3 VTPT ตาก; 3 VTCI ปาย; 2 VTPI ตาคลี; 2 VTBL โคกกะเทียม
1 VLVT เวียงจันทน์; 1 VLLB หลวงพระบาง; 2 LA-0006 บ่อแก้ว; 3 VLLN หลวงน้ำทา; 3 VLOS อุดมไซ; 3 VLXK เชียงขวาง; 3 VLSB ไชยบุรี; 3 PCQ บุนเหนือ
1 VYYY ย่างกุ้ง; 1 VYMD มัณฑะเลย์; 1 VYNT เนปยีดอ; 2 VYHH เฮโฮ; 2 VYKG เชียงตุง; 2 VYTL ท่าขี้เหล็ก; 2 VYLK ลอยกอ; 2 VYMS เมืองสาด; 2 VYMM มะละแหม่ง; 2 VYMW มะกเว
3 VYPA พะอัน; 2 VYNS น้ำจ๋าง; 2 VYTO ตองอู; 2 VYST เมะทีลา; 2 VYAS ปยีนอู้ลวีน; 2 VYHB มอบี; 1 ZPJH เชียงรุ่ง; 2 ZPJM หลานชาง"""   # by their name in OurAirports
FLIGHTS = {"VTCH": False, "VTPB": False, "VLSB": True, "PCQ": True}   # where OurAirports is behind, December 2026: no airline flies to the first two, Lao Skyway to the others
rows = lambda text, n: [r.split(None, n) for r in text.replace("\n", ";").split(";")]

# ---------- the data, from the folder or from the web
def get(name, url, question=None):
    path = os.path.join(raw, name, "answer")
    if not os.path.exists(path):
        print("fetching", name, flush=True)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        form = urllib.parse.urlencode({"data": "[out:json][timeout:170];" + question}).encode() if question else None
        with urllib.request.urlopen(urllib.request.Request(url, form, {"User-Agent": "make-region/1.0"}), timeout=200) as r:
            body, day = r.read(), r.headers.get("Last-Modified")
        if question and "remark" in json.loads(body): sys.exit("OpenStreetMap did not finish: " + json.loads(body)["remark"])
        with open(path, "wb") as f: f.write(body)
        if day: os.utime(path, (parsedate_to_datetime(day).timestamp(),) * 2)
    return path
def osm(name, question):   # and the day of the data
    d = json.load(open(get(name, "https://overpass-api.de/api/interpreter", question), encoding="utf-8"))
    dates["osm"].add(d["osm3s"]["timestamp_osm_base"][:10])
    return d["elements"]
def table(name):
    path = get("ourairports-" + name, f"https://ourairports.com/data/{name}.csv")
    dates["ourairports"].add(time.strftime("%Y-%m-%d", time.gmtime(os.path.getmtime(path))))
    return csv.DictReader(open(path, newline="", encoding="utf-8"))
dates = collections.defaultdict(set)
ids = lambda numbers: "(id:" + ",".join(map(str, numbers)) + ")"

# ---------- lines
line = lambda way: LineString(map(flat, way["geometry"]))
def parts(g): return [k for k in getattr(g, "geoms", [g]) if k.geom_type == "LineString" and k.length > 0]
def cut(l): return [l] if disc.contains(l) else parts(l.intersection(disc))   # at the edge of the map
def joined(lines): return parts(linemerge(MultiLineString(lines)))
def split(l, stops):   # at every point that is in stops
    pieces, now = [], []
    for p in l.coords:
        now.append(p)
        if p in stops and len(now) > 1: pieces.append(LineString(now)); now = [p]
    return pieces + ([LineString(now)] if len(now) > 1 else [])
def simpler(lines, rough=1):
    """Simplified together, so that they do not come to cross, and with their ends where they were. The land is first drawn smaller
    towards the edge. One tolerance for all is then 160 m in the middle of the map, up to 240 m at 100 km and up to 540 m at the
    edge, times rough: more points where people look closely."""
    back = {}
    def warp(p):
        r = math.hypot(*p) or 1; f = 1250 / rough * math.log(1 + r / 200000) / r
        q = (p[0] * f, p[1] * f); back[q] = p; return q
    g = MultiLineString([[warp(p) for p in l.coords] for l in lines]).simplify(1)
    return [LineString([back[q] for q in l.coords]) for l in parts(g)]
def whole(l):   # in whole metres, no point twice in a row
    keep = []
    for p in l.coords:
        p = [round(p[0]), round(p[1])]
        if not keep or p != keep[-1]: keep.append(p)
    return keep
region = {}

# ---------- borders: each piece belongs to the two countries, provinces or states it divides
els, of, net = osm("borders", f"""(rel["boundary"="administrative"]["admin_level"="2"]["ISO3166-1"~"^(TH|MM|LA|CN|VN)$"]{BOX};
    rel["boundary"="administrative"]["admin_level"="4"]["ISO3166-2"~"^(TH|MM|LA)-"]{BOX};);out body;way(r){BOX};out geom;"""), collections.defaultdict(set), collections.defaultdict(list)
for r in els:
    if r["type"] == "relation":
        for m in r["members"]:
            if m["type"] == "way": of[m["ref"]].add(r["tags"].get("ISO3166-1") or r["tags"]["ISO3166-2"])
for i in (399169751, 1329616601): of[i] = {"MM-06", "MM-07"}   # the river between Yangon and Ayeyarwady, which only Yangon has as its border
def kind(codes):
    lands, units = [c for c in codes if "-" not in c], [c[:2] for c in codes if "-" in c]
    if len(lands) > 1: return "countries"
    if not lands and len(units) == 2 and units[0] == units[1]: return "provinces" if units[0] == "TH" else "states"
for w in els:
    if w["type"] == "way" and kind(of[w["id"]]): net[kind(of[w["id"]])] += cut(line(w))
shore = MultiLineString([line(w) for w in osm("coast", f'way["natural"="coastline"]{BOX};out geom;')])
sea = next(f for f in polygonize(unary_union([shore, disc.exterior])) if f.contains(Point(flat({"lat": 15.9, "lon": 96.9}))))   # the Gulf of Martaban
ashore = lambda c: shore.distance(Point(c)) < 0.01
net["states"] = [p for l in net["states"] for p in parts(l.difference(sea).difference(shore))   # some go on into the sea or along the coast
                 if p.length > 5000 or not (ashore(p.coords[0]) and ashore(p.coords[-1]))]
ends = {k: {c for l in ls for c in (l.coords[0], l.coords[-1])} for k, ls in net.items()}
mouths = MultiPoint([c for c in ends["states"] if ashore(c)])
net["coast"] = [p for l in snap(shore, mouths, 0.01).geoms for p in cut(l)]
for k, rough in (("countries", 1), ("coast", 1), ("provinces", 1.1), ("states", 1.6)):
    stops = set().union(*(e for j, e in ends.items() if j != k))
    chains = [p for l in joined(net[k]) if not l.is_ring or Polygon(l.coords).area > 1e7 for p in split(l, stops)]   # no small islands
    region[k] = [whole(l) for l in joined([LineString(whole(l)) for l in simpler(chains, rough) if len(whole(l)) > 1])]
region["countries"] += region.pop("coast")   # the coast comes last

# ---------- rivers: the longest way through the pieces, so that side arms fall away
def far(net, start):   # the shortest way to the point that is farthest from start
    best, heap, back = {start: 0}, [(0, start)], {}
    while heap:
        d, p = heapq.heappop(heap)
        if d > best[p]: continue
        end = p
        for q, w in net[p].items():
            if d + w < best.get(q, math.inf): best[q] = d + w; back[q] = p; heapq.heappush(heap, (d + w, q))
    path = [end]
    while path[-1] != start: path.append(back[path[-1]])
    return path
def longest(net, start): return LineString(far(net, far(net, start)[0]))
def link(net, a, b): net[a][b] = net[b][a] = math.dist(a, b)
els = osm("rivers", f'rel{ids(RIVERS)};out body;(way(r){BOX};way["waterway"]["name"~"^({"|".join(UPPER)})$"]{BOX};);out geom;')
way, region["rivers"] = {w["id"]: w for w in els if w["type"] == "way"}, []
for r in sorted((r for r in els if r["type"] == "relation"), key=lambda r: list(RIVERS).index(r["id"])):
    n, net = RIVERS[r["id"]], collections.defaultdict(dict)
    main = [m["ref"] for m in r["members"] if m["type"] == "way" and m["ref"] in way and m["role"] in ("", "main_stream")]
    for i in main + [i for i, w in way.items() if n in UPPER and w["tags"].get("name") == n]:
        pts = [flat(p) for p in way[i]["geometry"]]
        for a, b in zip(pts, pts[1:]): link(net, a, b)
    region["rivers"] += [{"n": n, "p": whole(l)} for l in simpler(cut(longest(net, flat(way[main[0]]["geometry"][0]))), 1.1) if l.length > 10000]

# ---------- lakes, without their thin arms; outlines with the same name are one lake
water, region["lakes"] = collections.defaultdict(list), []
for e in osm("lakes", "(" + "".join(f"{t}{ids(LAKES[t])};" for t in LAKES) + ");out geom;"):
    rings = [line(m) for m in e.get("members", [e]) if m["type"] == "way" and m.get("role") != "inner"]
    water[LAKES[e["type"]][e["id"]] or e["id"]] += polygonize(unary_union(rings))
for n, pools in water.items():
    pools = unary_union(pools); lake = max(getattr(pools, "geoms", [pools]), key=lambda k: k.area)
    arm = 0.012 * math.sqrt(lake.area)
    g = lake.buffer(arm).buffer(-2 * arm).buffer(arm).intersection(disc)
    region["lakes"] += [{"n": n if type(n) is str else "", "p": whole(simpler([k.exterior], max(0.9, arm / 150))[0])[:-1]} for k in getattr(g, "geoms", [g]) if k.area > lake.area / 10]

# ---------- roads: on a grid of 120 m, where the two sides of a divided road become one; gaps up to 5 km are closed
def road(lines, cell=120, jump=5000):
    net = collections.defaultdict(dict)
    for l in lines:
        n, last = math.ceil(l.length / 60), None
        for k in range(n + 1):
            p = l.interpolate(k / n, normalized=True); c = (round(p.x / cell) * cell, round(p.y / cell) * cell)
            if last and c != last: link(net, c, last)
            last = c
    for x, z in list(net):
        for q in ((x + cell, z), (x, z + cell), (x + cell, z + cell), (x + cell, z - cell)):
            if q in net: link(net, (x, z), q)
    groups, left = [], set(net)
    while left:
        todo = [left.pop()]; group = set(todo)
        while todo:
            new = net[todo.pop()].keys() & left; left -= new; group |= new; todo += new
        groups.append(MultiPoint(list(group)))
    groups.sort(key=lambda g: -len(g.geoms)); main = groups.pop(0)
    while groups:
        near = min(groups, key=main.distance); a, b = nearest_points(main, near)
        if a.distance(b) > jump: break
        link(net, a.coords[0], b.coords[0]); main = main.union(near); groups.remove(near)
    return longest(net, main.geoms[0].coords[0])
els = osm("roads", f'rel{ids(ROADS)};out body;(way(r){BOX};way["highway"]["ref"~"(^|;) *1095 *(;|$)"]{BOX};);out geom;')
way = {w["id"]: w for w in els if w["type"] == "way"}
of = {ROADS[r["id"]]: [m["ref"] for m in r["members"] if m["type"] == "way" and m["ref"] in way] for r in els if r["type"] == "relation"}
of["1095"] = [i for i, w in way.items() if "1095" in w["tags"].get("ref", "").replace(" ", "").split(";")]
region["roads"] = [{"n": n, "p": whole(l)} for n in sorted(of, key=int) for l in simpler(cut(road([line(way[i]) for i in of[n]])), 1.4) if l.length > 10000]

# ---------- towns, airports, mountains
town, peak = rows(TOWNS, 3), rows(PEAKS, 2)
node = {str(e["id"]): e for e in osm("points", f"node{ids([r[1] for r in town + peak])};out body;")}
for r in town + peak:
    if r[1] not in node: print("no longer in OpenStreetMap:", *r)
    elif r[2] not in (name := node[r[1]]["tags"]["name"]) and "ก" <= name[-1] <= "๎": print("OpenStreetMap writes", name, "for", *r[2:])
spot = lambda number: whole(LineString([flat(node[number])] * 2))[0]
region["towns"] = [{"n": n, "en": en, "at": spot(i), "size": int(size)} for size, i, n, en in sorted(town, key=lambda r: r[0]) if i in node]
strips = [line(w) for w in osm("runways", f'way["aeroway"="runway"]{BOX};out geom;')]
listed, tarmac = {a["ident"]: a for a in table("airports")}, collections.defaultdict(list)
for r in table("runways"):
    spots = [(r[e + "_latitude_deg"], r[e + "_longitude_deg"]) for e in ("le", "he")]
    if all(map(all, spots)): tarmac[r["airport_ident"]].append(LineString([flat({"lat": float(a), "lon": float(o)}) for a, o in spots]))
region["airports"] = []
for size, i, n in rows(AIRPORTS, 2):
    a = listed[i]; here = Point(flat({"lat": float(a["latitude_deg"]), "lon": float(a["longitude_deg"])}))
    near = [s for s in strips if s.distance(here) < 3500] if i != "VTUD" else []   # there OpenStreetMap draws the paved ends too
    best = max(near or tarmac[i], key=lambda s: Point(s.coords[0]).distance(Point(s.coords[-1])), default=None)
    ends = best and whole(LineString([best.coords[0], best.coords[-1]]))
    at = [round((ends[0][k] + ends[1][k]) / 2) for k in (0, 1)] if ends else whole(LineString([here, here]))[0]
    region["airports"].append({"iata": a["iata_code"], "icao": a["icao_code"] or a["gps_code"], "n": n, "at": at, "runway": ends, "size": int(size), "scheduled": FLIGHTS.get(i, a["scheduled_service"] == "yes")})
region["peaks"] = [{"n": n, "at": spot(i), "h": int(h)} for h, i, n in sorted(peak, key=lambda r: -int(r[0])) if i in node]

# ---------- the file
day = lambda k: max(dates[k])
region = {"credit": "© OpenStreetMap contributors (ODbL) · OurAirports", "sources": [
    {"what": "borders, coast, rivers, lakes, roads, towns, runways, places of the mountains", "source": "OpenStreetMap", "licence": "Open Database License 1.0", "url": "https://www.openstreetmap.org/copyright", "date": day("osm")},
    {"what": "airports: codes, scheduled flights (four corrected by hand), the runway of Udon Thani", "source": "OurAirports", "licence": "public domain", "url": "https://ourairports.com/data/", "date": day("ourairports")},
    {"what": "Thai names of places abroad and heights of mountains, compared by hand", "source": "Wikidata", "licence": "CC0 1.0", "url": "https://www.wikidata.org/", "date": "2026-12-27"}], **region}
os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
with open(out, "w", encoding="utf-8") as f: json.dump(region, f, ensure_ascii=False, separators=(",", ":"))
for k, v in list(region.items())[2:]:
    print("%-10s %4d, points %5d, bytes %6d" % (k, len(v), sum(len(e["p"] if "p" in e else e) for e in v) if k in ("countries", "provinces", "states", "rivers", "lakes", "roads") else len(v), len(json.dumps(v, ensure_ascii=False, separators=(",", ":")).encode())))
print(os.path.getsize(out), "bytes")
