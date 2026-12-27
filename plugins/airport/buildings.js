// The buildings of Chiang Mai airport in 3D: towers, hangars, cargo, fuel, masts, fences and trees here, the passenger terminal in
// terminal.js. Outlines and names: OpenStreetMap (airport.json). Roof shapes and colours were read by eye from aerial pictures and
// photographs, which are not in this repository. A building of which no picture shows more than its roof stays a plain block with that roof.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, Mesh, MeshLambertMaterial, ShapeUtils, SRGBColorSpace, Vector2 } from "three";
import { makeTerminal } from "./terminal.js";

const WHITE = 0xf3f1ea, CREAM = 0xeae3d4, SHADE = 0xc3bcac, GLASS = 0x26333b, HOLE = 0x25282b, STEEL = 0xa9afb2, CONCRETE = 0x9a958c, SLATE = 0x7f8a90, BROWN = 0x857a72, TILE = 0x74544a, TEAL = 0x5c8d84, RED = 0xb02a30;

// One heap of flat faces for the whole airport, so that the graphics card draws it in one call. Every face has corners and a direction
// of its own (web/buildings.js tells why WebGPU needs that). Faces show from both sides: a roof or an awning is one sheet, and the order
// of its corners does not matter.
function heap() {
  const pos = [], nor = [], col = [], idx = [], inks = new Map(), paint = new Color(); let X = 0, Z = 0, c = 1, s = 0;
  const ink = (hex) => { let v = inks.get(hex); if (!v) { paint.set(hex); inks.set(hex, (v = [paint.r * 255, paint.g * 255, paint.b * 255])); } return v; };
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const k = {
    // a colour a little lighter or darker, always the same for the same seed: sheets, panes and crowns are never all alike
    vary(hex, seed, by = 0.05) { const f = 1 + by * (2 * Math.abs((Math.sin(seed * 12.9898 + 4.1) * 43758.5453) % 1) - 1), u = (d) => Math.min(255, Math.round(((hex >> d) & 255) * f)); return (u(16) << 16) | (u(8) << 8) | u(0); },
    turn(x, z, angle, draw) { const old = [X, Z, c, s], C = Math.cos(angle), S = Math.sin(angle); X += x * c - z * s; Z += x * s + z * c; [c, s] = [c * C - s * S, s * C + c * S]; draw(); [X, Z, c, s] = old; },   // a frame of its own: its x axis points along the angle (from east towards south)
    face(hex, ...p) {
      const [r, g, b] = ink(hex), first = pos.length / 3, n = p.length, w = p.map(([x, y, z]) => [X + x * c - z * s, y, Z + x * s + z * c]); let nx = 0, ny = 0, nz = 0;
      for (let i = 0; i < n; i++) { const a = w[i], d = w[(i + 1) % n]; nx += (a[1] - d[1]) * (a[2] + d[2] - 2 * w[0][2]); ny += (a[2] - d[2]) * (a[0] + d[0] - 2 * w[0][0]); nz += (a[0] - d[0]) * (a[1] + d[1]); }
      const l = Math.hypot(nx, ny, nz) / 127 || 1; for (const q of w) { pos.push(q[0], q[1], q[2]); nor.push(nx / l, ny / l, nz / l, 0); col.push(r, g, b, 255); }
      for (let i = 1; i < n - 1; i++) idx.push(first, first + i, first + i + 1);
    },
    flat(poly, y, hex) {   // an outline of any shape, filled
      const [r, g, b] = ink(hex), first = pos.length / 3; for (const [x, z] of poly) { pos.push(X + x * c - z * s, y, Z + x * s + z * c); nor.push(0, 127, 0, 0); col.push(r, g, b, 255); }
      for (const [i, j, m] of ShapeUtils.triangulateShape(poly.map((p) => new Vector2(p[0], p[1])), [])) { const p = poly[i], q = poly[j], w = poly[m]; (q[1] - p[1]) * (w[0] - p[0]) - (q[0] - p[0]) * (w[1] - p[1]) > 0 ? idx.push(first + i, first + j, first + m) : idx.push(first + i, first + m, first + j); }
    },
    wall(p, q, y0, y1, hex) { k.face(hex, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]); },
    loft(A, ya, B, yb, hex) { for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length; k.face(hex, [A[i][0], ya, A[i][1]], [A[j][0], ya, A[j][1]], [B[j][0], yb, B[j][1]], [B[i][0], yb, B[i][1]]); } },
    prism(poly, y0, y1, side, top = side) { k.loft(poly, y0, poly, y1, side); k.flat(poly, y1, top); },
    box(x0, x1, y0, y1, z0, z1, side, top = side, under) { const p = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], sheet = (y, hex) => k.face(hex, ...p.map(([x, z]) => [x, y, z])); k.loft(p, y0, p, y1, side); sheet(y1, top); if (under !== undefined) sheet(y0, under); },
    rim(poly, y0, y1, w, hex) { let mx = 0, mz = 0; for (const p of poly) { mx += p[0] / poly.length; mz += p[1] / poly.length; } const inner = poly.map(([x, z]) => [x + Math.sign(mx - x) * w, z + Math.sign(mz - z) * w]); k.loft(poly, y0, poly, y1, hex); k.loft(inner, y0, inner, y1, hex); k.loft(poly, y1, inner, y1, hex); },   // a parapet round a flat roof
    ngon(x, z, r, n, phase = 0) { return Array.from({ length: n }, (_, i) => [x + r * Math.sin(phase + (i / n) * 2 * Math.PI), z - r * Math.cos(phase + (i / n) * 2 * Math.PI)]); },
    tube(x, z, r0, y0, r1, y1, n, side, top) { const A = k.ngon(x, z, r0, n), B = k.ngon(x, z, r1, n); k.loft(A, y0, B, y1, side); if (top !== undefined) k.face(top, ...B.map((p) => [p[0], y1, p[1]])); },
    beam(a, b, w, h, hex) {   // a bar between two points in space, w wide and h high
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), flat = Math.hypot(d[0], d[2]), S = flat < 1e-6 ? [1, 0, 0] : [-d[2] / flat, 0, d[0] / flat], U = [(S[1] * d[2] - S[2] * d[1]) / l, (S[2] * d[0] - S[0] * d[2]) / l, (S[0] * d[1] - S[1] * d[0]) / l];
      const at = (p, i, j) => [0, 1, 2].map((m) => p[m] + (S[m] * i * w + U[m] * j * h) / 2), ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      ring.forEach(([i, j], n) => { const [e, f] = ring[(n + 1) % 4]; k.face(hex, at(a, i, j), at(b, i, j), at(b, e, f), at(a, e, f)); }); for (const p of [a, b]) k.face(hex, ...ring.map(([i, j]) => at(p, i, j)));
    },
    stripes(p, q, y0, y1, n, one, two) { for (let i = 0; i < n; i++) { const at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; k.wall(at(i / n), at((i + 1) / n), y0, y1, i % 2 ? two : one); } },
    // A row of windows. Posts, bars and panes lie side by side in one plane, none before the other, so that nothing flickers from far away.
    windows(p, q, y0, y1, n, { cols = 3, rows = 1, post = 0.5, bar = 0.12, glass = GLASS, frame = 0xeeeae0 } = {}) {
      const L = len(p, q), w = L / n, [left, right] = Array.isArray(post) ? post : [post / 2, post / 2], at = (d) => [p[0] + ((q[0] - p[0]) * d) / L, p[1] + ((q[1] - p[1]) * d) / L], part = (a, b, y, Y, hex) => k.wall(at(a), at(b), y, Y, hex), high = (y1 - y0 - bar * (rows - 1)) / rows;
      for (let i = 0; i < n; i++) {
        const a = i * w + left, b = (i + 1) * w - right, wide = (b - a - bar * (cols - 1)) / cols; part(i * w, a, y0, y1, frame); part(b, (i + 1) * w, y0, y1, frame);
        for (let r = 0; r < rows; r++) { const y = y0 + r * (high + bar); for (let m = 0; m < cols; m++) { const u = a + m * (wide + bar); part(u, u + wide, y, y + high, k.vary(glass, i * 31 + m * 7 + r * 3 + y0, 0.22)); if (m < cols - 1) part(u + wide, u + wide + bar, y, y + high, frame); } if (r < rows - 1) part(a, b, y + high, y + high + bar, frame); }
      }
    },
    signs: [], sign(word, p, q, y0, y1) { const at = ([x, z], y) => [X + x * c - z * s, y, Z + x * s + z * c]; k.signs.push([word, at(p, y0), at(q, y0), at(q, y1), at(p, y1)]); },   // p is at the reader's left hand
    mesh(material) {
      const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("normal", new BufferAttribute(Int8Array.from(nor), 4, true)); g.setAttribute("color", new BufferAttribute(Uint8Array.from(col, Math.round), 4, true));
      g.setIndex(new BufferAttribute(new (pos.length / 3 > 65535 ? Uint32Array : Uint16Array)(idx), 1)); return new Mesh(g, material);
    },
  };
  return k;
}

