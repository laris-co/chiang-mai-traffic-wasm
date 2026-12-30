// The Sun, the Moon, the planets and the stars: where they are, now or on any day from 1900 to 2100. One sees them from Chiang Mai, over the city and
// its mountains (here.js), or the solar system from outside (scene.js); who picks a planet in the sky a second time flies there. All numbers come
// from the calculator in sky.box (engine.js); it is fetched when this page is first opened.
import { Globe, Orbit, Sun, Telescope } from "lucide";
import { openSky, AZIMUTH, SEEN, HEIGHT, DISTANCE, LIT, AU, FROM, TO } from "./engine.js";
import { makeScene, readStars, LOOK, EARTH } from "./scene.js";
import { makeEye, makeHere, readNames, STAR } from "./here.js";

const HERE = [18.7883, 98.9859, 310], DAY = 864e5, SPEEDS = [["หยุด", 0], ["จริง", 1], ["1 ชม.", 3600], ["1 วัน", 86400], ["1 เดือน", 2629800], ["1 ปี", 31557600]];
const HOME = "solar-here", FAR = { solar: [0, 74], "solar-in": [0, 4.2], "solar-moon": [EARTH, 0.0105] }, SIDES = ["เหนือ", "ตะวันออกเฉียงเหนือ", "ตะวันออก", "ตะวันออกเฉียงใต้", "ใต้", "ตะวันตกเฉียงใต้", "ตะวันตก", "ตะวันตกเฉียงเหนือ"], SHORT = ["อา", "จ", "พ", "ศ", "อ", "พฤ", "ส", "ยู", "นป"];
const thai = (ms, how) => new Date(ms).toLocaleString("th-TH", { timeZone: "Asia/Bangkok", ...how }), date = (ms) => thai(ms, { day: "numeric", month: "short", year: "numeric" }), clock = (ms, s) => new Date(ms).toLocaleTimeString("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", ...(s && { second: "2-digit" }) });
const midnight = (ms) => Math.floor((ms + 7 * 36e5) / DAY) * DAY - 7 * 36e5;

