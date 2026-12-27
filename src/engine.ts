// engine.wasm: the traffic engine, in AssemblyScript. build.sh compiles this file into docs/engine.wasm.
// The same program as engine.js beside it, which is the definition: every floating-point expression below keeps the
// order and grouping written there, the random numbers are drawn in the same order and count, and the heap of the route
// search makes the same moves, so every exported number comes out equal bit for bit (tests/check.mjs proves it).
//
// Only raw memory is used (load / store / memory.grow): no managed objects, no garbage collector, no imports.
// Internal layout, which is free:
//   R  one 32-byte record per node:    x, z, time so far, edge it was reached by, stamp of the search that touched it
//   E  one 16-byte record per edge:    cost, address of the node it leads to, address of that node's first edge
//   H  the heap of the route search:   16-byte entries (f, node address, first edge address), ne + 1 of them as in engine.js
//   V  one 96-byte record per vehicle: the edge it is on (start, direction, length, speed, unit direction, lane offset),
//      its trip and its matrix
//   paths: one block per trip, in size classes, handed back and used again (see "trips" below)

export { sky_ptr, sky_put, sky_drop, sky_step } from "./sky";   // the aircraft

const MAGIC: u32 = 0x31544d43;   // "CMT1"
const NSEC: u32 = 19;
const NONE: u32 = 0xffffffff;
const VMAX: f64 = 13;
const CELL: f64 = 250;
const LANE: f64 = 2.4;
const ROAM_R0: f64 = 600;
const ROAM_R1: f64 = 2200;
const TRIES: i32 = 30;
const PLAN_TRIES: i32 = 4;
const TURN: f64 = 9;
const INF: u64 = 0x7ff0000000000000;   // the bits of +Infinity
const NCLASS: u32 = 112;                // size classes of trip blocks: enough for 2^26 edges

// the sections of the packed world (pack.js)
const S_PARAM: i32 = 0, S_NODE_X: i32 = 1, S_NODE_Z: i32 = 2, S_NODE_FLAG: i32 = 3, S_OUT_START: i32 = 4, S_E_FROM: i32 = 5;
const S_E_TO: i32 = 6, S_E_LEN: i32 = 7, S_E_V: i32 = 8, S_E_COST: i32 = 9, S_E_FLAG: i32 = 10, S_CELL_START: i32 = 11;
const S_CELL_NODE: i32 = 12, S_L_AREA: i32 = 13, S_L_DOWNBIG: i32 = 14, S_V_FLAG: i32 = 15, S_V_K: i32 = 16, S_V_NODE: i32 = 17;
const S_V_MAT: i32 = 18;

// the vehicle record V
const VSIZE: usize = 96;
const V_AX: usize = 0, V_AZ: usize = 8, V_DX: usize = 16, V_DZ: usize = 24, V_LEN: usize = 32, V_VK: usize = 40;
const V_UX: usize = 48, V_UZ: usize = 56, V_LX: usize = 64, V_LZ: usize = 72;   // direction of the edge, and how far left of the line
const V_PATH: usize = 80, V_MAT: usize = 84;   // address of the trip's block, address of the matrix
const V_CLS: usize = 88;                       // size class of the block
// the node record R (32 bytes)
const R_X: usize = 0, R_Z: usize = 8, R_DIST: usize = 16, R_PREV: usize = 24, R_STAMP: usize = 28;
// the edge record E (16 bytes): cost at 0
const E_TO: usize = 8, E_OUT: usize = 12;      // node record it leads to (bit 0: last edge of its node), that node's first edge record (0: none)

