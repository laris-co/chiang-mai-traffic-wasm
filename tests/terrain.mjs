// The ground outside the city: what is in the files of plugins/satellite/, that heightAt() gives the ground that is drawn, and that the
// picture lies where the mountains are.
//   bun tests/terrain.mjs
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { gunzipSync, inflateSync } from "node:zlib";
import { PerspectiveCamera, Vector3 } from "three";
import { makeGround, makeTerrain, readHeights } from "../plugins/satellite/terrain.js";

let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };
const at = (name) => new URL("../plugins/satellite/" + name, import.meta.url), size = (name) => statSync(at(name)).size, commas = (n) => Math.round(n).toLocaleString("en-US");
const about = JSON.parse(readFileSync(at("terrain.json"), "utf8")), box = JSON.parse(readFileSync(new URL("../web/city.json", import.meta.url), "utf8")).box, [X0, Z0, X1, Z1] = box;
const xz = (lat, lon) => [(lon - 98.9859) * 111320 * Math.cos((18.7883 * Math.PI) / 180), (18.7883 - lat) * 110640];
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;

// ---------- the files
check(size("terrain.bin.gz") < 700_000, `terrain.bin.gz has ${commas(size("terrain.bin.gz"))} bytes, less than 700,000`);
const packed = gunzipSync(readFileSync(at("terrain.bin.gz"))), heights = readHeights(about, packed), N = about.rays, M = about.rings;
check(heights.length === N * (M + 1) && N % 2 === 0 && M % 2 === 0 && about.corners.every((c) => c % 2 === 0), `${N} rays x ${M} rings, and every second one of each still meets the corners`);
check(JSON.stringify(about.box) === JSON.stringify(box), "the hole is the box of the city map");
check(/Copernicus WorldDEM-30 © DLR e\.V\./.test(about.credit) && /do not incur any liability/.test(about.liability) && /Copernicus Sentinel data/.test(about.picture.credit), "the notices that the licences of the elevation model and of the pictures ask for");
check(["terrain.bin.gz", "ground.jpg", "ground-small.jpg"].every((n) => createHash("sha256").update(readFileSync(at(n))).digest("hex").startsWith(about.sums[n]) && about.sums[n].length === 10), "the sums in terrain.json are those of the files: all of them are of one build");
function jpeg(name) {   // width and height, from the header
  const b = readFileSync(at(name)); let i = 2; while (b[i] === 0xff && !(b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2)) i += 2 + b.readUInt16BE(i + 2); return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5), b.length];
}
const [w, h, big] = jpeg("ground.jpg"), [w2, h2, small] = jpeg("ground-small.jpg"), { rows, city: plan } = about.picture, top = rows.city / (rows.city + rows.land);
check(w2 * 2 === w && h2 * 2 === h && w <= 8192 && big < 3_500_000 && small < 1_000_000 && h === rows.city + rows.land, `ground.jpg ${w} x ${h}, ${commas(big)} bytes; for phones ${w2} x ${h2}, ${commas(small)} bytes; ${rows.city} of its rows are for the city`);
const wide = 2 * Math.PI, long = Math.log((about.reach + about.ease) / (7000 + about.ease)); check(Math.abs(w / wide / (rows.land / long) - 1) < 0.15, `a pixel of it is as long as it is wide, within ${Math.abs((w / wide / (rows.land / long) - 1) * 100).toFixed(0)}%`);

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
  // the triangles, and the direction of every point against the triangles it belongs to
  let down = 0, steep = 0, slopes = 0, against = 0, st = 0, tt = 0; const G = g.normals;
  for (let t = 0; t < g.index.length; t += 3) {
    const [a, b, c] = [g.index[t] * 3, g.index[t + 1] * 3, g.index[t + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], ny = uz * vx - ux * vz; if (ny <= 0) { down++; continue; }
    if (t >= g.inner) continue; const tx = (uy * vz - uz * vy) / ny, tz = (ux * vy - uy * vx) / ny, sx = (G[a] / G[a + 1] + G[b] / G[b + 1] + G[c] / G[c + 1]) / 3, sz = (G[a + 2] / G[a + 1] + G[b + 2] / G[b + 1] + G[c + 2] / G[c + 1]) / 3;   // how far it leans to the east and to the south
    if (Math.hypot(tx, tz) > 0.1) { slopes++; if (tx * sx + tz * sz <= 0) against++; st += tx * sx + tz * sz; tt += tx * tx + tz * tz; }
  }
  for (let k = 0; k < G.length; k += 3) { const l = Math.hypot(G[k], G[k + 1], G[k + 2]); if (Math.abs(l - 1) > 1e-3 || !(G[k + 1] > 0.05)) steep++; }
  check(!down && !steep, `${who}: ${commas(g.index.length / 3)} triangles on ${commas(P.length / 3)} points; all face up, all normals have length 1`);
  check(slopes > 50_000 && against / slopes < 0.1 && st / tt > 0.6 && st / tt < 0.95, `${who}: the normals lean to where the triangles do (but for ${((against / slopes) * 100).toFixed(1)}% of ${commas(slopes)}, in narrow valleys), ${(st / tt).toFixed(2)} times as far: each is the mean of its neighbourhood, and for the light 1.6 times as steep`);
  let sink = 0; for (let j = 0; j <= n; j++) for (let i = m; i < P.length / 3 / (n + 1) - 1; i++) { const a = id(i, j), b = id(i + 1, j); if (Math.hypot(P[b], P[b + 2]) <= Math.hypot(P[a], P[a + 2]) || Math.abs(P[b + 1] + about.base) > Math.abs(P[a + 1] + about.base) + 1e-3) sink++; } check(!sink && Math.abs(P[P.length - 2] + about.base) < 1e-3, `${who}: beyond the rim it goes on, down to the height of the sea`);
  const uv = g.uvs; let wrap = 0; for (let i = 0; i <= m; i++) { const a = id(i, 0), b = id(i, n); if (Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]) > 0.1 || uv[(a / 3) * 2] !== 0 || uv[(b / 3) * 2] !== 1) wrap++; } check(!wrap && uv[(id(m, 3) / 3) * 2 + 1] === 1 && Math.abs(uv[(id(0, 3) / 3) * 2 + 1] - top) < 1e-6 && Math.abs(uv[(id(m / 2, n / 4) / 3) * 2 + 1] - (1 + top) / 2) < 1e-6 && uv[(id(5, n / 4) / 3) * 2] === 0.25, `${who}: the picture closes around the city, begins under the rows of the city and ends at the rim`);

  // heightAt against the triangles: at the points themselves, and at places inside of triangles that were picked by chance
  let worst = 0; for (let t = 0; t < 40000; t++) { const k = Math.floor(rnd() * (n + 1) * (m + 1)) * 3; worst = Math.max(worst, Math.abs(g.heightAt(P[k], P[k + 2]) - P[k + 1])); } check(worst < 0.2, `${who}: heightAt gives the points of the mesh, at most ${worst.toFixed(3)} m off`);
  let far = 0, inside = 0; for (let t = 0; t < 200000; t++) { const o = Math.floor(rnd() * (g.inner / 3)) * 3, [a, b, c] = [g.index[o] * 3, g.index[o + 1] * 3, g.index[o + 2] * 3]; let p = rnd(), q = rnd(); if (p + q > 1) { p = 1 - p; q = 1 - q; } p = 0.001 + p * 0.997; q = 0.001 + q * 0.997; const r = 1 - p - q, y = P[a + 1] * r + P[b + 1] * p + P[c + 1] * q, x = P[a] * r + P[b] * p + P[c] * q, z = P[a + 2] * r + P[b + 2] * p + P[c + 2] * q; const e = Math.abs(g.heightAt(x, z) - y); if (r > 0.001) { inside++; far = Math.max(far, e); } }
  check(far < 0.2, `${who}: and the drawn triangle at ${commas(inside)} places between them, at most ${far.toFixed(3)} m off`);
  check(g.heightAt(0, 0) === 0 && g.heightAt(-2425, 2350) === 0 && g.heightAt(X1, Z1) === 0 && Math.abs(g.heightAt(X1 + 0.5, 100)) < 0.05 && Number.isFinite(g.heightAt(6e5, 1e5)) && Number.isFinite(g.heightAt(-5e6, 3e6)), `${who}: 0 in the city and on its border, a number beyond the rim`);

  // ---------- true to the land? Summits where OpenStreetMap has them, with the heights that are usually given, and level places. They
  // stand in the west, the north, the east and the south-east. The model sees the tops of the trees, and beyond 30 km it is a mean over 60 or 120 m. (1,676 m is often given for Doi Suthep. That is
  // the whole massif, whose top is Doi Pui; the summit that bears the name is lower.) A phone has the same summits, some of them a cell further on
  const peak = (lat, lon, r) => { const [x, z] = xz(lat, lon); let best = -1e9, where = 0; for (let k = 0; k < (n + 1) * (m + 1) * 3; k += 3) { const d = Math.hypot(P[k] - x, P[k + 2] - z); if (d < r && P[k + 1] > best) { best = P[k + 1]; where = d; } } return [best + about.base, where]; };
  for (const [name, lat, lon, ele, tall, near] of [["Doi Suthep", 18.81661, 98.89236, 1600, 12, 120], ["Doi Pui", 18.83176, 98.88854, 1685, 12, 120], ["Doi Inthanon", 18.58848, 98.48746, 2565, 15, 600], ["Doi Luang Chiang Dao", 19.39711, 98.88942, 2175, 15, 600], ["Doi Pha Hom Pok", 20.07066, 99.14168, 2285, 30, 1200], ["Doi Mae Tho", 19.00215, 99.40532, 2031, 30, 500], ["Doi Khun Tan", 18.49101, 99.30293, 1373, 20, 500]]) { const [y, d] = peak(lat, lon, near * (every === 1 ? 1 : 1.6)); check(Math.abs(y - ele) <= tall, `${who}: ${name}, ${commas(y)} m, given as ${commas(ele)} m; the top of the mesh is ${d.toFixed(0)} m from its place`); }
  const over = (lat, lon, r) => { const [x, z] = xz(lat, lon), l = []; for (let k = 0; k < 400; k++) { const a = k * 2.4, d = r * Math.sqrt((k + 0.5) / 400); l.push(g.heightAt(x + d * Math.cos(a), z + d * Math.sin(a)) + about.base); } const c = mean(l); return [c, Math.sqrt(mean(l.map((v) => (v - c) ** 2)))]; };
  for (const [name, lat, lon, r, lo, hi, rough] of [["the plain 12 km south of the city", 18.68, 98.99, 2500, 285, 315, 4], ["Bhumibol lake", 17.245, 98.915, 1500, 225, 262, 1], ["the Gulf of Martaban", 15.95, 97.0, 20000, -1, 3, 2]]) { const [c, s] = over(lat, lon, r); check(c > lo && c < hi && s < rough, `${who}: ${name}, ${c.toFixed(0)} m, level within ${s.toFixed(1)} m`); }
}

