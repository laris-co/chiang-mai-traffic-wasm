// The live sky: which aircraft are flying around Chiang Mai now. A web page may not ask adsb.lol by itself (it sends no CORS
// header), so the server of the page asks and hands the answer on as sky.json. All visitors share one answer, and nothing is
// asked while nobody looks.
//
//   SKY_URL=http://receiver.local/tar1090/data/aircraft.json   your own receiver (readsb, dump1090, tar1090) in place of adsb.lol
//   SKY_KEY=...                                               an adsb.lol key, for more than 500 questions a day
//
// Data of adsb.lol: Open Database License 1.0, https://www.adsb.lol/docs/open-data/api/
import { progress, route } from "./routes.ts";

const own = process.env.SKY_URL, URL_ = own || "https://api.adsb.lol/v2/point/18.7883/98.9859/250", LEAST = own ? 1 : 15, FAST = own ? 1 : 5;   // seconds between two questions; FAST while somebody sits in a cockpit
type Plane = Record<string, any>;
let planes: Plane[] = [], at = 0, next = 0, asked = 0, left = 0, why = "", asking: Promise<void> | null = null;

// Metres over the airport of Chiang Mai. The height from satellites is the truest, but it is counted from the ellipsoid: there
// an aircraft standing at the airport reads 900 feet. The height from air pressure is off by some 8 m for every hPa.
const metres = (p: Plane) => (p.alt_baro === "ground" ? 0 : Math.max(0, Number.isFinite(p.alt_geom) ? (p.alt_geom - 900) * 0.3048 : (p.alt_baro ?? 0) * 0.3048 + ((p.nav_qnh ?? 1013.25) - 1013.25) * 8.2 - 316));

async function ask() {
  let wait = LEAST; asked = Date.now(); left = own ? Infinity : 0;
  try {
    const r = await fetch(URL_, { headers: { "user-agent": "sky-relay/1.0", ...(process.env.SKY_KEY && !own ? { "x-api-key": process.env.SKY_KEY } : {}) }, signal: AbortSignal.timeout(10000) });
    if (!own) left = Number(r.headers.get("x-ratelimit-remaining") ?? NaN);
    const reset = Number(r.headers.get("x-ratelimit-reset") ?? NaN);
    if (left < 150 && !own) wait = Math.max(LEAST, reset / Math.max(left, 1));   // the day's last questions are spread over the rest of the day
    if (!r.ok) { wait = Math.max(wait, 60, Number(r.headers.get("retry-after")) || 0); throw new Error("the source answered " + r.status); }
    const d = await r.json(), list = d.ac ?? d.aircraft;
    if (!Array.isArray(list)) throw new Error("the source sent no aircraft list");
    at = Date.now(); why = "";
    planes = list.filter((p: Plane) => Number.isFinite(p.lat) && Number.isFinite(p.lon) && !String(p.hex).startsWith("~")).map((p: Plane) => ({
      id: String(p.hex), call: String(p.flight ?? "").trim(), type: String(p.t ?? ""), lat: p.lat, lon: p.lon,
      ground: p.alt_baro === "ground", ft: p.alt_baro === "ground" ? 0 : (p.alt_baro ?? p.alt_geom ?? null),   // feet over the sea
      ias: p.ias, tas: p.tas, mach: p.mach, wd: p.wd, ws: p.ws, oat: p.oat, sel: p.nav_altitude_mcp, qnh: p.nav_qnh, squawk: p.squawk, reg: p.r,   // what it says of itself, when it does
      m: metres(p), gft: p.alt_geom, kt: p.gs ?? 0, track: p.track ?? p.true_heading ?? p.mag_heading ?? 0, fpm: p.baro_rate ?? p.geom_rate ?? 0, turn: p.track_rate ?? (Number.isFinite(p.roll) && p.gs > 80 ? (Math.tan((p.roll * Math.PI) / 180) * 9.81 * 180) / Math.PI / (p.gs * 0.514444) : 0),   // a bank says how fast it turns
      seen: p.seen_pos ?? 0,
    }));
  } catch (e) { why = String((e as Error).message || e); wait = Math.max(wait, 30); }
  next = Date.now() + wait * 1000;
}

async function sky(fast = false) {   // age: seconds since a position was measured, counted here, so the visitor's clock does not matter
  if (fast && !why && left > 200) next = Math.min(next, asked + FAST * 1000);
  if (Date.now() >= next) await (asking ??= ask().finally(() => { asking = null; }));
  const old = (Date.now() - at) / 1000;
  const body = { source: own ? "own" : "adsb.lol", old: at ? old : null, next: Math.max(1, ((fast && !why && left > 200 ? Math.min(next, asked + FAST * 1000) : next) - Date.now()) / 1000), why, planes: planes.map(({ seen, ...p }) => ({ ...p, age: seen + old })).filter((p) => p.age < 90) };
  return new Response(JSON.stringify(body), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// Where a flight comes from and goes to (routes.ts), and which leg of it the aircraft is on now. No route is better than an old one:
// when the aircraft is not where that route would have it, the answer is null.
async function flight(call: string) {
  const r = await route(call), a = planes.find((p) => p.call === call), leg = r && a ? progress(r.stops, a.lat, a.lon, a.ground ? null as any : a.track) : null;
  return new Response(JSON.stringify(r && leg ? { ...r, ...leg } : null), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// What the web server answers under plugins/sky/ (tools/serve.ts)
export default { "sky.json": (url: URL) => sky(url.searchParams.has("fast")), "route.json": (url: URL) => flight(String(url.searchParams.get("call") ?? "").trim().toUpperCase().slice(0, 12)) };
