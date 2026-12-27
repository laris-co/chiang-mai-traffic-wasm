// Which plugins are on, and which of them have a tab in the menu: one without is only a layer on the map. The person's word counts more than the
// plugin's own. First the address, for this visit (?plugins=traffic,temples:layer), then what this browser remembers, then plugins.json and plugin.json.
export function makeChoices({ store, address = () => location, write = (to) => history.replaceState(null, "", to), memory = () => localStorage }) {
  const MENU = store + " menu", read = (key) => { try { return JSON.parse(memory().getItem(key)) || {}; } catch { return {}; } };
  const keep = (key, id, yes) => { try { memory().setItem(key, JSON.stringify({ ...read(key), [id]: yes })); } catch { /* a private window: it holds until the page closes */ } };
  const asked = () => { const q = new URLSearchParams(address().search).get("plugins"); return q === null ? null : new Map(q.split(",").filter(Boolean).map((s) => s.split(":", 2))); };
  function put(list) { const at = address(), q = new URLSearchParams(at.search); q.set("plugins", [...list].map(([id, how]) => (how ? id + ":" + how : id)).join(",")); write(at.pathname + "?" + q.toString().replace(/%2C/g, ",").replace(/%3A/g, ":") + at.hash); }
  return {   // k: { id, on, menu }, as the two files have it. menu: false is a plugin that is only a layer
    on(k) { const a = asked(); return a ? a.has(k.id) : read(store)[k.id] ?? k.on; },
    menu(k) { const a = asked(), how = a?.get(k.id); return how ? how !== "layer" : (a ? null : read(MENU)[k.id]) ?? k.menu ?? true; },
    turn(id, on) { const a = asked(); if (!a) return keep(store, id, on); if (on) a.set(id, a.get(id)); else a.delete(id); put(a); },
    show(id, menu) { const a = asked(); if (!a) return keep(MENU, id, menu); if (a.has(id)) a.set(id, menu ? "menu" : "layer"); put(a); },
  };
}
