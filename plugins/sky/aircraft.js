// The aircraft on the map: takes the reports, hands them to the engine (engine.js, the same in engine.wasm), draws what the
// engine writes, and keeps the camera with the one that was picked. The engine flies an aircraft on between two reports.
import * as THREE from "three";
import { MOST, IN_SIZE, ST_SIZE } from "./engine.js";
import { oneShape } from "./plane.js";
import { drawRegion } from "./region.js";
import { lengthOf, USUAL } from "./types.js";
import { between, code, codes, place } from "./way.js";

const BLUE = 0x2b7de9, LAND = 0xb3c6a4, DARK = 0x14343f;
const RINGS = [50, 100, 200, 400]; // kilometres
const commas = (n) => Math.round(n).toLocaleString("en-US");

// onList(planes, seconds since the last answer): for the page. home: where "far away" is counted from
const CALM = matchMedia("(prefers-reduced-motion: reduce)");
export function makeAircraft({ host, engine, onList, onGone }) {
  const { scene, camera, controls, label, painted, map } = host, xy = (lat, lon) => map.xz(lat, lon), put3 = (o) => { host.group.add(o); return o; };
  const shape = oneShape(); shape.computeBoundingBox(); const LONG = shape.boundingBox.max.z - shape.boundingBox.min.z, FOOT = -shape.boundingBox.min.y;   // how long the shape is, and how far its wheels are under its origin
  const mesh = new THREE.InstancedMesh(shape, new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }), MOST);
  mesh.frustumCulled = false; mesh.count = 0; put3(mesh);
  const lines = (n, opacity) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity, fog: false })); l.frustumCulled = false; g.setDrawRange(0, 0); return put3(l); };
  const TAIL = 40, poles = lines(MOST, 0.45), tails = lines(MOST * TAIL, 0.8);   // straight down to the ground; the way it came
  // the far ground, seen only when the camera goes far up: a disc, rings with their distance, towns, the four directions
  const wide = new THREE.Group(); wide.visible = false; put3(wide);
  const flat = (g, color, order) => { const m = painted(g.rotateX(-Math.PI / 2), color, order); m.material.fog = order === -2; wide.add(m); return m; };
  const disc = flat(new THREE.CircleGeometry(700000, 96), LAND, -2);
  const grid = new THREE.BufferGeometry(), gp = [];   // a line every 5 km, so that one sees how fast one flies: there is no map out there
  for (let k = -90; k <= 90; k++) gp.push(k * 5000, 0, -450000, k * 5000, 0, 450000, -450000, 0, k * 5000, 450000, 0, k * 5000);
  grid.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
  const net = new THREE.LineSegments(grid, new THREE.LineBasicMaterial({ color: 0x96ab88, depthTest: false, depthWrite: false })); net.renderOrder = -11.5; wide.add(net);
  // Rings with their distance, and the land itself: borders, rivers, towns (region.js). They lie on top of whatever ground there is
  const rings = new THREE.Group(); rings.visible = false; wide.add(rings);
  for (const km of RINGS) { const m = new THREE.Mesh(new THREE.RingGeometry(km * 1000 - km * 5, km * 1000 + km * 5, 160).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x8fc3d2, transparent: true, opacity: 0.4, depthTest: false, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 10; rings.add(m); }
  const signs = RINGS.map((km) => { const o = label("l-ring", 0, 0, km * 1000); o.element.textContent = km + " กม."; o.visible = false; return { o, rank: 0, from: km * 9000 }; });
  drawRegion(host, rings).then((names) => { signs.push(...names); }, (e) => console.warn("region.json: " + (e.message || e)));

  const planes = new Map(), slots = new Array(MOST).fill(null);   // by its 24-bit address; by its number in the engine
  const SKY = scene.background.getHex(); let high = false, ms = 0;
  let top = 0, last = 0, tailAt = 0, tidyAt = 0, lead = null, glide = 0;
  const S = () => engine, now = () => performance.now();

  function report(p, due) {   // due: seconds until the next report
    let a = planes.get(p.id); const fresh = !a;
    if (fresh) {
      const slot = slots.indexOf(null); if (slot < 0) return;
      const tag = label("l-plane", 0, 0, 0); tag.center.set(0.5, 1.5); tag.element.innerHTML = "<b></b><span></span>"; tag.visible = false;
      a = { id: p.id, slot, tag, tail: [] }; slots[slot] = a; planes.set(p.id, a); top = Math.max(top, slot + 1);
    }
    const made = now() - p.age * 1000, gap = fresh ? 0 : (made - a.made) / 1000, landed = !fresh && p.ground && !a.ground;
    if (!fresh && made <= a.made + 200) return;   // the same report again: the engine has flown on from it already
    p.course = p.track; if (p.ft == null) p.ft = a.ft ?? 0; if (p.track == null) p.track = a.track ?? 0; if (p.kt == null) p.kt = a.kt ?? null;   // not every report has everything
    const t = ((p.ground ? p.head ?? p.track : p.track) * Math.PI) / 180, hx = Math.sin(t), hz = -Math.cos(t), s = S(), [x, z] = xy(p.lat, p.lon);
    let v = (p.kt ?? 0) * 0.514444, push = 0;
    if (!fresh && p.ground && a.ground && (x - a.x) * hx + (z - a.z) * hz < -2) v = -v;   // it came tail first: it is being pushed back
    if (p.ground && p.age > 60) v = 0;   // silent on the ground: it has parked
    if (gap > 0.8 && gap < 40 && v > 0) push = landed && v > 20 ? -1.6 : (v - a.v) / gap;   // just landed: it brakes, as those we measured (1.3 to 1.9 m/s2)
    const stood = a.stand; Object.assign(a, p, { made, x, z, v, stand: null });
    // How high the ground lies under it. The engine counts every height from there: on all airports the wheels stand on the ground, and nobody flies
    // inside a hill or sinks into the lowlands. When the real ground comes after the aircraft, those that stand are put on it at once
    const foot = host.ask("ground")?.heightAt(x, z) ?? 0, i = a.slot * 3 + 1, rolls = !fresh && p.ground && !landed; if (rolls && Math.abs(foot - a.foot) > 5) a.tail = []; a.foot = foot;
    s.IN.set([x, p.ground ? 0 : Math.max(0, p.m - foot), z, hx, hz, v, p.ground || p.age > 100 ? 0 : (p.fpm ?? 0) * 0.00508, p.ground || p.age > 100 ? 0 : (p.turn * Math.PI) / 180, p.age, push, due, p.ground ? 1 : 0, lengthOf(p.type, p.kind) / LONG, FOOT], a.slot * IN_SIZE);
    s.POS[i] = rolls ? 0 : s.POS[i] - foot; s.put(a.slot, fresh || stood ? 1 : 0); s.POS[i] += foot;   // the stand was a guess: it does not slide from there, it is where it says
  }
  function forget(a) { S().drop(a.slot); slots[a.slot] = null; planes.delete(a.id); host.remove(a.tag); if (lead === a) { lead = null; onGone(a); } }

  const V = new THREE.Vector3(), P = (a, out) => out.fromArray(S().POS, a.slot * 3);
  const km = (a) => Math.hypot(S().POS[a.slot * 3], S().POS[a.slot * 3 + 2]) / 1000;
  const rests = (a) => a.ground && now() - a.made > 60000;   // it has parked and switched its transponder off
  // One that fell silent on the ground of Chiang Mai has rolled on to its stand, where no receiver sees it; the airport plugin says to which, by its best guess
  function park() {
    const port = host.ask("airport"); if (!port?.stand) return; const t = now(), s = S();
    for (const a of [...planes.values()].filter((a) => a.ground && !a.stand && t - a.made > 150000 && km(a) < 6).sort((p, q) => p.made - q.made)) {
      const long = lengthOf(a.type, a.kind), to = port.stand({ x: a.x, z: a.z, track: a.track, long }, new Set([...planes.values()].map((q) => q.stand).filter(Boolean))); if (!to) continue;
      Object.assign(a, { stand: to.ref, x: to.x, z: to.z, track: to.track, kt: 0, v: 0, tail: [], foot: 0 }); const h = (to.track * Math.PI) / 180; s.IN.set([to.x, a.m ?? 0, to.z, Math.sin(h), -Math.cos(h), 0, 0, 0, 0, 0, 15, 1, long / LONG, FOOT], a.slot * IN_SIZE); s.put(a.slot, 1);
    }
  }
  const facts = (a) => rests(a) ? `${a.type || "ไม่ทราบรุ่น"} · จอดอยู่` : `${a.type || "ไม่ทราบรุ่น"} · ${a.ground ? "บนพื้น" : "สูง " + commas(a.ft * 0.3048) + " ม." + (a.fpm > 300 ? " ↑" : a.fpm < -300 ? " ↓" : "")}${a.kt == null ? "" : ` · ${commas(a.kt * 1.852)} กม./ชม.`}`;
  // Which names have room. The picked aircraft first, then where it comes from and goes to, then the others from near to far, then the
  // places on the ground. A name that would cover one that is there already stays away
  function names(w, h, all, inside) {
    const kept = [], far = camera.position.distanceTo(controls.target);
    const place = (o, wide, high) => {
      const e = o.element; V.copy(o.position).project(camera); const W = (e.offsetWidth || wide) + 6, H = (e.offsetHeight || high) + 4, x = (V.x * w) / 2 + (0.5 - o.center.x) * W, y = (-V.y * h) / 2 + (0.5 - o.center.y) * H;
      const hit = V.z > 1 || Math.abs(x) - W / 2 > w / 2 || Math.abs(y) - H / 2 > h / 2 || kept.some((k) => Math.abs(k[0] - x) < (k[2] + W) / 2 && Math.abs(k[1] - y) < (k[3] + H) / 2);
      e.classList.toggle("hid", hit); if (!hit) kept.push([x, y, W, H]);
    };
    const plane = (a) => {
      const e = a.tag.element; a.tag.visible = a === lead ? !inside : all; if (!a.tag.visible) return;
      const way = codes(a); e.children[0].textContent = a.call || a.reg || a.id.toUpperCase(); e.children[1].textContent = way ? [way, ...facts(a).split(" · ").slice(1)].join(" · ") : facts(a);
      e.classList.toggle("on", a === lead); e.classList.toggle("short", inside); a.tag.center.y = a === lead ? 3.2 : 1.7; place(a.tag, 150, 24);
    };
    const sign = (n) => { n.o.visible = high && !inside && !n.off && far < n.from; if (n.o.visible) place(n.o, 60, 20); };
    if (lead) plane(lead); ends.forEach(sign);
    for (const [a] of [...planes.values()].filter((a) => a !== lead).map((a) => [a, P(a, V).distanceTo(camera.position)]).sort((p, q) => p[1] - q[1])) plane(a);
    signs.forEach(sign);
  }
  // First everything flies on: before the camera moves. In real time: an aircraft does not fly 3 times as fast when the traffic does
  function step() {
    const t = now(), dt = last ? Math.min((t - last) / 1000, 5) : 0; last = t;
    for (const a of planes.values()) if (t - a.made > 100000) S().ST[a.slot * ST_SIZE + 6] = S().ST[a.slot * ST_SIZE + 7] = 0;   // the source is silent: straight on and level, never into the ground
    while (top && !slots[top - 1]) top--;
    const e0 = performance.now(), far = camera.position.distanceTo(controls.target), s = S(); for (const a of planes.values()) s.POS[a.slot * 3 + 1] -= a.foot;
    s.step(top, dt, camera.position.x, camera.position.y, camera.position.z, 1, (USUAL / LONG) * (0.0002 + 0.00065 * Math.max(0, Math.min((far - 8000) / 18000, 1))));   // as big as they are, an A320 up to 5 km away; further off a sign that is big enough to be seen, for all the same
    for (const a of planes.values()) { s.POS[a.slot * 3 + 1] += a.foot; s.MAT[a.slot * 16 + 13] += a.foot; }
    ms += (performance.now() - e0 - ms) * 0.05;
  }
  // After every answer: who was missing in it for 100 s is gone. While the source is silent (heard stands still) they fly on, ten minutes at most.
  // So nobody loses his seat because the tab was hidden or the source had a pause
  function sift(heard) { const t = now(); for (const a of planes.values()) { const long = a.ground && km(a) < 6 ? 90 * 60000 : 0; if (heard - a.made > (long || 100000) || t - a.made > (long || 600000)) forget(a); } }   // one that has parked at Chiang Mai is silent, but it still stands there
  // Then what is drawn. how: "sky" the names of all show, "seat" from inside the picked one, "" only the aircraft
  function draw(how) {
    const t = now(), s = S(), far = camera.position.distanceTo(controls.target), inside = how === "seat", w = host.stage.clientWidth, h = host.stage.clientHeight;
    mesh.count = top; mesh.visible = top > 0; if (top) { mesh.instanceMatrix.array.set(s.MAT.subarray(0, top * 16)); if (inside && lead) mesh.instanceMatrix.array.fill(0, lead.slot * 16, lead.slot * 16 + 16); mesh.instanceMatrix.needsUpdate = true; }
    const up = !inside && far > 4200 * map.K, land = host.ask("ground");   // land: the real ground, when that plugin is on
    wide.visible = up || Boolean(how); map.ground.visible = !wide.visible;   // from far up a dark ground, as on a radar screen: white aircraft show on it
    if (up !== high) { high = up; disc.material.color.set(up ? DARK : LAND); scene.background.set(up ? 0x0d252d : SKY); rings.visible = up; for (const l of [poles, tails]) l.material.color.set(up ? 0x7cc4ff : BLUE); }
    net.visible = !up && !land; disc.visible = up || !land;   // where there is a real ground, one sees how fast one flies without lines; and in the lowlands the flat one would hang over one's head
    poles.visible = tails.visible = Boolean(how) && !inside;
    const g = poles.geometry.attributes.position; let n = 0;
    for (const a of planes.values()) { const i = a.slot * 3, foot = land ? land.heightAt(s.POS[i], s.POS[i + 2]) : 0; a.over = s.POS[i + 1] - foot; a.tag.position.fromArray(s.MAT, a.slot * 16 + 12); g.setXYZ(n++, s.POS[i], s.POS[i + 1], s.POS[i + 2]); g.setXYZ(n++, s.POS[i], foot, s.POS[i + 2]); }
    poles.geometry.setDrawRange(0, n); g.needsUpdate = true;
    if (t - tailAt > 1500) {
      tailAt = t; const q = tails.geometry.attributes.position; let m = 0;
      for (const a of planes.values()) { a.tail.push([...s.POS.subarray(a.slot * 3, a.slot * 3 + 3)]); if (a.tail.length > TAIL) a.tail.shift(); for (let k = 1; k < a.tail.length; k++) { q.setXYZ(m++, ...a.tail[k - 1]); q.setXYZ(m++, ...a.tail[k]); } }
      tails.geometry.setDrawRange(0, m); q.needsUpdate = true;
    }
    if (t - tidyAt > 200) { tidyAt = t; drawWay(how); names(w, h, Boolean(how), inside); }
  }
  // The camera and the picked aircraft. follow(): every frame, after a glide to it, along with it. join(how) says from where: "map" the picture
  // only moves over to it and goes along, as wide as it was and from the same side; "track" nearer, so that one can tell it from its neighbours;
  // "out" at its wing. Orbit and zoom stay with the hand all the time.
  const was = new THREE.Vector3(), off = new THREE.Vector3(), to = new THREE.Vector3(), from = new THREE.Vector3(); let of = null, way0 = "map", held = null;
  // From how far: one that stands or rolls is looked at with its taxiway, one that is low with the city under it, one far up with its neighbours
  const reach = (a) => (a.ground ? [500, 1100] : a.m < 3000 ? [4000, 9000 + a.m * 5] : [16000, 60000]);
  const back = (a) => { if (Math.hypot(from.x, from.z) < from.length() * 0.1) from.set(0, 37000, 30000); const [least, most] = reach(a); off.copy(from); if (off.y < off.length() * 0.45) off.y = off.length() * 0.6; return off.setLength(Math.max(least, Math.min(most, from.length()))); };
  // Wide: as far away as one is, but never so near that only the aircraft fills the picture
  const wideOf = (a) => { const least = a.ground ? 2600 : a.m < 3000 ? 14000 : 30000, d = from.length(); if (d < least * 0.35) return back(a).setLength(least); return off.copy(from).setLength(Math.max(d, least)); };
  function hold() { held = camera.position.clone().sub(controls.target); }   // somebody sits down in the cockpit: this is the view to come back to
  function join(how) {
    way0 = how; from.subVectors(camera.position, controls.target); of = null; glide = 1;
    if (held) { if (how === "map") from.copy(held); held = null; if (lead?.ground) from.setLength(Math.min(from.length(), 6000)); }
  }
  function follow(real) {
    if (!lead) return false;
    P(lead, V); const c = camera.position;
    if (of === lead) { c.add(to.subVectors(V, was)); controls.target.add(to); }
    of = lead; was.copy(V); if (!glide) return true;
    if (way0 === "map") wideOf(lead); else if (way0 === "out") { const i = lead.slot * 16, M = S().MAT, l = Math.hypot(M[i + 8], M[i + 10]) || 1, L = Math.max(14, lengthOf(lead.type, lead.kind)); off.set((-M[i + 8] / l) * L * 4.2 + (M[i + 10] / l) * L * 1.4, L * 1.4, (-M[i + 10] / l) * L * 4.2 - (M[i + 8] / l) * L * 1.4); } else back(lead);   // behind its left wing, as far as it is long
    const k = CALM.matches ? 1 : 1 - Math.exp(-real / 0.45); controls.target.lerp(V, k); c.lerp(to.copy(V).add(off), k);
    if (c.distanceTo(to) < off.length() * 0.012) glide = 0;
    return true;
  }
  // The way of the picked aircraft over the map, along the great circle: what lies behind it as a line, what is ahead in dashes
  const WAY = 120, way = lines(WAY, 0.9); way.material.color.set(0xffd166); way.material.depthTest = false; way.renderOrder = 13;
  // Both ends have a sign: at the airport, or, when that lies beyond the map, where the way leaves it
  const ends = ["from", "to"].map((k) => { const o = label("l-end", 0, 0, 0); o.visible = false; return { k, o, rank: -1, from: Infinity, off: true }; }), RIM = 430000;
  function drawWay(how) {
    way.visible = Boolean(lead?.way && high && how); for (const e of ends) e.off = !way.visible; if (!way.visible) return;
    const g = way.geometry.attributes.position, i = lead.slot * 3, me = map.latLon(S().POS[i], S().POS[i + 2]), m = WAY / 2; let n = 0;
    for (const e of ends) {
      const dash = e.k === "to", s = lead.way[e.k], on = between(...me, s.lat, s.lon), at = (t) => xy(...on(t)), near = (k) => (k / m) ** 2;   // short pieces near the aircraft, long ones far away
      for (let k = 0; k < m; k++) { const t0 = near(k), t1 = dash ? t0 + (near(k + 1) - t0) * 0.55 : near(k + 1), p = at(t0), q = at(t1); g.setXYZ(n++, p[0], 0, p[1]); g.setXYZ(n++, q[0], 0, q[1]); }
      let t = 1; while (t > 0.02 && Math.hypot(...at(t)) > RIM) t -= 0.01; const [x, z] = at(t); e.o.position.set(x, 0, z);
      const text = `${dash ? "ไป" : "จาก"} ${place(s)} ${code(s)}`; if (e.o.element.textContent !== text) e.o.element.textContent = text;
    }
    way.geometry.setDrawRange(0, n); g.needsUpdate = true;
  }
  function named(px, py) { for (const a of planes.values()) { const e = a.tag.element, r = a.tag.visible && !e.classList.contains("hid") && e.getBoundingClientRect(); if (r && px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) return a; } return null; }   // whose name is under the pointer
  function pick(px, py, rect, reach) {   // the aircraft under the pointer, or null: within `reach` points of its middle, or of its whole length when one is close to it
    let best = null, bd = 1; const near = rect.height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    for (const a of planes.values()) { const r = Math.max(reach, (lengthOf(a.type, a.kind) * 0.5 * near) / P(a, V).distanceTo(camera.position)); V.project(camera); if (V.z > 1) continue; const dx = ((V.x + 1) / 2) * rect.width + rect.left - px, dy = ((1 - V.y) / 2) * rect.height + rect.top - py, d = (dx * dx + dy * dy) / (r * r); if (d < bd) { bd = d; best = a; } }
    return best;
  }
  function end() { scene.background.set(SKY); map.ground.visible = true; }
  return {
    planes, report, step, draw, join, hold, follow, pick, named, sift, park, rests, km, facts, end, stay() { glide = 0; }, choose(a) { lead = a; of = null; }, leave() { lead = null; of = null; },
    flight: () => ({ a: lead, planes, kmHome: km(lead), old: (now() - lead.made) / 1000, engineMs: ms }), get lead() { return lead; }, get high() { return high; }, get ms() { return ms; },
  };
}
