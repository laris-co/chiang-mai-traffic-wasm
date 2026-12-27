// The buildings: reads buildings.bin (tools/make-buildings.py makes it and describes the file) and draws it in squares of
// 1 km. A square outside the picture is skipped by the renderer, so a close view of one street does not pay for the city.
import { BufferAttribute, BufferGeometry, Color, Mesh, MeshLambertMaterial, ShapeUtils, Vector2 } from "three";

export function readBuildings(file) {   // { n, start, xz, height, flag }: the corners of building i are xz[start[i] * 2] .. xz[start[i + 1] * 2 - 1], in metres
  const b = new Uint8Array(file), head = new DataView(file), n = head.getUint32(4, true), corners = head.getUint32(8, true);
  if (String.fromCharCode(...b.subarray(0, 4)) !== "CMB1") throw new Error("not a building file");
  let at = 12;
  const whole = () => { let v = 0, s = 0, c; do { c = b[at++]; v |= (c & 127) << s; s += 7; } while (c > 127); return v; };
  const signed = () => { const v = whole(); return v & 1 ? -(v + 1) / 2 : v / 2; };
  const start = new Uint32Array(n + 1), xz = new Float32Array(corners * 2), height = new Float32Array(n), flag = new Uint8Array(n);
  let firstX = 0, firstZ = 0, c = 0;
  for (let i = 0; i < n; i++) {
    let x = (firstX += signed()), z = (firstZ += signed());
    const m = whole(), h = whole(); height[i] = (h >> 2) / 10; flag[i] = h & 3;   // 1 = a place of worship, 2 = the height is assumed
    for (let k = 0; k < m; k++) { if (k) { x += signed(); z += signed(); } xz[c * 2] = x / 10; xz[c * 2 + 1] = z / 10; c++; }
    start[i + 1] = c;
  }
  if (c !== corners || at !== b.length) throw new Error("the building file is broken");
  return { n, start, xz, height, flag };
}

const SQUARE = 1000, GOLD = new Color(0xe2b55c);
const RAMP = [[3, 0xf6f3ec], [7, 0xebe7dc], [14, 0xd3dae0], [30, 0xaebfcf], [60, 0x8fa7bd]].map(([m, c]) => [m, new Color(c)]);   // the higher, the bluer
function tone(h, out) {
  let k = 1; while (k < RAMP.length - 1 && h > RAMP[k][0]) k++;
  const [a, ca] = RAMP[k - 1], [b, cb] = RAMP[k];
  return out.copy(ca).lerp(cb, Math.min(1, Math.max(0, (h - a) / (b - a))));
}