// ---------- lettering: every sign of the airport in one picture ----------
// name: [left, top, width, height in the picture, board colour or none, letter colour, then lines: [text, top and height as parts of the board, part of the width]]
const FONT = '"Noto Sans Thai", "Leelawadee UI", Thonburi, Tahoma, sans-serif', NAME = "ท่าอากาศยานเชียงใหม่", CELLS = {
  apron: [0, 0, 2048, 72, null, "#d03a34", [`${NAME}  CHIANG MAI INTERNATIONAL AIRPORT`, 0, 1, 1]],
  domestic: [0, 76, 2048, 246, null, "#cf2f33", ["อาคารผู้โดยสารภายในประเทศ", 0, 0.66, 1], ["DOMESTIC PASSENGER TERMINAL", 0.68, 0.3, 0.76]],
  international: [0, 326, 2048, 184, null, "#c5302f", ["อาคารผู้โดยสารระหว่างประเทศ", 0, 0.64, 1], ["INTERNATIONAL PASSENGER TERMINAL", 0.67, 0.31, 0.94]],
  airport: [0, 514, 1024, 160, null, "#a5332f", [NAME, 0, 0.62, 1], ["CHIANG MAI INTERNATIONAL AIRPORT", 0.65, 0.33, 1]],
  parking: [1030, 514, 760, 72, null, "#b8252b", ["อาคารจอดรถ 24 ชม.", 0, 1, 1]],
  aerothai: [1030, 592, 700, 166, "#1c7fc4", "#ffffff", ["วิทยุการบินแห่งประเทศไทย", 0.05, 0.56, 0.94], ["AEROTHAI", 0.62, 0.32, 0.45]],
  wing: [0, 680, 1000, 74, null, "#7c4a34", ["ท่าอากาศยานทหาร กองบิน ๔๑", 0, 1, 1]],
  ...Object.fromEntries([3, 4, 5, 6, 7, 8].map((n, i) => ["stand" + n, [i * 104, 764, 98, 84, "#e8a020", "#1b1b1b", [String(n), 0.08, 0.84, 0.42]]])),
  mesh: [1960, 764, 64, 64, "rgba(150,158,162,0.42)"],   // wire netting, seen from where its wires can no longer be told apart
};
function lettering(signs) {
  if (typeof document === "undefined") return null;   // a check without a browser
  const c = document.createElement("canvas"); c.width = 2048; c.height = 852; const g = c.getContext("2d"); g.textBaseline = "alphabetic";
  for (const [x, y, w, h, board, letters, ...lines] of Object.values(CELLS)) {
    if (board) { g.fillStyle = board; g.fillRect(x, y, w, h); }
    for (const [text, top, high, wide] of lines) {
      const thai = /[฀-๿]/.test(text), size = h * high * (thai ? 0.72 : 0.98); g.font = `700 ${size}px ${FONT}`; g.fillStyle = letters;   // Thai needs room above and below its letters
      const m = g.measureText(text).width || 1; g.save(); g.translate(x + (w * (1 - wide)) / 2, y + h * (top + high * (thai ? 0.79 : 0.86))); g.scale((w * wide) / m, 1); g.fillText(text, 0, 0); g.restore();
    }
  }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const pos = [], uv = [], nor = [], idx = [];
  for (const [word, ...p] of signs) {
    const [x, y, w, h] = CELLS[word], i = pos.length / 3, l = Math.hypot(p[1][0] - p[0][0], p[1][2] - p[0][2]) || 1, u0 = (x + 1) / 2048, u1 = (x + w - 1) / 2048, v0 = 1 - (y + h - 1) / 852, v1 = 1 - (y + 1) / 852;
    p.forEach((q, n) => { pos.push(...q); uv.push(n === 1 || n === 2 ? u1 : u0, n > 1 ? v1 : v0); nor.push(-(p[1][2] - p[0][2]) / l, 0, (p[1][0] - p[0][0]) / l); }); idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); b.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3)); b.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2)); b.setIndex(idx);
  return new Mesh(b, new MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, side: DoubleSide }));
}

// ---------- simple houses ----------
// id: [roof, roof colour, wall colour, turned]. Roofs: gable, hip, barrel, flat. turned = the ridge runs across the longer side.
const LOOKS = {
  844520604: ["gable", 0x8a7b73], 844520605: ["gable", 0x8c9a88], 844520606: ["hip", 0x82756c], 844520607: ["gable", TEAL], 844520609: ["gable", BROWN], 844520610: ["gable", 0x6d9490], 844520611: ["gable", 0x6f655f], 844520603: ["gable", 0x8b6f63], 844520601: ["gable", 0x5d7073], 844520602: ["gable", WHITE],
  "-88477": ["gable", 0xa5694a], "-88488": ["gable", 0x8f908c], "-88493": ["gable", 0x857b70], "-82672": ["gable", 0x7d716a],
  823465322: ["gable", 0x5e8f83], 823465323: ["gable", 0x4f7f72], 823465324: ["gable", WHITE], 982814267: ["barrel", 0xc9cdcd], 982814266: ["flat", WHITE, WHITE], 982814265: ["flat", 0x39424f, WHITE], "-89591": ["gable", WHITE], "-89592": ["gable", WHITE], "-89594": ["gable", WHITE], "-89595": ["gable", WHITE], 822791380: ["gable", 0x6b6c69],
  550145416: ["gable", 0x8d979c], 550145417: ["gable", 0xc5beb0], 550145418: ["gable", 0xb9bfb0], 550145419: ["gable", 0xd8cfbf], 550145420: ["gable", 0xe0d8c8], 550145421: ["gable", 0xb9bbb7], 260322245: ["gable", 0xd9d0bf], 550145415: ["hip", 0xd9d3c6],
  96777096: ["gable", 0x5e6063], 96777098: ["gable", 0x77736c], 96777100: ["gable", 0x77736c], 822791315: ["flat", 0x4f5352, 0x5c6260], 822791316: ["flat", 0x4f5352, 0x5c6260], "-93352": ["flat", 0xa59a88], 385426191: ["hip", 0x5b5566],
  552084496: ["gable", 0x7d736b], 552084497: ["gable", 0x857a70], 552084510: ["flat", TILE], 822791313: ["flat", TILE], 822791314: ["flat", TILE], 822791297: ["gable", TILE], 822791298: ["gable", TILE], 822791307: ["gable", TILE], 822791308: ["gable", TILE], 822791309: ["gable", TILE],
  714693960: ["barrel", SLATE], 714693961: ["barrel", SLATE], "-100332": ["flat", 0xdcdad4], "-105043": ["gable", 0xd6cfc2], 714694086: ["flat", 0xa7a298], 714694087: ["flat", 0xa7a298], 809133330: ["gable", 0xe6e3da], 809133331: ["gable", 0x9a9d9c], "-100333": ["flat", 0x6e6c68],
  "-98726": ["gable", 0x7d9a85], "-98725": ["gable", 0x8f9492], 786472507: ["gable", 0x8c5f52], 823465318: ["gable", 0x6d655e], 823465319: ["gable", 0x7b7068], 878220677: ["gable", 0xa9aaa6, WHITE],
};
// Drawn by hand further down, or part of the terminal: none of them may stand there a second time as a block.
const DRAWN = new Set([58309446, 786472126, 377698102, 377698105, 377698106, 787863884, 787863885, 787863887, 878220676, 5313879460, 0, 823465317, 550157947, 550156392, 106083757, 789187360, 96775230, 125662879, 125662880, 844520592, 844520593, 844520594, 844520595, 844520599, 385426184, 385426187, 385426188, 550163296, 550163297, 844520608, 878220773, 823465328, 982814268, -89558, -89590, -89596, 550157945]);

// Small houses on the airport's ground that OpenStreetMap does not have: [outline, height, roof, its colour, the walls']. The page takes the plain houses of the city map away
// there, so these would be missing. The outlines are the city map's own (NOTICE.md), but the first two and the last two were set by eye. Each of them was found on an aerial
// picture, and houses of the city map that no picture shows are not here. The heights are guesses, but for the one of 2.5 m.
const MORE = [
  [[[-1939, 1916.6], [-1930.6, 1911.4], [-1927.4, 1916.5], [-1935.8, 1921.7]], 5, "gable", 0x7f9196, WHITE], [[[-1935.8, 1921.7], [-1927.4, 1916.5], [-1921.2, 1926.4], [-1929.6, 1931.6]], 5.6, "gable", 0xe9e7e0, WHITE],   // a white house in two parts between the shed and bridge 3
  [[[-2109.7, 746.7], [-2102.3, 743.6], [-2104.9, 737.6], [-2112.2, 740.7]], 3.2, "flat", 0x5b5e56], [[[-2103, 757.7], [-2097.3, 755.8], [-2098.8, 751.1], [-2104.5, 752.9]], 3.4, "gable", 0x55594b], [[[-2054, 1646.5], [-2047.4, 1646.1], [-2047.8, 1638.6], [-2054.4, 1638.9]], 3.6, "flat", 0x4d524f],
  [[[-1923.7, 2998.5], [-1928.3, 2997.1], [-1930.1, 3003], [-1925.5, 3004.4]], 2.5, "gable", 0xb4beb6], [[[-1940.4, 3000.3], [-1935.1, 3002.5], [-1930.3, 2991.2], [-1935.6, 2989]], 3.6, "gable", 0x6d6961], [[[-1923.1, 2951.9], [-1912, 2937.4], [-1915.2, 2934.9], [-1926.3, 2949.5]], 3.4, "gable", 0x9b9e9d],
  [[[-2662.5, 3265.5], [-2657.3, 3265.3], [-2657.4, 3261.2], [-2662.6, 3261.4]], 3, "gable", 0x43564a], [[[-2580.4, 4201.6], [-2573.8, 4202], [-2573.4, 4196.6], [-2580, 4196.1]], 3.4, "flat", 0x5a5149],
  [[[-1990.8, 3169.4], [-1983.2, 3172.1], [-1981.6, 3167.5], [-1989.2, 3164.8]], 3.6, "flat", 0xefede6, WHITE],   // the hut beside the radar tower. The city map makes it 15 m high: there the height of the tower was measured
  [[[-1812.4, 2434.3], [-1809.6, 2434.3], [-1809.6, 2441.2], [-1812.4, 2441.2]], 2.8, "awning", 0x5f8f80],
];

