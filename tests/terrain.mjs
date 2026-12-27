// The ground outside the city: what is in the files of plugins/satellite/, and that heightAt() gives the ground that is drawn.
//   bun tests/terrain.mjs
import { readFileSync, statSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { makeGround, makeTerrain, readHeights } from "../plugins/satellite/terrain.js";

let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };
const at = (name) => new URL("../plugins/satellite/" + name, import.meta.url), size = (name) => statSync(at(name)).size, commas = (n) => Math.round(n).toLocaleString("en-US");
const about = JSON.parse(readFileSync(at("terrain.json"), "utf8")), box = JSON.parse(readFileSync(new URL("../web/city.json", import.meta.url), "utf8")).box, [X0, Z0, X1, Z1] = box;
const xz = (lat, lon) => [(lon - 98.9859) * 111320 * Math.cos((18.7883 * Math.PI) / 180), (18.7883 - lat) * 110640];
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---------- the files
check(size("terrain.bin.gz") < 700_000, `terrain.bin.gz has ${commas(size("terrain.bin.gz"))} bytes, less than 700,000`);
const packed = gunzipSync(readFileSync(at("terrain.bin.gz"))), heights = readHeights(about, packed), N = about.rays, M = about.rings;
check(heights.length === N * (M + 1) && N % 2 === 0 && M % 2 === 0 && about.corners.every((c) => c % 2 === 0), `${N} rays x ${M} rings, and every second one of each still meets the corners`);
check(JSON.stringify(about.box) === JSON.stringify(box), "the hole is the box of the city map");
check(/Copernicus WorldDEM-30 © DLR e\.V\./.test(about.credit) && /do not incur any liability/.test(about.liability), "the notice that the licence of the elevation model asks for");
function jpeg(name) {   // width and height, from the header
  const b = readFileSync(at(name)); let i = 2; while (b[i] === 0xff && !(b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2)) i += 2 + b.readUInt16BE(i + 2); return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5), b.length];
}
const [w, h, big] = jpeg("ground.jpg"), [w2, h2, small] = jpeg("ground-small.jpg");
check(w2 * 2 === w && h2 * 2 === h && w <= 8192 && big < 3_400_000 && small < 1_000_000, `ground.jpg ${w} x ${h}, ${commas(big)} bytes; for phones ${w2} x ${h2}, ${commas(small)} bytes`);
const wide = 2 * Math.PI, long = Math.log((about.reach + about.ease) / (7000 + about.ease)); check(Math.abs(w / wide / (h / long) - 1) < 0.15, `a pixel of it is as long as it is wide, within ${Math.abs((w / wide / (h / long) - 1) * 100).toFixed(0)}%`);

