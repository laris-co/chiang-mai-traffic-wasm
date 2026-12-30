// Pages and plugins. The map page itself knows nothing of traffic or of aircraft: each of those is a plugin, a folder of its
// own that brings a page for the panel, views over the map and things in the scene. A plugin gets one object, `host`, and
// everything it adds goes through it. So the host can take all of it back when the plugin is switched off, and when one plugin
// breaks, the others go on. PLUGINS.md describes the folder and every field of `host`.
//
// Nothing in this file is about Chiang Mai: another page with a three.js scene can use it as it is (`world` is what it gives).
import { makeChoices } from "./choices.js";
import { Group } from "three";
import { CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

export const API = 1;
const NS = "http://www.w3.org/2000/svg";
export function svg(node) {   // an icon as lucide writes it: [[tag, attributes], ...], drawn with lines on 24 x 24
  const s = document.createElementNS(NS, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", class: "lucide" })) s.setAttribute(k, v);
  for (const [tag, at] of node || []) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at)) if (k !== "key") e.setAttribute(k, v); s.append(e); }
  return s;
}
const put = (cls, html = "") => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; return d; };
const button = (icon, text) => { const b = document.createElement("button"); b.append(svg(icon), document.createTextNode(text)); return b; };
const lit = (b, on) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); };
// Everything below o leaves the graphics card and the page
function free(o) {
  o.traverse((c) => {
    if (c.isCSS2DObject) c.element.remove();
    c.geometry?.dispose();
    for (const m of [c.material].flat()) if (m) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); }
    if (c.isInstancedMesh) c.dispose();
  });
  o.removeFromParent();
}

