// How long one frame of traffic takes in each engine, on the real map. Run from the root of the repository, under bun (the
// engine of Safari and every iPhone browser) and under node (the engine of Chrome and Android):
//   bun tests/bench.mjs [docs/engine.wasm] [--json file] [--quick]
// Both engines get the same world, the same seed and the same calls, so they do exactly the same work (check.mjs proves
// the results are equal); only the time differs. Every measurement runs in a process of its own with one engine in it,
// as in the page: a second engine in the same process makes the first one's compiled code slower and the numbers wrong.
// It runs three rounds and the engines take turns to go first, so a busy spell of the machine does not fall on one
// engine only. The table shows the middle round; "rounds" lists the mean of each. On a busy machine one round can be
// 1.5 times another: read a difference smaller than the spread between the rounds as no difference.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { makeWorld } from "./check.mjs";
import { jsEngine } from "../plugins/traffic/engine.js";
import { wasmEngine } from "../plugins/traffic/wasm.js";

const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const QUICK = args.includes("--quick"), one = opt("--one"), jsonPath = opt("--json"), taken = new Set([opt("--one"), opt("--json")]);
const wasmPath = args.find((a) => !a.startsWith("--") && !taken.has(a));
const runtime = typeof Bun !== "undefined" ? "bun " + Bun.version + " (JavaScriptCore)" : "node " + process.version + " (V8)";
const SIZES = QUICK ? [3000] : [3000, 10000, 30000], FRAMES = QUICK ? 300 : 900, ROUNDS = QUICK ? 1 : 3, SEED = 20261224;
const stats = (ms) => { const s = [...ms].sort((a, b) => a - b), q = (p) => s[Math.min(s.length - 1, Math.floor(p * s.length))]; return { mean: ms.reduce((a, b) => a + b, 0) / ms.length, p50: q(0.5), p95: q(0.95), p99: q(0.99), max: s[s.length - 1] }; };

