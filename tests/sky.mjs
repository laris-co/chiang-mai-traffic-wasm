// The aircraft part of the engine: engine.js against engine.wasm, bit for bit, and a few things that must be so in the real world.
//   bun tests/sky.mjs [engine.wasm] [engine.js]     (part of `bun run check`; without names it takes the ones of plugins/sky)
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [, , file, source] = process.argv;
const { jsSky, MOST, IN_SIZE, ST_SIZE, SLOW, BRAKE, CREEP } = await import(source ? pathToFileURL(resolve(source)).href : "../plugins/sky/engine.js");

const x = (await WebAssembly.instantiate(readFileSync(file ?? new URL("../docs/plugins/sky/engine.wasm", import.meta.url)), {})).instance.exports;
const names = ["IN", "ST", "POS", "MAT", "ON", "GO"], b = () => x.memory.buffer;
const wasmSky = () => { const o = { put: x.sky_put, drop: x.sky_drop, step: x.sky_step }; names.forEach((k, i) => { o[k] = new ({ MAT: Float32Array, ON: Uint8Array }[k] || Float64Array)(b(), x.sky_ptr(i), js[k].length); }); return o; };
const js = jsSky(), wa = wasmSky();
let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };

let seed = 7; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const same = (k) => Buffer.compare(Buffer.from(js[k].buffer, js[k].byteOffset, js[k].byteLength), Buffer.from(wa[k].buffer, wa[k].byteOffset, wa[k].byteLength)) === 0;
let numbers = 0, differ = "";
for (let f = 0; f < 6000 && !differ; f++) {
  for (let c = 0; c < 3; c++) {
    const i = Math.floor(rnd() * (MOST + 2)) - 1, t = rnd() * 7, g = rnd() < 0.5 ? 1 : 0, slow = rnd() < 0.7;
    const r = [(rnd() - 0.5) * 9e5, g ? 0 : rnd() < 0.2 ? rnd() * 30 : rnd() * 12000, (rnd() - 0.5) * 9e5, Math.sin(t), -Math.cos(t), g ? (slow ? rnd() * 22 - 2 : rnd() * 80) : rnd() * 280, g ? 0 : (rnd() - 0.5) * 30, rnd() < 0.5 ? 0 : (rnd() - 0.5) * 0.1, rnd() < 0.9 ? rnd() * 20 : rnd() * 200 - 20, rnd() < 0.3 ? 0 : (rnd() - 0.5) * 9, rnd() * 40, g, 0.5 + rnd() * 3, rnd() * 3];
    if (i >= 0 && i < MOST) { if (rnd() < 0.8) for (let k = 0; k < 3; k += 2) r[k] = js.POS[i * 3 + k] + (rnd() - 0.5) * (g ? 300 : 2500); js.IN.set(r, i * IN_SIZE); wa.IN.set(r, i * IN_SIZE); }   // near its old place more often than not, so that the difference melts
    const fresh = rnd() < 0.2 ? 1 : 0;
    if (rnd() < 0.1) { js.drop(i); wa.drop(i); } else { js.put(i, fresh); wa.put(i, fresh); }
  }
  const a = [Math.floor(rnd() * (MOST + 9)), rnd() < 0.02 ? 5 : rnd() < 0.02 ? 0 : rnd() * 0.05, (rnd() - 0.5) * 1e5, rnd() * 5e4, (rnd() - 0.5) * 1e5, 1, 0.0003];
  if (js.step(...a) !== wa.step(...a)) differ = "the number of aircraft in frame " + f;
  for (const k of names) { if (!same(k)) differ ||= k + " in frame " + f; numbers += js[k].length; }
}
check(!differ, differ ? "engine.js and engine.wasm differ: " + differ : `engine.js and engine.wasm: ${(numbers / 1e6).toFixed(1)} million numbers equal bit for bit`);
check(js.POS.every(Number.isFinite) && js.MAT.every(Number.isFinite), "and every one of them is a number");

