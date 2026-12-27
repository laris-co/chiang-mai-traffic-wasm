// The airport's lamps, and its lit boards. What there is, its colour and its spacing: AIP Thailand, VTCC AD 2.14 and the aerodrome chart of 24 December 2026
// (approach lights of 420 m with sequenced flashes on both ends, white edge lights every 60 m, red ones before the displaced threshold,
// green thresholds, red ends, blue taxiway edges, PAPI of 3 degrees on both sides). Where the approach bars, the PAPI and the lamps at the
// thresholds stand was read off an aerial picture. By the rule of ICAO Annex 14 and not seen: five lamps in a bar, thirteen in the crossbar,
// the five bars of 18 that lie in the pavement before the threshold, the lamps across threshold 18, and which way each kind shines.
import { BoxGeometry, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, IcosahedronGeometry, InstancedMesh, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, Vector3 } from "three";
import { cut, lengths, pad, runwayOf, shift, taxiwayEdges, tone, write } from "./ground.js";

const WHITE = 0xfffdf4, WARM = 0xfff3cf, GREEN = 0x2ee38c, RED = 0xff3324, BLUE = 0x4a72ff;
const BARS = { 18: [740.8, 680.1, 619.4, 558.7, 498, 437.4, 376.3], 36: [3961.8, 4021, 4081.4, 4140.9, 4201.6, 4261.4, 4333.5] };   // z of the approach lights, from the threshold outwards; the fifth is the crossbar, 300 m out
const PAPI = { 18: 1198.4, 36: 3502.3 }, UNITS = [[37.5, 3 + 30 / 60], [46.5, 3 + 10 / 60], [55.5, 2 + 50 / 60], [64.5, 2 + 30 / 60]];   // z; metres from the centre line, and the angle in degrees above which a unit shows white: on the 3 degree path the two near the runway are red, the two outside white

// ---------- the boards. "Taxiing guidance signs at all intersections with TWY and RWY and at all holding positions" (AIP, VTCC AD 2.9). Where they
// stand, how wide they are and which way they face was read off an aerial picture; what is written on them no picture shows. It is worked out by the
// rule of ICAO Annex 14: they stand to the left of the pilot, 90 to 110 m before a junction, and name what lies ahead of him.
// ! = red with white letters, = black with yellow ones (where one is), # black with white ones, the others yellow with black ones and an arrow
const HOLDS = { A: [38, 33.6, -3], B: [35.3, 35.1, 0], C: [35.4, 35.3, 0], D: [38.9, 39.7, -1], E: [35.4, 35.4, 0], F: [44.5, 32.1, 0], G: [35.1, 35.5, 0], H: [35.6, 34.3, 0] };   // beside each holding position: metres to the left, to the right, and nearer to the runway
const TAKEOFF = { A: [35.9, 7.6, "<3400M"], B: [31.7, 20, "<3080M"], C: [31.7, 20, "<2930M"], E: [30.1, 19.8, "<2030M|1070M>"], F: [41.6, 20.4, "2120M>"], G: [33.2, 20.8, "2830M>"] };   // to the left and nearer to the runway, 70 m from its centre line: by their place the boards that say how much runway is left for a take-off from there. The numbers follow from the declared distances
const N = [0, -1], S = [0, 1], E = [1, 0], W = [-1, 0], BOARDS = [   // x, z, the way the reader goes, and the text
  [-2216.5, 893, N, "<B|=P"], [-2218, 1357.5, N, "<D|=P"], [-2218.2, 1456, N, "P2>"], [-2218, 1639, N, "P3>"], [-2219, 1788, N, "=P|P4>"], [-2220, 2046, N, "<E|=P|Q>"], [-2219.6, 2425, N, "P5>"], [-2220.5, 2605, N, "P6>"], [-2222.5, 3036, N, "<F|=P|F>"],   // west of P
  [-2219.7, 2205.4, S, "<P5"], [-2150, 2205.4, S, "<P5"], [-2149.7, 2405.4, S, "<P6"], [-2149.3, 2814.8, S, "<F|=P|F>"], [-2219.5, 2314.5, W, "<P|P>"], [-2219.3, 2495.2, W, "<P|P>"],   // for those who go south on P, and opposite P5 and P6
  [-2084, 2205.7, S, "P5>"], [-2083.7, 2405.5, N, "<P5"], [-2098.7, 2605.8, N, "<P6"], [-2121.3, 1978.2, [-0.55, -0.835], "<P|=Q|^E"], [-2276, 3601.5, E, "<P|=G|P>"]];   // on Q, and on G for those who leave the runway