// The corners of a four-sided outline in the order: along the ridge first. Then walls, and a roof whose middle height is the known height.
function house(k, p, h, [roof = "gable", top = 0xb9b2a6, wall = CREAM, turned = false] = [], { rise, over = 0.45, base = 0 } = {}) {
  if (roof === "flat" || p.length !== 4) return k.prism(p, base, h, wall, top);
  const d = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), long = d(p[0], p[1]) >= d(p[1], p[2]) !== turned, [a, b, c, e] = long ? p : [p[1], p[2], p[3], p[0]], L = d(a, b), W = d(b, c), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [(c[0] - b[0]) / W, (c[1] - b[1]) / W];
  const up = rise ?? Math.min(2.8, W * 0.17), low = h - up / 2, at = (s, t, y) => [a[0] + u[0] * s + v[0] * t, y, a[1] + u[1] * s + v[1] * t];
  k.loft([a, b, c, e], base, [a, b, c, e], low, wall);
  if (roof === "hip") { const m = Math.min(W, L) / 2 + over; for (const [t0, t1] of [[-over, W / 2], [W + over, W / 2]]) k.face(k.vary(top, t0, 0.05), at(-over, t0, low), at(L + over, t0, low), at(L + over - m, t1, low + up), at(m - over, t1, low + up)); for (const [s, r] of [[-over, m - over], [L + over, L + over - m]]) k.face(k.vary(top, s + 1, 0.05), at(s, -over, low), at(s, W + over, low), at(r, W / 2, low + up)); return; }
  const n = roof === "barrel" ? 8 : 2, curve = (i) => (roof === "barrel" ? [W / 2 - (W / 2 + over) * Math.cos((i / n) * Math.PI), low + up * Math.sin((i / n) * Math.PI)] : [i === 1 ? W / 2 : i ? W + over : -over, low + (i === 1 ? up : 0)]);
  for (let i = 0; i < n; i++) { const [t0, y0] = curve(i), [t1, y1] = curve(i + 1); k.face(k.vary(top, i + a[0], 0.04), at(-over, t0, y0), at(L + over, t0, y0), at(L + over, t1, y1), at(-over, t1, y1)); }
  for (const s of [0, L]) { const line = []; for (let i = 0; i <= n; i++) { const [t, y] = curve(i); line.push(at(s, Math.max(0, Math.min(W, t)), y - 0.02)); } k.face(wall, ...line); }
}

