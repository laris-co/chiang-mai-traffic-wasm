// The traffic engine in plain JavaScript: where every vehicle is, which way it goes next, and how it is turned.
// engine.wasm (engine.ts) is this same program in another language. Both read the same packed world (pack.js) and must give
// the same result bit for bit (tests/check.mjs proves it), so this file is both the fallback when WebAssembly is not there
// and the definition of what the engine does.
//
// To stay equal in every language, the engine uses only + - * / sqrt floor and comparisons on 64-bit floats, in the order
// written here. No sin, cos, atan2 or hypot: their last digit differs from one maths library to the next.
import { SEC, readWorld } from "./pack.js";
import { jsSky } from "./sky.js";

export const VMAX = 13;        // the fastest road speed: the straight-line guess of a route must never be slower than a real road
export const CELL = 250, LANE = 2.4, ROAM_R0 = 600, ROAM_R1 = 2200, TRIES = 30, PLAN_TRIES = 4, TURN = 9, NONE = 0xffffffff;

export function jsEngine(world, seed) {
  const W = readWorld(world), P = W[SEC.PARAM];
  const nn = P[0], ne = P[1], nv = P[2], c0 = P[3], r0 = P[4], cols = P[5], rows = P[6];
  const nodeX = W[SEC.NODE_X], nodeZ = W[SEC.NODE_Z], nodeFlag = W[SEC.NODE_FLAG], outStart = W[SEC.OUT_START];
  const eFrom = W[SEC.E_FROM], eTo = W[SEC.E_TO], eLen = W[SEC.E_LEN], eV = W[SEC.E_V], eCost = W[SEC.E_COST], eFlag = W[SEC.E_FLAG];
  const cellStart = W[SEC.CELL_START], cellNode = W[SEC.CELL_NODE], lArea = W[SEC.L_AREA], lDownBig = W[SEC.L_DOWNBIG];
  const vFlag = W[SEC.V_FLAG], vK = W[SEC.V_K], vNode = W[SEC.V_NODE], vMat = W[SEC.V_MAT];

  // ---------- state, one entry per vehicle
  const X = new Float64Array(nv), Z = new Float64Array(nv), HX = new Float64Array(nv), HZ = new Float64Array(nv), D = new Float64Array(nv);
  const NODE = new Uint32Array(nv), PI = new Uint32Array(nv), PLEN = new Uint32Array(nv), TRIP = new Uint32Array(nv), ON = new Uint8Array(nv);
  // The edge a vehicle is on, copied next to the vehicle: a frame then reads straight down these arrays and only goes to the
  // big road tables when a vehicle moves on to its next edge. Without this, 30,000 vehicles spend their time waiting for memory.
  const CUR = new Uint32Array(nv), EF = new Uint8Array(nv), AX = new Float64Array(nv), AZ = new Float64Array(nv), DX = new Float64Array(nv), DZ = new Float64Array(nv), LEN = new Float64Array(nv), VK = new Float64Array(nv);
  const enter = (i, e) => { const a = eFrom[e], b = eTo[e]; CUR[i] = e; EF[i] = eFlag[e]; AX[i] = nodeX[a]; AZ[i] = nodeZ[a]; DX[i] = nodeX[b] - nodeX[a]; DZ[i] = nodeZ[b] - nodeZ[a]; LEN[i] = eLen[e]; VK[i] = eV[e] * vK[i]; };
  const MAT = new Float32Array(nv * 16), ROUTE = new Uint32Array(nn);
  const paths = new Array(nv).fill(null);   // the edges of each vehicle's trip, in driving order
  for (let i = 0; i < nv; i++) { NODE[i] = vNode[i]; HZ[i] = 1; MAT[i * 16 + 15] = 1; }

  // ---------- random numbers: the same 32-bit generator as the page (mulberry32)
  let s = seed | 0;
  const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (list) => (list.length ? list[Math.floor(rnd() * list.length)] : NONE);

  // ---------- routes: the quickest way by time (A*). The arrays are used again for every route
  const gDist = new Float64Array(nn), gPrev = new Int32Array(nn), gSeen = new Uint32Array(nn), gDone = new Uint32Array(nn);
  const hF = new Float64Array(ne + 1), hN = new Uint32Array(ne + 1);
  let gRun = 0, lastCost = -1;
  function route(src, dst) {   // number of edges, 0 when there is no route; the edges are in ROUTE in driving order
    lastCost = -1;
    if (src >= nn || dst >= nn || src === dst) return 0;
    const run = ++gRun, tx = nodeX[dst], tz = nodeZ[dst];
    let n = 0;   // heap size; hF = time so far + straight-line guess, hN = node
    gSeen[src] = run; gDist[src] = 0; gPrev[src] = -1; hF[0] = 0; hN[0] = src; n = 1;
    while (n > 0) {
      const u = hN[0]; n--;
      if (n > 0) {   // take the top off the heap
        const f = hF[n], id = hN[n]; let i = 0;
        for (;;) { let m = 2 * i + 1; if (m >= n) break; if (m + 1 < n && hF[m + 1] < hF[m]) m++; if (hF[m] >= f) break; hF[i] = hF[m]; hN[i] = hN[m]; i = m; }
        hF[i] = f; hN[i] = id;
      }
      if (gDone[u] === run) continue;
      gDone[u] = run;
      if (u === dst) break;
      const du = gDist[u];
      for (let e = outStart[u], end = outStart[u + 1]; e < end; e++) {
        const v = eTo[e], nd = du + eCost[e];
        if (gSeen[v] !== run || nd < gDist[v]) {
          gSeen[v] = run; gDist[v] = nd; gPrev[v] = e;
          const dx = nodeX[v] - tx, dz = nodeZ[v] - tz, f = nd + Math.sqrt(dx * dx + dz * dz) / VMAX;
          let i = n++;   // put it on the heap
          while (i > 0) { const p = (i - 1) >> 1; if (hF[p] <= f) break; hF[i] = hF[p]; hN[i] = hN[p]; i = p; }
          hF[i] = f; hN[i] = v;
        }
      }
    }
    if (gDone[dst] !== run) return 0;
    let m = 0;
    for (let e = gPrev[dst]; e >= 0; e = gPrev[eFrom[e]]) ROUTE[m++] = e;   // back from the goal
    for (let a = 0, b = m - 1; a < b; a++, b--) { const t = ROUTE[a]; ROUTE[a] = ROUTE[b]; ROUTE[b] = t; }
    lastCost = gDist[dst];
    return m;
  }

  // ---------- trip ends
  function probe(x, z, ra, rb) {   // one node about ra to rb metres from (x, z), in a random direction; NONE when that spot has no node
    let u, v, q;
    do { u = 2 * rnd() - 1; v = 2 * rnd() - 1; q = u * u + v * v; } while (q >= 1 || q < 1e-12);   // a direction with no sin or cos
    q = Math.sqrt(q);
    const r = ra + (rb - ra) * Math.sqrt(rnd());
    const c = Math.floor((x + (u / q) * r) / CELL) - c0, w = Math.floor((z + (v / q) * r) / CELL) - r0;
    if (c < 0 || w < 0 || c >= cols || w >= rows) return NONE;
    const k = c * rows + w, a = cellStart[k], m = cellStart[k + 1] - a;
    if (m === 0) return NONE;
    return cellNode[a + Math.floor(rnd() * m)];
  }
  function tripEnd(i) {   // a node 0.6 to 2.2 km away, mostly on the bigger roads
    const down = vFlag[i] & 1, small = rnd() < 0.4, need = down ? 4 : 2, here = NODE[i], x = nodeX[here], z = nodeZ[here];
    for (let t = 0; t < TRIES; t++) { const n = probe(x, z, ROAM_R0, ROAM_R1); if (n !== NONE && (small || nodeFlag[n] & 1) && nodeFlag[n] & need) return n; }
    return pick(down ? lDownBig : lArea);
  }
  function newTrip(i) {
    for (let t = 0; t < PLAN_TRIES; t++) {
      const m = route(NODE[i], tripEnd(i));
      if (m > 1) {
        let p = paths[i];
        if (!p || p.length < m) p = paths[i] = new Uint32Array(Math.max(64, m * 2));
        for (let k = 0; k < m; k++) p[k] = ROUTE[k];
        PLEN[i] = m; PI[i] = 0; D[i] = 0; ON[i] = 1; TRIP[i]++; enter(i, p[0]);
        return;
      }
    }
    const n = pick(vFlag[i] & 1 ? lDownBig : lArea);   // no route after four tries: start again somewhere else
    if (n !== NONE) NODE[i] = n;
    ON[i] = 0; PLEN[i] = 0;   // off the road, and path(i) is empty: the old trip is over
  }

  // ---------- one frame: move the first n vehicles by dt seconds of traffic time. turn = real seconds since the last frame
  // (how far a vehicle may turn), scale = how big it is drawn, maxPlans = how many waiting vehicles may get a first route now.
  // Returns how many of the n are on the road after it.
  function step(n, dt, turn, scale, maxPlans) {
    if (n > nv) n = nv;
    let plans = 0, on = 0;
    const tk = turn * TURN < 1 ? turn * TURN : 1;
    for (let i = 0; i < n; i++) {
      const m = vMat[i] * 16;
      let snap = false;
      if (!ON[i]) {   // no route yet: find one, a few vehicles a frame so a big fleet does not stall the picture
        if (plans < maxPlans) { plans++; newTrip(i); if (ON[i]) { D[i] = rnd() * LEN[i]; snap = true; } }   // it appears somewhere along its first edge
        if (!ON[i]) { MAT[m] = 0; MAT[m + 2] = 0; MAT[m + 5] = 0; MAT[m + 8] = 0; MAT[m + 10] = 0; MAT[m + 12] = 0; MAT[m + 14] = 0; continue; }
      }
      let move = VK[i] * dt;   // metres to go in this frame, at the speed of the edge it starts the frame on
      while (move > 0 && ON[i]) {
        const left = LEN[i] - D[i];
        if (move < left) { D[i] += move; move = 0; }
        else {
          move -= left; D[i] = 0; NODE[i] = eTo[CUR[i]];
          if (++PI[i] >= PLEN[i]) newTrip(i); else enter(i, paths[i][PI[i]]);
        }
      }
      if (!ON[i]) { MAT[m] = 0; MAT[m + 2] = 0; MAT[m + 5] = 0; MAT[m + 8] = 0; MAT[m + 10] = 0; MAT[m + 12] = 0; MAT[m + 14] = 0; continue; }
      on++;
      const len = LEN[i], t = D[i] / len, ax = AX[i], az = AZ[i], dx = DX[i], dz = DZ[i];
      const ux = dx / len, uz = dz / len, lane = EF[i] & 1 ? LANE : 0;
      const x = ax + dx * t + uz * lane, z = az + dz * t - ux * lane;   // keep left
      let hx = HX[i], hz = HZ[i];
      if (snap) { hx = ux; hz = uz; }   // just appeared: already facing its way
      else {
        let tx = ux, tz = uz;
        if (hx * ux + hz * uz < -0.95) { tx = -hz; tz = hx; }   // nearly a U-turn: swing round by the side first, a straight blend would never turn
        hx += (tx - hx) * tk; hz += (tz - hz) * tk;
        const q = hx * hx + hz * hz;
        if (q < 1e-12) { hx = ux; hz = uz; } else { const r = Math.sqrt(q); hx /= r; hz /= r; }
      }
      X[i] = x; Z[i] = z; HX[i] = hx; HZ[i] = hz;
      MAT[m] = scale * hz; MAT[m + 2] = -(scale * hx); MAT[m + 5] = scale; MAT[m + 8] = scale * hx; MAT[m + 10] = scale * hz; MAT[m + 12] = x; MAT[m + 14] = z;
    }
    return on;
  }

  return {
    kind: "js", sky: jsSky(), nv, X, Z, HX, HZ, D, NODE, PI, PLEN, TRIP, ON, MAT, ROUTE, step, route,
    routeCost: () => lastCost, rng: () => s >>> 0, path: (i) => (paths[i] ? paths[i].subarray(0, PLEN[i]) : ROUTE.subarray(0, 0)), sync() {},
  };
}
