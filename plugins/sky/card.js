// The card of the aircraft that was picked: who it is, what it does now, and four ways to go on: only look, follow it on the
// map, fly beside it, sit in its cockpit. What it did not send is left out.
import { airlineOf } from "./airlines.js";
import { away, code as short, left, place } from "./way.js";

const TYPES = {
  A318: "Airbus A318", A319: "Airbus A319", A320: "Airbus A320", A321: "Airbus A321", A19N: "Airbus A319neo", A20N: "Airbus A320neo", A21N: "Airbus A321neo", A332: "Airbus A330-200", A333: "Airbus A330-300", A338: "Airbus A330-800neo", A339: "Airbus A330-900neo", A343: "Airbus A340-300", A346: "Airbus A340-600", A359: "Airbus A350-900", A35K: "Airbus A350-1000", A388: "Airbus A380-800", A306: "Airbus A300-600",
  B737: "Boeing 737-700", B738: "Boeing 737-800", B739: "Boeing 737-900", B38M: "Boeing 737 MAX 8", B39M: "Boeing 737 MAX 9", B734: "Boeing 737-400", B744: "Boeing 747-400", B748: "Boeing 747-8", B752: "Boeing 757-200", B763: "Boeing 767-300", B772: "Boeing 777-200", B77L: "Boeing 777-200LR", B773: "Boeing 777-300", B77W: "Boeing 777-300ER", B788: "Boeing 787-8", B789: "Boeing 787-9", B78X: "Boeing 787-10",
  AT72: "ATR 72", AT75: "ATR 72-500", AT76: "ATR 72-600", AT45: "ATR 42-500", AT46: "ATR 42-600", DH8D: "Dash 8 Q400", E190: "Embraer 190", E195: "Embraer 195", E290: "Embraer 190-E2", E295: "Embraer 195-E2", C919: "COMAC C919", AJ27: "COMAC C909", CRJ9: "CRJ900", C208: "Cessna 208 Caravan", C172: "Cessna 172", DA40: "Diamond DA40", DA42: "Diamond DA42", PC12: "Pilatus PC-12", BE20: "King Air 200", B350: "King Air 350",
  GLF4: "Gulfstream IV", GLF5: "Gulfstream V", GLF6: "Gulfstream G650", GLEX: "Global Express", CL60: "Challenger 600", C56X: "Citation Excel", C130: "C-130 Hercules", C30J: "C-130J Hercules", F16: "F-16", T6: "T-6 Texan II", EC45: "H145", H60: "Black Hawk", MI17: "Mi-17", B412: "Bell 412",
};
const WINDS = ["เหนือ", "ตะวันออกเฉียงเหนือ", "ตะวันออก", "ตะวันออกเฉียงใต้", "ใต้", "ตะวันตกเฉียงใต้", "ตะวันตก", "ตะวันตกเฉียงเหนือ"];
const has = (v) => typeof v === "number" && Number.isFinite(v), n0 = (v) => Math.round(v).toLocaleString("en-US");
export const typeName = (t) => TYPES[t] || t || "ไม่ทราบรุ่น";

const signed = (v, d = 0) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
// The colours airlines fly in, for the little sign with the two letters; no logos
const COLOURS = { THA: "#5a2a82", AIQ: "#e0252b", AXM: "#e0252b", XAX: "#e0252b", TAX: "#e0252b", TVJ: "#d7182a", VJC: "#d7182a", TLM: "#b5121b", NOK: "#f7c600", BKP: "#0b63b3", KMI: "#1e5aa8", MMA: "#c8202f", LAO: "#17448c", HVN: "#0d5c75", SIA: "#1a2c5b", MAS: "#c8102e", CPA: "#00656b", EVA: "#0a6b3d", CAL: "#c4688c", KAL: "#0f6fb5", CES: "#c8202f", CSN: "#0072bc", CCA: "#c8102e", CHH: "#c8102e", AIC: "#c8202f", IGO: "#1b2f8a", UAE: "#c8102e", QTR: "#5c0632", KLM: "#00a1de", AFR: "#0b1f5c", DLH: "#0b1f5c", BAW: "#0a2a66", FDX: "#4d148c", UPS: "#5a3a1c" };
const DARK_TEXT = new Set(["NOK"]);

