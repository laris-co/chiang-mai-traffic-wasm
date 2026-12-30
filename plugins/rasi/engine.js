// hora.wasm: the signs, the ลัคนา, the houses ... in ลาหิรี. A finished program from elsewhere (hora.json, NOTICE.md). It works out no planet by itself: it
// asks the calculator of the plugin `solar`, wasm to wasm, and those two functions are all it may ask for. Both run as copies of our own here.
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
export const BODIES = [["ลั", "ลัคนา"], ["๑", "อาทิตย์"], ["๒", "จันทร์"], ["๓", "อังคาร"], ["๔", "พุธ"], ["๕", "พฤหัสบดี"], ["๖", "ศุกร์"], ["๗", "เสาร์"], ["๘", "ราหู"], ["๙", "เกตุ"], ["๐", "มฤตยู"], ["น", "เนปจูน"]];
const SKY = [null, 0, 1, 4, 2, 5, 3, 6, null, null, 7, 8];   // the numbers of the same bodies in the calculator
export async function openHora(about, bytes, skyProgram) {
  if (hex(await crypto.subtle.digest("SHA-256", bytes)) !== about.artifact.sha256) throw new Error("hora.wasm is not the file that hora.json describes");
  const program = await WebAssembly.compile(bytes); if (WebAssembly.Module.imports(program).some((i) => !about.imports.includes(`${i.module}.${i.name}`))) throw new Error("hora.wasm asks for something else");
  const sky = (await WebAssembly.instantiate(skyProgram, {})).exports, x = (await WebAssembly.instantiate(program, { sky })).exports; if (x.hora_abi() !== about.abi) throw new Error("hora.wasm has another list of functions");
  const get = (n, f) => x.hora_get(n, f);
  return {
    at: (ms, [lat, lon]) => x.hora_set(ms / 864e5 + 2440587.5, lat, lon) === 0,   // false: not between 1900 and 2100
    body: (n) => ({ n, mark: BODIES[n][0], name: BODIES[n][1], sign: get(n, 1), degree: get(n, 2), house: get(n, 3), back: n > 0 && n !== 8 && n !== 9 && get(n, 7) < 0, lon: get(n, 8), lat: SKY[n] === null ? 0 : sky.sky_get(SKY[n], 7) }),   // lon, lat: on the ecliptic of the date
    up: (b) => direction(b.lon, b.lat, { lst: x.hora_sky(3), tilt: x.hora_sky(4) }, 18.7883)[1] > LOW,
    seen: (n) => (SKY[n] === null ? null : [sky.sky_get(SKY[n], 0), sky.sky_get(SKY[n], 1)]),   // azimuth and height, straight from the calculator
    get ayanamsa() { return x.hora_sky(0); }, get lst() { return x.hora_sky(3); }, get tilt() { return x.hora_sky(4); },
  };
}
const RAD = Math.PI / 180, LOW = Math.sin(1 * RAD);   // LOW: what stands lower than this is not called up; the same height from which the plugin `sun` gives a shadow, so that the two never contradict each other on one page
// A place on the ecliptic of the date -> its direction over a place on Earth, in the axes of the map: x east, y up, z south
export function direction(lon, lat, { lst, tilt }, place) {
  const l = lon * RAD, b = lat * RAD, e = tilt * RAD, s = lst * RAD, p = place * RAD, x = Math.cos(b) * Math.cos(l), y = Math.cos(b) * Math.sin(l) * Math.cos(e) - Math.sin(b) * Math.sin(e), z = Math.cos(b) * Math.sin(l) * Math.sin(e) + Math.sin(b) * Math.cos(e);
  const south = x * Math.cos(s) + y * Math.sin(s); return [y * Math.cos(s) - x * Math.sin(s), south * Math.cos(p) + z * Math.sin(p), south * Math.sin(p) - z * Math.cos(p)];
}
