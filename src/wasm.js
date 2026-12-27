// Loads engine.wasm and gives it the same face as jsEngine() in engine.js.
//
// What engine.wasm exports (nothing is imported):
//   memory                                   its linear memory
//   alloc(bytes) -> address                  room for the packed world, on a multiple of 8; never given back
//   init(address, bytes, seed) -> 0          read the packed world, set up every vehicle; anything but 0 is an error
//   step(n, dt, turn, scale, maxPlans) -> k  one frame for the first n vehicles; k of them are on the road after it
//   route(src, dst) -> edges                 plan only; the edges are in ROUTE in driving order, 0 = no route
//   route_cost() -> seconds                  of the last route() call, -1 when it found none
//   path_ptr(i) -> address                   the edges of vehicle i's trip, PLEN[i] of them, in driving order
//   ptr(which) -> address                    the state arrays, numbered as in PTR below
//   sky_put(i, fresh), sky_drop(i), sky_step(n, dt, cx, cy, cz, least, per), sky_ptr(which)   the aircraft, see sky.js
//   rng() -> the random generator's state    (for the equality check)
import { SEC, readWorld } from "./pack.js";
import { MOST, IN_SIZE, ST_SIZE } from "./sky.js";

export const PTR = { X: 0, Z: 1, HX: 2, HZ: 3, D: 4, NODE: 5, PI: 6, PLEN: 7, TRIP: 8, ON: 9, MAT: 10, ROUTE: 11 };
const F64 = ["X", "Z", "HX", "HZ", "D"], U32 = ["NODE", "PI", "PLEN", "TRIP"];

const int = (v) => Math.max(-1, Math.min(Math.ceil(v), 2147483647));   // "i < v" for whole i is "i < ceil(v)"; NaN stays NaN and becomes 0

export async function wasmEngine(bytes, world, seed) {
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const x = instance.exports, mem = x.memory, P = readWorld(world)[SEC.PARAM], nn = P[0], nv = P[2];
  const at = x.alloc(world.byteLength);
  if (!at) throw new Error("engine.wasm has no room for the world");
  new Uint8Array(mem.buffer, at, world.byteLength).set(new Uint8Array(world));
  const rc = x.init(at, world.byteLength, seed | 0);
  if (rc !== 0) throw new Error("engine.wasm init gave " + rc);
  const eng = {
    kind: "wasm", nv, bytes: bytes.byteLength, route: x.route, routeCost: x.route_cost, rng: () => x.rng() >>> 0,
    // n and maxPlans are 32-bit integers inside. Infinity, a fraction or a huge number would mean something else there
    // than in engine.js, so they are brought to the whole number that gives the same loop.
    step: (n, dt, turn, scale, maxPlans) => x.step(int(n), dt, turn, scale, int(maxPlans)),
    // sync() first: after a step or a route the old PLEN may look into memory that has moved, and would give a wrong length.
    sky: { put: x.sky_put, drop: x.sky_drop, step: x.sky_step },
    path: (i) => { eng.sync(); return new Uint32Array(mem.buffer, x.path_ptr(i), eng.PLEN[i]); },
    memory: () => mem.buffer.byteLength,
    // The arrays look straight into the engine's memory. When that memory grows the old views go dead, so ask again after a step.
    sync() {
      const b = mem.buffer; if (eng.X && eng.X.buffer === b) return;
      for (const k of F64) eng[k] = new Float64Array(b, x.ptr(PTR[k]), nv);
      for (const k of U32) eng[k] = new Uint32Array(b, x.ptr(PTR[k]), nv);
      eng.ON = new Uint8Array(b, x.ptr(PTR.ON), nv);
      Object.assign(eng.sky, { IN: new Float64Array(b, x.sky_ptr(0), MOST * IN_SIZE), ST: new Float64Array(b, x.sky_ptr(1), MOST * ST_SIZE), POS: new Float64Array(b, x.sky_ptr(2), MOST * 3), MAT: new Float32Array(b, x.sky_ptr(3), MOST * 16), ON: new Uint8Array(b, x.sky_ptr(4), MOST) });
      eng.MAT = new Float32Array(b, x.ptr(PTR.MAT), nv * 16); eng.ROUTE = new Uint32Array(b, x.ptr(PTR.ROUTE), nn);
    },
  };
  eng.sync();
  return eng;
}