export function facts(a, km, over = null) {   // over: metres over the ground right below it, when there is a real ground   // [name, value, the same in the other unit or a word on it]; what it did not send is left out
  const kmh = (kt) => `${n0(kt * 1.852)} กม./ชม.`, up = !has(a.fpm) ? "" : a.fpm > 300 ? "กำลังไต่ระดับ" : a.fpm < -300 ? "กำลังลดระดับ" : "บินระดับ";
  return [
    ["ความสูง", a.ground ? "บนพื้น" : `${n0(a.ft * 0.3048)} ม.`, a.ground ? "" : `${n0(a.ft)} ฟุต`],
    has(a.kt) && !(a.ground && a.kt < 1) && ["ความเร็วพื้น", kmh(a.kt), `${n0(a.kt)} นอต`],
    !a.ground && has(a.fpm) && ["อัตราไต่", `${signed(a.fpm * 0.00508, 1)} ม./วิ`, Math.abs(a.fpm) > 300 ? `${signed(a.fpm)} ฟุต/นาที` : up],
    has(a.course) && ["ทิศ", `${Math.round(a.course)}°`, WINDS[Math.round((((a.course % 360) + 360) % 360) / 45) % 8]],
    ["ห่างเชียงใหม่", `${n0(km)} กม.`, a.ground ? "" : up],
    over !== null && !a.ground && ["สูงจากพื้นดิน", `${n0(over)} ม.`, "จากพื้นใต้เครื่อง"],
    has(a.gft) && !a.ground && ["ความสูง GPS", `${n0(a.gft * 0.3048)} ม.`, `${n0(a.gft)} ฟุต`],
    has(a.tas) && ["ในอากาศ (TAS)", kmh(a.tas), `${n0(a.tas)} นอต`],
    has(a.ias) && ["หน้าปัด (IAS)", kmh(a.ias), `${n0(a.ias)} นอต${has(a.mach) ? ` · M ${a.mach.toFixed(2)}` : ""}`],
    has(a.sel) && !a.ground && ["ตั้งความสูงไว้", `${n0(a.sel * 0.3048)} ม.`, `${n0(a.sel)} ฟุต`],
    has(a.wd) && has(a.ws) && ["ลมมาจาก", kmh(a.ws), WINDS[Math.round(a.wd / 45) % 8]],
    has(a.oat) && ["นอกเครื่อง", `${Math.round(a.oat)}°C`, ""],
    a.squawk && ["Squawk", a.squawk, { 7500: "ถูกจี้", 7600: "วิทยุเสีย", 7700: "ฉุกเฉิน" }[a.squawk] || "รหัสเรดาร์"],
  ].filter(Boolean);
}

