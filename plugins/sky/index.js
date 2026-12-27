// The live sky: the aircraft that really fly around Chiang Mai now. The server's part (server.ts) asks adsb.lol, or a receiver of
// your own, and gives sky.json; this file asks for that, hands the reports to the aircraft on the map (aircraft.js), and puts
// the page, the card, the search and the cockpit together.
import * as THREE from "three";
import { Radar, Search, X, Eye, LocateFixed, Plane, Armchair, ArrowUpRight, ChevronDown } from "lucide";
import { jsSky, wasmSky } from "./engine.js";
import { makeAircraft } from "./aircraft.js";
import { makeCockpit } from "./cockpit.js";
import { makeHud } from "./hud.js";
import { makeFinder } from "./find.js";
import { makeCard } from "./card.js";
import { places } from "./way.js";

const WIDE = { far: 3e6, fog: [2.9e6, 3e6], max: 1.2e6, near: 4000 }, SEAT = { ...WIDE, fog: [12000, 160000] };   // the sky is far bigger than the city: no haze from up there, some from the cockpit
const ROWS = 14, commas = (n) => Math.round(n).toLocaleString("en-US");

export default async function sky(host) {
  host.missing("กำลังถามหาเครื่องบิน…");   // the page comes when the first answer is there; without a server that knows the sky, never
  const { page, layer, camera, controls, canvas, stage } = host, $ = (s) => page.querySelector(s) || layer.querySelector(s);
  const engine = host.param("engine") === "js" ? jsSky() : await host.file("engine.wasm", "arrayBuffer").then(wasmSky).catch(() => jsSky());

  page.innerHTML = `
    <header><h1>เครื่องบินจริงตอนนี้</h1><p class="lead" id="sky-note"></p></header>
    <button class="sky-find" data-find><i data-icon="search"></i>ค้นหาเที่ยวบิน<kbd data-key-k>⌘K</kbd></button>
    <ul id="sky-list">${"<li hidden><button><b></b><i></i><em></em><span></span></button></li>".repeat(ROWS)}</ul>
    <p class="note">จาก <span id="sky-from"></span> ลำที่ไม่มีสถานีรับจะไม่เห็น ระหว่างรายงานสองครั้ง engine คำนวณตำแหน่งต่อให้ ต้นทางและปลายทางค้นจากรหัสเที่ยวบินในรายการของ <a href="https://github.com/vradarserver/standing-data" target="_blank" rel="noopener">Virtual Radar Server</a> อาจไม่ตรงกับวันนี้ ห้ามใช้เดินอากาศ</p>`;
  layer.innerHTML = `
    <canvas id="sky-glass" aria-hidden="true"></canvas>
    <section id="sky-card" tabindex="-1" aria-label="เที่ยวบินที่เลือก" hidden>
      <header><b id="sky-card-sign" aria-hidden="true"></b><p id="sky-card-line"></p><h2 id="sky-card-name"></h2></header>
      <div id="sky-card-route" role="img" hidden><p id="sky-card-from"><b></b><span></span></p><p class="way"><span id="sky-card-left"></span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0-.9-.8-1.6-1.9-1.6h-5L9.600 3H7.700l2.300 7.400H5.400L3.700 8.200H2.200l1 3.800-1 3.800h1.500l1.700-2.200H10L7.700 21h1.900l4.500-7.400h5c1.100 0 1.900-.7 1.900-1.600z"/></svg></i></p><p id="sky-card-to"><b></b><span></span></p></div>
      <figure id="sky-card-photo" hidden><img alt="" referrerpolicy="no-referrer"><figcaption>ภาพ <bdi></bdi> · <a target="_blank" rel="license noopener"></a> · <a target="_blank" rel="noopener"></a></figcaption></figure>
      <p id="sky-card-plane"><span id="sky-card-type"></span> <b id="sky-card-reg"></b></p>
      <dl id="sky-card-facts"></dl>
      <div class="seg" role="group" aria-label="ดูลำนี้แบบไหน"><button data-mode="map"><i data-icon="eye"></i>ดู</button><button data-mode="track"><i data-icon="track"></i>ตาม</button><button data-mode="out"><i data-icon="plane"></i>ข้างเครื่อง</button><button data-mode="in"><i data-icon="seat"></i>ห้องนักบิน</button></div>
      <p id="sky-card-foot"><span id="sky-card-old"></span><a id="sky-fr24" target="_blank" rel="noopener noreferrer">Flightradar24<i data-icon="out"></i></a></p>
      <button id="sky-card-more" aria-expanded="false" aria-controls="sky-card-facts">ตัวเลข<i data-icon="down"></i></button>
      <button id="sky-card-close" aria-label="ปิดการ์ด" title="ปิด (Esc)"><span>ออก</span><i data-icon="x"></i></button>
    </section>
    <dialog id="sky-find" aria-label="ค้นหาเที่ยวบิน">
      <label><i data-icon="search"></i><input id="sky-find-q" type="search" placeholder="TG102, ภูเก็ต, แอร์เอเชีย, A320" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-label="ค้นหาเที่ยวบิน" aria-expanded="true" aria-controls="sky-find-list"><button id="sky-find-x" type="button" aria-label="ปิดการค้นหา"><i data-icon="x"></i></button></label>
      <ul id="sky-find-list" role="listbox" aria-label="เครื่องบินที่บินอยู่ตอนนี้"></ul>
      <p id="sky-find-more" hidden><span id="sky-find-none">ไม่มีลำนี้ในรัศมี 460 กม. ตอนนี้</span> <a id="sky-find-out" target="_blank" rel="noopener noreferrer">Flightradar24<i data-icon="out"></i></a></p>
      <p class="keys"><kbd>↑</kbd><kbd>↓</kbd> เลือก <kbd>Enter</kbd> ดูลำนี้ <kbd>Shift</kbd><kbd>Enter</kbd> เข้าห้องนักบิน <kbd>Esc</kbd> ปิด</p>
    </dialog>`;
  const pictures = { search: Search, x: X, down: ChevronDown, eye: Eye, track: LocateFixed, plane: Plane, seat: Armchair, out: ArrowUpRight }; host.fill(page, pictures); host.fill(layer, pictures);
  const credit = host.credit(""); let from = "";
  const LINKS = { "adsb.lol": '<a href="https://www.adsb.lol/" target="_blank" rel="noopener">adsb.lol</a>', "adsb.fi": '<a href="https://adsb.fi/" target="_blank" rel="noopener">adsb.fi</a>' };
  const name = (all) => { from = String(all); const html = all.map((n) => LINKS[n] || "เสารับสัญญาณของเราเอง").join(" และ "); credit.innerHTML = html && " · เครื่องบิน " + html; $("#sky-from").innerHTML = html || "–"; };   // whoever sent the reports is named

  // ---------- the aircraft, and which one is picked. how: map = the wide picture goes along with it, track = from nearer, out = beside it, in = in its cockpit
  let how = "map", before = "map", okAt = null, lost = "", byKey = null;   // lost: whose signal ended just now; byKey: the row the keyboard came from
  const air = makeAircraft({ host, engine, onGone: (a) => { lost = `${a.call || a.reg || a.id.toUpperCase()} ไม่ส่งสัญญาณแล้ว`; host.later(8000, () => { lost = ""; hint(); }); if (mine()) host.go("radar"); refresh(); } });
  const mine = () => ["radar", "with", "seat"].includes(host.at());
  // One that stands or rolls at the airport shows its cockpit for a moment ("peek"), then the camera comes out by itself and one sees the whole aircraft;
  // with one that flies the wide picture goes along. A tap on the chosen one sits down in it, and a tap in there comes out again.
  // before: where one was before one sat down, and where the way out leads; at the airport that is beside it
  let peek = null, told = false;   // peek: ends the moment in the cockpit by staying. told: the hint how to get in again has been seen
  const stay = () => { peek?.(); peek = null; };
  function choose(a, next = a.ground ? "peek" : "map") {
    const short = next === "peek", other = a !== air.lead; if (short) next = "in"; stay();
    if (next === "in" && how !== "in") { before = !other && how !== "map" ? how : a.ground ? "out" : "map"; air.hold(); } air.choose(a); how = next; host.go(next === "in" ? "seat" : "with", a);
    if (short) { const since = performance.now(); peek = host.every(100, () => { const ms = performance.now() - since; if (ms < 2200 || (!cockpit?.whole && ms < 6000)) return; stay(); if (host.at() === "seat" && air.lead === a) setHow("out"); }); }   // counted from when the cockpit is there: the first time it has to be fetched
    refresh();
    if ((other || next === "in") && host.panel().side === "below") host.panel("fold");   // on an upright screen the card and the list leave no room for the map
  }
  function setHow(next) { if (air.lead) choose(air.lead, next); }
  const out = () => (how === "in" ? setHow(before) : drop());   // the cross: out of the cockpit first, then the card goes
  function drop() {   // the card goes; the picture stays where it is, unless that was beside an aircraft, where there is nothing else to see
    const stay = air.high; air.leave(); how = "map"; if (host.at() !== "radar" || !stay) host.go("radar", null, stay); refresh();
    if (byKey) rows.find((b) => b.dataset.id === byKey)?.focus(); byKey = null;
  }
  const wake = () => { if (!first && asleep) { cancel?.(); ask(); } };   // somebody looks at the sky again
  const leave = (to) => { if (!["radar", "with", "seat"].includes(to)) { air.leave(); how = "map"; host.range(null); host.cover(0); refresh(); } };

  const NORTH = () => ({ pos: new THREE.Vector3(0, 370000 * host.wide(), 300000 * host.wide()), target: new THREE.Vector3(0, 0, 15000) });
  host.view({ id: "radar", name: "เรดาร์", icon: Radar, leave, touch: () => air.stay(),
    enter(from, a, stay) { wake(); host.range(WIDE); if (air.lead) air.leave(); how = "map"; if (!stay) host.fly(NORTH()); refresh(); } });
  host.view({ id: "with", hidden: true, under: "radar", leave, touch: () => air.stay(), enter() { wake(); host.range(WIDE); air.join(how); }, move: (real) => air.follow(real) });
  // in the cockpit: made when somebody first sits down
  let cockpit = null, hud = null, hushed = 0;
  host.view({ id: "seat", hidden: true, under: "radar",
    enter() { hud ||= makeHud($("#sky-glass"), engine); cockpit ||= makeCockpit({ engine, hud, file: () => host.file("cockpit.glb", "arrayBuffer", "กำลังเปิดห้องนักบิน"), alive: host.alive }); cockpit.ahead(); host.range(SEAT); camera.fov = 62; camera.updateProjectionMatrix(); hurry(true); hushed = 0; host.later(6000, () => { hushed = 1; hint(); }); },
    leave(to) {
      stay(); camera.fov = 40; camera.updateProjectionMatrix(); hud.clear(); hurry(false);
      if (air.lead) { controls.target.fromArray(engine.POS, air.lead.slot * 3); if (how !== "out") camera.position.y += 60; }   // out of the seat: look at the aircraft again. To its side the camera glides from the seat
      leave(to);
    },
    move() { if (!air.lead) return false; cockpit.place(camera, air.flight()); return true; },
    drag: (dx, dy) => { if (peek) { stay(); hint(); } cockpit.look(dx * 0.003, dy * 0.003); } });   // whoever looks round wants to stay
  host.view("city");
  const planeAt = (x, y) => (mine() && air.named(x, y)) || air.pick(x, y, canvas.getBoundingClientRect(), mine() ? 26 : 14);
  host.pick((x, y, click) => {
    const a = planeAt(x, y), at = host.at(); if (!a) { if (at !== "seat") return false; if (click) out(); return true; }   // in the cockpit, on nothing: out
    if (click) { if (a === air.lead) told = true; choose(a, a === air.lead ? (how === "in" ? before : "in") : at === "seat" || (at === "with" && how === "track") ? how : undefined); } return true;
  });

  // ---------- the card, the search, the list
  const card = makeCard({ $: (s) => layer.querySelector(s), mode: setHow, close: out, more: tellMore });
  const showCard = () => { const a = mine() ? air.lead : null; card.show(a, how, a ? air.km(a) : 0, a ? air.flight().old : 0, a && host.ask("ground") ? a.over : null); };
  const finder = makeFinder({ $: (s) => layer.querySelector(s), sky: { planes: air.planes, km: air.km, facts: air.facts, get late() { return late(); } }, take: (a, inside) => { choose(a, inside ? "in" : undefined); $("#sky-card").focus({ preventScroll: true }); }, host, buttons: page.querySelectorAll("[data-find]") });
  // What the aircraft does not say itself: what it looks like
  function tellMore(a, fill) {
    if (a.reg) import("./photo.js").then(({ photoOf }) => photoOf(a)).then((photo) => { if (photo) fill({ photo }); }).catch(() => {});
  }
  const rows = [...page.querySelectorAll("#sky-list button")];
  for (const b of rows) b.onclick = (e) => { const a = air.planes.get(b.dataset.id); if (!a) return; choose(a); if (e.detail === 0) { byKey = a.id; $("#sky-card").focus({ preventScroll: true }); } };   // detail 0: pressed with the keyboard. The card is somewhere else on the page, so go there
  function list() {
    const all = [...air.planes.values()].sort((a, b) => air.km(a) - air.km(b)), old = okAt === null ? 0 : (performance.now() - okAt) / 1000;
    $("#sky-note").textContent = okAt === null ? "ยังไม่ได้ข้อมูลเครื่องบิน" : late() ? `ข้อมูลล่าสุดเมื่อ ${Math.round(old / 60)} นาทีก่อน ตำแหน่งตอนนี้คำนวณต่อจากนั้น` : `${all.length} ลำในรัศมี 460 กม. · ข้อมูลเมื่อ ${Math.round(old)} วินาทีก่อน`;
    rows.forEach((b, i) => { const a = all[i]; b.parentNode.hidden = !a; if (!a) return; b.dataset.id = a.id; b.classList.toggle("on", a === air.lead); if (a === air.lead) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); b.children[0].textContent = a.call || a.reg || a.id.toUpperCase(); b.children[1].textContent = `${commas(air.km(a))} กม.`; b.children[2].textContent = places(a); b.children[2].hidden = !a.way; b.children[3].textContent = air.facts(a); });
  }
  const late = () => okAt === null || performance.now() - okAt > 90000;   // the source is silent: what one sees is worked out from the last reports
  const hint = () => host.hint(lost || (host.at() === "seat" ? (peek ? "แวบดูห้องนักบิน ลากเพื่ออยู่ต่อ" : hushed ? "" : "ลากเพื่อมองรอบ แตะหนึ่งทีเพื่อออก") : how === "out" && air.lead && !told ? "แตะเครื่องบินอีกทีเพื่อเข้าห้องนักบิน" : air.lead || !air.planes.size ? "" : "แตะเครื่องบินลำไหนก็ได้เพื่อดูข้อมูล"));
  function refresh() { const seat = host.at() === "seat"; layer.classList.toggle("seat", seat); $("#sky-card-close").setAttribute("aria-label", seat ? "ออกจากห้องนักบิน" : "ปิดการ์ด"); showCard(); hint(); list(); }
  host.every(1000, () => { air.park(); list(); }); host.every(500, showCard);
  host.listen(window, "keydown", (e) => { if (e.key !== "Escape" || e.defaultPrevented || $("#sky-find").open || !mine() || !air.lead) return; if (how !== "in" && how !== "map") setHow("map"); else out(); });   // one step back

  // ---------- every frame
  let coverAt = -1e9, seen = "";
  host.step(() => air.step());
  host.draw((now) => {
    const at = host.at(), own = mine(); if (at !== seen) { seen = at; refresh(); }   // whoever changed the view: the card and the hint go along
    air.draw(at === "seat" ? "seat" : own ? "sky" : ""); if (own && at !== "seat") host.range(air.high ? WIDE : SEAT);   // beside an aircraft there is some haze too, or the ground would end in a hard line
    if (at === "seat" && air.lead) { cockpit.show(camera, { ...air.flight(), over: host.ask("ground") ? air.lead.over : null }, now); host.over(cockpit.scene, cockpit.eye); }
    if (now - coverAt > 100) { coverAt = now; const box = $("#sky-card"); host.cover(!own || box.hidden || at === "seat" ? 0 : Math.max(0, stage.getBoundingClientRect().bottom - box.getBoundingClientRect().top) / 2 - 20); }
  });

  // ---------- the reports. The server says when to ask again; from the cockpit it is asked more often, and not at all while nobody looks
  let fast = false, cancel = null, first = true, asleep = false;
  function hurry(on) { if (fast === on) return; fast = on; if (on) { cancel?.(); ask(); } }
  async function ask() {
    if (document.hidden) return document.addEventListener("visibilitychange", () => host.alive() && ask(), { once: true });
    let wait = 15;
    try {
      const r = await fetch(host.url(host.options.feed || "sky.json") + (fast ? "?fast" : ""), { cache: "no-store" });
      if (!host.alive()) return;
      if (first && r.status === 404) { host.missing("หน้านี้ยังแสดงเครื่องบินไม่ได้ เพราะต้องมีเซิร์ฟเวอร์ช่วยรับข้อมูล"); if (location.hash === "#sky") host.open("plugins"); return; }   // a page of plain files, like GitHub Pages
      if (!r.ok) throw new Error("เซิร์ฟเวอร์ตอบ " + r.status); const d = await r.json(); if (!Array.isArray(d.planes)) throw new Error("no list");
      const due = Math.max(2, Math.min(d.next + 0.3, 300)) + 0.5; for (const p of d.planes) air.report(p, due); if (d.old != null) okAt = performance.now() - d.old * 1000; wait = Math.max(d.next + 0.3, mine() || host.ask("sky wanted")?.() ? 0 : 45);   // over the city alone one report in 45 s will do: the questions of a day are few
      if (first) { first = false; host.fact("จริง", "เครื่องบินที่ส่งสัญญาณ ADS-B อยู่ตอนนี้ ตำแหน่ง ความสูง และความเร็ว"); host.fact("ค้นมา", "ต้นทาง ปลายทาง และรูปของเครื่อง จากรหัสเที่ยวบินและทะเบียน อาจไม่ตรงกับวันนี้"); host.ready(); refresh(); }
      if (String(d.sources) !== from) name(d.sources || []);
    } catch (e) { if (!host.alive()) return; if (first) host.missing("ยังไม่ได้ข้อมูลเครื่องบิน กำลังลองใหม่ (" + (e.message || e) + ")"); }
    air.sift(okAt);
    asleep = wait >= 45; cancel?.(); cancel = host.later(Math.max(2, Math.min(wait, 300)) * 1000, ask);
  }
  ask();
  host.give("radar", () => air.high);   // is this the view from far up? The ground may then step back
  host.give("aircraft", { planes: air.planes, position: (a) => engine.POS.subarray(a.slot * 3, a.slot * 3 + 3), pick: (a) => choose(a), rests: air.rests, wake });
  Object.assign(host.expose, { engine, air, finder, card, choose, setHow, planes: air.planes });
  Object.defineProperties(host.expose, Object.getOwnPropertyDescriptors({ get how() { return how; }, get lead() { return air.lead; }, get cockpit() { return cockpit; }, get live() { return okAt !== null; } }));
  return () => { air.end(); host.range(null); host.cover(0); camera.fov = 40; camera.updateProjectionMatrix(); if ($("#sky-find").open) finder.close(); };
}
