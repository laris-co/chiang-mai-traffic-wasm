// The solar system as a scene of its own. One unit is one astronomical unit; x points to the equinox of 2000, y to the north of the ecliptic, so the
// planets go anticlockwise when one looks down on them, as they do. Ways and distances are true to scale. The bodies are not: at this scale they
// would be less than a point, so each is drawn at least a few points wide, and in its true size when one is near enough.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { AU } from "./engine.js";

// r: km at the equator. px: the least radius on the screen. pole: the north of its axis, right ascension and declination in degrees (IAU)
export const LOOK = [
  { th: "ดวงอาทิตย์", r: 695700, px: 13, colour: "#ffd98a", pole: [286.13, 63.87] },
  { th: "ดวงจันทร์", r: 1737.4, px: 3, colour: "#cfcfca", pole: [269.99, 66.54] },
  { th: "ดาวพุธ", r: 2439.7, px: 3.5, colour: "#b9a898", pole: [281.01, 61.42] },
  { th: "ดาวศุกร์", r: 6051.8, px: 5, colour: "#ecd8a8", pole: [272.76, 67.16] },
  { th: "ดาวอังคาร", r: 3396.2, px: 4, colour: "#d9764a", pole: [317.68, 52.89] },
  { th: "ดาวพฤหัสบดี", r: 71492, px: 9, colour: "#dcc3a0", bands: ["#e8d9bf", "#b98d63", "#efe3cc", "#a87a55", "#e6d2b3", "#c49a70", "#ece0ca"], pole: [268.06, 64.5] },
  { th: "ดาวเสาร์", r: 60268, px: 7.5, colour: "#e6d3a3", bands: ["#efe2bd", "#d9c48f", "#eadbb0", "#cdb67f", "#ecdfb8"], ring: [1.24, 2.27], pole: [40.59, 83.54] },
  { th: "ดาวยูเรนัส", r: 25559, px: 6, colour: "#a9dde2", pole: [257.31, -15.18] },
  { th: "ดาวเนปจูน", r: 24764, px: 6, colour: "#5b84e8", pole: [299.36, 43.46] },
  { th: "โลก", r: 6378.1, px: 5, colour: "#5a9bd8", pole: [0, 90] },
];
const YEARS = [0, 0, 0.2408, 0.6152, 1.8808, 11.862, 29.457, 84.02, 164.79, 1.00002], TILT = (23.4392911 * Math.PI) / 180, FOV = 40;
export const EARTH = 9, MOON = 1;
/** Ecliptic (or, with equator, the equator of 2000) to the axes of the scene. */
export function toScene([x, y, z], equator = false) { if (equator) [y, z] = [y * Math.cos(TILT) + z * Math.sin(TILT), z * Math.cos(TILT) - y * Math.sin(TILT)]; return new THREE.Vector3(x, z, -y); }
const pole = ([ra, dec]) => { const a = (ra * Math.PI) / 180, d = (dec * Math.PI) / 180; return toScene([Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)], true); };

