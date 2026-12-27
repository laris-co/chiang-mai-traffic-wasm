// How long the shadow of something is on level ground, and where it points. The place of the Sun by the short formula of the Astronomical Almanac:
// 0.02 degrees near our time, far finer than the height of a temple is known.
const RAD = Math.PI / 180, SIDES = ["เหนือ", "ตะวันออกเฉียงเหนือ", "ตะวันออก", "ตะวันออกเฉียงใต้", "ใต้", "ตะวันตกเฉียงใต้", "ตะวันตก", "ตะวันตกเฉียงเหนือ"];
/** { up: false, rim, early } while the Sun is less than 1 degree over the horizon (rim: some of it is still to be seen; early: in the morning), else { up, metres, bearing, towards }; bearing from the north over the east */
export function shadowOf(high, ms, lat, lon) {
  const d = ms / 864e5 - 10957.5, g = (357.528 + 0.9856003 * d) * RAD, l = (280.46 + 0.9856474 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = (23.439 - 4e-7 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), h = (280.46062 + 360.98564737 * d + lon) * RAD - ra, f = lat * RAD;
  const alt = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h)), az = Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(h)) / RAD;
  if (alt < RAD) return { up: false, rim: alt > -0.833 * RAD, early: ((((ms / 36e5 + lon / 15) % 24) + 24) % 24) < 12 }; const bearing = Math.round((az + 540) % 360); return { up: true, metres: Math.round(high / Math.tan(alt)), bearing, towards: SIDES[Math.round(bearing / 45) % 8] };
}
