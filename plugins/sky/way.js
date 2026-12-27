// The way of an aircraft over the earth: where it comes from, where it goes to, how far that is still. The server sends it along with
// the report as `way`: { from, to }, two airports { iata, icao, th, city, name, lat, lon }, or null when nobody knows it.
const EARTH = 6371, rad = Math.PI / 180;
const vec = (lat, lon) => { const p = lat * rad, l = lon * rad; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; };

export function away(lat1, lon1, lat2, lon2) {   // km along the great circle
  const s = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.min(1, Math.sqrt(s)));
}
export function course(lat1, lon1, lat2, lon2) {   // the direction in which the great circle begins, degrees
  const w = (lon2 - lon1) * rad, p = lat1 * rad, q = lat2 * rad;
  return (Math.atan2(Math.sin(w) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(w)) / rad + 360) % 360;
}
export function between(lat1, lon1, lat2, lon2) {   // t from 0 to 1 -> [lat, lon] on the great circle
  const a = vec(lat1, lon1), b = vec(lat2, lon2), w = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) || 1e-9;
  return (t) => { const p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w), [x, y, z] = a.map((v, i) => p * v + q * b[i]); return [Math.atan2(z, Math.hypot(x, y)) / rad, Math.atan2(y, x) / rad]; };
}
export function left(km, kt, type) {   // how long that takes, in words. An airliner that has just taken off is slow, but not for long: it is counted with at least 430
  if (!(kt > 100)) return "";                    // knots (260 with propellers), and with up to ten minutes for the approach
  const v = Math.max(kt, /^(AT[47]|DH8)/.test(type) ? 260 : 430), m = Math.round(((km / (v * 1.852)) * 60 + Math.min(10, km / 8)) / 5) * 5;
  return m < 5 ? "ใกล้ถึงแล้ว" : `อีกราว ${m >= 60 ? `${Math.floor(m / 60)} ชม. ` : ""}${m % 60 ? `${m % 60} นาที` : ""}`.trim();
}
export const code = (s) => s.iata || s.icao, place = (s) => s.th || s.city || s.name;
export const codes = (a) => (a.way ? `${code(a.way.from)} → ${code(a.way.to)}` : ""), places = (a) => (a.way ? `${place(a.way.from)} → ${place(a.way.to)}` : "");
