// The ways of the Sun over the city: one arc for each month, on its 15th, and the day that is shown as a bold one with the Sun on it. Like a dome over the
// place one looks at. The directions are real (sun.js), the size of the dome is not. The 15th, because on the 21st the arcs of two months fall together.
import * as THREE from "three";
import { daylight, midnight, monthOf, sunAt } from "./sun.js";
const RAD = Math.PI / 180, SIDES = 5, NS = "http://www.w3.org/2000/svg";
/** From sunrise to sunset of that day: unit vectors, x east, y up, z south */
export const toward = ({ az, alt }) => { const h = Math.max(0, alt) * RAD, a = az * RAD; return [Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)]; };
export function arc(ms, steps = 48) { const from = midnight(ms), [up, down] = daylight(ms); return Array.from({ length: steps + 1 }, (_, i) => toward(sunAt(from + (up + ((down - up) * i) / steps) * 6e4))); }
export const fifteenth = (year, month) => Date.UTC(year, month, 15, 5);
/** The names in the order of their arcs, out from the dome: one below the other when the ends stand so, else side by side in two rows. ends: [x, y] on the screen, one: [w, h] of the widest name,
 *  room: [left, top, right, bottom], middle: the middle of the dome, sun: names keep clear of it -> the middles of the names, none on another */
