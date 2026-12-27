// How many vehicles are on the road at which time. These are our own thoughts and not a measurement: nobody publishes counts for Chiang Mai. We ask why
// people are on the road, and give each reason its hour of the day, how long it lasts and how much it weighs on each kind of day. All numbers are
// round on purpose: whoever knows better changes them here.
const HOUR = 36e5, DAY = 24 * HOUR, HERE = 7 * HOUR;   // Chiang Mai is 7 hours ahead of UTC, all year
const NIGHT = 0.05;   // somebody is always under way
const REASONS = [   // when it is at its height (hours), how wide it spreads, and its weight on a day of: Monday to Thursday, Friday, Saturday, Sunday, a feast
  { hour: 7.75, wide: 0.8, week: 0.55, friday: 0.55, saturday: 0.1, sunday: 0.05, festival: 0.15 },   // to school and to work
  { hour: 13, wide: 3.5, week: 0.45, friday: 0.5, saturday: 0.65, sunday: 0.6, festival: 0.9 },       // errands, markets, visitors, deliveries
  { hour: 17.5, wide: 1.3, week: 0.6, friday: 0.7, saturday: 0.35, sunday: 0.3, festival: 0.6 },      // home again
  { hour: 20, wide: 2, week: 0.15, friday: 0.3, saturday: 0.35, sunday: 0.2, festival: 0.7 },         // out in the evening
];
const FULLEST = 0.9;   // in the fullest hour of a Friday everybody takes this much longer: nearly twice as long

export const KINDS = [["week", "จ–พฤ"], ["friday", "ศุกร์"], ["saturday", "เสาร์"], ["sunday", "อาทิตย์"], ["festival", "เทศกาล"]];
// The days on which the city is full of visitors: New Year, Songkran, Loy Krathong (Yi Peng) with the two days before and one after
const LOY = ["2026-11-24", "2027-11-13", "2028-11-01", "2029-11-20", "2030-11-10", "2031-11-29"], FEAST = [["12-29", "12-31"], ["01-01", "01-03"], ["04-11", "04-16"]];
// Public holidays with a date of their own: no school and no office, so they go like a Saturday
const FREE = ["04-06", "05-01", "05-04", "06-03", "07-28", "08-12", "10-13", "10-23", "12-05", "12-10"];
/** What kind of day it is in Chiang Mai at this moment, and the hour there with its fraction. */
export function dayOf(ms) {
  const d = new Date(ms + HERE), iso = d.toISOString(), md = iso.slice(5, 10), n = d.getUTCDay(), hour = ((ms + HERE) % DAY) / HOUR;
  const feast = FEAST.some(([a, b]) => md >= a && md <= b) || LOY.some((l) => { const gap = (Date.parse(iso.slice(0, 10)) - Date.parse(l)) / DAY; return gap >= -2 && gap <= 1; });
  return { kind: feast ? "festival" : n === 0 ? "sunday" : n === 6 || FREE.includes(md) ? "saturday" : n === 5 ? "friday" : "week", hour };
}
const near = (hour, at) => { const d = Math.abs(hour - at) % 24; return Math.min(d, 24 - d); };   // hours between two times of the day, over midnight too
const sum = (kind, hour) => NIGHT + REASONS.reduce((s, r) => s + r[kind] * Math.exp(-0.5 * (near(hour, r.hour) / r.wide) ** 2), 0);
const top = (kind) => { let most = 0; for (let h = 0; h < 24; h += 0.25) most = Math.max(most, sum(kind, h)); return most; };
/** How full the streets are: 1 is the fullest moment of a usual week, a Friday when people go home. */
export function makeHours() {
  const full = top("friday"), share = (kind, hour) => sum(kind, hour) / full;
  return { share, slower: (kind, hour) => 1 + FULLEST * share(kind, hour), bars: (kind) => Array.from({ length: 24 }, (_, h) => share(kind, h + 0.5)), most: top("festival") / full };
}
