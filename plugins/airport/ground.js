// Chiang Mai International Airport from above: grass, pavement and paint, all flat on the ground.
// Outlines, centre lines, widths, surfaces and stands come from airport.json (tools/make-airport.py). What it does not hold stands in
// the tables here: numbers read off aerial pictures, good to about half a metre along the runway and to a metre or two on the apron, and
// off the aerodrome chart of AIP Thailand (VTCC AD 2, 24 December 2026). "By the rule" means ICAO Annex 14, not seen on a picture.
// Everything is merged into a few meshes. painted() draws without a depth test, so inside a mesh a later triangle covers an earlier one.
import { Box3, BufferGeometry, Color, Float32BufferAttribute, Object3D, ShapeUtils, Vector2, Vector3 } from "three";
export { makeLights } from "./lights.js";

// ---------- lines. A line is a list of points [x, z]; a distance across it counts to the right of somebody who walks along it
const dist = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1]; return Math.sqrt(x * x + z * z); };   // Math.hypot is several times slower, and this runs a million times
const way = (a, b) => { const l = dist(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const between = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const go = (p, u, far, right = 0) => [p[0] + u[0] * far - u[1] * right, p[1] + u[1] * far + u[0] * right];
export const lengths = (p) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + dist(p[i - 1], p[i])); return s; };

export function cut(p, from, to, s = lengths(p)) {   // the part of a line between two distances from its start
  const out = [];
  for (let i = 1; i < p.length; i++) {
    if (s[i] <= from || s[i - 1] >= to) continue;
    const l = s[i] - s[i - 1];
    if (!out.length) out.push(between(p[i - 1], p[i], Math.max(0, (from - s[i - 1]) / l)));
    out.push(s[i] > to ? between(p[i - 1], p[i], (to - s[i - 1]) / l) : p[i]);
  }
  return out;
}

export function shift(p, d, ring = false) {   // the line d metres to the right of this one, its corners mitred
  const n = p.length;
  return p.map((q, i) => {
    const a = i || ring ? way(p[(i + n - 1) % n], q) : null, b = i < n - 1 || ring ? way(q, p[(i + 1) % n]) : a, u = a || b;
    const k = d / Math.max(0.4, 1 + u[0] * b[0] + u[1] * b[1]);   // 1 + cos of the turn; the tip of a very sharp corner is cut off
    return [q[0] - (u[1] + b[1]) * k, q[1] + (u[0] + b[0]) * k];
  });
}

// The data draws a curve as a few straight pieces of 5 to 30 m. This rounds them off. A piece much longer than its neighbour is meant to
// be straight: it stays so and the curve beside it begins in its direction. A turn sharper than a limit is a corner and stays one: 60 degrees,
// or 45 between two long pieces of an outline; sharp = the cosine of another limit.
function smooth(p, ring = false, sharp = 0.5, step = 3) {
  const n = p.length, m = ring ? n : n - 1; if (n < 3) return p;
  const u = [], l = [], come = [], leave = [], out = [];
  for (let i = 0; i < m; i++) { u.push(way(p[i], p[(i + 1) % n])); l.push(dist(p[i], p[(i + 1) % n])); }
  for (let i = 0; i < n; i++) {
    if (!ring && (!i || i === n - 1)) continue;
    const a = (i + n - 1) % n, A = u[a], B = u[i], long = l[a] > 10 && l[a] > l[i] * 2.5 ? A : l[i] > 10 && l[i] > l[a] * 2.5 ? B : null;
    if (A[0] * B[0] + A[1] * B[1] < (ring && Math.min(l[a], l[i]) > 12 ? 0.7 : sharp)) { come[i] = A; leave[i] = B; }
    else come[i] = leave[i] = long || way([0, 0], [A[0] * l[i] + B[0] * l[a], A[1] * l[i] + B[1] * l[a]]);
  }
  const mirror = (t, d) => { const k = 2 * (t[0] * d[0] + t[1] * d[1]); return [d[0] * k - t[0], d[1] * k - t[1]]; };
  if (!ring) { leave[0] = mirror(come[1], u[0]); come[n - 1] = mirror(leave[n - 2], u[m - 1]); }
  for (let i = 0; i < m; i++) {
    const a = p[i], b = p[(i + 1) % n], s = leave[i], t = come[(i + 1) % n], bend = 2 - (s[0] + t[0]) * u[i][0] - (s[1] + t[1]) * u[i][1], k = bend < 2e-5 ? 1 : Math.ceil(l[i] / step);
    for (let j = 0; j < k; j++) {
      const q = j / k, q2 = q * q, q3 = q2 * q, h = [2 * q3 - 3 * q2 + 1, (q3 - 2 * q2 + q) * l[i], 3 * q2 - 2 * q3, (q3 - q2) * l[i]];
      out.push([a[0] * h[0] + s[0] * h[1] + b[0] * h[2] + t[0] * h[3], a[1] * h[0] + s[1] * h[1] + b[1] * h[2] + t[1] * h[3]]);
    }
  }
  if (!ring) out.push(p[n - 1]);
  return out;
}
function tidy(p) {   // the data rounds some slight corners in steps of 2 or 3 m: there the corner itself is enough, smooth() makes the curve
  p = p.filter((q, i) => { const a = p.at(i - 1), b = p[(i + 1) % p.length], u = way(a, q), v = way(q, b); return Math.max(dist(a, q), dist(q, b)) > 6 || u[0] * v[0] + u[1] * v[1] > -0.3; });   // a spike of a few metres is a slip in the data
  const n = p.length, far = (i) => dist(p[i % n], p[(i + 1) % n]) > 3.8, first = p.findIndex((_, i) => far(i + n - 1)), out = []; if (first < 0) return p;
  for (let i = first, run = []; i < first + n; i++) {
    run.push(p[i % n]); if (!far(i)) continue;
    const a = run[0], b = run.at(-1), u = way(p[(i + n - run.length) % n], a), v = way(b, p[(i + 1) % n]), turn = u[0] * v[1] - u[1] * v[0];
    const corner = run.length > 1 && u[0] * v[0] + u[1] * v[1] > 0.75 && Math.abs(turn) > 0.05 ? go(a, u, ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / turn) : null;
    if (corner && dist(corner, between(a, b, 0.5)) < 3) out.push(corner); else out.push(...run);
    run = [];
  }
  return out;
}
function coarse(p, off = 0.3, most = 40) {   // the same line with fewer points, nowhere more than off metres away
  const a = p[0], b = p.at(-1), u = way(a, b), l = dist(a, b); let far = 0, at = 0;
  for (let i = 1; i < p.length - 1; i++) { const x = p[i][0] - a[0], z = p[i][1] - a[1], t = Math.min(l, Math.max(0, x * u[0] + z * u[1])), d = Math.hypot(x - u[0] * t, z - u[1] * t); if (d > far) { far = d; at = i; } }
  if (far > off) return [...coarse(p.slice(0, at + 1), off, most), ...coarse(p.slice(at), off, most).slice(1)];
  const n = Math.ceil(l / most) || 1; return Array.from({ length: n + 1 }, (_, i) => between(a, b, i / n));
}
const bezier = (a, c, d, b, n = 36) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 1 - t, w = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t]; return [0, 1].map((j) => a[j] * w[0] + c[j] * w[1] + d[j] * w[2] + b[j] * w[3]); });
const curve = (a, u, b, v) => { const turn = Math.acos(Math.min(1, Math.max(-1, u[0] * v[0] + u[1] * v[1]))), k = dist(a, b) * (turn > 0.01 ? (Math.tan(turn / 4) / Math.sin(turn / 2)) * (2 / 3) : 1 / 3); return bezier(a, go(a, u, k), go(b, v, -k), b); };   // from a, setting out in direction u, to b, arriving in direction v; with hands of this length it is very nearly a circle
const circle = ([x, z], r, n = 40) => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * 2 * Math.PI), z + r * Math.sin((i / n) * 2 * Math.PI)]);

const inRing = (p, x, z) => { let s = false; for (let i = 0, k = p.length - 1; i < p.length; k = i++) if (p[i][1] > z !== p[k][1] > z && x < ((p[k][0] - p[i][0]) * (z - p[i][1])) / (p[k][1] - p[i][1]) + p[i][0]) s = !s; return s; };
const boxes = new WeakMap(), boxOf = ({ p }) => { let b = boxes.get(p); if (!b) boxes.set(p, (b = p.reduce((b, q) => [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[0]), Math.max(b[3], q[1])], [1e9, 1e9, -1e9, -1e9]))); return b; };
function on(areas, [x, z]) {   // whether a point lies on one of these areas, { p, holes }
  return areas.some((a) => {
    const b = boxOf(a);
    return x > b[0] && x < b[2] && z > b[1] && z < b[3] && inRing(a.p, x, z) && !(a.holes || []).some((h) => inRing(h, x, z));
  });
}
function nearest(taxiways, [x, z]) {   // the taxiway line that passes closest to a point: how far away, where on it, and its direction there
  let best = { d: 1e9 };
  for (const t of taxiways) {
    const b = boxOf(t); if (Math.max(b[0] - x, x - b[2], b[1] - z, z - b[3]) > best.d) continue;
    for (let i = 1; i < t.p.length; i++) {
      const a = t.p[i - 1], u = way(a, t.p[i]), s = Math.min(dist(a, t.p[i]), Math.max(0, (x - a[0]) * u[0] + (z - a[1]) * u[1])), q = go(a, u, s), d = dist(q, [x, z]);
      if (d < best.d) best = { d, q, u, t };
    }
  }
  return best;
}

