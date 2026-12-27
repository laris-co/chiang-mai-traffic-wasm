// Which stand an aircraft has gone to. The receivers do not see behind the terminal: an aircraft that comes in falls silent on the taxiway, some
// hundred metres before its stand. So this is a guess: the nearest free stand on which it fits, rather one ahead of it than one behind. The stands,
// their lines and the largest type for each are those of the AIP.
const LONG = { ATR72: 27.2, DH8D: 32.8, "B737-400": 36.4, A320neo: 37.6, "B737-900": 42.1, A300: 54.1, "B747-400": 76 }, WINGS = 34;   // metres. A 777-300ER is longer than a 747-400, but no wider: it goes there too; two stands closer to each other than that cannot be used together
/** stands: airport.json. a: { x, z, track, long }. used: the stands that are taken. Gives { ref, x, z, track } for the middle of the aircraft, or null. */
export function standFor(stands, { x, z, track, long }, used) {
  const t = (track * Math.PI) / 180, end = (s) => s.p.at(-1), full = stands.filter((s) => used.has(s.ref)); let best = null, least = Infinity;
  for (const s of stands) {
    if (!(LONG[s.largest] + 0.5 >= long) || full.some((f) => Math.hypot(end(f)[0] - end(s)[0], end(f)[1] - end(s)[1]) < WINGS)) continue;   // a stand without a largest type is not for airliners
    const dx = end(s)[0] - x, dz = end(s)[1] - z, cost = Math.hypot(dx, dz) + (dx * Math.sin(t) - dz * Math.cos(t) < 0 ? 300 : 0) + (LONG[s.largest] - long) * 2; if (cost < least) { least = cost; best = s; }
  }
  if (!best) return null; const [a, b] = best.p.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, back = long / 2 + 6;   // the nose stops some metres before the end of the line
  return { ref: best.ref, x: b[0] - ux * back, z: b[1] - uz * back, track: ((Math.atan2(ux, -uz) * 180) / Math.PI + 360) % 360 };
}