function bands(colours) {   // belts along the latitude, blurred a little
  const c = document.createElement("canvas"); c.width = 4; c.height = 128; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 128);
  colours.forEach((q, i) => { g.addColorStop((i + 0.18) / colours.length, q); g.addColorStop((i + 0.82) / colours.length, q); }); x.fillStyle = g; x.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function glow() {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 6, 64, 64, 64);
  for (const [at, a] of [[0, 0.95], [0.16, 0.55], [0.4, 0.16], [1, 0]]) g.addColorStop(at, `rgba(255,206,120,${a})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// stars.bin (tools/make-stars.py) -> [{ at: unit vector on the equator of J2000, mag, colour: [r, g, b] }], the brightest first
const TINTS = [[-0.35, 160, 190, 255], [0, 206, 220, 255], [0.4, 246, 246, 255], [0.65, 255, 244, 230], [1.05, 255, 218, 178], [1.6, 255, 184, 116]];
export function readStars(file) {
  const d = new DataView(file), out = [];
  for (let i = 0; i + 6 <= d.byteLength; i += 6) {
    const a = (d.getUint16(i, true) / 65536) * 2 * Math.PI, b = ((d.getInt16(i + 2, true) / 32767) * Math.PI) / 2, c = d.getUint8(i + 5), bv = c === 255 ? 0.4 : c / 64 - 0.5;
    let k = 1; while (k < TINTS.length - 1 && bv > TINTS[k][0]) k++; const p = TINTS[k - 1], q = TINTS[k], t = Math.max(0, Math.min(1, (bv - p[0]) / (q[0] - p[0])));
    out.push({ at: [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)], mag: d.getUint8(i + 4) / 32 - 2, colour: [1, 2, 3].map((j) => (p[j] + (q[j] - p[j]) * t) / 255) });
  }
  return out;
}
// All of them as one mesh round the eye: little six-sided discs, larger and brighter for a bright star. (Points would be one pixel each with WebGPU)
function starMesh(stars) {
  const pos = [], col = [], n = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), C = new THREE.Color();
  for (const s of stars) {
    n.copy(toScene(s.at, true)); u.set(0, 1, 0).cross(n); if (u.lengthSq() < 1e-6) u.set(1, 0, 0); u.normalize(); v.crossVectors(n, u);
    const r = Math.max(0.00062, 0.0019 * 10 ** (-0.13 * s.mag)), light = Math.min(1, 10 ** (-0.16 * (s.mag - 1.6))); C.setRGB(...s.colour, THREE.SRGBColorSpace).multiplyScalar(light);
    const corner = (k) => { const a = (k * Math.PI) / 3; pos.push(n.x + (u.x * Math.cos(a) + v.x * Math.sin(a)) * r, n.y + (u.y * Math.cos(a) + v.y * Math.sin(a)) * r, n.z + (u.z * Math.cos(a) + v.z * Math.sin(a)) * r); col.push(C.r, C.g, C.b); };
    for (const [a, b, c] of [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]]) { corner(a); corner(b); corner(c); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false })); m.frustumCulled = false; m.renderOrder = -9; return m;
}

export function makeScene({ canvas, layer, sky, stars, onPick }) {
  const scene = new THREE.Scene(), eye = new THREE.PerspectiveCamera(FOV, 1, 0.01, 1000), round = new OrbitControls(eye, canvas);
  Object.assign(round, { enabled: false, enableDamping: true, enablePan: false, minDistance: 2e-4, maxDistance: 140 });
  const world = new THREE.Group(); scene.add(world);   // moved so that what one looks at is at 0: near a planet every digit counts
  const dark = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0x050a11, side: THREE.BackSide, depthTest: false, depthWrite: false })); dark.renderOrder = -10; const far0 = starMesh(stars); scene.add(dark, far0);   // space and the stars: round the eye, behind everything
  scene.add(new THREE.AmbientLight(0xffffff, 0.16)); const lamp = new THREE.PointLight(0xffffff, 3, 0, 0); world.add(lamp);
  const ball = new THREE.SphereGeometry(1, 48, 32), bodies = LOOK.map((l, n) => {
    const m = n ? new THREE.MeshLambertMaterial(l.bands ? { map: bands(l.bands) } : { color: l.colour }) : new THREE.MeshBasicMaterial({ color: l.colour }), mesh = new THREE.Mesh(ball, m), name = document.createElement("button");
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pole(l.pole)); world.add(mesh); name.className = "solar-name"; name.textContent = l.th; name.style.setProperty("--c", l.colour); name.onclick = () => onPick(n); layer.append(name);
    if (l.ring) { const g = new THREE.RingGeometry(l.ring[0], l.ring[1], 96, 1).rotateX(-Math.PI / 2), r = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xd8c89c, side: THREE.DoubleSide, transparent: true, opacity: 0.62, depthWrite: false })); mesh.add(r); }
    return { n, ...l, mesh, name, au: l.r / AU, place: new THREE.Vector3(), line: null, w: 0, h: 0 };
  });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); world.add(halo);
  const here = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff5a4d })); world.add(here);   // Chiang Mai on the turning Earth

  // The ways: one round of each, from the calculator itself, the first point again at the end (WebGPU knows no closed lines). A round of Neptune takes 165 years, so the piece of time is moved to where there are answers
  function drawWays(ms, from, to) {
    for (const b of bodies) {
      if (!YEARS[b.n]) continue; const long = YEARS[b.n] * 365.25 * 864e5, a = Math.max(from, Math.min(ms - long / 2, to - long)), count = 360, p = new Float32Array((count + 1) * 3);
      for (let i = 0; i < count; i++) toScene(sky.way(b.n, a + (long * i) / count)).toArray(p, i * 3);
      p.copyWithin(count * 3, 0, 3); if (!b.line) { b.line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: b.colour, transparent: true, opacity: 0.5 })); b.line.frustumCulled = false; world.add(b.line); }
      b.line.geometry.setAttribute("position", new THREE.BufferAttribute(p, 3));
    }
    const ring = new Float32Array(121 * 3), e = bodies[EARTH]; if (!e.moonWay) { e.moonWay = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xcfcfca, transparent: true, opacity: 0.35 })); e.moonWay.frustumCulled = false; world.add(e.moonWay); }
    for (let i = 0; i < 120; i++) { const t = Math.max(from, Math.min(ms + (i / 120 - 0.5) * 27.32166 * 864e5, to)), m = sky.way(MOON, t), q = sky.way(EARTH, t); toScene([m[0] - q[0], m[1] - q[1], m[2] - q[2]]).toArray(ring, i * 3); }
    ring.copyWithin(360, 0, 3); e.moonWay.geometry.setAttribute("position", new THREE.BufferAttribute(ring, 3));
  }
  function place(zenith) {   // after sky.at(): where everything is now. zenith: straight up over Chiang Mai, on the axes of the equator of 2000
    for (const b of bodies) b.place.copy(toScene([0, 1, 2].map((i) => (b.n ? sky.get(b.n, 8 + i) : 0))));
    here.up.copy(toScene(zenith, true));
  }

  // ---------- where one looks from
  let focus = 0, glide = null; const at = new THREE.Vector3(), V = new THREE.Vector3(), W = new THREE.Vector3();
  function look(n, far, tilt = null) {   // glide to a body, `far` away from it
    const dir = eye.position.clone().sub(round.target); if (dir.lengthSq() < 1e-20 || tilt) dir.set(...(tilt || [0.25, 0.75, 0.7])); dir.normalize();
    glide = { t: 0, from: at.clone().add(eye.position), to: n, far, dir, at: at.clone() }; focus = n;
  }
  const points = (d, h) => (2 * d * Math.tan((FOV * Math.PI) / 360)) / h;   // how much one point of the screen is, at this distance
  function draw(w, h, dt, chosen) {
    if (Math.abs(eye.aspect - w / h) > 1e-4) { eye.aspect = w / h; eye.updateProjectionMatrix(); }
    const goal = bodies[focus].place;
    if (glide) {
      glide.t = Math.min(1, glide.t + dt / 1.1); const k = glide.t * glide.t * (3 - 2 * glide.t); at.lerpVectors(glide.at, goal, k);
      const start = V.copy(glide.from).sub(glide.at), d0 = Math.max(start.length(), 1e-6), d = Math.exp(Math.log(d0) * (1 - k) + Math.log(glide.far) * k); start.normalize().lerp(glide.dir, k).normalize(); eye.position.copy(start.multiplyScalar(d)); round.target.set(0, 0, 0); if (glide.t === 1) glide = null;
    } else at.copy(goal);
    round.update(); const far = eye.position.length(); eye.near = far * 0.002; eye.far = far * 60 + 200; eye.updateProjectionMatrix(); eye.updateMatrixWorld(); dark.position.copy(eye.position); dark.scale.setScalar(far * 0.5); far0.position.copy(eye.position); far0.scale.setScalar(far * 0.45);   // near the eye, though they mean what is behind everything (they are drawn first, without depth). Close to the far end the graphics card has no digits left to tell them from what lies beyond it, and cuts them away
    world.position.copy(at).negate(); const kept = [], sunPx = 26;
    for (const b of bodies) {
      const d = V.copy(b.place).sub(at).distanceTo(eye.position), one = points(d, h), r = Math.max(b.au, b.px * one); b.mesh.position.copy(b.place); b.mesh.scale.setScalar(r); b.shown = r;
      // what would lie under the Sun, or the Moon under the Earth, is left out until one is near enough
      const wide = b.n === 0 ? Infinity : b.n === MOON ? V.copy(b.place).distanceTo(bodies[EARTH].place) / one : b.place.length() / points(W.copy(bodies[0].place).sub(at).distanceTo(eye.position), h);
      b.there = b.n === chosen || b.n === focus || wide > (b.n === MOON ? 9 : sunPx); b.mesh.visible = b.there; if (b.line) { b.line.visible = wide > sunPx * 0.7 && !(b.n === focus && r / one > b.px * 2.5); b.line.material.opacity = b.n === chosen ? 0.95 : 0.42; }
    }
    const e = bodies[EARTH]; e.moonWay.position.copy(e.place); e.moonWay.visible = bodies[MOON].there; here.position.copy(e.place).addScaledVector(here.up, e.shown); here.scale.setScalar(e.shown * 0.09); here.visible = e.there && e.shown / points(V.copy(e.place).sub(at).distanceTo(eye.position), h) > 9;
    halo.position.copy(bodies[0].place); halo.scale.setScalar(bodies[0].shown * 6.5);
    world.updateMatrixWorld();
    // the names: the picked one first, then the Sun, the Earth and so on; one that would cover another stays away
    for (const b of [...bodies].sort((p, q) => (q.n === chosen) - (p.n === chosen) || (p.n === 0 ? -2 : p.n === EARTH ? -1 : -(p.n === MOON) * 0 + p.n) - (q.n === 0 ? -2 : q.n === EARTH ? -1 : q.n))) {
      V.copy(b.place).sub(at).project(eye); const x = ((V.x + 1) * w) / 2, r = b.shown / points(W.copy(b.place).sub(at).distanceTo(eye.position), h), y = ((1 - V.y) * h) / 2 + r + 5; if (!b.w) { b.w = b.name.offsetWidth; b.h = b.name.offsetHeight; }
      const box = [x - b.w / 2, y, x + b.w / 2, y + b.h], hit = !b.there || V.z > 1 || x < -40 || x > w + 40 || y < 0 || y > h || kept.some((q) => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1]);
      b.name.hidden = hit; b.seen = !hit || (b.there && V.z < 1); b.at = [x, y - r - 5, r]; if (hit) continue; kept.push(box); b.name.style.transform = `translate(${box[0].toFixed(1)}px,${y.toFixed(1)}px)`; b.name.classList.toggle("on", b.n === chosen);
    }
  }
  const nearest = (x, y, most) => { let best = null, least = most; for (const b of bodies) if (b.there && b.at) { const d = Math.hypot(b.at[0] - x, b.at[1] - y) - b.at[2]; if (d < least) { least = d; best = b.n; } } return best; };
  function end() { round.dispose(); scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { m.map?.dispose(); m.dispose(); } }); for (const b of bodies) b.name.remove(); }
  return { scene, eye, round, bodies, drawWays, place, look, draw, nearest, end, get focus() { return focus; }, get gliding() { return Boolean(glide); } };
}
