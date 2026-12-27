// The scanned temples in the scene. Of each there are two models, made ready to stand on the map by tools/make-temples.py (metres, y up, -z is north, the
// origin on the ground in the middle): a small one that is there all the time, <id>-far.glb, and one with all its detail, <id>.glb, that comes when somebody
// is close and is given back when nobody has been for a while. The plain houses of the map go only when a model is there in their place.
import { Box3, BufferAttribute, BufferGeometry, DoubleSide, Group, Matrix3, Mesh, MeshLambertMaterial, Vector3 } from "three";

// The picture on a scan has the light of the day on which it was photographed in it already, its shadows too. So the light of the map may only tint it: every normal is
// bent this far to the sky, then the shady side keeps three quarters of the light of the sunny one (a plain house: half), and all of it still goes with the evening
const BEND = 2, LIGHT = 1.22;   // LIGHT: at noon level ground gets 0.82 of its colour; this gives it back, so a scan looks as its photos do
const HEM = 40, FOREST = 0x4a5d42;   // for a hilltop: how many metres its hem goes down, and its colour
const STAY = 20000, SOON = 400;   // how long a near model stays when nobody is close any more; how long somebody must be close before it comes, so that a glide past it brings nothing

// A hilltop was cut out of its mountain, and beside it the drawn land lies lower: some ten metres, for the scan ends in the crowns of trees, and thirty where the slope is steep. So its open
// edges, those that only one triangle has, get a hem in the colour of the forest that goes down and outward like the slope does. Only the outermost ones: a scan has holes, and what hung out of
// those would lie over its houses. Points at the same place count as one, for it is split where its picture is
function hem({ attributes: { position: { array: P } }, index }, deep) {
  const n = P.length / 3, I = index?.array || Uint32Array.from({ length: n }, (_, i) => i), at = new Map(), one = new Uint32Array(n), open = new Map(), own = new Map(), pos = [], nor = [], tri = [];
  for (let i = 0; i < n; i++) { const k = [0, 1, 2].reduce((s, j) => s * 131072 + Math.round((P[i * 3 + j] + 600) * 100), 0); if (!at.has(k)) at.set(k, i); one[i] = at.get(k); }   // to a centimetre
  for (let k = 0; k < I.length; k += 3) for (const [a, b] of [[I[k], I[k + 1]], [I[k + 1], I[k + 2]], [I[k + 2], I[k]]]) { const p = one[a], q = one[b]; if (p !== q && !open.delete(q * n + p)) open.set(p * n + q, [p, q]); }
  const pair = (i) => { if (!own.has(i)) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], r = Math.hypot(x, z) || 1, u = x / r, w = z / r, l = Math.hypot(1, BEND); own.set(i, pos.length / 3); pos.push(x, y, z, x + u * deep * 0.4, y - deep, z + w * deep * 0.4); for (let k = 0; k < 2; k++) nor.push(u / l, BEND / l, w / l); } return own.get(i); };
  const out = (i) => Math.hypot(P[i * 3], P[i * 3 + 2]), side = (i) => Math.round((Math.atan2(P[i * 3 + 2], P[i * 3]) / Math.PI + 1) * 36) % 72, rim = new Float32Array(72); for (let i = 0; i < n; i++) rim[side(i)] = Math.max(rim[side(i)], out(i));   // how far the scan reaches, every five degrees
  for (const [a, b] of open.values()) if (Math.min(out(a) / rim[side(a)], out(b) / rim[side(b)]) > 0.85) { const p = pair(a), q = pair(b); tri.push(q, p, p + 1, q, p + 1, q + 1); }
  const g = new BufferGeometry(), m = new Mesh(g, new MeshLambertMaterial({ color: FOREST })); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3)); g.setIndex(tri); twice(g); m.name = "hem"; return m;
}

// A scan has holes, and some of its triangles lie inside out. three.js draws the back of a double-sided surface with its normal turned round, and one that leans to the sky then looks
// into the ground: such places would be half as bright. So every triangle is there twice instead, once for each side, with the same normals; the one that looks away is never drawn
function twice(g) {
  const n = g.index?.count ?? g.attributes.position.count, was = g.index?.array || Uint32Array.from({ length: n }, (_, i) => i), I = new was.constructor(n * 2); I.set(was); for (let k = 0; k < n; k += 3) { I[n + k] = was[k]; I[n + k + 1] = was[k + 2]; I[n + k + 2] = was[k + 1]; }
  g.setIndex(new BufferAttribute(I, 1)); return g;
}

