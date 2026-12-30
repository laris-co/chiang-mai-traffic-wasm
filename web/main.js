// The map: the real streets and buildings of Chiang Mai, the camera, the panel with its pages, and the loop that draws. What
// moves on it comes from plugins (host.js, PLUGINS.md): the traffic, the live sky and whatever is added later.
//
// In the address:  #sky           opens that page
//                  ?plugins=a,b   only these plugins, for this visit
//                  ?gpu=webgpu    three's WebGPU renderer, where the browser has WebGPU
//                  ?fps=60        at most this many frames a second (10 to 240)
// The plugins read more from it (?cars=30000, ?engine=js, ?eye=sat of the traffic).
import * as THREE from "three";
import { MapControls } from "three/addons/controls/MapControls.js";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createIcons, Map as MapIcon, Castle, ChevronDown, Gauge, CodeXml, ArrowUpRight, Info, Puzzle, MapPin, Footprints } from "lucide";
import { makeRenderer } from "./gpu.js";
import { readBuildings, makeBuildings } from "./buildings.js";
import { arrow, arrows } from "./arrows.js";
import { makeHost } from "./host.js";
import { makeLoading } from "./loading.js";
import { makePanel } from "./panel.js";

const $ = (s) => document.querySelector(s), clamp = THREE.MathUtils.clamp;
$("#page").append(document.importNode($("#about").content, true));
createIcons({ icons: { ChevronDown, Gauge, CodeXml, ArrowUpRight, MapPin, Footprints } });
const errors = [];
addEventListener("error", (e) => errors.push(e.message));
addEventListener("unhandledrejection", (e) => errors.push(String(e.reason)));
const QS = new URLSearchParams(location.search);
// A choice that needs no reload is written into the address, so a reload, a shared link and the other switches keep it
const keep = (key, value) => { const q = new URLSearchParams(location.search); if (value !== "") q.set(key, value); else q.delete(key); const t = q.toString().replace(/%2C/g, ","); history.replaceState(null, "", location.pathname + (t ? "?" + t : "") + location.hash); };
const reload = (key, value) => { const q = new URLSearchParams(location.search); if (value) q.set(key, value); else q.delete(key); location.search = q.toString(); };

// ---------- the panel: it can be folded away, by its button, by a tap on the tab that is open, and by pulling the row of tabs down
const upright = matchMedia("(max-width: 620px), (max-aspect-ratio: 1/1)"), PANEL = location.pathname + " panel by hand";   // the same line as in style.css: there the panel lies below the map
let read = 0;   // how far down one had read when it was folded
const showPanel = (is) => {
  const page = $("#page"), b = $("#fold"), shut = is === "fold", word = shut ? "เปิดรายละเอียด" : "พับรายละเอียด"; if (shut) read = page.scrollTop; $("#app").dataset.panel = is; if (!shut) page.scrollTop = read;
  b.setAttribute("aria-expanded", String(!shut)); b.setAttribute("aria-label", word); b.title = word; b.querySelector("span").textContent = shut ? "รายละเอียด" : "พับ";
};
const panel = makePanel({ below: () => upright.matches, show: showPanel, keep: (is) => { try { sessionStorage.setItem(PANEL, is); } catch { /* a private window */ } }, was: (() => { try { return sessionStorage.getItem(PANEL) || ""; } catch { return ""; } })() }); showPanel(panel.is); upright.addEventListener?.("change", () => panel.moved());
{
  let from = null, pulled = false; const row = $("#pages"), b = $("#fold"), all = { capture: true };
  addEventListener("pointerdown", () => panel.touch(), all); addEventListener("keydown", () => panel.touch(), all);
  for (const e of [row, b]) e.addEventListener("pointerdown", (d) => { from = [d.clientX, d.clientY]; pulled = false; });
  addEventListener("pointerup", (u) => { if (!from) return; const x = u.clientX - from[0], y = u.clientY - from[1]; from = null; if (upright.matches && Math.abs(y) > 28 && Math.abs(y) > Math.abs(x)) { pulled = true; panel.pull(y > 0); } }); addEventListener("pointercancel", () => { from = null; });
  addEventListener("click", (c) => { if (pulled) { pulled = false; if (row.contains(c.target) || b.contains(c.target)) { c.stopPropagation(); return; } } if (b.contains(c.target)) return panel.toggle(); const t = row.contains(c.target) && c.target.closest("button"); if (t && !(t.hasAttribute("aria-current") && t.hasAttribute("aria-pressed"))) panel.tab(t.hasAttribute("aria-current"), t.hasAttribute("data-reads")); }, all);   // before the page is changed: is it the tab that is open already?
}