for (const [kind, s] of [["js", js], ["wasm", wa]]) {
  for (let i = 0; i < MOST; i++) s.drop(i);
  const say = (ok, text) => check(ok, `${kind}: ${text}`), P = s.POS, M = s.MAT, near = (a, c, e) => Math.abs(a - c) < e;
  // one aircraft: a report by name, the rest as it stands on the ground of nowhere
  const put = (r, fresh) => { const o = { x: 0, y: 0, z: 0, hx: 0, hz: -1, v: 0, up: 0, turn: 0, age: 0, push: 0, wait: 5, ground: 0, size: 1, foot: 2, ...r }; s.IN.set([o.x, o.y, o.z, o.hx, o.hz, o.v, o.up, o.turn, o.age, o.push, o.wait, o.ground, o.size, o.foot], 0); s.put(0, fresh); };
  const run = (secs, each, eye = [0, 0, 0], per = 0) => { for (let k = 0; k < Math.round(secs * 60); k++) { const was = [P[0], P[1], P[2]]; s.step(1, 1 / 60, ...eye, 1, per); each?.(was, k / 60); } };
  const mark = (px, py, pz) => [M[0] * px + M[4] * py + M[8] * pz + M[12], M[1] * px + M[5] * py + M[9] * pz + M[13], M[2] * px + M[6] * py + M[10] * pz + M[14]];   // where a point of the shape is in the world

  put({ y: 3000, v: 200, up: -5, age: 2 }, 1); run(10);   // north at 200 m/s, 2 s old, going down 5 m/s
  say(near(P[2], -2400, 0.01) && near(P[0], 0, 0.01) && near(P[1], 2940, 0.01), "straight on for 12 s at 200 m/s is 2,400 m north and 60 m lower");
  say(M[10] < -0.99 && M[9] < 0 && M[0] < -0.99, "the nose points north and a little down, the left wing west");
  put({ y: 3000, z: -2700, v: 200 }, 0); let jump = 0, last = 200, kick = 0;
  run(20, (was) => { const v = (was[2] - P[2]) * 60; jump = Math.max(jump, Math.abs(v)); kick = Math.max(kick, Math.abs(v - last)); last = v; });
  say(jump < 320 && kick < 3, "a report 300 m further on makes no jump, and no jerk in its speed");
  say(near(P[2], -2700 - 200 * 20, 0.01), "soon it is where the report puts it");
  put({ y: 3000, hx: 1, hz: 0, v: 150, turn: Math.PI / 60 }, 1); run(30);   // east, a turn to the right of 3 degrees a second for 30 s; it fades
  const deg = (Math.atan2(s.ST[4], s.ST[3]) * 180) / Math.PI; say(deg > 66 && deg < 75, `from east, 3 degrees a second to the right for 30 s: ${deg.toFixed(0)} degrees towards the south`);
  say(M[1] > 0.3, "in a right turn the left wing is up");
  const dot = (a, c) => M[a] * M[c] + M[a + 1] * M[c + 1] + M[a + 2] * M[c + 2], det = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]);
  say([dot(0, 4), dot(0, 8), dot(4, 8)].every((d) => Math.abs(d) < 1e-5) && near(det, 1, 1e-5), "the matrix only turns the shape, it does not bend or mirror it");
  put({ y: 300, v: 75, turn: (-0.16 * Math.PI) / 180 }, 1); run(12); say(Math.abs(P[0]) < 6, `a turn rate of 0.16 degrees a second is noise: ${Math.abs(P[0]).toFixed(1)} m off the runway's line after 900 m, not 18`);
  // the speed
  put({ y: 900, v: 100, push: -1 }, 1); run(10); say(near(P[2], -963.2, 0.5) && near(s.ST[5], 93.7, 0.1), "slowing down by 1 m/s in a second, less and less: 963 m in 10 s, not 1,000");
  put({ y: 900, v: 20, push: -9 }, 1); let least = 9; run(30, (was) => { least = Math.min(least, was[2] - P[2]); }); say(least >= 0, "however hard it slows down, it never flies backwards");
  put({ y: 100, hx: 1, hz: 0, v: 80, up: -20 }, 1); let low = 9; run(10, () => { low = Math.min(low, P[1]); }); say(P[1] === 0 && low === 0, "it never goes under the ground");
  put({ y: 20, v: 70, up: -4 }, 1); run(120); say(near(-P[2], 5 * 70 + (70 * 70) / (2 * BRAKE), 3) && s.ST[5] === 0 && near(M[9], 0, 1e-6), `it comes down and nothing more is heard: it rolls out and stands level after ${Math.round(-P[2])} m`);
  // its size and its wheels
  for (const [type, long, foot] of [["ATR 72", 27.17, 2], ["Boeing 777-300ER", 73.86, 2.5]]) for (const far of [60, 3000, 60000]) {
    const size = long / 21.25, k = Math.max(size, far * 0.00025); put({ ground: 1, size, foot, hx: 0.6, hz: 0.8 }, 1); run(1, null, [0, far, 0], 0.00025);
    const nose = mark(0, 0, 21.25 / 2), tail = mark(0, 0, -21.25 / 2), wheel = mark(0, -foot, 0), l = Math.hypot(...nose.map((q, n) => q - tail[n]));
    say(near(l / (k * 21.25), 1, 1e-4) && Math.hypot(...wheel) < 1e-4 * k, `${type}, camera ${far} m away: ${l.toFixed(1)} m long, its wheels on the ground at its place`);
  }
  put({ y: 500, v: 100, size: 2 }, 1); run(1, null, [0, 500, 3900], 0.00025); const real = Math.hypot(M[8], M[9], M[10]); run(1, null, [0, 500, 15800], 0.00025); const sign = Math.hypot(M[8], M[9], M[10]);
  put({ y: 500, v: 100, size: 1 }, 1); run(1, null, [0, 500, 15900], 0.00025);
  say(near(real, 2, 1e-5) && near(sign, 4, 0.05) && near(Math.hypot(M[8], M[9], M[10]), 4, 0.05), "near by its real size; 16 km away a sign that is as big for a long aircraft as for a short one");
  // on the ground
  put({ ground: 1, z: 100, v: 8, wait: 5 }, 1); run(5); put({ ground: 1, z: 20, v: 8, wait: 5, age: 0.3 }, 0); const from = P[2]; run(5);
  say(from > 20 && near(P[2], 20, 0.2), "taxiing: it rolls to the reported place and is there when the next report is due"); run(60);
  say(near(P[2], 20 - (8 * 8) / (2 * BRAKE), 0.3) && s.ST[5] === 0, `no report comes: it brakes and stands ${(20 - P[2]).toFixed(0)} m further on`);
  put({ ground: 1, v: 60, push: -1.7, wait: 5 }, 1); run(5); put({ ground: 1, z: -279, v: 51.5, push: -1.7, wait: 5, age: 0.4 }, 0); run(5);
  say(near(P[2], -279 - 51.5 * 5.4 + 0.85 * 5.4 * 5.4, 1), "braking after the landing: over 35 m/s it is shown where it is now, the braking counted in");
  put({ ground: 1, z: 0, v: 14, wait: 5 }, 1); run(5); put({ ground: 1, z: P[2] + 25, v: 0, wait: 5 }, 0); let back = 0; const at = P[2]; run(12, (was) => { back = Math.max(back, (P[2] - was[2]) * 60); });
  say(back <= CREEP + 1e-6, "it was shown 25 m too far and stands: it does not roll backwards, it creeps"); run(80); say(near(P[2], at + 25, 0.05), "and in the end it is in its place");
  put({ ground: 1, hx: 1, hz: 0, v: -1, wait: 5 }, 1); run(5); put({ ground: 1, x: -10, hx: 1, hz: 0, v: -1, wait: 5 }, 0); run(5); say(near(P[0], -10, 0.1) && M[8] > 0.99, "pushed back: it moves to the west from report to report, its nose points east");
  put({ ground: 1, hx: 0, hz: 1, v: 5, wait: 5 }, 1); run(3); put({ ground: 1, x: -20, z: 30, hx: -1, hz: 0, v: 5, wait: 5 }, 0); let side = 0, half = 0; run(5, (was, t) => { if (t < 2.5) half = (Math.atan2(-s.ST[12], s.ST[13]) * 180) / Math.PI; const g = [s.ST[12], s.ST[13]]; side = Math.max(side, Math.abs((P[0] - was[0]) * -g[1] + (P[2] - was[2]) * g[0]) * 60); });
  say(near(P[0], -20, 0.2) && near(P[2], 30, 0.2) && s.ST[12] < -0.999 && half > 30 && half < 60 && side < 3, `turning off from south to west: half-way its nose has turned ${half.toFixed(0)} degrees, then it is there, and it slips sideways by at most ${side.toFixed(1)} m/s`);
}
console.log(bad ? `${bad} FAILED` : "THE SKY: ALL PASSED"); process.exit(bad ? 1 : 0);
