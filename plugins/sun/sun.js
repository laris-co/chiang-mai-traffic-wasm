// Where the Sun stands, and what it gives (nasa.json). Everything here is plain calculation; the test compares it with JPL.
const RAD = Math.PI / 180, DAY = 864e5, HERE = 7 * 36e5;   // Chiang Mai is 7 hours ahead of UTC
export const LAT = 18.7883, LON = 98.9859, STEP = 20;   // STEP: minutes between two places of the Sun when a day is summed up
/** { az, alt } in degrees at a moment, the azimuth from the north over the east. The short formula of the Astronomical Almanac: 0.02 degrees near our time. */
export function sunAt(ms, lat = LAT, lon = LON) {
  const d = ms / DAY - 10957.5, g = (357.528 + 0.9856003 * d) * RAD, l = (280.46 + 0.9856474 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = (23.439 - 4e-7 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), h = (280.46062 + 360.98564737 * d + lon) * RAD - ra, f = lat * RAD;
  return { alt: Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h)) / RAD, az: (Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(h)) / RAD + 360) % 360 };
}
export const midnight = (ms) => Math.floor((ms + HERE) / DAY) * DAY - HERE, monthOf = (ms) => new Date(ms + HERE).getUTCMonth(), hourOf = (ms) => (ms - midnight(ms)) / 36e5;
/** Sunrise and sunset of that day, as minutes after midnight: the upper rim at a level horizon, with the bending of the air. */
export function daylight(ms) {
  const from = midnight(ms), low = (m) => sunAt(from + m * 6e4).alt + 0.833, find = (a, b) => { for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (low(m) > 0 === low(a) > 0) a = m; else b = m; } return (a + b) / 2; };
  return [find(240, 740), find(740, 1200)];
}
/** What a square metre gets at this hour of a typical day of the month, in watts: beam, sky, flat, clear. The figures hold for the middle of their hour. */
export function power(nasa, month, hour) { const h = hour - 0.5, i = Math.floor(h), k = h - i, at = (row) => (row[(i + 24) % 24] || 0) * (1 - k) + (row[(i + 25) % 24] || 0) * k; return { beam: at(nasa.beam[month]), sky: at(nasa.sky[month]), flat: at(nasa.flat[month]), clear: at(nasa.clear[month]) }; }
/** A typical day: { steps: [azimuth, height, watt hours on a square metre of level ground, minutes], sky: watt hours from the sky }. In the open it adds up to what NASA has for that month. */
export function dayOf(nasa, ms, days = 1, unit = 1, gap = STEP) {
  const from = midnight(ms), month = monthOf(ms), steps = []; let beam = 0, sky = 0;
  for (let m = gap / 2; m < 1440; m += gap) { const { az, alt } = sunAt(from + m * 6e4), p = power(nasa, month, m / 60); if (alt < 0.4) continue; const wh = (p.beam * Math.sin(alt * RAD) * gap) / 60; beam += wh; sky += (p.sky * gap) / 60; steps.push([az, alt, wh, Math.round((gap * days) / unit)]); }
  const flat = nasa.flat[month].reduce((a, b) => a + b), fit = (flat / (beam + sky)) * days; for (const s of steps) s[2] *= fit;   // NASA works the three out by different ways: its direct and its scattered light are together 82 to 96 percent of its sum, least in the rains. The sum is what the satellites know best, so both parts are raised alike to meet it
  return { steps, sky: sky * fit, flat, fit: fit / days };
}
/** The year: the 15th of each month stands for all its days, in steps of 40 minutes. The minutes come in tenths of an hour, so that they fit into 16 bits. */
export function yearOf(nasa, year) { return Array.from({ length: 12 }, (_, m) => dayOf(nasa, Date.UTC(year, m, 15, 5), new Date(Date.UTC(year, m + 1, 0)).getUTCDate(), 6, 40)); }