let top: usize = 0;          // the first byte nobody has asked for yet
let W: usize = 0;            // the packed world
let nn: u32 = 0, nv: u32 = 0;
let c0: f64 = 0, r0: f64 = 0, cols: f64 = 0, rows: f64 = 0;
let seed: i32 = 0;           // the random generator's state
let run: u32 = 0;            // stamp of the route search: run = seen, run + 1 = done
let lastCost: f64 = -1;
let gX: usize = 0, gZ: usize = 0, gHX: usize = 0, gHZ: usize = 0, gD: usize = 0;
let gNODE: usize = 0, gPI: usize = 0, gPLEN: usize = 0, gTRIP: usize = 0, gON: usize = 0;
let gMAT: usize = 0, gROUTE: usize = 0;
let gV: usize = 0, gR: usize = 0, gE: usize = 0, gH: usize = 0, gFree: usize = 0;
let poolTop: usize = 0, poolEnd: usize = 0, used: usize = 0;   // room for new trip blocks; bytes of the blocks in use

// @ts-ignore: decorator
@inline function sp(k: i32): usize { return W + <usize>load<u32>(W + 8 + <usize>k * 12); }   // where section k starts
// @ts-ignore: decorator
@inline function sn(k: i32): u32 { return load<u32>(W + 12 + <usize>k * 12); }               // how many elements it has

// ---------- memory: room is only ever added at the end, nothing is given back to the browser
function room(bytes: usize): usize {   // bytes of zeroed memory on a multiple of 16; 0 when the memory cannot grow
  if (!top) top = (__heap_base + 15) & ~15;
  const at = top, end: u64 = <u64>at + ((<u64>bytes + 15) & ~15), have: u64 = <u64>memory.size() << 16;
  if (end > have) {
    const pages = (end - have + 0xffff) >> 16;
    if (pages > 65536 || memory.grow(<i32>pages) < 0) return 0;
  }
  top = <usize>end;
  return at;
}
export function alloc(bytes: i32): i32 { return <i32>room(<usize>bytes); }

// ---------- random numbers: mulberry32, as the page
function rnd(): f64 {
  const s = seed + 0x6d2b79f5;
  seed = s;
  let t = (s ^ (s >>> 15)) * (1 | s);
  t = (t + (t ^ (t >>> 7)) * (61 | t)) ^ t;
  return <f64><u32>(t ^ (t >>> 14)) / 4294967296;
}
function pick(k: i32): u32 {   // one node of list k, NONE when the list is empty (and then no number is drawn)
  const n = sn(k);
  if (!n) return NONE;
  return load<u32>(sp(k) + (<usize><u32>(rnd() * <f64>n) << 2));
}