// ---------- how the camera moves: it glides, or it is there at once for those whose computer asks for less motion. Everybody can choose, on the page "ข้อมูล"
const LESS = matchMedia("(prefers-reduced-motion: reduce)"), MOVES = location.pathname + " camera"; let moves = (() => { try { return localStorage.getItem(MOVES) || ""; } catch { return ""; } })();
const CALM = { get matches() { return moves ? moves === "jump" : LESS.matches; } };
function howItMoves(to) {   // to: "glide" or "jump", a person's choice; without it only the buttons are painted
  if (to) { moves = to; $("#jumped").hidden = true; try { localStorage.setItem(MOVES, to); } catch { /* a private window */ } }
  for (const b of document.querySelectorAll("[data-moves]")) { const on = b.dataset.moves === (CALM.matches ? "jump" : "glide"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }
}
for (const b of document.querySelectorAll("[data-moves]")) b.onclick = () => howItMoves(b.dataset.moves); LESS.addEventListener?.("change", () => howItMoves()); howItMoves();
let toldJump = false; function jumped() {   // the first time the camera is somewhere else at once, and nobody has chosen that here: say why, and offer the other way
  if (toldJump || moves || !LESS.matches) return; toldJump = true; $("#jumped").hidden = false; setTimeout(() => { $("#jumped").hidden = true; }, 15000);
}
$("#jumped .no").onclick = () => howItMoves("jump");

// ---------- the files
const loading = makeLoading($("#load"));
const giveUp = (text, again) => {   // the page of words is still worth reading then
  $("#loading").classList.add("err"); $("#loading").textContent = text; if (again) { const b = document.createElement("button"); b.textContent = "ลองอีกครั้ง"; b.onclick = () => location.reload(); $("#loading").append(b); }
  const about = $("#page-about") || $("#about")?.content.querySelector("#page-about"); if (about) { about.classList.add("page"); about.hidden = false; $("#page").replaceChildren(about); }
};
// The two map files are nearly all of the download, so the page counts them while they come in. A server that packs them
// says only how long the packed file is, while the browser hands out unpacked bytes: BYTES holds the unpacked sizes (build.sh).
const counted = async (name, words) => { const r = await fetch(name); if (!r.ok) throw new Error(name + " " + r.status); return loading.watch(r, words, BYTES[name]); };
// The plugins' own files come while the map is still on its way, so that nothing has to wait in line after it
fetch("plugins/plugins.json").then((r) => r.json()).then((all) => { for (const p of all) if (p.on !== false) document.head.append(Object.assign(document.createElement("link"), { rel: "modulepreload", href: `plugins/${p.id}/index.js?v=${STAMP}` })); }).catch(() => {});   // host.js says what is wrong with them
let city;
try {
  city = await (await counted("city.json", "กำลังขนเมืองเชียงใหม่มา")).json();
} catch (e) {
  giveUp("โหลดแผนที่ไม่ได้: " + e.message, true);
  throw e;
}
// The buildings are three quarters of the download and only something to look at. They are asked for when the streets are in,
// so that the two do not share a slow line, and everything runs without them until they come (see frame()).
let houses = null, town = null;
counted("buildings.bin", "กำลังสร้างตึก 117,289 หลัง").then((r) => r.arrayBuffer()).then(readBuildings)
  .then((h) => { houses = h; }, (e) => { errors.push(e.message); const t = loading.busy("โหลดอาคารไม่ได้ แต่ส่วนอื่นยังใช้ได้"); setTimeout(t.done, 8000); });
const paving = loading.busy("กำลังปูถนนกับคูเมือง"); paving.part(1);
await new Promise((go) => setTimeout(go, 30));   // let the browser show that: building the city keeps it busy

// ---------- the scene. x is east, z is south, in metres; (0, 0) is the middle of the old city
const [X0, Z0, X1, Z1] = city.box, CX = (X0 + X1) / 2, CZ = (Z0 + Z1) / 2, K = Math.max(X1 - X0, Z1 - Z0) / 1650;
const stage = $("#stage"), SKY = 0xdcebf2;
const { renderer, draw, over, gpu, gpuWhy } = await makeRenderer($("#c"), QS.get("gpu"), (m) => errors.push(m)).catch((e) => { giveUp("เบราว์เซอร์นี้วาดภาพ 3D ไม่ได้: " + (e.message || e)); throw e; });
const canvas = renderer.domElement;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const labels = new CSS2DRenderer();
labels.domElement.className = "labels"; $("#layers").before(labels.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 3200 * K, 9000 * K);
const camera = new THREE.PerspectiveCamera(40, 1, 10, 14000 * K);
const controls = new MapControls(camera, canvas);
// As maps and city games have it: the left button takes the ground and moves it, the right or the middle one turns and tilts, so does the left one
// with Ctrl, Shift or the command key, and the wheel goes to where the pointer is. One finger moves, two turn and zoom. While a view goes along
// with something there is nothing to move: then the left button and one finger turn as well
const grip = (along) => { const { PAN, ROTATE } = THREE.MOUSE, T = THREE.TOUCH; controls.mouseButtons = { LEFT: along ? ROTATE : PAN, MIDDLE: ROTATE, RIGHT: ROTATE }; controls.touches = { ONE: along ? T.ROTATE : T.PAN, TWO: T.DOLLY_ROTATE }; controls.enablePan = !along; controls.zoomToCursor = !along; }; grip(false);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.47; controls.screenSpacePanning = false;   // two fingers move over the ground, never under it

controls.minDistance = 40; controls.maxDistance = 4000 * K;
scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c6ba, 1.25));
const sun = new THREE.DirectionalLight(0xfff3dc, 1.7);
const NOON = [-900, 1500, 800]; sun.position.set(...NOON); scene.add(sun);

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
// lines: [[x, z], ...] each. A flat strip of that width along every one of them, as one geometry
const strip = (lines, width, more = width * 0.225) => { const pos = []; for (const p of lines) for (let i = 0; i < p.length - 1; i++) ribbon(pos, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], width / 2, more); return strips(pos); };
const MAIN = /^(motorway|trunk|primary|secondary|tertiary)/, WIDTH = (k) => (/^(motorway|trunk|primary|secondary)/.test(k) ? 12 : /^tertiary/.test(k) ? 10 : 6.5);
function roads(list, color, order) {
  const pos = [];
  for (const r of list) { const w = WIDTH(r.k) / 2; for (let i = 0; i < r.p.length - 1; i++) ribbon(pos, ...r.p[i], ...r.p[i + 1], w, w * 0.45); }
  painted(strips(pos), color, order);
}
const around = painted(new THREE.PlaneGeometry(16000 * K, 16000 * K).rotateX(-Math.PI / 2), 0xd3e2e6, 0);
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
if (city.trees.length) {
  const t = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(5, 0), new THREE.MeshLambertMaterial({ color: 0x74a66c }), city.trees.length), m = new THREE.Matrix4();
  city.trees.forEach((p, i) => t.setMatrixAt(i, m.makeTranslation(p[0], 6, p[1]))); scene.add(t);
}

