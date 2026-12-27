// The live sky: real aircraft around Chiang Mai, from sky.json (tools/sky.ts asks adsb.lol, or a receiver of your own). The page
// hands every report to the engine (src/sky.js, the same in engine.wasm). The engine flies the aircraft on between two reports
// and writes the matrices that are drawn here.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { makePlane } from "./eyes.js";
import { MOST, IN_SIZE } from "../src/sky.js";

const EAST = 111320 * Math.cos((18.7883 * Math.PI) / 180), NORTH = 110640, BLUE = 0x2b7de9, LAND = 0xb3c6a4, DARK = 0x14343f;
const RINGS = [50, 100, 200, 400], TOWNS = [["ลำปาง", 18.2888, 99.4908], ["เชียงราย", 19.9105, 99.8406], ["แม่ฮ่องสอน", 19.302, 97.9654], ["พะเยา", 19.1665, 99.9019], ["แพร่", 18.1446, 100.1403], ["น่าน", 18.7756, 100.773]];
const xOf = (lon) => (lon - 98.9859) * EAST, zOf = (lat) => (18.7883 - lat) * NORTH;
const commas = (n) => Math.round(n).toLocaleString("en-US");

// makePlane() is some twenty small shapes: here they become one shape that carries its colours, so all aircraft are one drawing
function oneShape() {
  const g = makePlane(), parts = []; g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); p.applyMatrix4(o.matrixWorld);
    const n = p.attributes.position.count, col = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.material.color.toArray(col, i * 3);
    const q = new THREE.BufferGeometry(); q.setAttribute("position", p.attributes.position); q.setAttribute("normal", p.attributes.normal); q.setAttribute("color", new THREE.BufferAttribute(col, 3)); parts.push(q);
  });
  return mergeGeometries(parts);
}