// ---------- routes: the quickest way by time (A*). Same heap moves as engine.js, so the same route among equals.
export function route(src: u32, dst: u32): i32 {
  lastCost = -1;
  if (src >= nn || dst >= nn || src == dst) return 0;
  const R = gR, H = gH, E = gE;
  let r = run + 2;
  if (!r) {   // the stamp has gone all the way round: forget every old search
    for (let p = R, e = R + (<usize>nn << 5); p < e; p += 32) store<u32>(p, 0, R_STAMP);
    r = 2;
  }
  run = r;
  const done = r + 1, rd = R + (<usize>dst << 5), rs = R + (<usize>src << 5);
  const tx = load<f64>(rd, R_X), tz = load<f64>(rd, R_Z);
  store<u32>(rs, r, R_STAMP); store<f64>(rs, 0, R_DIST); store<u32>(rs, 0, R_PREV);
  const os = sp(S_OUT_START) + (<usize>src << 2), o0 = load<u32>(os);
  store<u64>(H, 0); store<u32>(H, <u32>rs, 8); store<u32>(H, load<u32>(os, 4) > o0 ? <u32>(E + (<usize>o0 << 4)) : 0, 12);
  let n: usize = 16;   // heap size in bytes
  let found = false;
  let sink: u32 = 0;
  // The keys (f) are compared as whole numbers: for numbers that are not negative and not NaN (init refuses a world that
  // could make one) the bits of a float order the same way as the float, and a whole-number compare is quicker.
  while (n > 0) {
    const ru = <usize>load<u32>(H, 8);
    let pe = <usize>load<u32>(H, 12);
    n -= 16;
    if (n > 0) {
      // Take the top off the heap: the last entry sinks from the top. engine.js stops at the first level where both
      // children are not smaller. Here the loop always runs the full depth and stops moving instead (a level where
      // nothing moves writes the entry again where it is), so there is no branch to guess wrong: same result.
      const last = H + n, kf = load<u64>(last), w = load<u64>(last, 8);
      store<u64>(last, INF);   // so that a right child that is not there never wins
      let i: usize = 0;
      let lv = 30 - <i32>clz<u32>(<u32>n >> 4);   // levels whose entries all have two children
      for (; lv > 0; lv--) {
        const pm = H + (i << 1) + 16, k1 = load<u64>(pm), k2 = load<u64>(pm, 16), right = k2 < k1;
        const km = select<u64>(k2, k1, right), m = pm + (<usize>right << 4), down = km < kf, pi = H + i;
        store<u64>(pi, select<u64>(km, kf, down)); store<u64>(pi, select<u64>(load<u64>(m, 8), w, down), 8);
        i = select<usize>(m - H, i, down);
      }
      if (!lv) {   // the last level: an entry here may have one child or none
        const m0 = (i << 1) + 16, ok = m0 < n, pm = H + select<usize>(m0, n, ok), k1 = load<u64>(pm), k2 = load<u64>(pm, 16), right = k2 < k1;
        const km = select<u64>(k2, k1, right), m = pm + (<usize>right << 4), down = ok & (km < kf), pi = H + i;
        store<u64>(pi, select<u64>(km, kf, down)); store<u64>(pi, select<u64>(load<u64>(m, 8), w, down), 8);
        i = select<usize>(m - H, i, down);
      }
      const pi = H + i; store<u64>(pi, kf); store<u64>(pi, w, 8);
    }
    if (load<u32>(ru, R_STAMP) == done) continue;
    store<u32>(ru, done, R_STAMP);
    if (ru == rd) { found = true; break; }
    if (!pe) continue;
    const du = load<f64>(ru, R_DIST);
    for (;;) {
      const to = load<u32>(pe, E_TO), rv = <usize>(to & ~1), nd = du + load<f64>(pe), st = load<u32>(rv, R_STAMP), fresh = st - r >= 2;
      if (fresh || nd < load<f64>(rv, R_DIST)) {
        store<u32>(rv, fresh ? r : st, R_STAMP); store<f64>(rv, nd, R_DIST); store<u32>(rv, <u32>pe, R_PREV);
        const dx = load<f64>(rv, R_X) - tx, dz = load<f64>(rv, R_Z) - tz, kf = reinterpret<u64>(nd + sqrt<f64>(dx * dx + dz * dz) / VMAX);
        const o = load<u32>(pe, E_OUT), wf = <u64>rv | (<u64>o << 32);
        let i = n; n += 16;   // put it on the heap
        if (i >= 112) {
          const p1 = H + (((i - 16) >> 5) << 4), p2 = H + (((p1 - H - 16) >> 5) << 4), p3 = H + (((p2 - H - 16) >> 5) << 4);
          const k1 = load<u64>(p1), k2 = load<u64>(p2), k3 = load<u64>(p3), w1 = load<u64>(p1, 8), w2 = load<u64>(p2, 8);
          const c1 = k1 > kf, c2 = k2 > kf, c3 = k3 > kf, pi = H + i;
          store<u64>(pi, select<u64>(k1, kf, c1)); store<u64>(pi, select<u64>(w1, wf, c1), 8);
          store<u64>(p1, select<u64>(k2, select<u64>(kf, k1, c1), c2)); store<u64>(p1, select<u64>(w2, select<u64>(wf, w1, c1), c2), 8);
          store<u64>(p2, select<u64>(k3, select<u64>(kf, k2, c2), c3)); store<u64>(p2, select<u64>(load<u64>(p3, 8), select<u64>(wf, w2, c2), c3), 8);
          if (c3) {
            i = p3 - H;
            while (i > 0) {
              const pp = H + (((i - 16) >> 5) << 4), kp = load<u64>(pp);
              if (kp <= kf) break;
              const q = H + i; store<u64>(q, kp); store<u64>(q, load<u64>(pp, 8), 8);
              i = pp - H;
            }
            const q = H + i; store<u64>(q, kf); store<u64>(q, wf, 8);
          }
        } else {
          while (i > 0) {
            const pp = H + (((i - 16) >> 5) << 4), kp = load<u64>(pp);
            if (kp <= kf) break;
            const q = H + i; store<u64>(q, kp); store<u64>(q, load<u64>(pp, 8), 8);
            i = pp - H;
          }
          const q = H + i; store<u64>(q, kf); store<u64>(q, wf, 8);
        }
        const q = <usize>select<u32>(o, <u32>E, o != 0);
        sink ^= load<u32>(<usize>(load<u32>(q, E_TO) & ~1), R_STAMP) ^ load<u32>(<usize>(load<u32>(q, E_TO + 16) & ~1), R_STAMP);
      }
      if (to & 1) break;
      pe += 16;
    }
  }
  store<u32>(H, sink, 12);
  if (!found) return 0;
  const ROUTE = gROUTE, eFrom = sp(S_E_FROM);
  let m: u32 = 0;
  for (let p = <usize>load<u32>(rd, R_PREV); p && m < nn; m++) {   // back from the goal
    const e = (p - E) >> 4;
    store<u32>(ROUTE + (<usize>m << 2), <u32>e);
    p = <usize>load<u32>(R + (<usize>load<u32>(eFrom + (e << 2)) << 5), R_PREV);
  }
  if (m) for (let a = ROUTE, b = ROUTE + (<usize>(m - 1) << 2); a < b; a += 4, b -= 4) { const t = load<u32>(a); store<u32>(a, load<u32>(b)); store<u32>(b, t); }
  lastCost = load<f64>(rd, R_DIST);
  return m;
}
export function route_cost(): f64 { return lastCost; }

