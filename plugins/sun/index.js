// Sun and shade: the shadow of every house and of the mountains at any moment, and how much light every roof and every street gets, on one day or in a
// year. The shadows come from an engine of 915 bytes in WebAssembly (engine.ts) that runs in a worker (work.js); how strong the light is, from NASA
// (nasa.json, sun.js). The ground carries the result as one picture over the map, the houses as their colour.
import * as THREE from "three";
import { Building2, Castle, Map as Whole, X, MapPin } from "lucide";
import { wasmShade } from "./engine.js";
import { work } from "./work.js";
import { makePaths } from "./paths.js";
import { dayOf, daylight, hourOf, midnight, monthOf, power, sunAt, yearOf } from "./sun.js";

const MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."], SIDES = ["เหนือ", "ตะวันออกเฉียงเหนือ", "ตะวันออก", "ตะวันออกเฉียงใต้", "ใต้", "ตะวันตกเฉียงใต้", "ตะวันตก", "ตะวันตกเฉียงเหนือ"];
const HEAT = [[0, 0x241a4f], [0.3, 0x67287a], [0.55, 0xc4455f], [0.78, 0xf5933f], [1, 0xfdf2a6]];   // little light to much light: darker to lighter, so it can be read without colours too
const EDGE = 9;   // minutes after sunrise and before sunset: the Sun then stands a degree high, and shadows have an end
const YIELD = 0.78;   // what is left of the light when it has become electricity in a house, against the size on the label of the panels: a rule of thumb
const n1 = (v) => v.toFixed(1), n2 = (v) => v.toFixed(2), n0 = (v) => Math.round(v).toLocaleString("en-US"), time = (h) => `${Math.floor(h)}:${String(Math.floor((h % 1) * 60 + 1e-6)).padStart(2, "0")}`;

