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
import { progress, route, type Stop } from "./routes.ts";
import { heightOf, qnhOf } from "./types.js";

// least, fast: seconds between two questions, the second while somebody sits in a cockpit. left, reset: questions left today, seconds until
// there are new ones. rest: not to be asked before then, because it failed
type Source = { name: string, url: string, least: number, fast: number, left: number, reset: number, rest: number, asked: number, at: number, why: string, asking?: Promise<void>, headers?: Record<string, string> };
const source = (name: string, url: string, least: number, fast: number, headers = {}): Source => ({ name, url, least, fast, headers, left: Infinity, reset: 0, rest: 0, asked: 0, at: 0, why: "" });
const own = process.env.SKY_URL, two = process.env.SKY_SECOND === "adsb.fi";
const sources = own ? [source("own", own, 1, 1)] : [source("adsb.lol", "https://api.adsb.lol/v2/point/18.7883/98.9859/250", 15, two ? 15 : 5, process.env.SKY_KEY ? { "x-api-key": process.env.SKY_KEY } : {})];
if (two && !own) sources.push(source("adsb.fi", "https://opendata.adsb.fi/api/v3/lat/18.7883/lon/98.9859/dist/250", 8, 2));
type Plane = Record<string, any>;
const known = new Map<string, { plane: Plane, raw: Plane, made: number, from: string }>();   // the newest report of every aircraft, whoever sent it; made: when it was measured

let qnh: number | null = null;   // the air pressure at the sea, hPa, as the pilots around Chiang Mai have set it: the last one heard
const xOf = (lon: number) => (lon - 98.9859) * 111320 * Math.cos((18.7883 * Math.PI) / 180), zOf = (lat: number) => (18.7883 - lat) * 110640;
// Metres of the wheels over the runway of Chiang Mai: types.js says how
const metres = (p: Plane) => (p.alt_baro === "ground" ? 0 : heightOf({ baro: p.alt_baro, geom: p.alt_geom, qnh }, zOf(p.lat)));

// When a source may be asked again. The questions of a day are few (adsb.lol: 500): with 200 left it is asked once a minute, with
// 60 left every 80 seconds, which is the most: after 90 an aircraft is gone from the map. When none are left, it waits for new ones
const due = (s: Source, fast: boolean) => Math.max(s.rest, s.asked + 1000 * (s.left > 200 ? (fast ? s.fast : s.least) : s.left > 60 ? 60 : s.left > 2 ? 80 : s.reset));

async function ask(s: Source) {
  s.asked = Date.now();
  try {
    const r = await fetch(s.url, { headers: { "user-agent": "sky-relay/1.0", ...s.headers }, signal: AbortSignal.timeout(10000) }), left = r.headers.get("x-ratelimit-remaining");
    if (left !== null) { s.left = Number(left); s.reset = Number(r.headers.get("x-ratelimit-reset")) || 0; }
    if (!r.ok) { s.rest = Date.now() + Math.max(60, Number(r.headers.get("retry-after")) || 0) * 1000; throw new Error(s.name + " answered " + r.status); }
    const d = await r.json(), list = d.ac ?? d.aircraft; if (!Array.isArray(list)) throw new Error(s.name + " sent no aircraft list");
    const said = Number(d.now) * (d.now < 1e11 ? 1000 : 1), now = Math.abs(Date.now() - said) < 20000 ? said : Date.now();   // when the source took this picture of the sky (a receiver says it in seconds). Counted from when the answer arrives, every age was up to 0.4 s wrong: 90 m for an airliner
    s.at = Date.now(); s.why = ""; qnh = qnhOf(list.map((p: Plane) => ({ baro: p.alt_baro, qnh: p.nav_qnh, x: xOf(p.lon), z: zOf(p.lat) }))) ?? qnh;
    for (const p of list as Plane[]) {
      if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon) || String(p.hex).startsWith("~") || (p.alt_baro == null && !Number.isFinite(p.alt_geom))) continue;   // one that sends no height cannot be drawn
      const id = String(p.hex), made = now - (p.seen_pos ?? 0) * 1000, had = known.get(id); if (had && had.made >= made) continue;
      known.set(id, { made, raw: p, from: s.name, plane: {
        id, call: String(p.flight ?? "").trim(), type: String(p.t ?? had?.plane.type ?? ""), lat: p.lat, lon: p.lon,
        ground: p.alt_baro === "ground", ft: p.alt_baro === "ground" ? 0 : (p.alt_baro ?? p.alt_geom ?? null),   // feet over the sea
        ias: p.ias, tas: p.tas, mach: p.mach, wd: p.wd, ws: p.ws, oat: p.oat, sel: p.nav_altitude_mcp, qnh: p.nav_qnh, squawk: p.squawk, reg: p.r ?? had?.plane.reg,   // what it says of itself, when it does
        m: metres(p), gft: p.alt_geom, kt: p.gs ?? null, track: p.track ?? p.true_heading ?? p.mag_heading ?? null, head: p.true_heading, kind: p.category, fpm: p.baro_rate ?? p.geom_rate ?? null,
        turn: p.track_rate ?? (Number.isFinite(p.roll) && p.gs > 80 ? (Math.tan((p.roll * Math.PI) / 180) * 9.81 * 180) / Math.PI / (p.gs * 0.514444) : 0),   // a bank says how fast it turns
      } });
    }
  } catch (e) { s.why = String((e as Error).message || e); console.error(new Date().toISOString(), s.name, s.why); s.rest = Math.max(s.rest, Date.now() + 30000); }
}

