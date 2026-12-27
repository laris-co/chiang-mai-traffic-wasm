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
console.log(bad ? `${bad} FAILED` : "THE VIEW OF THE SKY: ALL PASSED"); process.exit(bad ? 1 : 0);
