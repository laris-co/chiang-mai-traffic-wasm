// The real ground outside the city map, as far as the live sky reaches (460 km): mountains from the Copernicus elevation model with
// a satellite picture on them, all in one mesh with one picture. Rays run out from the middle of the old city, rings lie across
// them. Ring 0 is the border of the map itself, so the hole for the city needs no cutting; the cells grow with the distance, from
// 50 m beside the city to 3.8 km at the rim. tools/make-terrain.py makes the files and says why the grid is like this.
// Metres as everywhere on the page: x east, y up from the city map, z south.
import { BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, CustomBlending, DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshLambertMaterial, OneFactor, RepeatWrapping, RingGeometry, SRGBColorSpace, Texture } from "three";

const TURN = 2 * Math.PI;
const SKIRT = [1.12, 1.3, 1.6, 2.1];   // rings beyond the last one, as parts of its distance: an aircraft far out still has ground in front of it
const LEAN = 1.6;                      // for the light alone the slopes are this much steeper: under a high sun real ones look flat. The heights are true
const PLAIN = [93, 111, 86, 255];      // the ground until its picture is there: the mean colour of the picture
// The light of the page leaves 0.82, 0.78 and 0.70 of the red, green and blue on level ground. This gives it back, so the picture has its own
// colours there, the same as where it is shown without light (in the city); only the slopes are lighter or darker than it
const FULL = new Color().setRGB(1.22, 1.29, 1.43), GLOW = new Color(0x000000);
const DIM = new Color().setRGB(0.3, 0.42, 0.5), DIM_GLOW = new Color(0x0b2129), NIGHT = 0x14343f;   // under the radar: darker, bluer, and the rim passes into the dark that lies around it
const BACK = 4000;                     // steps of the depth buffer by which the ground stands back there, 1.4% of its distance or more: an aircraft is drawn far bigger than it is, and no hill may cut its wings
const LID = 40;                        // metres: how high the lid over the city lies there. All roofs but some fifty are lower, and from so far away every wing is higher

// What terrain.bin.gz holds once it is unpacked -> the heights, in steps. Each number was written as its difference from the mean of
// the one before it and the one above it, small ones first, all low bytes before all high bytes: that packs best
export function readHeights({ rays, rings }, bytes) {
  const n = rays * (rings + 1), v = new Int16Array(n); if (bytes.length !== 2 * n) throw new Error(`terrain.bin.gz: ${bytes.length} bytes, not ${2 * n}`);
  for (let i = 0, k = 0; i <= rings; i++) for (let j = 0; j < rays; j++, k++) { const d = bytes[k] | (bytes[k + n] << 8); v[k] = (((j && v[k - 1]) + (i && v[k - rays])) >> 1) + ((d >> 1) ^ -(d & 1)); }
  return v;
}

// For a phone, which takes every second ray and ring: a summit that lies between them goes to the highest of the points beside it that
// stay, when it would lose more than 30 m. Else Doi Luang Chiang Dao would be 115 m lower there, and Doi Khun Tan 86 m
function lifted({ rays: n, rings, step }, heights) {
  const h = heights.slice(), least = 30 / step;
  for (let i = 1; i < rings; i++) for (let j = 0; j < n; j++) {
    if (!((i | j) & 1)) continue; const k = i * n + j, v = heights[k], l = j ? k - 1 : k + n - 1, r = j < n - 1 ? k + 1 : k + 1 - n;
    if (v < heights[l] || v < heights[r] || v < heights[k - n] || v < heights[k + n] || v < heights[l - n] || v < heights[l + n] || v < heights[r - n] || v < heights[r + n]) continue;
    const at = j & 1 ? [l, r] : [k], all = i & 1 ? [...at.map((q) => q - n), ...at.map((q) => q + n)] : at; let best = all[0]; for (const q of all) if (heights[q] > heights[best]) best = q;
    if (best >= n && h[best] < v - least) h[best] = v;   // not on the border of the city, which is level
  }
  return h;
}

