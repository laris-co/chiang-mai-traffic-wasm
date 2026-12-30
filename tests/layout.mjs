// Does anything on the page hang over the edge, lie on something else, break in two lines, or get a scroll bar where none belongs? Every page, every
// view, and what people do there (a flight chosen with and without a photo, its cockpit, the search, the card of a roof …), in a real browser, from a
// small phone to a wide screen. Scroll bars take room here on all of them, as they do on a computer with a mouse.
//   bun tests/layout.mjs [size,size…]     after `bun run build`. Needs Google Chrome: CHROME=/path/to/it when it is somewhere else
//                                         SHOTS=folder keeps a picture of every state, ONLY=word looks at the states with that word in their name
// Not part of `bun run check`: that one needs no browser. The flights are made up, and nothing is asked from other machines.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SIZES = (process.argv[2] || "2560x1250,1920x1000,1440x900,1366x1024,1300x1300,1180x820,1024x1366,820x1180,844x390,740x360,430x932,390x844,360x640,320x568").split(",");
const CHROME = process.env.CHROME || { darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", win32: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" }[process.platform] || "google-chrome";
const docs = new URL("../docs/", import.meta.url).pathname, base = "/chiang-mai-traffic-wasm/", wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- made-up flights: everything known, nothing known, the longest names, one that stands, one that has been silent for long
const HERE = { iata: "CNX", icao: "VTCC", th: "เชียงใหม่", city: "Chiang Mai", name: "Chiang Mai International Airport", lat: 18.7668, lon: 98.9626 }, BKK = { iata: "BKK", icao: "VTBS", th: "กรุงเทพฯ (สุวรรณภูมิ)", city: "Bangkok", name: "Suvarnabhumi Airport", lat: 13.6811, lon: 100.747 }, FAR = { iata: "KMG", icao: "ZPPP", th: "คุนหมิง", city: "Kunming", name: "Kunming Changshui International Airport", lat: 25.105, lon: 102.9417 };
const all = { ft: 33000, m: 10058, ias: 269, tas: 456, mach: 0.76, wd: 263, ws: 121, oat: -36, sel: 32992, qnh: 1013.6, squawk: "7700", gft: 35225, kt: 460.9, track: 208.36, head: 205.87, kind: "A3", fpm: -1344, turn: 0, ground: false, age: 2.3 };
const FLIGHTS = [
  { ...all, id: "880001", call: "THA8370", type: "B77W", reg: "HS-PHOTO", lat: 19.31, lon: 99.42, way: { from: FAR, to: BKK } }, { ...all, id: "880002", call: "KNA8370", type: "B738", reg: "", lat: 18.2, lon: 98.31, way: { from: BKK, to: FAR } },
  { id: "880003", call: "", type: "", reg: "", lat: 18.95, lon: 98.7, ground: false, ft: 4200, m: 1280, kind: "A0", age: 1 }, { ...all, id: "880004", call: "BKP99WW", type: "GLF6", reg: "HS-NOWAY", lat: 17.9, lon: 99.9, ft: 41000 },
  { ...all, id: "880005", call: "TVJ137", type: "A20N", reg: "HS-PHOTO", ground: true, ft: 0, m: 0, fpm: 0, kt: 0, tas: undefined, ias: undefined, mach: undefined, lat: 18.7689, lon: 98.9652, way: { from: BKK, to: HERE } },
  ...Array.from({ length: 12 }, (_, i) => ({ ...all, id: "88001" + i.toString(16), call: "AIQ34" + (40 + i), type: "A320", reg: "", lat: 16.4 + i * 0.4, lon: 97.6 + ((i * 7) % 12) * 0.35, way: i % 3 ? { from: HERE, to: BKK } : null })),
];
const PHOTO = `export const SOURCES = {}; export const plain = (t) => t; export const typeIn = () => 0; export const photoOf = async (a) => (a.reg !== "HS-PHOTO" ? null : { src: "${base}made-up.svg", width: 500, height: 313, title: "HS-PHOTO", by: "Somebody With A Rather Long Name from Suvarnabhumi", licence: "CC BY-SA 4.0", licenceUrl: "#", from: "Wikimedia Commons", page: "#" });`;
const server = Bun.serve({ hostname: "127.0.0.1", port: 0, async fetch(req) {
  const name = decodeURIComponent(new URL(req.url).pathname).slice(base.length) || "index.html", type = (t) => ({ headers: { "content-type": t } });
  if (name.endsWith("sky/sky.json")) return Response.json({ sources: ["adsb.lol", "adsb.fi"], old: 1, next: 30, why: "", planes: FLIGHTS });
  if (/sky\/(part-)?photo\.js$/.test(name)) return new Response(PHOTO, type("text/javascript")); if (name === "made-up.svg") return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="313"><rect width="500" height="313" fill="#7ab"/></svg>', type("image/svg+xml"));
  const f = Bun.file(docs + name); return (await f.exists()) ? new Response(f) : new Response("not found", { status: 404 });
} });

