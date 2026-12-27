// How many vehicles are on the road at which time. Nobody publishes counts for Chiang Mai, but TomTom measures there, for every hour, how much
// longer a trip takes than on empty roads (hours.json). From that one can tell how many are under way together:
//
//   the more there are, the longer each one takes:    longer = a * flow^(1/P)      flow: how many pass in an hour
//   under way at one moment are  flow * time, so:     cars = longer^P * (1 + longer)
//
// P comes from TomTom's own figures: in the evening rush the measured vehicles were together 1.578 times as long on the road as in the morning rush,
// with trips 82.4 and 55.8 percent longer. That gives 0.767. The busiest hour is then 9.7 percent of a working day, as counts in other cities have it.
// So this is an estimate; it says when the streets are fuller or emptier, and by how much, not how many vehicles there really are.
const P = 0.767, HOUR = 36e5, DAY = 24 * HOUR, HERE = 7 * HOUR;   // Chiang Mai is 7 hours ahead of UTC, all year
const under = (percent) => percent ** P * (1 + percent / 100);

export const KINDS = [["week", "จ–พฤ"], ["friday", "ศุกร์"], ["saturday", "เสาร์"], ["sunday", "อาทิตย์"], ["festival", "เทศกาล"]];
// The days on which the city is as full as on the busiest one: New Year, Songkran, Loy Krathong (Yi Peng) with the two days before and one after
const LOY = ["2026-11-24", "2027-11-13", "2028-11-01", "2029-11-20", "2030-11-10", "2031-11-29"], FEAST = [["12-29", "12-31"], ["01-01", "01-03"], ["04-11", "04-16"]];
// Public holidays with a date of their own. Nobody has figures for them: they get the hours of a Saturday
const FREE = ["04-06", "05-01", "05-04", "06-03", "07-28", "08-12", "10-13", "10-23", "12-05", "12-10"];
/** What kind of day it is in Chiang Mai at this moment, and the hour there with its fraction. */
export function dayOf(ms) {
  const d = new Date(ms + HERE), iso = d.toISOString(), md = iso.slice(5, 10), n = d.getUTCDay(), hour = ((ms + HERE) % DAY) / HOUR;
  const feast = FEAST.some(([a, b]) => md >= a && md <= b) || LOY.some((l) => { const gap = (Date.parse(iso.slice(0, 10)) - Date.parse(l)) / DAY; return gap >= -2 && gap <= 1; });
  return { kind: feast ? "festival" : n === 0 ? "sunday" : n === 6 || FREE.includes(md) ? "saturday" : n === 5 ? "friday" : "week", hour };
}
/** hours.json -> how full the streets are: 1 is the busiest hour of a usual week, Friday from five to six in the evening. */
export function makeHours(table) {
  const full = under(Math.max(...table.friday)), at = (kind, hour) => { const h = hour - 0.5, i = Math.floor(h), k = h - i, v = (n) => table[kind][((n % 24) + 24) % 24]; return v(i) * (1 - k) + v(i + 1) * k; };   // a figure holds for the middle of its hour
  return {
    share: (kind, hour) => under(at(kind, hour)) / full, slower: (kind, hour) => 1 + at(kind, hour) / 100,
    bars: (kind) => table[kind].map((c) => under(c) / full), most: under(Math.max(...table.festival)) / full, source: table.source, url: table.url,
  };
}