// The points, their normals and the triangles. every: 2 takes every second ray and ring. pause: awaited between the steps, so that
// a slow device can draw in between
export async function makeGround(about, heights, every = 1, pause = () => {}) {
  const { rays, reach, ease, step, box: [X0, Z0, X1, Z1], picture: { rows: { city, land } } } = about, top = city / (city + land), n = rays / every, m = about.rings / every, rows = m + 1 + SKIRT.length, wide = n + 1;   // the first ray is there twice: at the picture's left and at its right edge
  const first = [...about.corners, rays].map((c) => c / every), corner = [[X1, Z0], [X1, Z1], [X0, Z1], [X0, Z0]].map(([x, z]) => Math.atan2(z, x)); corner[3] += TURN; corner.push(corner[0] + TURN);
  const edge = (side, a) => (side === 0 ? X1 / Math.cos(a) : side === 1 ? Z1 / Math.sin(a) : side === 2 ? X0 / Math.cos(a) : Z0 / Math.sin(a));   // how far away the border of the map is in this direction
  const P = new Float32Array(wide * rows * 3), N = new Float32Array(wide * rows * 3), UV = new Float32Array(wide * rows * 2);
  if (every > 1) heights = lifted(about, heights);
  for (let j = 0, side = 0; j <= n; j++) {
    while (side < 3 && j >= first[side + 1]) side++;
    const a = corner[side] + ((corner[side + 1] - corner[side]) * (j - first[side])) / (first[side + 1] - first[side]), c = Math.cos(a), s = Math.sin(a), e = edge(side, a), grow = Math.log((reach + ease) / (e + ease));
    for (let i = 0; i < rows; i++) {
      const k = i * wide + j, r = i <= m ? (e + ease) * Math.exp((grow * i) / m) - ease : reach * SKIRT[i - m - 1], past = Math.max(0, i - m) / SKIRT.length;
      P[k * 3] = r * c; P[k * 3 + 1] = heights[Math.min(i, m) * every * rays + (j % n) * every] * step * (1 - past) - about.base * past; P[k * 3 + 2] = r * s;   // the skirt sinks to the height of the sea
      UV[k * 2] = j / n; UV[k * 2 + 1] = top + (1 - top) * Math.min(i / m, 1);
    }
  }
  await pause();
  for (let i = 0; i < rows; i++) for (let j = 0; j < n; j++) {   // across the neighbours on the ray and on the ring
    const k = (i * wide + j) * 3, l = (i * wide + (j ? j - 1 : n - 1)) * 3, r = k + 3, d = i ? k - wide * 3 : k, u = i < rows - 1 ? k + wide * 3 : k;
    const ax = P[r] - P[l], ay = P[r + 1] - P[l + 1], az = P[r + 2] - P[l + 2], bx = P[u] - P[d], by = P[u + 1] - P[d + 1], bz = P[u + 2] - P[d + 2];
    let x = (ay * bz - az * by) * LEAN, y = az * bx - ax * bz, z = (ax * by - ay * bx) * LEAN; if (!i || i >= m) { x = z = 0; y = 1; }   // level beside the flat map, and in the haze behind the rim
    const q = 1 / Math.hypot(x, y, z); N[k] = x * q; N[k + 1] = y * q; N[k + 2] = z * q;
    if (!j) { const o = k + n * 3; N[o] = N[k]; N[o + 1] = N[k + 1]; N[o + 2] = N[k + 2]; }
  }
  await pause();
  // Every cell is cut along the diagonal that is more level: ridges and valleys then run through it instead of being sawn up
  const level = (k) => Math.abs(P[k * 3 + 1] - P[(k + wide + 1) * 3 + 1]) <= Math.abs(P[(k + 1) * 3 + 1] - P[(k + wide) * 3 + 1]);
  const cells = n * (rows - 1), I = new Uint32Array(cells * 6), inner = n * m * 6; let o = 0;
  const cut = (i0, i1) => { for (let b = 0; b < n; b += 24) for (let i = i0; i < i1; i++) for (let j = b; j < Math.min(b + 24, n); j++) { const k = i * wide + j, u = k + wide; if (level(k)) { I[o++] = k; I[o++] = k + 1; I[o++] = u + 1; I[o++] = k; I[o++] = u + 1; I[o++] = u; } else { I[o++] = k; I[o++] = k + 1; I[o++] = u; I[o++] = k + 1; I[o++] = u + 1; I[o++] = u; } } };   // in strips of 24 cells: the graphics card still knows the points of the row before
  cut(0, m); cut(m, rows - 1);   // the skirt comes last, so that it can be left out

  // The height of the ground at any place, on the very triangle that is drawn there
  let best = 0, high = 0;
  function look(a, b, c, x, z) {   // how far inside of the triangle the place lies (below 0: outside), and the height there
    a *= 3; b *= 3; c *= 3; const ax = P[a], az = P[a + 2], ux = P[b] - ax, uz = P[b + 2] - az, vx = P[c] - ax, vz = P[c + 2] - az, d = ux * vz - uz * vx, p = ((x - ax) * vz - (z - az) * vx) / d, q = ((z - az) * ux - (x - ax) * uz) / d, in_ = Math.min(p, q, 1 - p - q);
    if (in_ > best) { best = in_; high = P[a + 1] + p * (P[b + 1] - P[a + 1]) + q * (P[c + 1] - P[a + 1]); }
  }
  function heightAt(x, z) {
    if (x >= X0 && x <= X1 && z >= Z0 && z <= Z1) return 0;
    let a = Math.atan2(z, x), side = 3; if (a < corner[0]) a += TURN; while (side && a < corner[side]) side--;
    const j = Math.min(Math.floor(first[side] + ((a - corner[side]) / (corner[side + 1] - corner[side])) * (first[side + 1] - first[side])), n - 1), r = Math.hypot(x, z), e = edge(side, a);
    const i = r <= reach ? Math.floor((Math.log((r + ease) / (e + ease)) / Math.log((reach + ease) / (e + ease))) * m) : m + SKIRT.findIndex((f) => r < f * reach);
    if (i < m && r > reach) return -about.base;   // beyond everything: the sea
    best = -Infinity;   // the rings are drawn with straight pieces, so a place close to one may belong to the cell before or behind it
    for (const t of [i, i - 1, i + 1]) { if (t < 0 || t > rows - 2) continue; const k = t * wide + j, u = k + wide; if (level(k)) { look(k, k + 1, u + 1, x, z); look(k, u + 1, u, x, z); } else { look(k, k + 1, u, x, z); look(k + 1, u + 1, u, x, z); } if (best >= 0) break; }
    return high;
  }
  return { positions: P, normals: N, uvs: UV, index: I, inner, heightAt };
}

