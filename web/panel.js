// The panel with the pages: beside the map, or below it on an upright screen. It is open, folded away ("fold"), or takes most of the page ("full").
// The person's hand decides. A plugin whose page or view is on may ask for one of the three (host.panel), and what the hand has done last stays until
// the person has touched something else: whoever opens the list by hand and then does nothing keeps it.
export function makePanel({ below, show, keep = () => {}, was = "" }) {   // below(): is it under the map? show(is): puts it on the page. keep(is): remembers it for this visit
  let is = was === "fold" ? "fold" : "open", n = 0, hand = 0, touched = 0;   // n counts what happened: hand and touched say which was later
  const set = (to) => { if (to !== is) { is = to; show(is); } }, byHand = (to) => { hand = ++n; set(to); keep(to); };
  return {
    get is() { return is; }, get side() { return below() ? "below" : "left"; },
    touch() { touched = ++n; },
    toggle() { byHand(is === "fold" ? "open" : "fold"); },
    tab(open) { if (is === "fold") byHand("open"); else if (open && below()) byHand("fold"); },   // a tap on a tab, open: on the one whose page is there already
    pull(down) { byHand(down ? (is === "full" ? "open" : "fold") : is === "fold" ? "open" : "full"); },   // the row of tabs was pulled down or up
    ask(to) { if (!["fold", "open", "full"].includes(to) || hand > touched) return false; set(to); return true; },
    turned(shown) { if (is === "full" || (shown && is === "fold")) set("open"); },   // another page is open. shown: somebody wanted to see it
  };
}