// ---------- the names on the map: the old city from far, its five gates from near
const named = (cls, text, x, y, z) => { const el = document.createElement("div"); el.className = cls; el.textContent = text; const o = new CSS2DObject(el); o.position.set(x, y, z); scene.add(o); return o; };
const oldCity = named("l-old", "เมืองเก่า", 0, 60, 0);
const gates = city.gates.map((g) => Object.assign(named("l-gate", g.n, g.at[0] * 0.92, 20, g.at[1] * 0.92), { at: g.at, side: Math.abs(g.at[0]) > Math.abs(g.at[1]) ? (g.at[0] > 0 ? "ตะวันออก" : "ตะวันตก") : g.at[1] > 0 ? "ใต้" : "เหนือ" }));
// A tap on a name goes there: to the gate from the side one is on, and the name says on which side of the old city it stands
const nameAt = (x, y) => (host.still ? null : [...gates, oldCity].find((o) => { if (!o.visible || o.element.classList.contains("hid")) return false; const r = o.element.getBoundingClientRect(); return r.width && x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 8 && y <= r.bottom + 8; }) || null);
function visit(o) {
  host.rest(); for (const g of gates) g.element.querySelector("small")?.remove(); if (o === oldCity) { flight = VIEWS.old(); return; }
  o.element.append(Object.assign(document.createElement("small"), { textContent: "ประตูเมืองด้าน" + o.side }));
  const target = new THREE.Vector3(o.at[0], 0, o.at[1]), off = camera.position.clone().sub(controls.target).setY(0); if (off.length() < 1) off.copy(target); flight = { target, pos: off.setLength(430 * wide()).setY(270 * wide()).add(target) };
}
let hot = null;   // the name under the mouse
const tap = (x, y, click) => { const o = nameAt(x, y), now = click ? null : o; if (now !== hot) { hot?.element.classList.remove("hot"); now?.element.classList.add("hot"); hot = now; } if (!o) return host.tap(x, y, click); if (click) visit(o); return true; };
const P3 = new THREE.Vector3();
let tidyAt = -1e9;
function tidy(now, far) {   // the gate names never cover each other, nor a label that a plugin wants to keep
  if (now - tidyAt < 200 && now >= tidyAt) return;
  tidyAt = now; oldCity.visible = far > 7000 && far < 60000;
  const kept = [], half = [labels.domElement.clientWidth / 2, labels.domElement.clientHeight / 2], first = [...host.keeps].filter((o) => !o.box);
  for (const o of [...first, ...gates]) {
    const mine = !first.includes(o); if (mine) o.visible = far <= 7000 && (host.still || Math.hypot(controls.target.x, controls.target.z) < 2600);
    if (!o.visible) continue;
    P3.copy(o.position).project(camera);
    const w = o.element.offsetWidth || 90, h = o.element.offsetHeight || 24, x = P3.x * half[0], y = -P3.y * half[1] + (0.5 - o.center.y) * h;
    const hit = kept.some((k) => Math.abs(k.x - x) < (k.w + w) / 2 + 4 && Math.abs(k.y - y) < (k.h + h) / 2 + 4);
    if (mine) o.element.classList.toggle("hid", hit);
    if (!hit) kept.push({ x, y, w, h });
  }
  // and no name looks out from under a box that stands over the map, or from under a kept name that a plugin has moved away from its place (label.box)
  const boxes = [...stage.querySelectorAll("#views, #bars .choice, #fps, #perf, #hint, #load b, #jumped, #credit, .layer > :is(section, div[role])")].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()), moved = [...host.keeps].filter((o) => o.box && o.visible), own = new Set(moved.map((o) => o.element)), names = moved.map((o) => o.box).filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => e.getBoundingClientRect());
  for (const e of labels.domElement.children) { if (e.style.display === "none") continue; const r = e.getBoundingClientRect(); e.classList.toggle("under", (own.has(e) ? boxes : [...boxes, ...names]).some((b) => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top)); }
}