export default async function sun(host) {
  const { page, layer, map, lit, canvas, camera } = host, $ = (s) => page.querySelector(s), nasa = await host.file("nasa.json"), [X0, Z0, X1, Z1] = map.box, PHONE = Math.min(innerWidth, innerHeight) < 700, cell = PHONE ? 5 : 3, cols = Math.ceil((X1 - X0) / cell), rows = Math.ceil((Z1 - Z0) / cell);
  const monthly = nasa.flat.map((r) => r.reduce((a, b) => a + b) / 1000), cloudless = nasa.clear.map((r) => r.reduce((a, b) => a + b) / 1000), best = monthly.indexOf(Math.max(...monthly)), least = monthly.indexOf(Math.min(...monthly));
  page.innerHTML = `
    <header><h1>แดดและเงา</h1><p class="lead">เงาของอาคารทุกหลังและดอยสุเทพ กับแรงแดดที่ NASA วัดจากดาวเทียมมาสิบปี</p></header>
    <section><p class="sun-now"><b></b><span></span></p><input class="sun-hour" type="range" step="1" aria-label="เวลา"><p class="sun-ends" aria-hidden="true"><i></i><i></i></p>
      <div class="sun-day"><label>วันที่ <input type="date" min="1951-01-01" max="2049-12-31"></label><button data-play>เล่น</button><button data-now>ตอนนี้</button></div></section>
    <section><h2>แสดงบนแผนที่</h2><div class="seg" role="group" aria-label="แสดงบนแผนที่"><button data-mode="shade">เงา</button><button data-mode="day">แดดทั้งวัน</button><button data-mode="year">แดดทั้งปี</button></div>
      <div class="sun-key" hidden><i></i><p><span>น้อย</span><span class="sun-top"></span></p></div><p class="note sun-say"></p>
      <label class="sun-switch"><input type="checkbox" checked> เส้นทางดวงอาทิตย์ 12 เดือน</label><p class="note">เส้นบางคือวันที่ 15 ของแต่ละเดือน เส้นหนาคือวันที่เลือก ทิศและมุมเป็นของจริง ขนาดโค้งไม่ใช่</p></section>
    <section><h2>แรงแดดตอนนั้น</h2><dl class="sun-power"><div><dt>บนพื้นราบกลางแจ้ง</dt><dd data-p="flat"></dd></div><div><dt>ถ้าไม่มีเมฆเลย</dt><dd data-p="clear"></dd></div><div><dt>เป็นแดดตรง ที่เหลือมาจากทั้งฟ้า</dt><dd data-p="part"></dd></div></dl></section>
    <section><h2>แดดแต่ละเดือน</h2><svg class="sun-months" viewBox="0 0 240 84" role="img" aria-label="แดดเฉลี่ยต่อวันในแต่ละเดือน หน่วยกิโลวัตต์ชั่วโมงต่อตารางเมตร">${monthly.map((v, m) => `<g data-month="${m}"><rect class="clear" x="${m * 20 + 2}" width="16" y="${(70 - cloudless[m] * 9).toFixed(1)}" height="${(cloudless[m] * 9).toFixed(1)}" rx="2"/><rect class="real" x="${m * 20 + 2}" width="16" y="${(70 - v * 9).toFixed(1)}" height="${(v * 9).toFixed(1)}" rx="2"/><text x="${m * 20 + 10}" y="81">${MONTHS[m].replaceAll(".", "")}</text></g>`).join("")}</svg>
      <p class="note">${MONTHS[best]} ได้มากที่สุด ${n1(monthly[best])} kWh/ตร.ม. ต่อวัน ${MONTHS[least]} น้อยที่สุด ${n1(monthly[least])} ทั้งที่ดวงอาทิตย์อยู่สูงกว่า เพราะเมฆฝน แท่งจางคือถ้าไม่มีเมฆเลย</p></section>
    <section><h2>จริงแค่ไหน</h2><p class="note">ที่อยู่ของดวงอาทิตย์คำนวณจริง ห่างจากของ NASA/JPL ไม่ถึง 0.01° แรงแดดเป็นค่าเฉลี่ยปี 2016–2025 จาก <a href="https://power.larc.nasa.gov/" target="_blank" rel="noopener">NASA POWER</a> ค่าเดียวทั้งเมือง เงามาจากตารางช่องละ ${cell} ม. ความสูงอาคารส่วนใหญ่เป็นการประเมิน หลังคาคิดเป็นพื้นราบ และมีต้นไม้แค่เท่าที่อยู่ใน OpenStreetMap ใต้ต้นไม้จริงจึงร่มกว่านี้</p></section>`;

  // ---------- the moment
  let t = Date.now(), live = true, playing = false, mode = "shade", ends = daylight(t), date = midnight(t); const input = $("input[type=date]"), hour = $(".sun-hour"), play = $("[data-play]"), minutes = () => (t - midnight(t)) / 6e4;
  // The tab is a switch: on, the shade lies on the map, on whatever page one is (lies). at home: one of this plugin's own views is on, and it has the hand and the light
  let lies = false; const on = () => lies, home = () => String(host.at()).startsWith("sun-"), flip = host.toggle((yes) => {
    lies = yes; credit.hidden = !yes; if (yes) { set(live ? Date.now() : t, live); if (mode !== "shade") heat(); show(); hint(); return; }
    run(false); if (dark) dark.m.visible = false; if (warm) warm.m.visible = false; colours(null); show.done = null; close(); if (home()) host.range(null);
  });
  // The arcs belong to the views of this plugin: over the place one looks at there, also while the shade is off
  const paths = makePaths(host, MONTHS), all = $(".sun-switch input"); all.onchange = () => { paths.on = all.checked; }; host.draw(() => paths.draw());
  function set(ms, now = false) {   // between sunrise and sunset of its day: without the Sun there is no shade
    live = now; if (midnight(ms) !== date) { date = midnight(ms); ends = daylight(ms); if (mode === "day") heat(); } t = Math.max(date + Math.ceil(ends[0] + EDGE) * 6e4, Math.min(date + Math.floor(ends[1] - EDGE) * 6e4, ms)); if (home()) host.time(live ? null : t); shade(); paint();
  }
  function run(yes) { playing = yes; play.textContent = yes ? "หยุด" : "เล่น"; lit(play, yes); if (yes && minutes() > ends[1] - 20) set(date + ends[0] * 6e4); }
  hour.oninput = () => { run(false); set(date + hour.value * 6e4); }; $("[data-now]").onclick = () => { run(false); set(Date.now(), true); }; play.onclick = () => { flip(true); if (!home()) host.go("sun-here"); if (mode !== "shade") choose("shade"); run(!playing); };
  input.onchange = () => { const d = Date.parse(input.value + "T00:00:00+07:00"); if (Number.isFinite(d)) set(d + minutes() * 6e4); };
  function paint() {
    paths.at(t);
    const s = sunAt(t), p = power(nasa, monthOf(t), hourOf(t)), m = monthOf(t); $(".sun-now b").textContent = `${new Date(t).toLocaleDateString("th-TH", { timeZone: "Asia/Bangkok", day: "numeric", month: "short", year: "numeric" })} ${time(hourOf(t))}`; $(".sun-now span").textContent = `แดดจาก${SIDES[Math.round(s.az / 45) % 8]} สูง ${Math.round(s.alt)}°`;
    hour.min = Math.ceil(ends[0] + EDGE); hour.max = Math.floor(ends[1] - EDGE); hour.value = Math.round(minutes()); hour.setAttribute("aria-valuetext", time(hourOf(t))); $(".sun-ends").children[0].textContent = `ขึ้น ${time(ends[0] / 60)}`; $(".sun-ends").children[1].textContent = `ตก ${time(ends[1] / 60)}`;
    const iso = new Date(t + 7 * 36e5).toISOString().slice(0, 10); if (document.activeElement !== input && input.value !== iso) input.value = iso; lit($("[data-now]"), live);
    $("[data-p=flat]").textContent = `${n0(p.flat)} W/ตร.ม.`; $("[data-p=clear]").textContent = `${n0(p.clear)} W/ตร.ม.`; $("[data-p=part]").textContent = p.flat > 5 ? `${Math.round(100 * Math.max(0, 1 - p.sky / p.flat))}%` : "–";
    for (const g of page.querySelectorAll(".sun-months g")) g.classList.toggle("on", +g.dataset.month === m); for (const b of page.querySelectorAll("[data-mode]")) lit(b, b.dataset.mode === mode);
  }

  // ---------- the worker: made when somebody first looks
  let helper = null, ids = 0, making = null, wrong = ""; const waiting = new Map(), say = (text) => { $(".sun-say").textContent = text; };
  const ask = (what, data = {}, give = [], part) => new Promise((ok, no) => { const id = ++ids; waiting.set(id, { ok, no, part }); helper.postMessage({ id, what, ...data }, give); });
  const houses = () => new Promise((ok) => { const look = () => (map.houses ? ok(map.houses) : host.alive() && host.later(250, look)); look(); });
  const bring = () => (making ??= (async () => {
    const task = host.busy("กำลังวัดความสูงของตึก"); try { const [bytes, h] = await Promise.all([host.file("engine.wasm", "arrayBuffer"), houses()]); if (!host.alive()) return;
    const address = URL.createObjectURL(new Blob([`(${work})(self, ${wasmShade})`], { type: "text/javascript" })); helper = new Worker(address); URL.revokeObjectURL(address);
    helper.onmessage = ({ data: m }) => { const w = waiting.get(m.id); if (!w) return; if (m.done !== undefined) return w.part?.(m.done); waiting.delete(m.id); if (m.wrong) w.no(new Error(m.wrong)); else w.ok(m); }; helper.onerror = (e) => { for (const w of waiting.values()) w.no(new Error(e.message)); waiting.clear(); };
    const ground = host.ask("ground"), N = 181, step = 500, land = ground ? { x0: -45000, z0: -45000, step, n: N, h: Float32Array.from({ length: N * N }, (_, k) => ground.heightAt((k % N) * step - 45000, Math.floor(k / N) * step - 45000)) } : null;   // the mountains, for their shadow
    const trees = Float32Array.from(map.city.trees.flatMap(([x, z]) => [x, z, 4.6, 11])), r = await ask("make", { wasm: bytes, cols, rows, cell, X0, Z0, land, trees, start: h.start, xz: h.xz, height: h.height }); return r; } finally { task.done(); }
  })().catch((e) => { wrong = String(e.message || e); making = null; say("คำนวณเงาไม่ได้: " + wrong); throw e; }));

  // ---------- what lies on the map: one picture for the shade, one for the light of a day or a year
  const plane = () => { const g = new THREE.PlaneGeometry(cols * cell, rows * cell).rotateX(-Math.PI / 2).translate(X0 + (cols * cell) / 2, 0, Z0 + (rows * cell) / 2), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - X0) / (cols * cell), (p.getZ(i) - Z0) / (rows * cell)); return g; };
  const sheet = (format, colour, opacity, of) => { const x = new THREE.DataTexture(null, cols, rows, format, THREE.UnsignedByteType); x.magFilter = x.minFilter = THREE.LinearFilter; x.unpackAlignment = 1; const m = host.painted(plane(), colour, 6.5); Object.assign(m.material, { [of]: x, opacity, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }); m.visible = false; return { m, x }; };   // not "transparent": three.js would draw it over the houses
  let dark = null, warm = null, spare = null, busy = false, again = false, undo = null, restAt = 0, late = null;
  const ramp = new Uint8Array(1024); { const c = new THREE.Color(), a = HEAT.map(([k, x]) => [k, new THREE.Color(x)]); for (let i = 0; i < 256; i++) { const v = i / 255; let k = 1; while (k < a.length - 1 && v > a[k][0]) k++; c.copy(a[k - 1][1]).lerp(a[k][1], (v - a[k - 1][0]) / (a[k][0] - a[k - 1][0])); const s = c.clone().convertLinearToSRGB(); ramp.set([s.r * 255, s.g * 255, s.b * 255, 255], i * 4); } }
  $(".sun-key i").style.background = `linear-gradient(90deg,${HEAT.map(([k, c]) => `#${c.toString(16).padStart(6, "0")} ${k * 100}%`).join(",")})`;
  function colours(fn) { undo?.(); undo = fn ? map.tint(fn) : null; }
  async function shade() {   // the shadows at t. While one is worked out the next one waits, and only the newest counts
    if (mode !== "shade" || !on()) return; if (busy) { again = true; return; } busy = true;
    try {
      await bring(); if (!host.alive() || mode !== "shade" || !on()) return; const s = sunAt(t); if (home()) light(s); const give = spare ? [spare] : [], r = await ask("shadow", { az: s.az, alt: Math.max(0.3, s.alt), buffer: spare }, give); spare = null; if (!host.alive()) return;
      dark ??= sheet(THREE.RGFormat, 0x0c1a33, 0.56, "alphaMap"); const old = dark.x.image.data; dark.x.image = { data: new Uint8Array(r.buffer), width: cols, height: rows }; dark.x.needsUpdate = true; if (old) host.later(60, () => { spare = old.buffer; });   // when the card has the new one the old one is written again
      show(); late = new Uint8Array(r.roofs); restAt = performance.now() + (playing ? 0 : 160);
    } catch (e) { if (!wrong) console.warn("shade", e); } finally { busy = false; if (again) { again = false; shade(); } }
  }
  const light = (s) => { const a = (s.az * Math.PI) / 180, h = (Math.max(4, s.alt) * Math.PI) / 180; host.range({ sun: [Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h), 0.9 + 1.1 * Math.min(1, s.alt / 25)] }); };   // the walls are lit from there too
  async function heat() {   // the light of the day, or of the year
    const kind = mode, key = kind + (kind === "day" ? date : ""); if (kind === "shade") return; if (heat.key === key) { show(); return tell(); } heat.want = key; if (heat.busy) return; heat.busy = true; let task = null;
    try {
      await bring(); while (heat.want && host.alive()) {
        const at = heat.want; heat.want = null; const year = at === "year", all = year ? yearOf(nasa, new Date(t).getUTCFullYear()) : [dayOf(nasa, date)], steps = all.flatMap((d) => d.steps), sky = all.reduce((s, d) => s + d.sky, 0); task = host.busy(year ? "กำลังรวมแดดทั้งปี" : "กำลังรวมแดดทั้งวัน"); say("");
        const t0 = performance.now(), r = await ask("energy", { steps, sky, ramp }, [], (p) => task.part(p, `${n1((steps.length * cols * rows) / 1e9)} พันล้านช่อง`)); task.done(); if (!host.alive()) return; if (heat.want) continue;
        warm ??= sheet(THREE.RGBAFormat, 0xffffff, 0.8, "map"); warm.x.colorSpace = THREE.SRGBColorSpace; warm.x.image = { data: new Uint8Array(r.buffer), width: cols, height: rows }; warm.x.needsUpdate = true; heat.key = at; heat.got = { ...r, roofs: new Float32Array(r.roofs), year, ms: performance.now() - t0, steps: steps.length }; show(); tell();
      }
    } catch (e) { say("คำนวณไม่ได้: " + (e.message || e)); } finally { heat.busy = false; task?.done(); }
  }
  function tell() { const g = heat.got; if (!g) return; const k = 1000, per = g.year ? "ต่อปี" : "ต่อวัน"; $(".sun-top").textContent = `${g.year ? n0(g.open / k) : n1(g.open / k)} kWh/ตร.ม. ${per}`; say(`หลังคาในแผนที่รวม ${n1(g.area / 1e6)} ตร.กม. ได้แดดเฉลี่ย ${g.year ? n0(g.roof / k) : n2(g.roof / k)} kWh/ตร.ม. ${per} คือ ${Math.round((100 * g.roof) / g.open)}% ของที่โล่ง · คำนวณ ${n1((g.steps * cols * rows) / 1e9)} พันล้านช่องใน ${n1(g.ms / k)} วินาที`); }
  function show() {
    const here = on(), hot = here && mode !== "shade"; if (dark) dark.m.visible = here && mode === "shade"; if (warm) warm.m.visible = hot && Boolean(heat.key); $(".sun-key").hidden = mode === "shade" || !heat.got;
    if (!here) return colours(null); if (hot && heat.got && show.done !== heat.got) { show.done = heat.got; const { roofs, open } = heat.got, c = HEAT.map(([k, x]) => [k, new THREE.Color(x)]); colours((i, out) => { const v = Math.min(1, roofs[i] / open); let k = 1; while (k < c.length - 1 && v > c[k][0]) k++; out.copy(c[k - 1][1]).lerp(c[k][1], (v - c[k - 1][0]) / (c[k][0] - c[k - 1][0])); }); }
  }
  function choose(m) { mode = m; flip(true); run(false); show.done = null; colours(null); if (m === "shade") { say(""); shade(); } else { if (home()) host.range(null); heat(); } show();   // the light of the picture: that of the hour for the shadows, the usual one for the colours
     paint(); hint(); if (!home()) host.go("sun-here"); if (spot) look(spot.x, spot.z); }
  for (const b of page.querySelectorAll("[data-mode]")) b.onclick = () => choose(b.dataset.mode);

  // ---------- one place: what stands there and what it gets
  layer.innerHTML = '<div id="sun-card" hidden role="region" aria-label="แดดของจุดที่แตะ"><button class="sun-close" aria-label="ปิด"><i data-icon="x"></i></button><b></b><p class="sun-what"></p><dl></dl><svg class="sun-bars" viewBox="0 0 240 58" aria-hidden="true"></svg><p class="sun-cell"></p></div>'; host.fill(layer, { x: X }); const card = layer.querySelector("#sun-card"); let spot = null;
  const pin = new THREE.Mesh(new THREE.RingGeometry(5, 8, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2b7de9, side: THREE.DoubleSide, depthTest: false, fog: false })); pin.renderOrder = 5; pin.visible = false; host.group.add(pin);
  new ResizeObserver(() => { if (spot && !card.hidden) host.cover(card.offsetHeight / 2); }).observe(card);   // the panel was folded, or the screen was turned: the card is another size
  const close = () => { spot = null; card.hidden = true; pin.visible = false; host.cover(0); hint(); }; card.querySelector(".sun-close").onclick = close;
  async function look(x, z, ray) {
    await bring(); const today = dayOf(nasa, date), year = yearOf(nasa, new Date(t).getUTCFullYear()), r = await ask("spot", { x, z, ray, days: [today, ...year] }); if (!host.alive() || !home() || !on()) return; if (r.outside) return close();
    const [d, ...m] = r.days, open = year.map((y) => y.sky + y.steps.reduce((a, b) => a + b[2], 0)), all = m.reduce((a, b) => a + b.wh, 0), full = open.reduce((a, b) => a + b), roof = r.high > 2; spot = { x: r.x, z: r.z }; pin.position.set(r.x, r.high + 0.6, r.z); pin.visible = true;
    card.hidden = false; card.children[1].textContent = roof ? `หลังคา สูง ${n1(r.high)} ม.` : "พื้น"; card.querySelector(".sun-what").textContent = `ได้แดด ${Math.round((100 * all) / full)}% ของที่โล่งตลอดปี`;
    card.querySelector("dl").innerHTML = `<div><dt>แดดตรงวันนั้น</dt><dd>${Math.floor(d.min / 60)} ชม. ${Math.round(d.min % 60)} น.</dd></div><div><dt>วันนั้น kWh/ตร.ม.</dt><dd>${n2(d.wh / 1000)}</dd></div><div><dt>ทั้งปี kWh/ตร.ม.</dt><dd>${n0(all / 1000)}</dd></div>`;
    const top = Math.max(...open.map((v, i) => v / year[i].flat)) && Math.max(...monthly); card.querySelector(".sun-bars").innerHTML = m.map((v, i) => { const share = v.wh / open[i], h = monthly[i] * share * (44 / top), f = monthly[i] * (44 / top); return `<rect class="clear" x="${i * 20 + 2}" width="16" y="${(46 - f).toFixed(1)}" height="${f.toFixed(1)}" rx="2"/><rect class="real${i === monthOf(t) ? " on" : ""}" x="${i * 20 + 2}" width="16" y="${(46 - h).toFixed(1)}" height="${h.toFixed(1)}" rx="2"/><text x="${i * 20 + 10}" y="56">${MONTHS[i].replaceAll(".", "")}</text>`; }).join("");
    card.querySelector(".sun-cell").textContent = roof ? `แผงโซลาร์ 1 kWp วางราบตรงนี้ ผลิตได้ราว ${n0((all / 1000) * YIELD)} หน่วยต่อปี (ประมาณ)` : ""; hint(); host.cover(card.offsetHeight / 2);   // the picture moves up, so that the place is not under the card
  }
  const beam = new THREE.Raycaster(), at = new THREE.Vector2();
  host.pick((x, y, click) => { if (!home() || !on() || !click) return false; const r = canvas.getBoundingClientRect(); beam.setFromCamera(at.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), camera); if (beam.ray.direction.y > -0.02) return false; look(0, 0, [...beam.ray.origin.toArray(), ...beam.ray.direction.toArray()]).catch(() => {}); return true; });

  // ---------- views, and every frame
  const credit = host.credit(' · แดด <a href="https://power.larc.nasa.gov/" target="_blank" rel="noopener">NASA POWER</a>');   // only while one looks at it: the line is long enough
  function hint() { host.hint(home() && !spot ? (on() ? "แตะหลังคาหรือถนนเพื่อดูว่าตรงนั้นได้แดดเท่าไร" : "ปิดเงาอยู่ แตะ “แดดและเงา” อีกทีเพื่อเปิด") : ""); }
  const leave = (to) => { paths.here = String(to).startsWith("sun-"); if (String(to).startsWith("sun-")) return; run(false); close(); host.range(null); };   // the shade itself stays until it is switched off
  const outside = () => { const p = camera.position, q = host.controls.target; return p.distanceTo(q) > 9000 || q.x < X0 || q.x > X1 || q.z < Z0 || q.z > Z1; };   // too far to see any shade
  for (const [id, name, icon, x, z, far] of [["sun-here", "ตรงนี้", MapPin, -1750, -760, 1], ["sun-nimman", "นิมมาน", Building2, -1750, -760, 1], ["sun-old", "เมืองเก่า", Castle, 0, 100, 1.5], ["sun-all", "ทั้งเมือง", Whole, map.CX, map.CZ + 200, 7.2]]) host.view({ id, name, icon, leave, enter(from) { const q = host.controls.target; if (id === "sun-here" && !outside()) paths.place(q.x, q.z, Math.max(60, (0.3 * camera.position.distanceTo(q)) / host.wide())); else paths.place(x, z, 430 * far); paths.here = true; if (id !== "sun-here" || outside()) host.fly({ pos: new THREE.Vector3(x + 420 * far * host.wide(), 950 * far * host.wide(), z + 980 * far * host.wide()), target: new THREE.Vector3(x, 0, z) }); if (!String(from).startsWith("sun-")) { flip(true); set(live ? Date.now() : t, live); if (mode !== "shade") host.range(null); } hint(); } });
  host.step((dt) => {
    if (!on()) return; if (playing && home()) { const m = minutes() + dt * 45; if (m >= ends[1] - EDGE) { set(date + (ends[1] - EDGE) * 6e4); run(false); } else set(date + m * 6e4); }
    if (late && restAt && performance.now() > restAt && mode === "shade" && !playing) { const roofs = late; late = null; restAt = 0; colours((i, c) => { if (roofs[i]) c.multiplyScalar(0.5); }); }   // the houses that stand in the shade of others, when the Sun stands still
  });
  host.every(20000, () => { if (live && on()) set(Date.now(), true); }); host.listen(window, "keydown", (e) => { if (e.key === "Escape" && !e.defaultPrevented && home() && spot) { close(); hint(); } });
  host.fact("จริง", "ทิศและความยาวของเงา"); host.fact("ประมาณ", "แรงแดด เฉลี่ยสิบปี (NASA)");
  credit.hidden = true; paint();
  Object.assign(host.expose, { paths, ask, bring, set, choose, look, run, cols, rows, cell, nasa }); Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get t() { return t; }, get mode() { return mode; }, get got() { return heat.got; }, get spot() { return spot; }, get busy() { return busy || heat.busy; }, get wrong() { return wrong; }, get ends() { return ends; } }));
  return () => { helper?.terminate(); colours(null); dark?.x.dispose(); warm?.x.dispose(); };
}
