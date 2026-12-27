// The live sky: which aircraft are flying around Chiang Mai now. A web page may not ask the sources by itself (they send no CORS
// header), so the server of the page asks and hands the answer on as sky.json. All visitors share one answer, and nothing is
// asked while nobody looks.
//
//   SKY_KEY=...            an adsb.lol key, for more than 500 questions a day
//   SKY_SECOND=adsb.fi     a second source beside it. It hears other aircraft, and may be asked every two seconds, which is worth
//                          having in a cockpit. "For personal, non-commercial use only", says adsb.fi, and wants to be named with
//                          a link: the page does that. So it is off until whoever runs the server decides
//   SKY_URL=http://receiver.local/tar1090/data/aircraft.json   a receiver of your own (readsb, dump1090, tar1090) and nothing else
//
// adsb.lol: Open Database License 1.0, https://www.adsb.lol/docs/open-data/api/   adsb.fi: https://github.com/adsbfi/opendata
import { progress, route } from "./routes.ts";

// least, fast: seconds between two questions, the second while somebody sits in a cockpit. left, reset: questions left today, seconds until
// there are new ones. rest: not to be asked before then, because it failed
type Source = { name: string, url: string, least: number, fast: number, left: number, reset: number, rest: number, asked: number, at: number, why: string, asking?: Promise<void>, headers?: Record<string, string> };
const source = (name: string, url: string, least: number, fast: number, headers = {}): Source => ({ name, url, least, fast, headers, left: Infinity, reset: 0, rest: 0, asked: 0, at: 0, why: "" });
const own = process.env.SKY_URL, two = process.env.SKY_SECOND === "adsb.fi";
const sources = own ? [source("own", own, 1, 1)] : [source("adsb.lol", "https://api.adsb.lol/v2/point/18.7883/98.9859/250", 15, two ? 15 : 5, process.env.SKY_KEY ? { "x-api-key": process.env.SKY_KEY } : {})];
if (two && !own) sources.push(source("adsb.fi", "https://opendata.adsb.fi/api/v3/lat/18.7883/lon/98.9859/dist/250", 8, 2));
type Plane = Record<string, any>;
const known = new Map<string, { plane: Plane, raw: Plane, made: number, from: string }>();   // the newest report of every aircraft, whoever sent it; made: when it was measured

// Metres over the airport of Chiang Mai. The height from satellites is the truest, but it is counted from the ellipsoid: there
// an aircraft standing at the airport reads 900 feet. The height from air pressure is off by some 8 m for every hPa.
const metres = (p: Plane) => (p.alt_baro === "ground" ? 0 : Math.max(0, Number.isFinite(p.alt_geom) ? (p.alt_geom - 900) * 0.3048 : (p.alt_baro ?? 0) * 0.3048 + ((p.nav_qnh ?? 1013.25) - 1013.25) * 8.2 - 316));

// When a source may be asked again. The questions of a day are few (adsb.lol: 500): with 200 left it is asked once a minute, with
// 60 left they are spread over the rest of the day
const due = (s: Source, fast: boolean) => Math.max(s.rest, s.asked + 1000 * (s.left > 200 ? (fast ? s.fast : s.least) : s.left > 60 ? 60 : Math.max(60, s.reset / Math.max(s.left, 1))));