// ---------- where the camera is
const wide = () => Math.max(1, 1.3 / camera.aspect);   // a narrow picture is taken from further away
const VIEWS = {
  city: () => ({ pos: new THREE.Vector3(CX + 420 * wide() * K, 1450 * wide() * K, CZ + 1550 * wide() * K), target: new THREE.Vector3(CX, 0, CZ + 40 * K) }),
  old: () => ({ pos: new THREE.Vector3(620 * wide(), 1350 * wide(), 2050 * wide()), target: new THREE.Vector3(0, 0, 60) }),
};
let flight = null;   // { pos, target }: the camera is on its way there; a hand on the map ends that
// How far the picture reaches. A plugin may ask for more than the city needs; what it asked for stays until the camera is back
let asked = null, reached = "";
function reach(far) {
  if (!asked?.max && far > 4100 * K && reached !== "") { /* still far out: keep what there was */ return; }
  const r = asked || {}, now = JSON.stringify(r); if (now === reached) return; reached = asked ? now : "";
  camera.far = r.far || 14000 * K; camera.updateProjectionMatrix(); scene.fog.near = r.fog?.[0] || 3200 * K; scene.fog.far = r.fog?.[1] || 9000 * K; scene.fog.color.set(r.haze ?? SKY); scene.background.set(r.haze ?? SKY); sun.position.set(...(r.sun || NOON)); sun.intensity = r.sun?.[3] ?? 1.7; controls.maxDistance = r.max || 4000 * K; controls.maxTargetRadius = r.max ? 480000 : 40000;
}
// Something in front of the map covers its lower part (a card, say). The picture moves up by half of that, and what the camera
// looks at stays in the middle of what is free. lift: by how many points
let cover = 0, lift = 0;
function makeRoom(real) {
  if (Math.abs(cover - lift) < 0.5) { if (lift && !cover) { lift = 0; camera.clearViewOffset(); } return; }
  const w = stage.clientWidth, h = stage.clientHeight; lift += (cover - lift) * (1 - Math.exp(-real / 0.18)); camera.setViewOffset(w, h, 0, lift, w, h);
}

