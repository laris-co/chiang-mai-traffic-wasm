// The page: the real streets and buildings of Chiang Mai with made-up traffic on them. The traffic is worked out by the
// engine in ../src, in WebAssembly or as the same program in JavaScript; this file draws it, moves the camera and follows
// a vehicle.
//
// In the address:  ?cars=30000    how many vehicles, 1 to 30,000
//                  ?engine=js     the JavaScript engine instead of WebAssembly
//                  ?gpu=webgpu    three's WebGPU renderer, where the browser has WebGPU
//                  ?fps=60        at most this many frames a second (10 to 240)
//                  ?eye=sat       what follows the vehicle: sat, plane, jet or drone
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createIcons, Map as MapIcon, Castle, Car, Shuffle, Gauge, Satellite, Plane, Drone, Radar, Armchair, Search, X, Eye, LocateFixed, CodeXml, ArrowUpRight } from "lucide";
import { buildWorld, makeFleet } from "../src/world.js";
import { packWorld } from "../src/pack.js";
import { jsEngine } from "../src/engine.js";
import { wasmEngine } from "../src/wasm.js";
import { makeRenderer } from "./gpu.js";
import { makeEyes, EYES } from "./eyes.js";
import { readBuildings, makeBuildings } from "./buildings.js";
import { KINDS } from "./vehicles.js";
import { arrow, arrows } from "./arrows.js";
import { makeSky } from "./sky.js";
import { makeCockpit } from "./cockpit.js";
import { makeHud } from "./hud.js";
import { makeFinder } from "./find.js";
import { makeCard } from "./card.js";

createIcons({ icons: { Map: MapIcon, Castle, Car, Shuffle, Gauge, Satellite, Plane, Drone, Radar, Armchair, Search, X, Eye, LocateFixed, CodeXml, ArrowUpRight } });
const $ = (s) => document.querySelector(s), clamp = THREE.MathUtils.clamp, commas = (n) => n.toLocaleString("en-US");
const lit = (b, on) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); };   // the chosen button of a switch, for the eye and for a screen reader
const errors = [];
addEventListener("error", (e) => errors.push(e.message));
addEventListener("unhandledrejection", (e) => errors.push(String(e.reason)));
const QS = new URLSearchParams(location.search);

// ---------- the files
const file = async (name, as) => { const r = await fetch(name); if (!r.ok) throw new Error(name + " " + r.status); return r[as](); };
const giveUp = (text) => { $("#loading").classList.add("err"); $("#loading").textContent = text; };
// The two map files are nearly all of the download, so the page counts them while they come in. A server that packs them
// says only how long the packed file is, while the browser hands out unpacked bytes: BYTES holds the unpacked sizes (build.sh).
async function counted(name, show) {
  const r = await fetch(name); if (!r.ok) throw new Error(name + " " + r.status);
  const parts = [], reader = r.body.getReader(); let got = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    parts.push(value); got += value.length; show(Math.floor(Math.min(got / BYTES[name], 1) * 100));
  }
  return new Blob(parts);
}
const wasmAsked = QS.get("engine") !== "js";
const wasmFile = wasmAsked && typeof WebAssembly === "object" ? file("engine.wasm", "arrayBuffer").catch(() => null) : null;   // asked for early, used when the fleet is ready
let city;
try {
  city = JSON.parse(await (await counted("city.json", (n) => { $("#load-n").textContent = n + "%"; $("#load-bar").value = n; })).text());
} catch (e) {
  giveUp("โหลดแผนที่ไม่ได้: " + e.message);
  throw e;
}
// The buildings are three quarters of the download and only something to look at. They are asked for when the streets are in,
// so that the two do not share a slow line, and the traffic runs without them until they come (see frame()).
let houses = null, town = null;
counted("buildings.bin", (n) => { $("#houses-n").textContent = n + "%"; }).then((b) => b.arrayBuffer()).then(readBuildings)
  .then((h) => { houses = h; }, (e) => { errors.push(e.message); $("#houses-load").classList.add("err"); $("#houses-load").textContent = "โหลดอาคารไม่ได้ แต่ถนนและรถยังใช้ได้"; });
$("#load-text").textContent = "กำลังสร้างเมือง…"; $("#load-n").textContent = "";
await new Promise((go) => setTimeout(go, 30));   // let the browser show that: building the city keeps it busy

// ---------- the world: road graph, and where trips may end (src/world.js). x is east, z is south, (0, 0) the middle of the old city
let seed = 373;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const W = buildWorld(city, rnd);
const [X0, Z0, X1, Z1] = city.box, CX = (X0 + X1) / 2, CZ = (Z0 + Z1) / 2, K = Math.max(X1 - X0, Z1 - Z0) / 1650;

// ---------- scene
const stage = $("#stage"), SKY = 0xdcebf2;
const { renderer, draw, over, gpu, gpuWhy } = await makeRenderer($("#c"), QS.get("gpu"), (m) => errors.push(m)).catch((e) => { giveUp("เบราว์เซอร์นี้วาดภาพ 3D ไม่ได้: " + (e.message || e)); throw e; });
const canvas = renderer.domElement;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const labels = new CSS2DRenderer();
labels.domElement.className = "labels"; stage.appendChild(labels.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 3200 * K, 9000 * K);
const camera = new THREE.PerspectiveCamera(40, 1, 10, 14000 * K);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.47;
controls.minDistance = 40; controls.maxDistance = 4000 * K;
scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c6ba, 1.25));
const sun = new THREE.DirectionalLight(0xfff3dc, 1.7);
sun.position.set(-900, 1500, 800); scene.add(sun);