export function makeSky({ scene, camera, engine, label, painted, ground, look, onPick, onReady, $ }) {   // look(): the point the camera looks at
  const mesh = new THREE.InstancedMesh(oneShape(), new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }), MOST);
  mesh.frustumCulled = false; mesh.count = 0; scene.add(mesh);
  const lines = (n, opacity) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity, fog: false })); l.frustumCulled = false; g.setDrawRange(0, 0); scene.add(l); return l; };
  const TAIL = 40, poles = lines(MOST, 0.45), tails = lines(MOST * TAIL, 0.8);   // straight down to the ground; the way it came
  // the far ground, seen only when the camera goes far up: a disc, rings with their distance, towns, the four directions
  const wide = new THREE.Group(); wide.visible = false; scene.add(wide);
  const flat = (g, color, order) => { const m = painted(g.rotateX(-Math.PI / 2), color, order); m.material.fog = order === -2; wide.add(m); return m; };
  const disc = flat(new THREE.CircleGeometry(700000, 96), LAND, -2);
  const grid = new THREE.BufferGeometry(), gp = [];   // a line every 5 km, so that one sees how fast one flies: there is no map out there
  for (let k = -90; k <= 90; k++) gp.push(k * 5000, 0, -450000, k * 5000, 0, 450000, -450000, 0, k * 5000, 450000, 0, k * 5000);
  grid.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
  const net = new THREE.LineSegments(grid, new THREE.LineBasicMaterial({ color: 0x96ab88, depthTest: false, depthWrite: false })); net.renderOrder = -11.5; wide.add(net);
  for (const km of RINGS) flat(new THREE.RingGeometry(km * 1000 - km * 6, km * 1000 + km * 6, 128), 0x3f7382, -1);
  const signs = [];
  const put = (cls, text, x, z) => { const o = label(cls, x, 0, z); o.element.textContent = text; o.visible = false; wide.add(o); signs.push(o); };
  for (const km of RINGS) put("l-ring", km + " กม.", 0, km * 1000);
  for (const [n, lat, lon] of TOWNS) put("l-town", n, xOf(lon), zOf(lat));
  put("l-ring", "เหนือ", 0, -112000); put("l-ring", "ตะวันออก", 118000, 0); put("l-ring", "ตะวันตก", -118000, 0); put("l-home", "เชียงใหม่", 0, 9000);

  const planes = new Map(), slots = new Array(MOST).fill(null);   // by its 24-bit address; by its number in the engine
  const SKY = scene.background.getHex(); let high = false;
  let top = 0, okAt = null, source = "", live = false, last = 0, tailAt = 0, tidyAt = 0, listAt = 0, lead = null, glide = 0, mode = "map";   // mode, of the aircraft that was picked: map = only looked at, track = the map follows it, out = beside it, in = in its cockpit
  const S = () => engine.sky, now = () => performance.now();

  function report(p) {
    let a = planes.get(p.id); const fresh = !a;
    if (fresh) {
      const slot = slots.indexOf(null); if (slot < 0) return;
      const tag = label("l-plane", 0, 0, 0); tag.center.set(0.5, 1.5); tag.element.innerHTML = "<b></b><span></span>"; tag.visible = false; scene.add(tag);
      a = { id: p.id, slot, tag, tail: [] }; slots[slot] = a; planes.set(p.id, a); top = Math.max(top, slot + 1);
    }
    const made = now() - p.age * 1000;
    if (!fresh && made <= a.made + 200) return;   // the same report again: the engine has flown on from it already
    if (p.ft == null) p.ft = a.ft ?? 0;
    Object.assign(a, p, { made });
    const t = (p.track * Math.PI) / 180, s = S();
    s.IN.set([xOf(p.lon), p.m, zOf(p.lat), Math.sin(t), -Math.cos(t), p.kt * 0.514444, p.ground ? 0 : p.fpm * 0.00508, (p.turn * Math.PI) / 180, p.age], a.slot * IN_SIZE);
    s.put(a.slot, fresh ? 1 : 0);
  }
  function forget(a) { S().drop(a.slot); slots[a.slot] = null; planes.delete(a.id); scene.remove(a.tag); a.tag.element.remove(); if (lead === a) { lead = null; onPick(null); } }

  let hurry = false, timer = 0;
  async function ask() {
    if (document.hidden) return addEventListener("visibilitychange", ask, { once: true });   // nobody looks: nothing is asked
    let wait = 15;
    try {
      const r = await fetch(hurry ? "sky.json?fast" : "sky.json", { cache: "no-store" });
      if (!live && !r.ok) return;   // a plain copy of the page, with no server that knows the sky: it stays away
      const d = await r.json(); if (!Array.isArray(d.planes)) { if (!live) return; throw new Error("no list"); }
      engine.sync(); d.planes.forEach(report); if (d.old != null) okAt = now() - d.old * 1000; source = d.source; wait = d.next + 0.3;
      if (!live) { live = true; onReady(source); }
    } catch { if (!live) return; }
    clearTimeout(timer); timer = setTimeout(ask, Math.max(2, Math.min(wait, 300)) * 1000);
  }
  ask();

  const V = new THREE.Vector3(), P = (a, out) => out.fromArray(S().POS, a.slot * 3);
  const km = (a) => Math.hypot(S().POS[a.slot * 3], S().POS[a.slot * 3 + 2]) / 1000;
  const facts = (a) => `${a.type || "ไม่ทราบรุ่น"} · ${a.ground ? "บนพื้น" : "สูง " + commas(a.ft * 0.3048) + " ม." + (a.fpm > 300 ? " ↑" : a.fpm < -300 ? " ↓" : "")} · ${commas(a.kt * 1.852)} กม./ชม.`;
  const rows = [...$("#sky-list").querySelectorAll("button")];
  for (const b of rows) b.onclick = () => { const a = planes.get(b.dataset.id); if (a) ride(a); };
  function ride(a, how = mode === "map" ? "map" : mode) { lead = a; mode = how; glide = 1; from.subVectors(camera.position, look()); onPick(a); }
  function list() {
    const all = [...planes.values()].sort((a, b) => km(a) - km(b)), old = okAt === null ? 0 : (now() - okAt) / 1000;
    $("#sky-note").textContent = okAt === null ? "ยังไม่ได้ข้อมูลเครื่องบิน" : `${all.length} ลำในรัศมี 460 กม. · ${old < 60 ? `ข้อมูลเมื่อ ${Math.round(old)} วินาทีก่อน` : `ข้อมูลขาดไป ${Math.round(old / 60)} นาที`}`;
    rows.forEach((b, i) => { const a = all[i]; b.parentNode.hidden = !a; if (!a) return; b.dataset.id = a.id; b.classList.toggle("on", a === lead); b.children[0].textContent = a.call || a.id.toUpperCase(); b.children[1].textContent = `${commas(km(a))} กม.`; b.children[2].textContent = facts(a); });
  }
  function names(w, h, all, inside) {   // the names, nearest to the camera first; one that would cover another stays away
    const kept = [], near = [...planes.values()].map((a) => [a, P(a, V).distanceTo(camera.position)]).sort((p, q) => (q[0] === lead) - (p[0] === lead) || p[1] - q[1]);
    for (const [a] of near) {
      const e = a.tag.element; a.tag.visible = a === lead ? !inside : all; if (!a.tag.visible) continue;
      e.children[0].textContent = a.call || a.id.toUpperCase(); e.children[1].textContent = facts(a); e.classList.toggle("on", a === lead); a.tag.center.y = a === lead ? 3.2 : 1.7;
      P(a, V).project(camera); const x = (V.x * w) / 2, y = (-V.y * h) / 2, W = (e.offsetWidth || 150) + 6, H = (e.offsetHeight || 40) + 6;
      const hit = V.z > 1 || kept.some((k) => Math.abs(k[0] - x) < (k[2] + W) / 2 && Math.abs(k[1] - y) < (k[3] + H) / 2);
      e.classList.toggle("hid", hit); if (!hit) kept.push([x, y, W, H]);
    }
  }
  // Every frame. far: how far the camera is from what it looks at; skyView: the names of all aircraft show
  function update(far, skyView, w, h, inside) {
    const t = now(), dt = last ? Math.min((t - last) / 1000, 5) : 0; last = t;   // real time: an aircraft does not fly 3 times as fast when the traffic does
    if (!live) return;
    for (const a of planes.values()) if (t - a.made > 100000) forget(a);        // not heard of for 100 s
    while (top && !slots[top - 1]) top--;
    const s = S(); s.step(top, dt, camera.position.x, camera.position.y, camera.position.z, 1.8, 0.0015);
    mesh.count = top; mesh.visible = top > 0; if (top) { mesh.instanceMatrix.array.set(s.MAT.subarray(0, top * 16)); if (inside && lead) mesh.instanceMatrix.array.fill(0, lead.slot * 16, lead.slot * 16 + 16); mesh.instanceMatrix.needsUpdate = true; }
    const up = far > 26000; wide.visible = up || Boolean(lead); ground.visible = !wide.visible;   // from far up a dark ground, as on a radar screen: white aircraft show on it
    if (up !== high) { high = up; disc.material.color.set(up ? DARK : LAND); scene.background.set(up ? 0x0d252d : SKY); net.visible = !up; for (const o of signs) o.visible = up; for (const l of [poles, tails]) l.material.color.set(up ? 0x7cc4ff : BLUE); }
    poles.visible = tails.visible = (skyView || Boolean(lead)) && !inside;
    const g = poles.geometry.attributes.position; let n = 0;
    for (const a of planes.values()) { const i = a.slot * 3; a.tag.position.fromArray(s.POS, i); g.setXYZ(n++, s.POS[i], s.POS[i + 1], s.POS[i + 2]); g.setXYZ(n++, s.POS[i], 0, s.POS[i + 2]); }
    poles.geometry.setDrawRange(0, n); g.needsUpdate = true;
    if (t - tailAt > 1500) {
      tailAt = t; const q = tails.geometry.attributes.position; let m = 0;
      for (const a of planes.values()) { a.tail.push([...s.POS.subarray(a.slot * 3, a.slot * 3 + 3)]); if (a.tail.length > TAIL) a.tail.shift(); for (let k = 1; k < a.tail.length; k++) { q.setXYZ(m++, ...a.tail[k - 1]); q.setXYZ(m++, ...a.tail[k]); } }
      tails.geometry.setDrawRange(0, m); q.needsUpdate = true;
    }
    if (t - tidyAt > 200) { drawWay(); tidyAt = t; names(w, h, skyView || inside, inside); }
    if (t - listAt > 1000) { listAt = t; list(); }
  }
  const was = new THREE.Vector3(), off = new THREE.Vector3(), to = new THREE.Vector3(), from = new THREE.Vector3(); let of = null;
  // Every frame while an aircraft is picked. First a glide to it: on the map from the side one looks from now and near enough to
  // tell it from its neighbours, beside it to a place behind its wing. Then the camera keeps up with it, except in the mode "map".
  // Orbit and zoom stay with the hand all the time.
  function follow(controls, real) {
    P(lead, V); const c = camera.position;
    if (of === lead && (mode !== "map" || glide)) { c.add(to.subVectors(V, was)); controls.target.add(to); }
    of = lead; was.copy(V); if (!glide) return;
    if (mode === "out") { const i = lead.slot * 16, M = S().MAT, l = Math.hypot(M[i + 8], M[i + 10]) || 1; off.set((-M[i + 8] / l) * 170, 55, (-M[i + 10] / l) * 170); }
    else { off.copy(from); if (off.y < off.length() * 0.45) off.y = off.length() * 0.6; off.setLength(Math.max(16000, Math.min(60000, from.length()))); }
    const k = 1 - Math.exp(-real / 0.45); controls.target.lerp(V, k); c.lerp(to.copy(V).add(off), k);
    if (c.distanceTo(to) < off.length() * 0.012) glide = 0;
  }
  // The way of the picked aircraft over the map, along the great circle: what lies behind it as a line, what is ahead in dashes
  const WAY = 120, way = lines(WAY, 0.9); way.material.color.set(0xffd166); way.material.depthTest = false; way.renderOrder = -1; let going = null;
  function route(r) { going = r; way.visible = false; }
  function drawWay() {
    way.visible = Boolean(going && lead && high && mode !== "in"); if (!way.visible) return;
    const at = (lat, lon) => { const p = (lat * Math.PI) / 180, l = (lon * Math.PI) / 180; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; }, back = ([x, y, z]) => [xOf((Math.atan2(y, x) * 180) / Math.PI), zOf((Math.atan2(z, Math.hypot(x, y)) * 180) / Math.PI)];
    const g = way.geometry.attributes.position, [from, to] = going.leg.map((i) => going.stops[i]), i = lead.slot * 3, me = [98.9859 + S().POS[i] / EAST, 18.7883 - S().POS[i + 2] / NORTH]; let n = 0;
    for (const [a, b, dash] of [[at(from.lat, from.lon), at(me[1], me[0]), false], [at(me[1], me[0]), at(to.lat, to.lon), true]]) {
      const w = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) || 1e-9, on = (t) => { const p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w); return back([p * a[0] + q * b[0], p * a[1] + q * b[1], p * a[2] + q * b[2]]); };
      const m = WAY / 2, near = (k) => (dash ? (k / m) ** 2 : 1 - (1 - k / m) ** 2);   // short pieces near the aircraft, long ones far away
      for (let k = 0; k < m; k++) { const t0 = near(k), t1 = dash ? t0 + (near(k + 1) - t0) * 0.55 : near(k + 1), p = on(t0), q = on(t1); g.setXYZ(n++, p[0], 0, p[1]); g.setXYZ(n++, q[0], 0, q[1]); }
    }
    way.geometry.setDrawRange(0, n); g.needsUpdate = true;
  }
  function pick(px, py, rect, reach) {   // the aircraft under the pointer, or null
    let best = null, bd = reach * reach;
    for (const a of planes.values()) { P(a, V).project(camera); if (V.z > 1) continue; const dx = ((V.x + 1) / 2) * rect.width + rect.left - px, dy = ((1 - V.y) / 2) * rect.height + rect.top - py, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = a; } }
    return best;
  }
  return { planes, update, route, km, facts, hurry(on) { if (hurry === on) return; hurry = on; if (on && live) { clearTimeout(timer); ask(); } }, follow, pick, ride, stop() { lead = null; of = null; mode = "map"; }, stay() { glide = 0; }, go(how) { if (!lead) return; from.subVectors(camera.position, look()); mode = how; of = null; glide = 1; }, flight: () => ({ a: lead, planes, kmHome: km(lead), old: (now() - lead.made) / 1000 }), get lead() { return lead; }, get mode() { return mode; }, get gliding() { return glide > 0; }, get live() { return live; }, get source() { return source; } };
}