// more(ms) makes squares for about that many milliseconds, those nearest to (cx, cz) first, and gives the number still to come.
// The page calls it once a frame: the picture is there at once and the houses come in after it.
// split = false: the corners of a building are shared by its walls and its roof, and the graphics card finds the flat sides
// itself (flatShading), which takes the least memory. split = true: every side has corners and a direction of its own. WebGPU
// needs that: there three.js reads the slope between neighbouring points wrongly along the edges, which shows as dark dots.
// covered(x, z, outline): something better stands there, the building with its middle at that place is left out; outline() gives its corners. redo(outlines) makes the
// squares under those outlines again, after the answer of covered() has changed. tint(fn): fn(i, colour) may change the colour of building i; null: all
// have their own again.
export function makeBuildings(data, scene, { cx = 0, cz = 0, split = false, covered = null } = {}) {
  const { n, start, xz, height, flag } = data, squares = new Map(), paint = new Color(), own = [0, 0, 0]; let shade = null;
  function colour(i) {   // into own, as bytes
    if (flag[i] & 1) paint.copy(GOLD); else tone(height[i], paint);
    paint.multiplyScalar(0.94 + (((i * 2654435761) >>> 0) % 1000) / 10000);   // no two neighbours quite the same
    shade?.(i, paint); own[0] = Math.min(255, paint.r * 255); own[1] = Math.min(255, paint.g * 255); own[2] = Math.min(255, paint.b * 255);
  }
  for (let i = 0; i < n; i++) {
    const x = Math.floor(xz[start[i] * 2] / SQUARE), z = Math.floor(xz[start[i] * 2 + 1] / SQUARE), key = x * 4096 + z;
    let s = squares.get(key); if (!s) squares.set(key, (s = { x, z, d: Math.hypot((x + 0.5) * SQUARE - cx, (z + 0.5) * SQUARE - cz), list: [], mesh: null }));
    s.list.push(i);
  }
  const todo = [...squares.values()].sort((a, b) => b.d - a.d), material = new MeshLambertMaterial({ vertexColors: true, flatShading: !split });
  const middle = (i) => { let x = 0, z = 0; const n = start[i + 1] - start[i]; for (let k = start[i]; k < start[i + 1]; k++) { x += xz[k * 2]; z += xz[k * 2 + 1]; } return [x / n, z / n]; };
  const outline = (i) => Array.from({ length: start[i + 1] - start[i] }, (_, k) => [xz[(start[i] + k) * 2], xz[(start[i] + k) * 2 + 1]]);
  function square(s) {
    const list = covered ? s.list.filter((i) => !covered(...middle(i), () => outline(i))) : s.list; if (!list.length) return;
    let corners = 0; for (const i of list) corners += start[i + 1] - start[i];
    const most = corners * (split ? 5 : 2), pos = new Float32Array(most * 3), col = new Uint8Array(most * 4), nor = split ? new Int8Array(most * 4) : null, idx = new (most > 65535 ? Uint32Array : Uint16Array)(corners * 9);
    let v = 0, o = 0, r = 0, g = 0, b = 0;   // points and index numbers written so far; the colour of the building at hand
    const point = (x, y, z, nx, ny, nz) => {
      pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; col[v * 4] = r; col[v * 4 + 1] = g; col[v * 4 + 2] = b; col[v * 4 + 3] = 255;
      if (nor) { nor[v * 4] = nx * 127; nor[v * 4 + 1] = ny * 127; nor[v * 4 + 2] = nz * 127; }
      return v++;
    };
    const side = (a, c, d) => { idx[o++] = a; idx[o++] = c; idx[o++] = d; };
    for (const i of list) {
      const s = start[i], m = start[i + 1] - s, h = height[i], X = (k) => xz[(s + (k % m)) * 2], Z = (k) => xz[(s + (k % m)) * 2 + 1];
      colour(i); [r, g, b] = own;
      let area = 0, left = 0, right = 0;
      for (let k = 0; k < m; k++) {
        area += X(k) * Z(k + 1) - X(k + 1) * Z(k);
        const turn = (X(k + 1) - X(k)) * (Z(k + 2) - Z(k + 1)) - (Z(k + 1) - Z(k)) * (X(k + 2) - X(k + 1)); if (turn > 0) left++; else if (turn < 0) right++;
      }
      const out = area < 0 ? 1 : -1, wall = (a, c, d, e) => { if (area < 0) { side(a, c, d); side(a, d, e); } else { side(a, d, c); side(a, e, d); } };   // corners in the order: down, down, up, up; the front to the outside
      let top = v;
      if (split) {
        for (let k = 0; k < m; k++) {
          const dx = X(k + 1) - X(k), dz = Z(k + 1) - Z(k), l = Math.hypot(dx, dz) || 1, nx = (-dz / l) * out, nz = (dx / l) * out;
          wall(point(X(k), 0, Z(k), nx, 0, nz), point(X(k + 1), 0, Z(k + 1), nx, 0, nz), point(X(k + 1), h, Z(k + 1), nx, 0, nz), point(X(k), h, Z(k), nx, 0, nz));
        }
        top = v; for (let k = 0; k < m; k++) point(X(k), h, Z(k), 0, 1, 0);
      } else {
        const down = v; for (let k = 0; k < m; k++) point(X(k), 0, Z(k)); top = v; for (let k = 0; k < m; k++) point(X(k), h, Z(k));
        for (let k = 0; k < m; k++) { const k1 = (k + 1) % m; wall(down + k, down + k1, top + k1, top + k); }
      }
      if (!left || !right) for (let k = 1; k < m - 1; k++) area < 0 ? side(top, top + k, top + k + 1) : side(top, top + k + 1, top + k);   // no dent in the outline: a fan will do
      else {
        const line = []; for (let k = 0; k < m; k++) line.push(new Vector2(X(k), Z(k)));
        for (const [a, c, d] of ShapeUtils.triangulateShape(line, [])) {
          const p = line[a], q = line[c], w = line[d], up = (q.y - p.y) * (w.x - p.x) - (q.x - p.x) * (w.y - p.y) > 0;
          up ? side(top + a, top + c, top + d) : side(top + a, top + d, top + c);
        }
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(pos, 3)); geometry.setAttribute("color", new BufferAttribute(col, 4, true));
    if (nor) geometry.setAttribute("normal", new BufferAttribute(nor, 4, true));
    geometry.setIndex(new BufferAttribute(idx.subarray(0, o), 1));
    s.mesh = new Mesh(geometry, material); s.shown = list; scene.add(s.mesh);
  }
  return {
    squares: todo.length, n,
    more(ms) { const t0 = performance.now(); while (todo.length && performance.now() - t0 < ms) square(todo.pop()); return todo.length; },
    tint(fn) {
      shade = fn; for (const s of squares.values()) {
        if (!s.mesh) continue; const c = s.mesh.geometry.attributes.color, a = c.array; let v = 0;
        for (const i of s.shown) { colour(i); for (let k = (start[i + 1] - start[i]) * (split ? 5 : 2); k > 0; k--, v += 4) { a[v] = own[0]; a[v + 1] = own[1]; a[v + 2] = own[2]; } } c.needsUpdate = true;
      }
    },
    redo(outlines) {
      for (const p of outlines) {
        const xs = p.map((c) => c[0]), zs = p.map((c) => c[1]), [x0, x1, z0, z1] = [Math.min(...xs) - 200, Math.max(...xs), Math.min(...zs) - 200, Math.max(...zs) + 200].map((v) => Math.floor(v / SQUARE));   // a building belongs to the square of its first corner
        for (let x = x0; x <= x1 + 1; x++) for (let z = z0; z <= z1; z++) { const s = squares.get(x * 4096 + z); if (!s || todo.includes(s)) continue; if (s.mesh) { scene.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh = null; } todo.push(s); }
      }
    },
  };
}
