// How long the aircraft are that fly over northern Thailand, and how high they are over the runway of Chiang Mai.

// Metres from nose to tail, by ICAO type designator, as the makers give them; helicopters with their rotors turning. A
// designator can stand for more than one model: then it is the one seen most (C208: the long Grand Caravan).
export const LENGTH = {
  // airliners
  A19N: 33.84, A20N: 37.57, A21N: 44.51, A318: 31.44, A319: 33.84, A320: 37.57, A321: 44.51, A306: 54.1, A30B: 53.6, A310: 46.66,
  A332: 58.82, A333: 63.66, A338: 58.82, A339: 63.66, A342: 59.4, A343: 63.66, A345: 67.93, A346: 75.36, A359: 66.8, A35K: 73.79, A388: 72.72,
  B733: 33.4, B734: 36.45, B735: 31.01, B736: 31.24, B737: 33.63, B738: 39.47, B739: 42.11, B37M: 35.56, B38M: 39.5, B39M: 42.16, B3XM: 43.79,
  B742: 70.66, B744: 70.66, B748: 76.25, B752: 47.32, B753: 54.43, B762: 48.51, B763: 54.94, B764: 61.37, B772: 63.73, B77L: 63.73, B773: 73.86, B77W: 73.86, B788: 56.72, B789: 62.81, B78X: 68.28,
  MD11: 61.2, MD82: 45.06, C919: 38.9, AJ27: 33.46, SU95: 29.94, E170: 29.9, E75L: 31.67, E75S: 31.67, E190: 36.25, E195: 38.66, E290: 36.25, E295: 41.51,
  CRJ2: 26.77, CRJ7: 32.3, CRJ9: 36.2, CRJX: 39.1, E135: 26.33, E145: 29.87, F70: 30.91, F100: 35.53, RJ85: 28.6, B463: 30.99,
  // turboprops
  AT43: 22.67, AT45: 22.67, AT46: 22.67, AT72: 27.17, AT73: 27.17, AT75: 27.17, AT76: 27.17, DH8A: 22.25, DH8B: 22.25, DH8C: 25.7, DH8D: 32.8, SF34: 19.73, SB20: 27.28, F50: 25.25, MA60: 24.71, JS41: 19.25, L410: 14.42, B190: 17.63, D228: 16.56, DHC6: 15.77,
  C208: 12.68, PC12: 14.4, TBM7: 10.64, TBM8: 10.64, TBM9: 10.74, B350: 14.22, BE20: 13.34, BE9L: 10.82, P180: 14.41, AC90: 13.52, PC6T: 10.9,
  // business jets
  C510: 12.37, C525: 12.98, C25A: 14.53, C25B: 15.59, C25C: 16.26, C550: 14.39, C560: 14.91, C56X: 16, C680: 19.35, C68A: 18.97, C700: 22.3, C750: 22.05, CL30: 20.92, CL35: 20.92, CL60: 20.85, GL5T: 29.5, GLEX: 30.3, GL7T: 33.88,
  G280: 20.3, GLF4: 26.92, GLF5: 29.39, GLF6: 30.4, GA5C: 27.79, GA6C: 29.29, F2TH: 20.23, F900: 20.21, FA7X: 23.38, FA8X: 24.46, H25B: 15.6, LJ35: 14.83, LJ45: 17.6, LJ60: 17.88, E50P: 12.82, E55P: 15.64, E35L: 26.33, E545: 19.69, E550: 20.74, HDJT: 12.99, PC24: 16.85, PRM1: 14.02,
  // light aircraft
  C150: 7.3, C152: 7.34, C172: 8.28, C182: 8.84, C206: 8.61, C210: 8.59, P28A: 7.3, PA34: 8.72, PA44: 8.41, SR20: 7.92, SR22: 7.92, DA40: 8.06, DA42: 8.56, DA62: 9.19, BE36: 8.38, BE58: 9.09, P06T: 8.69,
  // the air force, the rain makers and other government aircraft
  F16: 15.06, F5: 14.7, SB39: 14.1, T50: 13.14, AJET: 13.23, L39: 12.13, PC9: 10.69, TEX2: 10.16, C130: 29.79, C30J: 29.79, C17: 53.04, A400: 45.1, K35R: 41.53, C27J: 22.7, C295: 24.5, CN35: 21.4, C212: 16.15, DC3T: 20.66, P3: 35.61, P8: 39.47,
  // helicopters
  A109: 13.04, A139: 16.66, A169: 14.65, AS50: 12.94, AS65: 13.73, EC20: 11.52, EC25: 19.5, EC30: 12.64, EC35: 12.26, EC45: 13.64, B06: 11.82, B407: 12.7, B412: 17.1, B429: 13.1, UH1: 17.6, H60: 19.76, S76: 16, S92: 20.88, H47: 30.1, MI8: 25.35, KA32: 15.9, R22: 8.74, R44: 11.66, R66: 11.66,
};
// For a type that is not in the list, by the class the aircraft sends of itself: light, small, large, large with a strong wake, heavy, fast, helicopter; glider, balloon
const CLASS = { A1: 8.5, A2: 16, A3: 37.6, A4: 47.3, A5: 65, A6: 15, A7: 14, B1: 7.5, B2: 20 };
export const USUAL = 37.6;   // an A320: most of what lands at Chiang Mai is about that long
export const lengthOf = (type, kind) => LENGTH[type] ?? CLASS[kind] ?? USUAL;

