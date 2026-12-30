// ผังราศี: the twelve signs over the real city, and the round Thai board of the same moment. ลาหิรี, place Chiang Mai, now or on a day somebody picks.
// It also puts the ring round a temple that somebody looks at (temple.js). Of birth days it knows nothing, that is the plugin `transit`.
// It calculates and says nothing about anybody. The day that is picked stays here: it is not stored, not sent and not put into the address.
import { Vector3 } from "three";
import { Orbit } from "lucide";
import { BODIES, openHora } from "./engine.js";
import { drawChart } from "./board.js";
import { makeRing } from "./ring.js";
import { roundTemple, shapeOf, taken } from "./temple.js";
const HERE = [18.7883, 98.9859], SIGNS = ["เมษ", "พฤษภ", "เมถุน", "กรกฎ", "สิงห์", "กันย์", "ตุลย์", "พิจิก", "ธนู", "มังกร", "กุมภ์", "มีน"], VIEW = "rasi-ring", ZONE = 7 * 36e5, FROM = Date.UTC(1920, 3, 1) - ZONE, TO = Date.UTC(2099, 11, 31) - ZONE;   // until 1920 clocks here showed another time
const LIGHT = [[-14, 0x14202f, 0.5], [-4, 0x5a5f7c, 0.7], [2, 0xd9b592, 1.1], [12, 0xbcd6e4, 1.7]], angle = (x) => { const m = Math.floor(x * 60 + 1e-9); return `${Math.floor(m / 60)}° ${String(m % 60).padStart(2, "0")}′`; };
export default function rasi(host) {
  const { page, lit, map } = host, $ = (s) => page.querySelector(s), R = 1650 * map.K * 1.15;
  page.innerHTML = `
    <header><h1>ผังราศี</h1><p class="lead">สิบสองราศีแบบลาหิรี เป็นวงบนฟ้าเหนือเชียงใหม่ตามที่เอียงอยู่จริง</p></header>
    <section class="rasi-time"><div><label>วันที่ <input type="date" min="1920-04-01" max="2099-12-30"></label><label>เวลา <input type="time"></label></div><input class="rasi-hour" type="range" min="0" max="1439" step="1" aria-label="เวลาในวันนั้น"><button data-now>ตอนนี้</button><p class="note">วันเวลาที่เลือกอยู่ในเบราว์เซอร์นี้ ไม่ถูกส่งหรือบันทึก</p></section>
    <section><h2 class="rasi-lead">กำลังเปิดตัวคำนวณ…</h2><svg class="rasi-board" viewBox="-126 -126 252 252" role="img" hidden></svg><table class="rasi-list" hidden><thead><tr><th scope="col">ดาว</th><th scope="col">ราศี</th><th scope="col">องศา</th></tr></thead><tbody></tbody></table></section>
    <section><h2>จริงแค่ไหน</h2><p class="note">ราศี องศา และความเอียงของวงคำนวณจริง ตำแหน่งต่างจาก Swiss Ephemeris ไม่เกิน 0.001° (258 เวลา ปี 2443–2569) <b>ขนาดของวงและดาวไม่ใช่ของจริง</b> เกตุอยู่ตรงข้ามราหูแบบสากล ไม่ใช่เกตุของสุริยยาตร์ หน้านี้มีแต่การคำนวณ ไม่มีคำทำนาย</p></section>
    <section><h2>กฎที่ใช้</h2><p class="note"><b>อายนางศะ:</b> ลาหิรี 23°15′00.658″ ณ 21 มีนาคม 1956 ตามนิยามทางการของอินเดีย (Indian Astronomical Ephemeris)<br><b>ลัคนา:</b> จุดของสุริยวิถีที่กำลังขึ้นทางขอบฟ้าตะวันออก<br><b>ราหู:</b> จุดโหนดเฉลี่ยของดวงจันทร์ (J. Meeus, Astronomical Algorithms)<br><b>ดาวอื่น:</b> VSOP87 และ ELP 2000-82B (IMCCE) จากตัวคำนวณของหน้าระบบสุริยะ</p></section>`;
  let temple = null, t = Date.now(), live = true, hora = null, ring = null, wait = null, drawn = 0, fresh = null; const [day, clock] = page.querySelectorAll("label input"), hour = $(".rasi-hour"), on = () => host.at() === VIEW, midnight = (ms) => Math.floor((ms + ZONE) / 864e5) * 864e5 - ZONE;
  const bring = () => (wait ??= (async () => {
    const give = host.ask("sky-program"), program = await give?.(); if (!host.alive()) return;
    if (!program) { $(".rasi-lead").textContent = give ? "เปิดตัวคำนวณดาวของหน้าระบบสุริยะไม่ได้ กำลังลองใหม่" : "เปิดปลั๊กอิน “ระบบสุริยะ” ก่อน ผังนี้ใช้ตัวคำนวณดาวจากที่นั่น"; host.later(give ? 5000 : 1000, () => { wait = null; }); return; }   // undefined: it is switched off, or its file did not open. Asked again after a while, not every frame
    const [about, bytes] = await Promise.all([host.file("hora.json"), host.file("hora.wasm", "arrayBuffer")]); hora = await openHora(about, bytes, program); fresh = () => openHora(about, bytes, program); if (host.alive()) { ring = makeRing(host, R, SIGNS); show(); }
  })().catch((e) => { console.error("rasi", e); $(".rasi-lead").textContent = "เปิดตัวคำนวณไม่ได้: " + (e.message || e); }));
  function show() {
    drawn = performance.now(); const local = new Date(t + ZONE).toISOString(); if (document.activeElement !== day) day.value = local.slice(0, 10); if (document.activeElement !== clock) clock.value = local.slice(11, 16); hour.value = Math.floor((t - midnight(t)) / 6e4); hour.setAttribute("aria-valuetext", local.slice(11, 16)); lit($("[data-now]"), live); if (on()) host.time(live ? null : t);
    ring?.show(on()); if (!hora || !hora.at(t, HERE)) return; const all = BODIES.map((_, n) => hora.body(n)), first = all[0];
    $(".rasi-lead").textContent = `ลัคนาราศี${SIGNS[first.sign]} ${angle(first.degree)}`; const board = $(".rasi-board"); board.removeAttribute("hidden"); $(".rasi-list").hidden = false; board.setAttribute("aria-label", `ผังราศีจักร ลัคนาอยู่ราศี${SIGNS[first.sign]}`); drawChart(board, SIGNS, all.map((b) => ({ sign: b.sign, mark: b.mark, asc: !b.n })), "ลาหิรี");
    $(".rasi-list tbody").replaceChildren(...all.map((b) => { const tr = document.createElement("tr"); [`${b.mark} ${b.name}`, SIGNS[b.sign], angle(b.degree) + (b.back ? " พักร" : "")].forEach((x, i) => { const c = document.createElement(i ? "td" : "th"); if (!i) c.scope = "row"; c.textContent = x; tr.append(c); }); return tr; }));
    if (!on()) return; ring.set(hora, all); const [az, alt] = hora.seen(1), i = Math.max(1, LIGHT.findIndex(([h]) => alt < h) < 0 ? LIGHT.length - 1 : LIGHT.findIndex(([h]) => alt < h)), [h0, c0, s0] = LIGHT[i - 1], [h1, c1, s1] = LIGHT[i], k = Math.max(0, Math.min(1, (alt - h0) / (h1 - h0))), mix = [16, 8, 0].reduce((v, b) => v | (Math.round(((c0 >> b) & 255) * (1 - k) + ((c1 >> b) & 255) * k) << b), 0), up = Math.max(alt, 6) * Math.PI / 180, a = az * Math.PI / 180;
    host.range({ far: R * 14, max: R * 7, fog: [R * 3, R * 12], haze: mix, sun: [Math.cos(up) * Math.sin(a), Math.sin(up), -Math.cos(up) * Math.cos(a), s0 + (s1 - s0) * k] }); host.hint(`วงนี้คือสิบสองราศี ขึ้นจากขอบฟ้าทางตะวันออกที่ลัคนา ราศี${SIGNS[first.sign]}`);
  }
  // for the plugin `transit`, which draws the same ring and board for a birth day. rasi is not private, so nothing of what goes through here may stay: the
  // functions keep no variable outside of what they give back, the calculator is a new one each time, and both belong to the one who asked
  host.give("rasi-kit", Object.freeze({ SIGNS, BODIES, HERE, angle, drawChart, shapeOf, taken, makeRing: (h, ...x) => makeRing(h, ...x), hora: () => bring().then(() => fresh?.()), circle: () => temple?.circle }));
  temple = roundTemple(host, { SIGNS, bring: () => bring().then(() => fresh?.()), open: () => host.open("transit") });
  const pick = (ms) => { if (!Number.isFinite(ms) || ms < FROM || ms >= TO) return; live = false; t = ms; show(); }, minutes = () => t - midnight(t);
  day.onchange = () => pick(Date.parse(day.value + "T00:00:00Z") - ZONE + minutes()); clock.onchange = () => { const [h, m] = clock.value.split(":"); pick(midnight(t) + h * 36e5 + m * 6e4); }; hour.oninput = () => pick(midnight(t) + hour.value * 6e4); $("[data-now]").onclick = () => { live = true; t = Date.now(); show(); };
  host.view({ id: VIEW, name: "วงราศี", icon: Orbit, enter() { bring(); const far = Math.max(1, host.wide()); host.fly({ pos: new Vector3(R * 0.75 * far, R * 0.95 * far, R * 2.75 * far), target: new Vector3(0, R * 0.36, 0) }); show(); }, leave() { ring?.show(false); host.hint(""); } });
  host.step(() => { if (page.hidden && !on()) return; bring(); if (performance.now() - drawn > 1000) { if (live) t = Date.now(); if (live || !hora) show(); } });
  host.draw(() => { if (on() && ring) ring.arrange(host.camera, host.stage.clientWidth, host.stage.clientHeight); });
  host.fact("จริง", "วงราศีเหนือเมืองเอียงตามฟ้าจริงของเวลานั้น คำนวณแบบลาหิรี ขนาดของวงไม่ใช่ของจริง"); show();
  Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get hora() { return hora; }, get ring() { return ring; }, get t() { return t; }, set t(v) { pick(v); } }));
}
