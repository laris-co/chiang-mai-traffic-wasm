// The arrows of the one-way roads, without a browser: they stand on one-way roads only, point the way those are driven, and
// turn the right way round the moat: clockwise on the outer ring, against the clock on the inner one.
//   bun tests/arrows.mjs
import { readFileSync } from "node:fs";
import { arrow, arrows } from "../web/arrows.js";

const { roads } = JSON.parse(readFileSync(new URL("../web/city.json", import.meta.url), "utf8")), all = arrows(roads);
const OUTER = ["มณีนพรัตน์", "ชัยภูมิ", "คชสาร", "ช่างหล่อ", "บุญเรืองฤทธิ์"], INNER = ["ศรีภูมิ", "อารักษ์", "บำรุงบุรี", "มูลเมือง"];
let failed = 0;
const check = (name, ok, seen) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${seen}`); };

const wrong = all.filter(([x, z, ux, uz, r]) => !r.one || !r.p.slice(1).some(([x2, z2], i) => {   // on a piece of its road that goes the same way?
  const [x1, z1] = r.p[i], dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz) || 1, t = ((x - x1) * dx + (z - z1) * dz) / l;
  return t > -0.1 && t < l + 0.1 && Math.abs((x - x1) * dz - (z - z1) * dx) / l < 0.1 && (ux * dx + uz * dz) / l > 0.7;
}));
check("arrows stand on one-way roads and point the way they are driven", all.length > 1000 && !wrong.length, `${all.length} arrows, ${wrong.length} wrong`);

for (const [what, names, turn] of [["the outer ring of the moat runs clockwise", OUTER, 1], ["the inner ring runs against the clock", INNER, -1]]) {
  const seen = names.map((n) => {   // the middle of the old city is 0, 0; z goes south, so x*uz - z*ux > 0 is clockwise
    const mine = all.filter((a) => a[4].n === "ถนน" + n && Math.hypot(a[0], a[1]) < 1500);
    return [n, mine.length, mine.filter(([x, z, ux, uz]) => (x * uz - z * ux) * turn > 0).length];
  });
  check(what, seen.every(([, n, good]) => n > 2 && good === n), seen.map(([n, k, good]) => `${n} ${good} of ${k}`).join(", "));
}

const out = []; arrow(out, [100, 50, 0, 1], 10);   // an arrow to the south
const tips = []; for (let i = 0; i < out.length; i += 3) if (out[i + 2] === Math.max(...out.filter((_, j) => j % 3 === 2))) tips.push([out[i], out[i + 2]]);
check("the head of an arrow is at its front", tips.length === 1 && tips[0][0] === 100 && tips[0][1] === 55, JSON.stringify(tips));

process.exit(failed ? 1 : 0);
