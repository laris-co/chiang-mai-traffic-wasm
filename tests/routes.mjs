// Where flights go, without the network: a few lines of the source stand in for it, and the clock can be put forward.
//   bun tests/routes.mjs
import * as routes from "../plugins/sky/routes.ts";
const { progress, THAI } = routes, route = (call) => Promise.race([routes.route(call), new Promise((done) => setTimeout(done, 1500, null))]);   // a question that never ends would stop the test, not fail it
let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };

// Real lines of the files, with their byte order mark and line ends. Air France has more than 10,000 flights, so no AFR-all.csv
const ROUTES = "\uFEFFCallsign,Code,Number,AirlineCode,AirportCodes\r\n", AIRPORTS = "\uFEFFCode,Name,ICAO,IATA,Location,CountryISO2,Latitude,Longitude,AltitudeFeet\r\n";
const FILES = {
  "routes/schema-01/T/THA-all.csv": ROUTES + "THA10,THA,10,THA,VTBS-VTUD\r\nTHA102,THA,102,THA,VTBS-VTCC\r\nTHA319,THA,319,THA,VTBS-VNKT-VTBS\r\nTHA329,THA,329,THA,VTBS-VOHS\r\nTHA999,THA,999,THA,VTBS-ZZZZ\r\n",
  "routes/schema-01/A/AFR-1.csv": ROUTES + "AFR198,AFR,198,AFR,LFPG-VTBS\r\n",
  "routes/schema-01/A/AIQ-all.csv": ROUTES + "AIQ3558,AIQ,3558,AIQ,VTBD-VTCN\r\nAIQ35AB,AIQ,35AB,AIQ,VTCN-VTBD",
  "airports/schema-01/V/VT.csv": AIRPORTS + "VTAA,Not VTBS,VTAA,,Nowhere,TH,1.000000,2.000000,0\r\nVTBD,Don Mueang International Airport,VTBD,DMK,Bangkok,TH,13.912600,100.607002,9\r\nVTBS,Suvarnabhumi Airport,VTBS,BKK,Bangkok,TH,13.681100,100.747002,5\r\nVTCC,Chiang Mai International Airport,VTCC,CNX,Chiang Mai,TH,18.766800,98.962601,1036\r\nVTCN,Nan Airport,VTCN,NNT,Nan,TH,-17.753270,177.451610,685\r\nVTUD,Udon Thani Airport,VTUD,UTH,Udon Thani,TH,17.386400,102.788002,579\r\n",
  "airports/schema-01/V/VO.csv": AIRPORTS + 'VOHS,"Rajiv Gandhi International Airport, Shamshabad",VOHS,HYD,Hyderabad,IN,17.231318,78.429855,2024\r\nVOXX,"The ""Old"" Field, North",VOXX,,Nowhere,IN,1.5,-2.5,0\r\n',
  "airports/schema-01/V/VN.csv": AIRPORTS + "VNKT,Tribhuvan International Airport,VNKT,KTM,Kathmandu,NP,27.696600,85.359100,4390\r\n",
  "airports/schema-01/L/LF.csv": AIRPORTS + "LFPG,Charles de Gaulle International Airport,LFPG,CDG,Paris,FR,49.012798,2.550000,392\r\n",
};
const asked = []; let source = null, late = 0, patience = 0; const clock = Date.now, timeout = AbortSignal.timeout; Date.now = () => clock() + late * 1000;
AbortSignal.timeout = (ms) => { patience = ms; return timeout.call(AbortSignal, ms / 200); };   // three seconds are 15 ms here
globalThis.fetch = async (url, how) => { const name = String(url).split("/standing-data/main/")[1]; asked.push(name); await 0; return source ? source(name, how) : name in FILES ? new Response(FILES[name]) : new Response("404: Not Found", { status: 404 }); };
const way = async (call) => (await route(call))?.stops.map((s) => s.iata).join("-") ?? null, times = (name) => asked.filter((n) => n.endsWith(name)).length;