// ---------- the plugins
let tinted = null;
const map = {
  get houses() { return houses; },   // { n, start, xz, height, flag } once they are here (buildings.js), else null
  tint(fn) { tinted = fn; town?.tint(fn); return () => { if (tinted === fn) { tinted = null; town?.tint(null); } }; },   // fn(i, colour) may change the colour of house i
  city, box: city.box, K, CX, CZ, ground: around, strip,
  xz: (lat, lon) => [(lon - city.origin[1]) * 111320 * Math.cos((city.origin[0] * Math.PI) / 180), (city.origin[0] - lat) * 110640],
  latLon: (x, z) => [city.origin[0] - z / 110640, city.origin[1] + x / (111320 * Math.cos((city.origin[0] * Math.PI) / 180))],
  without(outlines, touch = false) { const e = { outlines, touch }; bare.add(e); if (town) town.redo(outlines); return () => { bare.delete(e); if (town) town.redo(outlines); }; },   // no plain houses with their middle inside these outlines: something better stands there. touch: nor any that reaches into them
};
const inside = (p, x, z) => { let s = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) s = !s; return s; };
const bare = new Set(), covered = (x, z, outline) => {   // a house in the shape of an L may have its middle outside of what it stands in: with touch the middles of its triangles count too
  for (const e of bare) {
    if (e.outlines.some((p) => inside(p, x, z))) return true;
    if (e.touch && (e.near ??= e.outlines.flat().reduce(([a, b, c, d], [x, z]) => [Math.min(a, x), Math.min(b, z), Math.max(c, x), Math.max(d, z)], [1e9, 1e9, -1e9, -1e9])) && x > e.near[0] - 60 && z > e.near[1] - 60 && x < e.near[2] + 60 && z < e.near[3] + 60) { const p = outline(); if (THREE.ShapeUtils.triangulateShape(p.map((q) => new THREE.Vector2(...q)), []).some((t) => { const cx = (p[t[0]][0] + p[t[1]][0] + p[t[2]][0]) / 3, cz = (p[t[0]][1] + p[t[1]][1] + p[t[2]][1]) / 3; return e.outlines.some((o) => inside(o, cx, cz)); })) return true; }
  }
  return false;
};
const second = [];   // pictures to be drawn on top of this frame's
const host = makeHost({
  world: { scene, camera, controls, canvas, stage, gpu, map, painted, fly: (to) => { flight = to; }, calm: () => { if (CALM.matches) jumped(); return CALM.matches; }, range: (r) => { asked = r; }, grip, cover: (points) => { cover = points; stage.style.setProperty("--over", points > 0 ? 2 * points + 8 + "px" : "0px"); }, loading, panel, over: (s, c, by) => second.push([s, c, by]), param: (k) => new URLSearchParams(location.search).get(k), keep, reload, wide },
  at: { pages: $("#pages"), page: $("#page"), views: $("#views"), bars: $("#bars"), layers: $("#layers"), hint: $("#hint"), credit: $("#credit"), meter: $("#perf-more"), facts: $("#facts") },
  folder: new URL("plugins/", document.baseURI), store: location.pathname + " plugins", title: "เชียงใหม่ในเบราว์เซอร์", version: STAMP, icons: { puzzle: Puzzle }, onError: (e) => errors.push(String(e?.message || e)),
});
host.addView({ id: "city", name: "ทั้งเมือง", icon: MapIcon, enter: () => { flight = VIEWS.city(); } });
host.addView({ id: "old", name: "เมืองเก่า", icon: Castle, enter: () => { flight = VIEWS.old(); } });
host.addPage({ id: "map", name: "แผนที่", icon: MapIcon, el: $("#page-map"), order: 900, spare: true, views: ["city", "old"] });
host.addPage({ id: "about", name: "ข้อมูล", icon: Info, el: $("#page-about"), order: 901 });
host.addPage({ id: "plugins", name: "ปลั๊กอิน", icon: Puzzle, el: $("#page-plugins"), order: 902 });
host.switches($("#plugins"));
$("#version").textContent = "v" + CALVER;   // always in sight: which build is this?