// Everything flat (ground, parks, water, roads) lies at height 0 and is painted in this order, without a depth test: no flicker
const painted = (g, color, order) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, depthWrite: false, depthTest: false })); m.renderOrder = order - 10; scene.add(m); return m; };
const shapeOf = (line) => { const s = new THREE.Shape(); line.forEach((p, i) => (i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1]))); return s; };
function flat(lines, color, order) {
  const parts = [];
  for (const p of lines) if (p.length > 2) { try { parts.push(new THREE.ShapeGeometry(shapeOf(p))); } catch { /* a broken outline is skipped */ } }
  if (parts.length) painted(mergeGeometries(parts).rotateX(-Math.PI / 2), color, order);
}
function ribbon(pos, x1, z1, x2, z2, half, more) {   // a flat strip along one piece of road; more = how far it runs on at both ends
  const l = Math.hypot(x2 - x1, z2 - z1); if (!l) return;
  const ux = (x2 - x1) / l, uz = (z2 - z1) / l, nx = -uz * half, nz = ux * half;
  x1 -= ux * more; z1 -= uz * more; x2 += ux * more; z2 += uz * more;
  pos.push(x1 + nx, 0, z1 + nz, x2 + nx, 0, z2 + nz, x2 - nx, 0, z2 - nz, x1 + nx, 0, z1 + nz, x2 - nx, 0, z2 - nz, x1 - nx, 0, z1 - nz);
}
const strips = (pos) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g; };
const MAIN = /^(motorway|trunk|primary|secondary|tertiary)/, WIDTH = (k) => (/^(motorway|trunk|primary|secondary)/.test(k) ? 12 : /^tertiary/.test(k) ? 10 : 6.5);
function roads(list, color, order) {
  const pos = [];
  for (const r of list) { const w = WIDTH(r.k) / 2; for (let i = 0; i < r.p.length - 1; i++) ribbon(pos, ...r.p[i], ...r.p[i + 1], w, w * 0.45); }
  painted(strips(pos), color, order);
}
const ground = painted(new THREE.PlaneGeometry(16000 * K, 16000 * K).rotateX(-Math.PI / 2), 0xd3e2e6, 0);
flat([[[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]]], 0xeef1ea, 1);   // the map: its edge is where the data ends
flat(city.parks, 0xbcdcae, 2);
flat(city.water, 0x7db6c8, 3);
roads(city.roads.filter((r) => !MAIN.test(r.k)), 0xb4beb7, 4);
roads(city.roads.filter((r) => MAIN.test(r.k)), 0x6f7c74, 5);
{   // one-way roads: light arrows on the main roads, dark and smaller ones on the small roads
  const pos = [[], []];
  for (const a of arrows(city.roads)) { const small = !MAIN.test(a[4].k); arrow(pos[+small], a, small ? 9 : 16); }
  painted(strips(pos[0]), 0xf4f7f2, 6).name = "one-way"; painted(strips(pos[1]), 0x66736b, 6).name = "one-way";
}
{ const pos = []; ribbon(pos, -2430, 3902, -2424, 802, 22.5, 0); painted(strips(pos), 0x59655f, 5); }   // the runway of the airport, 18/36, from OpenStreetMap way 22911681
if (city.trees.length) {
  const t = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(5, 0), new THREE.MeshLambertMaterial({ color: 0x74a66c }), city.trees.length), m = new THREE.Matrix4();
  city.trees.forEach((p, i) => t.setMatrixAt(i, m.makeTranslation(p[0], 6, p[1]))); scene.add(t);
}

// ---------- the names on the map: the old city from far, its five gates from near
function label(cls, x, y, z) { const el = document.createElement("div"); el.className = cls; const o = new CSS2DObject(el); o.position.set(x, y, z); return o; }
const named = (cls, text, x, y, z) => { const o = label(cls, x, y, z); o.element.textContent = text; scene.add(o); return o; };
const oldCity = named("l-old", "เมืองเก่า", 0, 60, 0);
const gates = city.gates.map((g) => named("l-gate", g.n, g.at[0] * 0.92, 20, g.at[1] * 0.92));
const P3 = new THREE.Vector3();
let tidyAt = -1e9;
function tidy(now, far) {   // the gate names never cover each other, nor the name of the followed vehicle
  if (now - tidyAt < 200 && now >= tidyAt) return;
  tidyAt = now; oldCity.visible = far > 7000 && far < 60000;
  const kept = [], half = [labels.domElement.clientWidth / 2, labels.domElement.clientHeight / 2];
  for (const o of [tag, ...gates]) {
    if (o !== tag) o.visible = far <= 7000;
    if (!o.visible) continue;
    P3.copy(o.position).project(camera);
    const w = o.element.offsetWidth || 90, h = o.element.offsetHeight || 24, x = P3.x * half[0], y = -P3.y * half[1] + (o === tag ? h / 2 + 18 : 0);
    const hit = kept.some((k) => Math.abs(k.x - x) < (k.w + w) / 2 + 4 && Math.abs(k.y - y) < (k.h + h) / 2 + 4);
    if (o !== tag) o.element.classList.toggle("hid", hit);
    if (!hit) kept.push({ x, y, w, h });
  }
}