// A lid over the city, only for the view from far up: the drawn map is white, and there white aircraft would vanish over it. It carries the
// plain picture of the city that lies above the rows of the land, so the ground goes on through it, and its border is that of the map
function makeLid({ positions: P }, { picture: { rows, city: [x0, z0, x1, z1] } }, n) {
  const p = new Float32Array((2 * n + 1) * 3), uv = new Float32Array((2 * n + 1) * 2), up = new Float32Array(p.length), index = [], top = rows.city / (rows.city + rows.land);
  for (let k = 0; k <= 2 * n; k++) {   // the border on the ground, some 12 m further in the same up there, so that hardly a house stands out between them, and the middle
    const j = k % n, r = k < n ? 1 : k < 2 * n ? 0.998 : 0, x = P[j * 3] * r, z = P[j * 3 + 2] * r;
    p.set([x, k < n ? 0 : LID, z], k * 3); up[k * 3 + 1] = 1; uv.set([(x - x0) / (x1 - x0), ((z - z0) / (z1 - z0)) * top], k * 2);
    if (k < n) { const q = (k + 1) % n; index.push(k, k + n, q, q, k + n, q + n, k + n, 2 * n, q + n); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(p, 3)); g.setAttribute("normal", new BufferAttribute(up, 3)); g.setAttribute("uv", new BufferAttribute(uv, 2)); g.setIndex(index); return g;
}

async function unpacked(r) {   // some servers unpack a .gz on the way, most do not
  const b = new Uint8Array(await r.arrayBuffer()); if (b[0] !== 0x1f || b[1] !== 0x8b) return b;
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
const get = async (address) => { const r = await fetch(address); if (!r.ok) throw new Error(address + " " + r.status); return r; };
const breath = () => new Promise((go) => setTimeout(go, 0));

// url(name): the address of a file of this folder; file(name): what is in terrain.json, if the host has a way of its own to get it. phone: a
// quarter of the points and of the picture. alive(): false when nobody wants it any more. canvas: the one it is drawn on; with it the
// unpacked picture need not stay in memory. watch(answer, words): the host counts what is on its way.
// Gives { mesh, heightAt(x, z), dim(on), lift(camera, target), ready, about }. The mesh is there at once, in a plain colour; ready is a
// promise that ends when its picture lies on it (true, or false when there is none). dim(true) is for the view from far up. about: terrain.json
export async function makeTerrain({ url, file = (name) => get(url(name)).then((r) => r.json()), phone = false, alive = () => true, canvas = null, watch = (r) => r }) {
  const about = await file("terrain.json"), from = (name) => { const a = String(url(name)); return `${a}${a.includes("?") ? "&" : "?"}v=${about.sums[name]}`; };   // the sums of the files: after an update nobody gets the heights of one build with the picture of another
  const fetched = () => get(from(phone ? "ground-small.jpg" : "ground.jpg")).then((r) => watch(r, "กำลังปูภาพดาวเทียม").blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }));   // unpacked beside the page's own work, which an <img> is not
  const first = fetched().catch((e) => { console.warn("the picture of the ground:", e); return null; }), bytes = await get(from("terrain.bin.gz")).then((r) => unpacked(watch(r, "กำลังก่อภูเขา")));
  const every = phone ? 2 : 1, g = await makeGround(about, readHeights(about, bytes), every, breath), geometry = new BufferGeometry(), { inner, heightAt } = g, all = g.index.length;
  geometry.setAttribute("position", new BufferAttribute(g.positions, 3)); geometry.setAttribute("normal", new BufferAttribute(g.normals, 3)); geometry.setAttribute("uv", new BufferAttribute(g.uvs, 2)); geometry.setIndex(new BufferAttribute(g.index, 1));
  // Until the picture comes, one pixel takes its place, with the same settings: then nothing has to be compiled again. They must be the same. With
  // WebGPU three.js writes the filter into the shader, and that of a DataTexture is "nearest": the picture would stay in hard tiles, without its smaller copies
  const settings = (t) => { t.flipY = false; t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.wrapT = ClampToEdgeWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = phone ? 4 : 16; t.needsUpdate = true; return t; };   // around the city it joins itself, at the rim its last row goes on
  const plain = settings(new DataTexture(new Uint8Array(PLAIN), 1, 1));
  const material = new MeshLambertMaterial({ color: FULL, map: plain }), mesh = new Mesh(geometry, material); mesh.name = "terrain"; mesh.frustumCulled = false; mesh.renderOrder = -1;   // after what is painted on the flat map (-10 to -3): a mountain in front of the city hides it

  // Only from far up: the rim passes into the dark around it, instead of ending like a tablecloth, and the city has its lid
  const rim = new RingGeometry(about.reach * 0.84, about.reach * 1.03, 128, 4).rotateX(-Math.PI / 2), shade = new Float32Array(rim.attributes.position.count * 4), dark = new Color(NIGHT);
  for (let i = 0; i < shade.length / 4; i++) { const t = Math.min(1, (Math.hypot(rim.attributes.position.getX(i), rim.attributes.position.getZ(i)) / about.reach - 0.84) / 0.15); shade.set([dark.r, dark.g, dark.b, t * t * (3 - 2 * t)], i * 4); }
  rim.setAttribute("color", new BufferAttribute(shade, 4));
  const veil = new Mesh(rim, new MeshBasicMaterial({ vertexColors: true, blending: CustomBlending, blendSrcAlpha: OneFactor, depthTest: false, depthWrite: false, fog: false })); veil.name = "rim"; veil.renderOrder = -0.5; veil.visible = false; mesh.add(veil);   // not "transparent": three.js would draw it after the aircraft, and those near the rim would go dark with the ground. OneFactor keeps the canvas itself opaque
  const lid = new Mesh(makeLid(g, about, about.rays / every), new MeshLambertMaterial({ color: DIM, emissive: DIM_GLOW, map: plain })); lid.name = "lid"; lid.renderOrder = -0.9; lid.visible = false; mesh.add(lid);   // before the houses, which it hides, as they lie under it
  function dim(on) {
    veil.visible = lid.visible = material.polygonOffset = Boolean(on); material.polygonOffsetUnits = on ? BACK : 0;
    geometry.setDrawRange(0, on ? inner : all); material.color.copy(on ? DIM : FULL); material.emissive.copy(on ? DIM_GLOW : GLOW);
  }

  // Keeps a camera out of the hills: it goes up until it has `room` metres under it, there and where its near plane would cut a slope open,
  // and goes on looking at target. Over the city nothing happens: there the ground is flat. True when it had to move
  function lift(camera, target, room = 5 + 1.3 * camera.near) {
    const p = camera.position, [X0, Z0, X1, Z1] = about.box; if (p.x > X0 && p.x < X1 && p.z > Z0 && p.z < Z1) return false;
    let low = heightAt(p.x, p.z); if (target) for (let a = 0; a < TURN; a += TURN / 8) low = Math.max(low, heightAt(p.x + 1.5 * camera.near * Math.cos(a), p.z + 1.5 * camera.near * Math.sin(a)));
    if (p.y >= low + room) return false;
    p.y = low + room; if (target) camera.lookAt(target); camera.updateMatrixWorld(); return true;
  }

  const lay = (t) => { material.map = lid.material.map = t; };
  function show(image) {
    if (!image) return false; if (!alive()) { image.close(); return false; }
    const t = settings(new Texture(image));
    if (canvas) t.onUpdate = () => { t.onUpdate = null; image.close(); };   // the graphics card has it: 75 MB of memory are free again. (Without the canvas nobody would hear that it was lost, so then it stays)
    lay(t); plain.dispose(); return true;
  }
  // A browser may lose the graphics card for a moment. three.js then gives it everything again, but this picture is no longer here: it is fetched once more
  const again = () => { lay(plain); fetched().then(show).catch((e) => console.warn("the picture of the ground:", e)); };
  if (canvas && alive()) { canvas.addEventListener("webglcontextrestored", again); geometry.addEventListener("dispose", () => canvas.removeEventListener("webglcontextrestored", again)); }
  return { mesh, heightAt, dim, lift, ready: first.then(show), about };
}
