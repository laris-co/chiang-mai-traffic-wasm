// Proves that two traffic engines are the same program: same world, same seed, same calls, and then every number
// they hold must be equal bit for bit, call after call. Run from the root of the repository:
//   bun tests/check.mjs                     the JavaScript engine against itself (must pass: no hidden state, no clock)
//   bun tests/check.mjs docs/engine.wasm    the JavaScript engine against the WebAssembly engine (`bun run check`)
//   bun tests/check.mjs other.js            the JavaScript engine against another one (a file that exports jsEngine)
//   add --quick for a short run, --big for 20,000 vehicles
// It also runs under node, with the same words after `node`.
//
// Three kinds of world. The real map alone is not enough: on it every planning finds a route, so the rules for
// "no route" and "no place to end this trip" would never run.
//   1. the real map of Chiang Mai
//   2. the real map broken on purpose: dead ends, and few places where a trip may end
//   3. small made-up maps: equal costs everywhere, roads faster than the route search assumes, loops, double roads, empty lists
// mutants.mjs measures how much this notices: it changes one rule of engine.js at a time and runs this check on it.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildWorld, makeFleet } from "../plugins/traffic/world.js";
import { packWorld } from "../plugins/traffic/pack.js";
import { jsEngine } from "../plugins/traffic/engine.js";
import { wasmEngine } from "../plugins/traffic/wasm.js";

const root = new URL("../", import.meta.url).pathname;
const mulberry = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let city = null;

// The real map and a fleet, as the page makes them (page seed 373). broken: see breakMap.
export function makeWorld(nv, broken = false) {
  city ||= JSON.parse(readFileSync(root + "web/city.json", "utf8"));
  const rnd = mulberry(373), w = buildWorld(city, rnd), { fleet, used, names } = makeFleet(w, nv, rnd);
  const base = {}; let at = 0; for (const k of names) { base[k] = at; at += used[k]; }
  if (broken) breakMap(w);
  return { w, fleet, blob: packWorld(w, fleet, (c) => base[c.kind] + c.slot) };
}

// The real map made hard on purpose, with a generator of its own so that it is the same map every time.
function breakMap(w) {
  const r = mulberry(99);
  for (const node of w.usable) {
    const a = r(), b = r();
    if (a < 0.03) node.out = [];                              // 3 nodes in 100 become dead ends
    if (b < 0.9) { node.area = false; node.down = false; }    // 9 in 10 may no longer end a trip
  }
  w.edges.length = 0;
  for (const node of w.nodeList) for (const e of node.out) { e.id = w.edges.length; w.edges.push(e); }   // number the edges again
}

// A made-up map of nn nodes on a grid, with nv vehicles. kind "ties": every road is 100 m at 10 m/s, so many routes cost
// exactly the same; "fast": roads up to 93 m/s, faster than the route search assumes, so a node it has finished gets a
// better way later; "mix": ordinary roads, a few of them so slow that a route goes round them.
function madeUp(seed, nn, nv, kind) {
  const r = mulberry(seed), ri = (n) => Math.floor(r() * n), side = Math.ceil(Math.sqrt(nn));
  const nodes = Array.from({ length: nn }, (_, i) => ({ id: i, x: (i % side) * 100 - 1500, z: Math.floor(i / side) * 100 - 1500, out: [], big: r() < 0.5, area: r() < 0.7, down: r() < 0.5 }));
  const road = (a, b) => {
    const gap = Math.hypot(a.x - b.x, a.z - b.z) || 50, len = kind === "ties" ? 100 : gap * (1 + r());
    const v = kind === "fast" ? 13 + r() * 80 : kind === "ties" ? 10 : 7 + ri(4) * 2;
    const cost = kind === "fast" ? r() * 3 : kind === "ties" ? 10 : (len / v) * (r() < 0.05 ? 60 : 1);
    a.out.push({ a, b, len, v, cost, road: { one: r() < 0.5 } });
  };
  for (let i = 0; i < nn; i++) {
    if (i && r() < 0.06) continue;                                                // a dead end
    if (!i) road(nodes[0], nodes[1]);
    const x = i % side;
    for (const j of [x + 1 < side ? i + 1 : -1, x ? i - 1 : -1, i + side, i - side]) if (j >= 0 && j < nn && r() < 0.8) road(nodes[i], nodes[j]);
    if (r() < 0.1) road(nodes[i], nodes[i]);                                      // a loop
    if (r() < 0.1 && nodes[i].out.length) road(nodes[i], nodes[i].out[0].b);      // a second road to the same place
    if (r() < 0.1) road(nodes[i], nodes[ri(nn)]);                                 // a road right across the map
  }
  const usable = nodes.filter((n) => n.out.length);
  const w = { nodeList: nodes, edges: nodes.flatMap((n) => n.out), usable, areaNodes: usable.filter((n) => n.area), downBig: usable.filter((n) => n.down && n.big) };
  if (seed % 5 === 0) w.downBig = [];
  if (seed % 7 === 0) w.areaNodes = [];
  const fleet = Array.from({ length: nv }, (_, slot) => ({ down: r() < 0.4, k: 0.8 + r() * 0.4, node: nodes[ri(nn)], slot }));
  for (let i = nv - 1; i > 0; i--) { const j = ri(i + 1); [fleet[i], fleet[j]] = [fleet[j], fleet[i]]; }   // the matrix slots in another order than the vehicles
  return packWorld(w, fleet, (c) => c.slot);
}

