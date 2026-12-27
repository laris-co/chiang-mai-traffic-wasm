// The aircraft part of the engine: engine.js against engine.wasm, bit for bit, and a few things that must be so in the real world.
//   bun tests/sky.mjs     (part of `bun run check`)
import { readFileSync } from "node:fs";
import { jsSky, MOST, IN_SIZE } from "../plugins/sky/engine.js";

const x = (await WebAssembly.instantiate(readFileSync(new URL("../docs/plugins/sky/engine.wasm", import.meta.url)), {})).instance.exports;
const names = ["IN", "ST", "POS", "MAT", "ON"], b = () => x.memory.buffer;
const wasmSky = () => { const o = { put: x.sky_put, drop: x.sky_drop, step: x.sky_step }; names.forEach((k, i) => { o[k] = new ({ MAT: Float32Array, ON: Uint8Array }[k] || Float64Array)(b(), x.sky_ptr(i), js[k].length); }); return o; };
const js = jsSky(), wa = wasmSky();
let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };

let seed = 7; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const same = (k) => Buffer.compare(Buffer.from(js[k].buffer, js[k].byteOffset, js[k].byteLength), Buffer.from(wa[k].buffer, wa[k].byteOffset, wa[k].byteLength)) === 0;
let numbers = 0, differ = "";
for (let f = 0; f < 6000 && !differ; f++) {
  for (let c = 0; c < 3; c++) {
    const i = Math.floor(rnd() * (MOST + 2)) - 1, t = rnd() * 7, r = [(rnd() - 0.5) * 9e5, rnd() * 12000, (rnd() - 0.5) * 9e5, Math.sin(t), -Math.cos(t), rnd() * 280, (rnd() - 0.5) * 30, rnd() < 0.5 ? 0 : (rnd() - 0.5) * 0.1, rnd() * 20];
    if (i >= 0 && i < MOST) { if (rnd() < 0.6) for (let k = 0; k < 3; k++) r[k] = js.POS[i * 3 + k] + (rnd() - 0.5) * 2500; js.IN.set(r, i * IN_SIZE); wa.IN.set(r, i * IN_SIZE); }   // near its old place more often than not, so that the difference melts
    const fresh = rnd() < 0.2 ? 1 : 0;
    if (rnd() < 0.1) { js.drop(i); wa.drop(i); } else { js.put(i, fresh); wa.put(i, fresh); }
  }
  const a = [Math.floor(rnd() * (MOST + 9)), rnd() < 0.02 ? 5 : rnd() * 0.05, (rnd() - 0.5) * 1e5, rnd() * 5e4, (rnd() - 0.5) * 1e5, 1.8, 0.0011];
  if (js.step(...a) !== wa.step(...a)) differ = "the number of aircraft in frame " + f;
  for (const k of names) { if (!same(k)) differ ||= k + " in frame " + f; numbers += js[k].length; }
}
check(!differ, differ ? "engine.js and engine.wasm differ: " + differ : `engine.js and engine.wasm: ${(numbers / 1e6).toFixed(1)} million numbers equal bit for bit`);

for (const [kind, s] of [["js", js], ["wasm", wa]]) {
  for (let i = 0; i < MOST; i++) s.drop(i);
  const put = (r, fresh) => { s.IN.set(r, 0); s.put(0, fresh); }, run = (secs, per = 0) => { for (let k = 0; k < secs * 60; k++) s.step(1, 1 / 60, 0, 0, 0, 1, per); };
  put([0, 3000, 0, 0, -1, 200, -5, 0, 2], 1); run(10);   // north at 200 m/s, 2 s old, going down 5 m/s
  check(Math.abs(s.POS[2] + 2400) < 0.01 && Math.abs(s.POS[0]) < 0.01 && Math.abs(s.POS[1] - 2940) < 0.01, `${kind}: straight on for 12 s at 200 m/s is 2,400 m north and 60 m lower`);
  check(s.MAT[10] < -0.99 && s.MAT[9] < 0 && s.MAT[0] < -0.99, `${kind}: the nose points north and a little down, the left wing west`);
  put([0, 3000, -2700, 0, -1, 200, 0, 0, 0], 0); const z = s.POS[2]; s.step(1, 1 / 60, 0, 0, 0, 1, 0);
  check(Math.abs(s.POS[2] - z) < 8, `${kind}: a report 300 m further on makes no jump`); run(20); check(Math.abs(s.POS[2] + 2700 + 200 * (20 + 1 / 60)) < 1, `${kind}: 20 s later it is where the report puts it`);
  put([0, 3000, 0, 1, 0, 150, 0, Math.PI / 60, 0], 1); run(30);   // east, a turn to the right of 3 degrees a second for 30 s
  check(Math.abs(s.ST[4] - 1) < 0.01, `${kind}: from east, 90 degrees to the right is south`);
  check(s.MAT[1] > 0.4, `${kind}: in a right turn the left wing is up`);
  const M = s.MAT, dot = (a, c) => M[a] * M[c] + M[a + 1] * M[c + 1] + M[a + 2] * M[c + 2], det = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]);
  check([dot(0, 4), dot(0, 8), dot(4, 8)].every((d) => Math.abs(d) < 1e-5) && Math.abs(det - 1) < 1e-5, `${kind}: the matrix only turns the shape, it does not bend or mirror it`);
  put([0, 100, 0, 1, 0, 80, -20, 0, 0], 1); run(10); check(s.POS[1] === 0, `${kind}: it never goes under the ground`);
}
console.log(bad ? `${bad} FAILED` : "THE SKY: ALL PASSED"); process.exit(bad ? 1 : 0);