// ---------- in the page: what people do, and the look at it afterwards
function inPage() {
  const $ = (s) => document.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], app = $("#app"), sky = () => demo.plugin("sky"), frames = (n) => new Promise((ok) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : ok()); f(); });
  const settle = async (ms = 260) => { await new Promise((r) => setTimeout(r, ms)); await frames(3); }, until = async (f, ms = 6000) => { const end = performance.now() + ms; while (!f() && performance.now() < end) await settle(60); };
  const tabs = () => $$("#pages button").filter((b) => !b.hidden), tabOf = (id) => tabs().find((b) => b.dataset.page === id) || tabs().find((b) => b.textContent.trim() === names[id]), names = {}, upright = () => getComputedStyle(app).gridTemplateColumns.split(" ").length === 1;
  const panel = async (is) => { app.dataset.panel = is; await settle(80); }, page = async (id) => { if (demo.host.page !== id) tabOf(id).click(); await settle(); }, go = async (id) => { demo.host.go(id); await settle(); }, flight = (id) => sky().planes.get(id);
  const choose = async (id, how = "map") => { if (demo.host.page !== "sky") await page("sky"); sky().choose(flight(id), how); if (how === "in") await until(() => sky().cockpit?.whole); await settle(260); }, clean = async () => { $("#perf").hidden = true; $("#jumped").hidden = true; $("#load").hidden = true; $("#sky-find")?.close(); document.dispatchEvent(new Event("clean")); };
  const list = [];   // [name, what to do]
  async function plan() {
    for (const b of tabs()) { b.click(); await settle(60); names[demo.host.page] = b.textContent.trim(); }
    const ids = Object.keys(names), add = (name, act) => list.push([name, act]), both = (name, act) => { for (const is of upright() ? ["fold", "open"] : ["open", "fold"]) add(`${name} · ${is}`, async () => { await act(); await panel(is); }); };
    for (const id of ids) {
      both("page " + id, () => page(id)); if (upright()) add(`page ${id} · full`, async () => { await page(id); await panel("full"); }); add(`page ${id} · at its end`, async () => { await page(id); await panel("open"); const p = $("#page"); p.scrollTop = p.scrollHeight; await settle(60); });
      await page(id); for (const v of $$("#views button").map((b) => b.textContent.trim())) add(`view ${id}: ${v}`, async () => { await page(id); await panel("open"); $$("#views button").find((b) => b.textContent.trim() === v)?.click(); await settle(); });
    }
    if (names.sky) {
      for (const [id, what] of [["880001", "photo and way"], ["880002", "way, no photo"], ["880003", "nothing known"], ["880004", "no way"], ["880005", "stands, photo"]]) for (const how of ["map", "track", "out", "in"]) both(`flight, ${what}, ${how}`, () => choose(id, how));
      for (const id of ["880001", "880002", "880003"]) add(`flight ${id}, all numbers`, async () => { await choose(id); await panel("open"); const m = $("#sky-card-more"); if (m.checkVisibility() && m.getAttribute("aria-expanded") !== "true") m.click(); await settle(80); });
      add("flight, silent for long", async () => { await choose("880004"); $("#sky-card").classList.add("stale"); $("#sky-card-old").textContent = "สัญญาณสุดท้ายเมื่อ 118 นาทีก่อน จอดแล้วมักปิดเครื่องส่ง"; });
      for (const [q, what] of [["", "as it opens"], ["34", "with rows"], ["คุนหมิงที่ไม่มีวันเจอ", "nothing found"]]) add(`search, ${what}`, async () => { await page("sky"); $("[data-find]").click(); await settle(); const i = $("#sky-find-q"); i.value = q; i.dispatchEvent(new Event("input", { bubbles: true })); await settle(80); });
    }
    if (names["drone-zones"]) add("drone zones, a tapped place", async () => { await page("drone-zones"); demo.plugin("drone-zones").say(776, 60); await panel("open"); });
    if (names.traffic) { for (const v of ["car", "chase"]) both("traffic, " + v, async () => { await page("traffic"); await go(v); }); for (const e of ["sat", "plane", "jet", "drone"]) add("traffic, eye " + e, async () => { await page("traffic"); await go("car"); $(`[data-eye="${e}"]`)?.click(); await settle(80); }); add("traffic, another hour", async () => { await page("traffic"); $$("[data-day]").at(-1)?.click(); const h = $(".hours input"); h.value = 23.5; h.dispatchEvent(new Event("input", { bubbles: true })); await panel("open"); }); }
    if (names.sun) { both("sun, card of a roof", async () => { await page("sun"); await demo.plugin("sun").look(-1750, -760); await settle(); }); for (const b of $$(".page [data-mode]").filter((b) => !b.closest("#sky-card")).map((b) => b.dataset.mode)) add("sun, " + b, async () => { await page("sun"); demo.plugin("sun").choose(b); await until(() => !demo.plugin("sun").busy, 9000); await settle(); }); add("sun, switched off", async () => { await page("sun"); if (tabOf("sun").getAttribute("aria-pressed") === "true") tabOf("sun").click(); await settle(); }); }
    if (names.solar) { for (const v of ["solar", "solar-in", "solar-moon"]) add("solar, " + v + ", Jupiter", async () => { await page("solar"); await go(v); demo.plugin("solar").pick(5); await settle(300); }); add("solar, from here, the Moon", async () => { await page("solar"); $$("#views button")[0].click(); await settle(300); demo.plugin("solar").pick(1, true); await settle(300); }); }
    // what comes by itself, over the fullest places
    for (const [where, act] of [["traffic", async () => { await page("traffic"); await go("car"); }], ...(names.sky ? [["a card", () => choose("880001")], ["the cockpit", () => choose("880002", "in")]] : []), ...(names.sun ? [["a roof", async () => { await page("sun"); await demo.plugin("sun").look(-1750, -760); }]] : [])]) {
      both("how the camera moves, over " + where, async () => { await act(); $("#jumped").hidden = false; await settle(60); }); both("on its way, over " + where, async () => { await act(); await settle(); const l = $("#load"); l.classList.remove("sway"); l.querySelector("b").textContent = "กำลังขนภาพถ่ายดาวเทียมมา 45%"; l.querySelector("small").textContent = "12.3 จาก 25.4 MB"; l.hidden = false; }); both("the meter, over " + where, async () => { await act(); $("#perf").hidden = false; await settle(60); });
    }
    return list.map(([n]) => n);
  }

  // ---------- the look
  const FLOATS = "#views, #bars .choice, #fps, #perf, #hint, #jumped, #load > b, #load > small, #credit, #sky-card, #sun-card", NAMES = ".labels, .solar-names, .solar-here", ROWS = "#views, #pages", MAY = "#page, #perf, #sky-card, #sun-card, #sky-find-list", LISTS = "#sky-list button, #sky-find li, .temples button, .solar-list button, .airport-board button, .plug label, footer > a";
  const under = () => { const f = $$(FLOATS).filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => [e.id || e.className, e.getBoundingClientRect()]), l = []; for (const n of $$(".labels > *")) { if (!n.checkVisibility({ visibilityProperty: true })) continue; const q = n.getBoundingClientRect(); for (const [e, r] of f) if (Math.min(q.right, r.right) - Math.max(q.left, r.left) > 1 && Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 1) l.push(`a name lies half under ${e}: “${n.textContent.slice(0, 20)}”`); }
    const S = $("#stage").getBoundingClientRect(), see = (e) => e.checkVisibility({ visibilityProperty: true }), kept = [...demo.host.keeps].filter((o) => o.box && see(o.box)), own = new Set([...demo.host.keeps].filter((o) => o.box).map((o) => o.element));   // names that a plugin has moved: whole, and no other name on them
    for (const o of kept) { const a = o.box.getBoundingClientRect(), t = o.box.textContent; if (a.left < S.left - 1 || a.right > S.right + 1) l.push(`a name is cut by the edge of the map: “${t}”`); for (const n of $$(".labels > *")) { if (own.has(n) || !see(n)) continue; const b = n.getBoundingClientRect(); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) l.push(`the name “${n.textContent.slice(0, 20)}” lies on “${t}”`); } } return l; };
  async function audit() {
    let names = $("dialog[open]") ? [] : under(); for (let i = 0; i < 6 && names.length; i++) { await settle(230); const still = under(); names = names.filter((n) => still.includes(n)); }   // the picture still moves, and the page looks five times a second: only what stays counts
    const out = new Set(), styles = new Map(), st = (e) => { let s = styles.get(e); if (!s) styles.set(e, (s = getComputedStyle(e))); return s; }, vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length > 0;
    const say = (e) => { const own = e.id ? "#" + e.id : e.localName + [...e.classList].slice(0, 2).map((c) => "." + c).join(""), up = !e.id && e.parentElement?.closest("[id]"); return up && up.id !== "app" ? `#${up.id} ${own}` : own; }, cut = (s) => (s = s.trim().replace(/\s+/g, " ")).length > 34 ? s.slice(0, 33) + "…" : s;
    const box = (r) => [r.left, r.top, r.right, r.bottom], seen = (e) => { const q = box(e.getBoundingClientRect()); for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const s = st(a); if (s.overflowX === "visible" && s.overflowY === "visible") continue; const r = a.getBoundingClientRect(); q[0] = Math.max(q[0], r.left); q[1] = Math.max(q[1], r.top); q[2] = Math.min(q[2], r.right); q[3] = Math.min(q[3], r.bottom); } return q; }, both = (a, b) => [Math.min(a[2], b[2]) - Math.max(a[0], b[0]), Math.min(a[3], b[3]) - Math.max(a[1], b[1])], modal = $("dialog[open]"), root = modal || app;
    // scroll bars, and content that is wider than its box
    for (const e of [root, ...$$("*", root)]) {
      if (e.closest("svg, input") || e.closest(NAMES) || !vis(e)) continue; const s = st(e); if (!e.clientWidth || s.display === "inline") continue; const n = (k) => parseFloat(s[k]) || 0;
      const v = e.offsetWidth - e.clientWidth - n("borderLeftWidth") - n("borderRightWidth"), h = e.offsetHeight - e.clientHeight - n("borderTopWidth") - n("borderBottomWidth");
      if (h > 1) out.add(`scroll bar below ${say(e)}, its content is ${e.scrollWidth - e.clientWidth} px too wide`); if (v > 1 && !e.matches(MAY)) out.add(`scroll bar beside ${say(e)}`);
      if (e.scrollWidth > e.clientWidth + 1 && s.overflowX !== "visible" && s.textOverflow !== "ellipsis" && !e.matches(ROWS) && e.id !== "stage" && !e.contains($("#c"))) out.add(`${say(e)}: its content is ${e.scrollWidth - e.clientWidth} px too wide`);
    }
    // texts: cut, over the edge, broken inside a button, one on another
    const texts = [], walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let t; (t = walk.nextNode()); ) {
      const p = t.parentElement; if (!t.data.trim() || p.closest("svg, script, style, template") || p.closest(NAMES) || !vis(p)) continue; if (/NaN|undefined|Infinity|\bnull\b|\[object/.test(t.data)) out.add(`odd words in ${say(p)}: ${cut(t.data)}`);
      range.selectNodeContents(t); const rs = [...range.getClientRects()].filter((r) => r.width > 0.5), b = p.closest("button, .choice > *, footer > a"), group = p.closest(`${FLOATS}, #panel, dialog`);
      if (b && !b.matches(LISTS)) { const lines = new Set(rs.map((r) => Math.round(r.top / 6))); if (lines.size > 1) out.add(`breaks in ${lines.size} lines: button “${cut(b.textContent)}”`); const q = b.getBoundingClientRect(); if (rs.some((r) => r.left < q.left - 1 || r.right > q.right + 1)) out.add(`does not fit into its button: “${cut(b.textContent)}”`); }
      for (const r of rs) {
        let inside = true; for (let a = p; a && a !== document.body && a !== modal; a = a.parentElement) {
          const s = st(a); if (s.overflowX === "visible" && s.overflowY === "visible") continue; const q = a.getBoundingClientRect(), L = q.left + a.clientLeft, T = q.top + a.clientTop, R = L + a.clientWidth, B = T + a.clientHeight, mid = (r.top + r.bottom) / 2, half = r.height * 0.28;
          if (mid - half < T - 1 || mid + half > B + 1) { if (/auto|scroll/.test(s.overflowY)) { inside = false; break; } out.add(`cut above or below in ${say(a)}: “${cut(t.data)}”`); inside = false; break; }
          if (r.right > R + 1.5 || r.left < L - 1.5) { inside = false; if (s.textOverflow !== "ellipsis" && !a.closest(ROWS)) out.add(`cut at the side in ${say(a)}: “${cut(t.data)}”`); break; }
        }
        if (!inside) continue; if (r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 4 || r.top < -4) out.add(`over the edge of the screen: “${cut(t.data)}” in ${say(p)}`); if (group) texts.push({ t, p, group, at: [r.left, r.top + r.height * 0.24, r.right, r.bottom - r.height * 0.24] });
      }
    }
    for (let i = 0; i < texts.length; i++) for (let k = i + 1; k < texts.length; k++) { const a = texts[i], b = texts[k]; if (a.t === b.t || a.group !== b.group || (a.p.closest("#pages") && b.p.closest("#fold"))) continue; const [w, h] = both(a.at, b.at); if (w > 2 && h > 2) out.add(`one text on another in ${say(a.group)}: “${cut(a.t.data)}” and “${cut(b.t.data)}”`); }
    for (const b of $$("button, input, select", root)) { if (!vis(b) || b.closest(NAMES)) continue; const q = seen(b); if (b.type === "range") { const r = b.getBoundingClientRect(), m = (r.top + r.bottom) / 2; q[1] = Math.max(q[1], m - 12); q[3] = Math.min(q[3], m + 12); if (q[3] - q[1] < 2) continue; } const group = b.closest(`${FLOATS}, #panel, dialog`); if (q[2] - q[0] < 2 || q[3] - q[1] < 2) continue; for (const x of texts) if (x.group === group && !b.contains(x.p) && !b.closest("label")?.contains(x.p) && !(b.closest(ROWS) && x.p.closest("#fold")) && !(b.id === "fold" && x.p.closest(ROWS))) { const [w, h] = both(q, x.at); if (w > 2 && h > 2) out.add(`${say(b)} lies on the text “${cut(x.t.data)}”`); } if (matchMedia("(pointer: coarse)").matches && !b.matches("input") && !b.closest(ROWS) && Math.min(b.offsetWidth, b.offsetHeight) < 34) out.add(`small for a finger: ${say(b)} ${b.offsetWidth}x${b.offsetHeight}`); }
    // the boxes over the map: none on another, and some air between them. Only a pill, which is there for seconds, may lie on a card when there is no room left over it
    if (!modal) { const f = $$(FLOATS).filter(vis).map((e) => ({ e, at: box(e.getBoundingClientRect()) })), S = $("#stage").getBoundingClientRect(), above = Math.max(S.top, ...f.filter((x) => x.e.matches("#views, #fps")).map((x) => x.at[3]));
      const crowded = (p, c) => { const pill = p.e.closest("#load, #jumped"); return pill && c.e.matches("#sky-card, #sun-card") && !c.e.closest(".seat") && c.at[1] - above < pill.getBoundingClientRect().height + ($("#hint").hidden ? 0 : 44) + 24; };
      for (let i = 0; i < f.length; i++) { const a = f[i]; if (a.at[2] - a.at[0] > 4 && (a.at[0] < S.left - 1 || a.at[2] > S.right + 1 || a.at[1] < S.top - 1 || a.at[3] > S.bottom + 1)) out.add(`${say(a.e)} hangs over the edge of the map`); for (let k = i + 1; k < f.length; k++) { const b = f[k]; if (a.e.contains(b.e) || b.e.contains(a.e) || [a.e.id, b.e.id].includes("perf") || crowded(a, b) || crowded(b, a)) continue; const [w, h] = both(a.at, b.at); if (w > 1 && h > 1) out.add(`${say(b.e)} lies on ${say(a.e)} (${Math.round(w)}x${Math.round(h)} px)`); else if ((w > 8 && h > -5) || (h > 8 && w > -5)) out.add(`only ${Math.round(Math.max(-w, -h) + 0) || 0} px between ${say(a.e)} and ${say(b.e)}`); } }
      const p = $("#fold"); if (vis(p) && !upright()) { const q = box(p.getBoundingClientRect()); q[2] -= 20; q[1] += 12; q[3] -= 12; for (const a of f) { const [w, h] = both(a.at, q); if (w > 1 && h > 1) out.add(`${say(a.e)} lies on #fold`); } } }
    // names in the picture that look out from under a box, and a tab or a view that is on but out of sight
    if (!modal) { for (const n of names) out.add(n); }
    for (const [s, row] of [["#pages [aria-current]", "#pages"], ["#views .on", "#views"]]) { const e = $(s); if (!e || !vis(e)) continue; const q = box(e.getBoundingClientRect()), r = box($(row).getBoundingClientRect()); if (row === "#pages" && upright()) r[2] = $("#fold").getBoundingClientRect().left; if (q[0] < r[0] - 1 || q[2] > r[2] + 1) out.add(`${say(e)} “${cut(e.textContent)}” is on, but out of sight in ${row}`); }
    if (demo.errors.length) out.add("errors: " + demo.errors.join(" | ")); return [...out];
  }
  window.layout = { plan, audit, async run(i) { await clean(); await list[i][1](); } };
}