// ---------- comparing
const STATE = ["X", "Z", "HX", "HZ", "D", "NODE", "PI", "PLEN", "TRIP", "ON", "MAT"];
const same = (name, a, b, n = a.length) => {   // the two arrays as raw bytes
  const x = new Uint8Array(a.buffer, a.byteOffset, n * a.BYTES_PER_ELEMENT), y = new Uint8Array(b.buffer, b.byteOffset, n * b.BYTES_PER_ELEMENT);
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) { const k = Math.floor(i / a.BYTES_PER_ELEMENT); return `${name}[${k}]: ${a[k]} against ${b[k]}`; }
  return null;
};
class Differ extends Error {}
// Two engines on the same world and seed. Every call goes to both, and what comes back must be equal.
function pairOf(A, B) {
  const onRoad = (n) => { let k = 0; for (let i = 0; i < n; i++) k += A.ON[i]; return k; };
  const P = {
    A, B, calls: 0, numbers: 0,
    // the whole state; paths of every `every`-th vehicle, starting at `from`
    state(every = 1, from = 0) {
      B.sync();
      for (const k of STATE) { const d = same(k, A[k], B[k]); if (d) throw new Differ(d); P.numbers += A[k].length; }
      if (A.rng() !== B.rng()) throw new Differ(`random state ${A.rng()} against ${B.rng()}`);
      for (let i = from; i < A.nv; i += every) {
        if (!A.ON[i] && A.PLEN[i]) throw new Differ(`vehicle ${i} is off the road but still has a path of ${A.PLEN[i]} edges`);
        if (A.PLEN[i]) { const d = same(`path of vehicle ${i}`, A.path(i), B.path(i)); if (d) throw new Differ(d); P.numbers += A.PLEN[i]; }
      }
    },
    step(n, dt, turn, scale, plans) {
      const a = A.step(n, dt, turn, scale, plans), b = B.step(n, dt, turn, scale, plans); B.sync(); P.calls++;
      if (a !== b) throw new Differ(`${a} vehicles on the road against ${b}`);
      const k = onRoad(Math.max(0, Math.min(A.nv, Math.ceil(n) || 0))); if (a !== k) throw new Differ(`step says ${a} vehicles are on the road, ${k} are`);
      return a;
    },
    route(src, dst) {
      const a = A.route(src, dst), b = B.route(src, dst); B.sync(); P.calls++;
      if (a !== b) throw new Differ(`route ${src} to ${dst}: ${a} edges against ${b}`);
      if (!Object.is(A.routeCost(), B.routeCost())) throw new Differ(`route ${src} to ${dst}: cost ${A.routeCost()} against ${B.routeCost()}`);
      const d = same("ROUTE", A.ROUTE, B.ROUTE, a); if (d) throw new Differ(`route ${src} to ${dst}: ${d}`);
      return a;
    },
    // Give every waiting vehicle its planning now, and count those that come out of it with no route.
    noRoute: () => A.nv - P.step(A.nv, 0, 0, 1, A.nv),
  };
  return P;
}

