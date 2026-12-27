// Four temples of Chiang Mai, scanned as they stand there: the models in the place of the plain houses (models.js), a name over each, a page that says what
// they are and who made the scans, and a view of each in which one walks round it.
//
// All that is known of them is in temples.json, in metres of the map. For each: id (the models are <id>.glb and <id>-far.glb), name, short (on the map and the buttons), about;
// at [x, z], on "city" (level, at 0) or "terrain" (the mountains of another plugin); high, from the ground to its tip; see [from where, how high, how far]: the camera of its view,
// a bearing from the north over the east, degrees over the horizon, metres; hide: the outlines of the plain houses that stand there; near, far: the size of the files; credit;
// make: what the tool needs that makes the models. Two more for putting things right by hand, both optional: raise, metres higher on the mountain, so that
// its coarse land does not cover the terrace, and light, 1.2 for a scan that is too dark beside the houses.
import { Raycaster, Vector2, Vector3 } from "three";
import { Map as Whole, Mountain } from "lucide";
import { makeModels } from "./models.js";
import { shadowOf } from "./shadow.js";

const RAD = Math.PI / 180, LEAST = 7;   // LEAST: metres, how near one may come to a temple. The map itself lets nobody nearer than 40 m to what one looks at
const CHEDI = [["path", { d: "M12 2v4" }], ["path", { d: "M9 13c0-3 2.2-4 3-7 .8 3 3 4 3 7" }], ["path", { d: "M7 13h10v4H7z" }], ["path", { d: "M4 17h16v5H4z" }]], VIHARN = [["path", { d: "m12 3 5 5H7z" }], ["path", { d: "m7 8-4 6h18l-4-6" }], ["path", { d: "M6 14v7h12v-7" }], ["path", { d: "M10 21v-4h4v4" }]];
const ICONS = { "phra-singh": VIHARN, "doi-suthep": Mountain }, clean = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), link = (to, text) => `<a href="${clean(to)}" target="_blank" rel="noopener">${clean(text)}</a>`;