// ---------- the runway has a measure of its own: z on the map, and metres to the east of its centre line
export function runwayOf({ runway }) {
  const a = runway.thresholds["18"], u = way(a, runway.thresholds["36"]);
  return { u, half: runway.width / 2, at: (z, east = 0) => [a[0] + ((z - a[1]) * u[0]) / u[1] + east * u[1], z - east * u[0]] };
}

// The data gives a taxiway its official width along its centre line. Where taxiways meet, the pavement is wider: these are the edges there,
// as they are painted, and the way back inside the pavement. Without a way back the last piece is a curve to the runway's edge.
// F is also wider to the south of its line, from beyond the holding position on, and between P and Q it is 39 m wide.
const WIDER = [["asphalt", [[-2332, 831.7], [-2372, 837.7], [-2399.6, 868]]], ["asphalt", [[-2334, 958.9], [-2376.4, 953.2], [-2399.4, 936.5]]], ["asphalt", [[-2334, 981.9], [-2378.4, 987.6], [-2399.4, 1008.5]]],   // B, C
  ["asphalt", [[-2340, 1854.8], [-2356, 1854], [-2401.7, 1815]]], ["asphalt", [[-2340, 1882.8], [-2357, 1883.4], [-2402.2, 1920]]],   // E
  ["concrete", [[-2345, 2912.9], [-2363, 2913.2], [-2404.4, 2877.5]]], ["concrete", [[-2301, 2937], [-2301, 2950.6], [-2366, 2950.6], [-2404.6, 2974]]], ["asphalt", [[-2337, 3625.4], [-2380, 3618.2], [-2406, 3599.5]]], ["asphalt", [[-2337, 3648.4], [-2383, 3655.8], [-2406.2, 3677]]],   // F, G
  ["concrete", [[-2278.8, 3794.2], [-2291.6, 3814.4], [-2300, 3826.5], [-2309.5, 3839.5], [-2320, 3853], [-2330, 3860.8], [-2340, 3867], [-2350, 3869.4], [-2378, 3869.3], [-2390, 3865.6], [-2400, 3860], [-2406.4, 3851.5]], [[-2406.8, 3884], [-2340, 3884], [-2310, 3868], [-2280, 3825], [-2256, 3785]]],   // H, inside of the bend
  ["concrete", [[-2288.6, 640], [-2305, 614], [-2319.5, 592], [-2333, 571], [-2342.5, 557.5], [-2352, 547], [-2362, 538.8], [-2372, 534.2], [-2381, 533], [-2390, 536.4], [-2396.5, 542], [-2399.4, 549]], [[-2399, 515], [-2381, 512], [-2356, 519], [-2318, 573], [-2280, 640]]],   // A, inside of the bend
  ["asphalt", [[-2360.2, 1445.7], [-2373.2, 1480.3], [-2380.5, 1505], [-2387.8, 1534.4], [-2394.3, 1568.5], [-2398.7, 1602.4], [-2400.9, 1626.6]], [[-2403, 1626.6], [-2403, 1500], [-2374, 1445.7]]],   // the outside of D: 14 m from its line at first, 20 m where it reaches the runway
  ["asphalt", [[-2285.7, 1263.6], [-2299.4, 1282.5], [-2313.3, 1301.4], [-2324.1, 1315.3], [-2335, 1329.1], [-2343.9, 1337.2], [-2352.9, 1341], [-2362.3, 1342.1], [-2371.7, 1339.7], [-2381.2, 1335], [-2387.7, 1325.6], [-2392.5, 1310.6], [-2395.3, 1291.9], [-2400.4, 1244]], [[-2402, 1385], [-2361, 1390], [-2330, 1360], [-2278, 1272]]],   // D and the runway
  ["asphalt", [[-2240, 809.4], [-2172.6, 809.4]], [[-2172.6, 835], [-2240, 822]]], ["concrete", [[-2240.5, 721], [-2229.2, 745], [-2218.6, 770], [-2211.7, 785], [-2208.7, 794.2], [-2207.3, 802], [-2210.5, 807.6], [-2217, 809.5]], [[-2190, 809.4], [-2198, 770], [-2225, 721]]],   // B and A
  ["asphalt", [[-2330, 831.2], [-2260, 835.8], [-2220, 840.3], [-2211.7, 844.2], [-2205, 850.8], [-2201.3, 858.3], [-2200, 868.3], [-2196.7, 896.7], [-2193.4, 930]], [[-2185, 930], [-2185, 830], [-2330, 825]]],   // B and P
  ["asphalt", [[-2250, 959.4], [-2209, 959.6], [-2201, 958], [-2196, 952.5], [-2193.5, 944]], [[-2185, 944], [-2185, 975], [-2250, 965]]], ["asphalt", [[-2300, 983.2], [-2260, 986.3], [-2219.3, 990.3], [-2211, 994.7], [-2205.7, 1000.8], [-2202.2, 1010], [-2198.5, 1041.7], [-2195.8, 1072], [-2193.6, 1100]], [[-2185, 1100], [-2185, 975], [-2300, 975]]],   // C and P
  ["asphalt", [[-2246, 1194.7], [-2222, 1154.5], [-2212, 1136], [-2203.5, 1112], [-2198.5, 1094], [-2195.6, 1072]], [[-2186, 1072], [-2190, 1110], [-2205, 1145], [-2236, 1194]]],   // D and P, north
  ["asphalt", [[-2303, 1344.4], [-2291.2, 1326.9], [-2283.3, 1314.9], [-2275.9, 1305], [-2268.6, 1295.1], [-2258.3, 1282.6], [-2251.9, 1277.6], [-2244.9, 1273.4], [-2236, 1270.8], [-2229.6, 1271.2], [-2220.3, 1274.6], [-2211.7, 1281.4], [-2205.7, 1290], [-2202.3, 1302], [-2200.5, 1319.2], [-2197.1, 1341.5], [-2194.7, 1379]], [[-2184, 1379], [-2184, 1262], [-2225, 1250], [-2262, 1262], [-2284, 1296], [-2312, 1340]]],   // D and P, south
  ["concrete", [[-2224, 1855.3], [-2208, 1855], [-2201.2, 1853.2], [-2197, 1849.3], [-2195.3, 1842]], [[-2185, 1842], [-2185, 1870], [-2224, 1870]]], ["concrete", [[-2262, 1883.3], [-2233.3, 1888.3], [-2221.7, 1890.8], [-2213.3, 1895.3], [-2207, 1902.5], [-2203.8, 1910], [-2201.3, 1938.3], [-2199.5, 1955], [-2196, 2000]], [[-2186, 2000], [-2186, 1875], [-2216, 1875], [-2219, 1883], [-2262, 1883]]],   // E and P
  ["concrete", [[-2300, 2914], [-2266.3, 2911.5], [-2252.6, 2909.2], [-2235.4, 2906.3], [-2225.1, 2902.3], [-2216.5, 2895.4], [-2210.5, 2889.4], [-2206.3, 2880.9], [-2203.7, 2868], [-2200.4, 2848], [-2198.2, 2815]], [[-2190, 2815], [-2190, 2925], [-2300, 2925]]], ["concrete", [[-2300.5, 2936.5], [-2268.9, 2936.8], [-2245.7, 2940.4], [-2230.3, 2943.5], [-2220, 2946.9], [-2212.3, 2953.8], [-2207.1, 2962.3], [-2204, 2973.5], [-2200.6, 2990], [-2198.7, 3012]], [[-2190, 3012], [-2190, 2925], [-2300.5, 2925]]],   // F and P
  ["concrete", [[-2053.6, 2820], [-2053.6, 2944.6], [-2140.2, 2944.6], [-2149.7, 2946.9], [-2158.2, 2952], [-2163.4, 2958.9], [-2166.8, 2968.3], [-2168.9, 2980.3], [-2172.6, 3005], [-2175.6, 3040]], [[-2190, 3040], [-2190, 2915], [-2080, 2915], [-2064, 2890], [-2064, 2820]]],   // F, P and Q
  ["asphalt", [[-2300, 3625.4], [-2270, 3623.2], [-2252, 3620.9]], [[-2252, 3636], [-2300, 3636]]], ["concrete", [[-2252, 3620.9], [-2235.7, 3616.9], [-2225.4, 3611.4], [-2215.1, 3604.3], [-2209.1, 3596.6], [-2205.7, 3587.1], [-2202.6, 3568], [-2199.8, 3542]], [[-2190, 3542], [-2190, 3636], [-2252, 3636]]],   // G and P
  ["asphalt", [[-2300, 3648.5], [-2270, 3648.2], [-2261.4, 3649.7], [-2252.4, 3656]], [[-2252.4, 3636], [-2300, 3636]]], ["concrete", [[-2252.4, 3656], [-2244.3, 3663.5], [-2236.6, 3672.9], [-2231.9, 3681.5], [-2230.9, 3690], [-2232.6, 3700.3], [-2236.6, 3712.3], [-2248, 3738.9], [-2257.8, 3760]], [[-2245, 3760], [-2212, 3700], [-2212, 3636], [-2252.4, 3636]]]];   // G and H