// ---------- the towers ----------
function towers(k) {
  // The control tower in use: five white storeys, every floor a slab that stands out; bands of three windows and balconies take turns, on each side the other way
  // round. Over the last balcony a band of red and white panels, a glass cab that leans outwards, a wide flat roof. Its shadow gives 22 to 23 m, two photographs 24 to 26 m; 24.5 m is drawn.
  k.turn(-2041.6, 1838.2, 0, () => {
    const sq = (r) => [[-r, -r], [r, -r], [r, r], [-r, r]], B = 3.5, sides = (r) => { const p = sq(r); return p.map((q, i) => [q, p[(i + 1) % 4]]); };
    for (let f = 0; f < 5; f++) {
      const y = 2.4 + f * 3.25; k.loft(sq(4.2), y, sq(4.2), y + 0.6, 0xe6e4dd); k.face(0xd9d6cd, ...sq(4.2).map(([x, z]) => [x, y + 0.6, z])); k.face(SHADE, ...sq(4.2).map(([x, z]) => [x, y, z]));
      sides(B).forEach(([p, q], i) => {
        const t = [(q[0] - p[0]) / (2 * B), (q[1] - p[1]) / (2 * B)], open = (f + i) % 2 === 0;
        if (open) { k.wall(p, q, y + 0.6, y + 0.9, WHITE); k.windows(p, q, y + 0.9, y + 2.9, 1, { cols: 4, rows: 1, post: 1.6, bar: 0.1 }); k.wall(p, q, y + 2.9, y + 3.25, WHITE);
          const n = [t[1], -t[0]], o = (a, b) => [p[0] + t[0] * a + n[0] * b, p[1] + t[1] * a + n[1] * b]; k.stripes(o(0.3, 0.62), o(2 * B - 0.3, 0.62), y + 0.6, y + 1.55, 21, WHITE, 0xc9c8c2); k.turn(0, 0, 0, () => { const [ax, az] = o(5.4, 0.3); k.box(ax - 0.35, ax + 0.35, y + 0.6, y + 1.3, az - 0.35, az + 0.35, 0xd8d8d2); }); }
        else { k.wall(p, q, y + 0.6, y + 1.35, WHITE); k.windows(p, q, y + 1.35, y + 2.85, 3, { cols: 2, rows: 1, post: 0.7, bar: 0.08 }); k.wall(p, q, y + 2.85, y + 3.25, WHITE); }
      });
    }
    k.loft(sq(B), 0, sq(B), 2.4, WHITE);   // bushes hide the ground floor in every picture: a plain wall
    k.loft(sq(4.4), 18.6, sq(4.4), 19.15, 0xe6e4dd); k.face(0xd9d6cd, ...sq(4.4).map(([x, z]) => [x, 19.15, z])); k.face(SHADE, ...sq(4.4).map(([x, z]) => [x, 18.6, z]));
    for (const [p, q] of sides(4.3)) { for (const y of [19.6, 20.1]) k.beam([p[0], y, p[1]], [q[0], y, q[1]], 0.06, 0.06, 0x2c2f31); for (let i = 0; i < 6; i++) k.beam([p[0] + (q[0] - p[0]) * i / 6, 19.15, p[1] + (q[1] - p[1]) * i / 6], [p[0] + (q[0] - p[0]) * i / 6, 20.1, p[1] + (q[1] - p[1]) * i / 6], 0.05, 0.05, 0x2c2f31); }
    for (const [p, q] of sides(3.45)) { const at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; for (let i = 0; i < 9; i++) k.wall(at(i / 9), at((i + 1) / 9), 19.15, 21.1, i % 2 ? 0xa81f2b : WHITE); }
    sides(1).forEach(([p, q]) => { const at = (t, y) => { const r = 3.5 + ((y - 21.1) / 2.3) * 0.85; return [(p[0] + (q[0] - p[0]) * t) * r, y, (p[1] + (q[1] - p[1]) * t) * r]; }; for (let i = 0; i < 3; i++) { k.face(k.vary(0x1d282e, i + p[0], 0.2), at(i / 3 + 0.015, 21.1), at((i + 1) / 3 - 0.015, 21.1), at((i + 1) / 3 - 0.015, 23.4), at(i / 3 + 0.015, 23.4)); } for (let i = 0; i < 4; i++) { const u = Math.max(0, i / 3 - 0.015), v = Math.min(1, i / 3 + 0.015); k.face(0xd6d8d6, at(u, 21.1), at(v, 21.1), at(v, 23.4), at(u, 23.4)); } });
    k.loft(sq(4.3), 23.35, sq(5.4), 23.95, 0xd3d1ca); k.loft(sq(5.4), 23.95, sq(5.4), 24.5, WHITE); k.face(0xd0cec6, ...sq(5.4).map(([x, z]) => [x, 24.5, z]));
    for (const [x, z, y] of [[-4.2, -4.4, 26.4], [4.4, -4.2, 26], [-4.4, 3.8, 26.2], [4.2, 4.4, 26.6], [-2.6, 1.2, 27], [2.8, -1.4, 26.8], [1.4, 3.2, 26.4]]) k.tube(x, z, 0.05, 24.5, 0.04, y, 4, 0xc8cccc); k.box(-3.4, -2.6, 24.5, 25.6, -2.6, -1.8, WHITE); k.tube(2.9, 2.3, 0.45, 24.5, 0.4, 25.4, 8, 0xd8592c, 0xd8592c); k.beam([-4.3, 26, -3], [-1.2, 26, -3], 0.08, 0.08, STEEL);
    for (let i = 0; i < 6; i++) k.tube(0.3, 0.2, 0.17 - i * 0.02, 24.5 + i * 0.95, 0.15 - i * 0.02, 25.45 + i * 0.95, 4, i % 2 ? WHITE : RED);   // the whip in red and white
  });
  k.box(-2048.9, -2048.75, 1.4, 3.1, 1843.6, 1850.4, 0x1668a4); k.sign("aerothai", [-2049, 1843.6], [-2049, 1850.4], 1.4, 3.1); for (const z of [1843.6, 1850.4]) k.box(-2049.1, -2048.6, 0, 3.4, z - 0.25, z + 0.25, WHITE);

  // The new tower beside it: a bare concrete shell since the works stopped. Its height is not settled: 43 m by its shadow, 48 to 50 m by a photograph; 47 m is drawn.
  k.box(-1964.7, -1936, 0, 11.6, 1837, 1858, 0xa39e95, 0xb3ab9c); k.rim([[-1964.7, 1837], [-1936, 1837], [-1936, 1858], [-1964.7, 1858]], 11.6, 12.3, 0.4, 0xc4beb2);
  for (let f = 0; f < 3; f++) { k.windows([-1964.75, 1837.4], [-1964.75, 1857.6], 1.2 + f * 3.8, 3.2 + f * 3.8, 5, { cols: 1, post: 1.8, glass: 0x33383b, frame: 0xa39e95 }); k.windows([-1964.3, 1858.05], [-1936.4, 1858.05], 1.2 + f * 3.8, 3.2 + f * 3.8, 7, { cols: 1, post: 1.8, glass: 0x33383b, frame: 0xa39e95 }); }
  k.turn(-1956, 1846, 0, () => {
    const drum = (r0, y0, r1, y1, hex, top) => k.tube(0, 0, r0, y0, r1, y1, 20, hex, top), legs = (n, r0, y0, r1, y1, w, hex) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; k.beam([r0 * Math.cos(a), y0, r0 * Math.sin(a)], [r1 * Math.cos(a), y1, r1 * Math.sin(a)], w, w, hex); } };
    drum(3.9, 0, 3.9, 31, CONCRETE); drum(4.5, 24, 4.5, 24.7, 0x8c877f, 0x8c877f); legs(8, 4.3, 24.5, 7.1, 30.2, 0.5, 0x8f8b83);
    drum(7.3, 30, 7.5, 31.2, 0x7c7873, 0x55534f); k.tube(0, 0, 7.4, 31.2, 10.1, 36.2, 20, 0x3a3b3d); legs(20, 7.5, 31.2, 10.25, 36.2, 0.22, 0x6b6a67); drum(10.2, 36.2, 10.2, 36.8, 0x5d4a44, 0x6f6b64);
    drum(3.2, 36.8, 3.2, 40.4, 0x87827a); legs(10, 6.4, 36.8, 7.2, 40.2, 0.4, 0x8f8b83); drum(7.6, 40.2, 7.7, 41.7, 0x8b867d, 0x8b867d); legs(10, 6.2, 41.7, 7.4, 44, 0.4, 0x8f8b83); drum(3, 41.7, 3, 44, 0x87827a); drum(7.8, 43.9, 8, 47, 0xb0aca3, 0xb5a998);
  });
  { const x0 = -1931.5, x1 = -1912.5, m = -1922, z0 = 1819, z1 = 1852.6, w0 = -1930, w1 = -1914;   // its office: two blue-grey roofs whose gables lean out over the walls
    k.box(w0, w1, 0, 20.6, z0 + 1, z1 - 1, 0xc9c6be); for (let f = 0; f < 5; f++) for (const x of [w0 - 0.05, w1 + 0.05]) k.windows([x, z0 + 1.4], [x, z1 - 1.4], 1.4 + f * 4, 3.4 + f * 4, 7, { cols: 2, post: 1.4, glass: 0x3b474e, frame: 0xc9c6be });
    for (const [x, t] of [[x0, 0], [x1, 1]]) k.face(k.vary(SLATE, t, 0.07), [x, 20.6, z0], [m, 26, z0 - 3.2], [m, 26, z1 + 3.2], [x, 20.6, z1]); for (const [z, o] of [[z0, z0 - 3.2], [z1, z1 + 3.2]]) { k.face(0x4e565a, [w0, 20.6, z + (z === z0 ? 1 : -1)], [w1, 20.6, z + (z === z0 ? 1 : -1)], [m, 25.3, z + (z === z0 ? 0.4 : -0.4)]); for (const x of [x0, x1]) k.beam([x, 20.5, z], [m, 26, o], 0.35, 0.7, 0xe3e3df); } }

  // The radar tower: a pinkish shaft with white stairs round it, a white eight-sided head that flares out, the red antenna on its platform.
  k.turn(-1978, 3159.6, 0, () => {
    const oct = (r) => k.ngon(0, 0, r / Math.cos(Math.PI / 8), 8, Math.PI / 8); k.loft(oct(2.1), 0, oct(2.1), 21.6, 0xbf9f94); k.loft(oct(4.7), 21.4, oct(5.1), 23.2, WHITE); k.loft(oct(5.15), 23.2, oct(5.55), 24.6, 0x33373a); k.loft(oct(5.6), 24.6, oct(5.9), 25.6, WHITE); k.loft(oct(5.9), 25.6, oct(5.6), 27, WHITE); k.flat(oct(5.6), 27, 0xcfcdc6); k.flat(oct(4.7), 21.4, SHADE);
    for (let i = 0; i < 6; i++) { const y = 0.2 + i * 3.5, s = i % 2 ? 1 : -1; k.beam([-2.6 * s, y, 2.75], [2.6 * s, y + 3.2, 2.75], 1, 0.22, WHITE); k.box(2.3 * s - 0.7, 2.3 * s + 0.7, y + 3.05, y + 3.25, 2.1, 3.3, WHITE); }
    const o = 0xc6402b; k.box(-3.3, 3.3, 28.9, 29.1, -1.9, 1.9, o); for (const [x, z] of [[-1.4, -1.2], [1.4, -1.2], [-1.4, 1.2], [1.4, 1.2]]) k.beam([x, 27, z], [x, 28.9, z], 0.22, 0.22, o); for (const z of [-1.9, 1.9]) k.beam([-3.3, 30, z], [3.3, 30, z], 0.07, 0.07, o); for (const x of [-3.3, 3.3]) for (const z of [-1.9, 0, 1.9]) k.beam([x, 29.1, z], [x, 30, z], 0.07, 0.07, o);
    k.box(-0.4, 0.4, 29.1, 30.4, -0.4, 0.4, STEEL); k.box(-1.2, 1.2, 30.4, 32.6, -0.35, 0.35, o); k.tube(-3.4, -1.9, 0.08, 27, 0.05, 34, 4, WHITE);
  });

  // The weather tower: ten-sided, a balcony with a red and white zigzag, a red roof ring, a white dome for the weather radar.
  k.turn(-1750, 1877.2, 0, () => {
    k.tube(0, 0, 3.7, 0, 3.7, 20.4, 10, 0xe2dccd); const at = (a) => [3.75 * Math.sin(a), -3.75 * Math.cos(a)]; for (let f = 0; f < 5; f++) for (let i = 0; i < 10; i += 1) if ((i + f) % 2 === 0 || f === 4) { const a = ((i + 0.28) / 10) * 2 * Math.PI, b = ((i + 0.72) / 10) * 2 * Math.PI; k.wall(at(a), at(b), 2.6 + f * 3.45, 4.3 + f * 3.45, 0x3a4a50); }
    k.tube(0, 0, 3.7, 20.2, 4.5, 20.6, 10, SHADE); const r = k.ngon(0, 0, 4.5, 20); for (let i = 0; i < 20; i++) k.wall(r[i], r[(i + 1) % 20], 20.6, 21.9, i % 2 ? 0xc85a5e : WHITE);
    k.tube(0, 0, 3.1, 20.6, 3.2, 24.6, 10, 0x9fb0b5); k.tube(0, 0, 3.2, 24.4, 5.1, 24.8, 10, SHADE); k.tube(0, 0, 5.1, 24.8, 5.1, 26.4, 10, 0xcf5a4c); k.tube(0, 0, 5.1, 26.4, 1.9, 27, 10, 0xd98a7c, 0xe5e2da); for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 6, b = ((i + 1) * Math.PI) / 6; k.tube(0, 0, 1.9 * Math.cos(a), 27 + 2.3 * Math.sin(a), Math.max(0.02, 1.9 * Math.cos(b)), 27 + 2.3 * Math.sin(b), 12, 0xf6f6f2); }
  });

  // Two water tanks: the chequered ball on a striped pole that every approach photograph shows, and the one on legs with a red and white cap east of the airport road.
  for (let i = 0; i < 9; i++) k.tube(-1876, 1732, 0.85, i * 2.45, 0.85, (i + 1) * 2.45, 10, i % 2 ? RED : WHITE);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++) { const at = (a, b) => [-1876 + 2.95 * Math.sin((a / 6) * Math.PI) * Math.sin((b / 6) * Math.PI), 24.6 - 2.95 * Math.cos((a / 6) * Math.PI), 1732 - 2.95 * Math.sin((a / 6) * Math.PI) * Math.cos((b / 6) * Math.PI)]; k.face((i + j) % 2 ? RED : WHITE, at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)); }
  for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [1.8, 1.8], [-1.8, 1.8]]) k.beam([-1754 + x * 1.25, 0, 2149 + z * 1.25], [-1754 + x, 16, 2149 + z], 0.3, 0.3, 0xd8d6d0); for (const y of [5, 10.5]) for (const s of [-1, 1]) { k.beam([-1756, y, 2149 + s * 2], [-1752, y, 2149 + s * 2], 0.15, 0.15, 0xd8d6d0); k.beam([-1754 + s * 2, y, 2147], [-1754 + s * 2, y, 2151], 0.15, 0.15, 0xd8d6d0); }
  k.tube(-1754, 2149, 1.4, 15.8, 2.8, 17, 12, 0xe4e2dc); k.tube(-1754, 2149, 2.8, 17, 2.8, 19.4, 12, WHITE); { const r = k.ngon(-1754, 2149, 2.9, 24); for (let i = 0; i < 24; i++) k.face(i % 2 ? 0xc87a78 : WHITE, [r[i][0], 19.4, r[i][1]], [r[(i + 1) % 24][0], 19.4, r[(i + 1) % 24][1]], [-1754, 20.8, 2149]); }
}