// ---------- the pointer: a tap goes to the plugins, a drag to the camera or, where the view wants it, to the view
let hoverAt = null, downAt = null, lastAt = null, dragging = false;   // a hover is looked up once a frame at most: a mouse reports far more often than that
const hover = (e) => { if (e.pointerType === "touch") return; if (!hoverAt) requestAnimationFrame(() => { const [x, y] = hoverAt; hoverAt = null; if (!dragging) canvas.style.cursor = tap(x, y, false) ? "pointer" : "grab"; }); hoverAt = [e.clientX, e.clientY]; };
canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); flight = null; host.touch(); if (!e.isPrimary) { downAt = null; return; } lastAt = [e.clientX, e.clientY]; downAt = e.button ? null : lastAt; dragging = true; });
canvas.addEventListener("pointerup", (e) => { if (!e.isPrimary) return; dragging = false; if (!downAt) return; const still = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 7; downAt = null; if (still) tap(e.clientX, e.clientY, true); hover(e); });
canvas.addEventListener("pointercancel", () => { dragging = false; downAt = null; });
canvas.addEventListener("pointermove", (e) => { if (!e.isPrimary) return; if (!dragging) return hover(e); canvas.style.cursor = "grabbing"; host.drag(e.clientX - lastAt[0], e.clientY - lastAt[1]); lastAt = [e.clientX, e.clientY]; });
canvas.addEventListener("wheel", () => { flight = null; host.touch(); }, { passive: true });