// ---------- trip ends
function probe(x: f64, z: f64, ra: f64, rb: f64): u32 {   // one node about ra to rb metres from (x, z); NONE when that spot has no node
  let u: f64, v: f64, q: f64;
  do { u = 2 * rnd() - 1; v = 2 * rnd() - 1; q = u * u + v * v; } while (q >= 1 || q < 1e-12);
  q = sqrt<f64>(q);
  const r = ra + (rb - ra) * sqrt<f64>(rnd());
  const c = floor<f64>((x + (u / q) * r) / CELL) - c0, w = floor<f64>((z + (v / q) * r) / CELL) - r0;
  if (!(c >= 0 && w >= 0 && c < cols && w < rows)) return NONE;
  const cs = sp(S_CELL_START) + (<usize>(<i32>c * <i32>rows + <i32>w) << 2), a = load<u32>(cs), m = load<u32>(cs, 4) - a;
  if (!m) return NONE;
  return load<u32>(sp(S_CELL_NODE) + (<usize>(a + <u32>(rnd() * <f64>m)) << 2));
}
function tripEnd(i: u32, down: u32): u32 {   // a node 0.6 to 2.2 km away, mostly on the bigger roads
  const nodeFlag = sp(S_NODE_FLAG), small = rnd() < 0.4, need: u32 = down ? 4 : 2, rh = gR + (<usize>load<u32>(gNODE + (<usize>i << 2)) << 5);
  const x = load<f64>(rh, R_X), z = load<f64>(rh, R_Z);
  for (let t = 0; t < TRIES; t++) {
    const n = probe(x, z, ROAM_R0, ROAM_R1);
    if (n != NONE) { const nf = <u32>load<u8>(nodeFlag + n); if ((small || nf & 1) && nf & need) return n; }
  }
  return pick(down ? S_L_DOWNBIG : S_L_AREA);
}