// ---------- all of it, as a plugin asks for it. There is no browser here: the files come from the disk, and the unpacked picture is a dummy that takes notes
const asked = [], warn = console.warn, dummies = [], ears = new Map(), canvas = { addEventListener: (k, f) => ears.set(k, f), removeEventListener: (k, f) => ears.get(k) === f && ears.delete(k) };
globalThis.fetch = async (address) => { const u = new URL(address); asked.push(u.pathname.split("/").pop() + u.search); return new Response(existsSync(u.pathname) ? readFileSync(u.pathname) : null, { status: existsSync(u.pathname) ? 200 : 404 }); };
const picture = globalThis.createImageBitmap; delete globalThis.createImageBitmap; console.warn = () => {}; const plain = await makeTerrain({ url: (name) => at(name).href }), had = await plain.ready; console.warn = warn;
check(!had && plain.heightAt(-10000, 0) > 300 && plain.mesh.geometry.index.count === 2 * N * (M + 4) * 3 && plain.mesh.material.map.isDataTexture, "makeTerrain gives the mesh in a plain colour when its picture cannot be had");
globalThis.createImageBitmap = async () => { const d = { width: w, height: h, open: true, close() { this.open = false; } }; dummies.push(d); return d; };
const bare = await makeTerrain({ url: (name) => at(name).href + "?x=1", phone: true }); await bare.ready; check(bare.mesh.material.map.onUpdate === null && dummies.pop().open && asked.includes(`ground-small.jpg?x=1&v=${about.sums["ground-small.jpg"]}`) && bare.mesh.geometry.index.count === (N / 2) * (M / 2 + 4) * 6, "a phone gets the small picture and a quarter of the points; without the canvas the picture stays in memory");
asked.length = 0; const t = await makeTerrain({ url: (name) => at(name).href, canvas }), { mesh, dim, lift } = t, { material, geometry } = mesh; await t.ready;
check(["terrain.bin.gz", "ground.jpg"].every((n) => asked.includes(`${n}?v=${about.sums[n]}`)) && asked.length === 3, "it asks for three files, with their sums in the address: no browser mixes two builds");
const s = material.map, SET = ["magFilter", "minFilter", "generateMipmaps", "wrapS", "wrapT", "anisotropy", "colorSpace", "flipY", "format", "type"]; check(SET.every((k) => plain.mesh.material.map[k] === s[k]) && s.magFilter === 1006, "the one pixel that takes the picture's place until it comes has the same settings: with WebGPU they go into the shader, and stay there");
check(s.image === dummies[0] && s.flipY === false && s.colorSpace === "srgb" && s.wrapS === 1000 && s.wrapT === 1001 && s.minFilter === 1008 && s.generateMipmaps && s.anisotropy >= 8, "the picture: not flipped, sRGB, joined to itself around the city and not at the rim, with smaller copies, sharp also at a low angle");
s.onUpdate(s); check(!dummies[0].open && s.onUpdate === null, "once the graphics card has it, its memory is given back");
const lid = mesh.getObjectByName("lid"), rim = mesh.getObjectByName("rim"), day = material.color.r;
check(!lid.visible && !rim.visible && !material.polygonOffset && geometry.drawRange.count > 2 * N * M * 3 && lid.material.map === s, "from near: the whole mesh, no lid over the city");
dim(true); check(material.color.r < day / 2 && geometry.drawRange.count === 2 * N * M * 3 && geometry.drawRange.start === 0 && material.depthTest && material.depthWrite, "dim(true) darkens it and leaves out what lies behind the rim");
check(material.polygonOffset && material.polygonOffsetUnits >= 2000 && !lid.material.polygonOffset && rim.visible && rim.renderOrder > mesh.renderOrder && rim.renderOrder < 0 && !rim.material.transparent && rim.material.blendSrcAlpha === 201, "the ground stands back, so that no hill cuts a wing; the dark rim lies over the ground and under the aircraft");
{
  const p = lid.geometry.attributes.position, uv = lid.geometry.attributes.uv, ix = lid.geometry.index.array, ring = geometry.attributes.position; let area = 0, up = true, lies = 0, border = 0;
  for (let i = 0; i < ix.length; i += 3) { const [a, b, c] = [ix[i], ix[i + 1], ix[i + 2]], d = (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a)) - (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a)); area += d / 2; if (d < 0) up = false; }
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); if (y === 0) { if (Math.hypot(x - ring.getX(border), z - ring.getZ(border)) < 0.01) border++; } if (Math.abs(uv.getX(k) - (x - plan[0]) / (plan[2] - plan[0])) > 1e-5 || Math.abs(uv.getY(k) / top - (z - plan[1]) / (plan[3] - plan[1])) > 1e-5 || uv.getX(k) < 0 || uv.getX(k) > 1 || uv.getY(k) > top) lies++; }
  check(lid.visible && up && border === N && Math.abs(area / ((X1 - X0) * (Z1 - Z0)) - 1) < 1e-4 && !lies && lid.renderOrder < 0 && lid.renderOrder > mesh.renderOrder && Math.max(...lid.geometry.attributes.position.array.filter((_, i) => i % 3 === 1)) >= 30, "the lid covers the whole city and nothing else, joined to the ground at the border, over the roofs, with the city's own rows of the picture");
}
dim(false); check(material.color.r === day && geometry.drawRange.count > 2 * N * M * 3 && !lid.visible && !rim.visible && !material.polygonOffset && material.polygonOffsetUnits === 0, "dim(false) takes all of that back");
{   // the camera: from inside of Doi Suthep to its slope, elsewhere it stays where it is
  const c = new PerspectiveCamera(40, 1.5, 150, 1e5), target = new Vector3(63, 0, -1294), was = (x, y, z) => { c.position.set(x, y, z); return c.position; };
  was(-9708, 958, -3193); const under = t.heightAt(-9708, -3193) - 958, moved = lift(c, target), over = c.position.y - t.heightAt(-9708, -3193), looks = target.clone().project(c); check(under > 300 && moved && over > 150 && over < 700 && !lift(c, target) && Math.hypot(looks.x, looks.y) < 1e-3, `a camera ${under.toFixed(0)} m inside of Doi Suthep is lifted out of it, once, and looks where it looked`);
  was(-9708, 5000, -3193); const high = lift(c, target); was(0, 12, 0); const street = lift(c, target); was(-7000, -50, 0); lift(c, null, 2); check(!high && !street && Math.abs(c.position.y - t.heightAt(-7000, 0) - 2) < 1e-9, "one high over the hills or down in the city is left alone; the eye of a pilot is never under the ground");
}
ears.get("webglcontextrestored")(); await new Promise((ok) => setTimeout(ok, 50)); check(material.map !== s && material.map.image === dummies[1] && lid.material.map === material.map && asked.at(-1).startsWith("ground.jpg?v="), "when the browser lost the graphics card, the picture is fetched again");
geometry.dispose(); check(ears.size === 0, "switched off: it listens to nothing any more"); if (picture) globalThis.createImageBitmap = picture; else delete globalThis.createImageBitmap;

