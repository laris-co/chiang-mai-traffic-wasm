// The twelve signs as a band round the city, tilted as the sky is at that moment. What has not risen is left away. Where the band comes out of the ground
// in the east is the ลัคนา. The planets hang where they are among the signs; how far away they are is not shown.
import * as THREE from "three";
import { direction } from "./engine.js";
const STEP = 1.5, PLACE = 18.7883, COLOURS = [0xe8a33d, 0x3f7fc4], LINE = 0xfff3d6;
const TINT = ["", 0xffd34d, 0xf3f4f8, 0xff6d4a, 0x9fd18b, 0xffa95c, 0xfff0c2, 0xc9b27a, 0x8d96a8, 0x8d96a8, 0x86dbe2, 0x86a4ff];
// fine: for a ring close round something else, a temple. Narrow and pale, and what stands before a planet hides it
export function makeRing(host, R, signs, fine = false) {
  const HALF = fine ? 2.6 : 7, size = fine ? 0.62 : 1; let O = [0, 0, 0];
  const group = new THREE.Group(); host.group.add(group); const steps = 360 / STEP, flat = { fog: false, transparent: true, depthWrite: false, side: THREE.DoubleSide };
  const mesh = (material, most) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(most * 3), 3).setUsage(THREE.DynamicDrawUsage)); const Kind = material.isLineBasicMaterial ? THREE.LineSegments : THREE.Mesh, m = new Kind(g, material); m.frustumCulled = false; group.add(m); return m; };
  const bands = COLOURS.map((color) => mesh(new THREE.MeshBasicMaterial({ ...flat, color, opacity: fine ? 0.5 : 0.62 }), steps * 6)), lines = mesh(new THREE.LineBasicMaterial({ color: LINE, fog: false }), steps * 4 + 24);
  const names = signs.map((s) => host.label(fine ? "rasi-sign fine" : "rasi-sign", 0, 0, 0, true)), balls = TINT.map((c, n) => { if (!n) return null; const m = new THREE.Mesh(new THREE.SphereGeometry(size * (n < 3 ? 0.03 : 0.021), 24, 16), new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: true, depthTest: fine })); m.renderOrder = 2; group.add(m); return m; }), tags = TINT.map((_, n) => host.label((n ? "rasi-star" : "rasi-star rasi-lagna") + (fine ? " fine" : ""), 0, 0, 0, true));
  const marks = TINT.map((_, n) => { if (!n) return null; const m = new THREE.Mesh(new THREE.RingGeometry(size * 0.027, size * 0.036, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, ...flat, depthTest: fine })); m.renderOrder = 3; m.visible = false; group.add(m); return m; }), signsOf = TINT.map((_, n) => { const o = n ? host.label("rasi-star rasi-birth", 0, 0, 0, true) : null; if (o) o.visible = false; return o; });   // the planets of a birth day: open rings on the same band
  for (const o of [...names, ...tags, ...signsOf.slice(1)]) { const e = document.createElement("span"); o.element.append(e); o.box = e; }
  const write = (o, text) => { const s = o.element.firstChild; if (s.textContent !== text) { s.textContent = text; o.w = 0; } }; names.forEach((o, i) => write(o, signs[i])); const put = (o, d, k = 1) => { o.position.set(O[0] + d[0] * R * k, O[1] + d[1] * R * k, O[2] + d[2] * R * k); return o; };
  function set(sky, bodies, birth = []) {
    const dir = (lon, lat) => direction(lon, lat, sky, PLACE), from = sky.ayanamsa, fill = [[], []], edge = [], up = (d) => d[1] > 0;
    let a = [dir(from, -HALF), dir(from, HALF)]; for (let i = 1; i <= steps; i++) { const lon = from + i * STEP, b = [dir(lon, -HALF), dir(lon, HALF)], s = Math.floor(((i - 1) * STEP) / 30); if (up(a[0]) && up(a[1]) && up(b[0]) && up(b[1])) { fill[s % 2].push(a[0], b[0], a[1], a[1], b[0], b[1]); edge.push(a[0], b[0], a[1], b[1]); } a = b; }
    for (let s = 0; s < 12; s++) { const e = [dir(from + s * 30, -HALF), dir(from + s * 30, HALF)]; if (e.every(up)) edge.push(...e); const d = dir(from + s * 30 + 15, 0); put(names[s], d); names[s].visible = d[1] > 0.05; }
    [[bands[0], fill[0]], [bands[1], fill[1]], [lines, edge]].forEach(([m, points]) => { const p = m.geometry.attributes.position; points.forEach((d, i) => p.setXYZ(i, O[0] + d[0] * R, O[1] + d[1] * R, O[2] + d[2] * R)); p.needsUpdate = true; m.geometry.setDrawRange(0, points.length); });
    for (const b of bodies) { const d = dir(b.lon, b.lat), seen = b.n === 0 || d[1] > 0.01; if (balls[b.n]) { put(balls[b.n], d); balls[b.n].visible = seen; } put(tags[b.n], d); tags[b.n].visible = seen; write(tags[b.n], b.n ? (fine ? b.name : `${b.mark} ${b.name}`) : `ลัคนา ${signs[b.sign]}`); }
    setBirth(sky, birth);
  }
  function setBirth(sky, birth) {
    for (let n = 1; n < TINT.length; n++) { const b = birth.find((q) => q.n === n), d = b && direction(b.sign * 30 + b.degree + sky.ayanamsa, b.lat, sky, PLACE), seen = Boolean(b) && d[1] > 0.01; marks[n].visible = signsOf[n].visible = seen; if (seen) { put(marks[n], d, 0.995); put(signsOf[n], d); write(signsOf[n], b.mark); } }
  }
  // The names, every frame: a planet's stands beside it, that of a sign on its part of the band, and none on another. Each takes the first place that is free
  const V = new THREE.Vector3(), order = [...tags, ...signsOf.slice(1), ...names], points = order.length - names.length; let last = "";
  function place({ x, y, z, R: r }) { if (r === R && O[0] === x && O[1] === y && O[2] === z) return; O = [x, y, z]; R = r; scale(); last = ""; }
  const scale = () => { for (const m of [...balls, ...marks]) m?.scale.setScalar(R); }; scale();
  function show(on) { if (group.visible === on) return; group.visible = on; for (const o of [...names, ...tags, ...signsOf]) if (o && !on) o.visible = false; last = ""; }
  function arrange(camera, w, h, free = []) {   // free: parts of the picture where no name may lie
    for (const m of marks) if (m?.visible) m.quaternion.copy(camera.quaternion);
    const spots = order.map((o) => { if (!o.visible) return null; V.copy(o.position).project(camera); return V.z < 1 ? [((V.x + 1) * w) / 2, ((1 - V.y) * h) / 2] : null; }), key = spots.map((p) => (p ? `${p[0].toFixed(0)},${p[1].toFixed(0)}` : "-")).join() + order.map((o) => o.w).join() + free.flat().map(Math.round); if (key === last) return;
    const kept = [...free, ...spots.slice(1, points).filter(Boolean).map(([x, y]) => [x - 10, y - 10, x + 10, y + 10])];
    order.forEach((o, i) => {
      const p = spots[i], e = o.element.firstChild; if (!p) return; if (!o.w) { o.w = e.offsetWidth; o.h = e.offsetHeight; } const a = o.w / 2 + 2, b = o.h / 2 + 1, tries = i < points ? [] : [[0, 0]];
      for (let k = 0; k < (free.length ? 9 : i < points ? 6 : 3); k++) { const v = 14 + b + k * 2 * b, s = 15 + a; tries.push([0, -v], [0, v], [-s, -k * 2 * b], [s, -k * 2 * b], [-s, k * 2 * b], [s, k * 2 * b]); }
      const within = ([x, y]) => (p[0] + x - a > 2 && p[0] + x + a < w - 2 && p[1] + y - b > 2 && p[1] + y + b < h - 2), at = (!fine || within([0, 0])) && tries.find((q) => within(q) && (([x, y]) => !kept.some((q) => p[0] + x - a < q[2] && p[0] + x + a > q[0] && p[1] + y - b < q[3] && p[1] + y + b > q[1]))(q)); e.style.visibility = at ? "" : "hidden"; if (!at) return; e.style.transform = `translate(${at[0].toFixed(1)}px,${at[1].toFixed(1)}px)`; kept.push([p[0] + at[0] - a, p[1] + at[1] - b, p[0] + at[0] + a, p[1] + at[1] + b]);
    }); if (order.some((o, i) => spots[i] && !o.w)) { last = ""; return; }   // a new name is in the page only after its first frame: measure it in the next
    last = spots.map((p) => (p ? `${p[0].toFixed(0)},${p[1].toFixed(0)}` : "-")).join() + order.map((o) => o.w).join() + free.flat().map(Math.round);
  }
  return { set, arrange, place, show, end() { for (const o of [...names, ...tags, ...signsOf]) if (o) host.remove(o); }, group, names, tags, balls, marks };
}