// ---------- trips. A trip's edges live in one block of its own, PLEN edges in a row (path_ptr gives its address).
// Blocks come in size classes: 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, ... edges, four classes for every doubling, so a
// block is at most a quarter longer than its trip. When a vehicle starts a trip of another class its old block goes on
// that class's list and the next trip of that size takes it: after a while every trip finds a used block and the memory
// stops growing. Blocks never move, so an address stays good for as long as the vehicle is on that trip.
// Room for new blocks is cut from one stretch of memory (poolTop .. poolEnd). While vehicles are still getting their
// first trip, a quarter of what the trips hold is kept free there: a fleet that has just arrived is on shorter trips
// than it will be later (long trips last longer, so a moment later more of them are under way), and this room takes
// that shift without asking the browser for memory again.
// @ts-ignore: decorator
@inline function blockBytes(c: u32): usize { return <usize>(4 + (c & 3)) << ((c >> 2) + 4); }
function morePool(want: usize): bool {   // add at least want bytes to the stretch; false when the memory cannot grow
  let more = used >> 3; if (more < 65536) more = 65536; if (more < want) more = want;
  more = (more + 15) & ~15;   // room() hands out multiples of 16, and the stretch must end where the next one starts
  let at = room(more);
  if (!at) { more = (want + 15) & ~15; at = room(more); if (!at) return false; }
  if (at != poolEnd) poolTop = at;   // somebody else took memory in between: the old rest is left behind
  poolEnd = at + more;
  return true;
}
// @ts-ignore: decorator
@inline function take(c: u32): usize {   // a used block of class c, 0 when there is none
  const h = gFree + (<usize>c << 2), p = <usize>load<u32>(h);
  if (p) store<u32>(h, load<u32>(p));
  return p;
}
function block(v: usize, m: u32): usize {   // a block for m edges for the vehicle at v; 0 when the memory cannot grow
  let c: u32 = 0;
  if (m > 16) { const x = m - 1, b = 31 - clz<u32>(x); c = ((b - 4) << 2) + (x >> (b - 2)) - 3; }
  const old = <usize>load<u32>(v, V_PATH), oc = <u32>load<u8>(v, V_CLS);
  if (old && oc == c) return old;
  let p = take(c);
  if (!p) {
    const bytes = blockBytes(c);
    if (poolEnd - poolTop < bytes) {   // no used block of this size and no room for a new one: a bigger used block will do
      let k = c + 1;
      while (k < NCLASS && !load<u32>(gFree + (<usize>k << 2))) k++;
      if (k < NCLASS) { c = k; p = take(k); }
      else if (!morePool(bytes)) return 0;
    }
    if (!p) { p = poolTop; poolTop = p + bytes; }
  }
  used += blockBytes(c);
  if (old) { const oh = gFree + (<usize>oc << 2); store<u32>(old, load<u32>(oh)); store<u32>(oh, <u32>old); used -= blockBytes(oc); }
  else if (poolEnd - poolTop < used >> 2) morePool(0);   // a first trip: keep room for the fleet's trips to get longer
  store<u32>(v, <u32>p, V_PATH); store<u8>(v, <u8>c, V_CLS);
  return p;
}
function enter(v: usize, i: u32, e: u32): void {   // copy edge e next to the vehicle
  const ee = <usize>e, R = gR;
  const a = R + (<usize>load<u32>(sp(S_E_FROM) + (ee << 2)) << 5), b = R + (<usize>load<u32>(sp(S_E_TO) + (ee << 2)) << 5);
  const ax = load<f64>(a, R_X), az = load<f64>(a, R_Z), dx = load<f64>(b, R_X) - ax, dz = load<f64>(b, R_Z) - az;
  const len = load<f64>(sp(S_E_LEN) + (ee << 3)), ux = dx / len, uz = dz / len, ef = <u32>load<u8>(sp(S_E_FLAG) + ee), lane: f64 = ef & 1 ? LANE : 0;
  store<f64>(v, ax, V_AX); store<f64>(v, az, V_AZ); store<f64>(v, dx, V_DX); store<f64>(v, dz, V_DZ); store<f64>(v, len, V_LEN);
  store<f64>(v, load<f64>(sp(S_E_V) + (ee << 3)) * load<f64>(sp(S_V_K) + (<usize>i << 3)), V_VK);
  store<f64>(v, ux, V_UX); store<f64>(v, uz, V_UZ); store<f64>(v, uz * lane, V_LX); store<f64>(v, ux * lane, V_LZ);
}
function newTrip(i: u32): void {
  const ii = <usize>i, v = gV + ii * VSIZE, down = <u32>load<u8>(sp(S_V_FLAG) + ii) & 1;
  for (let t = 0; t < PLAN_TRIES; t++) {
    const src = load<u32>(gNODE + (ii << 2)), m = <u32>route(src, tripEnd(i, down));
    if (m > 1) {
      const p = block(v, m);
      if (!p) continue;   // no memory left for this trip: as if there were no route
      memory.copy(p, gROUTE, <usize>m << 2);
      store<u32>(gPLEN + (ii << 2), m); store<u32>(gPI + (ii << 2), 0); store<f64>(gD + (ii << 3), 0);
      store<u8>(gON + ii, 1);
      store<u32>(gTRIP + (ii << 2), load<u32>(gTRIP + (ii << 2)) + 1);
      enter(v, i, load<u32>(p));
      return;
    }
  }
  const n = pick(down ? S_L_DOWNBIG : S_L_AREA);   // no route after four tries: start again somewhere else
  if (n != NONE) store<u32>(gNODE + (ii << 2), n);
  store<u8>(gON + ii, 0); store<u32>(gPLEN + (ii << 2), 0);   // off the road, and its path is empty: the old trip is over
}