// ---------- the vehicles, all of them made up. A pool of 30,000 is made once; the first `count` of it are on the map
const PHONE = Math.min(innerWidth, innerHeight) < 700, MOST = 30000, LEVELS = [2000, 10000, MOST];
let count = clamp(Math.round(+QS.get("cars")) || LEVELS[PHONE ? 0 : 1], 1, MOST);
const { fleet, used, names } = makeFleet(W, MOST, rnd);
const kindOf = fleet.map((f) => KINDS[f.kind]), matOf = new Uint32Array(MOST);   // matOf = which 16 numbers of the engine's matrix block are this vehicle's
const own = new Float32Array(MOST * 3), pale = new Float32Array(MOST * 3);       // its colour, and the pale one it takes while another vehicle is followed
{
  let base = 0;
  const paint = new THREE.MeshLambertMaterial({ vertexColors: true }), c = new THREE.Color(), grey = new THREE.Color(0xe6eae7);
  const mesh = (g, n) => { const m = new THREE.InstancedMesh(g, paint, n); m.frustumCulled = false; m.setColorAt(0, grey); m.instanceMatrix.array.fill(0); for (let i = 0; i < n; i++) m.instanceMatrix.array[i * 16 + 15] = 1; scene.add(m); return { mesh: m, mat: m.instanceMatrix, col: m.instanceColor, n: 0 }; };
  for (const name of names) { const k = KINDS[name]; k.base = base; base += used[name]; k.near = mesh(k.full(), used[name]); k.far = mesh(k.simple(), used[name]); }
  for (const f of fleet) {
    const k = kindOf[f.id]; matOf[f.id] = k.base + f.slot;
    c.set(k.paint[Math.floor(rnd() * k.paint.length)]).toArray(own, f.id * 3); c.lerp(grey, 0.74).toArray(pale, f.id * 3);
  }
}
const lists = names.flatMap((name) => [KINDS[name].near, KINDS[name].far]), VP = new THREE.Matrix4(), NEAR_M = PHONE ? 600 : 1200;
// Only the vehicles inside the picture go to the graphics card, those nearer than NEAR_M with their full shape, the others as
// two or three boxes. The engine has already made their matrices: seven numbers each are copied, the other nine never change.
function putVehicles() {
  camera.updateMatrixWorld(); VP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const e = VP.elements, { X, Z, ON, MAT } = engine, tint = lead ? pale : own, me = lead ? lead.id : -1;
  for (const l of lists) l.n = 0;
  for (let i = 0; i < count; i++) {
    if (!ON[i]) continue;
    const x = X[i], z = Z[i], w = e[3] * x + e[11] * z + e[15];   // w = metres in front of the camera
    if (w < 1 || Math.abs(e[0] * x + e[8] * z + e[12]) > w * 1.12 || Math.abs(e[1] * x + e[9] * z + e[13]) > w * 1.2) continue;
    const l = w < NEAR_M ? kindOf[i].near : kindOf[i].far, a = l.mat.array, c = l.col.array, from = matOf[i] * 16, to = l.n * 16, at = l.n++ * 3, t = i === me ? own : tint;
    a[to] = MAT[from]; a[to + 2] = MAT[from + 2]; a[to + 5] = MAT[from + 5]; a[to + 8] = MAT[from + 8]; a[to + 10] = MAT[from + 10]; a[to + 12] = MAT[from + 12]; a[to + 14] = MAT[from + 14];
    c[at] = t[i * 3]; c[at + 1] = t[i * 3 + 1]; c[at + 2] = t[i * 3 + 2];
  }
  for (const l of lists) {
    l.mesh.count = l.n; l.mesh.visible = l.n > 0;
    if (l.n) for (const [a, size] of [[l.mat, 16], [l.col, 3]]) { a.clearUpdateRanges(); a.addUpdateRange(0, l.n * size); a.needsUpdate = true; }
  }
}

// ---------- the traffic engine: WebAssembly when the browser has it and engine.wasm loads, otherwise the same program in
// JavaScript. Both drive the same traffic bit for bit (tests/check.mjs)
const world = packWorld(W, fleet, (f) => matOf[f.id]);
let engine = null, engineWhy = "";
{
  const bytes = await wasmFile;
  if (bytes) try { engine = await wasmEngine(bytes, world, 20261224); } catch (e) { engineWhy = String(e.message || e); }
  if (!engine) engine = jsEngine(world, 20261224);
}
// Put vehicles on the road while the page still says it is loading: as many first routes as fit in a fifth of a second, the rest in the first frames
let onRoad = 0;
for (const t0 = performance.now(); performance.now() - t0 < 200 && onRoad < count; ) onRoad = engine.step(count, 0, 0, 1, 32);
engine.sync();

