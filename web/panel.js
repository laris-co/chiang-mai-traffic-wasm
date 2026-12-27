// The panel with the pages: beside the map, or below it on an upright screen. It is open, folded away ("fold"), or takes most of the page ("full").
// Beside the map it begins open. Below it, it would take the map's place, so there it begins folded: a tap on a tab shows its place on the map, and only a
// page that has nothing on the map ("reads") opens the panel, until a tab with a place is tapped again.
// The person's hand decides. A plugin whose page or view is on may ask for one of the three (host.panel), and what the hand has done last stays until
// the person has touched something else: whoever opens the list by hand and then does nothing keeps it.
export function makePanel({ below, show, keep = () => {}, was = "" }) {   // below(): is it under the map? show(is): puts it on the page. keep(is): remembers it for this visit
  const first = () => (below() ? "fold" : "open"), had = ["fold", "open", "full"].includes(was) ? was : "";
  let is = had === "fold" ? "fold" : had ? "open" : first(), n = 0, hand = 0, touched = 0, chosen = Boolean(had), lent = false;   // n counts what happened: hand and touched say which was later. chosen: by hand, in this visit. lent: open only for a page that is all words
  const set = (to) => { if (to !== is) { is = to; show(is); } }, byHand = (to) => { hand = ++n; chosen = true; lent = false; set(to); keep(to); };
  return {
    get is() { return is; }, get side() { return below() ? "below" : "left"; },
    touch() { touched = ++n; },
    toggle() { byHand(is === "fold" ? "open" : "fold"); },
    tab(open, reads = false) {   // a tap on a tab. open: on the one whose page is there already
      if (open) { if (is === "fold") byHand("open"); else if (below()) byHand("fold"); }
      else if (reads && is === "fold") { set("open"); lent = true; } else if (!reads && lent) { lent = false; set("fold"); }
    },
    pull(down) { byHand(down ? (is === "full" ? "open" : "fold") : is === "fold" ? "open" : "full"); },   // the row of tabs was pulled down or up
    ask(to) { if (!["fold", "open", "full"].includes(to) || hand > touched) return false; lent = false; set(to); return true; },
    turned(shown) { if (is === "full" || (shown && is === "fold")) set("open"); },   // another page is open. shown: somebody wanted to see it
    moved() { if (!chosen) { lent = false; set(first()); } },   // the screen was turned, and nobody has chosen by hand: as it begins on that side
  };
}
