// The made-up traffic: up to 30,000 vehicles that find their own way through the real streets. Where they are is worked out by
// an engine in WebAssembly (engine.ts), or by the same program in JavaScript (engine.js); this file draws them, moves the
// camera along with one of them and fills the page in the panel.
//
// How many there are goes by the clock of Chiang Mai: few at three in the morning, most on a Friday at half past five, more still before a feast
// (hours.js says how that is worked out). Or one chooses a number.
//
// In the address:  ?cars=30000    how many vehicles, 1 to 30,000, at any hour
//                  ?engine=js     the JavaScript engine instead of WebAssembly
//                  ?eye=sat       what follows the vehicle: sat, plane, jet or drone
import * as THREE from "three";
import { Car, Drone, Satellite, Plane, Shuffle } from "lucide";
import { buildWorld, makeFleet } from "./world.js";
import { packWorld } from "./pack.js";
import { jsEngine } from "./engine.js";
import { wasmEngine } from "./wasm.js";
import { makeEyes, EYES } from "./eyes.js";
import { KINDS } from "./vehicles.js";
import { dayOf, makeHours, KINDS as DAYS } from "./hours.js";

const clamp = THREE.MathUtils.clamp, commas = (n) => n.toLocaleString("en-US");
const JET = [["path", { d: "M12 2l2 8 7 7-7-1 1 5-3-1-3 1 1-5-7 1 7-7z" }]];

