// The lanterns, on a made-up host without a browser:  bun tests/lanterns.mjs   (part of `bun run check`)
import { Group, PerspectiveCamera } from "three";
import lanterns from "../plugins/lanterns/index.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const el = () => ({ textContent: "" }), page = { innerHTML: "", querySelector: el, querySelectorAll: () => [] }, group = new Group(); let step, draw;
const host = { page, group, camera: new PerspectiveCamera(), map: { xz: (lat, lon) => [(lon - 98.9859) * 105387, (18.7883 - lat) * 110640] }, step: (f) => (step = f), draw: (f) => (draw = f), every() {}, view() {}, hint() {}, fact() {}, expose: {} };
lanterns(host); const { release, count } = host.expose, mesh = group.children[0];
draw(); check(count() === 0 && mesh.count === 0, "none at first");
release(9000); draw(); check(count() === 5000 && mesh.count === 5000 && group.children.length === 1, "never more than 5,000, all in one draw call");
for (let t = 0; t < 60; t += 0.05) step(0.05); draw(); const m = mesh.instanceMatrix.array; let high = 0; for (let i = 0; i < count(); i++) high = Math.max(high, m[i * 16 + 13]); check(high > 100 && high < 60 * 3.7 && m.every(Number.isFinite), `after a minute the highest is ${Math.round(high)} m up`);
for (let t = 0; t < 700; t += 0.05) step(0.05); draw(); check(count() === 0 && mesh.count === 0, "all go out in the end");
console.log(bad ? `${bad} FAILED` : "LANTERNS: ALL PASSED"); process.exit(bad ? 1 : 0);
