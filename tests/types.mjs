// types.js: lengths and heights, against the AIP and against aircraft that were seen on their final approach.
//   bun tests/types.mjs [types.js]
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const { LENGTH, USUAL, lengthOf, groundAt, heightOver, heightOf, qnhOf } = await import(process.argv[2] ? pathToFileURL(resolve(process.argv[2])).href : "../plugins/sky/types.js");
let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; }, near = (a, b, e) => Math.abs(a - b) <= e;

const all = Object.entries(LENGTH);
check(all.length >= 100 && all.every(([k, v]) => /^[A-Z][A-Z0-9]{1,3}$/.test(k) && v > 7 && v < 77), `${all.length} types, all with a designator of 2 to 4 signs and a length between 7 and 77 m`);
check(lengthOf("AT76") === 27.17 && lengthOf("B77W") === 73.86 && lengthOf("ZZZZ") === USUAL && lengthOf("", "A7") === 14 && lengthOf(undefined) === USUAL, "a type that is not known gets the length of its class, or the usual one");
check(near(groundAt(801.5), 315.74, 1e-9) && near(groundAt(3901.3), 306.944, 1e-9) && near(groundAt(2351.4), 311.342, 0.001) && groundAt(-9e4) === 315.74 && groundAt(9e4) === 306.944, "the runway: 315.740 m at threshold 18, 306.944 m at threshold 36, straight between them");
check(near(heightOver(900, 2200), -3.75, 0.1) && near(heightOver(925, 2200), 3.9, 0.1) && near(heightOver(900, 3900), 1.1, 0.1), "standing at the airport an aircraft reads 900 feet over the ellipsoid: height -4 to 1 m");
const over = (h) => near(heightOf({ baro: (44 + h) / 0.3048, qnh: 1013.25 }, 27e4), 44 + h - 306.944, 25) && near(heightOf({ geom: (44 + h - 33.7) / 0.3048 }, 27e4), 44 + h - 306.944, 1); check(over(50) && over(200) && heightOf({ geom: -900 }, 27e4) === -320, "50 m over the plain of Phitsanulok, which lies 263 m deeper than the runway, is a height below 0; nobody is deeper than the sea");
// adsb.lol, 27 December 2026 (ODbL): two aircraft on the final approach to runway 36, QNH 1022. The path of the aerial is 3 degrees and
// 15 m over the threshold, the wheels are some 6.5 m lower. One counts the satellite height from the ellipsoid, the other from the sea.
const path = (z) => 8.5 + (z - 3901.3) * Math.tan(Math.PI / 60);
for (const [who, baro, geom, z] of [["B738", 1350, 1525, 7236], ["A320", 900, 1175, 4584], ["A320", 825, 1100, 4131], ["A320", 800, 1075, 3977]]) check(near(heightOf({ baro, geom, qnh: 1022 }, z), path(z), 6), `${who} ${Math.round(z - 3901)} m before the threshold: ${heightOf({ baro, geom, qnh: 1022 }, z).toFixed(0)} m high, the 3 degree path is at ${path(z).toFixed(0)} m (from the satellite height alone: ${heightOver(geom, z).toFixed(0)} m)`);
let step = 0, last = null; for (let ft = 0; ft < 45000; ft += 25) { const h = heightOf({ baro: ft, geom: ft + 380 + ft * 0.05, qnh: 1022 }, 0); if (last !== null) step = Math.max(step, Math.abs(h - last)); last = h; } check(step < 15, `no jump between the two kinds of height: 25 feet more are at most ${step.toFixed(1)} m`);
check(heightOf({ baro: 35000 }, 0) > 10000 && heightOf({ geom: 36000 }, 0) > 10000 && heightOf({}, 0) === 0, "with only one of the two heights it takes that one");
const at = { x: -2425, z: 5000 }; check(qnhOf([{ baro: 900, qnh: 1022, ...at }, { baro: 2900, qnh: 1022.4, ...at }, { baro: 4000, qnh: 1013.6, ...at }, { baro: 36000, qnh: 1013.2, ...at }, { baro: "ground", ...at }]) === 1022 && qnhOf([]) === null, "the QNH is the middle one of those who fly low near the airport");
console.log(bad ? `${bad} FAILED` : "THE TYPES: ALL PASSED"); process.exit(bad ? 1 : 0);