// more(a, fill): a photo of it comes later, fill({ photo }): the card is there at once
export function makeCard({ $, mode, close, more }) {
  const box = $("#sky-card"), list = $("#sky-card-facts"); let shown = null, call = "", extra = {};
  for (const b of box.querySelectorAll("[data-mode]")) b.onclick = () => mode(b.dataset.mode);
  $("#sky-card-close").onclick = close; const more_ = $("#sky-card-more"); more_.onclick = () => more_.setAttribute("aria-expanded", String(box.classList.toggle("all")));   // on a small screen the card is short: the numbers come when somebody asks for them
  function route(a) {
    const line = $("#sky-card-route"); line.hidden = !a.way; if (!a.way) return;
    const { from, to } = a.way, gone = away(from.lat, from.lon, a.lat, a.lon), rest = away(a.lat, a.lon, to.lat, to.lon), done = Math.round((gone / (gone + rest || 1)) * 100);
    [["from", from], ["to", to]].forEach(([k, s]) => { $(`#sky-card-${k} b`).textContent = short(s); $(`#sky-card-${k} span`).textContent = place(s); $(`#sky-card-${k}`).title = s.name; });
    line.style.setProperty("--done", done + "%"); $("#sky-card-left").textContent = a.ground ? "" : left(rest, a.kt, a.type); line.setAttribute("aria-label", `จาก ${place(from)} ไป ${place(to)} บินมาแล้ว ${done}%`);
  }
  function photo() {   // shown whole; its licence wants the name, the title, the licence and the source with it
    const p = extra.photo, f = $("#sky-card-photo"), img = f.querySelector("img"); f.hidden = !p; if (!p) return img.removeAttribute("src");   // away, so that it is loaded again the next time
    if (img.getAttribute("src") !== p.src) { img.style.aspectRatio = `${p.width} / ${p.height}`; img.src = p.src; img.title = p.title || ""; img.alt = `ภาพถ่ายเครื่องลำนี้ ${p.title || ""}`.trim(); }
    const by = f.querySelector("bdi"), [terms, from] = f.querySelectorAll("a"); by.textContent = p.by; terms.textContent = p.licence; terms.href = p.licenceUrl; from.textContent = p.from; from.href = p.page;
  }
  $("#sky-card-photo img").onerror = () => { extra.photo = null; photo(); };   // no broken frame
  function show(a, now, km, old, over) {   // a: the aircraft or null; now: the mode it is in
    box.hidden = !a; if (!a) { if (shown) { shown = null; extra = {}; photo(); } return; }
    if (shown !== a || (a.call && a.call !== call)) {   // another aircraft, or the same one on its next flight
      const was = call = a.call; shown = a; extra = {};
      const line = airlineOf(a.call || ""), code = (a.call || "").slice(0, 3), sign = $("#sky-card-sign");
      sign.textContent = line?.[0] || "✈"; sign.style.background = COLOURS[code] || "#3b5964"; sign.style.color = DARK_TEXT.has(code) ? "#1b2620" : "#fff";
      $("#sky-card-name").textContent = a.call || a.reg || a.id.toUpperCase(); $("#sky-card-line").textContent = line?.[1] || "";
      $("#sky-card-type").textContent = typeName(a.type); $("#sky-card-reg").textContent = a.reg || ""; $("#sky-card-reg").hidden = !a.reg;
      const out = $("#sky-fr24"); out.hidden = !(a.call || a.reg); out.href = "https://www.flightradar24.com/" + (a.call ? encodeURIComponent(a.call) : "data/aircraft/" + encodeURIComponent((a.reg || "").toLowerCase()));
      photo(); more(a, (part) => { if (shown !== a || call !== was) return; Object.assign(extra, part); photo(); });
    }
    for (const b of box.querySelectorAll("[data-mode]")) { b.classList.toggle("on", b.dataset.mode === now); b.setAttribute("aria-pressed", String(b.dataset.mode === now)); }
    route(a); box.classList.toggle("stale", old >= 100); $("#sky-card-old").textContent = old < 100 ? `ข้อมูลเมื่อ ${Math.round(old)} วินาทีก่อน` : `สัญญาณสุดท้ายเมื่อ ${Math.round(old / 60)} นาทีก่อน${a.ground ? " จอดแล้วมักปิดเครื่องส่ง" : ""}`;
    const rows = facts(a, km, over);
    while (list.children.length < rows.length) { const d = document.createElement("div"); d.innerHTML = "<dt></dt><dd></dd><dd></dd>"; list.append(d); }
    [...list.children].forEach((d, i) => { d.hidden = !rows[i]; if (rows[i]) rows[i].forEach((t, k) => { d.children[k].textContent = t; }); });
  }
  return { show, get shown() { return shown; } };
}