// The keys, as in games: W A S D or the arrows move over the map, Q and E turn it, R and F tilt it, + and - go nearer and further. By their place on
// the keyboard, so they work with the Thai layout too. [to the right, back, turn, tilt, away]
const KEYS = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyQ: [0, 0, 1], KeyE: [0, 0, -1], KeyR: [0, 0, 0, -1], KeyF: [0, 0, 0, 1], Equal: [0, 0, 0, 0, -1], NumpadAdd: [0, 0, 0, 0, -1], Minus: [0, 0, 0, 0, 1], NumpadSubtract: [0, 0, 0, 0, 1] };
const held = new Set(), round = new THREE.Spherical(), off = new THREE.Vector3(), busy = (e) => e && (e.closest("input:not([type=checkbox]), textarea, select, dialog") || e.isContentEditable);
addEventListener("keydown", (e) => { if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || !KEYS[e.code] || busy(document.activeElement) || (e.code.startsWith("Arrow") && document.activeElement.closest("#panel"))) return; if (!held.size) host.touch(); held.add(e.code); flight = null; e.preventDefault(); });
addEventListener("keyup", (e) => held.delete(e.code)); addEventListener("blur", () => held.clear());
function byKeys(real) {
  if (!held.size) return; const [x, z, turn, tilt, away] = [0, 1, 2, 3, 4].map((i) => [...held].reduce((s, k) => s + (KEYS[k][i] || 0), 0));
  if (host.still) return host.drag((-x + turn) * 620 * real, (-z - tilt) * 620 * real);
  off.subVectors(camera.position, controls.target); round.setFromVector3(off); const l = Math.hypot(off.x, off.z) || 1, v = round.radius * 0.85 * real, along = !controls.enablePan;
  if (!along) { const mx = ((off.z * x + off.x * z) / l) * v, mz = ((-off.x * x + off.z * z) / l) * v; for (const p of [camera.position, controls.target]) { p.x += mx; p.z += mz; } }
  round.theta += (turn + (along ? x : 0)) * 1.3 * real; round.phi = clamp(round.phi + (tilt + (along ? z : 0)) * 0.8 * real, 0.05, controls.maxPolarAngle); round.radius = clamp(round.radius * Math.exp(away * 1.4 * real), controls.minDistance, controls.maxDistance); camera.position.setFromSpherical(round).add(controls.target);
}
// Over the mountains the point one looks at lies on the ground. (That the camera stays above it is the business of the plugin with the ground)
function overGround(real) {
  const land = host.asked("ground"); if (!land || flight || host.still) return;
  if (controls.enablePan) { const d = (land.heightAt(controls.target.x, controls.target.z) - controls.target.y) * (1 - Math.exp(-real / 0.25)); controls.target.y += d; camera.position.y += d; }
}

// ---------- the meter: frames a second on the map; a click opens the details and the switches
const lit = (b, on) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); };
const fpsEl = $("#fps"), perfEl = $("#perf");
let fpsAt = 0, fpsN = 0, fps = 0, last = performance.now(), cost = 0, tickAt = 0, drawnAt = -1e9, hzGap = 1000 / 60;   // cost = the script's time for one frame, smoothed, in ms
const CAP = clamp(Math.round(+QS.get("fps")) || 60, 10, 240);
let capOn = QS.has("fps");
const screenHz = () => { const f = 1000 / hzGap, near = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 240].find((r) => Math.abs(f / r - 1) < 0.04); return near || Math.round(f); };   // what the screen gives, as far as the page can tell
const capButtons = [...document.querySelectorAll("#p-cap button")];
const paintCap = () => {   // this switch is of use only where the screen gives more than the limit
  const hz = screenHz(); $("#p-cap-row").hidden = !(capOn || hz > CAP * 1.1);
  capButtons[0].textContent = CAP; capButtons[1].textContent = hz > CAP * 1.1 ? hz : "ตามจอ"; lit(capButtons[0], capOn); lit(capButtons[1], !capOn);
};
const setCap = (on) => { capOn = on; drawnAt = -1e9; keep("fps", on ? CAP : ""); paintCap(); };
capButtons[0].onclick = () => setCap(true); capButtons[1].onclick = () => setCap(false);
const paintPerf = () => { $("#p-fps").textContent = Math.round(fps); $("#p-ms").textContent = cost.toFixed(1); $("#p-tri").textContent = renderer.info.render.triangles.toLocaleString("en-US"); paintCap(); };
fpsEl.onclick = () => { perfEl.hidden = !perfEl.hidden; fpsEl.setAttribute("aria-expanded", String(!perfEl.hidden)); paintPerf(); };
const gpuAsked = QS.get("gpu") === "webgpu";   // the WebGPU switch shows only where the browser has it, or when it was asked for and did not start
$("#p-gpu-row").hidden = !(navigator.gpu || gpuAsked);
for (const b of document.querySelectorAll("#p-gpu button")) {
  lit(b, b.dataset.v === gpu);
  b.disabled = b.dataset.v === "webgpu" && gpuAsked && gpu !== "webgpu"; if (b.disabled) b.title = gpuWhy;
  b.onclick = () => reload("gpu", b.dataset.v === "webgpu" ? "webgpu" : "");
}
$("#p-note").textContent = (gpuAsked && gpu !== "webgpu" ? "WebGPU เปิดไม่ได้ในเบราว์เซอร์นี้ จึงวาดด้วย WebGL · " : "") + "ตัวเลข ms คือเวลาของสคริปต์ในหนึ่งเฟรม ไม่รวมการ์ดจอ";

