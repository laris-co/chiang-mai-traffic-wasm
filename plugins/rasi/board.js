// ผังราศีจักร: a circle cut into twelve, เมษ at the top and the signs against the clock. Drawn from { sign, mark, asc } with SVG.
const R = 100, B = 22, NS = "http://www.w3.org/2000/svg", el = (n, at, text) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; };
// Three kinds of compartment, for the signs 0, 1 and 2; y is up. A quarter turn against the clock gives the next three.
const INSIDE = [(x, y) => y > B && Math.abs(x) < B, (x, y) => x < -B && y > -x, (x, y) => y > B && y < -x], MIDDLE = [[0, 62], [-39, 68], [-68, 39]], quarter = ([x, y], n) => { for (; n > 0; n--) [x, y] = [-y, x]; return [x, y]; };
// n places in compartment 0, 1 or 2 that do not touch each other or a line; smaller letters when there are many
function places(kind, n) { for (let s = 1; ; s *= 0.86) { const w = 6.2 * s, h = 8.4 * s, found = [], [mx, my] = MIDDLE[kind];
  for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x = mx + i * w * 2, y = my + j * h * 2; if ([-1, 1].every((a) => [-1, 1].every((b) => INSIDE[kind](x + a * w, y + b * h) && Math.hypot(x + a * w, y + b * h) < R - 1.5))) found.push([x, y]); }
  if (found.length >= n || s < 0.3) return { size: 14 * s, at: found.sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my)).slice(0, n).sort((p, q) => q[1] - p[1] || p[0] - q[0]) }; } }
// outer: a second set of planets, on a ring of its own round the first
export function drawChart(svg, names, bodies, middle, outer = null) {
  const far = outer ? 133 : 110; svg.setAttribute("viewBox", outer ? "-148 -148 296 296" : "-126 -126 252 252");
  svg.replaceChildren(); const put = (n, at, text) => svg.append(el(n, at, text)), d = Math.SQRT1_2 * R, c = Math.sqrt(R * R - B * B), first = bodies.find((b) => b.asc)?.sign;
  if (first !== undefined) { const kind = first % 3, p = [[[-B, B], [-B, c], [B, c], [B, B]], [[-B, B], [-d, d], [-B, c]], [[-B, B], [-c, B], [-d, d]]][kind].map((q) => quarter(q, Math.floor(first / 3))), f = ([x, y]) => `${x.toFixed(3)} ${(-y).toFixed(3)}`; put("path", { class: "first", d: kind === 2 ? `M${f(p[0])}L${f(p[2])}A100 100 0 0 0 ${f(p[1])}Z` : `M${f(p[0])}L${f(p[1])}A100 100 0 0 1 ${f(p[2])}${kind ? "" : "L" + f(p[3])}Z` }); }
  put("path", { class: "lines", d: `M-100 0A100 100 0 1 1 100 0A100 100 0 1 1-100 0M${-B} ${-c}V${c}M${B} ${-c}V${c}M${-c} ${-B}H${c}M${-c} ${B}H${c}` + [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => `M${a * B} ${b * B}L${a * d} ${b * d}`).join("") });
  names.forEach((n, i) => { const a = (90 + 30 * i) * Math.PI / 180, sideways = i % 6 === 3; put("text", { class: "name", x: far * Math.cos(a), y: -far * Math.sin(a), ...(sideways ? { transform: `rotate(${i === 3 ? -90 : 90} ${far * Math.cos(a)} ${-far * Math.sin(a)})` } : {}) }, n); });
  for (let i = 0; i < 12; i++) { const here = bodies.filter((b) => b.sign === i); if (!here.length) continue; const p = places(i % 3, here.length); here.forEach((b, k) => { const [x, y] = quarter(p.at[k], Math.floor(i / 3)); put("text", { class: b.asc ? "star asc" : "star", x, y: -y, "font-size": p.size }, b.mark); }); }
  if (outer) {
    put("circle", { class: "lines", r: 122 }); for (let i = 0; i < 12; i++) { const a = (75 + 30 * i) * Math.PI / 180; put("path", { class: "lines", d: `M${(100 * Math.cos(a)).toFixed(2)} ${(-100 * Math.sin(a)).toFixed(2)}L${(122 * Math.cos(a)).toFixed(2)} ${(-122 * Math.sin(a)).toFixed(2)}` });
      const here = outer.filter((b) => b.sign === i), gap = Math.min(7, 25 / here.length); here.forEach((b, k) => { const w = (90 + 30 * i + (k - (here.length - 1) / 2) * gap) * Math.PI / 180; put("text", { class: "star out", x: 111 * Math.cos(w), y: -111 * Math.sin(w), "font-size": Math.min(13, gap * 2.1) }, b.mark); }); }
  }
  put("text", { class: "middle", x: 0, y: 0 }, middle);
}