export default async function temples(host) {
  const { page, map, lit, canvas, stage, camera, controls, wide } = host, list = await host.file("temples.json"), PHONE = Math.min(innerWidth, innerHeight) < 700;
  const words = (name) => { const t = list.find((t) => name === t.id + ".glb"); return t ? "กำลังเติมรายละเอียด" + t.short : "กำลังตั้งวัดบนแผนที่"; };   // on the light that runs while they come
  const open = async (name) => { const [{ GLTFLoader }, bytes] = await Promise.all([import("three/addons/loaders/GLTFLoader.js"), host.file(name, "arrayBuffer", words(name))]); return (await new GLTFLoader().parseAsync(bytes, "")).scene; };
  const models = makeModels({ host, list, open, change: () => paint(), most: PHONE ? 1 : 4 }), { all } = models;

  page.innerHTML = `
    <header><h1>วัด</h1><p class="lead">วัดสี่แห่ง สแกนจากของจริงเป็นสามมิติ วางตรงที่ตั้งจริงบนแผนที่ เดินดูรอบ ๆ ได้</p></header>
    <ul class="temples">${list.map((t) => `<li><button data-temple="${t.id}"><b>${clean(t.name)}</b><span>${clean(t.about)}</span><em hidden></em></button><p class="now" hidden></p>
      <p>แบบสามมิติ “${link(t.credit.url, t.credit.title)}” โดย ${clean(t.credit.author)} · ${link(t.credit.licenceUrl, t.credit.licence)} · ดัดแปลง: ${clean(t.credit.changes)}</p></li>`).join("")}</ul>
    <section><h2>จริงแค่ไหน</h2><p class="note">รูปทรงและสีมาจากภาพถ่ายของวัดจริง แบบเผยแพร่ระหว่างปี 2560 ถึง 2564 วัดวันนี้อาจต่างไปบ้าง ลดรายละเอียดลงให้เปิดได้เร็ว จึงหยาบกว่าต้นฉบับ แสงและเงาบนผิววัดเป็นของวันที่ถ่าย อาคารรอบ ๆ ยังเป็นกล่องสีทองตามผังจริง ส่วนหน้า “แดดและเงา” ยังคิดเงาจากผังอาคารเดิม ไม่ใช่จากแบบสแกน</p></section>`;
  const rows = new Map(all.map((t) => [t, page.querySelector(`[data-temple="${t.id}"]`)]));

  // ---------- views: all of them from the east, and each by itself
  let lead = null, close = false, lost = null, goal = null, free = null, taught = false;   // lead: the temple one looks at; close: one has gone up to a part of it; lost: one that cannot be shown now; goal: where the camera is flying to; free: where it was last, outside of the walls; taught: a hand has found out how it goes
  const credit = host.credit("");   // only while one looks at a temple: the line is long enough
  const fly = (to) => { goal = to; free = null; host.fly(to); }, toward = (a, h) => new Vector3(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h));   // a: from the north over the east, h: up
  const stand = ({ at, y, high, see: [from, up, far] }) => { const target = new Vector3(at[0], y + high * 0.4, at[1]); return { target, pos: toward(from * RAD, up * RAD).multiplyScalar(far * wide()).add(target) }; };
  function everywhere() {   // the old city in front, the mountain with its temple behind: from one side of the picture to the other as they lie, and the name on the mountain just under the buttons
    const pos = new Vector3(1500, 420, 380).multiplyScalar(wide()), seen = all.map(({ at, y, high }) => [Math.atan2(at[0] - pos.x, pos.z - at[1]), Math.atan2((y ?? 750) + high - pos.y, Math.hypot(at[0] - pos.x, at[1] - pos.z))]), sides = seen.map((s) => s[0]);
    const way = toward((Math.min(...sides) + Math.max(...sides)) / 2, Math.min(-0.1, Math.max(...seen.map((s) => s[1])) - Math.atan((1 - 200 / stage.clientHeight) * Math.tan(20 * RAD)))); return { pos, target: way.multiplyScalar(-pos.y / way.y).add(pos) };
  }
  // Up to the walls: the plugin asks nobody for that, it only gives back what it has found. Not at once when one leaves from close by, that would be a jump: first the camera has to be away
  const usual = controls.minDistance, away = () => camera.position.distanceTo(controls.target);
  host.every(250, () => { if (!lead && controls.minDistance !== usual && away() > usual) controls.minDistance = usual; });
  function sharp() {   // the map draws nothing that is nearer than 5 m. Before a wall that is too far
    const d = away(), n = Math.min(2.9, Math.max(0.9, d / 16)); if (d < 300 && Math.abs(n / camera.near - 1) > 0.1) { camera.near = n; camera.updateProjectionMatrix(); }
  }
  function look(t) { if (t.y === null) { host.go("temple-all"); lost = t; return paint(); } lead = t; close = false; t.tries = t.next = 0; controls.minDistance = LEAST; fly(stand(t)); paint(); shade(); rows.get(t).parentNode.scrollIntoView({ block: "nearest" });
    host.later(0, () => t.button?.scrollIntoView({ block: "nearest", inline: "nearest" })); }   // on a phone the row of buttons is longer than the screen
  function approach(p) {   // up to the place that was tapped, from the side one is on, two thirds of the way
    const off = camera.position.clone().sub(p), d = Math.max(LEAST + 2, off.length() * 0.35); off.normalize(); if (off.y < 0.12) off.setY(0.12).normalize(); close = true; fly({ target: p, pos: off.multiplyScalar(d).add(p) }); paint();
  }
  // How long the shadow of the temple one looks at is now, or at the moment that the map shows
  function shade() {
    for (const [t, b] of rows) { const p = b.nextElementSibling, s = t === lead && t.on === "city" && shadowOf(t.high, host.now(), ...map.latLon(...t.at)); p.hidden = !s; if (s) { const text = s.up ? `เงาตอนนี้ยาว${s.metres > 1000 ? "กว่า 1 กม." : ` ${s.metres} ม.`} ทอดไปทางทิศ${s.towards} (คิดบนพื้นราบ)` : s.rim ? `${s.early ? "ตะวันเพิ่งขึ้น" : "ตะวันใกล้ตก"} เงายาวจนวัดไม่ได้` : s.early ? "ดวงอาทิตย์ยังไม่ขึ้น จึงยังไม่มีเงา" : "ตะวันตกแล้ว จึงไม่มีเงา"; if (p.textContent !== text) p.textContent = text; } }
  }
  host.every(2000, shade);
  const leave = () => { lead = goal = null; close = false; paint(); shade(); };
  host.view({ id: "temple-all", name: "ทุกวัด", icon: Whole, leave, enter() { lost = null; fly(everywhere()); paint(); } });
  for (const t of all) t.button = host.view({ id: "temple-" + t.id, name: t.short, icon: ICONS[t.id] || CHEDI, leave, move: () => false, touch() { goal = null; if (!taught) { taught = true; paint(); } }, enter: () => look(t) })?.button;   // with a move() the hand turns round what one looks at
  for (const [t, b] of rows) b.onclick = () => host.go("temple-" + t.id);
  host.listen(window, "keydown", (e) => { if (e.key !== "Escape" || e.defaultPrevented || !lead) return; if (close) look(lead); else host.go("temple-all"); });   // one step back
  function walls() {   // the camera does not go through them: where a temple stands higher than it, it stays where it was
    const p = camera.position; if (goal && p.distanceTo(goal.pos) > 1 + 0.01 * goal.pos.distanceTo(goal.target)) return; goal = null;
    if (p.y > models.topAt(p.x, p.z, 3.5)) free = (free || new Vector3()).copy(p); else if (free) { p.copy(free); camera.lookAt(controls.target); camera.updateMatrixWorld(); }
  }

  // ---------- the names on the map. They help to find a temple; nobody needs one before whose steps one stands, and views in which the hand does not move the map have names of their own
  for (const t of all) { t.sign = host.label("temple-name", t.at[0], 0, t.at[1], true); t.sign.center.set(0.5, 1); t.sign.element.textContent = t.short; t.sign.visible = false; }
  const P = new Vector3();
  function names() {
    const mine = host.mine(), w = canvas.clientWidth / 2, h = canvas.clientHeight / 2, kept = [];
    for (const [d, t] of all.map((t) => [camera.position.distanceTo(t.group.position), t]).sort((a, b) => a[0] - b[0])) {
      const s = t.sign; t.spot = null; s.visible = controls.enabled && t !== lead && t.y !== null && d > 60 && d < (mine ? 15000 : t.on === "terrain" ? 9000 : 3500); if (!s.visible) continue;
      s.position.y = t.y + (t.grid?.top ?? t.high) + 4; P.copy(s.position).project(camera); if (P.z > 1) continue; if (!(t.half > 4)) t.half = s.element.offsetWidth / 2 + 4;   // its width is known once it has been drawn
      const x = (P.x + 1) * w, y = (1 - P.y) * h; if (kept.some((k) => Math.abs(k.spot[0] - x) < k.half + t.half && Math.abs(k.spot[1] - y) < 26)) { s.visible = false; continue; } t.spot = [x, y]; kept.push(t);   // the nearer one keeps its place
    }
  }
  const ray = new Raycaster(), at = new Vector2();
  function under(x, y, fine) {   // the temple under the pointer, or its name
    const r = canvas.getBoundingClientRect(), px = x - r.left, py = y - r.top, t = all.find((t) => t.spot && Math.abs(px - t.spot[0]) < t.half && py < t.spot[1] + 4 && py > t.spot[1] - 28); if (t) return { t };
    ray.setFromCamera(at.set((px / r.width) * 2 - 1, 1 - (py / r.height) * 2), camera); const h = models.hit(ray, fine); return h && h.d < 20000 ? h : null;   // from the height of the radar nobody means a temple
  }
  host.pick((x, y, click) => {
    const h = controls.enabled && under(x, y, click); if (!h) return false;
    if (click) { if (h.t === lead && h.point) approach(h.point); else host.go("temple-" + h.t.id); } return true;
  });

  // ---------- what is said
  function paint() {
    for (const [t, b] of rows) {
      const note = t.y === null ? "อยู่บนภูเขา เปิดปลั๊กอิน “ดาวเทียม” แล้วจะเห็น" : !t.wrong ? "" : t.far || t.near ? (t.near ? "" : "โหลดแบบละเอียดไม่ได้ ที่เห็นเป็นแบบย่อ") : "โหลดแบบสามมิติไม่ได้ ที่เห็นเป็นอาคารธรรมดา", em = b.lastChild;
      lit(b, t === lead); em.textContent = note; em.hidden = !note;
    }
    credit.hidden = !lead || !(lead.far || lead.near); if (lead) credit.innerHTML = ` · วัด ${link(lead.credit.url, lead.credit.author)} ${link(lead.credit.licenceUrl, lead.credit.licence)}`;
    host.hint(host.at() === "temple-all" ? (lost ? `${lost.short}อยู่บนภูเขา เปิดปลั๊กอิน “ดาวเทียม” แล้วจะเห็น` : "แตะวัดเพื่อเข้าไปดู") : lead && !taught ? "ลากเพื่อเดินรอบ แตะตรงที่อยากดูใกล้ ๆ" : "");
  }
  async function begin() {   // the far models, once the houses are there: the two do not share a slow line, and nothing is taken away before
    for (let i = 0; i < 40 && !map.houses; i++) await new Promise((go) => host.later(250, go)); if (!host.alive()) return;
    await models.start();
  }
  host.every(250, () => models.step(performance.now(), camera.position, lead));
  host.draw(() => { if (lead && controls.enabled) { walls(); sharp(); } names(); });
  host.fact("จริง", `วัดสี่แห่งที่สแกนจากของจริง รูปทรงและสีมาจากภาพถ่าย แบบสามมิติโดย ${[...new Set(list.map((t) => clean(t.credit.author)))].join(" และ ")}`);
  paint(); begin().catch((e) => console.warn("temples", e));
  Object.assign(host.expose, { all, models, approach, everywhere, stand }); Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get lead() { return lead; }, get close() { return close; } }));
  return () => { controls.minDistance = usual; models.end(); };
}