const many = await Promise.all(Array.from({ length: 20 }, () => route("THA102"))), tg = many[0];
check(JSON.stringify(tg?.stops[0]) === JSON.stringify({ icao: "VTBS", iata: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", th: "กรุงเทพฯ (สุวรรณภูมิ)", country: "TH", lat: 13.6811, lon: 100.747002 }) && tg.stops[1].th === "เชียงใหม่" && tg.stops.length === 2 && tg.call === "THA102" && /Virtual Radar Server/.test(tg.source), "THA102: Bangkok to Chiang Mai, with all that belongs to an airport");
check(asked.length === 2 && many.every((r) => r?.stops.length === 2), `twenty who ask at once are one question for each file: ${asked.length}`);
check((await way("THA10")) === "BKK-UTH" && (await way("THA1")) === null && (await way("THA1021")) === null, "THA10, THA102 and THA1021 are not mixed up");
check((await way(" tha0102 ")) === "BKK-CNX" && (await route(" tha0102 ")).call === "THA0102" && (await way("AIQ035AB")) === "NNT-DMK", "small letters and zeros in front do not matter, nor does the last line without an end");
check((await way("AFR198")) === "CDG-BKK" && times("AFR-all.csv") === 1 && times("AFR-1.csv") === 1, "an airline with a file for each first digit");
check((await route("THA329")).stops[1].name === "Rajiv Gandhi International Airport, Shamshabad" && (await route("THA329")).stops[1].lat === 17.231318, "a comma inside a name is no new cell");
FILES["routes/schema-01/X/XXX-all.csv"] = ROUTES + "XXX1,XXX,1,XXX,VTBS-VOXX\r\n"; const odd = (await route("XXX1")).stops[1];
check(odd.name === 'The "Old" Field, North' && odd.iata === "" && odd.th === "" && odd.lat === 1.5 && odd.lon === -2.5, "quotes inside a name, no IATA code, no Thai name");
const nan = (await route("AIQ3558")).stops[1]; check(Math.abs(nan.lat - 18.8) < 0.1 && Math.abs(nan.lon - 100.8) < 0.1, "Nan is in Thailand, not in Fiji as in the source");
check((await way("THA999")) === null, "an airport that is not on the list: no route");

const before = asked.length;
for (const c of ["HSABC", "N123AB", "RTAF123", "TH102", "THA", "ABC12345", "ABC1XYZ", "THA/../102", "", "   ", null, undefined, 7, {}, [], Symbol("x"), { toString() { throw new Error("no"); } }]) if ((await route(c)) !== null) check(false, "a call sign that cannot be on the list");
check(asked.length === before, "a registration, or no call sign at all: null, and nothing is asked");
await way("QQQ5"); const none = asked.length; await way("QQQ5"); await way("QQQ57"); check(asked.length === none && none - before === 2, "an airline that is not on the list is looked for once");

late += 23 * 3600; await way("THA102"); check(times("THA-all.csv") === 1 && times("VT.csv") === 1, "23 hours later nothing is asked again");
late += 2 * 3600; await way("THA102"); await way("THA10"); check(times("THA-all.csv") === 2 && times("VT.csv") === 2, "a day later each file is asked for once more");

late += 25 * 3600; for (const [what, answer] of Object.entries({
  "no network": () => { throw new TypeError("fetch failed"); }, "the source has an error": () => new Response("oops", { status: 503 }), "a login page in its place": () => new Response("<html>Please sign in</html>"),
  "no answer at all": (_, how) => new Promise((_, no) => how?.signal?.addEventListener("abort", () => no(how.signal.reason))),
})) {
  source = answer; const n = asked.length, kept = await way("THA102"), other = await way("AFR198"), fresh = await way("BAW9"), first = asked.length - n;
  check(kept === "BKK-CNX" && other === "CDG-BKK" && fresh === null && first === 1, `${what}: the old copy is used, a new airline gives null, one question instead of many: ${first}`);
  late += 11 * 60;
}
check(patience > 0 && patience <= 5000, `it waits ${patience / 1000} s for an answer, no longer`);
source = () => new Response("slow down", { status: 429, headers: { "retry-after": "7200" } }); await way("THA102"); const limit = asked.length; late += 3600; await way("THA102"); check(asked.length === limit, "asked to wait two hours, it waits");
late += 3700; source = null; const again = times("THA-all.csv"); check((await way("BAW9")) === null && (await way("THA102")) === "BKK-CNX" && (await way("THA10")) === "BKK-UTH" && times("THA-all.csv") === again + 1, "after that it asks again, once, and all is well");

late += 25 * 3600; const start = asked.length; for (let i = 0; i < 900; i++) await route(String.fromCharCode(65 + (i % 26), 65 + ((i / 26) % 26), 90) + "1"); check(asked.length - start <= 500, `somebody who tries 900 airlines: ${asked.length - start} questions, no more that day`);
late += 25 * 3600; const next = times("THA-all.csv"); check((await way("THA102")) === "BKK-CNX" && times("THA-all.csv") === next + 1, "and the next day it goes on");

const names = Object.entries(THAI); check(names.length >= 80 && names.every(([k, v]) => /^[A-Z]{3}$/.test(k) && /^[\u0e01-\u0e4e]+(?:[ -][\u0e01-\u0e4e]+)*(?: \([\u0e01-\u0e4e]+\))?$/.test(v)), `${names.length} Thai names, in Thai letters only`);

// How far along: BKK, CNX and so on as [lat, lon]
const P = { BKK: [13.6811, 100.747], CNX: [18.7668, 98.9626], KTM: [27.6966, 85.3591], AMS: [52.3086, 4.76389], HKG: [22.3089, 113.915], DEL: [28.5665, 77.1031], EMA: [52.8311, -1.32806], NRT: [35.7647, 140.386], LAX: [33.9425, -118.408] }, at = (...k) => k.map((n) => ({ lat: P[n][0], lon: P[n][1] }));
const R = Math.PI / 180, vec = ({ lat, lon }) => [Math.cos(lat * R) * Math.cos(lon * R), Math.cos(lat * R) * Math.sin(lon * R), Math.sin(lat * R)];
const along = (a, b, t) => { const p = vec(a), q = vec(b), w = Math.acos(p[0] * q[0] + p[1] * q[1] + p[2] * q[2]), v = p.map((c, i) => (Math.sin((1 - t) * w) * c + Math.sin(t * w) * q[i]) / Math.sin(w)); return { lat: Math.asin(v[2]) / R, lon: Math.atan2(v[1], v[0]) / R, km: 6371 * w }; };   // the point after the share t of the great circle: by vectors, another way than in routes.ts
const heading = (a, b, t) => { const p = along(a, b, t), q = along(a, b, t + 1e-4); return Math.atan2((q.lon - p.lon) * Math.cos(p.lat * R), q.lat - p.lat) / R; };
let worst = 0; for (const [a, b] of [["BKK", "CNX"], ["AMS", "BKK"], ["HKG", "DEL"], ["DEL", "EMA"], ["KTM", "BKK"]]) for (let t = 0.01; t < 0.99; t += 0.01) { const s = at(a, b), p = along(...s, t), g = progress(s, p.lat, p.lon, heading(...s, t)); worst = Math.max(worst, g ? Math.abs(g.done - t) + Math.abs(g.from_km + g.to_km - p.km) / 1000 + Math.abs(g.from_km - t * p.km) / 1000 : 1); }
check(worst < 1e-6, "on the great circle the share flown and the kilometres are right, all the way");
const half = along(...at("BKK", "CNX"), 0.5), up = heading(...at("BKK", "CNX"), 0.5), go = (stops, p, track) => progress(stops, p.lat, p.lon, track);
check(go(at("BKK", "CNX"), half, up)?.leg.join() === "0,1" && go(at("BKK", "CNX"), half, up + 95) && !go(at("BKK", "CNX"), half, up + 105) && !go(at("BKK", "CNX"), half, up + 180) && go(at("BKK", "CNX"), half, up + 360 * 3) && go(at("BKK", "CNX"), half, up - 95), "halfway it must point to the end of the leg, within 100 degrees");
const cnx = { lat: 18.75, lon: 98.97 }; check([0, 90, 180, 270].every((h) => go(at("BKK", "CNX"), cnx, h)?.done > 0.99 && go(at("CNX", "BKK"), cnx, h)?.done < 0.01), "near an airport any direction will do");
const off = (deg) => go(at("BKK", "CNX"), { lat: half.lat, lon: half.lon + deg }, up); check(off(2) && !off(3.5), "214 km to the side it still fits, 374 km to the side it does not");
check(!go(at("BKK", "CNX"), { lat: 22, lon: 97.9 }, 340) && !go(at("BKK", "CNX"), { lat: 50, lon: 10 }, 90), "beyond the end, or in another part of the world: it does not fit");
const there = along(...at("BKK", "KTM"), 0.6), loop = at("BKK", "KTM", "BKK"), out = go(loop, there, heading(...at("BKK", "KTM"), 0.6)), home = go(loop, there, heading(...at("BKK", "KTM"), 0.6) + 180);
check(out?.leg.join() === "0,1" && Math.abs(out.done - 0.6) < 1e-6 && home?.leg.join() === "1,2" && Math.abs(home.done - 0.4) < 1e-6, "Bangkok - Kathmandu - Bangkok: the direction tells there from back");
const three = at("HKG", "DEL", "EMA"); check(go(three, along(three[0], three[1], 0.5), heading(three[0], three[1], 0.5))?.leg.join() === "0,1" && go(three, along(three[1], three[2], 0.5), heading(three[1], three[2], 0.5))?.leg.join() === "1,2", "Hong Kong - Delhi - East Midlands: the leg it is on");
const sea = at("NRT", "LAX"), east = [0.3, 0.45, 0.5, 0.55, 0.7].map((t) => go(sea, along(...sea, t), 90)?.done); check(east.every((d, i) => Math.abs(d - [0.3, 0.45, 0.5, 0.55, 0.7][i]) < 1e-6) && go(sea, { lat: 45, lon: 179.99 }, 90).done - go(sea, { lat: 45, lon: -179.99 }, 90).done < 1e-3, "over the date line nothing jumps");
// The rule once more, with vectors, on made-up legs and places: does routes.ts take the same leg?
let seed = 7; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], far = (p, q) => 6371 * 2 * Math.asin(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / 2);
const rule = (stops, here, track) => {
  const h = vec(here), a = here.lat * R, o = here.lon * R, t = track * R, nose = [-Math.sin(a) * Math.cos(o) * Math.cos(t) - Math.sin(o) * Math.sin(t), -Math.sin(a) * Math.sin(o) * Math.cos(t) + Math.cos(o) * Math.sin(t), Math.cos(a) * Math.cos(t)];
  return stops.slice(1).map((s, i) => { const from = vec(stops[i]), to = vec(s), whole = far(from, to), did = far(from, h), left = far(h, to), d = dot(h, to), way = to.map((c, k) => c - d * h[k]), turn = Math.acos(Math.max(-1, Math.min(1, dot(nose, way) / Math.hypot(...way)))) / R; return { i, more: did + left - whole, turn, done: did / (did + left), ok: did + left <= 1.25 * whole + 120 && (did <= 60 || left <= 60 || turn <= 100) }; }).filter((l) => l.ok).sort((p, q) => p.more + p.turn - q.more - q.turn)[0];
};
let same = 0, fit = 0, other = ""; const TRIES = 200000;
for (let n = 0; n < TRIES; n++) {
  const size = 2 + rnd() * 60, mid = { lat: rnd() * 100 - 45, lon: rnd() * 360 - 180 }, near = (d) => ({ lat: Math.max(-85, Math.min(85, mid.lat + (rnd() - 0.5) * d)), lon: ((mid.lon + (rnd() - 0.5) * d + 540) % 360) - 180 }), stops = [near(size), near(size), near(size)].slice(0, rnd() < 0.5 ? 2 : 3); if (rnd() < 0.2) stops[2] = stops[0];
  const by = stops[Math.floor(rnd() * stops.length)], here = rnd() < 0.3 ? { lat: by.lat + rnd() * 1.4 - 0.7, lon: by.lon + rnd() * 1.4 - 0.7 } : near(size * 1.3), track = rnd() * 360, want = rule(stops, here, track), got = progress(stops, here.lat, here.lon, track);
  if (want ? got?.leg[0] === want.i && Math.abs(got.done - want.done) < 1e-6 : got === null) same++; else other ||= JSON.stringify({ stops, here, track, want, got }); if (got) fit++;
}
check(same === TRIES && fit > TRIES * 0.2 && fit < TRIES * 0.8, `the same rule worked out in another way: ${same} of ${TRIES} made-up places agree, ${fit} of them fit a leg ${other}`);
check([undefined, null, NaN].every((none) => Math.abs(go(at("BKK", "CNX"), half, none)?.done - 0.5) < 1e-6 && Math.abs(go(at("CNX", "BKK"), half, none)?.done - 0.5) < 1e-6), "an aircraft that sends no direction: only the place counts");
check([[null, 1, 1, 1], [undefined, 1, 1, 1], [[], 1, 1, 1], [at("BKK"), 14, 100, 0], [at("BKK", "CNX"), undefined, 100, 0], [at("BKK", "CNX"), 14, NaN, 0], [at("BKK", "BKK"), 13.7, 100.7, 0], [[{}, {}], 14, 100, 0]].every((a) => progress(...a) === null), "with something missing: null");

console.log(bad ? `${bad} FAILED` : "THE ROUTES: ALL PASSED"); process.exit(bad ? 1 : 0);
