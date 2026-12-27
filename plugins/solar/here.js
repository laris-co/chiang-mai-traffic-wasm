// The sky from Chiang Mai. One stands above the old city and looks round: below are the streets, round the horizon the real mountains, in between
// the real aircraft, and over all that the real sky with the names of what is in it: Sun, Moon with its phase, planets, stars and the figures that
// people see in them. It hangs in the scene of the map and is drawn before the city, so mountains and houses hide what stands behind them.
//
// makeEye turns the camera (there at once), makeHere is the sky (there when the calculator is). Directions are those of the map: x east, y up,
// z south; angles in degrees, the azimuth from the north over the east.
import * as THREE from "three";
import { LOOK, MOON, glow } from "./scene.js";
import { AZIMUTH, DISTANCE, SEEN } from "./engine.js";

const RAD = Math.PI / 180, FAR = 1000, { clamp, lerp } = THREE.MathUtils, soft = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const HOME = new THREE.Vector3(0, 130, 0), WIDE = 62, NARROW = 9;
export const STAR = 100;   // what one can pick: 0 to 8 a body, as in LOOK; from here on a star with a name
export const toward = (az, alt, out = new THREE.Vector3()) => out.set(Math.cos(alt * RAD) * Math.sin(az * RAD), Math.sin(alt * RAD), -Math.cos(alt * RAD) * Math.cos(az * RAD));
export const angles = (d) => [((Math.atan2(d.x, -d.z) / RAD) + 360) % 360, Math.asin(clamp(d.y, -1, 1)) / RAD];

// ---------- where one looks
export function makeEye({ camera, controls, stage, calm = () => false }) {
  const q = new THREE.Quaternion(), turn = new THREE.Euler();
  let yaw = 287, pitch = 20, fov = WIDE, to = { yaw, pitch, fov }, slow = false, way = null;
  // From the map one comes here in two steps, so that nobody asks where the city has gone: first down to the old city, looking level over the roofs to the
  // horizon, the same way as before; then the eyes go up and round to the stars, while the day turns into the hour that is chosen. The second step waits
  // until somebody has said where to look (face), but not for ever
  const TAKES = 3.6, LEVEL = -3, HALF = 0.46;
  function enter(jump) {
    way = null; if (jump) return; const f = camera.getWorldDirection(new THREE.Vector3()); if (Math.hypot(f.x, f.z) < 0.05) f.set(0, 1, 0).applyQuaternion(camera.quaternion);   // straight down: what is up in the picture
    yaw = angles(f)[0]; pitch = LEVEL; to = { yaw, pitch: 20, fov: WIDE }; slow = true; way = { k: 0, waits: 0, from: yaw, at: camera.position.clone(), q: camera.quaternion.clone(), fov: camera.fov, go: false, fast: false, still: calm() };   // still: for those who want no motion the same two steps as two pictures
  }
  function leave() {   // the next view takes the camera from here: it looks down at the city, with the lens of the map
    camera.fov = 40; camera.updateProjectionMatrix(); controls.target.copy(toward(yaw, 0)).multiplyScalar(900); way = null;
  }
  function move(dt) {
    if (way?.still) {
      way.waits += dt; if (way.waits < 1.1 || (!way.go && way.waits < 4)) { q.setFromEuler(turn.set(LEVEL * RAD, -way.from * RAD, 0, "YXZ")); camera.position.copy(HOME); camera.quaternion.copy(q); if (camera.fov !== WIDE) { camera.fov = WIDE; camera.updateProjectionMatrix(); } return true; }
      yaw = to.yaw; pitch = to.pitch; way = null;
    }
    if (way) {
      way.k = Math.min(1, way.k + dt / (way.fast ? 0.8 : TAKES)); if (way.k > HALF && !way.go && (way.waits += dt) < 4) way.k = HALF;
      const down = soft(0, 0.5, way.k), up = soft(HALF, 1, way.k); yaw = lerp(way.from, to.yaw, up); pitch = lerp(LEVEL, to.pitch, up); fov = to.fov;
      if (way.k === 1) way = null; else { q.setFromEuler(turn.set(pitch * RAD, -yaw * RAD, 0, "YXZ")); camera.position.lerpVectors(way.at, HOME, down); camera.quaternion.slerpQuaternions(way.q, q, down); camera.fov = lerp(way.fov, fov, down); camera.updateProjectionMatrix(); return true; }
    }
    const k = calm() ? 1 : 1 - Math.exp(-dt / (slow ? 0.3 : 0.06)); yaw += (to.yaw - yaw) * k; pitch += (to.pitch - pitch) * k; fov += (to.fov - fov) * k;
    q.setFromEuler(turn.set(pitch * RAD, -yaw * RAD, 0, "YXZ")); const lens = fov;
    camera.position.copy(HOME); camera.quaternion.copy(q);
    if (Math.abs(camera.fov - lens) > 0.01) { camera.fov = lens; camera.updateProjectionMatrix(); }
    return true;
  }
  const face = (az, alt, wide, at) => { const d = ((az - yaw + 540) % 360) - 180; to = { yaw: yaw + d, pitch: clamp(alt, -14, 89), fov: wide || to.fov }; slow = true; if (way) way.go = true; if (at) { yaw = to.yaw; pitch = to.pitch; } };   // at: at once
  const drag = (dx, dy) => { const one = fov / stage.clientHeight; if (way) way.fast = way.go = true; slow = false; to.yaw -= (dx * one) / Math.max(0.35, Math.cos(pitch * RAD)); to.pitch = clamp(to.pitch + dy * one, -14, 89); };   // the hand takes hold of the sky
  const zoom = (by) => { slow = false; to.fov = clamp(to.fov * by, NARROW, 78); };
  return { enter, leave, move, face, drag, zoom, get yaw() { return ((yaw % 360) + 360) % 360; }, get pitch() { return pitch; }, get fov() { return camera.fov; }, get busy() { return Boolean(way); }, get light() { return way?.still ? 0 : way ? soft(HALF - 0.12, 0.92, way.k) : 1; } };   // light: 0 while it is still the day of the map, 1 when the hour of the sky is reached
}

