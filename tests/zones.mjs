// Where one may fly a drone, without a browser:  bun tests/zones.mjs   (part of `bun run check`)
import { LIMIT, OWN, inside, verdict } from "../plugins/drone-zones/zones.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const xz = (lat, lon) => [(lon - 98.9859) * 111320 * Math.cos((18.7883 * Math.PI) / 180), (18.7883 - lat) * 110640], at = (lat, lon, list = OWN) => verdict(list, ...xz(lat, lon), xz).kind;
check(at(18.7877, 98.9933) === "ask" && at(18.767, 98.963) === "ask", "Tha Phae Gate and the airport lie in the ring of 9 km: ask first");
check(at(18.767 + 8900 / 110640, 98.96287) === "ask" && at(18.767 + 9100 / 110640, 98.96287) === "free", "8.9 km to the north is inside, 9.1 km is not");
const box = { points: [[18.9, 99], [18.9, 99.01], [18.91, 99.01], [18.91, 99]], effect: "forbid" };
check(inside(box, ...xz(18.905, 99.005), xz) && !inside(box, ...xz(18.915, 99.005), xz) && !inside(box, ...xz(18.905, 99.015), xz), "inside and outside of a zone with corners");
const over = { points: [[18.78, 98.98], [18.78, 99], [18.8, 99], [18.8, 98.98]], effect: "forbid" }; check(at(18.79, 98.99, [...OWN, over]) === "no", "forbidden counts more than ask first");
check(LIMIT === 90 && OWN.every((z) => !z.guess && z.why), "90 m without a permit, and each zone says why");
console.log(bad ? `${bad} FAILED` : "ZONES: ALL PASSED"); process.exit(bad ? 1 : 0);