export function spread(ends, [a, b], room, middle, sun) {
  const xs = ends.map((e) => e[0]), ys = ends.map((e) => e[1]), wide = Math.max(...xs) - Math.min(...xs) > 1.3 * (Math.max(...ys) - Math.min(...ys)), main = wide ? 0 : 1, over = 1 - main, step = wide ? (a + 5) / 2 : b + 2;
  const order = ends.map((_, i) => i).sort((p, q) => ends[p][main] - ends[q][main]), at = []; order.forEach((i, k) => at.push(Math.max(ends[i][main], k ? at[k - 1] + step : -1e9)));
  const half = (wide ? a : b) / 2, off = order.reduce((v, i, k) => v + ends[i][main] - at[k], 0) / at.length, move = Math.max(room[main] + half - at[0], Math.min(room[main + 2] - half - at.at(-1), off));
  const out = ends.reduce((v, e) => v + e[over], 0) / ends.length < middle[over] ? -1 : 1, far = out * Math.max(...[...ends, sun].map((e) => out * e[over])), size = (wide ? b : a) / 2, line = Math.max(room[over] + size, Math.min(room[over + 2] - size, far + out * (24 + size)));
  const found = []; order.forEach((i, k) => { const m = at[k] + move, o = line + (wide && k % 2 ? out * (b + 3) : 0); found[i] = wide ? [m, o] : [o, m]; }); return found;
}
// A round string along points. Lines are one pixel wide on every screen, and a closed line of three.js does not work in WebGPU: so all arcs are meshes
function string(points, r) {
  const p = [], index = [], T = new THREE.Vector3(), U = new THREE.Vector3(), W = new THREE.Vector3(), n = points.length, middle = new THREE.Vector3().crossVectors(new THREE.Vector3(...points[0]), new THREE.Vector3(...points[n >> 1])).normalize();
  points.forEach((q, i) => { const a = points[Math.max(0, i - 1)], b = points[Math.min(n - 1, i + 1)]; T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); U.crossVectors(middle, T).normalize(); W.crossVectors(T, U); for (let s = 0; s < SIDES; s++) { const c = Math.cos((s / SIDES) * 2 * Math.PI) * r, d = Math.sin((s / SIDES) * 2 * Math.PI) * r; p.push(q[0] + U.x * c + W.x * d, q[1] + U.y * c + W.y * d, q[2] + U.z * c + W.z * d); if (i < n - 1) { const e = i * SIDES + s, f = i * SIDES + ((s + 1) % SIDES); index.push(e, f, e + SIDES, f, f + SIDES, e + SIDES); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(index); return g;
}
function glow() { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,214,90,.85)"); r.addColorStop(0.35, "rgba(255,196,60,.5)"); r.addColorStop(1, "rgba(255,180,40,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function makePaths(host, names) {
  const { camera, stage } = host, dome = new THREE.Group(); dome.visible = false; host.group.add(dome);
  const thin = new THREE.MeshBasicMaterial({ color: 0xe3a93c, fog: false, transparent: true, opacity: 0.8, depthWrite: false }), bold = new THREE.MeshBasicMaterial({ color: 0xf28a14, fog: false }), arcs = names.map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), thin); m.frustumCulled = false; dome.add(m); return m; }), day = new THREE.Mesh(new THREE.BufferGeometry(), bold); day.frustumCulled = false; dome.add(day);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: glow(), fog: false, transparent: true, depthWrite: false })), disc = new THREE.Mesh(new THREE.CircleGeometry(0.05, 40), new THREE.MeshBasicMaterial({ color: 0xfffbe0, fog: false, transparent: true, depthTest: false })); halo.renderOrder = 6; disc.renderOrder = 7; dome.add(halo, disc);
  const labels = names.map((n) => { const o = host.label("sun-month", 0, 0, 0, true), e = document.createElement("span"); e.textContent = n; o.element.append(e); o.box = e; o.visible = false; return o; });
  let on = true, here = false, year = 0, date = 0, ends = [], west = true, last = "", R = 1, lines = null; const V = new THREE.Vector3(), C = new THREE.Vector3();
  const seen = () => { dome.visible = on && here; for (const o of labels) o.visible = dome.visible; if (lines) lines.style.display = dome.visible ? "" : "none"; last = ""; }, swap = (m, g) => { m.geometry.dispose(); m.geometry = g; };
  function at(ms) {
    const y = new Date(ms + 7 * 36e5).getUTCFullYear(); if (y !== year) { year = y; ends = arcs.map((m, i) => { const p = arc(fifteenth(y, i)); swap(m, string(p, 0.0042)); return [p[0], p.at(-1)]; }); last = ""; }
    if (midnight(ms) !== date) { date = midnight(ms); swap(day, string(arc(ms), 0.0125)); labels.forEach((o, i) => o.element.firstChild.classList.toggle("on", i === monthOf(ms))); } const s = toward(sunAt(ms)); halo.position.set(...s); disc.position.set(...s); last = "";
  }
  function place(x, z, r) { R = r; dome.position.set(x, 0, z); dome.scale.setScalar(r); last = ""; }
  function draw() {   // the names stand at the ends that are further away, and out from the dome
    if (!dome.visible) return; halo.quaternion.copy(camera.quaternion); disc.quaternion.copy(camera.quaternion); const w = stage.clientWidth, h = stage.clientHeight, key = camera.matrixWorldInverse.elements.map((v) => v.toFixed(4)).join() + [w, h, camera.fov]; if (key === last) return;
    const lean = (camera.position.x - dome.position.x) / R; if (Math.abs(lean) > 0.08 || !last) west = lean > 0; const screen = (x, y, z) => { V.set(x * R + dome.position.x, y * R, z * R + dome.position.z).project(camera); return [((V.x + 1) * w) / 2, ((1 - V.y) * h) / 2, V.z]; }; C.set(...screen(0, 0, 0));
    if (!lines) { lines = document.createElementNS(NS, "svg"); lines.setAttribute("class", "sun-lines"); lines.setAttribute("aria-hidden", "true"); lines.append(...names.map(() => document.createElementNS(NS, "path"))); host.layer.prepend(lines); }
    const spots = labels.map((o, i) => { const e = ends[i][west ? 1 : 0]; o.position.set(e[0] * R + dome.position.x, 0, e[2] * R + dome.position.z); return screen(...e); }), away = spots.some((q) => q[2] > 1 || q[0] < 0 || q[0] > w || q[1] < 0 || q[1] > h); lines.style.display = away ? "none" : "";
    const box = labels.map((o) => { const e = o.element.firstChild; return [e.offsetWidth, e.offsetHeight]; }), one = [Math.max(...box.map((q) => q[0])), Math.max(...box.map((q) => q[1]))], q = disc.position, found = spread(spots, one, [6, 74, w - 6, h - 100], C.toArray(), screen(q.x, q.y, q.z));
    labels.forEach((o, i) => { const e = o.element.firstChild, [x, y] = found[i], [X, Y] = spots[i]; e.style.visibility = away ? "hidden" : ""; e.style.transform = `translate(${(x - X).toFixed(1)}px,${(y - Y).toFixed(1)}px)`; const k = Math.min(0.99, box[i][0] / 2 / (Math.abs(X - x) || 1), box[i][1] / 2 / (Math.abs(Y - y) || 1)); lines.children[i].setAttribute("d", `M${X.toFixed(1)} ${Y.toFixed(1)}L${(x + (X - x) * k).toFixed(1)} ${(y + (Y - y) * k).toFixed(1)}`); });   // when one has come so near that ends lie outside the picture, the names stay away
    last = box.some((q) => !q[0]) ? "" : key;   // a new name is in the page only after its first frame: measured in the next
  }
  return { at, place, draw, dome, labels, set on(v) { on = v; seen(); }, get on() { return on; }, set here(v) { here = v; seen(); }, get west() { return west; } };
}