if (one) {   // one measurement: "step,<vehicles>,<js|wasm>" or "route,<js|wasm>"
  const [what, a, b] = one.split(","), kind = what === "step" ? b : a, n = what === "step" ? +a : 3000;
  const { w, blob } = makeWorld(n), E = kind === "wasm" ? await wasmEngine(readFileSync(wasmPath), blob, SEED) : jsEngine(blob, SEED);
  if (what === "step") {
    // put every vehicle on the road first (this is route planning, timed apart), then six minutes of traffic so that trips end
    // at different moments, as in a page left open
    let t0 = performance.now(), fill = 0;
    for (; fill < 4000; fill++) if (E.step(n, 0.05, 1 / 60, 3, 400) === n) break;
    const fillMs = performance.now() - t0;
    for (let f = 0; f < 2400; f++) E.step(n, 0.15, 1 / 60, 3, 16);
    E.sync(); let trips = 0; for (let i = 0; i < n; i++) trips -= E.TRIP[i];
    const ms = new Float64Array(FRAMES);
    for (let f = 0; f < FRAMES; f++) { t0 = performance.now(); E.step(n, 0.05, 1 / 60, 3, 16); E.sync(); ms[f] = performance.now() - t0; }   // sync() is part of a frame: the page calls it after every step
    E.sync(); for (let i = 0; i < n; i++) trips += E.TRIP[i];
    console.log(JSON.stringify({ what, n, kind, ...stats(ms), fillMs, fillFrames: fill + 1, trips, rng: E.rng(), memory: E.memory ? E.memory() : 0 }));
  } else {   // routes alone: trips like the traffic makes (0.6 to 2.2 km), and long ones across the map
    let s = 99; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const U = w.usable, near = [], far = [], out = [];
    while (near.length < (QUICK ? 500 : 3000)) { const a = U[Math.floor(r() * U.length)], b = U[Math.floor(r() * U.length)], d = Math.hypot(a.x - b.x, a.z - b.z); if (d > 600 && d < 2200) near.push([a.id, b.id]); }
    while (far.length < (QUICK ? 100 : 500)) { const a = U[Math.floor(r() * U.length)], b = U[Math.floor(r() * U.length)]; if (Math.hypot(a.x - b.x, a.z - b.z) > 6000) far.push([a.id, b.id]); }
    for (const [name, pairs] of [["0.6 to 2.2 km", near], ["over 6 km", far]]) {
      for (let k = 0; k < 3; k++) for (const [a, b] of pairs.slice(0, 300)) E.route(a, b);   // warm up
      let edges = 0; const t0 = performance.now();
      for (const [a, b] of pairs) edges += E.route(a, b);
      out.push({ what, kind, name, routes: pairs.length, msEach: (performance.now() - t0) / pairs.length, edges });
    }
    console.log(JSON.stringify(out));
  }
} else {
  const kinds = wasmPath ? ["js", "wasm"] : ["js"], self = new URL(import.meta.url).pathname;
  const child = (spec) => {
    const r = spawnSync(process.execPath, [self, ...(wasmPath ? [wasmPath] : []), "--one", spec, ...(QUICK ? ["--quick"] : [])], { encoding: "utf8", maxBuffer: 1 << 26 });
    if (r.status !== 0) throw new Error(`${spec} failed: ${r.stderr || r.stdout}`);
    return JSON.parse(r.stdout.trim().split("\n").pop());
  };
  const out = { runtime, wasm: wasmPath || null, wasmBytes: wasmPath ? readFileSync(wasmPath).byteLength : 0, frames: FRAMES, rounds: [], step: [], route: [] };
  for (let k = 0; k < ROUNDS; k++) {
    const order = k % 2 ? [...kinds].reverse() : kinds, round = { step: [], route: [] };
    for (const n of SIZES) for (const kind of order) round.step.push(child(`step,${n},${kind}`));
    for (const kind of order) round.route.push(...child(`route,${kind}`));
    out.rounds.push(round);
  }
  // the middle round of each row, by its mean
  const middle = (rows, key) => [...rows].sort((a, b) => a[key] - b[key])[rows.length >> 1], list = (rows, key, d) => rows.map((r) => r[key].toFixed(d)).join(" / ");
  const f = (x) => x.toFixed(3).padStart(8);
  console.log(`${runtime}   engine.wasm: ${wasmPath ? out.wasmBytes + " bytes" : "none"}   ${FRAMES} frames a row, time of one frame in ms, middle of ${ROUNDS} round${ROUNDS > 1 ? "s" : ""}`);
  console.log("vehicles  engine      mean      p50      p95      p99      max   first routes (ms)   trips   rounds (mean)");
  for (const n of SIZES) for (const kind of kinds) {
    const rows = out.rounds.map((round) => round.step.find((r) => r.n === n && r.kind === kind)), r = middle(rows, "mean"); out.step.push(r);
    console.log(`${String(n).padStart(8)}  ${kind.padEnd(6)}${f(r.mean)} ${f(r.p50)} ${f(r.p95)} ${f(r.p99)} ${f(r.max)}   ${r.fillMs.toFixed(0).padStart(10)}       ${String(r.trips).padStart(6)}   ${list(rows, "mean", 3)}`);
  }
  const names = [...new Set(out.rounds[0].route.map((r) => r.name))];
  for (const name of names) for (const kind of kinds) {
    const rows = out.rounds.map((round) => round.route.find((r) => r.name === name && r.kind === kind)), r = middle(rows, "msEach"); out.route.push(r);
    console.log(`route ${name.padEnd(14)} ${kind.padEnd(5)} ${r.msEach.toFixed(4)} ms each (${r.routes} routes, ${r.edges} edges)   rounds: ${list(rows, "msEach", 4)}`);
  }
  // the same work in every round and in both engines, or the times mean nothing
  const all = out.rounds.flatMap((round) => round.step), routes = out.rounds.flatMap((round) => round.route);
  for (const n of SIZES) { const a = all.filter((r) => r.n === n); if (a.some((r) => r.rng !== a[0].rng || r.trips !== a[0].trips)) { console.log(`NOT THE SAME WORK at ${n} vehicles: the engines ended in different states`); process.exitCode = 1; } }
  for (const name of names) { const a = routes.filter((r) => r.name === name); if (a.some((r) => r.edges !== a[0].edges)) { console.log(`NOT THE SAME WORK in the routes of ${name}: the engines found different routes`); process.exitCode = 1; } }
  if (jsonPath) writeFileSync(jsonPath, JSON.stringify(out, null, 1));
}