export default function solar(host) {
  const { page, layer, lit, canvas, stage } = host, $ = (s) => page.querySelector(s);
  page.innerHTML = `
    <header><h1>ระบบสุริยะ</h1><p class="lead">ดาวอะไรอยู่ตรงไหนเหนือเชียงใหม่ ตอนนี้หรือวันไหนก็ได้ ตั้งแต่ปี 2443 ถึง 2642</p></header>
    <section class="solar-time"><p class="solar-now"><b></b><span></span></p>
      <input class="solar-hour" type="range" min="0" max="1439" step="1" aria-label="เวลาในวันนั้น"><p class="solar-hours" aria-hidden="true"><i>0:00</i><i>6:00</i><i>เที่ยง</i><i>18:00</i><i>24:00</i></p>
      <div class="seg" role="group" aria-label="เวลาเดินเร็วแค่ไหนในหนึ่งวินาที">${SPEEDS.map(([t], i) => `<button data-speed="${i}">${t}</button>`).join("")}</div><p class="note">เวลาที่ผ่านไปในหนึ่งวินาที</p>
      <div class="solar-day"><label>วันที่ <input type="date" min="1900-01-02" max="2099-12-30"></label><button data-now>ตอนนี้</button><button data-tonight>คืนนี้</button></div></section>
    <section><h2>ฟ้าเหนือเชียงใหม่</h2><div class="solar-chart"></div><ul class="solar-list"></ul></section>
    <section><h2>จริงแค่ไหน</h2><p class="note">ตำแหน่ง ระยะทาง และเวลาขึ้นตกคำนวณจริง ต่างจากของ NASA/JPL ไม่เกิน 0.01° เส้นโคจรเป็นมาตราส่วนจริง <b>ดวงอาทิตย์ ดวงจันทร์ และดาวเคราะห์วาดใหญ่กว่าจริง</b>จนกว่าจะเข้าไปใกล้ สีของดาวเคราะห์และสีของฟ้าวาดเอง ดาวฤกษ์อยู่ตรงที่จริง ครบทุกดวงที่สว่างกว่า 4.6 มุมจากเชียงใหม่ยืนสูง 130 ม. เหนือเมืองเก่า</p><p class="note solar-made"></p></section>`;
  const list = $(".solar-list"), rows = LOOK.slice(0, 9).map((l, n) => { const li = document.createElement("li"); li.innerHTML = `<button><i style="background:${l.colour}"></i><b>${l.th}</b><span></span><small></small></button>`; li.firstChild.onclick = () => pick(n, true); list.append(li); return li.firstChild; });
  const NS = "http://www.w3.org/2000/svg", put = (tag, at, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text) e.textContent = text; return e; }, chart = put("svg", { viewBox: "-170 -170 340 340", role: "img", "aria-label": "แผนผังท้องฟ้าเหนือเชียงใหม่ กลางวงคือเหนือศีรษะ ขอบวงคือขอบฟ้า" });
  const disc = put("circle", { r: 140 }), spots = put("g", {}), cone = put("path", { class: "cone" }), dots = [1.1, 1.8, 2.8].map((w) => put("path", { class: "star", "stroke-width": w })); chart.append(disc, cone, ...dots, ...[46.7, 93.3].map((r) => put("circle", { r, class: "ring" })), ...["เหนือ", "ตะวันออก", "ใต้", "ตะวันตก"].map((t, i) => put("text", { x: [0, 150, 0, -150][i], y: [-148, 4, 159, 4][i], class: "side", "text-anchor": ["middle", "start", "middle", "end"][i] }, ["น", "อ", "ต", "ตก"][i])), spots);
  $(".solar-chart").append(chart);

  // ---------- time
  // t: the moment that is shown. run on by days or more, the sky from here is always shown at the same time of day: otherwise it would only flicker
  let t = Date.now(), raw = t, base = t, live = true, speed = 1, chosen = null, sky = null, stars = [], words = null, space = null, here = null, wait = null, wrong = "", drawn = 0, painted = 0, ways = 0, day = null, rise = [];
  const setTime = (ms) => { t = raw = base = ms; }, atHome = () => host.at() === HOME, evening = () => midnight(Date.now()) + 20 * 36e5;
  const speeds = [...page.querySelectorAll("[data-speed]")], input = $("input[type=date]"), hour = $(".solar-hour");
  const run = (s) => { setTime(t); speed = s; if (s !== 1) live = false; else live = Math.abs(t - Date.now()) < 2000; paintSpeed(); }, paintSpeed = () => { for (const b of speeds) lit(b, SPEEDS[b.dataset.speed][1] === speed); lit($("[data-now]"), live); lit($("[data-tonight]"), !live && Math.abs(t - evening()) < 6e4); };
  for (const b of speeds) b.onclick = () => run(SPEEDS[b.dataset.speed][1]);
  const show = (ms) => { setTime(ms); live = false; if (speed) speed = 0; drawn = 0; paintSpeed(); paint(true); };   // a moment somebody chose: it stands still
  const now = () => { setTime(Date.now()); live = true; speed = 1; drawn = 0; paintSpeed(); paint(true); }; $("[data-now]").onclick = now;
  $("[data-tonight]").onclick = () => { if (!mine()) host.go(HOME); show(evening()); };
  input.onchange = () => { const d = Date.parse(input.value + "T00:00:00+07:00"); if (Number.isFinite(d) && d >= FROM && d <= TO) show(d + (t - midnight(t))); };
  hour.oninput = () => show(midnight(t) + hour.value * 6e4);

  // ---------- the calculator: fetched once, when somebody wants it
  const bring = () => (wait ??= Promise.all([host.file("sky.json"), host.file("sky.box", "arrayBuffer", "กำลังแขวนดาว"), host.file("stars.bin", "arrayBuffer"), host.file("names.json")]).then(([about, box, list, said]) => { stars = readStars(list); words = readNames(said, stars); return openSky(about, new Uint8Array(box)); }).then((s) => {
    if (!host.alive()) return; sky = s; $(".solar-made").textContent = `ตัวคำนวณ ${s.about.name} ${s.about.version} · โปรแกรม WebAssembly ปิดซอร์ส ${Math.round(s.size / 1024)} kB · ทำได้แค่คำนวณ เรียกใช้อะไรนอกตัวเองไม่ได้ · ข้อมูลวงโคจร VSOP87 และ ELP 2000-82B จาก IMCCE หอดูดาวปารีส · ดาวฤกษ์และชื่อกลุ่มดาวจาก Wikidata · เส้นกลุ่มดาวจาก d3-celestial`; paint(true);
  }).catch((e) => { wait = null; wrong = String(e.message || e); console.error("solar", e); paint(true); }));

  host.give("sky-program", () => bring().then(() => sky?.program));   // for others (rasi): they start a copy of their own, so nobody moves the moment of somebody else

  // when each rises and sets on this day, in Chiang Mai: the height every ten minutes, and where it passes the horizon
  function risings() {
    const from = midnight(t); if (day === from) return; day = from; rise = LOOK.slice(0, 9).map(() => ({ up: null, down: null })); const was = [];
    for (let i = 0; i <= 144; i++) { const at = from + i * 6e5; if (!sky.at(at, HERE)) return; for (let b = 0; b < 9; b++) { const h = sky.get(b, HEIGHT) + (b < 2 ? 0.833 : 0.567); if (i && was[b] < 0 !== h < 0) rise[b][h > 0 ? "up" : "down"] ??= at - (6e5 * h) / (h - was[b]); was[b] = h; } }   // 0.567: how much the air lifts at the horizon; 0.833: and half the disc
  }
  const far = (b, d) => (b === 1 ? `${(Math.round((d * AU) / 100) * 100).toLocaleString("en-US")} กม.` : `${d.toFixed(2)} AU${b === chosen ? ` แสงใช้เวลา ${d * 8.3168 < 90 ? Math.round(d * 8.3168) + " นาที" : (d * 0.13861).toFixed(1) + " ชม."}` : ""}`);
  function paint(force) {
    if (!force && performance.now() - painted < (speed > 1 ? 120 : 480)) return; painted = performance.now();
    $(".solar-now b").textContent = date(t); $(".solar-now span").textContent = speed > 86400 && !atHome() ? "" : clock(t, speed <= 1); const iso = new Date(t + 7 * 36e5).toISOString().slice(0, 10); if (document.activeElement !== input && input.value !== iso) input.value = iso; hour.value = Math.round((t - midnight(t)) / 6e4); hour.setAttribute("aria-valuetext", clock(t)); if (atHome()) hint();
    if (!sky) { $(".solar-made").textContent = wrong ? "เปิดตัวคำนวณไม่ได้: " + wrong : "กำลังเปิดตัวคำนวณ…"; return; }
    if (speed <= 86400) risings(); if (!sky.at(t, HERE)) return; { const { up, down } = rise[0] || {}, p = (ms, d) => `${(((ms - midnight(t)) / DAY) * 100 + d).toFixed(1)}%`; if (up && down) { const g = `linear-gradient(90deg,var(--dark) ${p(up, -4)},var(--dawn) ${p(up, 0)},var(--noon) ${p(up, 5)},var(--noon) ${p(down, -5)},var(--dawn) ${p(down, 0)},var(--dark) ${p(down, 4)})`; if (hour.dataset.g !== g) { hour.dataset.g = g; hour.style.setProperty("--day", g); } } }   // the day on the slider is light from sunrise to sunset
    const sun = sky.get(0, HEIGHT); disc.setAttribute("class", sun > 0 ? "day" : sun > -8 ? "dusk" : "night"); spots.replaceChildren();
    // the stars that stand over Chiang Mai, when it is dark enough: turned from the catalogue's equator to east, up and south
    const T = sun < -6 ? sky.turn() : null, d = ["", "", ""]; if (T) for (const s of stars) { if (s.mag > 3.6) break; const [e, u, z] = [0, 3, 6].map((r) => T[r] * s.at[0] + T[r + 1] * s.at[1] + T[r + 2] * s.at[2]); if (u < 0) continue; const r = (140 * (1 - Math.asin(u) / (Math.PI / 2))) / (Math.hypot(e, z) || 1); d[s.mag < 1 ? 2 : s.mag < 2.3 ? 1 : 0] += `M${(e * r).toFixed(1)} ${(z * r).toFixed(1)}h0`; } dots.forEach((p, i) => p.setAttribute("d", d[i]));
    const taken = []; for (let b = 0; b < 9; b++) {   // the Sun and the Moon first; a name that would lie on another goes above, or beside, or stays away
      const h = sky.get(b, SEEN), az = sky.get(b, AZIMUTH), up = h > 0, r = 140 * (1 - h / 90), a = (az * Math.PI) / 180;
      if (up) { const x = r * Math.sin(a), y = -r * Math.cos(a), g = put("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, class: b === chosen ? "on" : "" }); const s = b === 0 ? 10 : b === 1 ? 8 : 5, w = SHORT[b].length * 4 + 3, to = [[0, s + 12], [0, -s - 4], [s + w, 4], [-s - w, 4]].find(([p, q]) => !taken.some(([m, n, k]) => Math.abs(x + p - m) < w + k && Math.abs(y + q - n) < 13)); g.append(put("circle", { r: s, fill: LOOK[b].colour })); if (to) { taken.push([x + to[0], y + to[1], w]); g.append(put("text", { x: to[0], y: to[1], "text-anchor": "middle" }, SHORT[b])); } taken.push([x, y + 4, s]); g.onclick = () => pick(b, true); spots.prepend(g); }
      const [i, , span, small] = rows[b].children; span.textContent = up ? `${SIDES[Math.round(az / 45) % 8]} สูง ${Math.round(h)}°` : "ใต้ขอบฟ้า"; rows[b].classList.toggle("down", !up); rows[b].classList.toggle("on", b === chosen);
      const q = rise[b] || {}; small.textContent = [speed <= 86400 && (q.up || q.down) ? [q.up && "ขึ้น " + clock(q.up), q.down && "ตก " + clock(q.down)].filter(Boolean).join(" ") : "", b === 1 ? `สว่าง ${Math.round(sky.get(1, LIT) * 100)}%` : "", far(b, sky.get(b, DISTANCE))].filter(Boolean).join(" · ");
    }
  }

  // ---------- the picture
  const mine = () => String(host.at()).startsWith("solar"), box = (cls) => { const e = document.createElement("div"); e.className = cls; e.hidden = true; layer.append(e); return e; }, names = box("solar-names"), sight = box("solar-names solar-here"), eye = makeEye(host);
  function put3() {   // everything to its place for the time t; the ways again when much time has passed
    if (!sky.at(t, HERE)) { setTime(Math.max(FROM + DAY, Math.min(t, TO - DAY))); speed = 0; live = false; paintSpeed(); if (!sky.at(t, HERE)) return; }
    host.time(live ? null : t); if (atHome()) { here.set(); if (chosen !== null && speed > 1) aim(chosen); return; }
    const q = sky.turn(); if (Math.abs(t - ways) > 200 * DAY || !ways) { ways = t; space.drawWays(t, FROM, TO); sky.at(t, HERE); } space.place([q[3], q[4], q[5]]);
  }
  const aim = (n) => { const [az, alt] = here.where(n); eye.face(az, alt > 4 ? alt : 7); };   // what stands under the horizon: the place where it is gone

  // from Chiang Mai
  host.view({ id: HOME, name: "จากเชียงใหม่", icon: Telescope, move: (dt) => eye.move(dt), drag: (dx, dy) => { if (fingers.size < 2) eye.drag(dx, dy); }, touch() {},
    enter(from, n = null) {
      const inside = String(from).startsWith("solar"); eye.enter(inside && from !== HOME); host.range({ far: 1.2e6, max: 1.2e6, fog: [12000, 160000] }); chosen = n; hint();
      bring().then(() => {
        if (!sky || !atHome()) return; const fresh = !here; here ??= makeHere({ host, eye, sky, stars, names: words, box: sight, onPick: (n) => pick(n) }); here.show(true); here.choose(chosen); put3();
        if (chosen !== null) aim(chosen); else if (fresh || !inside) { const [az, alt] = here.first(); eye.face(az, Math.min(alt, 20)); } paint(true); hint();   // not too high: the roofs and the mountains stay in sight at the lower edge
      });
    },
    leave() { here?.show(false); sight.hidden = true; chosen = null; eye.leave(); host.range(null); } });
  // two fingers, the wheel, + and -: nearer and further. The camera of the map knows them, but here nobody moves over the ground
  const fingers = new Map(), gap = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
  host.listen(canvas, "pointerdown", (e) => { if (atHome()) fingers.set(e.pointerId, [e.clientX, e.clientY]); });
  host.listen(canvas, "pointermove", (e) => { if (!fingers.has(e.pointerId)) return; const was = fingers.size === 2 ? gap() : 0; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (was) eye.zoom(was / gap()); });
  for (const end of ["pointerup", "pointercancel"]) host.listen(canvas, end, (e) => fingers.delete(e.pointerId));
  host.listen(canvas, "wheel", (e) => { if (atHome()) eye.zoom(Math.exp(Math.max(-80, Math.min(80, e.deltaY)) * 0.0022)); }, { passive: true });
  host.listen(window, "keydown", (e) => {
    if (!mine() || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === "Escape") { if (chosen !== null) drop(); return; }
    if (atHome() && document.activeElement?.tagName !== "INPUT" && ["Equal", "NumpadAdd", "Minus", "NumpadSubtract"].includes(e.code)) eye.zoom(/Equal|Add/.test(e.code) ? 0.85 : 1.18);
  });

  // from outside
  function enter(id, body) {
    names.hidden = false; bring().then(() => {
      if (!sky || host.at() !== id) return;
      const fresh = !space; space ??= makeScene({ canvas, layer: names, sky, stars, onPick: (n) => pick(n) }); space.round.enabled = true; chosen = body; put3(); if (fresh) space.eye.position.set(20, 60, 55);
      if (body !== null) near(body); else space.look(...FAR[id], fresh || id === "solar-moon" ? [0.15, 0.8, 0.62] : null); paint(true); hint();
    });
  }
  const near = (n) => space.look(n, Math.max(space.bodies[n].au * (space.bodies[n].ring ? 22 : 13), 1.6e-4));
  const leave = (to) => { if (to in FAR) return; names.hidden = true; if (space) space.round.enabled = false; chosen = null; };
  for (const [id, name, icon] of [["solar", "ทั้งระบบ", Orbit], ["solar-in", "ดาวชั้นใน", Sun], ["solar-moon", "โลก–จันทร์", Globe]]) host.view({ id, name, icon, alone: true, enter: (from, body = null) => enter(id, body), leave, drag() {}, touch() {} });

  // Picked once it is shown, picked again one goes there: from here to the planet, from the Earth down to Chiang Mai. turn: from the page, where one
  // does not see it yet, so the picture turns to it
  function pick(n, turn) {
    if (!drawn && sky && (atHome() ? here : space)) { drawn = performance.now(); put3(); }   // the time was moved a moment ago
    if (!mine() || (n >= STAR && !atHome())) return host.go(HOME, n);
    if (atHome()) { if (!here) return; if (chosen === n) return n < STAR ? host.go("solar", n) : drop(); chosen = n; here.choose(n); if (turn) aim(n); }
    else { if (!space) return; if (chosen === n) return n === EARTH ? host.go(HOME) : drop(); chosen = n; near(n); }
    paint(true); hint();
  }
  function drop() { chosen = null; if (atHome()) here?.choose(null); else space?.look(...FAR[host.at()]); paint(true); hint(); }
  host.pick((x, y, click) => { const p = atHome() ? here : mine() ? space : null; if (!p) return false; const r = canvas.getBoundingClientRect(), n = p.nearest(x - r.left, y - r.top, 14); if (n === null) { if (click && atHome() && chosen !== null) drop(); return false; } if (click) pick(n); return true; });
  function said() {   // the line under the picture
    if (!sky) return wrong ? "เปิดตัวคำนวณไม่ได้" : "กำลังเปิดตัวคำนวณ…";
    if (!atHome()) return chosen === null ? "แตะดาวเพื่อเข้าไปดูใกล้ ๆ" : chosen === EARTH ? "จุดแดงคือเชียงใหม่ แตะอีกครั้งเพื่อลงไปดูฟ้าจากที่นั่น" : "แตะอีกครั้งเพื่อถอยออก";
    if (chosen === null) return !here || here.dark ? "ลากเพื่อมองรอบฟ้า แตะดาวเพื่อดูว่าคืออะไร" : "ดาวอยู่ตรงนี้แต่แสงแดดกลบ กด “คืนนี้” เพื่อดูฟ้ามืด";
    const s = here?.names[chosen - STAR], name = s ? s.name : LOOK[chosen].th, [az, alt] = here ? here.where(chosen) : [0, 0], hid = here?.hidden(chosen), q = rise[chosen];
    if (hid === "ground") return `${name}อยู่ใต้ขอบฟ้าทาง${SIDES[Math.round(az / 45) % 8]}${q?.up && speed <= 86400 ? ` ขึ้น ${clock(q.up)}` : ""}`;
    return `${name} ${SIDES[Math.round(az / 45) % 8]} สูง ${Math.round(alt)}°${hid ? " หลังภูเขา" : ""} · ${s ? "กลุ่มดาว" + s.figure : "แตะอีกครั้งเพื่อบินไปหา"}`;
  }
  const hint = () => host.hint(said()); hint();
  host.step((dt) => {
    const seen = !page.hidden; if (seen) bring(); if (!seen && !mine()) return;
    if (live) setTime(Date.now()); else if (speed) { raw += dt * speed * 1000; t = atHome() && speed >= 86400 ? base + Math.round((raw - base) / DAY) * DAY : raw; }
    if (sky && (t < FROM + DAY || t > TO - DAY)) { setTime(Math.max(FROM + DAY, Math.min(t, TO - DAY))); run(0); }
    if (mine() && sky && (atHome() ? here : space) && (speed > 1 || performance.now() - drawn > 500 || (!atHome() && space.gliding))) { drawn = performance.now(); put3(); }
    if (seen) paint(false);
  });
  let coned = ""; function wedge() {   // which part of the chart one looks at
    const on = atHome() && here, w = on ? (Math.atan(Math.tan((eye.fov * Math.PI) / 360) * (stage.clientWidth / stage.clientHeight)) * 180) / Math.PI : 0, p = (a) => `${(140 * Math.sin((a * Math.PI) / 180)).toFixed(0)} ${(-140 * Math.cos((a * Math.PI) / 180)).toFixed(0)}`, d = on ? `M0 0L${p(eye.yaw - w)}A140 140 0 ${w > 90 ? 1 : 0} 1 ${p(eye.yaw + w)}Z` : "M0 0"; if (d !== coned) cone.setAttribute("d", (coned = d));
  }
  let last = 0; host.draw((time) => { if (!page.hidden) wedge(); if (atHome()) return here?.draw(stage.clientWidth, stage.clientHeight); if (!mine() || !space) return; const dt = Math.min(0.05, (time - last) / 1000 || 0); last = time; space.draw(host.stage.clientWidth, host.stage.clientHeight, dt, chosen); host.over(space.scene, space.eye); });
  host.fact("จริง", "ที่อยู่ของดวงอาทิตย์ ดวงจันทร์ และดาว");
  paintSpeed(); paint(true);
  Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get sky() { return sky; }, get space() { return space; }, get here() { return here; }, eye, get t() { return t; }, set t(v) { show(v); }, run, now, pick, get chosen() { return chosen; }, get rise() { return rise; } }));
  return () => space?.end();
}