const widerOf = ({ u, half, at }) => WIDER.map(([surface, edge, back]) => {
  if (back) return { surface, p: [...smooth(edge, false, 0.3), ...back] };
  const p = edge.slice(0, -1), b = edge.at(-1), a = p.at(-1), south = b[1] > a[1] ? 1 : -1, z = p[0][1] - south;
  return { surface, p: [...p, ...curve(a, p.length > 1 ? way(p.at(-2), a) : [-1, 0], b, [u[0] * south, u[1] * south]).slice(1), at(z - south * 3, half - 1), [p[0][0], z]] };
});
// The three islands between P and Q. Each side follows the data; the round ends were measured: z and x from - to of the northern and of the
// southern end, then for the corners north-west, north-east, south-east, south-west: z where the straight side ends (the northern corner of a side
// has to end before the southern one begins), and how full the corner is; a third number: how full along the end, where that differs.
// The painted edge lies within 1.5 m of the real one all around
const ISLANDS = [[1942.8, -2135.4, -2133, 2298.5, -2120.4, -2120.4, [2080, 0.78], [2140, 0.8, 0.25], [2175, 0.86], [2185, 0.82]], [2335.2, -2140, -2095, 2478.5, -2119, -2116, [2404, 0.3, 0.75], [2400, 0.3, 0.7], [2402, 0.9, 0.5], [2406, 0.85, 0.55]], [2514.9, -2134.5, -2116.5, 2905.5, -2137.5, -2116.5, [2635, 0.78], [2660, 0.82], [2745, 0.82], [2770, 0.78]]];
const RIM = 10.3;   // the shoulder around them, from the painted edge to the grass
const known = new WeakMap();   // for each airport: what aircraft roll on, the islands, the edges and the centre lines are worked out once
function pavementOf(airport) {
  if (known.has(airport)) return known.get(airport);
  const rings = [];
  const holed = (h) => {
    const e = ISLANDS.find((e) => inRing(h, (e[1] + e[2]) / 2, (e[0] + e[3]) / 2)); if (!e) return smooth(tidy(h), true);
    const [n, n1, n2, s, s1, s2, nw, ne, se, sw] = e, side = (z, pick) => [pick(...h.flatMap((a, i) => { const b = h[(i + 1) % h.length]; return a[1] > z !== b[1] > z ? [a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])] : []; })), z];
    const corner = ([z, k, k2 = k], pick, b) => { const a = side(z, pick); return bezier(a, [a[0], a[1] + (b[1] - a[1]) * k], [b[0] + (a[0] - b[0]) * k2, b[1]], b); };
    const ring = [...corner(nw, Math.min, [n1, n]), ...corner(ne, Math.max, [n2, n]).reverse(), ...corner(se, Math.max, [s2, s]), ...corner(sw, Math.min, [s1, s]).reverse()];
    rings.push(ring); return ring;
  };
  const surfaces = [...(airport.surfaces || []).map((a) => ({ surface: a.surface, p: smooth(tidy(a.p), true), holes: (a.holes || []).map(holed) })), ...widerOf(runwayOf(airport))];
  const paved = (airport.paved || []).map((a) => ({ p: smooth(tidy(a.p), true), holes: (a.holes || []).map((h) => { const ring = rings.find((r) => inRing(r, ...h[0])); return ring ? shift(ring, RIM, true) : smooth(tidy(h), true); }) }));
  const all = { surfaces, paved, edges: edgesOf(airport, { surfaces, paved }), taxiways: airport.taxiways.map((t) => ({ ...t, p: smooth(led(airport, t.p)) })) }; known.set(airport, all); return all;
}
function led({ runway: r }, p) {   // C and D reach the runway in its own direction (their lines in the data end on its centre line): the paint keeps 0.9 m to the east of it there and goes on for 60 m
  const run = runwayOf({ runway: r }), off = (q) => Math.abs(q[0] - run.at(q[1])[0]); if (off(p[0]) < 1) p = [...p].reverse();
  const v = way(p[p.length - 2], p[p.length - 1]), along = v[0] * run.u[0] + v[1] * run.u[1], z = p[p.length - 1][1]; return off(p[p.length - 1]) < 1 && Math.abs(along) > 0.985 ? [...p.slice(0, -1), run.at(z, 0.9), run.at(z + 60 * Math.sign(along), 0.9)] : p;
}
export const taxiwayEdges = (airport) => pavementOf(airport).edges;   // { p, surface }, with the shoulder on the right of p: for the painted edge line, and for the lamps, which stand on the shoulder

const BARE = [[-2193, 757, -2130, 800], [-2176, 797, -2160, 812], [-2168, 795, -2150, 940], [-2131, 1230, -2050, 1262], [-2110, 1560, -2040, 1620], [-2045, 2800, -2020, 2900]];   // boxes of x and z: the edges of the air force's aprons and of the fire station's way out have no line
// Where the edges of the taxiways with a paved shoulder are: where the pavement for aircraft ends and other pavement goes on
function edgesOf(airport, { surfaces: areas, paved }) {
  const runway = runwayOf(airport), { ends } = airport.runway, h = runway.half, N = ends.north[1], S = ends.south[1], out = [];
  const named = airport.taxiways.filter((t) => t.ref), all = [...areas, { p: [runway.at(N, -h), runway.at(N, h), runway.at(S, h), runway.at(S, -h)] }];
  for (const area of areas) for (let ring of [area.p, ...(area.holes || [])]) {
    if (on([area], go(between(ring[0], ring[1], 0.5), way(ring[0], ring[1]), 0, 0.05))) ring = [...ring].reverse();   // the outside belongs on the right
    const parts = ring.flatMap((a, i) => { const b = ring[(i + 1) % ring.length], n = Math.ceil(dist(a, b) / 4) || 1; return Array.from({ length: n }, (_, k) => [between(a, b, k / n), between(a, b, (k + 1) / n)]); });
    const others = areas.filter((o) => o !== area), edge = parts.map(([a, b]) => { const m = between(a, b, 0.5), q = go(m, way(a, b), 0, 0.7); if (on(all, q) || on(others, m) || BARE.some((r) => q[0] > r[0] && q[0] < r[2] && q[1] > r[1] && q[1] < r[3])) return false; const beside = on(paved, q) || (q[0] > -2064 && q[0] < -2050 && q[1] > 2930 && q[1] < 2948); if (!beside && q[0] > -2132) return false; const { d, t } = nearest(named, q); return d < 50 && (beside || (/^P[1-4]$/.test(t.ref) && d < 14)); });   // the box is the corner south of Q, where the data has no shoulder; the links P1 to P4 have grass right beside their line
    let line = null;
    for (let i = 1, first = Math.max(0, edge.indexOf(false)); i <= parts.length; i++) {
      const [a, b] = parts[(first + i) % parts.length]; if (!edge[(first + i) % parts.length]) { line = null; continue; }
      if (!line) out.push({ p: (line = [a]), surface: area.surface, corner: !area.holes || ring !== area.p }); line.push(b);
    }
  }
  const straight = (p) => p.filter((q, i) => { if (!i || i === p.length - 1) return true; const a = way(p[i - 1], q), b = way(q, p[i + 1]); return Math.abs(a[0] * b[1] - a[1] * b[0]) > 1e-3; });   // drop the points in the middle of a straight piece
  const lines = out.map((e) => ({ ...e, p: straight(e.p) })).filter(({ p }) => lengths(p).at(-1) > 5);
  for (const { p } of lines) {   // where one area ends and the next one goes on, their edges are a few metres apart: join them
    const end = p.at(-1), u = way(p.at(-2), end), next = lines.find((o) => o.p !== p && dist(o.p[0], end) < 9 && u[0] * way(o.p[0], o.p[1])[0] + u[1] * way(o.p[0], o.p[1])[1] > 0.8 && u[0] * (o.p[0][0] - end[0]) + u[1] * (o.p[0][1] - end[1]) > 0.3);
    if (next) p.push(next.p[0]);
  }
  return lines;
}