// ---------- the followed vehicle: a ring under it, its route in blue, its name, and what flies over it (eyes.js)
let lead = null;   // { id, x, z, ang, on }: a new object every time another vehicle is followed
const state = { view: "city", speed: 3, eye: EYES.includes(QS.get("eye")) ? QS.get("eye") : "sat", fly: null };
const eyes = makeEyes(scene, { CX, CZ, K });
const ring = new THREE.Mesh(new THREE.RingGeometry(6.2, 8.6, 44).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2b7de9, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
ring.visible = false; scene.add(ring);
const tag = label("l-me", 0, 0, 0); tag.center.set(0.5, 0); tag.element.innerHTML = "<b></b><span></span>"; tag.visible = false; scene.add(tag);
const [tagName, tagRoad] = tag.element.children;
let route = null, routeTrip = -1, roadAt = -1e9;
function drawRoute() {   // from the edge it is on to the end of its trip
  if (route) { scene.remove(route); route.geometry.dispose(); route = null; }
  routeTrip = lead && lead.on ? engine.TRIP[lead.id] : -1;
  if (routeTrip < 0) return;
  const pos = [], path = engine.path(lead.id);
  for (let k = engine.PI[lead.id]; k < path.length; k++) {
    const e = W.edges[path[k]], lane = e.road.one ? 0 : 2.4, ox = ((e.b.z - e.a.z) / e.len) * lane, oz = (-(e.b.x - e.a.x) / e.len) * lane;
    ribbon(pos, e.a.x + ox, e.a.z + oz, e.b.x + ox, e.b.z + oz, 2.1, 1.2);
  }
  route = painted(strips(pos), 0x2b7de9, 7); route.frustumCulled = false;
}
function nameLead(now) {   // the name of its street and its speed, a few times a second
  if (now - roadAt < 250 && now >= roadAt) return;
  roadAt = now;
  const e = W.edges[engine.path(lead.id)[engine.PI[lead.id]]]; if (!e) return;
  tagRoad.textContent = `${e.road.n || (e.road.k === "residential" ? "ซอยไม่มีชื่อในแผนที่" : "ถนนไม่มีชื่อในแผนที่")} · ${Math.round(e.v * fleet[lead.id].k * 3.6)} กม./ชม.`;
}
const readLead = () => { const i = lead.id; lead.x = engine.X[i]; lead.z = engine.Z[i]; lead.ang = Math.atan2(engine.HX[i], engine.HZ[i]); lead.on = engine.ON[i] === 1; };

// ---------- views
const wide = () => Math.max(1, 1.3 / camera.aspect);   // a narrow picture is taken from further away
const VIEWS = {
  city: () => ({ pos: new THREE.Vector3(CX + 420 * wide() * K, 1450 * wide() * K, CZ + 1550 * wide() * K), target: new THREE.Vector3(CX, 0, CZ + 40 * K) }),
  old: () => ({ pos: new THREE.Vector3(620 * wide(), 1350 * wide(), 2050 * wide()), target: new THREE.Vector3(0, 0, 60) }),
};
VIEWS.sky = () => ({ pos: new THREE.Vector3(0, 370000 * wide(), 300000 * wide()), target: new THREE.Vector3(0, 0, 15000) });
let pilot = false, cockpit = null, hud = null;   // in the pilot's seat of the aircraft that is followed; the cockpit is made when somebody first sits down
function sit(on) {
  if (on === pilot) return; pilot = on; controls.enabled = !on;
  if (on) { hud ||= makeHud($("#hud-glass"), engine); cockpit ||= makeCockpit({ engine, hud }); cockpit.ahead(); } else if (sky.lead) { const at = new THREE.Vector3().fromArray(engine.sky.POS, sky.lead.slot * 3); controls.target.copy(at); camera.position.y += 60; }   // out of the seat: look at the aircraft again
  $("#app").classList.toggle("aboard-plane", on); if (on) setTimeout(() => { if (pilot) $("#hint").hidden = true; }, 6000);   // the hint has been read by then
  sky.hurry(on); if (!on) hud?.clear();
  camera.fov = on ? 62 : 40; camera.updateProjectionMatrix(); reach(0);
}
const inSky = () => state.view === "sky";
let farOut = false, reached = "falsefalse";
function reach(far) {   // the sky is far bigger than the city: seen from up there the haze goes and the camera may go further out
  const on = inSky() || far > 4100 * K, now = on + "" + pilot; if (now === reached) return; reached = now; farOut = on;
  camera.far = on ? 3e6 : 14000 * K; camera.updateProjectionMatrix(); scene.fog.near = pilot ? 12000 : on ? 2.9e6 : 3200 * K; scene.fog.far = pilot ? 160000 : on ? 3e6 : 9000 * K; controls.maxDistance = on ? 1.2e6 : 4000 * K;
}
const follow = { lead: null, view: "", settle: 0, off: new THREE.Vector3(), yaw: 0 };
const DRONE = { back: 85, up: 22, aim: 12 };   // the drone view: metres behind the vehicle, above the point it looks at, and that point above the road (so the horizon is in the picture)
let carScale = 1, downAt = null, lastAt = null, dragging = false;
function look(view) { sky.stop(); state.view = view; sit(false); state.fly = VIEWS[view](); lead = null; drawRoute(); paint(); }
function rideWith(id) {
  sky.stop(); sit(false); lead = { id, x: 0, z: 0, ang: 0, on: false }; readLead(); if (state.view !== "drone") state.view = "car"; state.fly = null; roadAt = -1e9;
  tagName.textContent = `${kindOf[id].n} คันที่ ${commas(id + 1)}`; drawRoute(); paint();
}
function anyVehicle() {   // one near the middle of the picture, or any one that is on the road
  const r = canvas.getBoundingClientRect(), near = pickAt(r.left + r.width / 2, r.top + r.height / 2, Math.min(r.width, r.height) / 3);
  if (near >= 0 && !lead) return near;
  for (let t = 0; t < 200; t++) { const i = Math.floor(Math.random() * count); if (engine.ON[i] && i !== lead?.id) return i; }
  return 0;
}
// The vehicle under the pointer, -1 for none. A vehicle is small, so it answers within a few points of its place; less when the map is full of them
function pickAt(px, py, reach = clamp(0.3 * Math.sqrt((stage.clientWidth * stage.clientHeight) / count), PHONE ? 18 : 10, 26)) {
  const r = canvas.getBoundingClientRect(), e = VP.elements, { X, Z, ON } = engine, y = 1.6 * carScale, sx = ((px - r.left) / r.width) * 2 - 1, sy = 1 - ((py - r.top) / r.height) * 2;
  let best = -1, bd = reach * reach;
  for (let i = 0; i < count; i++) {
    if (!ON[i]) continue;
    const x = X[i], z = Z[i], w = e[3] * x + e[7] * y + e[11] * z + e[15]; if (w < 1) continue;
    const dx = ((e[0] * x + e[4] * y + e[8] * z + e[12]) / w - sx) * r.width * 0.5, dy = ((e[1] * x + e[5] * y + e[9] * z + e[13]) / w - sy) * r.height * 0.5, d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
for (const b of document.querySelectorAll("#views button")) b.onclick = () => {
  const v = b.dataset.view; if (v !== "car" && v !== "drone") return look(v);
  sky.stop(); state.view = v; sit(false); if (lead) { state.fly = null; paint(); } else rideWith(anyVehicle());   // from one to the other the vehicle stays the same
};
$("#other").onclick = () => rideWith(anyVehicle());
const sky = makeSky({
  scene, camera, engine, label, painted, ground, $,
  onReady(source) { for (const e of document.querySelectorAll("[data-sky]")) e.hidden = false; $("#app").classList.add("with-sky"); if (source === "own") $("#sky-from").textContent = "เสารับสัญญาณของเราเอง"; },
  look: () => controls.target,
  onPick(a) { if (a) { lead = null; drawRoute(); state.view = "sky"; state.fly = null; sit(sky.mode === "in"); } else { sit(false); if (inSky()) state.fly = VIEWS.sky(); } paint(); },
});
const skyMode = (how) => { const was = sky.mode; if (how === was) return; if (was === "in") sit(false); sky.go(how); sit(how === "in"); paint(); };
// What the aircraft does not say itself: where it flies (the server knows a list of flights) and what it looks like
function tellMore(a, fill) {
  if (a.call) fetch("route.json?call=" + encodeURIComponent(a.call)).then((r) => (r.ok ? r.json() : null)).then((route) => { if (route?.stops) fill({ route }); }, () => {});
  if (a.reg) import("./photo.js").then(({ photoOf }) => photoOf(a)).then((photo) => { if (photo) fill({ photo }); }, () => {});
}
const drop = () => { sky.stop(); sit(false); paint(); };   // the card goes, the picture stays where it is
const card = makeCard({ $, mode: skyMode, close: drop, more: tellMore, onRoute: (r) => sky.route(r) }), showCard = () => card.show(inSky() ? sky.lead : null, sky.mode, sky.lead ? sky.km(sky.lead) : 0, sky.lead ? sky.flight().old : 0);
setInterval(showCard, 500);
const finder = makeFinder({ $, sky, take(a, inside) { sky.ride(a, inside ? "in" : "map"); } });
addEventListener("keydown", (e) => { if (e.key !== "Escape" || e.defaultPrevented || !inSky() || !sky.lead) return; if (sky.mode === "in") skyMode("out"); else if (sky.mode !== "map") skyMode("map"); else drop(); });   // one step back
let hoverAt = null;   // looked up once a frame at most: a mouse reports far more often than that
const hover = (e) => { if (e.pointerType === "touch") return; if (!hoverAt) requestAnimationFrame(() => { const [x, y] = hoverAt; hoverAt = null; if (!dragging) canvas.style.cursor = planeAt(x, y) || pickAt(x, y) >= 0 ? "pointer" : "grab"; }); hoverAt = [e.clientX, e.clientY]; };
const planeAt = (x, y) => (sky.live ? sky.pick(x, y, canvas.getBoundingClientRect(), inSky() ? 26 : 14) : null);
canvas.addEventListener("pointerdown", (e) => { state.fly = null; sky.stay(); follow.settle = 0; downAt = lastAt = [e.clientX, e.clientY]; dragging = true; });
canvas.addEventListener("pointerup", (e) => {
  dragging = false; if (!downAt) return;
  const still = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 7; downAt = null;
  const plane = still ? planeAt(e.clientX, e.clientY) : null; if (plane) { sky.ride(plane); return hover(e); }
  const hit = still && !inSky() ? pickAt(e.clientX, e.clientY) : -1; if (hit >= 0) rideWith(hit);
  hover(e);
});
canvas.addEventListener("pointercancel", () => { dragging = false; downAt = null; });
canvas.addEventListener("pointermove", (e) => { if (dragging) { canvas.style.cursor = "grabbing"; if (pilot) { cockpit.look((e.clientX - lastAt[0]) * 0.003, (e.clientY - lastAt[1]) * 0.003); lastAt = [e.clientX, e.clientY]; } } else hover(e); });
canvas.addEventListener("wheel", () => { state.fly = null; sky.stay(); follow.settle = 0; }, { passive: true });

// ---------- the panel
// A choice that needs no reload is written into the address, so a reload, a shared link and the other switches keep it
const keepInAddress = (key, value) => { const q = new URLSearchParams(location.search); if (value !== "") q.set(key, value); else q.delete(key); const t = q.toString(); history.replaceState(null, "", location.pathname + (t ? "?" + t : "") + location.hash); };
const reloadWith = (key, value) => { const q = new URLSearchParams(location.search); if (value) q.set(key, value); else q.delete(key); location.search = q.toString(); };
let shownOn = -1;
const fleetNote = () => { shownOn = onRoad; $("#fleet-note").textContent = onRoad < count ? `กำลังปล่อยรถ ${commas(onRoad)} จาก ${commas(count)} คัน` : `อยู่บนถนน ${commas(count)} คัน`; };
function setCars(n) { count = clamp(Math.round(n), 1, MOST); if (lead && lead.id >= count) look("city"); shownOn = -1; keepInAddress("cars", count); paint(); }   // more or fewer, without a reload
function paint() {
  for (const b of document.querySelectorAll("#speed button")) lit(b, +b.dataset.speed === state.speed);
  for (const b of document.querySelectorAll("#fleet button")) lit(b, LEVELS[+b.dataset.level] === count);
  for (const b of document.querySelectorAll("#views button")) lit(b, b.dataset.view === state.view);
  for (const b of document.querySelectorAll("#eyes [data-eye]")) lit(b, b.dataset.eye === state.eye);
  $("#eyes").hidden = !lead; showCard(); $("#eyes").classList.toggle("aboard", state.view === "drone"); $("#hint").hidden = Boolean(lead) || (inSky() && Boolean(sky.lead) && !pilot); $("#hint").textContent = pilot ? "ลากเพื่อหันมองรอบห้องนักบิน" : state.view === "sky" ? "แตะเครื่องบินลำไหนก็ได้เพื่อดูข้อมูล" : "แตะรถคันไหนก็ได้เพื่อตาม"; fleetNote();
}
for (const b of document.querySelectorAll("#speed button")) b.onclick = () => { state.speed = +b.dataset.speed; paint(); };
for (const b of document.querySelectorAll("#fleet button")) { b.querySelector("b").textContent = commas(LEVELS[+b.dataset.level]); b.onclick = () => setCars(LEVELS[+b.dataset.level]); }
for (const b of document.querySelectorAll("#eyes [data-eye]")) b.onclick = () => { state.eye = b.dataset.eye; keepInAddress("eye", state.eye); paint(); };

// ---------- the meter: frames a second on the map; a click opens the details and the switches
const fpsEl = $("#fps"), perfEl = $("#perf");
let fpsAt = 0, fpsN = 0, fps = 0, last = performance.now(), cost = 0, engineMs = 0, planMax = 16, tickAt = 0, drawnAt = -1e9, hzGap = 1000 / 60;   // cost = the script's time for one frame, engineMs = the engine's part of it, both smoothed, in ms
const CAP = clamp(Math.round(+QS.get("fps")) || 60, 10, 240);
let capOn = QS.has("fps");
const screenHz = () => { const f = 1000 / hzGap, near = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 240].find((r) => Math.abs(f / r - 1) < 0.04); return near || Math.round(f); };   // what the screen gives, as far as the page can tell
const capButtons = [...document.querySelectorAll("#p-cap button")];
const paintCap = () => {   // this switch is of use only where the screen gives more than the limit
  const hz = screenHz(); $("#p-cap-row").hidden = !(capOn || hz > CAP * 1.1);
  capButtons[0].textContent = CAP; capButtons[1].textContent = hz > CAP * 1.1 ? hz : "ตามจอ"; lit(capButtons[0], capOn); lit(capButtons[1], !capOn);
};
const setCap = (on) => { capOn = on; drawnAt = -1e9; keepInAddress("fps", on ? CAP : ""); paintCap(); };
capButtons[0].onclick = () => setCap(true); capButtons[1].onclick = () => setCap(false);
const paintPerf = () => {
  $("#p-fps").textContent = Math.round(fps); $("#p-ms").textContent = cost.toFixed(1); $("#p-eng").textContent = engineMs < 0.005 ? "< 0.01" : engineMs.toFixed(2);
  $("#p-cars").textContent = commas(onRoad); $("#p-tri").textContent = commas(renderer.info.render.triangles); paintCap();
};
fpsEl.onclick = () => { perfEl.hidden = !perfEl.hidden; fpsEl.setAttribute("aria-expanded", String(!perfEl.hidden)); paintPerf(); };
for (const b of document.querySelectorAll("#p-engine button")) {
  lit(b, b.dataset.v === engine.kind);
  b.disabled = b.dataset.v === "wasm" && wasmAsked && engine.kind !== "wasm"; if (b.disabled) b.title = engineWhy;   // asked for, did not load
  b.onclick = () => reloadWith("engine", b.dataset.v === "js" ? "js" : "");
}
const gpuAsked = QS.get("gpu") === "webgpu";   // the WebGPU switch shows only where the browser has it, or when it was asked for and did not start
$("#p-gpu-row").hidden = !(navigator.gpu || gpuAsked);
for (const b of document.querySelectorAll("#p-gpu button")) {
  lit(b, b.dataset.v === gpu);
  b.disabled = b.dataset.v === "webgpu" && gpuAsked && gpu !== "webgpu"; if (b.disabled) b.title = gpuWhy;
  b.onclick = () => reloadWith("gpu", b.dataset.v === "webgpu" ? "webgpu" : "");
}
$("#p-note").textContent = (wasmAsked && engine.kind !== "wasm" ? "เบราว์เซอร์นี้โหลด engine.wasm ไม่ได้ จึงใช้ JS · " : "") + (gpuAsked && gpu !== "webgpu" ? "WebGPU เปิดไม่ได้ในเบราว์เซอร์นี้ จึงวาดด้วย WebGL · " : "")
  + "WASM กับ JS ให้รถวิ่งเหมือนกันทุกบิต ต่างกันแค่เวลา · ตัวเลข ms คือเวลาของสคริปต์ในหนึ่งเฟรม ไม่รวมการ์ดจอ";

// ---------- the loop
// The card covers the lower part of the picture. So the picture moves up by half of that, and what the camera looks at stays in
// the middle of what is free. lift: by how many points
let lift = 0;
function makeRoom(real) {
  const w = stage.clientWidth, h = stage.clientHeight, box = $("#card"), want = box.hidden || pilot ? 0 : Math.max(0, stage.getBoundingClientRect().bottom - box.getBoundingClientRect().top) / 2 - 20;
  if (Math.abs(want - lift) < 0.5) { if (!lift) return; if (want) return; lift = 0; camera.clearViewOffset(); return; }
  lift += (want - lift) * (1 - Math.exp(-real / 0.18)); camera.setViewOffset(w, h, 0, lift, w, h);
}
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); labels.setSize(w, h); camera.aspect = w / h; if (lift) camera.setViewOffset(w, h, 0, lift, w, h); camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage); resize();
{ const o = VIEWS.city(); camera.position.copy(o.pos); controls.target.copy(o.target); }
const tmp = new THREE.Vector3();
function frame(now) {
  const f0 = performance.now(), real = Math.min((now - last) / 1000, 0.05), T = now / 1000; last = now;
  let far = camera.position.distanceTo(controls.target);
  // From far away the vehicles are drawn bigger, or they would be less than a point wide; the more there are, the smaller
  const crowd = clamp(Math.sqrt(count / 2000), 1, 2.4); carScale = clamp(far / (650 * crowd), 1, 9 / crowd);

  // One call moves every vehicle. A vehicle that has no route yet gets one here too, a few a frame, so a big fleet coming on
  // does not stall the picture: fewer when a frame was slow, more when there is time (about half a frame of planning)
  const e0 = performance.now(); onRoad = engine.step(count, real * state.speed, real, carScale, planMax);
  const ems = performance.now() - e0; engineMs += (ems - engineMs) * 0.05; engine.sync();
  const planMs = clamp((capOn ? Math.max(hzGap, 1000 / CAP) : hzGap) / 2, 3, 8);
  planMax = onRoad < count ? clamp(Math.round(clamp((planMax * planMs) / Math.max(ems, 0.25), planMax / 2, planMax * 2)), 8, 4096) : 16;
  if (onRoad !== shownOn && (onRoad === count || shownOn < 0 || Math.floor(now / 100) !== Math.floor((now - real * 1000) / 100))) fleetNote();

  if (lead) { readLead(); if (engine.TRIP[lead.id] !== routeTrip || !lead.on) drawRoute(); }
  const seen = Boolean(lead && lead.on);
  if ((state.view === "car" || state.view === "drone") && seen) {   // the camera glides after the vehicle; orbit and zoom stay with the hand
    const drone = state.view === "drone", aim = drone ? DRONE.aim : 4;
    if (follow.lead !== lead || follow.view !== state.view) {
      follow.lead = lead; follow.view = state.view; follow.settle = 2.2; follow.yaw = lead.ang;
      const ox = camera.position.x - controls.target.x, oz = camera.position.z - controls.target.z, l = Math.hypot(ox, oz) || 1;
      follow.off.set((ox / l) * 190, 150, (oz / l) * 190);   // same side as now, pulled in and high
    }
    const ease = 1 - Math.exp(-real / 0.4), mx = (lead.x - controls.target.x) * ease, mz = (lead.z - controls.target.z) * ease;
    controls.target.x += mx; controls.target.z += mz; camera.position.x += mx; camera.position.z += mz;
    if (drone) {   // in the car view it never turns with the vehicle; here it is the drone, and swings round behind it a little late
      const d = Math.atan2(Math.sin(lead.ang - follow.yaw), Math.cos(lead.ang - follow.yaw)) * (1 - Math.exp(-real / 0.9)), s = Math.sin(d), c = Math.cos(d);
      follow.yaw += d; follow.off.set(-Math.sin(follow.yaw) * DRONE.back, DRONE.up, -Math.cos(follow.yaw) * DRONE.back);
      if (follow.settle > 0) follow.settle = tmp.copy(controls.target).add(follow.off).distanceTo(camera.position) < 4 ? 0 : 2.2;   // glides until it is there, however far it was
      else {
        const ox = camera.position.x - controls.target.x, oz = camera.position.z - controls.target.z;
        camera.position.x = controls.target.x + ox * c + oz * s; camera.position.z = controls.target.z + oz * c - ox * s;
      }
    }
    if (follow.settle > 0) {            // first moments: glide down to it; a drag or a zoom ends that
      follow.settle -= real; controls.target.y += (aim - controls.target.y) * (1 - Math.exp(-real / 0.16));
      camera.position.lerp(tmp.copy(controls.target).add(follow.off), 1 - Math.exp(-real / 0.5));
    }
  } else if (inSky() && sky.lead && (sky.mode !== "map" || sky.gliding)) pilot || sky.follow(controls, real);
  else if (state.fly) {
    const k = 1 - Math.exp(-real / 0.23);   // by time, not by frame: the same glide at 60 and at 120 frames a second
    camera.position.lerp(state.fly.pos, k); controls.target.lerp(state.fly.target, k);
    if (camera.position.distanceTo(state.fly.pos) < 2) state.fly = null;
  }
  reach(camera.position.distanceTo(controls.target)); makeRoom(real);
  controls.dampingFactor = 1 - Math.pow(0.95, real * 60);   // the drag's after-glide, also by time
  if (!pilot) controls.update(); far = pilot ? 300 : camera.position.distanceTo(controls.target);
  { const n = clamp(far / 60, 5, farOut ? 4000 : 150); if (Math.abs(n / camera.near - 1) > 0.1) { camera.near = n; camera.updateProjectionMatrix(); } }   // keeps far roofs from flickering

  ring.visible = tag.visible = seen; if (route) route.visible = seen;
  if (seen) {
    ring.position.set(lead.x, 1.3, lead.z); ring.scale.setScalar(carScale * (1 + 0.12 * Math.sin(T * 4))); ring.material.opacity = 0.75 + 0.2 * Math.sin(T * 4);
    tag.position.set(lead.x, 0, lead.z); nameLead(now);
  }
  eyes.update(seen && state.view !== "drone" ? state.eye : null, lead, real, T, carScale, camera, far);
  sky.update(far, inSky(), labels.domElement.clientWidth, labels.domElement.clientHeight, pilot);
  if (pilot && !sky.lead) sit(false); if (pilot) cockpit.update(camera, { ...sky.flight(), engineMs, onRoad }, now);
  putVehicles();
  if (town) { if (town.more(5) === 0 && !frame.done) frame.done = now; }   // square by square, from the old city outwards
  else if (houses) { town = makeBuildings(houses, scene, { split: gpu === "webgpu" }); $("#n-houses").textContent = commas(houses.n); $("#houses-load").remove(); }
  draw(scene, camera); if (pilot) over(cockpit.scene, cockpit.eye);
  labels.render(scene, camera); tidy(now, inSky() ? camera.position.length() : far);
  cost += (performance.now() - f0 - cost) * 0.05;
  if (!fpsAt) fpsAt = now;
  else if (++fpsN && now - fpsAt >= 500) { fps = (fpsN * 1000) / (now - fpsAt); fpsN = 0; fpsAt = now; $("#fps-n").textContent = Math.round(fps); if (!perfEl.hidden) paintPerf(); }
}
// The browser calls once per refresh of the screen: 60 a second on most screens, 120 on a fast one, and the map draws that
// often. With the limit on, a call that comes too early draws nothing, so a 120 Hz screen gets every second refresh.
// hzGap is the screen's own pace: the shortest gap seen, let go slowly.
function tick(now) {
  if (tickAt) hzGap = Math.min(hzGap * 1.002, Math.max(now - tickAt, 4));
  tickAt = now;
  if (!capOn || now - drawnAt >= 750 / CAP || now < drawnAt) { drawnAt = now; frame(now); }
  requestAnimationFrame(tick);
}
paint();
$("#loading").remove();
requestAnimationFrame(tick);
window.demo = {   // for checks from the console
  W, engine, engineWhy, gpu, gpuWhy, renderer, scene, camera, controls, state, eyes, errors, lists, K, LEVELS, rideWith, look, setCars, pickAt, setCap, frame,
  get houses() { return houses; }, sky, finder, card, skyMode, sit, get pilot() { return pilot; }, get cockpit() { return cockpit; }, get town() { return town; }, get lead() { return lead; }, get count() { return count; }, get onRoad() { return onRoad; }, get fps() { return fps; }, get cost() { return cost; }, get engineMs() { return engineMs; }, get hz() { return screenHz(); }, get carScale() { return carScale; },
};
