// What the live sky shows from where, without a browser: three.js with nothing drawn, and a host that only takes notes.
//   bun tests/sky-view.mjs     (part of `bun run check`)
import { Group, Mesh, MeshBasicMaterial, Object3D, PerspectiveCamera, Scene, Color, Vector2, Vector3 } from "three";
globalThis.matchMedia = () => ({ matches: false });
const { jsSky, ST_SIZE } = await import("../plugins/sky/engine.js"), { makeAircraft } = await import("../plugins/sky/aircraft.js");

let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const element = () => ({ innerHTML: "", textContent: "", offsetWidth: 0, offsetHeight: 0, children: [{}, {}], classList: { toggle() {} }, append() {} });
const scene = new Scene(); scene.background = new Color(0xdcebf2);
const camera = new PerspectiveCamera(40, 1.6, 10, 3e6), ground = new Object3D(), group = new Group(), engine = jsSky(); scene.add(group);
const gone = [];
let land = null;   // the real ground of another plugin, when there is one
const host = {
  scene, camera, controls: { target: new Vector3() }, group, stage: { clientWidth: 1440, clientHeight: 900 },
  map: { ground, K: 2, xz: (lat, lon) => [(lon - 98.9859) * 105390, (18.7883 - lat) * 110640], latLon: (x, z) => [18.7883 - z / 110640, 98.9859 + x / 105390] },
  label(cls, x, y, z) { const o = new Object3D(); o.position.set(x, y, z); o.element = element(); o.center = new Vector2(0.5, 0.5); group.add(o); return o; },
  painted(g, colour, order) { const m = new Mesh(g, new MeshBasicMaterial({ color: colour })); m.renderOrder = order - 10; group.add(m); return m; },
  ask: (name) => (name === "ground" ? land : undefined), file: () => new Promise(() => {}), alive: () => true, remove: (o) => o.removeFromParent(),
};
const air = makeAircraft({ host, engine, onGone: (a) => gone.push(a.id) }), far = group.children.find((o) => o.isGroup);   // far: rings, borders and the ground around the city
const report = (id, type, lat, lon) => air.report({ id, call: id, type, lat, lon, ground: false, ft: 33000, m: 9800, kt: 440, track: 90, fpm: 0, turn: 0, age: 1 }, 15);
report("small", "C172", 18.9, 98.9); report("usual", "A320", 18.7, 99.1); report("heavy", "B744", 18.8, 99.0);
const from = (...at) => { camera.position.set(...at); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); air.step(); };
// how long an aircraft is on the screen, as a share of its distance
const seen = (id) => { const i = air.planes.get(id).slot, M = engine.MAT, P = new Vector3().fromArray(engine.POS, i * 3); return Math.hypot(M[i * 16], M[i * 16 + 1], M[i * 16 + 2]) / P.distanceTo(camera.position); };

