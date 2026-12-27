// How much does check.mjs notice? Each mutant below is engine.js with ONE rule changed. check.mjs then runs with the
// mutant as the second engine and has to say NOT EQUAL. Run from the root of the repository:
//   bun tests/mutants.mjs            every mutant, with the short check
//   bun tests/mutants.mjs name ...   only these
// The last entry of a mutant, when there is one, says why no run can notice it: the change has no effect at all, or it
// needs two sums to be equal to the last digit, which random traffic does not produce. Those are expected to pass.
// The files go to node_modules/.cache/mutants. When engine.js changes, a text below may no longer be found: fix it here.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url).pathname, src = new URL("../src/", import.meta.url).pathname, out = new URL("../node_modules/.cache/mutants/", import.meta.url).pathname;
const HIDE = "{ MAT[m] = 0; MAT[m + 2] = 0; MAT[m + 5] = 0; MAT[m + 8] = 0; MAT[m + 10] = 0; MAT[m + 12] = 0; MAT[m + 14] = 0; continue; }";
const TIE = "only on a sum equal to the last digit", NEVER = "no effect: the case cannot happen";
const MUTANTS = [
  ["none", "no change at all: the check must pass", "export const VMAX = 13;", "export const VMAX = 13;", "the control"],
  // planning
  ["four-fail-list", "after four failed tries the vehicle goes to a node of the wrong list", "const n = pick(vFlag[i] & 1 ? lDownBig : lArea);", "const n = pick(lArea);"],
  ["four-fail-stay", "after four failed tries the vehicle is not moved", "if (n !== NONE) NODE[i] = n;", ""],
  ["path-kept", "after four failed tries the old path is kept", "ON[i] = 0; PLEN[i] = 0;", "ON[i] = 0;"],
  ["trip-count", "a failed planning counts as a trip", "ON[i] = 0; PLEN[i] = 0;", "ON[i] = 0; PLEN[i] = 0; TRIP[i]++;"],
  ["one-edge-ok", "a route of one edge is taken as a trip", "if (m > 1) {", "if (m > 0) {"],
  ["trip-end-list", "after 30 misses for a trip end: always the area list", "return pick(down ? lDownBig : lArea);", "return pick(lArea);"],
  ["old-city", "a vehicle of the old city takes trip ends anywhere", "need = down ? 4 : 2,", "need = 2,"],
  ["small-roads", "the smaller roads are taken half of the time, not four times in ten", "small = rnd() < 0.4,", "small = rnd() < 0.5,"],
  ["tries-29", "29 tries for a trip end instead of 30", "TRIES = 30,", "TRIES = 29,"],
  ["appear-start", "a vehicle appears at the start of its first edge", "D[i] = rnd() * LEN[i];", "D[i] = rnd() * 0;"],
  ["probe-tiny", "a direction is thrown away below 1e-9 instead of 1e-12", "while (q >= 1 || q < 1e-12);", "while (q >= 1 || q < 1e-9);", "once in a thousand million draws"],
  // routes
  ["heap-tie", "route heap: of two equal keys the other child goes up", "if (m + 1 < n && hF[m + 1] < hF[m]) m++;", "if (m + 1 < n && hF[m + 1] <= hF[m]) m++;"],
  ["relax-le", "route: an equally good way replaces the one found first", "if (gSeen[v] !== run || nd < gDist[v]) {", "if (gSeen[v] !== run || nd <= gDist[v]) {"],
  ["hypot", "route guess with Math.hypot instead of sqrt", "f = nd + Math.sqrt(dx * dx + dz * dz) / VMAX;", "f = nd + Math.hypot(dx, dz) / VMAX;", "differs in the last digit at most, and no route on these maps changes with it"],
  // driving
  ["edge-le", "a move that ends exactly at the end of an edge stays on it", "if (move < left) { D[i] += move; move = 0; }", "if (move <= left) { D[i] += move; move = 0; }", TIE],
  ["speed-next-edge", "the rest of a frame's move takes the speed of each new edge", "          if (++PI[i] >= PLEN[i]) newTrip(i); else enter(i, paths[i][PI[i]]);", "          const vOld = VK[i]; if (++PI[i] >= PLEN[i]) newTrip(i); else enter(i, paths[i][PI[i]]);\n          if (ON[i]) move = (move * VK[i]) / vOld;"],
  ["on-count", "a vehicle that waits for its first route is counted as on the road", "        if (!ON[i]) " + HIDE + "\n      }", "        if (!ON[i]) { on++; " + HIDE.slice(2) + "\n      }"],
  ["n-clamp", "more vehicles asked for than there are: not cut down", "if (n > nv) n = nv;", ""],
  // heading and matrix
  ["no-snap", "a vehicle that has just appeared turns slowly towards its road", "snap = true;", "snap = false;"],
  ["uturn-090", "nearly a U-turn starts at -0.90 instead of -0.95", "if (hx * ux + hz * uz < -0.95)", "if (hx * ux + hz * uz < -0.9)"],
  ["uturn-side", "nearly a U-turn swings round by the other side", "{ tx = -hz; tz = hx; }", "{ tx = hz; tz = -hx; }"],
  ["heading-zero", "a heading of length zero points south instead of along the road", "if (q < 1e-12) { hx = ux; hz = uz; } else", "if (q < 1e-12) { hx = 0; hz = 1; } else", NEVER],
  ["hide-after-fail", "a vehicle that lost its route in this frame is still drawn", "      if (!ON[i]) " + HIDE + "\n      on++;", "      if (!ON[i]) continue;\n      on++;"],
  ["hide-waiting", "a waiting vehicle keeps its old matrix", "        if (!ON[i]) " + HIDE + "\n      }", "        if (!ON[i]) continue;\n      }", "no effect: it was hidden in the frame it lost its route"],
  ["mat15", "the last number of the matrix stays 0", "HZ[i] = 1; MAT[i * 16 + 15] = 1;", "HZ[i] = 1;"],
];