const CALM = matchMedia("(prefers-reduced-motion: reduce)");
export default async function traffic(host) {
  const { camera, controls, canvas, stage, page, map, lit } = host, { city, K, CX, CZ } = map, $ = (s) => page.querySelector(s);
  const wasmAsked = host.param("engine") !== "js", wasmFile = wasmAsked && typeof WebAssembly === "object" ? host.file("engine.wasm", "arrayBuffer").catch(() => null) : null, hoursFile = host.file("hours.json").catch(() => null);   // asked for early, used when the fleet is ready
  page.innerHTML = `
    <header><h1>จราจรเชียงใหม่</h1><p class="lead">รถสมมติสูงสุด 30,000 คัน ทุกคันเลือกปลายทางและหาทางเองบนถนนจริง มากน้อยตามเวลาของเชียงใหม่</p></header>
    <section><h2>จำนวนรถ</h2><div class="seg two fleet" role="group" aria-label="จำนวนรถ"><button data-level="clock">ตามเวลา<b></b></button><button data-level="0">น้อย<b></b></button><button data-level="1">กลาง<b></b></button><button data-level="2">มาก<b></b></button></div><p class="note fleet-note"></p></section>
    <section class="hours"><h2>รถมากน้อยตามเวลา</h2><p class="hours-now"><b></b><span></span></p><svg viewBox="0 0 240 62" preserveAspectRatio="none" role="img" aria-label="รถมากน้อยในแต่ละชั่วโมงของวัน"></svg><input type="range" min="0" max="23.75" step="0.25" aria-label="เวลา"><p class="hours-scale" aria-hidden="true"><i>0:00</i><i>6:00</i><i>เที่ยง</i><i>18:00</i><i>24:00</i></p>
      <div class="seg days" role="group" aria-label="วัน">${DAYS.map(([k, n]) => `<button data-day="${k}">${n}</button>`).join("")}</div><button class="hours-live">กลับมาเวลานี้</button>
      <p class="note">เป็นการประมาณ จาก<a href="https://www.tomtom.com/traffic-index/city/chiang-mai/" target="_blank" rel="noopener">ความติดขัดที่ TomTom วัดในเชียงใหม่</a>ทุกชั่วโมงของปี 2025 วันเทศกาลใช้ตัวเลขของวันที่ติดที่สุดในปีนั้น คือ 3 พ.ย. ก่อนลอยกระทงสองวัน วันหยุดราชการไม่มีตัวเลข จึงใช้แบบวันเสาร์</p></section>
    <section><h2>ความเร็วของเวลา</h2><div class="seg speed" role="group" aria-label="ความเร็วของเวลา"><button data-speed="1">1 เท่า</button><button data-speed="3">3 เท่า</button><button data-speed="8">8 เท่า</button></div></section>`;
  const credit = host.credit("<b>รถทั้งหมดเป็นรถสมมติ</b> · "); credit.parentNode.prepend(credit);
  host.fact("สมมติ", "รถทุกคัน เส้นทาง และความเร็ว รถวาดใหญ่กว่าจริง ไม่มีไฟแดง และรถไม่หลบกัน");
  host.fact("ประมาณ", "รถมากน้อยในแต่ละชั่วโมง จากความติดขัดที่ TomTom วัดในเชียงใหม่ตลอดปี 2025");

  // ---------- the world: road graph, and where trips may end (world.js)
  let seed = 373;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const W = buildWorld(city, rnd);

  // ---------- the vehicles, all of them made up. A pool of 30,000 is made once; the first `count` of it are on the map
  const PHONE = Math.min(innerWidth, innerHeight) < 700, MOST = 30000, LEVELS = [2000, 10000, MOST], FULL = PHONE ? 8000 : MOST;   // FULL: how many stand for the fullest hour of a feast
  const table = await hoursFile, hours = table && makeHours(table), asked = Math.round(+host.param("cars")) || (hours ? 0 : LEVELS[PHONE ? 0 : 1]);   // without that file the number is chosen by hand
  let clock = asked ? null : { live: true, ...dayOf(Date.now()) }, count = asked ? clamp(asked, 1, MOST) : 1;   // clock: the day and the hour the number goes by; null: somebody chose a number
  const byClock = () => Math.max(1, Math.round((hours.share(clock.kind, clock.hour) / hours.most) * FULL)); if (clock) count = byClock();
  const { fleet, used, names } = makeFleet(W, MOST, rnd);
  const shape = {}, kindOf = [], matOf = new Uint32Array(MOST);                    // matOf = which 16 numbers of the engine's matrix block are this vehicle's
  const own = new Float32Array(MOST * 3), pale = new Float32Array(MOST * 3);       // its colour, and the pale one it takes while another vehicle is followed
  {
    let base = 0;
    const paint = new THREE.MeshLambertMaterial({ vertexColors: true }), c = new THREE.Color(), grey = new THREE.Color(0xe6eae7);
    const mesh = (g, n) => { const m = new THREE.InstancedMesh(g, paint, n); m.frustumCulled = false; m.setColorAt(0, grey); m.instanceMatrix.array.fill(0); for (let i = 0; i < n; i++) m.instanceMatrix.array[i * 16 + 15] = 1; host.group.add(m); return { mesh: m, mat: m.instanceMatrix, col: m.instanceColor, n: 0 }; };
    for (const name of names) { const k = KINDS[name]; shape[name] = { n: k.n, base, near: mesh(k.full(), used[name]), far: mesh(k.simple(), used[name]) }; base += used[name]; }
    for (const f of fleet) {
      const k = KINDS[f.kind]; kindOf[f.id] = shape[f.kind]; matOf[f.id] = shape[f.kind].base + f.slot;
      c.set(k.paint[Math.floor(rnd() * k.paint.length)]).toArray(own, f.id * 3); c.lerp(grey, 0.74).toArray(pale, f.id * 3);
    }
  }
  const lists = names.flatMap((name) => [shape[name].near, shape[name].far]), VP = new THREE.Matrix4(), NEAR_M = PHONE ? 600 : 1200;
  // Only the vehicles inside the picture go to the graphics card, those nearer than NEAR_M with their full shape, the others as
  // two or three boxes. The engine has already made their matrices: seven numbers each are copied, the other nine never change.
  function putVehicles() {
    VP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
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
  // Put vehicles on the road at once: as many first routes as fit in a fifth of a second, the rest in the first frames
  let onRoad = 0;
  for (const t0 = performance.now(); performance.now() - t0 < 200 && onRoad < count; ) onRoad = engine.step(count, 0, 0, 1, 32);
  engine.sync();

  // ---------- the followed vehicle: a ring under it, its route in blue, its name, and what flies over it (eyes.js)
  let lead = null;   // { id, x, z, ang, on }: a new object every time another vehicle is followed
  const state = { speed: 3, eye: EYES.includes(host.param("eye")) ? host.param("eye") : "sat" };
  const eyes = makeEyes(host.group, { CX, CZ, K });
  const ring = new THREE.Mesh(new THREE.RingGeometry(6.2, 8.6, 44).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2b7de9, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  ring.visible = false; host.group.add(ring);
  const tag = host.label("l-me", 0, 0, 0, true); tag.center.set(0.5, 0); tag.element.innerHTML = "<b></b><span></span>"; tag.visible = false;
  const [tagName, tagRoad] = tag.element.children;
  let route = null, routeTrip = -1, roadAt = -1e9;
  function drawRoute() {   // from the edge it is on to the end of its trip
    if (route) { host.remove(route); route = null; }
    routeTrip = lead && lead.on ? engine.TRIP[lead.id] : -1;
    if (routeTrip < 0) return;
    const lines = [], path = engine.path(lead.id);
    for (let k = engine.PI[lead.id]; k < path.length; k++) {
      const e = W.edges[path[k]], lane = e.road.one ? 0 : 2.4, ox = ((e.b.z - e.a.z) / e.len) * lane, oz = (-(e.b.x - e.a.x) / e.len) * lane;
      lines.push([[e.a.x + ox, e.a.z + oz], [e.b.x + ox, e.b.z + oz]]);
    }
    route = host.painted(map.strip(lines, 4.2, 1.2), 0x2b7de9, 7); route.frustumCulled = false;
  }
  function nameLead(now) {   // the name of its street and its speed, a few times a second
    if (now - roadAt < 250 && now >= roadAt) return;
    roadAt = now;
    const e = W.edges[engine.path(lead.id)[engine.PI[lead.id]]]; if (!e) return;
    tagRoad.textContent = `${e.road.n || (e.road.k === "residential" ? "ซอยไม่มีชื่อในแผนที่" : "ถนนไม่มีชื่อในแผนที่")} · ${Math.round((e.v * fleet[lead.id].k * 3.6) / slower())} กม./ชม.`;
  }
  const slower = () => (clock ? hours.slower(clock.kind, clock.hour) : 1);   // in a full hour everybody takes longer
  const readLead = () => { const i = lead.id; lead.x = engine.X[i]; lead.z = engine.Z[i]; lead.ang = Math.atan2(engine.HX[i], engine.HZ[i]); lead.on = engine.ON[i] === 1; };
  function follow(id) { lead = { id, x: 0, z: 0, ang: 0, on: false }; readLead(); roadAt = -1e9; tagName.textContent = `${kindOf[id].n} คันที่ ${commas(id + 1)}`; drawRoute(); paint(); }
  const drop = () => { lead = null; drawRoute(); paint(); };
  const rideWith = (id) => { follow(id); if (host.at() !== "car" && host.at() !== "chase") host.go("car"); };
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
  const CITY_M = 4100 * K;   // seen from further away a vehicle is no longer something one can tap
  host.pick((x, y, click) => { if (camera.position.distanceTo(controls.target) > CITY_M || !["city", "old", "car", "chase"].includes(host.at())) return false; const hit = pickAt(x, y); if (hit < 0) return false; if (click) rideWith(hit); return true; });

  // ---------- views. The car view glides after the vehicle and never turns with it; in the drone view the camera is the drone,
  // low behind the vehicle, and turns with it a little late. Orbit and zoom stay with the hand in both.
  const DRONE = { back: 85, up: 22, aim: 12 };   // metres behind the vehicle, above the point it looks at, and that point above the road (so the horizon is in the picture)
  const settle = { lead: null, view: "", left: 0, off: new THREE.Vector3(), yaw: 0 }, tmp = new THREE.Vector3();
  function glide(real) {
    if (!lead?.on) return true;
    const drone = host.at() === "chase", aim = drone ? DRONE.aim : 4;
    if (settle.lead !== lead || settle.view !== host.at()) {
      settle.lead = lead; settle.view = host.at(); settle.left = 2.2; settle.yaw = lead.ang;
      const ox = camera.position.x - controls.target.x, oz = camera.position.z - controls.target.z, l = Math.hypot(ox, oz) || 1;
      settle.off.set((ox / l) * 190, 150, (oz / l) * 190);   // same side as now, pulled in and high
    }
    const ease = CALM.matches ? 1 : 1 - Math.exp(-real / 0.4), mx = (lead.x - controls.target.x) * ease, mz = (lead.z - controls.target.z) * ease;
    controls.target.x += mx; controls.target.z += mz; camera.position.x += mx; camera.position.z += mz;
    if (drone) {
      const d = Math.atan2(Math.sin(lead.ang - settle.yaw), Math.cos(lead.ang - settle.yaw)) * (1 - Math.exp(-real / 0.9)), s = Math.sin(d), c = Math.cos(d);
      settle.yaw += d; settle.off.set(-Math.sin(settle.yaw) * DRONE.back, DRONE.up, -Math.cos(settle.yaw) * DRONE.back);
      if (settle.left > 0) settle.left = tmp.copy(controls.target).add(settle.off).distanceTo(camera.position) < 4 ? 0 : 2.2;   // glides until it is there, however far it was
      else {
        const ox = camera.position.x - controls.target.x, oz = camera.position.z - controls.target.z;
        camera.position.x = controls.target.x + ox * c + oz * s; camera.position.z = controls.target.z + oz * c - ox * s;
      }
    }
    if (settle.left > 0) {            // first moments: glide down to it; a drag or a zoom ends that
      settle.left -= real; controls.target.y += (aim - controls.target.y) * (1 - Math.exp(-real / 0.16));
      camera.position.lerp(tmp.copy(controls.target).add(settle.off), CALM.matches ? 1 : 1 - Math.exp(-real / 0.5));
    }
    return true;
  }
  const along = { enter() { settle.view = ""; if (!lead) follow(anyVehicle()); paint(); }, leave(to) { if (to !== "car" && to !== "chase") drop(); }, move: glide, touch() { settle.left = 0; } };
  host.view("city"); host.view("old");
  host.view({ id: "car", name: "ตามรถ", icon: Car, ...along });
  host.view({ id: "chase", name: "มุมโดรน", icon: Drone, ...along });
  const bar = host.bar(`<div class="choice eyes" role="group" aria-label="ตามรถด้วย">${[["sat", "ดาวเทียม"], ["plane", "เครื่องบิน"], ["jet", "เครื่องบินรบ"], ["drone", "โดรน"]].map(([k, n]) => `<button data-eye="${k}" aria-label="${n}"><i data-icon="${k}"></i><span>${n}</span></button>`).join("")}<button class="other" aria-label="เปลี่ยนคัน" title="เปลี่ยนคัน"><i data-icon="other"></i></button></div>`, { sat: Satellite, plane: Plane, jet: JET, drone: Drone, other: Shuffle });

  // ---------- the page, and the lines in the meter
  let shownOn = -1, carScale = 1, engineMs = 0, planMax = 16;
  const fleetNote = () => { shownOn = onRoad; $(".fleet-note").textContent = onRoad < count ? `กำลังปล่อยรถ ${commas(onRoad)} จาก ${commas(count)} คัน` : `อยู่บนถนน ${commas(count)} คัน`; };
  function setCars(n) { clock = null; count = clamp(Math.round(n), 1, MOST); if (lead && lead.id >= count) host.go("city"); shownOn = -1; host.keep("cars", count); paint(); }   // more or fewer, without a reload
  // By the clock: the one of Chiang Mai, or the hour somebody chose, or the time that the sky above the city shows (the solar system gives it)
  function setClock(to) { clock = to; host.keep("cars", ""); byTime(); paint(); }
  function byTime() {
    if (!clock) return; if (clock.live) Object.assign(clock, dayOf(host.ask("clock")?.() ?? Date.now())); const n = Math.max(byClock(), lead ? lead.id + 1 : 1); if (n !== count) { count = n; shownOn = -1; paint(); }
  }
  const barsEl = $(".hours svg"), hourEl = $(".hours input"); barsEl.innerHTML = Array.from({ length: 24 }, (_, h) => `<rect x="${h * 10 + 1}" width="8" rx="1.5"/>`).join("");
  if (!hours) { $(".hours").remove(); $("[data-level=clock]").remove(); }
  let drawnDay = ""; function paintHours() {
    if (!hours) return;
    const c = clock || { live: true, ...dayOf(Date.now()) }, s = hours.share(c.kind, c.hour), m = Math.floor(c.hour * 60 + 0.01), at = Math.floor(c.hour);
    if (drawnDay !== c.kind) { drawnDay = c.kind; hours.bars(c.kind).forEach((v, h) => { const e = barsEl.children[h], y = (v / hours.most) * 60; e.setAttribute("y", (61 - y).toFixed(1)); e.setAttribute("height", y.toFixed(1)); }); for (const b of page.querySelectorAll("[data-day]")) lit(b, b.dataset.day === c.kind); }
    [...barsEl.children].forEach((e, h) => e.classList.toggle("on", h === at)); if (document.activeElement !== hourEl || c.live) hourEl.value = c.hour; $(".hours").classList.toggle("off", !clock);
    $(".hours-now b").textContent = `${DAYS.find(([k]) => k === c.kind)[1]} ${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; $(".hours-now span").textContent = s > 1.02 ? `แน่นกว่าเย็นวันศุกร์ ${s.toFixed(1)} เท่า` : `รถ ${Math.round(s * 100)}% ของเย็นวันศุกร์`; hourEl.setAttribute("aria-valuetext", $(".hours-now b").textContent);
    $(".hours-live").hidden = !clock || Boolean(clock.live);
  }
  const chosen = () => ({ kind: clock?.kind || dayOf(Date.now()).kind, hour: clock?.hour ?? dayOf(Date.now()).hour });
  if (hours) hourEl.oninput = () => setClock({ ...chosen(), hour: +hourEl.value }); for (const b of page.querySelectorAll("[data-day]")) b.onclick = () => setClock({ ...chosen(), kind: b.dataset.day }); if (hours) $(".hours-live").onclick = () => setClock({ live: true });
  host.every(1000, () => { byTime(); paintHours(); });
  function paint() {
    for (const b of page.querySelectorAll(".speed button")) lit(b, +b.dataset.speed === state.speed);
    for (const b of page.querySelectorAll(".fleet button")) lit(b, b.dataset.level === "clock" ? Boolean(clock) : !clock && LEVELS[+b.dataset.level] === count);
    for (const b of bar.querySelectorAll("[data-eye]")) { lit(b, b.dataset.eye === state.eye); b.hidden = host.at() === "chase"; }   // in the drone view the camera is what follows: only another vehicle is left to choose
    bar.hidden = !lead; host.hint(lead ? "" : "แตะรถคันไหนก็ได้เพื่อตาม"); fleetNote(); if (clock) $("[data-level=clock] b").textContent = commas(byClock()); paintHours();
  }
  for (const b of page.querySelectorAll(".speed button")) b.onclick = () => { state.speed = +b.dataset.speed; paint(); };
  if (hours) $("[data-level=clock]").onclick = () => setClock({ live: true }); for (const b of page.querySelectorAll(".fleet button:not([data-level=clock])")) { b.querySelector("b").textContent = commas(LEVELS[+b.dataset.level]); b.onclick = () => setCars(LEVELS[+b.dataset.level]); }
  for (const b of bar.querySelectorAll("[data-eye]")) b.onclick = () => { state.eye = b.dataset.eye; host.keep("eye", state.eye); paint(); };
  bar.querySelector(".other").onclick = () => rideWith(anyVehicle());
  const meter = host.meter('<dl><div><dt>ในนั้นเป็น engine จราจร</dt><dd><b class="ms">–</b> ms</dd></div><div><dt>รถบนถนน</dt><dd><b class="cars">–</b> คัน</dd></div></dl><div class="pick"><span>engine จราจร</span><div class="seg" role="group" aria-label="engine จราจร"><button data-v="wasm">WASM</button><button data-v="js">JS</button></div></div>');
  for (const b of meter.querySelectorAll("button")) {
    lit(b, b.dataset.v === engine.kind);
    b.disabled = b.dataset.v === "wasm" && wasmAsked && engine.kind !== "wasm"; if (b.disabled) b.title = engineWhy;   // asked for, did not load
    b.onclick = () => host.reload("engine", b.dataset.v === "js" ? "js" : "");
  }
  host.every(500, () => { if (!meter.offsetParent) return; meter.querySelector(".ms").textContent = engineMs < 0.005 ? "< 0.01" : engineMs.toFixed(2); meter.querySelector(".cars").textContent = commas(onRoad); });

  // ---------- every frame
  let gap = 1000 / 60;   // the screen's own pace, for how much planning fits
  host.step((real, now) => {
    const far = camera.position.distanceTo(controls.target); gap += (real * 1000 - gap) * 0.05;
    // From far away the vehicles are drawn bigger, or they would be less than a point wide; the more there are, the smaller
    const crowd = clamp(Math.sqrt(count / 2000), 1, 2.4); carScale = clamp(far / (650 * crowd), 1, 9 / crowd);
    // One call moves every vehicle. A vehicle that has no route yet gets one here too, a few a frame, so a big fleet coming on
    // does not stall the picture: fewer when a frame was slow, more when there is time (about half a frame of planning)
    const e0 = performance.now(); onRoad = engine.step(count, (real * state.speed) / slower(), real, carScale, planMax);
    const ems = performance.now() - e0; engineMs += (ems - engineMs) * 0.05; engine.sync();
    const planMs = clamp(gap / 2, 3, 8);
    planMax = onRoad < count ? clamp(Math.round(clamp((planMax * planMs) / Math.max(ems, 0.25), planMax / 2, planMax * 2)), 8, 4096) : 16;
    if (onRoad !== shownOn && (onRoad === count || shownOn < 0 || Math.floor(now / 100) !== Math.floor((now - real * 1000) / 100))) fleetNote();
    if (lead) { readLead(); if (engine.TRIP[lead.id] !== routeTrip || !lead.on) drawRoute(); }
  });
  let drawnAt = performance.now();
  host.draw((now) => {
    const real = Math.min((now - drawnAt) / 1000, 0.05), T = now / 1000, seen = Boolean(lead && lead.on), far = camera.position.distanceTo(controls.target); drawnAt = now;
    ring.visible = tag.visible = seen; if (route) route.visible = seen;
    if (seen) {
      ring.position.set(lead.x, 1.3, lead.z); ring.scale.setScalar(carScale * (1 + 0.12 * Math.sin(T * 4))); ring.material.opacity = 0.75 + 0.2 * Math.sin(T * 4);
      tag.position.set(lead.x, 0, lead.z); nameLead(now);
    }
    eyes.update(seen && host.at() !== "chase" ? state.eye : null, lead, real, T, carScale, camera, far);
    putVehicles();
  });
  paint();
  Object.assign(host.expose, { W, engine, engineWhy, eyes, state, lists, LEVELS, hours, rideWith, setCars, setClock, pickAt });   // for checks from the console
  Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get lead() { return lead; }, get count() { return count; }, get clock() { return clock; }, get onRoad() { return onRoad; }, get engineMs() { return engineMs; }, get carScale() { return carScale; } }));
}