// ---------- the air force side ----------
function military(k) {
  const gable = (z0, z1, x0, x1, eave, ridge, one, two) => { const m = (z0 + z1) / 2; k.face(one, [x0, eave, z0], [x1, eave, z0], [x1, ridge, m], [x0, ridge, m]); k.face(two, [x0, eave, z1], [x1, eave, z1], [x1, ridge, m], [x0, ridge, m]); };
  // The great hangar: a gable with its ridge from north to south, the middle of the roof yellow-green, both edges brown. The taxi line leads to its north end: there are the doors.
  const x0 = -2116.8, x1 = -2057.1, z0 = 1605.5, z1 = 1646.2, m = (x0 + x1) / 2, high = (x) => 9.6 + 3.9 * (1 - Math.abs(x - m) / (x1 - m));
  for (const [a, b, hex] of [[x0 - 0.6, -2111.5, BROWN], [-2111.5, m, 0xaab094], [m, -2069, 0xb1b69b], [-2069, x1 + 0.6, BROWN]]) k.face(hex, [a, high(a), z0 - 0.6], [b, high(b), z0 - 0.6], [b, high(b), z1 + 0.6], [a, high(a), z1 + 0.6]);
  for (const x of [x0, x1]) k.wall([x, z0], [x, z1], 0, 9.6, 0xb7b0a4); for (const z of [z0, z1]) k.face(0xb7b0a4, [x0, 0, z], [x0, 9.6, z], [m, 13.5, z], [x1, 9.6, z], [x1, 0, z]);
  for (let i = 0; i < 10; i++) k.wall([m - 25 + i * 5, z0 - 0.35], [m - 20 + i * 5, z0 - 0.35], 0, 8.2, i % 2 ? 0x8f989b : 0x9da6a8); k.box(m - 25.6, m + 25.6, 8.2, 8.9, z0 - 0.7, z0, 0x7d8587);
  k.box(-2133.3, x0, 0, 5.6, z0, z1, 0xa8a196, 0x81766f); for (const z of [1614, 1625, 1636.5]) k.box(-2133.4, x0, 5.6, 5.7, z - 0.4, z + 0.4, WHITE);

  // Two rows of open shelters along a taxi lane: eight gables to the west of it, ten to the east; each north slope dark brown, each south slope light.
  for (const [a, b, first, last, n, back] of [[-2068.9, -2052.6, 1382, 1529.2, 8, -2068.7], [-2029.6, -2013.9, 1364.2, 1548.5, 10, -2014.1]]) {
    const w = (last - first) / n, front = back === -2014.1 ? a : b;
    for (let i = 0; i < n; i++) { const c = first + i * w; gable(c, c + w, a, b, 4, 6.7, k.vary(0x6b625f, i, 0.06), k.vary(0xb3a99b, i, 0.06)); k.face(0x9d968b, [back, 0, c], [back, 4, c], [back, 6.6, c + w / 2], [back, 4, c + w], [back, 0, c + w]); }
    for (let i = 0; i <= n; i++) for (const t of [0.04, 0.5, 0.96]) { const x = front + (back - front) * t; k.box(x - 0.2, x + 0.2, 0, 4.1, first + i * w - 0.2, first + i * w + 0.2, 0xbdb7ab); }
    for (const z of [first, last]) k.wall([a, z], [b, z], 0, 4, 0xa69f94);
  }
  k.box(-2080, -2079.5, 0, 3, 1381, 1528.8, 0x8b867d);   // the blast wall behind them; it really stands only 10 m from the taxi line to its west

  // Three round roofs and a gable, all open to taxiway P in the west.
  const arch = (z0, z1, x0, x1, foot, rise, hex) => {
    const n = 12, at = (i) => { const a = (i / n) * Math.PI; return [foot + rise * Math.sin(a), (z0 + z1) / 2 - ((z1 - z0) / 2) * Math.cos(a)]; }, line = (x, f) => { const p = [[x, 0, z0 + f]]; for (let i = 0; i <= n; i++) { const [y, z] = at(i); p.push([x, Math.max(0, y - f), z + (z < (z0 + z1) / 2 ? f : -f)]); } p.push([x, 0, z1 - f]); return p; };
    for (let i = 0; i < n; i++) { const [y, z] = at(i), [Y, Q] = at(i + 1); k.face(k.vary(hex, i, 0.03), [x0, y, z], [x1, y, z], [x1, Y, Q], [x0, Y, Q]); } for (const z of [z0, z1]) k.wall([x0, z], [x1, z], 0, foot, hex);
    k.face(k.vary(hex, 3, 0.1), ...line(x1 - 0.2, 0)); const outer = line(x0 + 0.1, 0), inner = line(x0 + 0.1, 0.9); for (let i = 0; i < outer.length - 1; i++) k.face(k.vary(hex, 5, 0.08), outer[i], outer[i + 1], inner[i + 1], inner[i]); k.face(HOLE, ...line(x0 + 2.5, 0.9));
  };
  arch(779.8, 804.8, -2131, -2107, 2.4, 6.2, 0xb4b5b1); arch(807.3, 820.4, -2129.3, -2107.9, 2, 4, 0xcfc8ad); arch(824.3, 837.4, -2129.3, -2108, 2, 4, 0xcfc8ad);
  house(k, [[-2130.6, 839], [-2095.7, 839], [-2095.7, 860.6], [-2130.6, 860.6]], 6.2, ["gable", 0x77777a, 0xa5a199]);
  k.prism([[-2131.8, 766.6], [-2132.1, 777.6], [-2103.4, 778.4], [-2104.1, 807.5], [-2094.1, 807], [-2094, 766.9]], 0, 3.8, 0xa39e94, 0x8b8883);   // the low wing round the first of them
  gable(879.6, 919, -2106.6, -2072, 7.2, 11.4, 0x65656a, 0x6d6d70); for (const x of [-2106.2, -2072.2]) k.face(0x8f8b84, [x, 0, 879.8], [x, 7.2, 879.8], [x, 11.3, 899.3], [x, 7.2, 918.8], [x, 0, 918.8]); for (const z of [879.8, 918.8]) k.wall([-2106.2, z], [-2072, z], 0, 7.2, 0x8f8b84); k.wall([-2106.4, 885], [-2106.4, 913.5], 0, 6.4, HOLE);
  house(k, [[-2072, 881.5], [-2055.8, 881.5], [-2055.8, 918], [-2072, 918]], 6.6, ["gable", 0x737376, 0x8f8b84, true]);

  // The military air terminal of Wing 41: a green hipped roof, a white wing of two storeys with a gallery before it on the apron side, a white flat wing behind.
  house(k, [[-2039.1, 1776], [-2018.4, 1776], [-2018.4, 1828], [-2039.1, 1828]], 9.6, ["hip", 0x66867a, WHITE], { rise: 3 });
  k.box(-2047.6, -2039.1, 6.7, 7.4, 1787.6, 1828, WHITE, 0x8e9092); k.box(-2049.6, -2039.1, 3.3, 4.2, 1787.6, 1828, WHITE, 0xd8d5cc, SHADE); k.box(-2049.6, -2047.4, 6.6, 7.6, 1787.6, 1828, WHITE, 0xd8d5cc, SHADE); k.windows([-2045.6, 1788], [-2045.6, 1827.6], 4.2, 6.6, 10, { cols: 3, post: 0.5 }); k.windows([-2044.6, 1788], [-2044.6, 1827.6], 0, 3.3, 10, { cols: 3, post: 0.7 }); for (let i = 0; i <= 10; i++) k.box(-2049.5, -2049.1, 0, 6.7, 1787.7 + i * 3.99, 1788.05 + i * 3.99, WHITE); for (const z of [1787.6, 1828]) k.wall([-2047.6, z], [-2039.1, z], 0, 6.7, WHITE);
  k.sign("wing", [-2049.66, 1799], [-2049.66, 1817], 6.62, 7.6); k.box(-2018.4, -2006, 0, 5.4, 1785.7, 1828, WHITE, 0xdedcd5);
  // The flight control office: white walls set back under a wide flat roof, white fins at its south-east end.
  const base = [[-2042, 1848], [-2041.4, 1856.4], [-2023.6, 1887], [-1993, 1869.4], [-2006, 1848]]; k.prism([[-2041.4, 1831.4], [-2005.8, 1831.4], [-2006, 1848], [-2041.6, 1848]], 0, 7, WHITE, 0xd2cfc7); k.loft(base, 0, base, 3.6, 0xe9e6dd); k.loft(base, 3.6, base, 6.6, 0x4b5558);
  { const wide = [[-2043.4, 1847.6], [-2042.6, 1857], [-2024.2, 1888.8], [-1991, 1869.7], [-2005, 1847.6]]; k.prism(wide, 6.6, 7.7, WHITE, 0x7f786f); k.flat(wide, 6.6, SHADE); for (let i = 0; i < 9; i++) { const t = i / 9 + 0.05, x = -2023.6 + 30.6 * t, z = 1887 - 17.6 * t; k.beam([x, 3.5, z + 0.4], [x, 6.6, z + 0.4], 0.2, 0.7, WHITE); } }
  for (const [x, z] of [[-2012, 1836.5], [-2012.4, 1841.5]]) k.turn(x, z, 0.6, () => { k.tube(0, 0, 0.15, 7, 0.15, 8, 6, STEEL); k.tube(0.3, 0, 0.2, 8, 1.7, 8.9, 12, WHITE); });   // two satellite dishes
  house(k, [[-2026, 1618.5], [-2005.1, 1618.5], [-2005.1, 1633.7], [-2026, 1633.7]], 5.4, ["gable", 0x6d9490, WHITE]); for (let i = 0; i < 4; i++) k.wall([-2024.6 + i * 5, 1618.4], [-2020.8 + i * 5, 1618.4], 0, 3.7, 0x9aa3a5);   // the air force's fire station
}

