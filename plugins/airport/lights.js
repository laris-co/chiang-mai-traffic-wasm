// The airport's lamps. What there is, its colour and its spacing: AIP Thailand, VTCC AD 2.14 and the aerodrome chart of 24 December 2026
// (approach lights of 420 m with sequenced flashes on both ends, white edge lights every 60 m, red ones before the displaced threshold,
// green thresholds, red ends, blue taxiway edges, PAPI of 3 degrees on both sides). Where the approach bars, the PAPI and the lamps at the
// thresholds stand was read off an aerial picture. By the rule of ICAO Annex 14 and not seen: five lamps in a bar, thirteen in the crossbar,
// the five bars of 18 that lie in the pavement before the threshold, the lamps across threshold 18, and which way each kind shines.
import { BoxGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, MathUtils, Matrix4, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, Vector3 } from "three";
import { cut, lengths, runwayOf, shift, taxiwayEdges } from "./ground.js";

const WHITE = 0xfffdf4, WARM = 0xfff3cf, GREEN = 0x2ee38c, RED = 0xff3324, BLUE = 0x4a72ff;
const BARS = { 18: [740.8, 680.1, 619.4, 558.7, 498, 437.4, 376.3], 36: [3961.8, 4021, 4081.4, 4140.9, 4201.6, 4261.4, 4333.5] };   // z of the approach lights, from the threshold outwards; the fifth is the crossbar, 300 m out
const PAPI = { 18: 1198.4, 36: 3502.3 }, UNITS = [[37.5, 3 + 30 / 60], [46.5, 3 + 10 / 60], [55.5, 2 + 50 / 60], [64.5, 2 + 30 / 60]];   // z; metres from the centre line, and the angle in degrees above which a unit shows white: on the 3 degree path the two near the runway are red, the two outside white

