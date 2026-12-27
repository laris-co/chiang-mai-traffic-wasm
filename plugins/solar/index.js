// The solar system: where the Sun, the Moon and the planets are, now or on any day from 1900 to 2100, seen from outside (scene.js) and from Chiang
// Mai (the round chart on the page). All numbers come from the calculator in sky.box (engine.js); it is fetched when this page is first opened.
import { Globe, Orbit, Sun } from "lucide";
import { openSky, AZIMUTH, SEEN, HEIGHT, DISTANCE, LIT, AU, FROM, TO } from "./engine.js";
import { makeScene, readStars, LOOK, EARTH } from "./scene.js";

const HERE = [18.7883, 98.9859, 310], DAY = 864e5, SPEEDS = [["หยุด", 0], ["จริง", 1], ["1 วัน", 86400], ["1 เดือน", 2629800], ["1 ปี", 31557600]];
const FAR = { solar: [0, 74], "solar-in": [0, 4.2], "solar-moon": [EARTH, 0.0105] }, SIDES = ["เหนือ", "ตะวันออกเฉียงเหนือ", "ตะวันออก", "ตะวันออกเฉียงใต้", "ใต้", "ตะวันตกเฉียงใต้", "ตะวันตก", "ตะวันตกเฉียงเหนือ"], SHORT = ["อา", "จ", "พ", "ศ", "อ", "พฤ", "ส", "ยู", "นป"];
const thai = (ms, how) => new Date(ms).toLocaleString("th-TH", { timeZone: "Asia/Bangkok", ...how }), date = (ms) => thai(ms, { day: "numeric", month: "short", year: "numeric" }), clock = (ms, s) => new Date(ms).toLocaleTimeString("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", ...(s && { second: "2-digit" }) });
const midnight = (ms) => Math.floor((ms + 7 * 36e5) / DAY) * DAY - 7 * 36e5;

