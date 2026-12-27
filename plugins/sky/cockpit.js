// Inside the aircraft: the view from the pilot's seat of a real flight. The camera and the cockpit hang on the matrix the engine
// wrote for that aircraft, so they lean and climb with it.
// The cockpit is cockpit.glb, a flight deck of no real maker, made for this page in Blender. Until it is there, and when it does
// not load, a mock-up of plain shapes stands in. Any other model will do: metres, nose towards +z, left wing towards +x, the
// pilot's eyes at (0, 0, 0), four flat meshes named as in SCREENS, and objects named as in MOVING, turning about their own origin.
import * as THREE from "three";
import { ST_SIZE } from "./engine.js";
import { lengthOf } from "./types.js";
import { makePanel } from "./panel.js";
import { away, codes } from "./way.js";

const W = 512, H = 400, RAD = 180 / Math.PI;
export const SCREENS = ["screen_pfd", "screen_nav", "screen_engine", "screen_info"], MOVING = ["yoke_left", "yoke_right", "throttle_left", "throttle_right"];

function mockUp() {
  const g = new THREE.Group(), mat = (c) => new THREE.MeshLambertMaterial({ color: c }), grey = mat(0x59636a), dark = mat(0x23292d), pale = mat(0x8b959b), black = mat(0x14181a), red = mat(0xb3392f);
  const box = (w, h, d, m, x, y, z, rx = 0, ry = 0, rz = 0, to = g) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); to.add(o); return o; };
  const MID = -0.53;   // the middle of the aircraft: the captain sits left of it
  box(2.3, 0.05, 0.42, dark, MID, -0.33, 1.02, 0.1);                              // glare shield
  box(2.3, 0.62, 0.05, grey, MID, -0.66, 0.98, 0.18);                              // main panel, leaning away
  const screen = (name, x) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.29 * (H / W))); o.name = name; o.rotation.set(-0.18, Math.PI, 0, "YXZ"); o.position.set(x, -0.52, 0.915); box(0.32, 0.26, 0.02, black, x, -0.52, 0.94, 0.18); g.add(o); };
  screen("screen_pfd", 0.17); screen("screen_nav", -0.17); screen("screen_engine", -0.53); screen("screen_info", -0.89);
  for (const x of [0.62, 0.02, -1.08, -1.68]) box(0.055, 1.05, 0.07, grey, x, 0.12, Math.abs(x - MID) > 0.9 ? 0.86 : 1.16, 0.5, 0, 0);   // window posts, leaning back
  box(0.06, 1.0, 0.07, grey, MID, 0.12, 1.2, 0.5);
  box(2.4, 0.12, 0.5, grey, MID, 0.58, 0.8, 0.35); box(2.4, 0.06, 1.7, pale, MID, 0.66, -0.2);                    // over the windows, ceiling
  box(1.0, 0.07, 0.75, dark, MID, 0.6, 0.25, -0.2);                                                              // overhead panel
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) box(0.035, 0.03, 0.05, (r * 5 + c) % 7 ? pale : red, MID - 0.4 + c * 0.1, 0.55 + r * 0.035, -0.02 + r * 0.17, -0.2);
  for (const s of [1, -1]) { const x = MID + s * 1.16; box(0.05, 0.55, 2.2, pale, x, -0.65, 0); box(0.05, 0.12, 2.2, grey, x, 0.5, 0); box(0.05, 0.9, 0.09, grey, x, 0.1, 0.35, 0.2); box(0.05, 0.9, 0.12, grey, x, 0.1, -0.55); }
  box(0.42, 0.5, 0.95, grey, MID, -0.92, 0.45); box(0.38, 0.02, 0.9, dark, MID, -0.665, 0.45);                    // pedestal
  for (const [name, x] of [["throttle_left", MID + 0.05], ["throttle_right", MID - 0.05]]) { const p = new THREE.Group(); p.name = name; p.position.set(x, -0.72, 0.5); box(0.02, 0.2, 0.02, pale, 0, 0.1, 0, 0, 0, 0, p); box(0.075, 0.035, 0.04, black, 0, 0.21, 0, 0, 0, 0, p); g.add(p); }
  for (const [name, x] of [["yoke_left", 0], ["yoke_right", 2 * MID]]) {
    const p = new THREE.Group(); p.name = name; p.position.set(x, -0.6, 0.6); box(0.03, 0.03, 0.34, dark, 0, -0.02, 0.17, 0, 0, 0, p); box(0.26, 0.045, 0.045, black, 0, 0, 0, 0, 0, 0, p);
    for (const s of [1, -1]) box(0.035, 0.15, 0.04, black, s * 0.135, 0.05, 0, 0, 0, -s * 0.2, p); g.add(p);
  }
  box(2.4, 0.04, 2.4, dark, MID, -1.2, 0);                                                                       // floor
  return g;
}