// ---------- triangles. A pad collects them: x, 0, z of each corner, and its colour where one mesh has many
export const pad = (many) => ({ pos: [], col: many ? [] : null, c: null });
export const tone = (hex) => new Color(hex).toArray();
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function tri(o, a, b, c, ca = o.c, cb = ca, cc = ca) { o.pos.push(a[0], 0, a[1], b[0], 0, b[1], c[0], 0, c[1]); if (o.col) o.col.push(...ca, ...cb, ...cc); }
function band(o, p, from, to, { ring = false, ca = o.c, cb = ca } = {}) {   // between two distances to the right of a line; ca and cb: its colours at from and at to, or a function that gives the colour of each piece
  const a = shift(p, from, ring), b = shift(p, to, ring), n = p.length;
  for (let i = 0; i < (ring ? n : n - 1); i++) { const k = (i + 1) % n, [c, d] = ca?.call ? [ca(p[i], p[k]), ca(p[i], p[k])] : [ca, cb]; tri(o, a[i], a[k], b[k], c, c, d); tri(o, a[i], b[k], b[i], c, d, d); }
}
function dashes(o, p, from, to, dash, gap, start = 0) { const s = lengths(p), end = s[s.length - 1]; for (let d = start; d < end - 0.1; d += dash + gap) band(o, cut(p, Math.max(0, d), d + dash, s), from, to); }
function fill(o, p, holes = []) {
  const all = [p, ...holes].flat(), v = (r) => r.map((q) => new Vector2(q[0], q[1]));
  for (const [a, b, c] of ShapeUtils.triangulateShape(v(p), holes.map(v))) tri(o, all[a], all[b], all[c]);
}

// ---------- letters. The runway's own numbers, 18 m high, as they lie there: outlines in metres from the lower left corner
const NUMBER = {
  1: { p: [[0.6, 0], [2.35, 0], [2.35, 18.2], [0.55, 18.2], [0, 17.65], [0, 14.9], [0.6, 14.9]] },
  8: { p: [[0, 0], [6.2, 0], [6.2, 9.4], [5.05, 10.35], [6.2, 11.3], [6.2, 18.2], [0, 18.2], [0, 11.3], [1.15, 10.35], [0, 9.4]], holes: [[[1.85, 3.2], [4.35, 3.2], [4.35, 9.1], [1.85, 9.1]], [[1.85, 11.6], [4.35, 11.6], [4.35, 15], [1.85, 15]]] },
  3: { p: [[0, 0], [6.05, 0], [6.05, 8.35], [3.3, 10.85], [6.05, 13.4], [6.05, 18.1], [0, 18.1], [0, 15], [4.3, 15], [4.3, 13.5], [1.6, 10.85], [4.3, 8.25], [4.3, 3.2], [0, 3.2]] },
  6: { p: [[0, 0], [6, 0], [6, 10], [1.7, 10], [1.7, 13.5], [4.3, 16.2], [4.3, 17.1], [3.75, 17.6], [0, 14.05]], holes: [[[1.8, 3.2], [4.15, 3.2], [4.15, 6.85], [1.8, 6.85]]] },
};
// Small letters are lines drawn with a broad pen on a grid 4 wide and 6 high; two digits are a point
const PEN = { 0: ["010516364541301001"], 1: ["152620"], 2: ["05163645440040"], 3: ["0516364544334241301001", "3313"], 4: ["30360242"], 5: ["460604344341301001"], 6: ["4536160501103041433404"], 7: ["064610"], 8: ["13040516364544334241301001021333"], 9: ["0110304145361605031242"],
  A: ["002640", "1232"], B: ["00063645443303", "3342413000"], C: ["4536160501103041"], D: ["00062644422000"], E: ["46060040", "0333"], F: ["460600", "0333"], G: ["45361605011030414323"], H: ["0006", "4046", "0343"], M: ["0006234640"], P: ["00063645443303"], Q: ["010516364541301001", "2240"],
  L: ["060040"], R: ["00063645443303", "2340"], "-": ["0343"], "<": ["4303", "250321"], ">": ["0343", "254321"], "^": ["2026", "042644"] };
export function write(o, text, at, up, high, wide, thick) {   // in the middle of at; up: where the tops of the letters point; wide: from one letter to the next
  [...text].forEach((c, i) => {
    for (const s of PEN[c] || []) band(o, s.match(/../g).map(([x, y]) => go(at, up, (y / 6 - 0.5) * high, (i - (text.length - 1) / 2) * wide + (x / 4 - 0.5) * wide * 0.62)), -thick / 2, thick / 2);
  });
}