/** What the loader gives -> one group of plain meshes in metres, lit like the map. light: brighter or darker than that; deep: how far its hem goes down, for a hilltop */
export function dress(scene, light = 1, deep = 0) {
  const out = new Group(), v = new Vector3(), turn = new Matrix3(); scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!o.isMesh) return; const from = o.geometry, m = o.material; if (!m.map) throw new Error("its picture is missing"); if (!from.attributes.normal) from.computeVertexNormals();
    const { position: p, normal: n, uv } = from.attributes, P = new Float32Array(p.count * 3), N = new Float32Array(p.count * 3), T = new Float32Array(p.count * 2), g = new BufferGeometry(); turn.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < p.count; i++) {   // as plain floats, whatever way of packing the file has: WebGPU does not take every one of them
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).toArray(P, i * 3); v.fromBufferAttribute(n, i).applyNormalMatrix(turn); v.y += BEND; v.normalize().toArray(N, i * 3); T[i * 2] = uv.getX(i); T[i * 2 + 1] = uv.getY(i);
    }
    g.setAttribute("position", new BufferAttribute(P, 3)); g.setAttribute("normal", new BufferAttribute(N, 3)); g.setAttribute("uv", new BufferAttribute(T, 2)); g.setIndex(from.index); m.map.anisotropy = 8;
    const paint = new MeshLambertMaterial({ map: m.map }); paint.color.copy(m.color).multiplyScalar(LIGHT * light); if (deep) out.add(hem(g, deep)); out.add(new Mesh(m.side === DoubleSide ? twice(g) : g, paint));
  });
  if (!out.children.length) throw new Error("there is nothing in it"); return out;
}

/** How high it stands, seen from above: squares of `step` metres with the highest point in each, NaN where there is nothing. So that the camera stays out of the walls. */
export function tops(object, step = 0) {
  const box = new Box3(), size = new Vector3(), meshes = object.children.filter((o) => o.name !== "hem"); for (const o of meshes) { o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox); } box.getSize(size); step ||= Math.max(1, Math.max(size.x, size.z) / 160);
  const x0 = Math.floor(box.min.x / step) * step, z0 = Math.floor(box.min.z / step) * step, cols = Math.max(1, Math.ceil((box.max.x - x0) / step)), rows = Math.max(1, Math.ceil((box.max.z - z0) / step)), high = new Float32Array(cols * rows).fill(NaN);
  const put = (i, j, y) => { const k = Math.min(j, rows - 1) * cols + Math.min(i, cols - 1); if (!(high[k] >= y)) high[k] = y; };
  for (const { geometry: { attributes: { position: { array: P } }, index } } of meshes) {
    const I = index?.array, n = I ? I.length : P.length / 3, at = (k) => { const q = (I ? I[k] : k) * 3; return [(P[q] - x0) / step, P[q + 1], (P[q + 2] - z0) / step]; };
    for (let k = 0; k + 2 < n; k += 3) {   // the corners of each triangle, and the middles of the squares that lie in it
      const [a, b, c] = [at(k), at(k + 1), at(k + 2)], d = (b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0]); for (const [x, y, z] of [a, b, c]) put(Math.floor(x), Math.floor(z), y); if (Math.abs(d) < 1e-6) continue;
      for (let j = Math.floor(Math.min(a[2], b[2], c[2])); j + 0.5 <= Math.max(a[2], b[2], c[2]); j++) for (let i = Math.floor(Math.min(a[0], b[0], c[0])); i + 0.5 <= Math.max(a[0], b[0], c[0]); i++) {
        const u = ((i + 0.5 - a[0]) * (c[2] - a[2]) - (j + 0.5 - a[2]) * (c[0] - a[0])) / d, w = ((b[0] - a[0]) * (j + 0.5 - a[2]) - (b[2] - a[2]) * (i + 0.5 - a[0])) / d; if (u >= 0 && w >= 0 && u + w <= 1) put(i, j, a[1] + u * (b[1] - a[1]) + w * (c[1] - a[1]));
      }
    }
  }
  return { x0, z0, step, cols, rows, high, wide: Math.max(size.x, size.z), top: box.max.y };
}

// The highest square of a grid within `room` metres of a place, -Infinity where there is nothing. x and z from the middle of the temple
function highest({ x0, z0, step, cols, rows, high }, x, z, room) {
  let y = -Infinity; const u = x - x0, w = z - z0; for (let j = Math.max(0, Math.floor((w - room) / step)); j < rows && j * step <= w + room; j++) for (let i = Math.max(0, Math.floor((u - room) / step)); i < cols && i * step <= u + room; i++) if (high[j * cols + i] > y) y = high[j * cols + i]; return y;
}

