// The panel that can be folded away, without a browser: whose word counts, and what comes back.
//   bun tests/panel.mjs   (part of `bun run check`)
import { makePanel } from "../web/panel.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const world = (below = true, was = "") => { const w = { seen: [], kept: [], below }; w.p = makePanel({ below: () => w.below, show: (is) => w.seen.push(is), keep: (is) => w.kept.push(is), was }); w.tap = (f) => { w.p.touch(); return f?.(); }; return w; };

{ const { p, tap, seen, kept } = world(); check(p.is === "open" && p.side === "below" && !seen.length, "open at first, below the map on an upright screen"); tap(() => p.toggle()); check(p.is === "fold" && kept.join() === "fold", "its button folds it, and this visit remembers it"); tap(() => p.toggle()); check(p.is === "open" && seen.join() === "fold,open", "and opens it again"); }
{ const { p, tap } = world(); tap(() => p.tab(false)); const other = p.is; tap(() => p.tab(true)); const same = p.is; tap(() => p.tab(false)); check(other === "open" && same === "fold" && p.is === "open", "a tap on the tab that is open folds it, a tap on any tab brings it back"); }
{ const { p, tap } = world(false); tap(() => p.tab(true)); check(p.is === "open" && p.side === "left", "beside the map a tap on the open tab does nothing: the tabs would go with it"); tap(() => p.toggle()); check(p.is === "fold", "its button folds it there too"); }
{ const { p, tap } = world(); tap(() => p.pull(false)); const full = p.is; tap(() => p.pull(true)); const open = p.is; tap(() => p.pull(true)); const fold = p.is; tap(() => p.pull(false)); check([full, open, fold, p.is].join() === "full,open,fold,open", "pulled up it takes most of the page, pulled down it goes back and then away"); }
{
  const { p, tap, kept } = world(); tap(); check(p.ask("fold") && p.is === "fold" && !kept.length, "a plugin may fold it after a tap (a flight was chosen); that is not remembered"); tap(() => p.toggle()); check(p.ask("fold") === false && p.is === "open", "opened by hand: no plugin folds it"); check(p.ask("fold") === false, "however often it asks");
  tap(); check(p.ask("fold") === true && p.is === "fold", "until the person chooses something again"); check(!p.ask("gone") && !p.ask() && p.is === "fold", "another word than the three is refused");
}
{ const { p, tap } = world(); tap(); p.ask("full"); p.turned(false); const a = p.is; p.ask("fold"); p.turned(false); const b = p.is; p.turned(true); check(a === "open" && b === "fold" && p.is === "open", "full ends with its page; folded it stays when a view brings another page along, and opens when somebody asks for a page"); }
{ const a = world(true, "fold").p, b = world(true, "full").p, c = world(true, "<b>").p; check(a.is === "fold" && b.is === "open" && c.is === "open", "folded by hand it is folded after a reload; anything else begins open"); const w = world(true, "fold"); w.below = false; check(w.p.side === "left", "turned on its side: the same panel, beside the map"); }
console.log(bad ? `${bad} FAILED` : "THE PANEL: ALL PASSED"); process.exit(bad ? 1 : 0);