// ---------- read off the pictures. Runway: z on the map, metres east of the centre line
const EACH_SIDE = [[949, 971.6, 3], [1100.4, 1123.1, 3], [1400.5, 1423.1, 2], [1551.2, 1573.6, 1], [1700.4, 1722.8, 1], [3724.6, 3747.1, 3], [3573.8, 3596.3, 3], [3274.5, 3297, 2], [3125, 3147.5, 1], [2975, 2997.5, 1]];   // touchdown zone: from, to, bars on each side
const AIM = [[1198.5, 1243.7], [3457.5, 3503]], ARROWS = [529.5, 579, 629.6, 679.8, 729.8, 779.3];   // aiming points; tips of the arrows that lead to the displaced threshold
const BROKEN = [[501, 508], [523, 538], [553, 567.5], [583, 597.5], [612.5, 627.5], [643, 658], [673, 688], [703, 718], [733, 747.5], [762.5, 777.5]];   // the side stripes before it
const RUBBER_18 = [[930, 0], [1040, 0.35], [1180, 0.55], [1400, 0.5], [1500, 0.3], [1640, 0]], RUBBER_36 = [[3090, 0], [3230, 0.7], [3340, 1], [3600, 1], [3700, 0.75], [3800, 0]];   // how dark the tyres have made the middle: z and share; most aircraft land on 36
// The 300 m before threshold 18 are old concrete, half of it repaired: from z to z, from east to east, P = light slabs with a dark patch in each, L = plain light, D = dark, M = both.
// The zones are as they lie; which slab of an M is light is made up
const OLD = [[501.5, 628, -22.5, -9, "P"], [501.5, 560, -9, -4.5, "D"], [560, 628, -9, -4.5, "L"], [628, 676, -22.5, -13.5, "D"], [628, 676, -13.5, -4.5, "P"], [676, 742, -22.5, -9, "D"], [676, 742, -9, -4.5, "L"], [742, 792.5, -22.5, -4.5, "D"], [548, 640, 4.5, 22.5, "M"], [640, 792.5, 4.5, 22.5, "D"]];
// Taxiways and apron: x, z
const TURN = { A: "S", B: "S", E: "NS", F: "NS", G: "NS", H: "N" };   // to which side the line of a taxiway bends onto the runway (C and D have their curves in the data)
const ACROSS = [[-2207, 760.3], [-2232.6, 820.7], [-2232.6, 970.8], [-2275, 1270], [-2233.3, 1870.7], [-2248, 3637], [-2136.3, 2924.5], [-2186, 2545.4], [-2190.8, 2873.2], [-2190.8, 2976.4], [-2235.5, 2925], [-2132.4, 1252.2], [-2132.4, 1367], [-2132.4, 1550.9], [-2124.7, 2315.4], [-2124.6, 2495.2], [-2134, 1923.6, 18.4], [-2183, 1308.9], [-2183.6, 1817.7], [-2184.3, 1974.6], [-2184.9, 2264.6], [-2190.5, 3588], [-2219, 3714]];   // intermediate holding positions
const NEW = [[-2372, 790, -2219.7, 812], [-2345, 826, -2190, 848], [-2215, 848, -2190, 946], [-2232, 936, -2190, 962], [-2207, 1002, -2190, 1075], [-2172.5, 934, -2159, 1850], [-2215, 1380, -2190, 1850], [-2362, 1840, -2190, 1858], [-2362, 1880, -2233, 1900], [-2404, 3590, -2221, 3630], [-2404, 3645, -2248, 3690]];   // boxes around the shoulders with new, nearly black asphalt
const SOLID = new Set(["1", "3", "4", "5", "6", "7", "8", "10", "13", "16", "18", "20"]);   // stands with solid lines; those of the narrower stands between them are dashed
const APRON_LINE = [[-2139.2, 1712], [-2139.7, 1798.6], [-2137.5, 1822], [-2128, 1848], [-2109, 1866.4], [-2101.5, 1873.8], [-2078.8, 1894.4], [-2065.7, 1911.3], [-2050.6, 1933.8], [-2035.5, 1960], [-2025.1, 1982.5], [-2015.7, 2008.7], [-2011, 2025.6], [-2008.2, 2044.3], [-2006.2, 2080], [-2005.6, 2110], [-2006.6, 2400], [-2007.6, 2545.5], [-2023, 2573.5], [-2023.3, 2744]];   // white and double, between taxiway Q and the stands
const NUMBERS = { 1: 14, 2: 15, 3: 12.5, "3A": 17, 15: 12, 16: 19, 17: 11, 18: 19.5, 19: 11, 20: 19 };   // the stand numbers lie so far along the line that leads in; on the others 17 m, on the dashed ones 9.5
const GEAR = [[2361.2, 2385.2], [2434.1, 2457.5], [2506.8, 2530.2], [2552.5, 2567.3], [2580.3, 2595]];   // places for ground equipment between the southern stands, from z to z
const CLOSED = [[-2463, 850], [-2469.5, 3450]];   // yellow crosses on the two old wide places west of the runway
// Parts of the pavement with a colour of their own
const PLATES = [
  [0xa1978b, [[-2151, 1677.5], [-2122, 1678], [-2105, 1682], [-2099, 1687], [-2094.5, 1698], [-2093.5, 1742], [-2069, 1743], [-2069, 1843.6], [-2055.6, 1861.2], [-2029, 1903.3], [-1991.8, 1881], [-1941.4, 1957.8], [-2036.6, 1958], [-2050.6, 1933.8], [-2065.7, 1911.3], [-2078.8, 1894.4], [-2101.5, 1873.8], [-2128, 1848], [-2137.5, 1822], [-2139.7, 1798.6], [-2139.2, 1712], [-2151, 1712]]],   // the old north apron
  [0x9c9286, [[-2044, 2511], [-1931, 2511], [-1931, 2640], [-2044, 2640]]], [0xbfb5a5, [[-2050, 2640], [-1937, 2640], [-1937, 2738], [-2050, 2738]]],   // older and newest slabs by stands 15 to 20R
  [0xa39a8c, [[-2131.8, 1242.5], [-2015.3, 1242.5], [-2012.5, 1355], [-2008.8, 1358.5], [-2009.6, 1562.5], [-2049, 1563.5], [-2060.8, 1573], [-2063.8, 1603.5], [-2111.4, 1603.5], [-2112, 1577], [-2118.7, 1567.7], [-2132, 1562.5], [-2132, 1539.5], [-2119.5, 1521], [-2119.5, 1397], [-2132, 1378], [-2132, 1355.5], [-2119.8, 1338], [-2119.5, 1286], [-2131.8, 1264.5]]],   // the air force's apron
  [0xc6b9a8, [[-2131.8, 954], [-2069.4, 955.5], [-2071.2, 1046.2], [-2132, 1046.8]]], [0x807d78, [[-2179.2, 778], [-2174, 792], [-2171.5, 803], [-2172.5, 825], [-2172.5, 862], [-2161, 862], [-2162.4, 800], [-2167.8, 778]], "plain"], [0x74726e, [[-2167.5, 778], [-2159, 774.4], [-2140.4, 770], [-2134, 783], [-2135.8, 862], [-2161, 862], [-2162.4, 800]], "plain"],   // its unused field of slabs, and asphalt in front of the round hangars
];
const PATCH = [["asphalt", [[-2262, 1857.1], [-2217.5, 1856.9], [-2217.5, 1883.9], [-2262, 1883.4]]], ["asphalt", [[-2194.7, 1840], [-2172.8, 1840], [-2172.8, 1849.5], [-2194.7, 1849.5]]], ["asphalt", [[-2235, 809.8], [-2172.8, 809.8], [-2172.8, 822], [-2235, 822]]], ["concrete", [[-2192.5, 757.1], [-2187.8, 765], [-2176.9, 782], [-2173, 795], [-2171.4, 803], [-2172, 809.6], [-2204, 809.6], [-2204, 800], [-2181, 800], [-2184, 785], [-2194, 762]]]];   // these make the joints between asphalt and concrete straight; the last one also widens A beside the hangars
const SITE = [[-2075, 2956], [-2035, 2950], [-2007, 2940], [-1976, 2938], [-1976, 2976], [-2002, 3020], [-2020, 3061], [-2062, 3074], [-2075, 3068]];   // building site of the new fire station until June 2028 (AIP SUP 12/26)
const YARDS = [["concrete", [[-1941, 1957], [-1922.8, 1942.4], [-1903, 1959.7], [-1898.5, 1970], [-1897.8, 2023.8], [-1901.2, 2651.9], [-1917, 2652.6], [-1915, 2768.5], [-1929, 2770.5], [-1930, 2747], [-1935, 2023]]], ["concrete", [[-2030, 2813.5], [-1907, 2813.5], [-1907, 2858], [-1942, 2858], [-1942, 2832], [-1952, 2824.5], [-2030, 2824.5]]], ["asphalt", [[-2030, 2864.5], [-1952, 2832.5], [-1942, 2834], [-1942, 2844], [-2030, 2876]]]];   // between apron and terminal; in front of the fire station
const DITCH = [[-2586, 511, 1010], [-2580, 1010, 1495], [-2268.5, 1397, 1819], [-2269.5, 1986, 2870], [-2270, 2985, 3583], [-2119.5, 2017, 2265], [-2121, 2364, 2443], [-2121, 2547, 2879]];   // open drains in the grass: x, from z to z
const SOIL = [[-2567, 670, -2511, 1187], [-2567, 1312, -2511, 1495]];   // where bare light soil shows through the grass in streaks

const random = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // the same picture every time

