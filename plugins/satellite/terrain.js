// The real ground outside the city map, as far as the live sky reaches (460 km): mountains from the Copernicus elevation model with
// a satellite picture on them, all in one mesh with one picture. Rays run out from the middle of the old city, rings lie across
// them. Ring 0 is the border of the map itself, so the hole for the city needs no cutting; the cells grow with the distance, from
// 50 m beside the city to 3.8 km at the rim. tools/make-terrain.py makes the files and says why the grid is like this.
// Metres as everywhere on the page: x east, y up from the city map, z south.
import { BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, CustomBlending, DataTexture, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshLambertMaterial, OneFactor, RepeatWrapping, RingGeometry, SRGBColorSpace, Texture } from "three";

const TURN = 2 * Math.PI;
const SKIRT = [1.12, 1.3, 1.6, 2.1];   // rings beyond the last one, as parts of its distance: an aircraft far out still has ground in front of it
const LEAN = 1.6;                      // for the light alone the slopes are this much steeper: under a high sun real ones look flat. The heights are true
const PLAIN = [93, 111, 86, 255];      // the ground until its picture is there: the mean colour of the picture
// The light of the page leaves 0.82, 0.78 and 0.70 of the red, green and blue on level ground. This gives it back, so the picture has its own
// colours there, the same as where it is shown without light (in the city); only the slopes are lighter or darker than it
const FULL = new Color().setRGB(1.22, 1.29, 1.43), GLOW = new Color(0x000000);
const DIM = new Color().setRGB(0.3, 0.42, 0.5), DIM_GLOW = new Color(0x0b2129), NIGHT = 0x14343f;   // under the radar: darker, bluer, and the rim passes into the dark that lies around it

// What terrain.bin.gz holds once it is unpacked -> the heights, in steps. Each number was written as its difference from the mean of
// the one before it and the one above it, small ones first, all low bytes before all high bytes: that packs best
export function readHeights({ rays, rings }, bytes) {
  const n = rays * (rings + 1), v = new Int16Array(n); if (bytes.length !== 2 * n) throw new Error(`terrain.bin.gz: ${bytes.length} bytes, not ${2 * n}`);
  for (let i = 0, k = 0; i <= rings; i++) for (let j = 0; j < rays; j++, k++) { const d = bytes[k] | (bytes[k + n] << 8); v[k] = (((j && v[k - 1]) + (i && v[k - rays])) >> 1) + ((d >> 1) ^ -(d & 1)); }
  return v;
}