// ---------- one frame
// @ts-ignore: decorator
@inline function still(m: usize): void {   // a vehicle that is not on the road is drawn with size 0
  store<f32>(m, 0, 0); store<f32>(m, 0, 8); store<f32>(m, 0, 20); store<f32>(m, 0, 32); store<f32>(m, 0, 40); store<f32>(m, 0, 48); store<f32>(m, 0, 56);
}
// The rare part of a vehicle's frame: it reaches the end of its edge, and maybe of its trip.
// This is the while loop of engine.js as it stands; the frame loop below only takes the common case out of it.
function drive(i: u32, v: usize, move: f64): bool {   // false: the vehicle is off the road now
  const ii = <usize>i, pd = gD + (ii << 3), i4 = ii << 2;
  do {
    const d = load<f64>(pd), left = load<f64>(v, V_LEN) - d;
    if (move < left) { store<f64>(pd, d + move); return true; }
    const path = <usize>load<u32>(v, V_PATH);
    let pi = load<u32>(gPI + i4);
    move -= left; store<f64>(pd, 0);
    store<u32>(gNODE + i4, load<u32>(sp(S_E_TO) + (<usize>load<u32>(path + (<usize>pi << 2)) << 2)));
    pi++; store<u32>(gPI + i4, pi);
    if (pi >= load<u32>(gPLEN + i4)) { newTrip(i); if (!load<u8>(gON + ii)) return false; }
    else enter(v, i, load<u32>(path + (<usize>pi << 2)));
  } while (move > 0);
  return true;
}
export function step(n: i32, dt: f64, turn: f64, scale: f64, maxPlans: i32): i32 {
  if (n > <i32>nv) n = <i32>nv;
  let plans = 0, on = 0;
  const tk = turn * TURN < 1 ? turn * TURN : 1, sc = <f32>scale;
  const ON = gON, D = gD, HX = gHX, HZ = gHZ, X = gX, Z = gZ;
  let v = gV;
  for (let i = 0; i < n; i++, v += VSIZE) {
    const ii = <usize>i, m = <usize>load<u32>(v, V_MAT), pd = D + (ii << 3);
    let snap = false;
    if (!load<u8>(ON + ii)) {   // no route yet: find one, a few vehicles a frame
      if (plans < maxPlans) {
        plans++; newTrip(i);
        if (load<u8>(ON + ii)) { store<f64>(pd, rnd() * load<f64>(v, V_LEN)); snap = true; }   // it appears somewhere along its first edge
      }
      if (!snap) { still(m); continue; }
    }
    let len = load<f64>(v, V_LEN), d = load<f64>(pd);
    const move = load<f64>(v, V_VK) * dt;   // metres to go in this frame, at the speed of the edge it starts the frame on
    if (move > 0) {
      if (move < len - d) { d += move; store<f64>(pd, d); }   // the common case: stays on its edge
      else {
        if (!drive(i, v, move)) { still(m); continue; }
        len = load<f64>(v, V_LEN); d = load<f64>(pd);
      }
    }
    on++;
    const t = d / len, ux = load<f64>(v, V_UX), uz = load<f64>(v, V_UZ);
    const x = load<f64>(v, V_AX) + load<f64>(v, V_DX) * t + load<f64>(v, V_LX), z = load<f64>(v, V_AZ) + load<f64>(v, V_DZ) * t - load<f64>(v, V_LZ);   // keep left
    let hx = load<f64>(HX + (ii << 3)), hz = load<f64>(HZ + (ii << 3));
    if (snap) { hx = ux; hz = uz; }   // just appeared: already facing its way
    else {
      let tx = ux, tz = uz;
      if (hx * ux + hz * uz < -0.95) { tx = -hz; tz = hx; }   // nearly a U-turn: swing round by the side first
      hx += (tx - hx) * tk; hz += (tz - hz) * tk;
      const q = hx * hx + hz * hz;
      if (q < 1e-12) { hx = ux; hz = uz; } else { const r = sqrt<f64>(q); hx /= r; hz /= r; }
    }
    store<f64>(X + (ii << 3), x); store<f64>(Z + (ii << 3), z); store<f64>(HX + (ii << 3), hx); store<f64>(HZ + (ii << 3), hz);
    const shz = <f32>(scale * hz), shx = scale * hx;
    store<f32>(m, shz, 0); store<f32>(m, <f32>-shx, 8); store<f32>(m, sc, 20); store<f32>(m, <f32>shx, 32); store<f32>(m, shz, 40);
    store<f32>(m, <f32>x, 48); store<f32>(m, <f32>z, 56);
  }
  return on;
}