from(0, 370000, 300000); air.draw("sky");
check(far.visible && !ground.visible, "from far up: rings and borders are there, the pale plate around the city is not");
const all = ["small", "usual", "heavy"].map(seen); check(Math.max(...all) / Math.min(...all) < 1.01, "from far up every aircraft is a sign of the same size, a Cessna as well as a 747");
from(0, 1500, 2500); air.draw("");
check(!far.visible && ground.visible, "over the city with nothing picked: the city's own ground");
air.choose(air.planes.get("heavy")); air.draw("seat"); check(far.visible && !ground.visible, "from a cockpit: ground as far as one sees, not only around the city");
air.leave(); from(0, 370000, 300000); air.draw("sky"); air.end(); check(ground.visible && scene.background.getHex() === 0xdcebf2, "switched off: the page has its ground and its sky back");
land = { heightAt: () => 1500 }; air.draw("sky"); check(Math.abs(air.planes.get("usual").over - (9800 - 1500)) < 60, "with a real ground: the height over the mountain below");
// the ground of other airports: Chiang Rai lies 76 m higher than Chiang Mai, Phitsanulok 267 m lower; a mountain in between
const CEI = [19.9523, 99.8829], PHS = [16.7829, 100.2791]; land = { heightAt: (x, z) => (z < -5e4 ? 76 : z > 5e4 ? -267 : 0) };
const one = (id, [lat, lon], m, ground, more = {}) => air.report({ id, call: id, type: "A320", lat, lon, ground, ft: 0, m, kt: 0, track: 0, fpm: 0, turn: 0, age: 0, ...more }, 5), y = (id) => engine.POS[air.planes.get(id).slot * 3 + 1], wheels = (id) => { const i = air.planes.get(id).slot * 16, M = engine.MAT; return M[i + 13] - Math.hypot(M[i + 4], M[i + 5], M[i + 6]) * engine.IN[air.planes.get(id).slot * 14 + 13]; };
one("cei", CEI, 0, true); one("phs", PHS, 0, true); one("hill", CEI, 20, false); one("low", PHS, -200, false); air.step(); air.step(); air.draw("sky");
check(Math.abs(y("cei") - 76) < 1e-6 && Math.abs(wheels("cei") - 76) < 0.01 && Math.abs(y("phs") + 267) < 1e-6 && Math.abs(wheels("phs") + 267) < 0.01, "on the ground of another airport it stands on its wheels there, higher or lower than Chiang Mai");
check(Math.abs(y("hill") - 76) < 1e-6 && Math.abs(y("low") + 200) < 1e-6 && Math.abs(air.planes.get("low").over - 67) < 1e-6, "nobody flies inside a hill; 67 m over the lowlands is below the runway of Chiang Mai");
land = null; one("late", CEI, 0, true); air.step(); land = { heightAt: () => 76 }; one("late", CEI, 0, true, { age: -0.3 }); air.step(); check(y("late") === 76, "the ground comes later than the aircraft: the next report puts it there at once"); land = { heightAt: (x, z) => (z < -5e4 ? 76 : z > 5e4 ? -267 : 0) };
one("move", [18.6, 99], 900, false, { kt: 200, track: 180 }); air.step(); const was = y("move"); await new Promise((ok) => setTimeout(ok, 30)); one("move", [18.2, 99], 900, false, { kt: 200, track: 180 }); air.step(); check(Math.abs(was - 900) < 1 && Math.abs(y("move") - 900) < 1, "it keeps its height when the ground under it falls away between two reports");
for (const id of ["cei", "phs", "hill", "low", "late", "move"]) { const a = air.planes.get(id); air.planes.delete(id); engine.drop(a.slot); } land = null;
// the way of the picked one: Chiang Mai is on the map, Kunming lies beyond it
const usual = air.planes.get("usual"); usual.way = { from: { iata: "CNX", th: "เชียงใหม่", lat: 18.7668, lon: 98.9626 }, to: { iata: "KMG", th: "คุนหมิง", lat: 25.1019, lon: 102.9292 } };
air.choose(usual); from(0, 370000, 300000); await new Promise((ok) => setTimeout(ok, 220)); air.draw("sky");
const end = (word) => group.children.find((o) => o.element?.textContent.startsWith(word)), near = (o, x, z, m) => Math.hypot(o.position.x - x, o.position.z - z) < m, KMG = host.map.xz(25.1019, 102.9292);
check(end("จาก").element.textContent === "จาก เชียงใหม่ CNX" && near(end("จาก"), ...host.map.xz(18.7668, 98.9626), 50), "the sign of the origin stands at its airport");
const to = end("ไป"); check(to.element.textContent === "ไป คุนหมิง KMG" && Math.hypot(...KMG) > 470000 && Math.hypot(to.position.x, to.position.z) <= 430001 && to.position.x > 0 && to.position.z < 0, "the destination lies beyond the map: its sign stands where the way leaves it, to the north-east");
air.leave(); await new Promise((ok) => setTimeout(ok, 220)); air.draw("sky"); check(!to.visible && !end("จาก").visible, "nothing picked: no signs");
// close by it is as long as it really is
const heavy = air.planes.get("heavy").slot, at = new Vector3().fromArray(engine.POS, heavy * 3); from(at.x + 300, at.y + 80, at.z);
const drawn = Math.hypot(engine.MAT[heavy * 16], engine.MAT[heavy * 16 + 1], engine.MAT[heavy * 16 + 2]);
check(Math.abs(drawn - engine.IN[heavy * 14 + 12]) < 1e-3, "close by a 747 has its real length");
// who is gone: only who was missing while the source answered; a silent source takes nobody away for ten minutes
const real = performance.now.bind(performance); let later = 0; performance.now = () => real() + later; const heard = performance.now();
later = 300000; air.step(); air.sift(heard); check(air.planes.size === 3 && !gone.length, "five minutes without an answer: everybody still flies");
const low = air.planes.get("usual").slot; check(engine.ST[low * ST_SIZE + 6] === 0 && engine.ST[low * ST_SIZE + 7] === 0, "and straight on, level");
air.choose(air.planes.get("usual")); report("heavy", "B744", 18.8, 99.0); air.sift(performance.now()); check(air.planes.size === 1 && air.planes.has("heavy") && gone.join() === "usual" && !air.lead, "an answer without them: they are gone, and the page hears that the picked one was among them");
later = 1000000; air.sift(heard); check(air.planes.size === 0, "after ten silent minutes nobody is shown any more");
// one that parks at Chiang Mai and falls silent stays where it stands; elsewhere, or in the air, it goes
later = 0; const [cx, cz] = [18.772, 98.9685]; air.report({ id: "parked", call: "PRK1", type: "A320", lat: cx, lon: cz, ground: true, ft: 0, m: 0, kt: 0, track: 0, fpm: 0, turn: 0, age: 1 }, 15); air.report({ id: "far", call: "FAR1", type: "A320", lat: 19.95, lon: 99.88, ground: true, ft: 0, m: 0, kt: 0, track: 0, fpm: 0, turn: 0, age: 1 }, 15); air.step();
later = 40 * 60000; air.step(); air.sift(performance.now()); check(air.planes.has("parked") && !air.planes.has("far") && air.rests(air.planes.get("parked")), "silent for 40 minutes: the one that parked at Chiang Mai still stands there, the one at another airport does not");
later = 95 * 60000; air.sift(performance.now()); check(!air.planes.has("parked"), "after 90 minutes it is gone too");
// the stands: three aircraft fall silent on the taxiway, each gets a stand of its own that fits it; when one is heard again it is where it says
const { standFor } = await import("../plugins/airport/stands.js"), { readFileSync } = await import("node:fs"), port = JSON.parse(readFileSync(new URL("../plugins/airport/airport.json", import.meta.url), "utf8"));
later = 0; const ask = host.ask; host.ask = (name) => (name === "airport" ? { stand: (a, used) => standFor(port.stands, a, used) } : ask(name)); const onGround = (id, type, x, z, track, age) => { const [lat, lon] = host.map.latLon(x, z); air.report({ id, call: id, type, lat, lon, ground: true, ft: 0, m: 0, kt: 11, track, fpm: 0, turn: 0, age }, 15); };
onGround("in1", "A320", -2185, 1955, 186, 1); onGround("in2", "A320", -2186, 2191, 180, 2); onGround("in3", "B77W", -2180, 2285, 166, 3); air.step(); air.park(); check(!air.planes.get("in1").stand, "just heard on the taxiway: it stays there");
later = 200000; air.park(); air.step(); const inn = ["in1", "in2", "in3"].map((id) => air.planes.get(id)), refs = inn.map((a) => a.stand), P3 = inn.map((a) => [...engine.POS.subarray(a.slot * 3, a.slot * 3 + 3)]);
check(refs.every(Boolean) && new Set(refs).size === 3 && !refs.some((r) => r.startsWith("VIP")) && port.stands.find((q) => q.ref === refs[2]) .largest === "B747-400", `after three minutes of silence they stand at ${refs.join(", ")}; the long one where a 747 fits`);
check(P3.every(([x, , z], i) => { const e = port.stands.find((q) => q.ref === refs[i]).p.at(-1); return Math.hypot(x - e[0], z - e[1]) < 50 && x < e[0]; }) && inn.every((a) => Math.abs(a.track - 90) < 5), "with the nose to the terminal, before the end of the line");
air.park(); check(["in1", "in2", "in3"].every((id, i) => air.planes.get(id).stand === refs[i]), "and there they stay"); onGround("in1", "A320", -2300, 2600, 190, 1); air.step(); check(!air.planes.get("in1").stand && Math.abs(engine.POS[air.planes.get("in1").slot * 3 + 2] - 2600) < 40, "heard again: it is where it says it is"); host.ask = ask;
console.log(bad ? `${bad} FAILED` : "THE VIEW OF THE SKY: ALL PASSED"); process.exit(bad ? 1 : 0);