export function makeLights(airport) {
  const group = new Group(), { u, half, at } = runwayOf(airport), T = { 18: airport.runway.thresholds["18"][1], 36: airport.runway.thresholds["36"][1] }, N = airport.runway.ends.north[1];
  const north = [-u[0], -u[1]], south = [u[0], u[1]], bright = [], faint = [], flash = [];
  // A lamp: its place, r = its real radius, px = how many pixels it is wide at least, most = the radius at which it would touch its neighbour (from there on it
  // keeps 2.5 pixels), to = the way it shines (none: all around) and cone = how far to the side: the cosine; far = where it is no longer seen,
  // low and high = between which slopes of the line to the eye it can be seen
  const lamp = (list, [x, z], y, color, more) => list.push({ x, y, z, color, r: 0.16, px: 2.6, most: 1e9, to: null, cone: 0.7, far: 1e9, low: -1e9, high: 1e9, ...more });

  for (const end of ["18", "36"]) {
    const out = end === "18" ? north : south, back = end === "18" ? south : north, line = end === "18" ? T[18] - 2.2 : T[36] + 2.6;   // out: to the aircraft that comes in to land on this end
    BARS[end].forEach((z, i) => {
      const cross = i === 4, y = z > N && z < T[18] ? 0.12 : 0.7;   // those between the runway's beginning and threshold 18 lie in the pavement
      for (let k = cross ? -6 : -2; k <= (cross ? 6 : 2); k++) lamp(bright, at(z, k * (cross ? 2.55 : 1.7)), y, WARM, { to: out });
      lamp(flash, at(z, 0), y + 0.2, 0xffffff, { to: out, px: 6, r: 0.3 });
    });
    for (let e = -half; e <= half; e += 3) { lamp(bright, at(line, e), 0.12, GREEN, { to: out, px: 2.2 }); lamp(faint, at(line, e), 0.12, RED, { to: back, px: 1.8, far: 6000, cone: 0.5 }); }
    for (const [e, angle] of UNITS) for (const side of [-1, 1]) for (const white of [false, true]) lamp(bright, at(PAPI[end], side * e), 0.75, white ? 0xffffff : RED, { to: out, px: 4.5, r: 0.35, most: 3, cone: 0.85, [white ? "low" : "high"]: Math.tan((angle * Math.PI) / 180) });
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) lamp(bright, at(798, side * (27.6 + i * 2)), 0.35, GREEN, { to: north });   // the threshold's wing bars
    for (let i = 0, n = Math.round((T[36] - T[18]) / 60); i <= n; i++) lamp(faint, at(T[18] + ((T[36] - T[18]) * i) / n, side * (half + 3)), 0.35, WHITE, { px: 2, far: 14000 });
    for (let z = T[18] - 60; z > N - 5; z -= 60) lamp(faint, at(z, side * (half + 3)), 0.35, RED, { px: 2, far: 9000, to: north, cone: 0.3 });
  }
  for (const { p } of taxiwayEdges(airport)) {
    const line = shift(p, 3), s = lengths(line), all = s[s.length - 1], n = Math.max(1, Math.round(all / 30));
    for (let i = 0; i < n; i++) lamp(faint, cut(line, 0, ((i + 0.5) * all) / n, s).pop(), 0.35, BLUE, { px: 1.3, far: 1600 });
  }

  const color = new Color();
  const mesh = (list, name, geometry, options) => {
    const m = new InstancedMesh(geometry, new MeshBasicMaterial(options), list.length); m.name = "airport " + name; m.frustumCulled = false;
    list.forEach((l, i) => { m.setColorAt(i, color.set(l.color)); m.setMatrixAt(i, new Matrix4().makeScale(0, 0, 0).setPosition(l.x, l.y, l.z)); });
    group.add(m); return m;
  };
  const strong = mesh(bright, "lamps", new IcosahedronGeometry(1, 0)), weak = mesh(faint, "faint lamps", new OctahedronGeometry(1.1, 0), { transparent: true, opacity: 0.8, depthWrite: false }), blink = mesh(flash, "flashes", new IcosahedronGeometry(1, 0));
  const glow = new InstancedMesh(new IcosahedronGeometry(2.3, 1), new MeshBasicMaterial({ transparent: true, depthWrite: false }), bright.length);   // a faint shine around the strong ones: the same places and colours, bigger; from far away it would melt them into one spot, so it goes
  glow.instanceMatrix = strong.instanceMatrix; glow.instanceColor = strong.instanceColor; glow.frustumCulled = false; glow.name = "airport glow"; group.add(glow);
  const boxes = new InstancedMesh(new BoxGeometry(1.5, 0.8, 1.1), new MeshLambertMaterial({ color: 0xf0ece0 }), 16), m = new Matrix4(); let b = 0;   // the PAPI's housings
  for (const end of ["18", "36"]) for (const [e] of UNITS) for (const side of [-1, 1]) { const [x, z] = at(PAPI[end] - (end === "18" ? -0.9 : 0.9), side * e); boxes.setMatrixAt(b++, m.makeTranslation(x, 0.62, z)); }
  boxes.name = "airport PAPI"; group.add(boxes);

  const eye = new Vector3(), still = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches; let before = "";
  const set = (mesh, list, pixel, only) => {   // only: the one or two that are lit now
    const a = mesh.instanceMatrix.array;
    list.forEach((l, i) => {
      const dx = eye.x - l.x, dy = eye.y - l.y, dz = eye.z - l.z, d = Math.hypot(dx, dy, dz), along = l.to ? dx * l.to[0] + dz * l.to[1] : 0, slope = dy / Math.max(along, 1e-3);
      const seen = (!only || only(i)) && d < l.far && (!l.to || (along > d * l.cone && slope >= l.low && slope < l.high));
      a[i * 16] = a[i * 16 + 5] = a[i * 16 + 10] = seen ? Math.max(l.r, Math.min((l.px / 2) * pixel * d, l.most), (Math.min(l.px, 2.5) / 2) * pixel * d) * Math.min(1, (l.far - d) / (l.far * 0.2)) : 0;
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  return {
    group,
    update(camera) {   // before every picture: a lamp keeps its least size in pixels, and shines only the way it is built
      camera.getWorldPosition(eye);
      const pixel = 2 / (camera.projectionMatrix.elements[5] * (globalThis.innerHeight || 900)), now = [eye.x, eye.y, eye.z, pixel * 1e6].map((v) => v.toFixed(2)).join();
      if (!still) { const turn = Math.floor(((performance.now() / 500) % 1) * 14); set(blink, flash, pixel, (i) => i % 7 === 6 - turn); }   // twice a second a flash runs along the approach lights towards the runway
      if (now === before) return; before = now;
      set(strong, bright, pixel); set(weak, faint, pixel);
      const [x, z] = at(MathUtils.clamp(eye.z, N, T[36])), near = MathUtils.smoothstep(Math.hypot(eye.x - x, eye.y, eye.z - z), 900, 2600); glow.visible = near < 1; glow.material.opacity = 0.22 * (1 - near);
    },
  };
}