const DISTANCE = { first: 349, beside: 51.3 };   // nine black boards on each side of the runway, 300 m apart: metres from the thresholds and from the centre line. They too are only dark dots on the picture. An airfield that an air force shares has boards there that say how many thousand feet of runway are left
function makeBoards(airport) {
  const all = pad(true), { u, at } = runwayOf(airport), BODY = tone(0xcfd3d3), EDGE = tone(0x9da2a2), BASE = tone(0xc9c3b6), STYLE = { "!": [tone(0xc2272d), tone(0xffffff)], "=": [tone(0x1d1e20), tone(0xf5c628)], "#": [tone(0x1d1e20), tone(0xffffff)], "": [tone(0xf5c628), tone(0x1d1e20)] };
  const board = ([x, z], go, text, size, both = null) => {   // size: how high the letters are; both: what stands on its back
    const parts = (t) => t.split("|").map((p) => { const kind = "!=#".includes(p[0]) ? p[0] : "", s = p.slice(kind.length); return { kind, s, w: (s.length + (kind === "!" || kind === "#" ? 0.55 : 1.3)) * size }; }), front = parts(text), wide = front.reduce((a, p) => a + p.w, 0), low = size > 0.5 ? 0.35 : 0.25, high = low + size * (size > 0.5 ? 1.25 : 2);
    const quad = (o, a, b, c, d, color) => { for (const p of [a, b, c, a, c, d]) o.pos.push(...p); for (let i = 0; i < 6; i++) o.col.push(...color); };
    const face = (list, [hx, hz], d) => {   // seen by somebody who goes in direction h: his right is (-hz, hx)
      const to = (a, y, off) => [x - hz * a - hx * off, y, z + hx * a - hz * off]; let a = -wide / 2;
      for (const [i, { kind, s, w }] of list.entries()) {
        const [ground, ink] = STYLE[kind], flat = pad(); quad(all, to(a, low, d), to(a + w, low, d), to(a + w, high, d), to(a, high, d), ground); if (i && !kind && !list[i - 1].kind) /* a line between two directions */ quad(all, to(a - 0.03, low, d + 0.01), to(a + 0.03, low, d + 0.01), to(a + 0.03, high, d + 0.01), to(a - 0.03, high, d + 0.01), ink);
        write(flat, s, [a + w / 2, -(low + high) / 2], [0, -1], size, size, size * 0.15);   // written flat on the ground first, then put up
        for (let i = 0; i < flat.pos.length; i += 3) { all.pos.push(...to(flat.pos[i], -flat.pos[i + 2], d + 0.015)); all.col.push(...ink); } a += w;
      }
      return to;
    };
    const to = face(front, go, 0.12), h = wide / 2, box = [[-h, 0.12], [h, 0.12], [h, -0.12], [-h, -0.12]];
    if (both) face(parts(both), [-go[0], -go[1]], 0.12); else quad(all, to(-h, low, -0.12), to(h, low, -0.12), to(h, high, -0.12), to(-h, high, -0.12), BODY);
    quad(all, ...box.map(([a, d]) => to(a, high, d)), BODY); for (const k of [-h, h]) quad(all, to(k, low, 0.12), to(k, low, -0.12), to(k, high, -0.12), to(k, high, 0.12), EDGE);
    for (const k of [-h * 0.7, h * 0.7]) quad(all, to(k - 0.05, 0, 0), to(k + 0.05, 0, 0), to(k + 0.05, low, 0), to(k - 0.05, low, 0), EDGE);   // its feet
    quad(all, ...[[-h - 0.4, 0.6], [h + 0.4, 0.6], [h + 0.4, -0.6], [-h - 0.4, -0.6]].map(([a, d]) => to(a, 0.03, d)), BASE);
  };
  for (const { ref, at: p, along: v } of airport.holds) {
    const beside = (right, on) => [p[0] - v[1] * right + v[0] * on, p[1] + v[0] * right + v[1] * on], text = ref === "A" ? "!18" : ref === "H" ? "!36" : "!36-18", [left, right, on] = HOLDS[ref] || [35, 35, 0];
    board(beside(-left, on), v, `=${ref}|${text}`, 0.4); board(beside(right, on), v, `${text}|=${ref}`, 0.4); if (TAKEOFF[ref]) board(beside(-TAKEOFF[ref][0], TAKEOFF[ref][1]), v, TAKEOFF[ref][2], 0.4);   // the taxiway's own letter always outside
  }
  for (const [x, z, go, text] of BOARDS) board([x, z], go, text, 0.4);
  const { 18: [, a], 36: [, b] } = airport.runway.thresholds, step = (b - a - 2 * DISTANCE.first) / 8;
  for (let k = 0; k < 9; k++) for (const side of [-1, 1]) if (side < 0 || (k !== 1 && k !== 6)) board(at(a + DISTANCE.first + k * step, side * DISTANCE.beside), u, `#${9 - k}`, 0.95, `#${k + 1}`);   // two are missing on the east side, where D and F are
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(all.pos, 3)); g.setAttribute("color", new Float32BufferAttribute(all.col, 3));
  const m = new Mesh(g, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })); m.name = "airport boards"; return m;
}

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
  const tower = (airport.buildings || []).find((b) => b.name === "Control tower"), mid = tower && [0, 1].map((k) => tower.p.reduce((s, q) => s + q[k], 0) / tower.p.length);
  if (mid) for (const color of [0xffffff, GREEN]) lamp(flash, mid, tower.h + 3, color, { px: 7, r: 0.4 });   // the aerodrome beacon "at Tower building": white and green in turn, a flash every 2.5 seconds (AD 2.15); how high it sits is a guess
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
  boxes.name = "airport PAPI"; group.add(boxes); const signs = makeBoards(airport); group.add(signs);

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
      if (!still) {   // twice a second a flash runs along the approach lights towards the runway; the last two of the list are the beacon's
        const t = performance.now(), turn = Math.floor(((t / 500) % 1) * 14), beat = (t / 2500) % 2, lit = beat % 1 < 0.1 ? Math.floor(beat) : -1; set(blink, flash, pixel, (i) => (i < 14 ? i % 7 === 6 - turn : i - 14 === lit));
      }
      if (now === before) return; before = now;
      set(strong, bright, pixel); set(weak, faint, pixel);
      const [x, z] = at(MathUtils.clamp(eye.z, N, T[36])), far = Math.hypot(eye.x - x, eye.y, eye.z - z), near = MathUtils.smoothstep(far, 900, 2600); glow.visible = near < 1; glow.material.opacity = 0.22 * (1 - near); signs.visible = far < 3500;   // from further away a board is less than a pixel
    },
  };
}