/** open(name): a promise of what a loader made of that file. change(t): something about this temple is different now. most: so many near models at the same time. */
export function makeModels({ host, list, open, change = () => {}, most = 4 }) {
  const { map } = host, all = list.map((t) => ({ ...t, y: t.on === "terrain" ? null : 0, group: new Group(), far: null, near: null, coming: false, wrong: "", tries: 0, next: 0, since: null, seen: 0, away: Infinity, back: null, grid: null, land: null }));   // y: how high it stands, null: nowhere, there is no ground. back: brings the plain houses back
  for (const t of all) { t.group.name = t.id; t.group.position.set(t.at[0], t.y || 0, t.at[1]); t.group.visible = t.y !== null; host.group.add(t.group); }
  const drop = (o) => { o.traverse((c) => c.material?.map?.source?.data?.close?.()); host.remove(o); };   // the unpacked picture leaves the memory at once, not some day
  let clock = 0;

  function settle(t) {   // one of the two is seen; and the plain houses are there when there is none
    const here = Boolean(t.near || t.far); if (t.far) t.far.visible = !t.near; if (here) t.grid ??= tops(t.far || t.near);
    if (t.on === "terrain") stand(t); if (here && !t.back && t.hide.length) t.back = map.without(t.hide, true); else if (!here && t.back) { t.back(); t.back = null; }
    change(t);
  }
  function stand(t) {   // on the mountains. They come from another plugin, which may start later than this one, or be switched off
    const land = host.ask("ground"); if (t.land === land) return; t.land = land; t.y = land ? land.heightAt(...t.at) + (t.raise || 0) : null; t.group.visible = Boolean(land); t.group.position.y = t.y || 0; change(t);
  }
  async function load(t, kind) {
    try { const o = dress(await open(t.id + (kind === "far" ? "-far" : "") + ".glb"), t.light, t.on === "terrain" ? HEM : 0); if (!host.alive()) return drop(o); t[kind] = o; t.group.add(o); t.wrong = ""; }
    catch (e) { if (!host.alive()) return; t.wrong = String(e?.message || e); console.warn(`${t.id}, ${kind}:`, t.wrong); }
    settle(t);
  }
  async function bring(t) {
    t.coming = true; change(t); await load(t, "near"); if (!host.alive()) return; t.coming = false;
    if (!t.near) t.next = t.tries++ < 3 ? clock + 5000 * 2 ** t.tries : Infinity;   // it did not come: once more after 10, 20 and 40 seconds
    else { t.tries = 0; const old = all.filter((o) => o.near && o !== t).sort((a, b) => b.away - a.away); while (old.length >= most) give(old.shift()); }   // the furthest go first
    change(t);
  }
  function give(t) { drop(t.near); t.near = null; settle(t); }

  return {
    all,
    /** The far ones, all at the same time. Ends when each of them is there or cannot be had */
    start: () => Promise.all(all.map((t) => load(t, "far"))),
    /** A few times a second. eye: where the camera is; wanted: the temple somebody looks at */
    step(ms, eye, wanted = null) {
      clock = ms; for (const t of all) { if (t.on === "terrain") stand(t); t.away = t === wanted ? 0 : eye.distanceTo(t.group.position); }
      const close = all.filter((t) => t.y !== null && t.away < 150 + 3 * (t.grid?.wide || 40)).sort((a, b) => a.away - b.away);
      for (const t of all) {
        const n = close.indexOf(t); if (n < 0) { t.since = null; if (t.near && ms - t.seen > STAY) give(t); continue; }
        t.since ??= ms; t.seen = ms; if (n < most && !t.near && !t.coming && ms >= t.next && (t === wanted || ms - t.since >= SOON)) bring(t);
      }
    },
    /** What lies under a ray: { t, point }, or null. fine: on the near model, when it is there */
    hit(ray, fine = false) {
      let best = null; for (const t of all) { const o = t.group.visible && ((fine && t.near) || t.far || t.near), h = o && ray.intersectObject(o, true)[0]; if (h && !(best?.d < h.distance)) best = { t, point: h.point, d: h.distance }; } return best;
    },
    /** How high a temple stands at a place of the map, the highest within `room` metres; -Infinity where there is none */
    topAt: (x, z, room = 1) => all.reduce((top, t) => (t.grid && t.y !== null ? Math.max(top, t.y + highest(t.grid, x - t.at[0], z - t.at[1], room)) : top), -Infinity),
    /** The plain houses come back and the unpacked pictures go; the host takes the rest away */
    end() { for (const t of all) { t.back?.(); for (const o of [t.near, t.far]) if (o) drop(o); t.back = t.near = t.far = null; } },
  };
}