// ---------- the mesh, for a computer and for a phone
for (const every of [1, 2]) {
  const g = await makeGround(about, heights, every), P = g.positions, n = N / every, m = M / every, who = every === 1 ? "computer" : "phone   ", id = (i, j) => (i * (n + 1) + j) * 3;
  let off = 0, corners = 0, high = 0; const R = (v, a) => Math.abs(v - Math.fround(a)) < 0.002;
  for (let j = 0; j <= n; j++) { const x = P[id(0, j)], y = P[id(0, j) + 1], z = P[id(0, j) + 2], ew = R(x, X0) || R(x, X1), ns = R(z, Z0) || R(z, Z1); if (!(ew || ns) || x < X0 - 0.01 || x > X1 + 0.01 || z < Z0 - 0.01 || z > Z1 + 0.01) off++; if (ew && ns) corners++; if (y !== 0) high++; }
  check(!off && !high && corners === 4 + (about.corners[0] === 0), `${who}: its inner edge lies on the border of the map, at height 0, with all four corners`);
  // every ray and some rings against the formula in terrain.json, worked out here once more: a mesh turned by a little would still look right
  let astray = 0; const A = [Math.atan2(Z0, X1), Math.atan2(Z1, X1), Math.atan2(Z1, X0), Math.atan2(Z0, X0) + wide], C = [...about.corners, N]; A.push(A[0] + wide);
  for (let j = 0; j <= n; j++) {
    let k = 3; while (C[k] > j * every) k--; const a = A[k] + ((A[k + 1] - A[k]) * (j * every - C[k])) / (C[k + 1] - C[k]), c = Math.cos(a), s = Math.sin(a), edge = Math.min(c > 0 ? X1 / c : X0 / c, s > 0 ? Z1 / s : Z0 / s);
    for (const i of [0, 1, m >> 1, m]) { const r = (edge + about.ease) * ((about.reach + about.ease) / (edge + about.ease)) ** (i / m) - about.ease; if (Math.hypot(P[id(i, j)] - r * c, P[id(i, j) + 2] - r * s) > 0.1) astray++; }
  }
  check(!astray, `${who}: every ray runs where terrain.json says`);
  let down = 0, steep = 0; for (let t = 0; t < g.index.length; t += 3) { const [a, b, c] = [g.index[t] * 3, g.index[t + 1] * 3, g.index[t + 2] * 3]; if ((P[b + 2] - P[a + 2]) * (P[c] - P[a]) - (P[b] - P[a]) * (P[c + 2] - P[a + 2]) <= 0) down++; }
  for (let k = 0; k < g.normals.length; k += 3) { const l = Math.hypot(g.normals[k], g.normals[k + 1], g.normals[k + 2]); if (Math.abs(l - 1) > 1e-3 || !(g.normals[k + 1] > 0.05)) steep++; }
  check(!down && !steep, `${who}: ${commas(g.index.length / 3)} triangles on ${commas(P.length / 3)} points; all face up, all normals have length 1`);
  const uv = g.uvs; let wrap = 0; for (let i = 0; i <= m; i++) { const a = id(i, 0), b = id(i, n); if (Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]) > 0.1 || uv[(a / 3) * 2] !== 0 || uv[(b / 3) * 2] !== 1) wrap++; } check(!wrap && uv[(id(m, 3) / 3) * 2 + 1] === 1 && uv[(id(0, 3) / 3) * 2 + 1] === 0, `${who}: the picture closes around the city and ends at the rim`);

  // heightAt against the triangles: at the points themselves, and at places inside of triangles that were picked by chance
  let worst = 0; for (let t = 0; t < 40000; t++) { const k = Math.floor(rnd() * (n + 1) * (m + 1)) * 3; worst = Math.max(worst, Math.abs(g.heightAt(P[k], P[k + 2]) - P[k + 1])); } check(worst < 0.2, `${who}: heightAt gives the points of the mesh, at most ${worst.toFixed(3)} m off`);
  let far = 0, inside = 0; for (let t = 0; t < 200000; t++) { const o = Math.floor(rnd() * (g.inner / 3)) * 3, [a, b, c] = [g.index[o] * 3, g.index[o + 1] * 3, g.index[o + 2] * 3]; let p = rnd(), q = rnd(); if (p + q > 1) { p = 1 - p; q = 1 - q; } p = 0.001 + p * 0.997; q = 0.001 + q * 0.997; const r = 1 - p - q, y = P[a + 1] * r + P[b + 1] * p + P[c + 1] * q, x = P[a] * r + P[b] * p + P[c] * q, z = P[a + 2] * r + P[b + 2] * p + P[c + 2] * q; const e = Math.abs(g.heightAt(x, z) - y); if (r > 0.001) { inside++; far = Math.max(far, e); } }
  check(far < 0.2, `${who}: and the drawn triangle at ${commas(inside)} places between them, at most ${far.toFixed(3)} m off`);
  check(g.heightAt(0, 0) === 0 && g.heightAt(-2425, 2350) === 0 && g.heightAt(X1, Z1) === 0 && Math.abs(g.heightAt(X1 + 0.5, 100)) < 0.05 && Number.isFinite(g.heightAt(6e5, 1e5)) && Number.isFinite(g.heightAt(-5e6, 3e6)), `${who}: 0 in the city and on its border, a number beyond the rim`);
  if (every === 2) continue;

  // ---------- true to the land? Summits where OpenStreetMap has them, with the heights that are usually given, and level places. They
  // stand in the west, the north, the east and the south-east. The model sees the tops of the trees, and beyond 30 km it is a mean over 60 or 120 m. (1,676 m is often given for Doi Suthep. That is
  // the whole massif, whose top is Doi Pui; the summit that bears the name is lower.)
  const top = (lat, lon, r) => { const [x, z] = xz(lat, lon); let best = -1e9, where = 0; for (let k = 0; k < (n + 1) * (m + 1) * 3; k += 3) { const d = Math.hypot(P[k] - x, P[k + 2] - z); if (d < r && P[k + 1] > best) { best = P[k + 1]; where = d; } } return [best + about.base, where]; };
  for (const [name, lat, lon, ele, off, near] of [["Doi Suthep", 18.81661, 98.89236, 1600, 12, 120], ["Doi Pui", 18.83176, 98.88854, 1685, 12, 120], ["Doi Inthanon", 18.58848, 98.48746, 2565, 15, 600], ["Doi Luang Chiang Dao", 19.39711, 98.88942, 2175, 15, 600], ["Doi Pha Hom Pok", 20.07066, 99.14168, 2285, 30, 1200], ["Doi Mae Tho", 19.00215, 99.40532, 2031, 30, 500], ["Doi Khun Tan", 18.49101, 99.30293, 1373, 20, 500]]) { const [y, d] = top(lat, lon, near); check(Math.abs(y - ele) <= off, `${name}: ${commas(y)} m, given as ${commas(ele)} m; the top of the mesh is ${d.toFixed(0)} m from its place`); }
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length, over = (lat, lon, r) => { const [x, z] = xz(lat, lon), l = []; for (let k = 0; k < 400; k++) { const a = k * 2.4, d = r * Math.sqrt((k + 0.5) / 400); l.push(g.heightAt(x + d * Math.cos(a), z + d * Math.sin(a)) + about.base); } const c = mean(l); return [c, Math.sqrt(mean(l.map((v) => (v - c) ** 2)))]; };
  for (const [name, lat, lon, r, lo, hi, rough] of [["the plain 12 km south of the city", 18.68, 98.99, 2500, 285, 315, 4], ["Bhumibol lake", 17.245, 98.915, 1500, 225, 262, 1], ["the Gulf of Martaban", 15.95, 97.0, 20000, -1, 3, 2]]) { const [c, s] = over(lat, lon, r); check(c > lo && c < hi && s < rough, `${name}: ${c.toFixed(0)} m, level within ${s.toFixed(1)} m`); }
}