// ---------- the loop
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); labels.setSize(w, h); camera.aspect = w / h; if (lift) camera.setViewOffset(w, h, 0, lift, w, h); camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage); resize();
new ResizeObserver(() => stage.style.setProperty("--low", $("#credit").offsetHeight + 8 + "px")).observe($("#credit"));   // the credit line has one, two or three rows: what stands above it goes by that
{ const o = VIEWS.city(); camera.position.copy(o.pos); controls.target.copy(o.target); }
function frame(now) {
  const f0 = performance.now(), real = Math.min((now - last) / 1000, 0.05); last = now;
  host.step(real, now);                          // first everything moves
  if (!host.move(real, now) && flight) {         // then the camera: by the view that is on, or on its way to a place
    if (CALM.matches && camera.position.distanceTo(flight.pos) > 200) jumped();
    const k = CALM.matches ? 1 : 1 - Math.exp(-real / 0.23);   // by time, not by frame: the same glide at 60 and at 120 frames a second
    camera.position.lerp(flight.pos, k); controls.target.lerp(flight.target, k);
    if (camera.position.distanceTo(flight.pos) < flight.pos.distanceTo(flight.target) * 0.002 + 1) flight = null;
  }
  reach(camera.position.distanceTo(controls.target)); makeRoom(real);
  byKeys(real); overGround(real);
  controls.dampingFactor = 1 - Math.pow(0.95, real * 60);   // the drag's after-glide, also by time
  if (!host.still) controls.update();
  const far = host.still ? 300 : camera.position.distanceTo(controls.target);
  { const n = clamp(far / 60, 5, asked?.near || 150); if (Math.abs(n / camera.near - 1) > 0.1) { camera.near = n; camera.updateProjectionMatrix(); } }   // keeps far roofs from flickering
  camera.updateMatrixWorld();
  host.draw(now);                                // then what is drawn is put in its place, for this camera
  if (town) { if (town.more(5) === 0 && !frame.done) frame.done = now; }   // square by square, from the old city outwards
  else if (houses) { town = makeBuildings(houses, scene, { split: gpu === "webgpu", covered }); if (tinted) town.tint(tinted); $("#n-houses").textContent = houses.n.toLocaleString("en-US"); }
  host.drawn(() => draw(scene, camera)); for (const [s, c, by] of second.splice(0)) host.drawn(() => over(s, c), by);
  labels.render(scene, camera); tidy(now, asked?.max ? camera.position.length() : far);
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
  requestAnimationFrame(tick);   // first: an error in one frame does not end the picture
  if (!capOn || now - drawnAt >= 750 / CAP || now < drawnAt) { drawnAt = now; frame(now); }
}
window.demo = {   // for checks from the console
  host, gpu, gpuWhy, renderer, scene, camera, controls, errors, map, K, setCap, frame, plugin: (id) => host.get(id),
  get houses() { return houses; }, get town() { return town; }, get fps() { return fps; }, get cost() { return cost; }, get hz() { return screenHz(); },
};
await host.load().catch((e) => errors.push("plugins: " + e.message));
paving.done(); $("#loading").remove();   // the map is there; what moves on it comes as it comes
requestAnimationFrame(tick);
await host.startAll(); window.demo.started = true;