// ---------- the rest of the face
export function path_ptr(i: u32): i32 {
  if (i < nv) { const p = load<u32>(gV + <usize>i * VSIZE, V_PATH); if (p) return p; }
  return <i32>gROUTE;   // no trip yet: PLEN is 0, any address will do
}
export function ptr(which: i32): i32 {
  switch (which) {
    case 0: return <i32>gX;
    case 1: return <i32>gZ;
    case 2: return <i32>gHX;
    case 3: return <i32>gHZ;
    case 4: return <i32>gD;
    case 5: return <i32>gNODE;
    case 6: return <i32>gPI;
    case 7: return <i32>gPLEN;
    case 8: return <i32>gTRIP;
    case 9: return <i32>gON;
    case 10: return <i32>gMAT;
    case 11: return <i32>gROUTE;
  }
  return 0;
}
export function rng(): i32 { return seed; }

// @ts-ignore: decorator
@inline function count(x: f64): bool { return x >= 0 && x < 67108864; }   // a whole number an array here can have
export function init(address: i32, bytes: i32, s: i32): i32 {
  const w = <usize>address;
  if (<u32>bytes < 8 + NSEC * 12 || load<u32>(w) != MAGIC || load<u32>(w, 4) < NSEC) return 1;
  for (let k: usize = 0; k < NSEC; k++) {   // every section inside the block, on a multiple of 8
    const t = w + 8 + k * 12, at = load<u32>(t);
    if (at & 7 || <u64>at + <u64>load<u32>(t, 4) * <u64>load<u32>(t, 8) > <u64><u32>bytes) return 1;
  }
  W = w;
  if (sn(S_PARAM) < 7) return 1;
  const P = sp(S_PARAM), fn = load<f64>(P, 0), fe = load<f64>(P, 8), fv = load<f64>(P, 16);
  c0 = load<f64>(P, 24); r0 = load<f64>(P, 32); cols = load<f64>(P, 40); rows = load<f64>(P, 48);
  if (!(count(fn) && count(fe) && count(fv) && count(cols) && count(rows))) return 1;
  const n = <u32>fn, ne = <u32>fe, vn = <u32>fv, N = <usize>n, NE = <usize>ne, NV = <usize>vn;
  // one request for everything whose size is known now
  const a8 = (NV + 15) & ~15;
  const total: u64 = <u64>NV * (5 * 8 + 4 * 4 + VSIZE + 64) + <u64>a8 + <u64>N * (4 + 32) + (<u64>NE + 2) * 32 + 112 * 4 + 16 * 16;
  if (total > 0xffff0000) return 2;
  let at = room(<usize>total);
  if (!at) return 2;
  gX = at; at += NV << 3; gZ = at; at += NV << 3; gHX = at; at += NV << 3; gHZ = at; at += NV << 3; gD = at; at += NV << 3;
  gV = at; at += NV * VSIZE;
  gMAT = at; at += NV << 6;
  gR = at; at += N << 5;
  gE = at; at += (NE + 1) << 4;
  gH = at; at += (NE + 2) << 4;
  gNODE = at; at += NV << 2; gPI = at; at += NV << 2; gPLEN = at; at += NV << 2; gTRIP = at; at += NV << 2; at = (at + 15) & ~15;
  gROUTE = at; at += N << 2; at = (at + 15) & ~15;
  gFree = at; at += <usize>NCLASS << 2;
  gON = at;
  nn = n; nv = vn; seed = s; run = 0; lastCost = -1; poolTop = 0; poolEnd = 0; used = 0;
  const nodeX = sp(S_NODE_X), nodeZ = sp(S_NODE_Z), outStart = sp(S_OUT_START), eTo = sp(S_E_TO), eCost = sp(S_E_COST), R = gR, E = gE;
  for (let k: usize = 0; k < N; k++) {
    const r = R + (k << 5), x = load<f64>(nodeX + (k << 3)), z = load<f64>(nodeZ + (k << 3));
    if (x != x || z != z) return 1;
    store<f64>(r, x, R_X); store<f64>(r, z, R_Z);
    const o = <usize>load<u32>(outStart + (k << 2)), o1 = <usize>load<u32>(outStart + (k << 2), 4);
    if (o1 > NE) return 1;
    for (let e = o; e < o1; e++) {
      const to = <usize>load<u32>(eTo + (e << 2)), p = E + (e << 4);
      if (to >= N) return 1;
      const t0 = <usize>load<u32>(outStart + (to << 2));
      const cost = load<f64>(eCost + (e << 3));
      if (!(cost >= 0)) return 1;
      store<f64>(p, cost);
      store<u32>(p, <u32>(R + (to << 5)) | <u32>(e + 1 == o1), E_TO);
      store<u32>(p, <usize>load<u32>(outStart + (to << 2), 4) > t0 ? <u32>(E + (t0 << 4)) : 0, E_OUT);
    }
  }
  const vNode = sp(S_V_NODE), vMat = sp(S_V_MAT);
  for (let k: usize = 0; k < NV; k++) {
    const slot = load<u32>(vMat + (k << 2));
    if (slot >= vn) return 1;
    store<u32>(gNODE + (k << 2), load<u32>(vNode + (k << 2)));
    store<f64>(gHZ + (k << 3), 1);
    store<f32>(gMAT + (k << 6), 1, 60);
    store<u32>(gV + k * VSIZE, <u32>(gMAT + (<usize>slot << 6)), V_MAT);
  }
  return 0;
}
