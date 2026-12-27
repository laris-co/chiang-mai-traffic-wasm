// ⌘K (Ctrl K): find one of the aircraft that fly now, by call sign, flight number, airline, type or registration.
import { airlineOf } from "./airlines.js";
import { places } from "./way.js";

const plain = (s) => String(s ?? "").toUpperCase().replace(/[\s-]+/g, "");
// The same keys on the Thai keyboard (Kedmanee) and on the English one: "TG102" typed with the Thai layout on is found too
const THAI = "ๅ/-ภถุึคตจขชๆไำพะัีรนยบลฟหกดเ้่าสวงผปแอิืทมใฝ", LATIN = "1234567890-=qwertyuiop[]asdfghjkl;'zxcvbnm,./";
const otherKeys = (s) => [...s].map((c) => { const i = THAI.indexOf(c); return i < 0 ? c : LATIN[i]; }).join("");

// How well an aircraft fits what was typed: 0 not at all, more is better
export function fits(a, typed) {
  const q = plain(typed); if (!q) return 1;
  const call = plain(a.call), line = airlineOf(call), number = line?.[0] ? line[0] + call.slice(3) : "", names = line ? [plain(line[1]), plain(line[2])] : [];
  const ends = a.way ? [[a.way.to, 3], [a.way.from, 0]] : [];   // where it goes to counts a little more than where it comes from
  let best = 0;
  for (const t of new Set([q, plain(otherKeys(typed))])) {
    if (!t) continue;
    for (const c of [call, number]) if (c) best = Math.max(best, c === t ? 100 : c.startsWith(t) ? 80 : t.length > 1 && c.includes(t) ? 60 : 0);
    if (names.some((n) => n.startsWith(t))) best = Math.max(best, 50); else if (t.length > 1 && names.some((n) => n.includes(t))) best = Math.max(best, 45);
    for (const c of [plain(a.reg), plain(a.type), plain(a.id)]) if (c) best = Math.max(best, c === t ? 70 : c.startsWith(t) ? 40 : t.length > 2 && c.includes(t) ? 30 : 0);
    for (const [s, more] of ends) { if (plain(s.iata) === t || plain(s.icao) === t) best = Math.max(best, 75 + more); else if (t.length > 1 && [s.th, s.city].some((n) => plain(n).includes(t))) best = Math.max(best, 52 + more); }
  }
  return best;
}

export function makeFinder({ $, sky, take, host, buttons }) {   // take(aircraft, inside): fly with it, inside = in its cockpit
  const box = $("#sky-find"), input = $("#sky-find-q"), list = $("#sky-find-list"), more = $("#sky-find-more");
  let shown = [], chosen = 0, clock = null;
  const pick = (i, inside) => { const a = shown[i]; if (!a) return; close(); take(a, inside); };
  function fill() {
    const q = input.value, keep = shown[chosen]?.id, all = [...sky.planes.values()].map((a) => [a, fits(a, q), sky.km(a)]).filter((r) => r[1]).sort((p, r) => r[1] - p[1] || p[2] - r[2]);
    shown = all.slice(0, 40).map((r) => r[0]); chosen = Math.max(0, shown.findIndex((a) => a.id === keep));
    while (list.children.length < shown.length) {
      const li = document.createElement("li"), i = list.children.length; li.id = "sky-find-" + i; li.setAttribute("role", "option"); li.innerHTML = "<b></b><i></i><span></span>";
      li.onclick = (e) => pick(i, e.shiftKey); li.onpointermove = () => { if (chosen !== i) { chosen = i; mark(); } }; list.append(li);
    }
    [...list.children].forEach((li, i) => {
      const a = shown[i]; li.hidden = !a; if (!a) return; const line = airlineOf(plain(a.call));
      li.children[0].textContent = a.call || a.reg || a.id.toUpperCase(); li.children[1].textContent = `${Math.round(sky.km(a))} กม.`; li.children[2].textContent = [places(a), line?.[1], a.reg, sky.facts(a)].filter(Boolean).join(" · ");
    });
    const word = plain(/[\u0e00-\u0e7f]/.test(q) ? otherKeys(q) : q), flight = /^[A-Z0-9]{2,3}\d{1,4}[A-Z]{0,2}$/.test(word);   // looks like a flight number: it may be flying somewhere else
    more.hidden = !((sky.late && !shown.length) || (q.trim() && (flight || !shown.length))); $("#sky-find-none").hidden = shown.length > 0; $("#sky-find-none").textContent = sky.late ? "ยังไม่ได้ข้อมูลล่าสุด จึงบอกไม่ได้ว่าลำนี้อยู่ที่ไหน" : "ไม่มีลำนี้ในรัศมี 460 กม. ตอนนี้"; $("#sky-find-out").hidden = !flight;
    if (flight) { $("#sky-find-out").href = "https://www.flightradar24.com/" + encodeURIComponent(word); $("#sky-find-out").firstChild.textContent = `หา ${word} ใน Flightradar24`; }
    mark();
  }
  function mark() { [...list.children].forEach((li, i) => li.setAttribute("aria-selected", String(i === chosen))); input.setAttribute("aria-activedescendant", shown.length ? "sky-find-" + chosen : ""); }
  function open() { if (box.open) return; input.value = ""; shown = []; chosen = 0; box.showModal(); fill(); list.scrollTop = 0; input.focus(); clock = host.every(1000, fill); }
  function close() { box.close(); }
  $("#sky-find-x").onclick = close; box.addEventListener("close", () => clock?.());
  box.addEventListener("click", (e) => { if (e.target === box) close(); });   // outside the box
  input.addEventListener("input", () => { shown = []; chosen = 0; fill(); list.scrollTop = 0; });
  input.addEventListener("keydown", (e) => {
    if (e.isComposing) return;
    if (e.key === "Escape") { e.preventDefault(); return close(); }   // a search field would only empty itself
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && shown.length) { e.preventDefault(); chosen = (chosen + step + shown.length) % shown.length; mark(); list.children[chosen].scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter") { e.preventDefault(); if (shown.length) pick(chosen, e.shiftKey); else if (!$("#sky-find-out").hidden) $("#sky-find-out").click(); }
  });
  host.listen(window, "keydown", (e) => { if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.code === "KeyK" || e.key.toLowerCase() === "k")) { e.preventDefault(); if (box.open) close(); else open(); } });   // by the key's place: with a Thai layout its letter is another one
  for (const b of buttons) { b.onclick = open; if (!/Mac|iPhone|iPad/.test(navigator.platform)) b.querySelector("[data-key-k]").textContent = "Ctrl K"; }
  return { open, close, fill, get shown() { return shown; } };
}