// ---------- cargo, fire station, fuel, car park, weather office ----------
function yards(k, airport) {
  // Cargo: a long low hall, the south quarter of its roof in another colour; a flat strip and green gabled entrances on the road side.
  { const x0 = -1886.6, x1 = -1856.2, m = -1870.8; for (const [a, b, one, two, h] of [[2477.5, 2549.6, 0x9896a3, 0x9f9da9, 0], [2549.6, 2574.7, 0xb4aba2, 0xb9b0a7, -0.35]]) {
      k.face(one, [x0 - 0.6, 7.9 + h, a], [m, 10.6 + h, a], [m, 10.6 + h, b], [x0 - 0.6, 7.9 + h, b]); k.face(two, [x1 + 0.6, 7.9 + h, a], [m, 10.6 + h, a], [m, 10.6 + h, b], [x1 + 0.6, 7.9 + h, b]); for (const z of [a, b]) k.face(CREAM, [x0, 0, z], [x0, 7.9 + h, z], [m, 10.5 + h, z], [x1, 7.9 + h, z], [x1, 0, z]); for (const x of [x0, x1]) k.wall([x, a], [x, b], 0, 7.9 + h, 0xdcd6c8); }
    for (let i = 0; i < 12; i++) k.wall([x0 - 0.06, 2480 + i * 7.9], [x0 - 0.06, 2485 + i * 7.9], 0, 4.4, i % 3 ? 0x8d979b : HOLE); k.box(-1891, x0, 5, 5.35, 2478, 2574.5, 0x9896a3, 0xa6a4b0, SHADE); for (let z = 2478.6; z < 2575; z += 8) k.box(-1890.8, -1890.4, 0, 5, z - 0.2, z + 0.2, WHITE);
    k.box(x1, -1846.8, 0, 5, 2478, 2574.5, CREAM, 0xc3bdb1); k.box(-1884, -1862, 0, 6, 2470, 2477.5, CREAM, 0xc9c2b5); for (const z of [2473.5, 2504.5, 2511.6, 2518.7, 2525.8, 2571]) { const w = 3.5; for (const s of [-1, 1]) k.face(k.vary(0x4f7a63, s + z, 0.08), [-1847.4, 7, z], [-1840.6, 7, z], [-1841.8, 4.4, z + s * w], [-1847.4, 4.4, z + s * w]); k.face(0xe9e6dc, [-1842, 4.4, z - w], [-1842, 4.4, z + w], [-1841, 6.8, z]); for (const s of [-1, 1]) k.tube(-1842.2, z + s * (w - 0.3), 0.2, 0, 0.2, 4.4, 6, WHITE); } }
  // The airport's own fire station: its doors look west, on an apron of its own. How many doors there are and their colour are guesses: grey ones here.
  k.box(-1903.8, -1888.4, 0, 7.4, 2816.2, 2860.8, WHITE, 0xd5d1c6); k.box(-1905.2, -1903.8, 5.5, 5.8, 2816.2, 2860.8, 0xd9d5ca, 0xd5d1c6, SHADE); for (let i = 0; i < 8; i++) { k.wall([-1903.9, 2817.2 + i * 5.5], [-1903.9, 2821.6 + i * 5.5], 0, 4.8, 0x97a0a3); for (const y of [1.5, 3]) k.box(-1904, -1903.9, y, y + 0.12, 2817.2 + i * 5.5, 2821.6 + i * 5.5, 0x6f7779); }
  k.box(-1888.4, -1877, 0, 5.6, 2810.6, 2860.6, CREAM, 0xdedad0); house(k, [[-1933.5, 2859.1], [-1914.2, 2859.1], [-1914.2, 2874.4], [-1933.5, 2874.4]], 6.4, ["gable", 0xe4e1d6]); k.box(-1944.6, -1933.5, 0, 5, 2859.6, 2874, 0x8d8a83, 0x6d6c69);
  // Fuel: five tanks for jet fuel (2.55 million litres by the AIP) inside a low wall, a white one by the road, a long silver roof over the tankers.
  const tank = (x, z, r, h, hex, top) => { k.tube(x, z, r, 0, r, h, 20, hex); k.tube(x, z, r, h, 0.4, h + 0.55, 20, top, top); for (let i = 0; i < 9; i++) k.beam([x + (r + 0.35) * Math.cos(i * 0.32), (i * h) / 9, z + (r + 0.35) * Math.sin(i * 0.32)], [x + (r + 0.35) * Math.cos((i + 1) * 0.32), ((i + 1) * h) / 9, z + (r + 0.35) * Math.sin((i + 1) * 0.32)], 0.6, 0.12, STEEL); };
  for (const t of airport.tanks) tank(t.at[0], t.at[1], t.r, t.h, 0x9dbab4, 0xb4cdc6); tank(-1653.4, 1833.6, 4.8, 6.6, 0xe6e4dd, WHITE);
  { const wall = [[-1713.2, 1846], [-1717, 1849], [-1717.2, 1856], [-1711.5, 1862], [-1711.5, 1870], [-1703.5, 1877.5], [-1693, 1877.6], [-1686.5, 1861], [-1689.5, 1850]]; for (let i = 0; i < wall.length - 1; i++) k.beam([wall[i][0], 0.6, wall[i][1]], [wall[i + 1][0], 0.6, wall[i + 1][1]], 0.3, 1.2, 0xdedbd2); }
  house(k, [[-1691.9, 1879.3], [-1686, 1882.2], [-1670.4, 1850.6], [-1676.4, 1847.7]], 5, ["barrel", 0xc3c8c9, 0xb9bdbd], { rise: 3 });
  k.box(-1722.8, -1712.9, 5, 5.5, 1818.8, 1847.2, 0xb9c0ba, 0x8d9a93, SHADE); k.box(-1723.2, -1717.6, 5, 5.5, 1847.2, 1851.5, 0xb9c0ba, 0x8d9a93, SHADE); for (const x of [-1721.8, -1713.9]) for (let z = 1820; z < 1848; z += 6.6) k.box(x - 0.2, x + 0.2, 0, 5, z - 0.2, z + 0.2, WHITE);
  // The car park building, nine decks: 29 m to the roof, 33 m at its head, measured in the photograph from taxiway P.
  { const x0 = -1687.4, x1 = -1655.5, z0 = 2291.1, z1 = 2411.5, P = 0xd8d2c4, D = 0x8b8b87; k.box(x0 + 0.1, x1 - 0.1, 0, 29, z0 + 0.1, z1 - 0.1, D, 0xcabfb2);
    for (const [p, q, n] of [[[x0, 2318], [x0, z1], 12], [[x1, z0], [x1, z1], 15], [[x0, z1], [x1, z1], 4]]) { k.wall(p, q, 0, 0.9, P); for (let f = 0; f < 9; f++) { const y = 0.9 + f * 3.1; k.windows(p, q, y, y + 1.9, n, { cols: 1, post: 2.6, glass: 0x4c4f50, frame: k.vary(P, f, 0.03) }); k.wall(p, q, y + 1.9, y + 3.1, P); } k.wall(p, q, 28.8, 29.6, P); }
    k.wall([x0, z0], [x1, z0], 0, 29.4, 0x2d3740); k.windows([x0 + 0.5, z0 - 0.05], [x1 - 0.5, z0 - 0.05], 2, 28.4, 8, { cols: 1, rows: 8, post: 0.4, glass: 0x26323c, frame: 0x4b565e }); k.wall([x0, z0], [x0, 2298.6], 0, 29.4, P);
    k.box(x0 - 0.5, -1678, 0, 33.2, 2298.6, 2317.6, 0xe6dfcf, 0xd0c8ba); k.wall([x0 - 0.55, 2304.5], [x0 - 0.55, 2316.8], 12, 29.3, 0xa6a69f); k.sign("parking", [x0 - 0.65, 2300.6], [x0 - 0.65, 2315.8], 30.6, 32.1); for (const [x, z] of [[-1672, 2331], [-1672, 2372]]) { k.box(x - 5, x + 5, 29, 31.4, z - 5, z + 5, 0xbdb8ac, 0xb3ac9b); k.box(x - 2, x + 2, 31.4, 32.8, z - 2, z + 2, 0x8f9391); }
    k.box(-1696, x0, 3.2, 3.6, 2316, 2323, WHITE, 0xf0ede6, SHADE); }
  // The weather office: a long grey hipped roof on white walls.
  k.prism(airport.buildings.find((b) => b.id === 982814268)?.p ?? [], 0, 4.3, WHITE, 0xc9c6bd); house(k, [[-1755.6, 1824.4], [-1746.2, 1824.4], [-1746.2, 1872.2], [-1755.6, 1872.2]], 5.6, ["hip", 0x8d8d88, WHITE], { rise: 2.2 });
  // The shed for ground equipment: a broad low gable on white columns, open to the apron.
  { const [N, E, S, W] = [[-1956.1, 1867.3], [-1945.8, 1883.8], [-1972.2, 1900], [-1982.5, 1883.5]]; k.turn(N[0], N[1], Math.atan2(W[1] - N[1], W[0] - N[0]), () => { const L = Math.hypot(W[0] - N[0], W[1] - N[1]), D = Math.hypot(E[0] - N[0], E[1] - N[1]);   // along the back wall, then towards the apron
      for (const [a, b, t] of [[-0.6, L / 2, 0], [L / 2, L + 0.6, 1]]) k.face(k.vary(0xbdb6ac, t, 0.05), [a, t ? 8.9 : 6.5, -0.6 - 0 * D], [b, t ? 6.5 : 8.9, -0.6], [b, t ? 6.5 : 8.9, -D - 0.6], [a, t ? 8.9 : 6.5, -D - 0.6]);
      k.face(0xd9d6cd, [0, 0, 0], [L, 0, 0], [L, 6.5, 0], [L / 2, 8.8, 0], [0, 6.5, 0]); for (const u of [0, L]) k.wall([u, 0], [u, -D], 0, 6.5, 0xdedbd3); for (const u of [0.3, L * 0.25, L * 0.5, L * 0.75, L - 0.3]) k.tube(u, -D + 0.3, 0.3, 0, 0.3, 6.5 + 2.3 * (1 - Math.abs(u - L / 2) / (L / 2)), 8, WHITE); k.face(0xe9e6de, [0, 6.4, -D - 0.55], [L / 2, 8.8, -D - 0.55], [L / 2, 8, -D - 0.55], [0, 5.6, -D - 0.55]); k.face(0xe9e6de, [L, 6.4, -D - 0.55], [L / 2, 8.8, -D - 0.55], [L / 2, 8, -D - 0.55], [L, 5.6, -D - 0.55]); }); }
  // The Doppler beacon: a disc of netting on posts, a white cabin with a ring of antennas in the middle.
  k.turn(-2600.7, 2454.4, 0, () => { k.tube(0, 0, 15.2, 4.3, 15.2, 4.55, 32, 0xc9cdce, 0xc3c8c9); for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI; k.tube(13.6 * Math.cos(a), 13.6 * Math.sin(a), 0.12, 0, 0.12, 4.3, 4, STEEL); } k.tube(0, 0, 3, 0, 3, 4.3, 8, WHITE); k.tube(0, 0, 6.9, 4.55, 6.9, 4.8, 24, WHITE); for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI; k.tube(6.7 * Math.cos(a), 6.7 * Math.sin(a), 0.22, 4.7, 0.2, 5.9, 5, WHITE, WHITE); } k.tube(0, 0, 0.9, 4.55, 0.8, 7, 8, WHITE, WHITE); });
  // Two building sites of 2026: columns stand for the new fire station; along the new cargo terminal runs a dark red hoarding.
  for (let i = 0; i < 7; i++) for (let j = 0; j < 13; j++) if ((i * 5 + j * 3) % 11) k.box(-2064.5 + i * 8.6, -2064 + i * 8.6, 0, 3.6, 2963.5 + j * 8.2, 2964 + j * 8.2, 0xa8a297); k.box(-2066, -2011, 0.05, 0.35, 2962, 3065, 0xb4ada0, 0xbdb6a8);
  k.box(-1914.5, -1914.2, 0, 2.2, 2583, 2805, 0x7d3032);
}