export function drawGround(airport, painted) {
  const runway = runwayOf(airport), { at, half, u } = runway, { ends, thresholds } = airport.runway, N = ends.north[1], S = ends.south[1], T18 = thresholds["18"][1], T36 = thresholds["36"][1], JOINT = T36 - 100;
  const { surfaces, paved: islands, edges, taxiways } = pavementOf(airport);
  const land = pad(true), pavement = pad(true), seams = pad(true), farYellow = pad(true), farWhite = pad(true), dark = pad(), red = pad(), yellow = pad(), white = pad();
  const box = (o, z1, z2, e1, e2, c) => { const p = [at(z1, e1), at(z2, e1), at(z2, e2), at(z1, e2)]; tri(o, p[0], p[1], p[2], c); tri(o, p[0], p[2], p[3], c); };   // a piece of the runway: from z to z, from east to east
  const both = (f) => { f(1); f(-1); };

  // ---------- land
  const GRASS = tone(0x9e9969), GARDEN = tone(0xafb086), SAND = tone(0xcdb991), LOT = tone(0xaaa195);
  const lawns = [...(airport.grass || []).map((g) => ({ p: smooth(tidy(g.p), true) })), ...islands.flatMap((a) => a.holes.map((p) => ({ p })))];
  land.c = GARDEN; fill(land, airport.outline);
  land.c = GRASS; for (const g of lawns) fill(land, g.p);   // the islands have the same outline as the holes in the pavement, so that no gap shows between them
  const blot = (x, z, rx, rz, c) => { const rim = Array.from({ length: 14 }, (_, i) => { const k = 0.7 + 0.5 * random(x + z * 3 + i); return [x + rx * k * Math.cos((i / 7) * Math.PI), z + rz * k * Math.sin((i / 7) * Math.PI)]; }); if (rim.every((q) => on(lawns, q))) rim.forEach((q, i) => tri(land, [x, z], q, rim[(i + 1) % 14], c, GRASS, GRASS)); };
  // Grass is never even. Soft blots, greener or browner, one in each field of 52 by 96 m: where they lie is made up
  for (let x = -2700, n = 0; x < -1800; x += 52) for (let z = 200; z < 4600; z += 96) { const r = [1, 2, 3, 4, 5].map((k) => random(++n + k * 0.13)), rx = 12 + r[0] * 14, rz = 20 + r[1] * 26; blot(x + rx + r[2] * (52 - 2 * rx), z + rz + r[3] * (96 - 2 * rz), rx, rz, tone(r[4] < 0.4 ? 0x8d9560 : r[4] < 0.75 ? 0xa69168 : 0xaca177)); }
  for (const [x1, z1, x2, z2] of SOIL) for (let z = z1 + 6, n = 9000; z < z2; z += 9 + random(++n) * 12) blot(x1 + 20 + random(++n) * (x2 - x1 - 40), z, 10 + random(++n) * 16, 2.5 + random(++n) * 5, tone(0xbfb48f));
  for (const [x, z1, z2] of DITCH) { band(land, [[x, z1], [x, z2]], -1.9, 1.9, { ca: tone(0xb5ad90) }); band(land, [[x, z1], [x, z2]], -0.7, 0.7, { ca: tone(0x6a664f) }); }
  land.c = LOT; for (const q of airport.parking || []) fill(land, q.p);

  // ---------- pavement
  const SHOULDER = tone(0x807d78), BLACK = tone(0x5c6165), CONCRETE = tone(0xb6ab9c), STAIN = tone(0x8f8578), BRIGHT = tone(0xc4baab), ASPHALT = tone(0x938c82), RUNWAY = tone(0x8b857c), LANE = tone(0x847e77), RUBBER = tone(0x55565a), ROAD = tone(0x9c988f), LIGHT = tone(0xbdb2a3), WORN = tone(0x978e84);
  const toneOf = (surface) => (surface === "asphalt" ? ASPHALT : CONCRETE);
  pavement.c = ROAD; for (const r of airport.roads || []) band(pavement, smooth(r.p), -r.w / 2, r.w / 2);
  pavement.c = SAND; for (const w of [...(airport.works || []), { p: SITE }]) fill(pavement, w.p);
  pavement.c = SHOULDER; for (const a of islands) fill(pavement, a.p, a.holes); both((k) => box(pavement, N, S, k * half, k * (half + airport.runway.shoulder), SHOULDER));   // the runway's shoulders are as wide everywhere; the data's grass comes nearer in places
  for (const [surface, p] of YARDS) { pavement.c = toneOf(surface); fill(pavement, p); }
  for (const { p, corner } of edges) if (corner) band(pavement, p, 0, 8.5, { ca: SHOULDER });   // where the data's grass comes too near
  pavement.c = SHOULDER; fill(pavement, [at(1600, half), at(1626, half + 8.6), at(1690, half + 7.4), at(1690, half)]);   // where the shoulder of D runs into the runway's, which is a metre narrower
  for (const { p } of edges) for (let d = 0, s = lengths(p), run = [], end = s[s.length - 1]; d < end; d += 5) {   // the black shoulders, in runs as long as a box goes
    const part = cut(p, d, Math.min(end, d + 5), s), [x, z] = go(part[0], way(part[0], part[1]), 1, 3), is = NEW.some((b) => x > b[0] && x < b[2] && z > b[1] && z < b[3]);
    if (is) run = run.length ? [...run, ...part.slice(1)] : part;
    if (run.length && (!is || d + 5 >= end)) { band(pavement, run, 0, 8.5, { ca: BLACK }); run = []; }
  }
  for (const a of surfaces) { pavement.c = toneOf(a.surface); fill(pavement, a.p, a.holes); }
  for (const { p, surface } of edges) if (surface === "concrete") band(pavement, p, -8, 0, { ca: CONCRETE, cb: STAIN });   // concrete is darker along its edges, where no wheel keeps it clean
  for (const t of taxiways) if (/^[AHP]$/.test(t.ref) && t.surface === "concrete" && lengths(t.p).at(-1) > 60) for (const [a, b, c, d] of [[-8.5, -5.5, CONCRETE, BRIGHT], [-5.5, 5.5, BRIGHT, BRIGHT], [5.5, 8.5, BRIGHT, CONCRETE]]) band(pavement, t.p, a, b, { ca: c, cb: d });   // and lighter in the middle
  for (const [surface, p] of PATCH) { pavement.c = toneOf(surface); fill(pavement, p); }
  const plates = PLATES.map(([c, p, plain]) => ({ c: tone(c), p, slab: !plain })); for (const { c, p } of plates) { pavement.c = c; fill(pavement, p); }
  pavement.c = tone(0xb77c77); for (const b of airport.bridges || []) { const [x, y] = b.p.at(-1); fill(pavement, [[-15.9, -16.6], [-14.6, -9.9], [-7.9, -5], [7, -5], [7, -25.4], [0.7, -23.9]].map(([e, k]) => [-1937.7 + e, y + 2 + k])); }   // red under the bridges: nothing may stand there
  for (const s of airport.runway.surfaces) box(pavement, s.from[1], s.to[1], -half, half, s.surface === "asphalt" ? RUNWAY : s.from[1] < T18 ? WORN : LIGHT);
  box(pavement, 792.5, T18, -half, half, RUNWAY); box(pavement, T18, JOINT, -7.5, 7.5, LANE);   // the asphalt begins just before the threshold; its middle lanes are newer
  for (const list of [RUBBER_18, RUBBER_36]) for (let i = 1; i < list.length; i++) {   // soft on all sides: the share of rubber falls off to the ends and to both sides
    const across = [[-10.5, 0], [-7, 0.5], [-4.5, 1], [4.5, 1], [7, 0.5], [10.5, 0]];
    for (let j = 1; j < across.length; j++) {
      const [[z1, a], [z2, b]] = [list[i - 1], list[i]], [[e1, l], [e2, m]] = [across[j - 1], across[j]], k = (share, side, e) => mix(Math.abs(e) > 7.5 ? RUNWAY : LANE, RUBBER, share * side);
      const p = [at(z1, e1), at(z2, e1), at(z2, e2), at(z1, e2)], q = [k(a, l, e1), k(b, l, e1), k(b, m, e2), k(a, m, e2)]; tri(pavement, p[0], p[1], p[2], q[0], q[1], q[2]); tri(pavement, p[0], p[2], p[3], q[0], q[2], q[3]);
    }
  }
  const old = { P: tone(0xb3a694), L: tone(0xb0a493), D: tone(0x797570), M: tone(0x827c75) }, slab = [6.1, 4.5];
  for (const [z1, z2, e1, e2, kind] of OLD) {
    box(pavement, z1, z2, e1, e2, old[kind]);
    for (let z = z1, n = z1 + e1; z < z2 - 1; z += slab[0]) {
      const end = Math.min(z2, z + slab[0]); if (kind === "D" || kind === "M") box(pavement, z, z + 0.3, e1, e2, STAIN);
      for (let e = e1; e < e2 - 1; e += slab[1]) if (kind === "P") box(pavement, z + 1, end - 0.9, e + 0.8, e + 3.8, tone(0x90867a)); else if (kind === "M" && random(++n) < 0.4) box(pavement, z + 0.3, end, e, e + slab[1], tone(0xa99d8c));
    }
    if (kind === "D") for (let e = e1; e < e2 - 1; e += slab[1]) box(pavement, z1, z2, e, e + 0.3, STAIN);
  }

  // ---------- the seams between the slabs, about every 4.9 m. They are drawn in the colour of the slab, and the material makes them darker
  const SLAB = 4.9, seam = (area, [x1, z1, x2, z2], c, without = []) => {
    for (const k of [0, 1]) for (let v = Math.ceil([x1, z1][k] / SLAB) * SLAB; v < [x2, z2][k]; v += SLAB) {   // 0: they run north and south, 1: east and west
      const inside = ({ p, holes = [] }) => { const hits = [p, ...holes].flatMap((r) => r.flatMap((a, i) => { const b = r[(i + 1) % r.length]; return a[k] > v !== b[k] > v ? [a[1 - k] + ((v - a[k]) * (b[1 - k] - a[1 - k])) / (b[k] - a[k])] : []; })).sort((a, b) => a - b); return hits.flatMap((h, i) => (i % 2 ? [[hits[i - 1], h]] : [])); };
      let pieces = inside(area).map(([a, b]) => [Math.max(a, [z1, x1][k]), Math.min(b, [z2, x2][k])]);
      for (const [a, b] of without.flatMap(inside)) pieces = pieces.flatMap(([c, d]) => (a >= d || b <= c ? [[c, d]] : [[c, a], [b, d]]));
      for (const [a, b] of pieces) if (b - a > 1) band(seams, [a, b].map((t) => (k ? [t, v] : [v, t])), -0.07, 0.07, { ca: c });
    }
  };
  const mended = [...plates, ...PATCH.map(([, p]) => ({ p }))]; for (const a of surfaces) if (a.surface === "concrete" && a.holes) for (const where of [[-2404, 1200, -1900, 3640], [-2166, 770, -2060, 1050]]) seam(a, where, CONCRETE, mended);
  for (const q of plates) if (q.slab) seam(q, [-2400, 700, -1900, 2800], q.c);
  seam({ p: [at(JOINT, -half), at(JOINT, half), at(T36, half), at(T36, -half)] }, [-2460, JOINT, -2400, T36], LIGHT);

  // ---------- thin paint. Seen from far away it is much narrower than a pixel, so a broad pale line lies under it, which the end of this function brings in
  const slabs = (a, b) => (plates.find((q) => on([q], between(a, b, 0.5))) || { c: CONCRETE }).c;
  const thin = (o, p, from, to, c = CONCRETE) => { band(o, p, from, to); const m = (from + to) / 2; band(o === yellow ? farYellow : farWhite, coarse(p), m - 0.6, m + 0.6, { ca: c }); };
  const under = (z) => (z < T18 ? WORN : z > JOINT ? LIGHT : RUNWAY);
  const stripe = (z1, z2, e1, e2) => { if (z2 > JOINT) box(dark, Math.max(JOINT, z1) - 0.25, z2 + 0.25, e1 - 0.25, e2 + 0.25); box(white, z1, z2, e1, e2); };   // white on light concrete has a dark rim

  // ---------- paint on the runway
  stripe(T18 - 1.6, T18 + 0.2, -half, half); stripe(T36 - 2.4, T36 - 0.5, -half, half);
  both((k) => {
    const pair = (z1, z2, e, w) => stripe(z1, z2, k * e - w / 2, k * e + w / 2);
    for (const e of [2.7, 6.2, 9.7, 13.2, 16.7, 20]) { pair(805.7, 850.4, e, 1.9); pair(3849.4, 3894.9, e, 1.9); }
    for (const [z1, z2, n] of EACH_SIDE) for (let i = 0; i < n; i++) pair(z1, z2, 12.1 + i * 3.3, 2.1);
    for (const [z1, z2] of AIM) pair(z1, z2, 16.3, 10.5);
    pair(792.5, T36 - 0.5, 22, 1); for (const [z1, z2] of BROKEN) pair(z1, z2, 22, 1);
    box(farWhite, 792.5, T36 - 0.5, k * 22 - 1, k * 22 + 1, RUNWAY);
  });
  for (let i = 0; i < 52; i++) stripe(891.9 + i * 50.15, 922.4 + i * 50.15, -0.45, 0.45);
  for (const z of [3503.7, 3557.9, 3612.6, 3667.3, 3722.4, 3777.5]) stripe(z, z + 30.4, -0.45, 0.45);
  for (const [e1, e2] of [[-22.5, -15], [-7, 8], [16, 22.5]]) stripe(N, N + 0.9, e1, e2);   // the line at the very beginning is worn and has gaps
  for (const z of ARROWS) { stripe(z - 29, z - 9.4, -0.4, 0.4); both((k) => { const p = [[0, 0], [1.6, 9.8], [0.7, 9.8], [0, 3.4]].map(([e, b]) => at(z - b, e * k)); tri(white, p[0], p[1], p[2]); tri(white, p[0], p[2], p[3]); }); }
  for (const [c, z, from, k] of [["1", 861.9, -6.2, 1], ["8", 861.9, 3.5, 1], ["3", 3837.8, -8, -1], ["6", 3837.8, 1.35, -1]]) {   // k: 1 is read flying south, -1 flying north; from: metres to the pilot's right of the centre line
    const lay = ([x, y]) => at(z + y * k, -(from + x) * k), { p, holes = [] } = NUMBER[c];
    if (k < 0) for (const r of [p, ...holes]) band(dark, r.map(lay), -0.25, 0.25, { ring: true });
    fill(white, p.map(lay), holes.map((h) => h.map(lay)));
  }
  for (let i = 0; i < 4; i++) both((k) => {   // beyond the south end: arrowheads that say "not for aircraft", the first one cut off by the runway's end
    const tip = 3880.9 + i * 30, from = Math.max(S + 0.4, tip) - tip; band(yellow, [at(tip + from, from * k), at(tip + 28, 28 * k)], -0.45, 0.45);
  });
  for (const c of CLOSED) both((k) => band(yellow, [go(c, [Math.SQRT1_2, Math.SQRT1_2 * k], -4.5), go(c, [Math.SQRT1_2, Math.SQRT1_2 * k], 4.5)], -0.6, 0.6));

  // ---------- paint on the taxiways
  for (const { p, surface } of [...edges, { p: smooth([[-2172.9, 813], [-2171.4, 803], [-2176.9, 782], [-2187.8, 765], [-2192.5, 757.1]]).reverse(), surface: "concrete" }]) thin(yellow, p, -0.6, -0.15, toneOf(surface));   // the last one is the eastern edge of A beside the hangars
  for (const t of taxiways) {
    let p = t.p; const off = (q) => Math.abs(q[0] - at(q[1])[0]), c = toneOf(t.surface), cross = (p) => {   // a line that goes on to the runway, in two pieces: each has the ground's own colour under it
      const i = p.findIndex((q) => off(q) < half), a = p[i - 1], b = p[i], edge = a ? [between(a, b, (off(a) - half) / (off(a) - off(b)))] : [];
      if (a) thin(yellow, [...p.slice(0, i), ...edge], -0.15, 0.15, c); thin(yellow, [...edge, ...p.slice(i)], -0.15, 0.15, (q) => under(q[1]));
    };
    if (off(p[0]) < 8) p = [...p].reverse();
    const last = way(p[p.length - 2], p[p.length - 1]), along = Math.abs(last[0] * u[0] + last[1] * u[1]);
    if (off(p[p.length - 1]) < 1 && along > 0.99) { cross(p); continue; }   // C and D, see led()
    if (off(p[p.length - 1]) < 8) {   // it ends on the runway: there its line bends into the runway's direction and goes on for 60 m, just east of the centre line
      const s = lengths(p), square = along < 0.5;
      p = square ? cut(p, 0, s[s.length - 1] - 42, s) : p.slice(0, p.findIndex((q) => off(q) < 13));
      const a = p[p.length - 1], v = way(p[p.length - 2], a), sides = square ? TURN[t.ref] || "NS" : last[1] > 0 ? "S" : "N";
      for (const side of sides) {
        const k = side === "S" ? 1 : -1, z = a[1] + k * (off(a) - 0.9) / Math.tan(Math.acos((v[0] * u[0] + v[1] * u[1]) * k) / 2);   // where a circle that leaves in direction v meets the runway's direction
        cross([...curve(a, v, at(z, 0.9), [u[0] * k, u[1] * k]), at(z + 60 * k, 0.9)]);
      }
    }
    thin(yellow, p, -0.15, 0.15, c);
  }
  const reach = (p, v, k) => { let d = 0; while (d < 40 && on(surfaces, go(p, v, 0, k * (d + 0.4)))) d += 0.4; return d; };   // from a point across the pavement to its edge
  for (const h of airport.holds) {
    const v = h.along, line = [go(h.at, v, 0, -reach(h.at, v, -1)), go(h.at, v, 0, reach(h.at, v, 1))];   // walks to the right of the taxiway's direction, so plus is the side of the apron
    band(dark, line, -1.3, 1.3); band(yellow, line, 0.15, 0.45); band(yellow, line, 0.75, 1.05); dashes(yellow, line, -0.45, -0.15, 0.9, 0.9); dashes(yellow, line, -1.05, -0.75, 0.9, 0.9);
    const { t, q } = nearest(taxiways.filter((k) => k.ref === h.ref), h.at); if (!t) continue;
    const s = lengths(t.p), i = t.p.findIndex((k, j) => j && dist(t.p[j - 1], q) + dist(q, k) < s[j] - s[j - 1] + 0.01), d = s[i - 1] + dist(t.p[i - 1], q), w = way(t.p[i - 1], t.p[i]);
    const back = w[0] * v[0] + w[1] * v[1] > 0 ? cut(t.p, Math.max(0, d - 47), d - 1.3, s).reverse() : cut(t.p, d + 1.3, d + 47, s);   // the 45 m before it, where the centre line has dashes on both sides
    band(dark, back, -0.65, 0.65); band(yellow, back, -0.15, 0.15); both((k) => dashes(yellow, back, k * 0.45 - 0.13, k * 0.45 + 0.13, 3, 1));
    const text = h.ref === "A" ? "18" : h.ref === "H" ? "36" : "36-18";
    both((k) => { const c = go(h.at, v, -4.7, k * 4.7), wide = text.length > 2 ? 3.75 : 2; band(red, [go(c, v, 0, -wide), go(c, v, 0, wide)], -2.4, 2.4); write(white, text, c, v, 3.6, 1.45, 0.4); });
  }
  for (const c of ACROSS) {
    const { q, u } = nearest(taxiways, c), v = Math.abs(u[0]) > 0.97 ? [1, 0] : Math.abs(u[1]) > 0.97 ? [0, 1] : u, far = (k) => Math.min(c[2] || 99, reach(q, v, k)), line = [go(q, v, 0, -far(-1)), go(q, v, 0, far(1))];
    band(dark, line, -0.5, 0.5); dashes(yellow, line, -0.2, 0.2, 0.9, 0.9, 0.45);
  }
  {   // a sign painted on P for pilots who come from the north: E to the right, this is P, Q to the left
    const { q: [x, z] } = nearest(taxiways, [-2184, 1813.9]), plate = (o, a, b) => fill(o, [[x + a, z - 2.6], [x + b, z - 2.6], [x + b, z + 2.6], [x + a, z + 2.6]]), arrow = (a, b) => { const v = way(a, b), l = dist(a, b); band(dark, [a, go(a, v, l - 1.3)], -0.15, 0.15); tri(dark, b, go(a, v, l - 1.4, -0.6), go(a, v, l - 1.4, 0.6)); };
    pavement.c = tone(0xe2bd45); plate(pavement, -8.3, -1.3); plate(pavement, 3.2, 9.1); plate(dark, 1.3, 3.2);
    write(dark, "E", [x - 2.4, z], [0, 1], 3.6, 2.2, 0.4); arrow([x - 4.2, z], [x - 7.6, z]); write(yellow, "P", [x + 2.25, z], [0, 1], 3.6, 1.8, 0.35); write(dark, "Q", [x + 4.3, z], [0, 1], 3.6, 2.2, 0.4); arrow([x + 5.7, z - 1.8], [x + 8.5, z + 1.8]);
  }
  for (const c of [[-2311.5, 820.3], [-2316.3, 3637.5]]) band(white, circle(c, 3.4), -0.15, 0.15, { ring: true });   // where aircraft check their VOR receiver

  // ---------- paint on the apron. On each way into a stand lies the stand's number in a black box, and every line stops where a box lies
  const ways = airport.stands.flatMap((s) => [s.p, s.second].filter(Boolean).map((line) => ({ ref: s.ref, nose: s.p[s.p.length - 1], solid: SOLID.has(s.ref), p: smooth(line, false, 0.82), bare: /^VIP/.test(s.ref) || (s.ref === "14" && line === s.p) })));   // bare: without a number; the first way into 14 comes straight from P6
  const boxed = ways.filter((w) => !w.bare).map(({ ref, nose, solid, p }) => {
    const start = nearest(taxiways.filter((t) => t.ref === "Q"), p[0]), q = cut(p, 0, NUMBERS[ref] || (solid ? 17 : 9.5)).pop(), side = (nose[0] - start.q[0]) * -start.u[1] + (nose[1] - start.q[1]) * start.u[0] > 0 ? 1 : -1;
    return { ref, q, w: ref.length > 2 ? 2.45 : 1.55, up: [-start.u[1] * side, start.u[0] * side] };   // up: the number is read by a pilot who looks from the taxiway to the stand
  });
  const hidden = ([x, z]) => boxed.some(({ q, up, w }) => Math.abs((x - q[0]) * up[0] + (z - q[1]) * up[1]) < 2.57 && Math.abs((x - q[0]) * up[1] - (z - q[1]) * up[0]) < w + 0.12);
  for (const { p, solid } of ways) {
    const s = lengths(p), all = s[s.length - 1], n = Math.ceil(all / 0.2), lay = (part) => (solid ? thin(yellow, part, -0.13, 0.13, slabs) : dashes(yellow, part, -0.13, 0.13, 1.6, 0.75));
    for (let i = 0, k = 1, from = -1; i <= n; i++) {
      const d = (all * i) / n; while (k < p.length - 1 && s[k] < d) k++;
      const free = !hidden(between(p[k - 1], p[k], (d - s[k - 1]) / (s[k] - s[k - 1] || 1))); if (free && from < 0) from = d;
      if (from >= 0 && (!free || i === n)) { if (d - from > 0.5) lay(cut(p, from, d, s)); from = -1; }
    }
  }
  for (const { ref, q, w, up } of boxed) {
    const frame = [go(q, up, -2.45, -w), go(q, up, 2.45, -w), go(q, up, 2.45, w), go(q, up, -2.45, w)];
    fill(dark, frame); band(yellow, frame, -0.12, 0.12, { ring: true }); write(yellow, ref, q, up, 3.3, ref.length > 1 ? 1.4 : 2.4, ref.length > 1 ? 0.42 : 0.6);
  }
  for (const s of airport.stands) { const nose = s.p[s.p.length - 1], v = way(s.p[s.p.length - 2], nose); for (const b of SOLID.has(s.ref) && s.ref !== "1" ? [0, 4.5, 13.5] : [0]) band(yellow, [go(nose, v, -b, -2.8), go(nose, v, -b, 4.7)], -0.1, 0.1); }   // where the nose wheel stops, for different aircraft

  for (const e of [-1.1, 1.1]) thin(white, smooth(APRON_LINE), e - (e > 0 ? 0.2 : 0.3), e + (e > 0 ? 0.2 : 0.3), slabs);
  const outline = (p) => thin(white, p, -0.1, 0.1, slabs), kerb = -1924.6, z = (ref) => airport.stands.find((s) => s.ref === ref)?.p.at(-1)[1];
  for (const [a, b] of [["3", "4"], ["4", "5"], ["5", "6"], ["6", "7"], ["7", "8"]]) if (z(a) && z(b)) outline([[kerb, z(a) + 8.3], [-1942.7, z(a) + 8.3], [-1964.5, (z(a) + z(b)) / 2 - 1], [-1948.6, z(b) - 18.4]]);   // where the ground staff put their equipment
  for (const [a, b] of GEAR) outline([[kerb, a], [-1944, a], [-1950, (a + b) / 2], [-1944, b], [kerb, b]]);
  outline([[kerb, 2617.5], [-1942.3, 2617.5], [-1945.7, 2624.5], [-1942.3, 2631.6], [-1942.3, 2655.2], [-1936.7, 2665], [-1936.7, 2745]]);
  const street = (airport.roads || []).find((r) => r.w === 6 && lengths(r.p).at(-1) > 1000 && r.p.some((q) => Math.abs(q[0] + 1918) < 2 && q[1] < 2000));   // the road between the stands and the terminal
  if (street) {
    const p = smooth(street.p), s = lengths(p), all = s[s.length - 1];
    both((k) => thin(white, p, k * 4.1 - 0.1, k * 4.1 + 0.1, slabs)); dashes(white, p, -0.08, 0.08, 3, 6);
    for (let d = 30; d < all - 30; d += 62) both((k) => { const [a, b] = cut(p, d, d + 1, s), v = way(a, b), to = k; for (const t of [[[-1.6, -0.09], [0.5, -0.09], [0.5, 0.09]], [[-1.6, -0.09], [0.5, 0.09], [-1.6, 0.09]], [[0.5, -0.4], [1.6, 0], [0.5, 0.4]]]) tri(white, ...t.map(([f, r]) => go(a, v, f * to, -2.05 * to + r))); });   // they drive on the left here
  }
  for (const a of airport.aids || []) if (a.kind === "windsock") { pavement.c = tone(0x6d665f); fill(pavement, circle(a.at, 7.6, 32)); band(white, circle(a.at, 8.3), -0.8, 0.8, { ring: true }); }

  // ---------- the car parks: bays of 2.6 by 5 m on both sides of every aisle that runs north and south. The pictures show rows of cars like that; the size of a bay is assumed
  for (const r of airport.roads || []) for (let i = 1; r.w <= 5 && i < r.p.length; i++) {
    const a = r.p[i - 1], v = way(a, r.p[i]), l = dist(a, r.p[i]), lot = (airport.parking || []).find((q) => on([q], between(a, r.p[i], 0.5)));
    if (lot && l > 14 && Math.abs(v[1]) > 0.97) both((k) => { for (let d = 3; d < l - 3; d += 2.6) { const from = go(a, v, d, k * r.w * 0.5), to = go(a, v, d, k * (r.w * 0.5 + 5)); if (on([lot], to) && !(airport.roads || []).some((o) => o !== r && o.p.some((q, j) => { if (!j) return false; const e = o.p[j - 1], w = way(e, q), t = Math.min(dist(e, q), Math.max(0, (to[0] - e[0]) * w[0] + (to[1] - e[1]) * w[1])); return Math.hypot(e[0] + w[0] * t - to[0], e[1] + w[1] * t - to[1]) < o.w / 2; }))) band(white, [from, to], -0.06, 0.06); } });
  }

  const paint = (o, color, order, name) => {
    if (!o.pos.length) return null;
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(o.pos, 3)); if (o.col) g.setAttribute("color", new Float32BufferAttribute(o.col, 3));
    const m = painted(g, color, order); if (o.col) m.material.vertexColors = true; m.name = "airport " + name; return m;
  };
  const first = paint(land, 0xffffff, 3.5, "land"); paint(pavement, 0xffffff, 3.55, "pavement"); const fine = paint(seams, 0xffffff, 3.6, "seams"), pale = [paint(farYellow, 0xffffff, 3.62, "yellow from far"), paint(farWhite, 0xffffff, 3.63, "white from far")];
  paint(dark, 0x2f3031, 3.65, "dark paint"); paint(red, 0xa8333a, 3.7, "red paint"); paint(yellow, 0xe2bd45, 3.75, "yellow paint"); paint(white, 0xf3f1ec, 3.8, "white paint");

  // From far away the seams fade into the slabs and the pale lines come in, both by the size of a pixel on the ground. three.js asks every
  // object with isLOD for its level just before it draws the rest, in both of its renderers: that is the place to do it, without the page's help
  const where = new Box3().setFromBufferAttribute(first.geometry?.attributes.position ?? new Float32BufferAttribute([0, 0, 0], 3)), step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const YELLOW = [1.5, 1.18, 0.35], WHITE = [1.6, 1.7, 1.85], eye = new Vector3();   // how much brighter than the pavement the pale lines are
  first.add?.(Object.assign(new Object3D(), { isLOD: true, autoUpdate: true, update(camera) {
    const pixel = (2 * where.distanceToPoint(eye.setFromMatrixPosition(camera.matrixWorld))) / (camera.projectionMatrix.elements[5] * (globalThis.innerHeight || 900)), k = step(0.1, 0.45, pixel), f = step(0.15, 0.6, pixel);
    fine.visible = k < 1; fine.material.color.setScalar(0.76 + 0.24 * k);
    pale.forEach((m, i) => { m.visible = f > 0; m.material.color.setRGB(...(i ? WHITE : YELLOW).map((v) => 1 + (v - 1) * f)); });
  } }));
}
