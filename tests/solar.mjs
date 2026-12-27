// The closed calculator of the solar system, from outside, and the stars, without a browser:  bun tests/solar.mjs   (part of `bun run check`)
// Its source is not here, so this is how one can see for oneself that it does what it says and nothing else.
import { readFileSync } from "node:fs";
import { AZIMUTH, BODIES, DISTANCE, FROM, FROM_SUN, HEIGHT, LIT, openSky, TO } from "../plugins/solar/engine.js";
globalThis.document ??= { createElement: () => ({}) };
const { readStars } = await import("../plugins/solar/scene.js"), at = (f) => readFileSync(new URL("../plugins/solar/" + f, import.meta.url)), jpl = JSON.parse(readFileSync(new URL("solar.json", import.meta.url), "utf8"));
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); }, fails = async (f) => { try { await f(); return false; } catch { return true; } };
const about = JSON.parse(at("sky.json")), box = new Uint8Array(at("sky.box")), sky = await openSky(about, box), HERE = [18.7883, 98.9859, 310], R = Math.PI / 180;
check(!about.imports.length && about.exports.length === 6, `sky.box ${about.version} opens: it is the file of sky.json, it asks for nothing from outside, ${about.exports.length} functions`);
const bent = box.slice(); bent[5000] ^= 1; const { createHash } = await import("node:crypto");
check((await fails(() => openSky(about, bent))) && (await fails(() => openSky({ ...about, artifact: { ...about.artifact, sha256: createHash("sha256").update(bent).digest("hex") } }, bent))), "one bit changed: it does not open, not even with a checksum that fits");
const apart = (a, b, c, d) => { const v = (x, y) => [Math.cos(y * R) * Math.cos(x * R), Math.cos(y * R) * Math.sin(x * R), Math.sin(y * R)], p = v(a, b), q = v(c, d); return (2 * Math.asin(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / 2)) / R; };
let where = 0, far = 0, sun = 0, lit = 0; jpl.jd.forEach((jd, i) => { sky.at((jd - 2440587.5) * 864e5, HERE); BODIES.slice(0, 9).forEach((b, n) => { const [az, alt, d, s, l] = jpl[b][i]; where = Math.max(where, apart(sky.get(n, AZIMUTH), sky.get(n, HEIGHT), az, alt)); far = Math.max(far, Math.abs(sky.get(n, DISTANCE) / d - 1)); if (n) { sun = Math.max(sun, Math.abs(sky.get(n, FROM_SUN) / s - 1)); lit = Math.max(lit, Math.abs(sky.get(n, LIT) * 100 - l)); } }); });
check(where < 0.01, `${jpl.jd.length} moments from 1900 to 2100, nine bodies: where JPL sees them over Chiang Mai, worst ${where.toFixed(4)}°`);
check(far < 2e-4 && sun < 4e-4 && lit < 0.2, `their distances to ${(far * 1e6).toFixed(0)} millionths, the lit part to ${lit.toFixed(2)} percent`);
check(!sky.at(FROM - 864e5, HERE) && !sky.at(TO + 864e5, HERE) && sky.at(Date.UTC(2026, 11, 27), HERE), "before 1900 and after 2100 it says no");
// the stars: the catalogue, and the turn from it to the sky over Chiang Mai
const stars = readStars(at("stars.bin").buffer.slice(at("stars.bin").byteOffset, at("stars.bin").byteOffset + at("stars.bin").length)), near = (ra, dec) => stars.map((s) => [s, s.at[0] * Math.cos(dec * R) * Math.cos(ra * R) + s.at[1] * Math.cos(dec * R) * Math.sin(ra * R) + s.at[2] * Math.sin(dec * R)]).sort((a, b) => b[1] - a[1])[0][0];
const n = (m) => stars.filter((s) => s.mag < m).length; check(stars.length > 900 && n(2) >= 46 && n(2) <= 50 && n(4) > 500 && n(4) < 530, `${stars.length} stars; brighter than 2: ${n(2)}, than 4: ${n(4)}, as in the Bright Star Catalogue (48 and 518)`);
const seen = (s) => { const T = sky.turn(), [e, u, z] = [0, 3, 6].map((r) => T[r] * s.at[0] + T[r + 1] * s.at[1] + T[r + 2] * s.at[2]); return [((Math.atan2(e, -z) / R) + 360) % 360, Math.asin(u) / R]; };
const pole = near(37.95, 89.26), sirius = near(101.29, -16.72); sky.at(Date.UTC(2026, 11, 27, 13), HERE); const [paz, palt] = seen(pole); check(Math.abs(palt - 18.79) < 0.7 && Math.min(paz, 360 - paz) < 0.8, `the Pole Star stands in the north, ${palt.toFixed(1)}° high`);
let top = [0, -90]; for (let k = 0; k < 1440; k++) { sky.at(Date.UTC(2026, 11, 27, 5, k), HERE); const q = seen(sirius); if (q[1] > top[1]) top = q; } check(Math.abs(top[1] - (90 - 18.7883 - 16.75)) < 0.05 && Math.abs(top[0] - 180) < 1, `Sirius is highest in the south, ${top[1].toFixed(2)}° up`);
console.log(bad ? `${bad} FAILED` : "THE SOLAR SYSTEM: ALL PASSED"); process.exit(bad ? 1 : 0);