// ---------- all of it, as a plugin asks for it. There is no createImageBitmap here: the ground must come without its picture then
const warn = console.warn; console.warn = () => {}; const t = await makeTerrain({ url: (name) => at(name).href }), had = await t.ready; console.warn = warn;
check(t.mesh.geometry.index.count === 2 * N * (M + 4) * 3 && t.heightAt(-10000, 0) > 300 && had === (typeof createImageBitmap === "function"), "makeTerrain gives the mesh, also when the picture cannot be had");
t.dim(true); const night = t.mesh.geometry.drawRange.count, colour = t.mesh.material.color.r; t.dim(false); check(night === 2 * N * M * 3 && colour < t.mesh.material.color.r && t.mesh.geometry.drawRange.count > night, "dim(true) darkens it and leaves out what lies behind the rim; dim(false) takes that back");
const rim = t.mesh.getObjectByName("rim"); t.dim(true); const seen = rim.visible; t.dim(false); check(seen && !rim.visible && rim.renderOrder > t.mesh.renderOrder && rim.renderOrder < 0 && !rim.material.transparent && rim.material.blendSrcAlpha === 201, "the dark rim shows only from far up, over the ground and under the aircraft");
console.log(bad ? `${bad} FAILED` : "all right"); process.exit(bad ? 1 : 0);
