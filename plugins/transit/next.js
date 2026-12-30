// ดาวจร: when a planet enters its next sign, and which planets of a birth day stand in the same sign. Places only, no meanings.
const DAYS = [0, 1, 0.25, 1, 1, 3, 1, 5, 5, 5, 10, 10], MOST = [0, 40, 4, 400, 120, 500, 200, 1500, 700, 700, 3300, 6200];   // how far one looks at a time, and how long at most
// Gives way now and then (yield), so the picture goes on. In the end { sign, at }, or null when it would be after 2099
export function* nextSign(hora, n, ms, here) {
  const sign = (t) => (hora.at(t, here) ? hora.body(n).sign : null), first = sign(ms), step = DAYS[n] * 864e5; let a = ms, b = ms, i = 0;
  while (true) { b = a + step; const s = sign(b); if (s === null || b - ms > MOST[n] * 864e5) return null; if (s !== first) break; a = b; if (++i % 6 === 0) yield; }
  while (b - a > 2e3) { const m = (a + b) / 2; if (sign(m) === first) a = m; else b = m; } return { sign: sign(b), at: b };
}
export const together = (planet, birth) => birth.filter((b) => b.sign === planet.sign);