// ---------- 1 and 2: the real map
async function realMap(make, nv, broken) {
  const { w, blob } = makeWorld(nv, broken), P = await make(blob, 20261224), { A } = P;
  let where = "at the start";
  try {
    P.state();
    // routes: pairs all over the map, and the cases with no answer
    const r = mulberry(7), usable = w.usable, pairs = QUICK ? 300 : 2500;
    let found = 0, longest = 0;
    for (let k = 0; k < pairs; k++) {
      let src = usable[Math.floor(r() * usable.length)].id, dst = usable[Math.floor(r() * usable.length)].id;
      if (k % 50 === 1) dst = src; if (k % 50 === 2) dst = 0xffffffff; if (k % 50 === 3) src = Math.floor(r() * w.nodeList.length); if (k % 50 === 4) dst = w.nodeList.length;
      where = `route ${k}`;
      const m = P.route(src, dst);
      if (m) { found++; longest = Math.max(longest, m); }
    }
    where = "after the routes"; P.state();

    // frames: the fleet grows, shrinks and grows again; frame lengths, sizes and planning allowances all vary
    const frames = (QUICK ? 500 : 1800) >> (broken ? 1 : 0), plansOf = [16, 16, 64, 0, 200, 1];
    const dts = [0.05, 0.016, 0.1, 0.15, 0, 0.033, 0.3, 1.2, 4];   // seconds of traffic a frame: the page stays under 0.5, the long ones make many trips end
    let lost = 0;
    for (let f = 0; f < frames; f++) {
      const n = f < 60 ? 60 : f < frames * 0.3 ? Math.min(nv, 3000) : f < frames * 0.4 ? 500 : f < frames * 0.9 ? nv : Math.round(nv / 3);
      const dt = dts[f % dts.length], turn = f % 11 === 0 ? 0.2 : dt / 3, scale = 1 + (f % 7) * 0.5;
      where = `frame ${f}`;
      P.step(n, dt, turn, scale, plansOf[f % plansOf.length]);
      if (f % 20 === 0 || f === frames - 1) P.state(f === frames - 1 ? 1 : 13, f % 13);
      if (broken && f % 50 === 49) { where = `frame ${f}, everyone planned`; lost += P.noRoute(); P.state(13, f % 13); }
    }
    let on = 0, trips = 0; for (let i = 0; i < nv; i++) { on += A.ON[i]; trips += A.TRIP[i]; }
    if (!on || !trips || !found) throw new Differ(`nothing happened: ${on} on the road, ${trips} trips, ${found} routes`);
    if (broken && !lost) throw new Differ("the broken map did not do its work: every planning found a route");
    return `${pairs} routes (${found} found, longest ${longest} edges), ${frames} frames, ${trips} trips, ${on} on the road at the end, ${(P.numbers / 1e6).toFixed(1)} million numbers compared`
      + (P.B.memory ? `, wasm memory ${(P.B.memory() / 1048576).toFixed(1)} MB` : "") + (broken ? `\n      ${lost} plannings ended without a route` : "");
  } catch (e) { if (e instanceof Differ) e.message = `${where}: ${e.message}`; throw e; }
}

// ---------- 3: made-up maps. Everything is compared after every call.
async function madeUpMaps(make, kind, maps) {
  let calls = 0, numbers = 0, found = 0, trips = 0, lost = 0, oneEdge = 0;
  for (let s = 1; s <= maps; s++) {
    const r = mulberry(s * 77), ri = (n) => Math.floor(r() * n), nn = [2, 5, 30, 200, 900][s % 5], nv = 1 + ri(60);
    const P = await make(madeUp(s, nn, nv, kind), s * -7919);
    let where = "at the start";
    try {
      P.state();
      for (let k = 0; k < 150; k++) { where = `route ${k}`; const m = P.route(ri(nn + 1), ri(nn + 1)); found += m > 0; oneEdge += m === 1; if (k % 10 === 0) P.state(); }
      for (let f = 0; f < 200; f++) { where = `frame ${f}`; P.step(ri(nv + 3), [0.1, 0, 1, 5, 60, 0.016][ri(6)], r() * 0.2, r() * 4, ri(8) - 1); P.state(); }
      where = "everyone planned"; lost += P.noRoute(); P.state();
    } catch (e) { if (e instanceof Differ) e.message = `map ${s} (${nn} nodes, ${nv} vehicles), ${where}: ${e.message}`; throw e; }
    calls += P.calls; numbers += P.numbers; for (const t of P.A.TRIP) trips += t;
  }
  if (!found || !trips || !lost || !oneEdge) throw new Differ(`the made-up maps did not do their work: ${found} routes, ${oneEdge} of one edge, ${trips} trips, ${lost} without a route`);
  return `${maps} maps, ${calls} calls, ${found} routes (${oneEdge} of one edge), ${trips} trips, ${(numbers / 1e6).toFixed(1)} million numbers compared\n      ${lost} plannings ended without a route`;
}

