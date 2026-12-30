// The calculator of this plugin is a closed program: sky.box. Its source is not in this repository (NOTICE.md); what it does is written down in
// sky.json, and tests/solar.mjs compares its answers with those of JPL. Here it is checked and opened:
// - the file must be the one that sky.json describes, byte for byte;
// - it must not ask for anything from outside: without that it can calculate and nothing else, no network, no page, no files;
// - its list of functions must be the one this file was written for.
import { openBox } from "./box.js";
import key from "./key.js";

export const BODIES = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "earth"];
export const AZIMUTH = 0, HEIGHT = 1, SEEN = 2, DISTANCE = 5, X = 8, FROM_SUN = 11, LIT = 12;
export const AU = 149597870.7, FROM = Date.UTC(1900, 0, 1), TO = Date.UTC(2100, 0, 1);   // km; the years it answers for
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""), jd = (ms) => ms / 864e5 + 2440587.5;

export async function openSky(about, bytes) {   // sky.json, and sky.box as a Uint8Array
  if (hex(await crypto.subtle.digest("SHA-256", bytes)) !== about.artifact.sha256) throw new Error("sky.box is not the file that sky.json describes");
  const program = await WebAssembly.compile(await openBox(bytes, Uint8Array.from(key.match(/../g), (h) => parseInt(h, 16))));
  if (WebAssembly.Module.imports(program).length) throw new Error("sky.box asks for something from outside");
  const { exports: x } = await WebAssembly.instantiate(program, {});
  if (x.sky_abi() !== 1) throw new Error("sky.box has another list of functions");
  return {
    about, program, size: bytes.length,
    at: (ms, [lat, lon, high]) => x.sky_set(jd(ms), lat, lon, high) === 0,   // false: not between 1900 and 2100
    get: (body, field) => x.sky_get(body, field),
    way: (body, ms) => (x.sky_way(body, jd(ms)) === 0 ? [x.sky_way_at(0), x.sky_way_at(1), x.sky_way_at(2)] : null),
    turn: () => Array.from({ length: 9 }, (_, i) => x.sky_turn(i)),
  };
}