// world: { scene, camera, controls, canvas, stage, gpu, map, painted(geometry, colour, order), fly(place), range(what), over(scene, camera),
// loading (loading.js: what is on its way),
// grip(along): does the view that is on go along with something by itself? }
// at: the elements { pages, page, views, bars, layers, hint, credit, meter, facts }   folder: where the plugins lie   store: the name under
// which this browser remembers which are on   title: the page's title   icons: { puzzle, warn } for the page of plugins
export function makeHost({ world, at, folder, store, title, version = "", icons = {}, onError = () => {} }) {
  const pages = new Map(), views = new Map(), running = new Map(), shelf = new Map(), hints = new Map(), known = new Map();
  const steps = [], draws = [], picks = [], keeps = new Set();   // what the plugins want to do in every frame, for every tap; labels nothing may cover
  const asked = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; } };
  let page = null, mode = null, view = null, want = asked(), order = 0, clock = null;   // clock: the moment that the picture shows, when the view that is on has chosen one
  // page: what the panel shows. view: who moves the camera. mode: the page whose views stand over the map. A page without views
  // (what is this?, the list of plugins) leaves the picture as it is.

  // ---------- pages
  const choices = makeChoices({ store }), layer = (p) => Boolean(known.get(p.owner)) && !choices.menu(known.get(p.owner));   // layer: a plugin that is on the map only, without a tab
  const there = () => { const l = [...pages.values()].filter((p) => !p.missing && !layer(p)).sort((a, b) => a.order - b.order); return l.some((p) => p.owner && p.views.length) ? l.filter((p) => !p.spare) : l; };   // spare: only there when no plugin brings a view of the map
  const home = () => there().find((p) => p.owner) || there()[0], lost = () => !page || !there().includes(page);   // the page that opens by itself; the open page is none any more
  function addPage(p) {   // { id, name, icon, el, owner, order }
    Object.assign(p, { views: p.views || [], missing: "", el: p.el || put("page") }); p.el.hidden = true; p.el.classList.add("page"); at.page.append(p.el);
    p.button = button(p.icon, p.name); p.button.onclick = () => press(p); pages.set(p.id, p); paint(); return p;
  }
  // A tab that is a switch as well (host.toggle): the first tap opens its page and puts its layer on the map, each tap after that takes it off or puts it on
  // again. The layer stays when another page is opened
  function flip(p, on) { if (!p.power || p.power.on === on) return; p.power.on = on; guard(p.owner, () => p.power.change(on)); paint(); }
  function press(p) { if (p.power) flip(p, page === p ? !p.power.on : true); if (page !== p) open(p.id, true, false); }   // whether the panel opens for it, the panel knows itself: panel.tab()
  function dropPage(id) { const p = pages.get(id); if (!p) return; pages.delete(id); p.el.remove(); p.button.remove(); }
  function open(id, write = true, shown = write) {   // shown: somebody wants to see this page, so the panel comes back if it is folded
    const p = pages.get(id); if (!there().includes(p)) return false;
    const fresh = page !== p; page = p; if (write || want === id) want = "";   // want: the page the address asks for, whose plugin may still be on its way
    if (write && location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    document.title = p.name + " · " + title; if (fresh) { world.panel?.turned(shown); at.page.scrollTop = 0; }
    if (p.views.length && mode !== p) { mode = p; if (!view || view.owner !== p.owner) go(p.views[0]); }   // another page of the map begins with its first view
    paint(); return true;
  }
  // On a phone both rows are longer than the screen: what is on is pushed into sight. room: how much of the row the button of the panel covers
  const inSight = (row, b, room) => { if (!b || row.scrollWidth <= row.clientWidth) return; const l = b.offsetLeft - 8, r = b.offsetLeft + b.offsetWidth + 8 + room; if (l < row.scrollLeft) row.scrollLeft = l; else if (r > row.scrollLeft + row.clientWidth) row.scrollLeft = r - row.clientWidth; };
  let tabOn = null, viewOn = null; const sight = () => { inSight(at.pages, tabOn?.button, 84); inSight(at.views, viewOn?.button, 0); };
  if (globalThis.ResizeObserver) { const sizes = new ResizeObserver(sight); sizes.observe(at.pages); sizes.observe(at.views); }   // the panel was folded, the screen was turned
  function paint() {
    const all = there();
    for (const p of pages.values()) {
      p.button.hidden = !all.includes(p); p.el.hidden = p !== page; if (p === page) p.button.setAttribute("aria-current", "page"); else p.button.removeAttribute("aria-current"); if (p.power) p.button.setAttribute("aria-pressed", String(p.power.on)); p.button.toggleAttribute("data-reads", !p.views.length && !p.power);   // reads: a page of words, with nothing on the map
    }
    const row = all.map((p) => p.button); if (row.some((b, i) => at.pages.children[i] !== b)) at.pages.replaceChildren(...row); at.pages.style.setProperty("--n", row.length > 10 ? Math.ceil(row.length / 3) : row.length > 5 ? Math.ceil(row.length / 2) : row.length);
    const seen = (mode?.views || []).map((id) => views.get(id)).filter((v) => v && !v.hidden);
    if (seen.length !== at.views.children.length || seen.some((v, i) => at.views.children[i] !== v.button)) at.views.replaceChildren(...seen.map((v) => v.button));
    at.views.hidden = seen.length < 2; for (const v of seen) lit(v.button, v === view || v.id === view?.under);
    const now = seen.find((v) => v === view || v.id === view?.under); if (page !== tabOn || now !== viewOn) { tabOn = page; viewOn = now; sight(); }
    for (const r of running.values()) r.bars.hidden = mode?.owner !== r.id;
    const h = hints.get(mode?.owner) || ""; at.hint.hidden = !h; if (h) at.hint.textContent = h;
  }

  // ---------- views
  function addView(p, v) {   // { id, name, icon, hidden, under, alone, enter(from, ...), leave(to), move(dt, now), drag(dx, dy), touch() }
    v.button = button(v.icon, v.name || v.id); v.button.onclick = () => go(v.id); v.users = new Set([p.id]); views.set(v.id, v); p.views.push(v.id); paint(); return v;
  }
  function useView(p, id) { const v = views.get(id); if (v && !p.views.includes(id)) { p.views.push(id); v.users.add(p.id); paint(); } return v; }
  function go(id, ...more) {
    const v = views.get(id); if (!v) return false;
    const from = view; if (from && from !== v) { guard(from.owner, () => from.leave?.(id)); if (view !== from) return go(id, ...more); }   // its plugin broke and is gone: begin again
    if (from?.owner !== v.owner) clock = null; view = v; world.controls.enabled = !v.drag; world.scene.visible = !v.alone; world.grip?.(Boolean(v.move)); world.fly(null);   // alone: the view brings a scene of its own, and the map is not drawn at all
    if (!mode?.views.includes(id)) mode = [...pages.values()].find((p) => p.views.includes(id) && !p.missing) || mode;
    if (page && mode !== page && page.views.length) open(mode.id, true, false);   // the panel goes along, unless it shows a page that has no views
    guard(v.owner, () => v.enter?.(from?.id, ...more)); paint(); return true;
  }
  const fallback = () => { const p = there().find((q) => q.views.length && !(q.spare)) || there().find((q) => q.views.length); if (!p) return; mode = p; go(p.views[0]); };

  // ---------- one plugin at work: everything it adds is remembered in `undo`
  function guard(id, fn) { try { return fn(); } catch (e) { if (id && running.has(id)) broken(id, e); else onError(e); } }
  function broken(id, e) { const k = known.get(id); console.error("plugin " + id, e); onError(e); if (k) k.error = String(e?.message || e); stop(id); list(); }
  function handle(k) {
    const id = k.id, r = { id, undo: [], bars: put("bars"), layer: put("layer layer-" + id), group: new Group() }, alive = () => running.get(id) === r, undo = (f) => { if (alive()) r.undo.push(f); else f(); return f; };   // switched off while it was still starting: taken back at once
    r.group.name = "plugin " + id; world.scene.add(r.group); at.bars.append(r.bars); at.layers.append(r.layer); r.bars.hidden = true;
    const p = r.page = addPage({ id, name: k.name, icon: k.icon, owner: id, order: k.order }), join = (l, fn) => { const s = { id, fn }; l.push(s); undo(() => l.splice(l.indexOf(s), 1)); };
    const url = (name) => new URL(id + "/" + name, folder).href;
    r.me = {
      api: API, id, options: k.options || {}, url, ...world, over: (s, c) => world.over(s, c, id), group: r.group, page: p.el, layer: r.layer,
      file: async (name, as = "json", words = "") => { const a = await fetch(url(name) + (version ? "?v=" + version : "")); if (!a.ok) throw new Error(name + " " + a.status); return r.me.watch(a, words)[as](); },
      watch: (answer, words) => (words && alive() && world.loading ? world.loading.watch(answer, words) : answer), busy(words) { const t = alive() && world.loading ? world.loading.busy(words) : { part() {}, done() {} }; undo(t.done); return t; },
      view: (v) => (!alive() ? null : typeof v === "string" ? useView(p, v) : addView(p, { ...v, owner: id })),
      time(ms) { if (view?.owner === id) clock = ms; }, now: () => clock ?? Date.now(),
      panel(to) { const p = world.panel; if (to === undefined) return { is: p?.is ?? "open", side: p?.side ?? "left" }; return Boolean(p && alive() && (page?.owner === id || view?.owner === id) && p.ask(to)); },   // only while its page or its view is on
      toggle(change) { if (alive()) { p.power = { on: false, change }; paint(); } return (on) => alive() && flip(p, Boolean(on)); },   // its tab is a switch: change(on) puts its layer on the map or takes it away. Gives a function to switch it from inside
      menu(show) { if (show === undefined) return choices.menu(k); if (alive()) { k.menu = Boolean(show); tabs(); } },   // a tab for its page, or only a layer on the map. What the person has chosen counts more
      calm: () => Boolean(world.calm?.()),   // no glides: this person wants to be there at once
      go, open, at: () => view?.id, mine: () => mode?.owner === id,
      bar(html, pictures) { const b = put("bar", html); fill(b, pictures); r.bars.append(b); return b; },
      hint(text) { if (!alive() || hints.get(id) === (text || "")) return; hints.set(id, text || ""); paint(); },
      credit(html) { const s = document.createElement("span"); s.className = "by"; s.innerHTML = html; at.credit.append(s); undo(() => s.remove()); return s; },
      fact(kind, html) {   // short: all that is of one kind stands in one row
        const row = [...at.facts.children].find((d) => d.dataset.kind === kind) || Object.assign(document.createElement("div"), { innerHTML: `<dt>${kind}</dt><dd></dd>` }), s = document.createElement("span"); row.dataset.kind = kind; s.innerHTML = html; row.lastChild.append(s); if (!row.isConnected) at.facts.append(row);
        undo(() => { s.remove(); if (!row.lastChild.childElementCount) row.remove(); }); return s;
      },
      meter(html, pictures) { const d = put("more", html); fill(d, pictures); at.meter.append(d); undo(() => d.remove()); return d; },
      fill, svg, lit,
      step: (fn) => join(steps, fn), draw: (fn) => join(draws, fn), pick: (fn) => join(picks, fn),
      label(cls, x, y, z, keep) { const e = document.createElement("div"); e.className = cls; const o = new CSS2DObject(e); o.position.set(x, y, z); r.group.add(o); if (keep) { keeps.add(o); undo(() => keeps.delete(o)); } return o; },
      painted(geometry, colour, rank) { const m = world.painted(geometry, colour, rank); r.group.add(m); return m; },
      remove(o) { o.traverse((c) => keeps.delete(c)); free(o); },
      every(ms, fn) { const t = setInterval(() => guard(id, fn), ms); undo(() => clearInterval(t)); return () => clearInterval(t); },
      later(ms, fn) { const t = setTimeout(() => guard(id, fn), ms); undo(() => clearTimeout(t)); return () => clearTimeout(t); },
      listen(target, type, fn, how) { const f = (e) => guard(id, () => fn(e)); target.addEventListener(type, f, how); undo(() => target.removeEventListener(type, f, how)); },
      ready() { if (!alive() || !p.missing) return; p.missing = ""; k.note = ""; arrived(p); },
      missing(text) { if (!alive()) return; p.missing = text; k.note = text; if (mode === p) fallback(); if (page === p) { const q = there()[0]; if (q) open(q.id); } paint(); list(); },
      give(name, value) { if (!alive()) return; shelf.set(name, value); undo(() => shelf.delete(name)); }, ask: (name) => shelf.get(name),
      alive, expose: {},
    };
    return r;
  }
  function fill(el, pictures = {}) { for (const i of el.querySelectorAll("[data-icon]")) i.replaceWith(svg(pictures[i.dataset.icon])); return el; }
  const styled = (r) => new Promise((ok) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = r.me.url("style.css") + (version ? "?v=" + version : ""); l.onload = l.onerror = ok; document.head.append(l); r.undo.push(() => l.remove()); });

  function arrived(p) {   // the page of a plugin is there now: is it the one to show?
    if (want === p.id || (lost() && !coming())) open(p.id, false);
    else if (mode?.spare && p.views.length) { mode = p; if (!p.views.includes(view?.id)) go(p.views[0]); }
    paint(); list();
  }
  async function start(id) {
    const k = known.get(id); if (!k || running.has(id)) return;
    if (!k.name) return list();   // its folder or its plugin.json is not there: the reason is on the list already
    k.error = ""; k.note = "";
    const r = handle(k); running.set(id, r); list();
    try {
      if (k.api !== API) throw new Error(`ปลั๊กอินนี้ทำสำหรับ host รุ่น ${k.api} หน้านี้เป็นรุ่น ${API}`);
      const [mod] = await Promise.all([import(r.me.url("index.js") + (version ? "?v=" + version : "")), k.style === false ? null : styled(r)]);
      if (!r.me.alive()) return;
      const end = await mod.default(r.me);
      if (!r.me.alive()) return void end?.();   // it was switched off while it was starting
      r.end = end; if (!r.page.missing) arrived(r.page);
    } catch (e) { if (r.me.alive()) broken(id, e); }
  }
  function stop(id) {
    const r = running.get(id); if (!r) return;
    const wasPage = page === r.page, wasMode = mode === r.page, mine = view && r.page.views.includes(view.id) && view.owner === id;
    if (mine) { try { view.leave?.(""); } catch (e) { onError(e); } view = null; world.controls.enabled = true; world.scene.visible = true; world.grip?.(false); clock = null; }
    if (mine || wasMode) { world.range?.(null); world.cover?.(0); world.fly(null); }
    running.delete(id);
    try { r.end?.(); } catch (e) { onError(e); }
    for (const u of r.undo.reverse()) try { u(); } catch (e) { onError(e); }
    for (const [name, v] of views) { v.users.delete(id); if (v.owner === id) { views.delete(name); for (const p of pages.values()) p.views = p.views.filter((x) => x !== name); } }
    hints.delete(id); r.bars.remove(); r.layer.remove(); dropPage(id); free(r.group);
    if (wasPage) page = null; if (wasMode) { mode = null; if (there().some((p) => p.views.length)) fallback(); }
    if (wasPage) { const q = pages.get("plugins") || there()[0]; if (q) open(q.id); }
    paint(); list();
  }

  // ---------- which plugins there are, which are on
  const isOn = choices.on;
  function turn(id, on) {
    choices.turn(id, on); if (on) return start(id); stop(id);
  }
  function tabs() { if (lost()) { const q = there()[0]; if (q) open(q.id); } paint(); list(); }   // a tab has come or gone. The page that was open may be one of those without a tab now
  async function load() {
    const all = await fetch(new URL("plugins.json", folder)).then((a) => { if (!a.ok) throw new Error("plugins.json " + a.status); return a.json(); });
    await Promise.all(all.map(async (e, i) => {
      const k = { id: e.id, on: e.on !== false, options: e.options, menu: e.menu, order: i, name: "", about: "", icon: icons.puzzle, error: "", note: "" }; known.set(e.id, k);
      try { const m = await fetch(new URL(e.id + "/plugin.json", folder)).then((a) => { if (!a.ok) throw new Error("plugin.json " + a.status); return a.json(); }); Object.assign(k, { name: m.name, about: m.about, icon: m.icon || k.icon, api: m.api, style: m.style, menu: e.menu ?? m.menu }); }
      catch (x) { k.error = String(x.message || x); }
    }));
    list();
  }
  const coming = () => { const k = known.get(want); return Boolean(k && k.name && !k.error && isOn(k) && !pages.get(want)?.missing && choices.menu(k)); };   // the page the address asks for will be there in a moment
  async function startAll() {
    if (pages.has(want)) open(want, false);   // one of the page's own: what is this?, the list of plugins
    for (const k of [...known.values()].sort((a, b) => a.order - b.order)) if (isOn(k)) await Promise.race([start(k.id), new Promise((go) => setTimeout(go, 3000))]); if (lost()) open(home().id, false);   // one after the other, in the order of the list
    if (!mode) fallback();
  }

  // the page with the switches
  let table = null;
  function list() {
    if (!table) return;
    for (const k of [...known.values()].sort((a, b) => a.order - b.order)) {
      let row = table.querySelector(`[data-plugin="${CSS.escape(k.id)}"]`);
      if (!row) { row = document.createElement("div"); row.className = "plug"; row.dataset.plugin = k.id; row.innerHTML = '<label><span><b></b><small></small><em></em></span><input type="checkbox" role="switch"></label><label class="tab"><input type="checkbox">แสดงในเมนู</label>'; row.firstChild.prepend(svg(k.icon)); row.querySelector("input").onchange = (e) => turn(k.id, e.target.checked); row.querySelector(".tab input").onchange = (e) => { choices.show(k.id, e.target.checked); tabs(); }; table.append(row); }
      const [b, small, em] = row.querySelector("span").children; b.textContent = k.name || k.id; small.textContent = k.about || ""; em.textContent = k.error ? "มีปัญหา: " + k.error : k.note; em.hidden = !em.textContent; em.classList.toggle("bad", Boolean(k.error));
      const off = Boolean(k.note && pages.get(k.id)?.missing), i = row.querySelector("input"); i.checked = running.has(k.id) && !off; i.disabled = off; const tab = row.querySelector(".tab"); tab.hidden = !i.checked || !pages.get(k.id)?.el.childElementCount; tab.firstChild.checked = choices.menu(k);   // on, but it has nothing to show here: the switch would do nothing
    }
  }
  function switches(el) { table = el; list(); }

  // ---------- for the page's loop and its pointer
  const all = (l, a, b) => { for (const s of [...l]) if (l.includes(s)) try { s.fn(a, b); } catch (e) { broken(s.id, e); } };
  const tap = (x, y, click) => { for (const s of picks.filter((s) => !view?.alone || s.id === view.owner).sort((a, b) => (b.id === mode?.owner) - (a.id === mode?.owner))) if (guard(s.id, () => s.fn(x, y, click))) return true; return false; };
  addEventListener("hashchange", () => { const id = asked(); if (id && !open(id, false)) want = id; });
  addEventListener("popstate", () => open(asked(), false) || open(home()?.id, false));   // no name, or one that is not there: the page that opens by itself
  // The picture cannot be drawn: whose thing is it? The one without which it can be drawn is switched off
  function drawn(draw, by) { try { draw(); } catch (e) { if (by) return broken(by, e); for (const r of [...running.values()].reverse()) { r.group.visible = false; try { draw(); return broken(r.id, e); } catch { r.group.visible = true; } } throw e; } }
  return {
    rest() { if (view?.move && mode?.views[0]) go(mode.views[0]); },   // the view that goes along with something ends: the page wants the camera for itself
    drawn, API, addPage, open, go, load, startAll, start, stop, turn, switches, tap, paint, known, running, keeps,
    addView: (v) => { v.button = button(v.icon, v.name); v.button.onclick = () => go(v.id); v.users = new Set(); views.set(v.id, v); },
    step: (dt, now) => all(steps, dt, now), draw: (now) => all(draws, now), move: (dt, now) => Boolean(view?.move && guard(view.owner, () => view.move(dt, now))),
    drag(dx, dy) { if (view?.drag) guard(view.owner, () => view.drag(dx, dy)); }, touch() { if (view?.touch) guard(view.owner, () => view.touch()); },
    get: (id) => running.get(id)?.me.expose, asked: (name) => shelf.get(name), get view() { return view?.id; }, get page() { return page?.id; }, get mode() { return mode?.id; }, get still() { return Boolean(view?.drag); },
  };
}