// ---------- navigation equipment: places and heights from the AIP (airport.aids) ----------
function aids(k, airport) {
  const pole = (x, z, h, n = 6) => { for (let i = 0; i < n; i++) k.tube(x, z, 0.16, (i * h) / n, 0.16, ((i + 1) * h) / n, 4, i % 2 ? WHITE : 0xd2552f); };
  for (const { kind, at: [x, z], h } of airport.aids ?? []) {
    if (kind === "localizer") for (let i = 0; i < 14; i++) { const X = x - 13.2 + i * 2.03; k.box(X - 0.09, X + 0.09, 0, h, z - 0.1, z + 0.1, i % 2 ? WHITE : 0xd2452f); k.box(X - 0.75, X + 0.75, h - 0.35, h, z - 0.9, z + 0.9, i % 2 ? WHITE : 0xd2452f); }   // fourteen red and white elements across the runway's line
    else if (kind === "glide path") { pole(x, z, 13, 8); for (const y of [4.2, 8.4, 12.4]) k.box(x - 0.9, x + 0.9, y, y + 0.7, z - 0.35, z + 0.1, WHITE); k.box(x - 7, x - 4, 0, 2.8, z - 1.4, z + 1.4, WHITE, 0xd8d6cf); }   // the height of its mast is a guess
    else if (kind === "LLWAS") { pole(x, z, h, 9); k.beam([x - 0.8, h, z], [x + 0.8, h, z], 0.1, 0.1, STEEL); }
    else if (kind === "windsock") { k.tube(x, z, 0.09, 0, 0.07, 6, 6, WHITE); k.tube(x + 0.35, z, 0.18, 3.4, 0.42, 6, 8, 0xe0702a); }   // the sock hangs down: no wind is claimed. Its colour is a guess
    else if (kind === "TACAN") { k.box(x - 2.2, x + 2.2, 0, 3, z - 2.2, z + 2.2, WHITE, 0xd8d6cf); k.tube(x, z, 0.8, 3, 0.8, 4.6, 10, WHITE, WHITE); }
    else if (kind === "antenna") k.tube(x, z, 0.12, 0, 0.06, h, 5, STEEL);
  }
}

// ---------- masts, fences, trees ----------
// The border is a rough line on the map and lies in a carriageway here and there. Where it runs along a road it is moved to the verge, half a metre from the edge; where it
// crosses one, it stays open: there are the gates. The city's own streets that touch it are not in airport.json, so their centre lines (OpenStreetMap) stand here: [width, points]
const STREETS = [[12, [[-2310, 4254.4], [-2298.8, 4237.5], [-2155, 4021.1]]], [6.5, [[-2413, 200.5], [-2401.5, 217.5], [-2328.7, 325.3], [-2312.2, 350.2], [-2193, 529.3], [-2167.8, 573.5], [-2160.4, 586.4], [-2137.9, 630.6], [-2128.4, 650], [-2105.8, 699.2]]], [6.5, [[-2666.9, 3292.8], [-2665.3, 3299.6], [-2667.7, 3552.7]]],
  [6.5, [[-2042.3, 3362], [-2011.7, 3392.3]]], [6.5, [[-1968.5, 3351.4], [-2007.8, 3312.7], [-2038.5, 3281.1], [-2039, 3277]]], [6.5, [[-1765.1, 2099.2], [-1777.4, 2099]]]];