export default function solar(host) {
  const { page, layer, lit } = host, $ = (s) => page.querySelector(s);
  page.innerHTML = `
    <header><h1>ระบบสุริยะ</h1><p class="lead">ตำแหน่งจริงของดวงอาทิตย์ ดวงจันทร์ และดาวเคราะห์ ตอนนี้หรือวันไหนก็ได้ ตั้งแต่ปี 2443 ถึง 2642</p></header>
    <section class="solar-time"><p class="solar-now"><b></b><span></span></p>
      <div class="seg" role="group" aria-label="เวลาเดินเร็วแค่ไหนในหนึ่งวินาที">${SPEEDS.map(([t], i) => `<button data-speed="${i}">${t}</button>`).join("")}</div><p class="note">เวลาที่ผ่านไปในหนึ่งวินาที</p>
      <div class="solar-day"><label>วันที่ <input type="date" min="1900-01-02" max="2099-12-30"></label><button>ตอนนี้</button></div></section>
    <section><h2>ฟ้าเหนือเชียงใหม่</h2><div class="solar-chart"></div><ul class="solar-list"></ul></section>
    <section><h2>จริงแค่ไหน</h2><p class="note">ตำแหน่ง ระยะทาง และเวลาขึ้นตกคำนวณจริง ต่างจากของ NASA/JPL ไม่เกิน 0.01° เส้นโคจรเป็นมาตราส่วนจริง <b>ดวงอาทิตย์และดาวเคราะห์วาดใหญ่กว่าจริง</b>จนกว่าจะเข้าไปใกล้ สีและลายวาดเอง ดาวฤกษ์ข้างหลังอยู่ตรงที่จริง ทุกดวงที่สว่างกว่า 4.6</p><p class="note solar-made"></p></section>`;
  const list = $(".solar-list"), rows = LOOK.slice(0, 9).map((l, n) => { const li = document.createElement("li"); li.innerHTML = `<button><i style="background:${l.colour}"></i><b>${l.th}</b><span></span><small></small></button>`; li.firstChild.onclick = () => pick(n); list.append(li); return li.firstChild; });
  const NS = "http://www.w3.org/2000/svg", put = (tag, at, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text) e.textContent = text; return e; }, chart = put("svg", { viewBox: "-170 -170 340 340", role: "img", "aria-label": "แผนผังท้องฟ้าเหนือเชียงใหม่ กลางวงคือเหนือศีรษะ ขอบวงคือขอบฟ้า" });
  const disc = put("circle", { r: 140 }), spots = put("g", {}), dots = [1.1, 1.8, 2.8].map((w) => put("path", { class: "star", "stroke-width": w })); chart.append(disc, ...dots, ...[46.7, 93.3].map((r) => put("circle", { r, class: "ring" })), ...["เหนือ", "ตะวันออก", "ใต้", "ตะวันตก"].map((t, i) => put("text", { x: [0, 146, 0, -146][i], y: [-148, 4, 159, 4][i], class: "side", "text-anchor": ["middle", "start", "middle", "end"][i] }, ["น", "อ", "ต", "ตก"][i])), spots);
  $(".solar-chart").append(chart);

  // ---------- time
  let t = Date.now(), live = true, speed = 1, chosen = null, sky = null, stars = [], space = null, wait = null, wrong = "", drawn = 0, painted = 0, ways = 0, day = null, rise = [];
  const speeds = [...page.querySelectorAll("[data-speed]")], input = $("input[type=date]");
  const run = (s) => { speed = s; if (s !== 1) live = false; else live = Math.abs(t - Date.now()) < 2000; paintSpeed(); }, paintSpeed = () => { for (const b of speeds) lit(b, SPEEDS[b.dataset.speed][1] === speed); lit($(".solar-day button"), live); };
  for (const b of speeds) b.onclick = () => run(SPEEDS[b.dataset.speed][1]);
  const now = () => { t = Date.now(); live = true; speed = 1; paintSpeed(); paint(true); }; $(".solar-day button").onclick = now;
  input.onchange = () => { const d = Date.parse(input.value + "T00:00:00+07:00"); if (!Number.isFinite(d) || d < FROM || d > TO) return; t = d + (t - midnight(t)); live = false; if (speed === 1) speed = 0; paintSpeed(); paint(true); };

  // ---------- the calculator: fetched once, when somebody wants it
  const bring = () => (wait ??= Promise.all([host.file("sky.json"), host.file("sky.box", "arrayBuffer"), host.file("stars.bin", "arrayBuffer")]).then(([about, box, list]) => { stars = readStars(list); return openSky(about, new Uint8Array(box)); }).then((s) => {
    if (!host.alive()) return; sky = s; $(".solar-made").textContent = `ตัวคำนวณ ${s.about.name} ${s.about.version} · โปรแกรม WebAssembly ปิดซอร์ส ${Math.round(s.size / 1024)} kB · ทำได้แค่คำนวณ เรียกใช้อะไรนอกตัวเองไม่ได้ · ข้อมูลวงโคจร VSOP87 และ ELP 2000-82B จาก IMCCE หอดูดาวปารีส · ดาวฤกษ์จาก Wikidata`; paint(true);
  }).catch((e) => { wait = null; wrong = String(e.message || e); console.error("solar", e); paint(true); }));

  // when each rises and sets on this day, in Chiang Mai: the height every ten minutes, and where it passes the horizon
  function risings() {
    const from = midnight(t); if (day === from) return; day = from; rise = LOOK.slice(0, 9).map(() => ({ up: null, down: null })); const was = [];
    for (let i = 0; i <= 144; i++) { const at = from + i * 6e5; if (!sky.at(at, HERE)) return; for (let b = 0; b < 9; b++) { const h = sky.get(b, HEIGHT) + (b < 2 ? 0.833 : 0.567); if (i && was[b] < 0 !== h < 0) rise[b][h > 0 ? "up" : "down"] ??= at - (6e5 * h) / (h - was[b]); was[b] = h; } }   // 0.567: how much the air lifts at the horizon; 0.833: and half the disc
  }
  const far = (b, d) => (b === 1 ? `${Math.round((d * AU) / 100) / 10 >= 1000 ? Math.round(d * AU).toLocaleString("en-US") : d} กม.` : `${d.toFixed(2)} AU · แสงเดินทาง ${d * 8.3168 < 90 ? Math.round(d * 8.3168) + " นาที" : (d * 0.13861).toFixed(1) + " ชม."}`);
  function paint(force) {
    if (!force && performance.now() - painted < (speed > 1 ? 120 : 480)) return; painted = performance.now();
    $(".solar-now b").textContent = date(t); $(".solar-now span").textContent = speed > 86400 ? "" : clock(t, speed <= 1); const iso = new Date(t + 7 * 36e5).toISOString().slice(0, 10); if (document.activeElement !== input && input.value !== iso) input.value = iso;
    if (!sky) { $(".solar-made").textContent = wrong ? "เปิดตัวคำนวณไม่ได้: " + wrong : "กำลังเปิดตัวคำนวณ…"; return; }
    if (speed <= 86400) risings(); if (!sky.at(t, HERE)) return;
    const sun = sky.get(0, HEIGHT); disc.setAttribute("class", sun > 0 ? "day" : sun > -8 ? "dusk" : "night"); spots.replaceChildren();
    // the stars that stand over Chiang Mai, when it is dark enough: turned from the catalogue's equator to east, up and south
    const T = sun < -6 ? sky.turn() : null, d = ["", "", ""]; if (T) for (const s of stars) { if (s.mag > 3.6) break; const [e, u, z] = [0, 3, 6].map((r) => T[r] * s.at[0] + T[r + 1] * s.at[1] + T[r + 2] * s.at[2]); if (u < 0) continue; const r = (140 * (1 - Math.asin(u) / (Math.PI / 2))) / (Math.hypot(e, z) || 1); d[s.mag < 1 ? 2 : s.mag < 2.3 ? 1 : 0] += `M${(e * r).toFixed(1)} ${(z * r).toFixed(1)}h0`; } dots.forEach((p, i) => p.setAttribute("d", d[i]));
    const taken = []; for (let b = 0; b < 9; b++) {   // the Sun and the Moon first; a name that would lie on another goes above, or beside, or stays away
      const h = sky.get(b, SEEN), az = sky.get(b, AZIMUTH), up = h > 0, r = 140 * (1 - h / 90), a = (az * Math.PI) / 180;
      if (up) { const x = r * Math.sin(a), y = -r * Math.cos(a), g = put("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, class: b === chosen ? "on" : "" }); const s = b === 0 ? 10 : b === 1 ? 8 : 5, w = SHORT[b].length * 4 + 3, to = [[0, s + 12], [0, -s - 4], [s + w, 4], [-s - w, 4]].find(([p, q]) => !taken.some(([m, n, k]) => Math.abs(x + p - m) < w + k && Math.abs(y + q - n) < 13)); g.append(put("circle", { r: s, fill: LOOK[b].colour })); if (to) { taken.push([x + to[0], y + to[1], w]); g.append(put("text", { x: to[0], y: to[1], "text-anchor": "middle" }, SHORT[b])); } taken.push([x, y + 4, s]); g.onclick = () => pick(b); spots.prepend(g); }
      const [i, , span, small] = rows[b].children; span.textContent = up ? `${SIDES[Math.round(az / 45) % 8]} สูง ${Math.round(h)}°` : "ใต้ขอบฟ้า"; rows[b].classList.toggle("down", !up); rows[b].classList.toggle("on", b === chosen);
      const q = rise[b] || {}; small.textContent = [speed <= 86400 && (q.up || q.down) ? [q.up && "ขึ้น " + clock(q.up), q.down && "ตก " + clock(q.down)].filter(Boolean).join(" ") : "", b === 1 ? `สว่าง ${Math.round(sky.get(1, LIT) * 100)}%` : "", far(b, sky.get(b, DISTANCE))].filter(Boolean).join(" · ");
    }
  }

  // ---------- the picture
  const mine = () => String(host.at()).startsWith("solar"), names = document.createElement("div"); names.className = "solar-names"; names.hidden = true; layer.append(names);
  function enter(id, body = null) {
    names.hidden = false; bring().then(() => {
      if (!sky || !mine() || host.at() !== id) return;
      const fresh = !space; space ??= makeScene({ canvas: host.canvas, layer: names, sky, stars, onPick: pick }); space.round.enabled = true; chosen = body; put3(); if (fresh) { space.eye.position.set(20, 60, 55); }
      space.look(...FAR[id], fresh || id === "solar-moon" ? [0.15, 0.8, 0.62] : null); paint(true); hint();
    });
  }
  function put3() {   // the bodies to their places for the time t; the ways again when much time has passed
    if (!sky.at(t, HERE)) { t = Math.max(FROM + DAY, Math.min(t, TO - DAY)); speed = 0; live = false; paintSpeed(); if (!sky.at(t, HERE)) return; }
    const q = sky.turn(); if (Math.abs(t - ways) > 200 * DAY || !ways) { ways = t; space.drawWays(t, FROM, TO); sky.at(t, HERE); } space.place([q[3], q[4], q[5]]);
  }
  const leave = (to) => { if (String(to).startsWith("solar")) return; names.hidden = true; if (space) space.round.enabled = false; chosen = null; };
  for (const [id, name, icon] of [["solar", "ทั้งระบบ", Orbit], ["solar-in", "ดาวชั้นใน", Sun], ["solar-moon", "โลกกับดวงจันทร์", Globe]]) host.view({ id, name, icon, alone: true, enter: (from, body) => enter(id, body), leave, drag() {}, touch() {} });
  function pick(n) {
    if (!mine()) return host.go("solar", null), bring().then(() => space && pick(n)); if (!space) return;
    if (chosen === n) { chosen = null; space.look(...FAR[host.at()]); } else { chosen = n; space.look(n, Math.max(space.bodies[n].au * (space.bodies[n].ring ? 22 : 13), 1.6e-4)); }
    paint(true); hint();
  }
  host.pick((x, y, click) => { if (!mine() || !space) return false; const r = host.canvas.getBoundingClientRect(), n = space.nearest(x - r.left, y - r.top, 14); if (n === null) return false; if (click) pick(n); return true; });
  const hint = () => host.hint(!sky ? "กำลังเปิดตัวคำนวณ…" : chosen === null ? "แตะดาวเพื่อเข้าไปดูใกล้ ๆ" : chosen === EARTH ? "จุดแดงคือเชียงใหม่ แตะอีกครั้งเพื่อถอยออก" : "แตะอีกครั้งเพื่อถอยออก"); hint();
  host.step((dt) => {
    const seen = !page.hidden; if (seen) bring(); if (!seen && !mine()) return;
    t = live ? Date.now() : t + dt * speed * 1000; if (sky && (t < FROM + DAY || t > TO - DAY)) { t = Math.max(FROM + DAY, Math.min(t, TO - DAY)); run(0); }
    if (mine() && space && sky && (speed > 1 || performance.now() - drawn > 500 || space.gliding)) { drawn = performance.now(); put3(); }
    if (seen) paint(false);
  });
  let last = 0; host.draw((time) => { if (!mine() || !space) return; const dt = Math.min(0.05, (time - last) / 1000 || 0); last = time; space.draw(host.stage.clientWidth, host.stage.clientHeight, dt, chosen); host.over(space.scene, space.eye); });
  host.listen(window, "keydown", (e) => { if (e.key === "Escape" && !e.defaultPrevented && mine() && chosen !== null) pick(chosen); });
  paintSpeed(); paint(true);
  Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get sky() { return sky; }, get space() { return space; }, get t() { return t; }, set t(v) { t = v; live = false; }, run, now, pick, get chosen() { return chosen; }, get rise() { return rise; } }));
  return () => space?.end();
}
