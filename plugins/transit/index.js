// ดาวจร: the planets of a moment round those of a birth day, and when each enters its next sign. It is private ("private" in plugin.json): it hears and sends
// nothing, and while it is open the page tells nobody anything. The birth day lives in the variables below and nowhere else: not stored, not sent, not in the
// address. It draws round the place that is on the screen and leaves the camera where it is, so it opens over the temple one looks at. The ring, the board and
// the calculator come from the plugin `rasi`. Places only, no meanings.
import { Orbit } from "lucide";
import { nextSign, together } from "./next.js";
import { PLACES } from "./places.js";
const VIEW = "transit-ring", ZONE = 7 * 36e5, FROM = Date.UTC(1920, 3, 1) - ZONE, TO = Date.UTC(2099, 11, 31) - ZONE, thai = (ms, how) => new Date(ms).toLocaleString("th-TH", { timeZone: "Asia/Bangkok", day: "numeric", month: "short", year: "numeric", ...how }), HM = { hour: "2-digit", minute: "2-digit" }, NOTE = "ข้อมูลอยู่ในหน้านี้เท่านั้น ปิดหน้าแล้วหายไป";
export default function transit(host) {
  const { page, lit, map, controls, camera, stage } = host, $ = (s) => page.querySelector(s), WIDE = 1650 * map.K * 1.15;
  page.innerHTML = `
    <header><h1>ดาวจร</h1><p class="lead">ดาวตอนนี้เทียบกับดาววันเกิด แบบลาหิรี เฉพาะการคำนวณ</p></header>
    <section class="rasi-time"><h2>วันเกิด</h2><div><label>วันที่ <input data-b="day" type="date" min="1920-04-01" max="2099-12-30" autocomplete="off"></label><label>เวลา <input data-b="clock" type="time" autocomplete="off"></label><label>จังหวัด <select data-b="place" autocomplete="off">${PLACES.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select></label><button data-clear>ล้างวันเกิด</button></div><p class="note rasi-said"></p></section>
    <section><h2 class="rasi-lead"></h2><svg class="rasi-board" viewBox="-148 -148 296 296" role="img" aria-label="วงในคือดาวกำเนิด วงนอกคือดาวจร ตำแหน่งทั้งหมดอยู่ในตาราง" hidden></svg><p class="rasi-key note" hidden>วงใน: ดาวกำเนิด <b>วงนอก: ดาวจร</b></p><table class="rasi-list wide" hidden><thead><tr><th scope="col">ดาวจร</th><th scope="col">อยู่ราศี</th><th scope="col">ร่วมกับดาวกำเนิด</th><th scope="col">ราศีถัดไป</th></tr></thead><tbody></tbody></table></section>
    <section class="rasi-time"><h2>ดูเวลาอื่น</h2><div><label>วันที่ <input data-t="day" type="date" min="1920-04-01" max="2099-12-30"></label><label>เวลา <input data-t="clock" type="time"></label></div><input class="rasi-hour" type="range" min="0" max="1439" step="1" aria-label="เวลาในวันนั้น"><button data-now>ตอนนี้</button></section>
    <section><h2>จริงแค่ไหน</h2><p class="note">ราศี องศา วันย้ายราศี และทิศของวงคำนวณจริง <b>ขนาดของวงและดาวไม่ใช่ของจริง</b> เกตุอยู่ตรงข้ามราหูแบบสากล ไม่ใช่เกตุของสุริยยาตร์ กฎที่ใช้อยู่ในหน้า “ผังราศี” หน้านี้ไม่มีคำทำนาย</p></section>`;
  let t = Date.now(), live = true, kit = null, hora = null, ring = null, circle = null, wait = false, drawn = 0, birth = [], work = null; const field = (n) => $(`[data-b=${n}]`), when = (n) => $(`[data-t=${n}]`), hour = $(".rasi-hour"), next = new Map(), on = () => host.at() === VIEW, midnight = (ms) => Math.floor((ms + ZONE) / 864e5) * 864e5 - ZONE, small = (x) => { const e = document.createElement("small"); e.textContent = x; return e; };
  field("place").value = PLACES.findIndex(([n]) => n === "เชียงใหม่");
  async function bring() {   // again and again until `rasi` and `solar` are there
    if (hora || wait) return; wait = true; try { kit = host.ask("rasi-kit") || null; hora = (await kit?.hora()) || null; if (!host.alive()) return; if (hora) born(); else $(".rasi-lead").textContent = "เปิดปลั๊กอิน “ผังราศี” และ “ระบบสุริยะ” ก่อน"; } catch (e) { console.error("transit", String(e?.message || e)); } finally { host.later(1500, () => { wait = false; }); }
  }
  // Where: the temple of the ring that is there already, else the ground in the middle of the picture. As wide as it fits from here, never wider than the city
  function where() {
    const { x, z } = controls.target, c = kit?.circle(), far = camera.position.distanceTo(controls.target); if (c && Math.hypot(c.x - x, c.z - z) < c.R && far < c.R * 12) return c;
    const R = Math.min(WIDE, Math.max(16, (far * 0.33) / host.wide())); return R === WIDE ? { x: 0, y: 0, z: 0, R } : { x, z, R, y: host.ask("ground")?.heightAt(x, z) ?? 0 };
  }
  function born() {
    birth = []; const known = Boolean(field("clock").value), d = Date.parse(field("day").value + "T00:00:00Z") - ZONE, [h, m] = (field("clock").value || "12:00").split(":"), [, lat, lon] = PLACES[field("place").value], ms = d + h * 36e5 + m * 6e4, said = $(".rasi-said");
    if (!field("day").value) said.textContent = "ใส่วันเกิดเพื่อเทียบ " + NOTE; else if (!(ms >= FROM && ms < TO)) said.textContent = "ใส่วันเกิดตั้งแต่ 1 เมษายน 2463"; else { if (hora?.at(ms, [lat, lon])) birth = kit.BODIES.map((_, n) => hora.body(n)).filter((b) => b.n || known); said.textContent = known ? NOTE : "ไม่ได้ใส่เวลา จึงคิดที่เที่ยงวันและไม่มีลัคนา จันทร์อาจคลาดได้ราว 7° " + NOTE; } show();
  }
  for (const n of ["day", "clock", "place"]) field(n).onchange = born; $("[data-clear]").onclick = () => { field("day").value = field("clock").value = ""; born(); };
  function search() {   // the next signs, a little in every frame
    if (!hora) return; if (!work) { for (let n = 1; n < 12; n++) { const k = next.get(n); if (!k || t < k.from || (k.to && t >= k.to.at)) { work = { n, from: t, run: nextSign(hora, n, t, kit.HERE) }; break; } } if (!work) return; }
    const r = work.run.next(); if (r.done) { next.set(work.n, { from: work.from, to: r.value }); work = null; show(); }
  }
  function show() {
    drawn = performance.now(); const local = new Date(t + ZONE).toISOString(); for (const [n, a, b] of [["day", 0, 10], ["clock", 11, 16]]) if (document.activeElement !== when(n)) when(n).value = local.slice(a, b); hour.value = Math.floor((t - midnight(t)) / 6e4); hour.setAttribute("aria-valuetext", local.slice(11, 16)); lit($("[data-now]"), live); if (on()) host.time(live ? null : t); if (!on()) ring?.show(false);
    if (!hora || !hora.at(t, kit.HERE)) return; const { SIGNS, angle } = kit, all = kit.BODIES.map((_, n) => hora.body(n)), now = all.slice(1), board = $(".rasi-board"); $(".rasi-lead").textContent = "ดาวจร " + thai(t, HM); board.removeAttribute("hidden"); $(".rasi-key").hidden = $(".rasi-list").hidden = false;
    kit.drawChart(board, SIGNS, birth.map((b) => ({ sign: b.sign, mark: b.mark, asc: !b.n })), birth.length ? "กำเนิด" : "", now);
    $(".rasi-list tbody").replaceChildren(...now.map((b) => { const k = next.get(b.n), good = k && t >= k.from && (!k.to || t < k.to.at), tr = document.createElement("tr"); [[`${b.mark} ${b.name}`], [SIGNS[b.sign], small(angle(b.degree) + (b.back ? " พักร" : ""))], [together(b, birth).map((q) => q.name).join(" ") || "–"], !good ? ["…"] : !k.to ? ["หลังปี 2642"] : [SIGNS[k.to.sign], small(thai(k.to.at, b.n === 2 && HM))]].forEach((x, i) => { const c = document.createElement(i ? "td" : "th"); if (!i) c.scope = "row"; c.append(...x); tr.append(c); }); return tr; }));
    if (!on() || !circle) return; const fine = circle.R < WIDE; if (ring && ring.fine !== fine) { host.remove(ring.group); ring.end(); ring = null; } ring ??= Object.assign(kit.makeRing(host, 1, SIGNS, fine), { fine }); ring.place(circle); ring.show(true); ring.set(hora, all, birth);
    host.hint(birth.length ? "จุดทึบคือดาวจรตอนนั้น วงขาวคือดาวกำเนิด" : "จุดบนวงคือดาวจร ใส่วันเกิดใน “รายละเอียด” เพื่อเทียบ");
  }
  const pick = (ms) => { if (!Number.isFinite(ms) || ms < FROM || ms >= TO) return; live = false; t = ms; show(); };
  when("day").onchange = () => pick(Date.parse(when("day").value + "T00:00:00Z") - ZONE + t - midnight(t)); when("clock").onchange = () => { const [h, m] = when("clock").value.split(":"); pick(midnight(t) + h * 36e5 + m * 6e4); }; hour.oninput = () => pick(midnight(t) + hour.value * 6e4); $("[data-now]").onclick = () => { live = true; t = Date.now(); show(); };
  host.view({ id: VIEW, name: "ดาวจร", icon: Orbit, move: () => false, enter() { bring(); circle = where(); show(); }, leave() { if (ring) { host.remove(ring.group); ring.end(); ring = null; } host.hint(""); } });   // with a move() the hand turns round what one looks at
  host.step(() => { if (page.hidden && !on()) return; bring(); if (on() && !circle) circle = where(); if (performance.now() - drawn > 1000 && live) { t = Date.now(); show(); } search(); });
  host.draw(() => { if (on() && ring) ring.arrange(camera, stage.clientWidth, stage.clientHeight, [...(circle.high ? [kit.shapeOf(camera, circle, stage.clientWidth, stage.clientHeight)] : []), ...kit.taken(stage)]); });
  born();
}