const OPEN = [[-1780, 2276, -1770, 2462]];   // before the car park building the pictures show an open forecourt and no fence
function besideRoads(line, roads) {
  const out = [], pieces = []; let run = []; for (const [w, p] of [...STREETS, ...roads.map((r) => [r.w, r.p])]) for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; pieces.push({ a, l, u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], far: w / 2 + 0.5 }); }
  const seen = (r, x, z) => { const dx = x - r.a[0], dz = z - r.a[1]; return [dx * r.u[0] + dz * r.u[1], dz * r.u[0] - dx * r.u[1]]; };   // how far along a piece of road a point lies, and how far to the right of it
  const stop = () => { if (run.length > 1 && Math.hypot(run[0][0] - run.at(-1)[0], run[0][1] - run.at(-1)[1]) > 3) out.push(run); run = []; };
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], near = [];
    for (const r of pieces) {   // side: where it runs along a road, the side on which most of it lies. 0: it crosses that road
      const [s0, o0] = seen(r, ...a), [s1, o1] = seen(r, ...b); if (Math.max(s0, s1) < -r.far || Math.min(s0, s1) > r.l + r.far || Math.min(o0, o1) > r.far || Math.max(o0, o1) < -r.far) continue;
      const at = (s) => o0 + ((o1 - o0) * (Math.max(0, Math.min(r.l, s)) - s0)) / (s1 - s0 || 1); near.push([r, Math.abs(u[0] * r.u[0] + u[1] * r.u[1]) < 0.8 ? 0 : Math.sign(at(s0) + at(s1)) || 1]);
    }
    for (let j = i > 1 ? 1 : 0, n = Math.ceil(l / 1.5); j <= n; j++) {
      let x = a[0] + (u[0] * l * j) / n, z = a[1] + (u[1] * l * j) / n, free = !OPEN.some((o) => x > o[0] && z > o[1] && x < o[2] && z < o[3]);
      for (const [r, side] of near) {
        const [s, o] = seen(r, x, z), over = s < 0 ? s : s > r.l ? s - r.l : 0; if (Math.hypot(over, o) >= r.far || (!side && over)) continue;
        const more = side * Math.sqrt(r.far * r.far - over * over) - o; if (!side || Math.abs(more) > 6) free = false; else { x -= r.u[1] * more; z += r.u[0] * more; }
      }
      if (!free) { stop(); continue; }
      const [q, p] = [run.at(-1), run.at(-2)]; if (p && Math.abs((q[0] - p[0]) * (z - q[1]) - (q[1] - p[1]) * (x - q[0])) < 0.02 * Math.hypot(q[0] - p[0], q[1] - p[1]) * Math.hypot(x - q[0], z - q[1])) run[run.length - 1] = [x, z]; else run.push([x, z]);   // straight on: no new corner
    }
  }
  stop(); return out;
}
function outside(k, airport) {
  // Apron lights: grey poles with a crown of lamps, 22.3 m by the photograph. The last three in the south were read off a coarser picture; the one by the shed stands where the pole and its shadow meet on an aerial picture.
  const mast = (x, z, h = 22.3) => { k.tube(x, z, 0.34, 0, 0.17, h, 7, STEEL); k.tube(x, z, 1.15, h - 0.1, 1.15, h, 8, 0x8b9194, 0x8b9194); for (let i = 0; i < 7; i++) { const a = (i / 7) * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a); k.beam([x + 1.25 * c, h - 0.15, z + 1.25 * s], [x + 1.75 * c, h + 0.75, z + 1.75 * s], 0.7, 0.16, 0xe6e8e6); } };
  for (const [x, z] of [[-1940.6, 1943.1], [-1995.6, 1886.6], ...[2011.3, 2083.8, 2156.3, 2228.5, 2301, 2373, 2445.5, 2516.3, 2570].map((z) => [-1926.6, z]), ...[2629, 2678.6, 2729].map((z) => [-1927.2, z])]) mast(x, z);
  for (const [x, z] of [[-1827.4, 2016.3], [-1823.5, 2161.7]]) mast(x, z, 15);   // two at the edge of the car park
  // The border: netting on posts, or a wall
  for (const f of airport.fence) for (const line of besideRoads(f.p, airport.roads)) for (let i = 0; i < line.length - 1; i++) {
    const p = line[i], q = line[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.5) continue;
    if (f.wall) { k.beam([p[0], 1.2, p[1]], [q[0], 1.2, q[1]], 0.25, 2.4, 0xcfc9bc); continue; }
    k.sign("mesh", p, q, 0, 2.3); const n = Math.max(1, Math.round(l / 12)); for (let j = 0; j < n; j++) { const x = p[0] + ((q[0] - p[0]) * j) / n, z = p[1] + ((q[1] - p[1]) * j) / n; k.wall([x - 0.09, z], [x + 0.09, z], 0, 2.7, 0xb9bdbd); k.wall([x, z - 0.09], [x, z + 0.09], 0, 2.7, 0xb9bdbd); }
  }
  // Trees, placed by eye after the aerial picture: [x, z, radius of the crown]. A wide crown is made of several lumps.
  const T = (1 + Math.sqrt(5)) / 2, V = [[-1, T, 0], [1, T, 0], [-1, -T, 0], [1, -T, 0], [0, -1, T], [0, 1, T], [0, -1, -T], [0, 1, -T], [T, 0, -1], [T, 0, 1], [-T, 0, -1], [-T, 0, 1]].map((v) => v.map((n) => n / Math.hypot(1, T))), F = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  const lump = (x, y, z, r, h, hex, seed) => { const at = V.map((v, i) => { const f = 0.86 + 0.28 * Math.abs((Math.sin(seed * 7.13 + i * 3.7) * 9301.7) % 1); return [x + v[0] * r * f, y + v[1] * h * f, z + v[2] * r * f]; }); for (let i = 0; i < 60; i += 3) { const [a, b, c] = [at[F[i]], at[F[i + 1]], at[F[i + 2]]]; k.face(k.vary(hex, seed + i, 0.1), a, b, c); } };
  const GREENS = [0x55794f, 0x5f8252, 0x4c7249, 0x6b8a55], tree = (x, z, r, i) => {
    const hex = GREENS[i % 4], h = r < 3 ? 1.9 : 1.6 + r * 0.42; k.tube(x, z, 0.1 + r * 0.04, 0, 0.08 + r * 0.03, h, 5, 0x6a5746);
    if (r < 6) return lump(x, h + r * 0.55, z, r, r * 0.95, hex, x + z);
    lump(x, h + r * 0.62, z, r * 0.72, r * 0.56, hex, x + z); for (let j = 0; j < 4; j++) { const a = j * 1.57 + (x % 3); lump(x + Math.cos(a) * r * 0.52, h + r * (0.32 + 0.07 * (j % 2)), z + Math.sin(a) * r * 0.52, r * 0.58, r * 0.5, GREENS[(i + j) % 4], x + z + j); }
  };
  const list = [[-1972.5, 1818.5, 14], [-1984, 1834.5, 7.5], [-1968, 1777.4, 10.5], [-1985.8, 1755, 8], [-2040.5, 1768, 7], [-2045, 1783, 4.5], [-2008.5, 1782, 4.5], [-2008.5, 1760, 5], [-1988.7, 1771.7, 4.5], [-1984, 1861.7, 7], [-1967, 1862.5, 5], [-2020.7, 1890.7, 3], [-2047, 1850, 3], [-2046.3, 1858.5, 2.4], [-1952.8, 1764.3, 6], [-1925.5, 1784.5, 5], [-1906.7, 1768, 7], [-1898, 1781, 9], [-1890, 1747.5, 10], [-1892, 1738, 11], [-1924, 1713.6, 10], [-1879, 1710, 11], [-1961.7, 1745.5, 7], [-1992, 1678, 5.5], [-1990, 1655.6, 6], [-1990, 1751, 7], [-1991.9, 1526, 5.5], [-2006.5, 1557.5, 4.5], [-2022, 1585, 4.5], [-2056, 1586, 4], [-2059.7, 1687.4, 8], [-1960, 1527, 11], [-1995.7, 1350, 5], [-1997.5, 1386, 4.5], [-1997.6, 1431, 4], [-1999.5, 1487, 4], [-2052, 931.5, 6], [-2042.8, 965, 6.5], [-2022, 1047.5, 4.5], [-2018, 1075.5, 6], [-2016, 1094.5, 6], [-2010.6, 1150.5, 6.5],
    [-1770, 1830.6, 2.4], [-1770, 1839, 4.5], [-1770, 1852, 4], [-1770, 1867, 3.8], [-1770, 1880, 3.4], [-1770, 1889.5, 4.5], [-1747.5, 1905, 5], [-1757, 1912, 4.5], [-1737, 1915, 10], [-1720, 1911, 10], [-1748, 1926, 9], [-1754, 1938, 7], [-1744.5, 1951, 8], [-1669, 1865.5, 4.5], [-1704.6, 1950.4, 10], [-1714, 1965, 9], [-1687.6, 1933.5, 10], [-1674.4, 1916.7, 9], [-1661, 1900, 9], [-1768.6, 2050, 7.5], [-1766, 2103, 5], [-1757, 2103.5, 5], [-1739.4, 2094, 5.5], [-1749, 2015, 7.5], [-1686.8, 2026, 9], [-1686.8, 2042, 8], [-1686, 2060, 7], [-1703, 2142, 4], [-1734, 2196, 7], [-1722, 2201, 7], [-1771.5, 2164, 4.5], [-1772.6, 2191, 5.5],
    [-1768.6, 2369, 11], [-1745, 2392.4, 11], [-1768.6, 2422.5, 10], [-1746, 2286, 6.5], [-1717.7, 2285.5, 6], [-1705, 2286, 4], [-1771.5, 2315.6, 5], [-1730.5, 2317, 4.5], [-1725, 2377.5, 4.5], [-1740, 2416, 6.5], [-1723, 2410.5, 6], [-1720.5, 2442, 6], [-1631.7, 2338, 10], [-1631, 2361.5, 7], [-1874, 2443.3, 6], [-1789, 2448, 4.5], [-1789, 2528.6, 5], [-1789, 2556.7, 4.5],
    [-1825.7, 2826, 9], [-1808.7, 2828.6, 7], [-1844.5, 2849, 8], [-1857, 2864, 8], [-1872.8, 2883, 8], [-1884, 2903.5, 11], [-1893.5, 2917, 8], [-1812.5, 2802.4, 7], [-1788, 2767, 8], ...[2440.5, 2452, 2465, 2473, 2482, 2497, 2508, 2521, 2545, 2558.6, 2572, 2583, 2596, 2607, 2620, 2634, 2650, 2665].map((z, i) => [-1769 + (i % 3), z, 7.4 + (i % 4) * 0.6])];
  for (let z = 1270; z < 1480; z += 22) list.push([-1968 + ((z * 7) % 3), z, 6 + (z % 5) * 0.5]);   // along the road of the air base
  for (let i = 0, z = 1892; z < 2286; z += 8.4, i++) { if ((z > 2052 && z < 2067) || (z > 2166 && z < 2190) || (z > 2249 && z < 2264)) continue; if (z < 2102 || z > 2190) list.push([-1811.6, z, 1.7 + (i % 3) * 0.25]); if (z < 2275) list.push([-1793.4, z + 3, 1.7 + (i % 4) * 0.2]); if (i % 2 && z > 1945 && (z < 2208 || z > 2230)) list.push([-1783.2 + (z - 1950) * 0.005, z, 1.8]); }   // small ones between the parked cars
  for (const z of [2469, 2479.5, 2502, 2517, 2530, 2547]) list.push([-1817, z, 3.2]); for (const z of [2315, 2336, 2358]) list.push([-1808, z, 2], [-1791, z + 6, 2.2]);
  list.forEach(([x, z, r], i) => tree(x, z, r, i));
}

export function makeAirportBuildings(airport) {
  const k = heap(), group = new Group(); group.name = "airport buildings";
  makeTerminal(k, airport); towers(k); military(k); yards(k, airport); aids(k, airport); outside(k, airport);
  for (const [p, h, roof, top, wall] of MORE) if (roof === "awning") { const [a, , c] = p; k.box(a[0], c[0], h - 0.15, h, a[1], c[1], top); for (const x of [a[0] + 0.2, c[0] - 0.2]) for (const z of [a[1] + 0.2, c[1] - 0.2]) k.tube(x, z, 0.06, 0, 0.06, h, 4, STEEL); } else house(k, p, h, [roof, top, wall ?? k.vary(0xb7b0a5, p[0][0], 0.1)], { over: 0.3 });
  for (const b of airport.buildings) if (!DRAWN.has(b.id)) house(k, b.p, b.h, LOOKS[b.id] ?? [b.p.length === 4 ? "gable" : "flat", k.vary(0xb7b0a5, b.id, 0.12)]);
  // A little brighter than white: under the page's soft light the plaster would look grey beside the photographs.
  group.add(k.mesh(new MeshLambertMaterial({ vertexColors: true, side: DoubleSide, color: new Color(1.18, 1.18, 1.18) }))); const signs = lettering(k.signs); if (signs) group.add(signs);
  // For the page: where no plain house of the city map may stand, as map.without(outlines, true) takes it. The buildings of airport.json, and what is drawn here beyond them
  const round = ([x, z], r) => [[x - r, z - r], [x + r, z - r], [x + r, z + r], [x - r, z + r]];
  group.userData.outlines = [...airport.buildings.map((b) => b.p), ...MORE.map((m) => m[0]), ...airport.tanks.map((t) => round(t.at, t.r + 1)), round([-1653.4, 1833.6], 5.5), round([-1754, 2149], 3.5), round([-1876, 1732], 2)];
  return group;
}
