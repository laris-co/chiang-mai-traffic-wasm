// The shapes of the vehicles, made of plain boxes and wheels: no model file. Every kind has two, a full one for the close
// view and a simple one (two or three boxes) for the view over the city, where a vehicle is a few pixels long.
// Parts painted white (OWN) take the vehicle's own colour. Front = +z, drawn about 1.9 times real size to be seen.
import { BoxGeometry, BufferAttribute, CylinderGeometry, ExtrudeGeometry, Shape } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const OWN = [1, 1, 1], GLASS = [0.1, 0.14, 0.13], BLACK = [0.07, 0.07, 0.07], METAL = [0.8, 0.82, 0.8], LAMP = [1, 1, 0.8], TAIL = [0.9, 0.1, 0.1], SEAT = [0.85, 0.8, 0.7];
const paint = (g, [r, gr, b]) => {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute("uv");
  const n = g.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = gr; c[i * 3 + 2] = b; }
  g.setAttribute("color", new BufferAttribute(c, 3)); return g;
};
const box = (long, high, wide, x, y, z, c) => paint(new BoxGeometry(long, high, wide).translate(x, y, z), c);   // here the front is +x; finish() turns it
const wheels = (xs, r, half) => xs.flatMap((x) => [half, -half].map((z) => paint(new CylinderGeometry(r, r, 0.35, 12).rotateX(Math.PI / 2).translate(x, r, z), BLACK)));
const finish = (parts, k) => mergeGeometries(parts).rotateY(-Math.PI / 2).scale(k, k, k);

const car = () => {
  const side = new Shape();   // a sedan seen from the side, in metres
  [[-2.25, 0.3], [2.25, 0.3], [2.3, 0.8], [1.45, 0.98], [0.65, 1.5], [-1.15, 1.5], [-1.95, 1.02], [-2.3, 0.92]].forEach((p, i) => (i ? side.lineTo(p[0], p[1]) : side.moveTo(p[0], p[1])));
  return finish([
    paint(new ExtrudeGeometry(side, { depth: 1.8, bevelEnabled: false }).translate(0, 0, -0.9), OWN), box(1.7, 0.4, 1.86, -0.25, 1.2, 0, GLASS),
    paint(new BoxGeometry(0.75, 0.05, 1.6).rotateZ(-0.58).translate(1.06, 1.25, 0), GLASS), paint(new BoxGeometry(0.85, 0.05, 1.6).rotateZ(0.54).translate(-1.56, 1.27, 0), GLASS),   // windscreen, rear window
    box(0.08, 0.2, 1.5, 2.29, 0.66, 0, LAMP), box(0.08, 0.18, 1.5, -2.29, 0.8, 0, TAIL), ...wheels([1.4, -1.4], 0.37, 0.9)], 1.9);
};
const truck = () => finish([box(1.7, 2, 2.2, 2.7, 1.6, 0, OWN), box(0.1, 0.8, 1.9, 3.56, 2.1, 0, GLASS), box(1, 0.7, 2.24, 2.9, 2.1, 0, GLASS), box(5, 2.3, 2.3, -0.8, 2.15, 0, METAL), box(6.8, 0.3, 1.8, 0, 0.75, 0, GLASS),
  box(0.08, 0.25, 1.9, 3.57, 0.95, 0, LAMP), box(0.08, 0.25, 1.9, -3.32, 0.95, 0, TAIL), ...wheels([2.5, -1.4, -2.4], 0.5, 1)], 1.7);
const bus = () => finish([box(9, 2.5, 2.4, 0, 1.75, 0, OWN), box(8.3, 0.85, 2.44, -0.1, 2.25, 0, GLASS), box(0.1, 1.3, 2.1, 4.48, 2.05, 0, GLASS), box(0.08, 0.25, 2, 4.52, 0.85, 0, LAMP), box(0.08, 0.3, 2, -4.52, 0.95, 0, TAIL), ...wheels([3, -2.8], 0.5, 1.05)], 1.6);
const songthaew = () => finish([box(4.8, 0.65, 1.8, 0, 0.75, 0, OWN), box(1.3, 0.75, 1.65, 0.85, 1.4, 0, OWN), box(0.08, 0.55, 1.5, 1.5, 1.45, 0, GLASS), box(1, 0.45, 1.68, 0.85, 1.5, 0, GLASS),
  box(2.7, 0.14, 1.85, -1.1, 2.2, 0, OWN), box(2.5, 0.5, 1.7, -1.1, 1.35, 0, SEAT), ...[[0.15, 0.85], [0.15, -0.85], [-2.35, 0.85], [-2.35, -0.85]].map(([x, z]) => box(0.09, 1.1, 0.09, x, 1.65, z, OWN)),
  box(0.08, 0.2, 1.5, 2.42, 0.8, 0, LAMP), box(0.08, 0.2, 1.5, -2.42, 0.8, 0, TAIL), ...wheels([1.5, -1.5], 0.4, 0.85)], 1.9);

// n = the name on the page; paint = the colours it comes in. How many of each kind drive: MIX in src/world.js
export const KINDS = {
  car: { n: "รถเก๋ง", full: car, simple: () => finish([box(4.6, 0.75, 1.8, 0, 0.62, 0, OWN), box(2.2, 0.5, 1.7, -0.25, 1.22, 0, GLASS), box(1.7, 0.1, 1.6, -0.25, 1.5, 0, OWN)], 1.9), paint: [0xffffff, 0xdfe4e1, 0x4a5a52, 0xc94a4a, 0x3f7fb8, 0xefe7d2, 0xa3a9a6, 0xe0b23c] },
  truck: { n: "รถบรรทุก", full: truck, simple: () => finish([box(1.7, 2, 2.2, 2.7, 1.5, 0, OWN), box(5, 2.9, 2.3, -0.8, 1.85, 0, METAL)], 1.7), paint: [0xffffff, 0x3f7fb8, 0xe0b23c, 0x5a8f5a] },
  bus: { n: "รถบัส", full: bus, simple: () => finish([box(9, 2.6, 2.4, 0, 1.6, 0, OWN), box(8.3, 0.85, 2.44, -0.1, 2.25, 0, GLASS)], 1.6), paint: [0xefe7d2, 0x7fb3d5, 0xffffff] },
  songthaew: { n: "รถแดง", full: songthaew, simple: () => finish([box(4.8, 1, 1.8, 0, 0.7, 0, OWN), box(1.3, 0.75, 1.65, 0.85, 1.5, 0, OWN), box(2.7, 1, 1.85, -1.1, 1.75, 0, OWN)], 1.9), paint: [0xc8322b] },
};