// names.json (tools/make-stars.py) -> the same with places as unit vectors on the equator of J2000, and with each star's brightness
export function readNames({ stars, figures }, all) {
  const unit = (ra, dec) => [Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], pairs = (l) => { const out = []; for (let i = 0; i < l.length; i += 2) out.push(unit(l[i], l[i + 1])); return out; };
  return {
    stars: stars.map(([ra, dec, name, also, figure]) => { const at = unit(ra, dec), s = all.reduce((p, c) => (dot(c.at, at) > dot(p.at, at) ? c : p)); return { at: s.at, name, also, mag: s.mag, figure: figures.find((f) => f[0] === figure)[1] }; }),
    figures: figures.map(([id, name, also, rank, at, lines]) => ({ id, name, also, rank, at: unit(...at), lines: lines.map(pairs) })),
  };
}

// The colours of the sky for the height of the Sun: straight up, at the horizon away from the Sun, at the horizon on its side. By eye, not calculated
const LIGHT = [[-18, 0x050a14, 0x101b29, 0x101b29], [-11, 0x0c1a34, 0x1c2a44, 0x4a3a48], [-5, 0x27426f, 0x586a90, 0xd98f5c], [1, 0x4577ae, 0xa2b7cc, 0xf6cb8e], [10, 0x4b89ca, 0xc4dae8, 0xdfeaf0], [90, 0x4685cb, 0xd0e4f0, 0xdcebf2]].map(([h, ...c]) => [h, ...c.map((x) => new THREE.Color(x))]);
const DOT = [9, 10.5, 3, 5.4, 4, 5.2, 4.2, 2.5, 2.5];   // how wide a body is drawn at least, in points from the middle: to the eye all planets are points
const SIDES = [["เหนือ", 0], ["ตะวันออก", 90], ["ใต้", 180], ["ตะวันตก", 270], ["ตะวันออกเฉียงเหนือ", 45], ["ตะวันออกเฉียงใต้", 135], ["ตะวันตกเฉียงใต้", 225], ["ตะวันตกเฉียงเหนือ", 315]];
const PEAKS = [["ดอยสุเทพ", -9858, -3132, 1601 - 310]];   // from OpenStreetMap, in the metres of the map

