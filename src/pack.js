// The world as one block of numbers: what the traffic engine reads. The JavaScript engine (engine.js) and the WebAssembly
// engine (engine.wasm) get the very same bytes. Layout (all little-endian):
//   u32 magic "CMT1", u32 number of sections S, then S times { u32 offset in bytes, u32 number of elements, u32 bytes per element }
//   then the sections, each starting on a multiple of 8 bytes. The section numbers are the SEC table below.
export const MAGIC = 0x31544d43, CELL = 250;
export const SEC = {
  PARAM: 0,       // f64[8]: 0 nodes, 1 edges, 2 vehicles, 3 first cell column, 4 first cell row, 5 cell columns, 6 cell rows
  NODE_X: 1,      // f64[nodes]  metres east
  NODE_Z: 2,      // f64[nodes]  metres south
  NODE_FLAG: 3,   // u8[nodes]   1 on a through road, 2 in the roaming area, 4 near the old city
  OUT_START: 4,   // u32[nodes + 1]  the edges that leave node n are OUT_START[n] .. OUT_START[n + 1] - 1
  E_FROM: 5,      // u32[edges]
  E_TO: 6,        // u32[edges]
  E_LEN: 7,       // f64[edges]  metres
  E_V: 8,         // f64[edges]  metres a second
  E_COST: 9,      // f64[edges]  seconds, what a route adds up
  E_FLAG: 10,     // u8[edges]   1 two-way road (vehicles keep 2.4 m to the left of the line)
  CELL_START: 11, // u32[columns * rows + 1]  the usable nodes in cell c are CELL_NODE[CELL_START[c] .. CELL_START[c + 1] - 1]; c = column * rows + row
  CELL_NODE: 12,  // u32[]
  L_AREA: 13,     // u32[]  the two node lists a trip end is picked from when no node near the vehicle will do
  L_DOWNBIG: 14,
  V_FLAG: 15,     // u8[vehicles]  1 stays near the old city
  V_K: 16,        // f64[vehicles] how fast this driver is, times the road's speed
  V_NODE: 17,     // u32[vehicles] where it starts
  V_MAT: 18,      // u32[vehicles] which 16 numbers of the matrix block are its own
};
const NSEC = 19, SIZE = { f64: 8, u32: 4, u8: 1 }, ARR = { f64: Float64Array, u32: Uint32Array, u8: Uint8Array };

export function packWorld(w, fleet, matSlot) {
  const nn = w.nodeList.length, ne = w.edges.length, nv = fleet.length;
  let c0 = Infinity, c1 = -Infinity, r0 = Infinity, r1 = -Infinity;
  for (const n of w.usable) { const c = Math.floor(n.x / CELL), r = Math.floor(n.z / CELL); c0 = Math.min(c0, c); c1 = Math.max(c1, c); r0 = Math.min(r0, r); r1 = Math.max(r1, r); }
  const cols = c1 - c0 + 1, rows = r1 - r0 + 1, cellOf = (n) => (Math.floor(n.x / CELL) - c0) * rows + Math.floor(n.z / CELL) - r0;
  const count = new Uint32Array(cols * rows + 1);
  for (const n of w.usable) count[cellOf(n) + 1]++;
  for (let i = 0; i < cols * rows; i++) count[i + 1] += count[i];
  const fill = count.slice(0, cols * rows), cellNode = new Uint32Array(w.usable.length);
  for (const n of w.usable) cellNode[fill[cellOf(n)]++] = n.id;
  const outStart = new Uint32Array(nn + 1);
  for (const n of w.nodeList) outStart[n.id + 1] = outStart[n.id] + n.out.length;
  const ids = (a) => a.map((n) => n.id);
  const parts = [];
  const put = (k, type, data) => { parts[k] = { type, data: ARR[type].from(data) }; };
  put(SEC.PARAM, "f64", [nn, ne, nv, c0, r0, cols, rows, 0]);
  put(SEC.NODE_X, "f64", w.nodeList.map((n) => n.x)); put(SEC.NODE_Z, "f64", w.nodeList.map((n) => n.z));
  put(SEC.NODE_FLAG, "u8", w.nodeList.map((n) => (n.big ? 1 : 0) | (n.area ? 2 : 0) | (n.down ? 4 : 0)));
  put(SEC.OUT_START, "u32", outStart);
  put(SEC.E_FROM, "u32", w.edges.map((e) => e.a.id)); put(SEC.E_TO, "u32", w.edges.map((e) => e.b.id));
  put(SEC.E_LEN, "f64", w.edges.map((e) => e.len)); put(SEC.E_V, "f64", w.edges.map((e) => e.v)); put(SEC.E_COST, "f64", w.edges.map((e) => e.cost));
  put(SEC.E_FLAG, "u8", w.edges.map((e) => (e.road.one ? 0 : 1)));
  put(SEC.CELL_START, "u32", count); put(SEC.CELL_NODE, "u32", cellNode);
  put(SEC.L_AREA, "u32", ids(w.areaNodes)); put(SEC.L_DOWNBIG, "u32", ids(w.downBig));
  put(SEC.V_FLAG, "u8", fleet.map((c) => (c.down ? 1 : 0)));
  put(SEC.V_K, "f64", fleet.map((c) => c.k)); put(SEC.V_NODE, "u32", fleet.map((c) => c.node.id)); put(SEC.V_MAT, "u32", fleet.map(matSlot));
  let at = 8 + NSEC * 12; at += (8 - (at % 8)) % 8;
  for (const p of parts) { p.at = at; at += p.data.byteLength; at += (8 - (at % 8)) % 8; }
  const buf = new ArrayBuffer(at), head = new Uint32Array(buf, 0, 2 + NSEC * 3), bytes = new Uint8Array(buf);
  head[0] = MAGIC; head[1] = NSEC;
  parts.forEach((p, k) => { head[2 + k * 3] = p.at; head[3 + k * 3] = p.data.length; head[4 + k * 3] = SIZE[p.type]; bytes.set(new Uint8Array(p.data.buffer), p.at); });
  return buf;
}

// The sections of a packed world, as arrays that look straight into the block (no copy).
export function readWorld(buf, base = 0) {
  const head = new Uint32Array(buf, base, 2);
  if (head[0] !== MAGIC) throw new Error("not a packed world");
  const table = new Uint32Array(buf, base + 8, head[1] * 3), out = [];
  for (let k = 0; k < head[1]; k++) {
    const at = base + table[k * 3], n = table[k * 3 + 1], size = table[k * 3 + 2];
    out.push(size === 8 ? new Float64Array(buf, at, n) : size === 4 ? new Uint32Array(buf, at, n) : new Uint8Array(buf, at, n));
  }
  return out;
}