// ---------- calls with odd numbers: more vehicles than there are, none, a planning allowance below zero or without end, fractions
async function oddCalls(make) {
  const nv = 300, { blob } = makeWorld(nv), P = await make(blob, 5), on = () => { let k = 0; for (let i = 0; i < nv; i++) k += P.A.ON[i]; return k; };
  // [vehicles, planning allowance, how many must be on the road after it]
  const calls = [[nv, -1, 0], [nv, -2147483648, 0], [2.5, 2.5, 3], [Infinity, 3, 6], [nv, 0.5, 7], [3e9, 1, 8], [NaN, NaN, 8], [-3, 5, 8], [-3e9, 5, 8], [0, 16, 8], [nv + 5, 16, 24], [nv, Infinity, nv], [nv, 16, nv]];
  for (const [n, plans, want] of calls) {
    const say = `step(${n}, …, ${plans})`;
    try { P.step(n, 0.1, 0.03, 2, plans); P.state(); } catch (e) { if (e instanceof Differ) e.message = `${say}: ${e.message}`; throw e; }
    if (on() !== want) throw new Differ(`${say}: ${on()} vehicles on the road, expected ${want}`);
  }
  for (let f = 0; f < 60; f++) { P.step(nv, 0.15, 0.05, 2, 16); if (f % 10 === 9) P.state(); }
  return `${calls.length} calls, each left the expected number of vehicles on the road`;
}

const args = process.argv.slice(2), other = args.find((a) => !a.startsWith("--")), QUICK = args.includes("--quick"), BIG = args.includes("--big");
if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  let second = (blob, seed) => jsEngine(blob, seed);
  if (other && other.endsWith(".wasm")) { const bytes = readFileSync(other); second = (blob, seed) => wasmEngine(bytes, blob, seed); }
  else if (other) { const m = await import(resolve(other)); second = (blob, seed) => m.jsEngine(blob, seed); }
  const make = async (blob, seed) => pairOf(jsEngine(blob.slice(0), seed), await second(blob.slice(0), seed));
  const nv = QUICK ? 1500 : BIG ? 20000 : 6000, maps = QUICK ? 15 : 60;
  const runs = [
    [`Chiang Mai, ${nv} vehicles`, () => realMap(make, nv, false)],
    [`Chiang Mai broken on purpose, ${nv >> 1} vehicles`, () => realMap(make, nv >> 1, true)],
    ["made-up maps, equal costs", () => madeUpMaps(make, "ties", maps)],
    ["made-up maps, roads faster than the route search assumes", () => madeUpMaps(make, "fast", maps)],
    ["made-up maps, ordinary roads", () => madeUpMaps(make, "mix", maps)],
    ["calls with odd numbers", () => oddCalls(make)],
  ];
  console.log(`engine.js against ${other || "itself"}`);
  let ok = true;
  for (const [label, run] of runs) {
    try { console.log(`PASS  ${label}\n      ${await run()}`); }
    catch (e) {
      // The first difference ends it: an engine that is wrong in one place may loop for ever in the next.
      ok = false; console.log(`FAIL  ${label}\n      ${e instanceof Differ ? e.message : "stopped: " + String(e.stack || e).split("\n").slice(0, 2).join(" ")}`);
      break;
    }
  }
  console.log(ok ? "ALL EQUAL" : "NOT EQUAL");
  process.exit(ok ? 0 : 1);
}