export function makeHere({ host, eye, sky, stars, names, box, onPick }) {
  const { camera } = host, group = new THREE.Group(); group.visible = false; group.name = "the sky from here"; host.group.add(group);
  const flat = { depthTest: false, depthWrite: false, fog: false }, light = { ...flat, blending: THREE.AdditiveBlending };   // light is added to the sky. Never "transparent": three.js would draw it after the city, and stars would shine through mountains
  const add = (o, rank) => { o.renderOrder = rank - 80; o.frustumCulled = false; group.add(o); return o; }, still = (o) => { o.matrixAutoUpdate = false; return o; };
  const colours = (g) => { const a = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute("color", a); return g; };

  const dome = add(new THREE.Mesh(colours(new THREE.SphereGeometry(FAR, 48, 64)), new THREE.MeshBasicMaterial({ ...flat, vertexColors: true, side: THREE.BackSide })), 0);
  const ends = names.figures.flatMap((f) => f.lines.flatMap((l) => l.slice(1).flatMap((p, i) => [l[i], p]))), round = Array.from({ length: 121 }, (_, i) => { const a = (i / 60) * Math.PI, t = 23.4393 * RAD; return [Math.cos(a), Math.sin(a) * Math.cos(t), Math.sin(a) * Math.sin(t)]; });   // round: the way of the Sun among the stars
  const line = (Kind, points, colour, rank) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(points.length * 3), 3).setUsage(THREE.DynamicDrawUsage)); const o = add(new Kind(g, new THREE.LineBasicMaterial({ ...light, color: colour })), rank); o.points = points; o.full = new THREE.Color(colour); return o; };
  const figures = line(THREE.LineSegments, ends, 0x4a6f96, 1), plane = line(THREE.Line, round, 0x7d6430, 1);
  const disc = new THREE.CircleGeometry(1, 20), dots = add(still(new THREE.InstancedMesh(new THREE.CircleGeometry(1, 8), new THREE.MeshBasicMaterial({ ...light, side: THREE.DoubleSide }), stars.length)), 2), at = new Float32Array(stars.length * 3), wide = stars.map((s) => Math.max(0.8, 2.7 - 0.5 * s.mag));
  { const c = new THREE.Color(); stars.forEach((s, i) => dots.setColorAt(i, c.setRGB(...s.colour, THREE.SRGBColorSpace).multiplyScalar(Math.min(1, 10 ** (-0.13 * (s.mag - 1.5)))))); }
  const halo = add(still(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ ...light, map: glow(), side: THREE.DoubleSide }))), 3);
  const bodies = LOOK.slice(0, 9).map((l, n) => ({ n, name: l.th, colour: l.colour, d: new THREE.Vector3(0, -1, 0), mesh: add(n === MOON ? still(new THREE.Mesh(colours(new THREE.SphereGeometry(1, 40, 28)), new THREE.MeshBasicMaterial({ ...flat, vertexColors: true }))) : still(new THREE.Mesh(disc, new THREE.MeshBasicMaterial({ ...flat, color: l.colour, side: THREE.DoubleSide }))), n ? 5 : 4) }));

  // ---------- the names. The first in the list keeps its place, one that would lie on it stays away
  const marks = [], mark = (tag, cls, text, more) => { const el = document.createElement(tag); el.className = cls; el.textContent = text; box.append(el); const m = { el, w: 0, h: 0, d: new THREE.Vector3(), below: 0, on: true, spot: null, ...more }; marks.push(m); return m; };
  const tap = (n, text, cls, more) => { const m = mark("button", cls, text, { n, ...more }); m.el.onclick = () => onPick(n); return m; };
  for (const b of [0, 1, 3, 5, 4, 6, 2, 7, 8].map((n) => bodies[n])) { tap(b.n, b.name, "solar-name", { d: b.d, below: DOT[b.n] + 4, body: true }).el.style.setProperty("--c", b.colour); }
  for (const [text, az] of SIDES) mark("span", "solar-side" + (az % 90 ? " half" : ""), text, { side: true, d: toward(az, -1.4) });
  for (const [text, x, z, y] of PEAKS) mark("span", "solar-land", text, { land: true, below: -26, d: new THREE.Vector3(x, y, z).sub(HOME).normalize() });
  const known = names.stars.map((s, i) => tap(STAR + i, s.name + (s.also ? ` (${s.also})` : ""), "solar-star", { star: s, below: 5 })).sort((a, b) => a.star.mag - b.star.mag);
  for (const f of [...names.figures].sort((a, b) => a.rank - b.rank)) mark("span", "solar-figure", f.name + (f.also ? ` (${f.also})` : ""), { figure: f });
  const ring = document.createElement("i"); ring.className = "solar-ring"; ring.hidden = true; box.append(ring);

  // ---------- the sky at a moment (after sky.at)
  let T = null, sunAt = [NaN, NaN], one = 0, stale = true, chosen = null, edge = null; const V = new THREE.Vector3(), top = new THREE.Color(), away = new THREE.Color(), side = new THREE.Color(), C = new THREE.Color(), haze = new THREE.Color();
  function over(p, out, o) {   // a place in the catalogue -> its direction over Chiang Mai, lifted by the air near the horizon (Saemundsson), as the calculator lifts the planets
    let e = T[0] * p[0] + T[1] * p[1] + T[2] * p[2], u = T[3] * p[0] + T[4] * p[1] + T[5] * p[2], s = T[6] * p[0] + T[7] * p[1] + T[8] * p[2];
    if (u > -0.02 && u < 0.999) { const h = Math.asin(u) / RAD, up = (h + 0.0165 / Math.tan((h + 10.3 / (h + 5.11)) * RAD)) * RAD, k = Math.cos(up) / Math.hypot(e, s); e *= k; s *= k; u = Math.sin(up); }
    out[o] = e; out[o + 1] = u; out[o + 2] = s;
  }
  const colour = (x, y, z, sx, sz) => { const flatly = Math.hypot(x, z) || 1, near = soft(-0.3, 1, (x * sx + z * sz) / flatly), h = Math.max(0, y); C.copy(away).lerp(side, near).lerp(top, 1 - (1 - Math.asin(Math.min(1, h)) / (Math.PI / 2)) ** 2.7); };
  function paintSky(az, alt) {
    let i = 1; while (i < LIGHT.length - 1 && alt > LIGHT[i][0]) i++; const a = LIGHT[i - 1], b = LIGHT[i], k = clamp((alt - a[0]) / (b[0] - a[0]), 0, 1); [top, away, side].forEach((c, j) => c.copy(a[j + 1]).lerp(b[j + 1], k));
    const p = dome.geometry.attributes.position, c = dome.geometry.attributes.color, s = toward(az, 0); for (let j = 0; j < p.count; j++) { colour(p.getX(j) / FAR, p.getY(j) / FAR, p.getZ(j) / FAR, s.x, s.z); c.setXYZ(j, C.r, C.g, C.b); } c.needsUpdate = true;
    // The city has no lamps of its own here: when the Sun is gone the haze comes near and is darker than the sky, so mountains and houses become outlines
    const day = soft(-9, 3, alt), far = Math.exp(lerp(Math.log(9000), Math.log(170000), day)), t = 0.5 - Math.sin(Math.asin(1 - 2 * 0.86 * (1 - day)) / 3); haze.copy(away).lerp(side, 0.25).multiplyScalar(lerp(0.2, 1, day));
    host.range({ far: 1.2e6, max: 1.2e6, fog: [(-far * t) / (1 - t), far], haze: haze.getHex(), sun: [...toward(az, Math.max(alt, 3)).toArray(), lerp(0.4, 1.7, day)] });   // the houses are lit from where the Sun is
    const dark = 1 - soft(-13, -2, alt), v = lerp(0.42, 1, dark); dots.material.color.setScalar(v); figures.material.color.copy(figures.full).multiplyScalar(lerp(0.45, 1, dark)); plane.material.color.copy(plane.full).multiplyScalar(lerp(0.5, 1, dark)); box.classList.toggle("day", dark < 0.5);
    bodies[0].mesh.material.color.set(0xff8a3c).lerp(C.set(0xfffdf2), soft(-1, 14, alt)); halo.material.color.setScalar(lerp(0.35, 0.5, soft(-6, 8, alt)));
  }
  function phase() {   // the Moon is lit from where the Sun is, seen from the Moon
    const sun = V.copy(bodies[0].d).multiplyScalar(sky.get(0, DISTANCE)).addScaledVector(bodies[MOON].d, -sky.get(MOON, DISTANCE)).normalize(), m = bodies[MOON].mesh.geometry.attributes, d = bodies[MOON].d, s = toward(sunAt[0], 0); colour(d.x, d.y, d.z, s.x, s.z); const r = C.r + 0.004, g = C.g + 0.004, b = C.b + 0.006;   // its dark part has the colour of the sky, as in the day
    for (let i = 0; i < m.position.count; i++) { const k = soft(-0.03, 0.2, m.position.getX(i) * sun.x + m.position.getY(i) * sun.y + m.position.getZ(i) * sun.z); m.color.setXYZ(i, lerp(r, 0.9, k), lerp(g, 0.88, k), lerp(b, 0.82, k)); } m.color.needsUpdate = true;
  }
  let lit = 1; const hour = (alt) => (alt > 30 ? alt : lerp(30, alt, lit));   // how high the Sun seems to stand while one is coming from the map: it sets in two seconds
  function evening() { if (eye.light === undefined || eye.light === lit) return; lit = eye.light; paintSky(sunAt[0], hour(sunAt[1])); }
  function set() {
    T = sky.turn(); for (const b of bodies) toward(sky.get(b.n, AZIMUTH), sky.get(b.n, SEEN), b.d);
    const az = sky.get(0, AZIMUTH), alt = sky.get(0, SEEN); if (!(Math.abs(alt - sunAt[1]) < 0.1 && Math.abs(az - sunAt[0]) < 0.4)) { sunAt = [az, alt]; paintSky(az, hour(alt)); } phase();
    stars.forEach((s, i) => over(s.at, at, i * 3)); for (const l of [figures, plane]) { const p = l.geometry.attributes.position; l.points.forEach((q, i) => { over(q, p.array, i * 3); for (let j = 0; j < 3; j++) p.array[i * 3 + j] *= FAR; }); p.needsUpdate = true; }
    const o = []; for (const m of marks) if (m.star || m.figure) { over((m.star || m.figure).at, o, 0); m.d.fromArray(o); } stale = true;
  }

  // ---------- every frame: what is drawn stands round the camera, as wide in points as it should be
  // A disc as the picture lies: only so is it round everywhere, a wide lens pulls what faces the eye into an egg. c: the axes of the camera
  const plate = (e, o, x, y, z, px) => { const c = camera.matrixWorld.elements, s = px * one * Math.max(0.05, -(x * c[8] + y * c[9] + z * c[10])); for (let i = 0; i < 3; i++) { e[o + i] = c[i] * s; e[o + 4 + i] = c[4 + i] * s; e[o + 8 + i] = c[8 + i]; e[o + 3 + i * 4] = 0; } e[o + 12] = x * FAR; e[o + 13] = y * FAR; e[o + 14] = z * FAR; e[o + 15] = 1; return s; };
  const F = new THREE.Vector3(), Q = new THREE.Quaternion(), M = new THREE.Matrix4();
  function fit() {
    const e = dots.instanceMatrix.array; for (let i = 0; i < stars.length; i++) plate(e, i * 16, at[i * 3], at[i * 3 + 1], at[i * 3 + 2], wide[i]); dots.instanceMatrix.needsUpdate = true;
    for (const b of bodies) {
      const e = b.mesh.matrix.elements, s = plate(e, 0, b.d.x, b.d.y, b.d.z, wideOf(b.n)); b.mesh.matrixWorldNeedsUpdate = true; if (b.n !== MOON) continue;
      camera.getWorldDirection(F); M.makeRotationFromQuaternion(Q.setFromUnitVectors(b.d, F)); const m = M.elements;   // the ball of the Moon: turned as one sees it from here, then pressed flat into the picture
      for (let j = 0; j < 3; j++) { const deep = (m[j * 4] * F.x + m[j * 4 + 1] * F.y + m[j * 4 + 2] * F.z) * 0.999; e[j * 4] = (m[j * 4] - deep * F.x) * s; e[j * 4 + 1] = (m[j * 4 + 1] - deep * F.y) * s; e[j * 4 + 2] = (m[j * 4 + 2] - deep * F.z) * s; }
    }
    plate(halo.matrix.elements, 0, bodies[0].d.x, bodies[0].d.y, bodies[0].d.z, (FAR * 0.3) / one); halo.matrixWorldNeedsUpdate = true;
  }
  function skyline() {   // how high the ground stands before the sky, every 3 degrees round
    const land = host.ask("ground"); edge = new Float32Array(120); if (!land) return;
    for (let i = 0; i < 120; i++) for (let r = 5500, a = i * 3 * RAD; r < 90000; r *= 1.1) edge[i] = Math.max(edge[i], Math.atan2(land.heightAt(Math.sin(a) * r, -Math.cos(a) * r) - HOME.y, r) / RAD);
  }
  const ridge = (d) => { const a = (((Math.atan2(d.x, -d.z) / RAD) + 360) % 360) / 3, i = Math.floor(a), k = a - i; return edge ? lerp(edge[i % 120], edge[(i + 1) % 120], k) : 0; }, up = (d) => Math.asin(clamp(d.y, -1, 1)) / RAD > ridge(d);
  let last = "", turn = 0;
  function draw(w, h) { evening();
    group.position.copy(camera.position); one = (2 * FAR * Math.tan((camera.fov * RAD) / 2)) / h;
    const e = camera.matrixWorldInverse.elements, key = [e[0], e[1], e[2], e[4], e[8], e[9], camera.fov, w, h, chosen].join(); if (!stale && key === last) return; last = key; stale = false; turn++; fit();
    const far = camera.fov, most = far > 50 ? 1.65 : far > 32 ? 2.1 : 9, rank = far > 50 ? 1 : far > 30 ? 2 : 3, kept = [], roof = w < 560 ? 58 : 68, floor = h - (parseFloat(host.stage.style?.getPropertyValue?.("--low")) || 36) - 80; ring.hidden = true;   // roof, floor: the buttons of the page above, its lines below
    for (const m of [...marks.filter((q) => q.n === chosen && chosen !== null), ...marks]) {
      if (!m.w) { m.w = m.el.offsetWidth; m.h = m.el.offsetHeight; }
      const mine = m.n !== undefined && m.n === chosen; if (mine && m.done === turn) continue; m.done = turn; m.spot = null; let show = m.side || m.land || up(m.d);
      if (show) { V.copy(m.d).multiplyScalar(FAR).add(camera.position).project(camera); show = V.z < 1 && Math.abs(V.x) < 1.1 && (Math.abs(V.y) < 1.1 || (m.side && V.y < 0)); }
      if (show) {
        const x = ((V.x + 1) * w) / 2, y = ((1 - V.y) * h) / 2; if (m.n !== undefined) m.spot = [x, y]; if (mine) { ring.hidden = false; ring.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
        if (!mine && ((m.star && m.star.mag > most && !m.star.also && m.star.name !== "ดาวเหนือ") || (m.figure && m.figure.rank > rank))) show = false;
        const l = x - m.w / 2, t = m.figure ? y - m.h / 2 : m.side ? Math.min(y, floor) : y + (m.body ? wideOf(m.n) + 4 : m.below) - (m.land || m.d.y * FAR > one * (m.h + 14) + FAR * Math.sin(ridge(m.d) * RAD) ? 0 : m.h + 2 * (m.body ? wideOf(m.n) + 4 : m.below));   // the sides of the world stay in sight when one looks up; close above the ground a name stands over its star, not in the city
        if (t < roof || (!m.side && t > floor + 34)) show = false; if (show && kept.some((q) => l < q[2] + 3 && l + m.w > q[0] - 3 && t < q[3] && t + m.h > q[1])) show = false;
        if (show) { kept.push([l, t, l + m.w, t + m.h]); if (m.body) { const r = wideOf(m.n) + 2; kept.push([x - r, y - r, x + r, y + r]); } m.el.style.transform = `translate(${l.toFixed(1)}px,${t.toFixed(1)}px)`; }
      }
      if (show !== m.on) { m.on = show; m.el.hidden = !show; } if (m.n !== undefined) m.el.classList.toggle("on", mine);
    }
  }
  const wideOf = (n) => Math.max(DOT[n], n < 2 ? (FAR * 0.2625 * RAD) / one : 0);   // how far a body reaches from its middle, in points
  const nearest = (x, y, most) => { let best = null, least = most; for (const m of marks) if (m.spot) { const d = Math.hypot(m.spot[0] - x, m.spot[1] - y) - (m.body ? wideOf(m.n) : 0); if (d < least) { least = d; best = m.n; } } return best; };
  const where = (n) => angles(n < STAR ? bodies[n].d : marks.find((m) => m.n === n).d);
  function show(on) { group.visible = on; box.hidden = !on; if (on) { skyline(); sunAt = [NaN, NaN]; last = ""; } }
  return {
    set, draw, show, nearest, where, names: names.stars, figures: names.figures, bodies, marks,
    hidden: (n) => { const d = n < STAR ? bodies[n].d : marks.find((m) => m.n === n).d; return d.y < 0 ? "ground" : up(d) ? "" : "hill"; },   // what stands before it
    choose(n) { chosen = n; last = ""; }, get dark() { return sunAt[1] < -6; }, get sun() { return sunAt[1]; },
    first() {   // where to look when one comes: at the most striking thing that is up
      for (const n of [1, 3, 5, 6, 4, ...known.slice(0, 12).map((m) => m.n)]) { const [az, alt] = where(n); if (alt > 14 && alt < 75) return [az, clamp(alt - 5, 17, 46)]; } return [287, 19];
    },
  };
}