// ---------- the picture itself: lakes are dark in it, just where the mesh is level; and the plan of the city shows what near.jpg shows
async function pixels(name, W, H) {   // Bun can only pack pictures again, so by way of a PNG: its rows, each the difference to its neighbours
  const b = Buffer.from(await new Bun.Image(readFileSync(at(name))).resize(W, H).png().bytes()), parts = []; let i = 8, n = 0; while (i < b.length) { const l = b.readUInt32BE(i), k = b.toString("latin1", i + 4, i + 8); if (k === "IHDR") n = { 2: 3, 6: 4 }[b[i + 17]]; if (k === "IDAT") parts.push(b.subarray(i + 8, i + 8 + l)); i += 12 + l; }
  const raw = inflateSync(Buffer.concat(parts)), o = new Uint8Array(W * H * n), row = W * n; for (let y = 0; y < H; y++) { const f = raw[y * (row + 1)]; for (let x = 0; x < row; x++) { const a = x >= n ? o[y * row + x - n] : 0, u = y ? o[(y - 1) * row + x] : 0, c = x >= n && y ? o[(y - 1) * row + x - n] : 0, p = a + u - c, pa = Math.abs(p - a), pu = Math.abs(p - u), pc = Math.abs(p - c); o[y * row + x] = raw[y * (row + 1) + 1 + x] + [0, a, u, (a + u) >> 1, pa <= pu && pa <= pc ? a : pu <= pc ? u : c][f]; } }
  return (x, y, k = 0) => o[(Math.max(0, Math.min(H - 1, Math.floor(y))) * W + (((Math.floor(x) % W) + W) % W)) * n + k];
}
if (typeof Bun === "undefined" || !Bun.Image) console.log("SKIP  what the pictures show: this needs Bun 1.4 or newer");
else {
  const g = await makeGround(about, heights, 1), P = g.positions, uv = g.uvs, seen = await pixels("ground-small.jpg", w2, h2), red = (x, z) => {   // the colour that is drawn at a place: from the nearest point of the mesh on
    let best = 1e18, k = 0; for (let q = 0; q < (N + 1) * (M + 1); q++) { const d = (P[q * 3] - x) ** 2 + (P[q * 3 + 2] - z) ** 2; if (d < best) { best = d; k = q; } } return seen(uv[k * 2] * w2, uv[k * 2 + 1] * h2); };
  for (const [name, lat, lon, shore] of [["Mae Kuang", 18.9319, 99.1214, 3500], ["Mae Ngat", 19.1714, 99.0853, 4000], ["Bhumibol", 17.2633, 98.9033, 9000], ["Sirikit", 17.8989, 100.4633, 12000], ["Inle", 20.59, 96.9056, 12000]]) {
    const [x, z] = xz(lat, lon), lake = red(x, z), land = mean([0, 1, 2, 3, 4, 5, 6, 7].map((k) => red(x + shore * Math.cos(k * 0.785), z + shore * Math.sin(k * 0.785)))); check(lake < land - 12, `the lake ${name} is dark in the picture (red ${lake}), the land around it is not (${land.toFixed(0)})`);
  }
  const near = await pixels("near.jpg", 900, 900), town = await pixels("ground.jpg", 512, h), a = [], b = []; for (let j = 0; j < 100; j++) for (let i = 0; i < 100; i++) { const u = (i + 0.5) / 100, v = (j + 0.5) / 100, x = plan[0] + u * (plan[2] - plan[0]), z = plan[1] + v * (plan[3] - plan[1]); a.push(near(((x + 9000) / 18000) * 900, ((z + 9000) / 18000) * 900)); b.push(town(u * 512, v * rows.city)); }
  const ma = mean(a), mb = mean(b), like = mean(a.map((q, i) => (q - ma) * (b[i] - mb))) / Math.sqrt(mean(a.map((q) => (q - ma) ** 2)) * mean(b.map((q) => (q - mb) ** 2))); check(like > 0.6 && Math.abs(ma - mb) < 8, `the plan of the city in ground.jpg shows what near.jpg shows (alike to ${like.toFixed(2)}), as bright as that`);
}
console.log(bad ? `${bad} FAILED` : "all right"); process.exit(bad ? 1 : 0);