// ---------- Google Chrome over its own protocol, without a library
async function browser(w, h) {
  const dir = mkdtempSync(join(tmpdir(), "layout-")), child = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + dir, ...(process.platform === "darwin" ? ["--use-angle=metal"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]), "--ignore-gpu-blocklist", "--no-first-run", "--mute-audio", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", `--window-size=${w},${h}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const address = await new Promise((ok, no) => { let said = ""; child.on("error", no); child.on("exit", () => no(new Error("Chrome ended: " + said.slice(-300)))); child.stderr.on("data", (d) => { said += d; const m = said.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
  const socket = new WebSocket(address), open = new Map(); let n = 0, session; await new Promise((ok, no) => { socket.onopen = ok; socket.onerror = no; });
  socket.onmessage = (m) => { const d = JSON.parse(m.data), o = open.get(d.id); if (o) { open.delete(d.id); if (d.error) o[1](new Error(d.error.message)); else o[0](d.result); } };
  const send = (method, params = {}) => new Promise((ok, no) => { open.set(++n, [ok, no]); socket.send(JSON.stringify({ id: n, method, params, sessionId: session })); });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" }); session = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId; await send("Page.enable"); await send("Runtime.enable");
  const run = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  return { send, run, end() { socket.close(); child.kill(); setTimeout(() => { try { rmSync(dir, { recursive: true, force: true }); } catch { /* Chrome still writes */ } }, 400); } };
}