// The points, their normals and the triangles. every: 2 takes every second ray and ring. pause: awaited between the steps, so that
// a slow device can draw in between
export async function makeGround(about, heights, every = 1, pause = () => {}) {
  const { rays, reach, ease, step, box: [X0, Z0, X1, Z1] } = about, n = rays / every, m = about.rings / every, rows = m + 1 + SKIRT.length, wide = n + 1;   // the first ray is there twice: at the picture's left and at its right edge
  const first = [...about.corners, rays].map((c) => c / every), corner = [[X1, Z0], [X1, Z1], [X0, Z1], [X0, Z0]].map(([x, z]) => Math.atan2(z, x)); corner[3] += TURN; corner.push(corner[0] + TURN);
  const edge = (side, a) => (side === 0 ? X1 / Math.cos(a) : side === 1 ? Z1 / Math.sin(a) : side === 2 ? X0 / Math.cos(a) : Z0 / Math.sin(a));   // how far away the border of the map is in this direction
  const P = new Float32Array(wide * rows * 3), N = new Float32Array(wide * rows * 3), UV = new Float32Array(wide * rows * 2);
  for (let j = 0, side = 0; j <= n; j++) {
    while (side < 3 && j >= first[side + 1]) side++;
    const a = corner[side] + ((corner[side + 1] - corner[side]) * (j - first[side])) / (first[side + 1] - first[side]), c = Math.cos(a), s = Math.sin(a), e = edge(side, a), grow = Math.log((reach + ease) / (e + ease));
    for (let i = 0; i < rows; i++) {
      const k = i * wide + j, r = i <= m ? (e + ease) * Math.exp((grow * i) / m) - ease : reach * SKIRT[i - m - 1], past = Math.max(0, i - m) / SKIRT.length;
      P[k * 3] = r * c; P[k * 3 + 1] = heights[Math.min(i, m) * every * rays + (j % n) * every] * step * (1 - past) - about.base * past; P[k * 3 + 2] = r * s;   // the skirt sinks to the height of the sea
      UV[k * 2] = j / n; UV[k * 2 + 1] = Math.min(i / m, 1);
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

async function unpacked(r) {   // some servers unpack a .gz on the way, most do not
  const b = new Uint8Array(await r.arrayBuffer()); if (b[0] !== 0x1f || b[1] !== 0x8b) return b;
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
const get = async (address) => { const r = await fetch(address); if (!r.ok) throw new Error(address + " " + r.status); return r; };
const breath = () => new Promise((go) => setTimeout(go, 0));

// url(name): the address of a file of this folder. phone: a quarter of the points and of the picture. alive(): false when nobody wants
// it any more. Gives { mesh, heightAt(x, z), dim(on), ready, about }. The mesh is there at once, in a plain colour; ready is a promise
// that ends when its picture lies on it (true, or false when there is none). dim(true) is for the view from far up. about: terrain.json
export async function makeTerrain({ url, phone = false, alive = () => true }) {
  const asked = get(url(phone ? "ground-small.jpg" : "ground.jpg")).then((r) => r.blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" })).catch((e) => { console.warn("the picture of the ground:", e); return null; });   // unpacked beside the page's own work, which an <img> is not
  const [about, bytes] = await Promise.all([get(url("terrain.json")).then((r) => r.json()), get(url("terrain.bin.gz")).then(unpacked)]);
  const g = await makeGround(about, readHeights(about, bytes), phone ? 2 : 1, breath), geometry = new BufferGeometry(), { inner } = g, all = g.index.length;
  geometry.setAttribute("position", new BufferAttribute(g.positions, 3)); geometry.setAttribute("normal", new BufferAttribute(g.normals, 3)); geometry.setAttribute("uv", new BufferAttribute(g.uvs, 2)); geometry.setIndex(new BufferAttribute(g.index, 1));
  const plain = new DataTexture(new Uint8Array(PLAIN), 1, 1); plain.colorSpace = SRGBColorSpace; plain.needsUpdate = true;   // one pixel in place of the picture: when that comes, nothing has to be compiled again
  const material = new MeshLambertMaterial({ color: FULL, map: plain }), mesh = new Mesh(geometry, material); mesh.name = "terrain"; mesh.frustumCulled = false; mesh.renderOrder = -1;   // after what is painted on the flat map (-10 to -3): a mountain in front of the city hides it

  // Only from far up: the rim passes into the dark around it, instead of ending like a tablecloth
  const rim = new RingGeometry(about.reach * 0.84, about.reach * 1.03, 128, 4).rotateX(-Math.PI / 2), shade = new Float32Array(rim.attributes.position.count * 4), dark = new Color(NIGHT);
  for (let i = 0; i < shade.length / 4; i++) { const t = Math.min(1, (Math.hypot(rim.attributes.position.getX(i), rim.attributes.position.getZ(i)) / about.reach - 0.84) / 0.15); shade.set([dark.r, dark.g, dark.b, t * t * (3 - 2 * t)], i * 4); }
  rim.setAttribute("color", new BufferAttribute(shade, 4));
  const veil = new Mesh(rim, new MeshBasicMaterial({ vertexColors: true, blending: CustomBlending, blendSrcAlpha: OneFactor, depthTest: false, depthWrite: false, fog: false })); veil.name = "rim"; veil.renderOrder = -0.5; veil.visible = false; mesh.add(veil);   // not "transparent": three.js would draw it after the aircraft, and those near the rim would go dark with the ground. OneFactor keeps the canvas itself opaque
  function dim(on) { veil.visible = Boolean(on); geometry.setDrawRange(0, on ? inner : all); material.color.copy(on ? DIM : FULL); material.emissive.copy(on ? DIM_GLOW : GLOW); }

  const ready = asked.then((image) => {
    if (!image) return false; if (!alive()) { image.close(); return false; }
    const t = new Texture(image); t.flipY = false; t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.wrapT = ClampToEdgeWrapping; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = phone ? 4 : 16; t.needsUpdate = true;   // around the city it joins itself, at the rim its last row goes on
    material.map = t; plain.dispose(); return true;
  });
  return { mesh, heightAt: g.heightAt, dim, ready, about };
}