const flags = process.argv.slice(2).filter((a) => a.startsWith("--")), only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const once = (s, find, put, name) => { const n = s.split(find).length - 1; if (n !== 1) throw new Error(`${name}: "${find.slice(0, 60)}" is ${n} times in engine.js, expected once`); return s.replace(find, () => put); };
const engine = once(once(readFileSync(src + "engine.js", "utf8"), 'from "./pack.js";', `from "${src}pack.js";`, "import"), 'from "./sky.js";', `from "${src}sky.js";`, "import");
mkdirSync(out, { recursive: true });
const queue = MUTANTS.filter((m) => !only.length || only.includes(m[0])).map(([name, what, find, put, quiet]) => { writeFileSync(out + name + ".js", once(engine, find, put, name)); return { name, what, quiet }; });
const total = queue.length, results = [], LIMIT = flags.length ? 900000 : 30000;   // the short check takes a few seconds
const worker = async () => {
  for (let m; (m = queue.shift()); ) {
    const p = Bun.spawn(["bun", here + "check.mjs", out + m.name + ".js", ...(flags.length ? flags : ["--quick"])], { stdout: "pipe", stderr: "pipe" });
    let late = false; const clock = setTimeout(() => { late = true; p.kill(); }, LIMIT);   // a wrong engine may loop for ever: that counts as noticed
    const [text] = await Promise.all([new Response(p.stdout).text(), p.exited]), lines = text.trim().split("\n"), last = lines[lines.length - 1];
    clearTimeout(clock);
    const first = lines.findIndex((l) => l.startsWith("FAIL")), noticed = last !== "ALL EQUAL";
    m.noticed = noticed; m.bad = noticed === Boolean(m.quiet);
    results.push(m);
    console.log(`${m.name.padEnd(16)} ${(noticed ? "noticed" : "not noticed").padEnd(12)} ${m.what}` + (m.quiet ? `\n${" ".repeat(30)}expected to pass: ${m.quiet}` : "") + (noticed && first >= 0 ? `\n${" ".repeat(30)}${lines[first].replace(/^FAIL\s+/, "")}: ${(lines[first + 1] || "").trim().slice(0, 150)}` : "") + (late ? `\n${" ".repeat(30)}stopped after ${LIMIT / 1000} s: it did not end` : ""));
  }
};
await Promise.all([worker(), worker()]);
const real = results.filter((m) => !m.quiet), bad = results.filter((m) => m.bad);
console.log(`\n${real.filter((m) => m.noticed).length} of ${real.length} changed rules noticed; ${results.length - real.length} of ${total} are changes that no run can notice (the control among them)`);
if (bad.length) console.log("NOT AS EXPECTED: " + bad.map((m) => m.name).join(", "));
process.exit(bad.length ? 1 : 0);