const found = new Map(); let looks = 0;
async function screen(size) {
  const [w, h] = size.split("x").map(Number), touch = Math.min(w, h) < 1100 && w !== 1300 && w <= 1366 && !(w === 1440), b = await browser(w, h), dir = process.env.SHOTS && join(process.env.SHOTS, size); if (dir) mkdirSync(dir, { recursive: true });
  try {
    await b.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: touch }); if (touch) await b.send("Emulation.setTouchEmulationEnabled", { enabled: true }); await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await b.send("Page.addScriptToEvaluateOnNewDocument", { source: `addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = "::-webkit-scrollbar { width: 15px; height: 15px; background: #eee; } ::-webkit-scrollbar-thumb { background: #888; }"; document.head.append(s); });` });
    let ready = false; await b.send("Page.navigate", { url: `http://127.0.0.1:${server.port}${base}` }); for (let i = 0; i < 900 && !(ready = await b.run(`Boolean(window.demo?.fps > 0 && demo.started && document.querySelectorAll("#pages button").length > 3 && (!demo.host.known.has("sky") || demo.plugin("sky")?.planes?.size))`).catch(() => false)); i++) await wait(100); if (!ready) throw new Error("the page and its plugins were not there after 90 s");
    await wait(1200); await b.run(`(${inPage})()`); const names = await b.run("layout.plan()");
    for (const [i, name] of names.entries()) {
      if (process.env.ONLY && !name.includes(process.env.ONLY)) continue; let bad; try { await b.run(`layout.run(${i})`); bad = await b.run("layout.audit()"); } catch (e) { bad = ["the state cannot be reached: " + e.message.split("\n")[0]]; } looks++;
      for (const what of bad) { const o = found.get(what) || found.set(what, []).get(what); o.push(`${size} ${name}`); }
      if (dir) await Bun.write(join(dir, `${String(i).padStart(3, "0")} ${name.replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")}.jpg`), Buffer.from((await b.send("Page.captureScreenshot", { format: "jpeg", quality: 70 })).data, "base64"));
    }
  } finally { b.end(); }
}
const queue = [...SIZES], began = Date.now(); await Promise.all(Array.from({ length: Math.min(+process.env.AT_ONCE || 5, SIZES.length) }, async () => { for (let s; (s = queue.shift()); ) await screen(s).catch((e) => found.set(`${s}: ${e.message}`, [s])); }));
for (const [what, where] of [...found].sort((a, b) => b[1].length - a[1].length)) console.log(`FAIL  ${what}\n        ${where.length} times: ${where.slice(0, 3).join(" | ")}${where.length > 3 ? " | …" : ""}`);
console.log(`${looks} looks on ${SIZES.length} screens in ${Math.round((Date.now() - began) / 1000)} s: ${found.size ? found.size + " things to mend" : "nothing cut, nothing on anything else, no scroll bar out of place"}`); server.stop(true); process.exit(found.size ? 1 : 0);