// Where each aircraft comes from and goes to (routes.ts looks it up by its call sign), and on which leg it is now. No way is better
// than an old one: when the aircraft is not where that route would have it, there is none. Only call signs that are in the
// air are looked up, never one that a visitor sends.
const routes = new Map<string, { stops: Stop[] | null, until: number }>();
function look(call: string) {
  const had = routes.get(call); if (had && Date.now() < had.until) return null;
  routes.set(call, { stops: had?.stops ?? null, until: Date.now() + 6e5 });
  return route(call).then((r) => { routes.set(call, { stops: r?.stops ?? null, until: Date.now() + (r ? 36e5 * 6 : 6e5) }); });
}
function way(p: Plane) {
  const stops = routes.get(p.call)?.stops, on = stops ? progress(stops, p.lat, p.lon, p.ground ? NaN : p.track ?? NaN) : null; if (!stops || !on) return null;
  if ((p.ground || p.m < 2400) && Math.min(on.from_km, on.to_km) > 80) return null;   // so low it is near one of its two airports, or the list is wrong about it
  const end = (i: number) => { const { iata, icao, th, city, name, lat, lon } = stops[i]; return { iata, icao, th, city, name, lat, lon }; };
  return { from: end(on.leg[0]), to: end(on.leg[1]) };
}

// An aircraft that has parked switches its transponder off, but it still stands there: at Chiang Mai it stays for 90 minutes where it was last
// heard. When it is heard again, that counts
const stays = (p: Plane, other: number) => (p.ground && Math.hypot(xOf(p.lon) + 2425, zOf(p.lat) - 2200) < 3500 ? 90 * 60000 : other);
async function sky(fast: boolean, bare: boolean) {   // age: seconds since a position was measured, counted here, so the visitor's clock does not matter
  const jobs = sources.filter((s) => Date.now() >= due(s, fast)).map((s) => (s.asking ??= ask(s).finally(() => { s.asking = undefined; })));
  if (jobs.length) await Promise.race([Promise.all(jobs), new Promise((ok) => setTimeout(ok, known.size ? 2500 : 10000))]);   // a slow source does not hold up what the others have
  const now = Date.now(), head = { "content-type": "application/json", "cache-control": "no-store" };
  const heard = Math.max(...sources.map((s) => s.at)); for (const [id, k] of known) if (heard - k.made > stays(k.plane, 90000) || now - k.made > stays(k.plane, 600000)) known.delete(id);   // missing in the answers for 90 s: gone. While the sources are silent the last ones stay, ten minutes at most
  if (bare) return new Response(JSON.stringify({ ac: [...known.values()].map((k) => ({ ...k.raw, seen_pos: (now - k.made) / 1000 })) }), { headers: head });   // as the sources sent it: another server of this page can live on it (SKY_URL)
  const last = Math.max(...sources.map((s) => s.at)), here = [...known.values()], calls = new Set(here.map((k) => k.plane.call).filter(Boolean));
  for (const call of routes.keys()) if (!calls.has(call)) routes.delete(call);
  const asked = [...calls].map(look).filter(Boolean); if (asked.length) await Promise.race([Promise.all(asked), new Promise((ok) => setTimeout(ok, 1200))]);   // the others come with the next answer
  return new Response(JSON.stringify({ sources: sources.map((s) => s.name).filter((n) => here.some((k) => k.from === n)), old: last ? (now - last) / 1000 : null, next: Math.max(1, (Math.min(...sources.map((s) => due(s, fast))) - now) / 1000), why: sources.some((s) => s.why) ? "a source does not answer" : "", planes: here.map((k) => ({ ...k.plane, way: way(k.plane), age: (Date.now() - k.made) / 1000 })) }), { headers: head });
}

// What the web server answers under plugins/sky/ (tools/serve.ts)
export default { "sky.json": (url: URL) => sky(url.searchParams.has("fast"), url.searchParams.has("raw")) };