async function ask(s: Source) {
  s.asked = Date.now();
  try {
    const r = await fetch(s.url, { headers: { "user-agent": "sky-relay/1.0", ...s.headers }, signal: AbortSignal.timeout(10000) }), left = r.headers.get("x-ratelimit-remaining");
    if (left !== null) { s.left = Number(left); s.reset = Number(r.headers.get("x-ratelimit-reset")) || 0; }
    if (!r.ok) { s.rest = Date.now() + Math.max(60, Number(r.headers.get("retry-after")) || 0) * 1000; throw new Error(s.name + " answered " + r.status); }
    const d = await r.json(), list = d.ac ?? d.aircraft; if (!Array.isArray(list)) throw new Error(s.name + " sent no aircraft list");
    const now = s.at = Date.now(); s.why = "";
    for (const p of list as Plane[]) {
      if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon) || String(p.hex).startsWith("~")) continue;
      const id = String(p.hex), made = now - (p.seen_pos ?? 0) * 1000, had = known.get(id); if (had && had.made >= made) continue;
      known.set(id, { made, raw: p, from: s.name, plane: {
        id, call: String(p.flight ?? "").trim(), type: String(p.t ?? had?.plane.type ?? ""), lat: p.lat, lon: p.lon,
        ground: p.alt_baro === "ground", ft: p.alt_baro === "ground" ? 0 : (p.alt_baro ?? p.alt_geom ?? null),   // feet over the sea
        ias: p.ias, tas: p.tas, mach: p.mach, wd: p.wd, ws: p.ws, oat: p.oat, sel: p.nav_altitude_mcp, qnh: p.nav_qnh, squawk: p.squawk, reg: p.r ?? had?.plane.reg,   // what it says of itself, when it does
        m: metres(p), gft: p.alt_geom, kt: p.gs ?? 0, track: p.track ?? p.true_heading ?? p.mag_heading ?? 0, fpm: p.baro_rate ?? p.geom_rate ?? 0,
        turn: p.track_rate ?? (Number.isFinite(p.roll) && p.gs > 80 ? (Math.tan((p.roll * Math.PI) / 180) * 9.81 * 180) / Math.PI / (p.gs * 0.514444) : 0),   // a bank says how fast it turns
      } });
    }
  } catch (e) { s.why = String((e as Error).message || e); s.rest = Math.max(s.rest, Date.now() + 30000); }
}

async function sky(fast: boolean, bare: boolean) {   // age: seconds since a position was measured, counted here, so the visitor's clock does not matter
  const jobs = sources.filter((s) => Date.now() >= due(s, fast)).map((s) => (s.asking ??= ask(s).finally(() => { s.asking = undefined; })));
  if (jobs.length) await Promise.race([Promise.all(jobs), new Promise((ok) => setTimeout(ok, known.size ? 2500 : 10000))]);   // a slow source does not hold up what the others have
  const now = Date.now(), head = { "content-type": "application/json", "cache-control": "no-store" };
  for (const [id, k] of known) if (now - k.made > 90000) known.delete(id);
  if (bare) return new Response(JSON.stringify({ ac: [...known.values()].map((k) => ({ ...k.raw, seen_pos: (now - k.made) / 1000 })) }), { headers: head });   // as the sources sent it: another server of this page can live on it (SKY_URL)
  const last = Math.max(...sources.map((s) => s.at)), here = [...known.values()];
  return new Response(JSON.stringify({ sources: sources.map((s) => s.name).filter((n) => here.some((k) => k.from === n)), old: last ? (now - last) / 1000 : null, next: Math.max(1, (Math.min(...sources.map((s) => due(s, fast))) - now) / 1000), why: sources.map((s) => s.why).filter(Boolean).join("; "), planes: here.map((k) => ({ ...k.plane, age: (now - k.made) / 1000 })) }), { headers: head });
}

// Where a flight comes from and goes to (routes.ts), and which leg of it the aircraft is on now. No route is better than an old one:
// when the aircraft is not where that route would have it, the answer is null.
async function flight(call: string) {
  const r = await route(call), a = [...known.values()].find((k) => k.plane.call === call)?.plane, leg = r && a ? progress(r.stops, a.lat, a.lon, a.ground ? null as any : a.track) : null;
  return new Response(JSON.stringify(r && leg ? { ...r, ...leg } : null), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// What the web server answers under plugins/sky/ (tools/serve.ts)
export default { "sky.json": (url: URL) => sky(url.searchParams.has("fast"), url.searchParams.has("raw")), "route.json": (url: URL) => flight(String(url.searchParams.get("call") ?? "").trim().toUpperCase().slice(0, 12)) };