// The runway is not level. Thresholds of the AIP of Thailand, VTCC AD 2.12: 18 is 315.740 m over the sea at 184651.80N, 36 is
// 306.944 m at 184510.94N; it is taken as straight in between, and as level beyond. z as everywhere: metres south of 18.7883 N.
const NORTH = [801.5, 315.74], SOUTH = [3901.3, 306.944], FOOT = 0.3048, clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const groundAt = (z) => NORTH[1] + (SOUTH[1] - NORTH[1]) * clamp((z - NORTH[0]) / (SOUTH[0] - NORTH[0]));

// Satellites count the height from the ellipsoid, which lies 39.0 m (north end) to 39.4 m (south end) over the sea here (the
// same table). The aerial is on the roof of the aircraft, some 5.5 m over its wheels. So an aircraft that stands at the airport
// reads 875 to 925 feet.
const GEOID = 39.2, ROOF = 5.5;
// The lowlands lie deeper than the runway, the sea by 312 m: a height may be less than 0. What stands on which ground, the page knows.
const LEAST = -320;
export const heightOver = (ftOverEllipsoid, z) => Math.max(LEAST, ftOverEllipsoid * FOOT + GEOID - ROOF - groundAt(z));

// But not every aircraft counts it like that: of 11 seen low over Chiang Mai on 27 December 2026 (airliners of Airbus and of
// Boeing), 4 or 5 counted from the sea. With heightOver() they fly 39 m too high, on the final approach too. The height from air
// pressure has no such doubt when the pressure at the sea, the QNH, is known: at the airport it is right within a step of 25
// feet. Further up it is too low, by 4.3 per cent on that day (24 degrees at the airport), because the air is warmer than the
// altimeter thinks. So: air pressure near the ground, satellites above 1,500 m, and one glides into the other.
//   baro, geom: feet, as the aircraft sends them (alt_baro, alt_geom); qnh: hPa, see qnhOf; z: where it is
const WARM = 1.043;
export function heightOf({ baro, geom, qnh }, z) {
  const has = (v) => typeof v === "number" && Number.isFinite(v), air = has(baro) ? (baro * FOOT + ((has(qnh) ? qnh : 1013.25) - 1013.25) * 8.3 - groundAt(z)) * WARM : null, sat = has(geom) ? heightOver(geom, z) : null;
  if (air === null || sat === null) return Math.max(LEAST, air ?? sat ?? 0);
  if (!has(qnh)) return sat;
  return Math.max(LEAST, air + (sat - air) * clamp((air - 600) / 900));
}
// The QNH of Chiang Mai as the pilots around it have set it: the middle one of all who are below 10,000 feet and within 40 miles.
// list: [{ baro, qnh, x, z }]; null when there is nobody. It changes by one or two in a few hours: the last one may be kept.
export function qnhOf(list) {
  const v = list.filter((p) => p.baro < 10000 && p.qnh > 980 && p.qnh < 1045 && Math.hypot(p.x + 2425, p.z - 2350) < 74000).map((p) => p.qnh).sort((a, b) => a - b);
  return v.length ? v[v.length >> 1] : null;
}