export function makeCockpit({ engine, hud, file, alive }) {
  const scene = new THREE.Scene(), eye = new THREE.PerspectiveCamera(62, 1, 0.05, 30);   // drawn after the world, over it, with a camera of its own: things at 30 cm and at 300 km do not fit one picture
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8c969c, 1.9)); const sun = new THREE.DirectionalLight(0xfff3dc, 1.2); sun.position.set(-1, 3, 2.5); scene.add(sun);
  const draw2d = Object.fromEntries(SCREENS.map((n) => { const c = document.createElement("canvas"); c.width = W; c.height = H; return [n, { x: c.getContext("2d"), t: null }]; }));
  let hull = null, start = null, panel = null, shownAt = 0; const part = (n) => hull.getObjectByName(n);
  function use(model, flipY) {   // flipY: which way up the pictures on the screens go; in a .glb file the other way than in three's own shapes
    if (hull) { scene.remove(hull); hull.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); }
    hull = model; scene.add(hull); start = new Map(MOVING.map((n) => [n, part(n)?.rotation.clone()]));
    for (const n of SCREENS) {
      const t = new THREE.CanvasTexture(draw2d[n].x.canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.flipY = flipY;
      draw2d[n].t?.dispose(); draw2d[n].t = t; const m = part(n); if (m) { m.material?.dispose(); m.material = new THREE.MeshBasicMaterial({ map: t }); }
    }
  }
  let whole = false;   // the real cockpit is there, or will not come
  use(mockUp(), true);
  Promise.all([import("three/addons/loaders/GLTFLoader.js"), file()]).then(([{ GLTFLoader }, b]) => new GLTFLoader().parseAsync(b, "")).then((g) => { if (!alive()) return; use(g.scene, false); panel = makePanel(g.scene); whole = true; }, (e) => { whole = true; console.warn("cockpit.glb: " + (e.message || e)); });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), LOOK = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, "YXZ"), BACK = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
  let yaw = 0, pitch = 0, at = -1e9;
  const text = (x, s, px, py, size, color = "#e8f1f3", align = "left") => { x.font = `600 ${size}px "IBM Plex Sans Thai", sans-serif`; x.fillStyle = color; x.textAlign = align; x.fillText(s, px, py); };
  const clear = (n) => { const x = draw2d[n].x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#071014"; x.fillRect(0, 0, W, H); return x; };
  const done = (n) => { draw2d[n].t.needsUpdate = true; };

  // flight: { a, planes, kmHome, old, engineMs, onRoad }; lean and climb in radians
  function screens(flight, lean, climb, head) {
    const { a, planes } = flight, POS = engine.POS, i = a.slot * 3, deg = (Math.round(head * RAD) + 360) % 360 || 360;
    let x = clear("screen_pfd");   // horizon, speed, height, direction
    x.save(); x.beginPath(); x.rect(116, 24, 280, 300); x.clip(); x.translate(256, 174); x.rotate(-lean); x.translate(0, climb * RAD * 7);
    x.fillStyle = "#2b7de9"; x.fillRect(-400, -800, 800, 800); x.fillStyle = "#7a5a34"; x.fillRect(-400, 0, 800, 800); x.fillStyle = "#fff"; x.fillRect(-400, -1.5, 800, 3);
    for (const d of [-20, -10, 10, 20]) { x.fillRect(-45, -d * 7 - 1, 90, 2); text(x, String(Math.abs(d)), 52, -d * 7 + 6, 18, "#fff"); }
    x.restore(); x.fillStyle = "#ffd23f"; x.fillRect(176, 171, 52, 6); x.fillRect(284, 171, 52, 6); x.fillRect(252, 170, 8, 8);
    text(x, a.kt == null ? "–" : String(Math.round(a.kt)), 100, 184, 36, "#fff", "right"); text(x, "นอต", 100, 212, 18, "#8fc3d2", "right");
    text(x, a.ground ? "พื้น" : Math.round(a.ft).toLocaleString("en-US"), 506, 184, 32, "#fff", "right"); text(x, a.ground ? "" : "ฟุต", 506, 212, 18, "#8fc3d2", "right");
    if (a.fpm != null) text(x, `${a.fpm > 0 ? "+" : ""}${Math.round(a.ground ? 0 : a.fpm)}`, 506, 316, 22, "#7be0a3", "right"); text(x, String(deg).padStart(3, "0") + "°", 256, 372, 34, "#fff", "center"); done("screen_pfd");
    x = clear("screen_nav");   // the other aircraft, straight ahead is up
    const s = 150 / 80000, c = Math.cos(head), sn = Math.sin(head), rel = (px, pz) => { const e = px - POS[i], n = -(pz - POS[i + 2]); return [256 + (e * c - n * sn) * s, 250 - (e * sn + n * c) * s]; };
    x.strokeStyle = "#2f6272"; x.lineWidth = 2; for (const r of [75, 150, 225]) { x.beginPath(); x.arc(256, 250, r, 0, 7); x.stroke(); }
    text(x, "40 กม.", 262, 172, 16, "#8fc3d2"); text(x, "80 กม.", 262, 97, 16, "#8fc3d2");
    const [hx, hy] = rel(-2427, 2350); x.fillStyle = "#ffd23f"; x.fillRect(hx - 5, hy - 5, 10, 10); text(x, "CNX", hx + 10, hy + 6, 18, "#ffd23f");
    for (const o of planes.values()) { const [px, py] = o === a ? [256, 250] : rel(POS[o.slot * 3], POS[o.slot * 3 + 2]); x.fillStyle = o === a ? "#fff" : "#7cc4ff"; x.beginPath(); x.arc(px, py, 6, 0, 7); x.fill(); if (o !== a) text(x, o.call || o.id, px + 10, py + 6, 17, "#7cc4ff"); }
    text(x, String(deg).padStart(3, "0") + "°", 256, 26, 22, "#fff", "center"); done("screen_nav");
    x = clear("screen_engine"); text(x, "engine ของเรา", 24, 48, 26, "#8fc3d2");   // our engine, not the aircraft's: nobody sends that
    [["ชนิด", engine.kind.toUpperCase()], ["เวลาต่อเฟรม", (flight.engineMs * 1000).toFixed(0) + " µs"], ["เครื่องบินจริง", planes.size + " ลำ"], ["รายงานล่าสุด", flight.old.toFixed(0) + " วิ"]].forEach(([k, v], n) => { text(x, k, 24, 118 + n * 72, 26); text(x, v, 488, 118 + n * 72, 34, "#7be0a3", "right"); }); done("screen_engine");
    x = clear("screen_info"); text(x, a.call || a.id.toUpperCase(), 24, 66, 52, "#fff"); text(x, a.type || "ไม่ทราบรุ่น", 488, 62, 34, "#8fc3d2", "right");
    [a.way ? ["เส้นทาง", codes(a)] : ["ห่างเชียงใหม่", Math.round(flight.kmHome).toLocaleString("en-US") + " กม."], a.way ? ["ถึงปลายทาง", Math.round(away(a.lat, a.lon, a.way.to.lat, a.way.to.lon)).toLocaleString("en-US") + " กม."] : ["ความเร็ว", a.kt == null ? "ไม่ได้ส่งมา" : Math.round(a.kt * 1.852) + " กม./ชม."], ["ความสูง", a.ground ? "บนพื้น" : Math.round(a.ft * 0.3048).toLocaleString("en-US") + " ม."], ["ข้อมูลจริงเมื่อ", Math.round(flight.old) + " วินาทีก่อน"]].forEach(([k, v], n) => { text(x, k, 24, 142 + n * 68, 26); text(x, v, 488, 142 + n * 68, 32, "#fff", "right"); }); done("screen_info");
  }
  const f = new THREE.Vector3(); let lean = 0;
  // Puts the world's camera on the pilot's eyes: every frame, after the engine has moved the aircraft
  function place(camera, flight) {
    M.fromArray(engine.MAT, flight.a.slot * 16).decompose(P, Q, S); f.set(0, 0, 1).applyQuaternion(Q); lean = Math.atan(engine.ST[flight.a.slot * ST_SIZE + 11]);
    LOOK.setFromEuler(E.set(pitch, yaw, 0)); eye.quaternion.copy(BACK).multiply(LOOK);
    const long = lengthOf(flight.a.type, flight.a.kind); camera.position.fromArray(engine.POS, flight.a.slot * 3).addScaledVector(f, 0.36 * long); camera.position.y += 0.125 * long;   // where the pilots sit: an A320 has its eyes 4.7 m over the ground
    camera.quaternion.copy(Q).multiply(eye.quaternion);
  }
  // Then the screens, the levers and the head-up display, for the camera as it is now
  function show(camera, flight, now) {
    eye.aspect = camera.aspect; eye.fov = camera.fov; eye.updateProjectionMatrix();
    for (const n of ["yoke_left", "yoke_right"]) if (part(n)) part(n).rotation.z = start.get(n).z + lean * 1.2;
    const push = flight.a.ground ? -0.35 : flight.a.fpm > 300 ? 0.5 : flight.a.fpm < -300 ? -0.15 : 0.2; for (const n of ["throttle_left", "throttle_right"]) if (part(n)) part(n).rotation.x = start.get(n).x + push;
    const climb = Math.asin(f.y), head = Math.atan2(f.x, -f.z); hud.draw(camera, flight, head, climb, Math.tan(lean));
    const second = Math.floor(Date.now() / 1000); if (panel && second !== shownAt) { shownAt = second; panel.show(flight.a, head * RAD); }   // once a second, when the second changes
    if (now - at > 200) { at = now; screens(flight, lean, climb, head); }
  }
  return { scene, eye, place, show, look(dx, dy) { yaw = Math.max(-2.4, Math.min(2.4, yaw + dx)); pitch = Math.max(-1, Math.min(0.9, pitch + dy)); }, ahead() { yaw = 0; pitch = -0.1; at = -1e9; }, get whole() { return whole; }, get yaw() { return yaw; }, get hull() { return hull; } };
}
