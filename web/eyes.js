// Four ways to follow a vehicle: a satellite parked far above the city with a beam down to it, an airliner that circles over
// it, a fighter jet that flies a figure of eight over it, and a small drone that hangs behind it. They only show which vehicle
// is followed. All are made of plain shapes here: no model file, no airline's colours, no markings.
import * as THREE from "three";

const BLUE = 0x2b7de9, UP = new THREE.Vector3(0, 1, 0);

// A flat slab (wing, tailplane) from the right half of its outline, as [to the side, forward] from its front point on
// the centre line to its back point on the centre line. The other half is the mirror of it.
const slab = (half, thick) => {
  const s = new THREE.Shape(), all = [...half, ...half.slice(1, -1).reverse().map(([x, z]) => [-x, z])];
  all.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z)));
  return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false }).rotateX(Math.PI / 2);
};
const tube = (front, back, len, n = 16) => new THREE.CylinderGeometry(front, back, len, n).rotateX(Math.PI / 2);   // along z, the first radius at the +z end
const lamp = (colour, r) => new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: colour }));

// A twin-engine airliner, about 21 m long (a real one is near 38 m: this one is a toy). Nose towards +z, left wing towards +x.
export function makePlane() {
  const g = new THREE.Group();
  const white = new THREE.MeshLambertMaterial({ color: 0xf7f9f8 }), grey = new THREE.MeshLambertMaterial({ color: 0xa3aeaa }), dark = new THREE.MeshLambertMaterial({ color: 0x1b2620 }), green = new THREE.MeshLambertMaterial({ color: 0x0b5d3b });
  const put = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  put(tube(1.25, 1.25, 13.4), white, 0, 0, 0.5);                                                    // body
  put(new THREE.SphereGeometry(1.25, 16, 12).scale(1, 1, 2.2), white, 0, 0, 7.1);                   // nose
  put(tube(1.25, 0.32, 5.4).translate(0, 0, -2.7), white, 0, 0, -6).rotation.x = 0.17;              // tail: its underside sweeps up
  put(slab([[0, 3.2], [1.2, 2.7], [9.6, -1.7], [9.6, -2.9], [1.2, -1.5], [0, -1.8]], 0.3), white, 0, -0.45, 0);        // wings, swept back
  put(slab([[0, -7.6], [0.5, -7.9], [3.8, -10.2], [3.8, -11], [0.5, -10.3], [0, -10.4]], 0.2), white, 0, 0.75, 0);    // tailplane
  const fin = new THREE.Shape(); [[-6.6, 0.9], [-10.3, 5.3], [-11.4, 5.3], [-10.7, 1.2]].forEach(([z, y], i) => (i ? fin.lineTo(z, y) : fin.moveTo(z, y)));
  put(new THREE.ExtrudeGeometry(fin, { depth: 0.26, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.13, 0, 0), green);
  put(new THREE.BoxGeometry(1.5, 0.34, 0.9), dark, 0, 0.72, 8.25).rotation.x = 0.5;                 // the cockpit's glass
  for (const s of [1, -1]) {
    put(tube(0.68, 0.56, 2.8, 14), grey, s * 3.6, -1.3, 1.5);                                       // engine
    put(tube(0.52, 0.52, 0.1, 14), dark, s * 3.6, -1.3, 2.92);                                      // its intake
    put(new THREE.BoxGeometry(0.22, 0.6, 1.7), grey, s * 3.6, -0.85, 1.2);                          // what it hangs on
    put(new THREE.BoxGeometry(0.14, 1.3, 1.1), green, s * 9.6, -0.05, -2.35).rotation.z = -s * 0.22;   // wing tip, turned up
    put(new THREE.BoxGeometry(0.06, 0.2, 10.6), dark, s * 1.235, 0.32, 0.9);                        // the row of windows
  }
  put(new THREE.SphereGeometry(0.75, 12, 8), dark, 0, -1.25, 5);                                    // a glass eye under the nose
  const red = lamp(0xe5352b, 0.3), grn = lamp(0x17b26a, 0.3);                                        // red on the left wing tip, green on the right
  red.position.set(9.6, -0.45, -2.3); grn.position.set(-9.6, -0.45, -2.3);
  g.strobe = lamp(0xffffff, 0.38); g.strobe.position.set(0, -1.42, -1);
  g.eye = lamp(BLUE, 0.42); g.eye.position.set(0, -1.95, 5);
  g.add(red, grn, g.strobe, g.eye);
  return g;
}

// A fighter jet, about 14 m long: pointed nose, one canopy, delta wings, two fins leaning out, two engines. Plain grey,
// no markings and nothing under the wings. Nose towards +z, left wing towards +x.
function makeJet() {
  const g = new THREE.Group();
  const grey = new THREE.MeshLambertMaterial({ color: 0x8a959b }), light = new THREE.MeshLambertMaterial({ color: 0xb4bdc2 }), dark = new THREE.MeshLambertMaterial({ color: 0x1b2620 }), glass = new THREE.MeshLambertMaterial({ color: 0x24384a });
  const put = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  put(tube(0.78, 0.95, 8.6, 14).scale(1.25, 0.8, 1), grey, 0, 0, -0.6);                             // body, wider than high
  put(tube(0.04, 0.78, 4.6, 14).scale(1.25, 0.8, 1), light, 0, 0, 6);                               // nose, to a point
  put(new THREE.SphereGeometry(0.62, 14, 10).scale(0.8, 0.75, 2.6), glass, 0, 0.5, 3.1);            // canopy
  put(slab([[0, 2.6], [1.1, 2.2], [5, -3.5], [5, -4.3], [1.1, -4], [0, -4]], 0.2), grey, 0, 0, 0);    // delta wings
  put(slab([[0, -4.3], [1, -4.5], [2.7, -6.3], [2.7, -6.9], [1, -6.6], [0, -6.6]], 0.14), light, 0, 0.05, 0);   // tailplanes
  const fin = new THREE.Shape(); [[-2.6, 0], [-5.2, 2.5], [-6, 2.5], [-5.6, 0]].forEach(([z, y], i) => (i ? fin.lineTo(z, y) : fin.moveTo(z, y)));
  const finGeo = new THREE.ExtrudeGeometry(fin, { depth: 0.14, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.07, 0, 0);
  for (const s of [1, -1]) {
    put(finGeo, grey, s * 0.85, 0.5, 0).rotation.z = -s * 0.32;                                     // fin, leaning out
    put(new THREE.BoxGeometry(0.75, 0.85, 3.4), grey, s * 1.25, -0.2, 0.6);                         // air intake along the body
    put(new THREE.BoxGeometry(0.6, 0.7, 0.1), dark, s * 1.25, -0.2, 2.32);                          // its mouth
    put(tube(0.5, 0.42, 1.1, 12), dark, s * 0.55, 0, -5.3);                                         // engine nozzle
  }
  g.fire = [1, -1].map((s) => { const f = lamp(0xffa23a, 0.36); f.position.set(s * 0.55, 0, -5.9); f.scale.z = 2.2; g.add(f); return f; });
  const red = lamp(0xe5352b, 0.2), grn = lamp(0x17b26a, 0.2);                                        // red on the left wing tip, green on the right
  red.position.set(5, -0.1, -3.9); grn.position.set(-5, -0.1, -3.9);
  put(new THREE.SphereGeometry(0.45, 12, 8), dark, 0, -0.7, 3.6);                                   // a glass eye under the nose
  g.eye = lamp(BLUE, 0.3); g.eye.position.set(0, -1.1, 3.6);
  g.add(red, grn, g.eye);
  return g;
}

// A satellite: a gold box, two wings of solar cells, a dish. The dish looks along +z, and +z is turned to the car.
function makeSat() {
  const g = new THREE.Group();
  const gold = new THREE.MeshLambertMaterial({ color: 0xd8a640 }), cell = new THREE.MeshLambertMaterial({ color: 0x1c3f86 }), rib = new THREE.MeshLambertMaterial({ color: 0x9fb6dd }), white = new THREE.MeshLambertMaterial({ color: 0xf4f6f4, side: THREE.DoubleSide }), grey = new THREE.MeshLambertMaterial({ color: 0x8d9894 });
  const put = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  put(new THREE.BoxGeometry(3, 3, 4.2), gold);
  for (const s of [1, -1]) {
    const wing = new THREE.Group(); wing.position.x = s * 6.6; wing.rotation.x = 0.45;
    wing.add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.14, 3.4), cell), new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.18, 0.08), rib));
    for (const x of [-2.15, 0, 2.15]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 3.4), rib); m.position.x = x; wing.add(m); }
    g.add(wing);
    put(new THREE.BoxGeometry(0.9, 0.22, 0.22), grey, s * 1.9, 0, 0);
  }
  put(new THREE.CylinderGeometry(1.8, 0.3, 1, 20, 1, true).rotateX(Math.PI / 2), white, 0, 0, 2.6);   // the dish, open towards the car
  put(tube(0.09, 0.09, 1.3, 8), grey, 0, 0, 3.2);
  put(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), grey, 0.9, 2.6, -1.2);                          // aerial
  g.eye = lamp(BLUE, 0.36); g.eye.position.set(0, 0, 3.9); g.add(g.eye);
  return g;
}

// A drone with four rotors and a blue lamp at the back.
function makeDrone() {
  const g = new THREE.Group(), dark = new THREE.MeshLambertMaterial({ color: 0x1b2620 }), shell = new THREE.MeshLambertMaterial({ color: 0xf4f6f4 });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(5, 1.8, 7), shell));
  const eye = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), dark); eye.position.set(0, -1.3, 2.2); g.add(eye);
  g.rotors = [];
  for (const [x, z] of [[6, 6], [-6, 6], [6, -6], [-6, -6]]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 8.6), dark); arm.position.set(x / 2, 0.2, z / 2); arm.rotation.y = Math.atan2(x, z); g.add(arm);
    const rotor = new THREE.Group(); rotor.position.set(x, 1.2, z);
    rotor.add(new THREE.Mesh(new THREE.BoxGeometry(7, 0.15, 0.7), dark),
      new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.1, 20), new THREE.MeshBasicMaterial({ color: 0x1b2620, transparent: true, opacity: 0.14, depthWrite: false })));
    g.add(rotor); g.rotors.push(rotor);
  }
  g.lamp = lamp(BLUE, 0.9); g.lamp.position.set(0, 1.3, -3.2); g.add(g.lamp);
  return g;
}

export const EYES = ["sat", "plane", "jet", "drone"];

// CX, CZ: the middle of the map; K: the size of the map over 1,650 m (the satellite's place grows with it)
export function makeEyes(scene, { CX, CZ, K }) {
  const plane = makePlane(), jet = makeJet(), sat = makeSat(), drone = makeDrone();
  const see = (opacity) => new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: false });
  // the line from the eye to the car: thin for the airliner; the satellite's beam is that line with two tubes round it (a core, a soft glow) and three dashes
  const link = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.55, fog: false }));
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 12, 1, true).translate(0, 0.5, 0), see(0.16));
  const core = new THREE.Mesh(glow.geometry, see(0.85));
  const dashes = [0, 1, 2].map(() => new THREE.Mesh(glow.geometry, new THREE.MeshBasicMaterial({ color: 0x1247b8, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false })));
  const lock = new THREE.Group(), lockM = see(0.9);   // four arcs round the car, turning slowly: where the beam lands
  for (let i = 0; i < 4; i++) lock.add(new THREE.Mesh(new THREE.RingGeometry(11.2, 12.8, 14, 1, (i * Math.PI) / 2 + 0.3, Math.PI / 2 - 0.6).rotateX(-Math.PI / 2), lockM));
  link.frustumCulled = false;
  for (const o of [plane, jet, sat, drone, link, glow, core, lock, ...dashes]) { o.visible = false; scene.add(o); }

  const A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), mid = new THREE.Vector3(), S = new THREE.Vector3();
  let home = null, was = null, turn = 0, eight = 0, yaw = 0;
  const setLink = (a, b) => { const p = link.geometry.attributes.position; p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, b.x, b.y, b.z); p.needsUpdate = true; };

  // eye: one of EYES, or null for none. car: { x, z, ang }, a new object for every vehicle that is followed. real: seconds
  // since the last frame. T: seconds, for the blinking. k: how much the vehicles are drawn bigger at this zoom. far: how far
  // the camera is from what it looks at.
  function update(eye, car, real, T, k, camera, far) {
    const big = Math.max(1, far / 650);   // they grow with the distance of the camera and, unlike the vehicles, without a limit: they must be seen over the whole city
    plane.visible = eye === "plane"; jet.visible = eye === "jet"; drone.visible = eye === "drone"; sat.visible = glow.visible = lock.visible = eye === "sat";
    core.visible = plane.visible || jet.visible || sat.visible; link.visible = core.visible || drone.visible;
    for (const d of dashes) d.visible = sat.visible;
    if (!link.visible) { home = was = null; return; }
    if (eye === "plane" || eye === "jet") {   // the middle of the flight path follows the car a little late, so the turns stay round
      if (home !== car || was !== eye) mid.set(car.x, 0, car.z);
      const ease = 1 - Math.exp(-real / 1.2); mid.x += (car.x - mid.x) * ease; mid.z += (car.z - mid.z) * ease;
    }
    if (eye === "jet") {     // a figure of eight over the car: x = R sin a, z = R/2 sin 2a. The nose goes along the path, the wings bank into each turn.
      eight += real * 0.62;   // one figure in 10 seconds
      const R = 66 * big;   // small enough to stay in the picture of the close view
      const vx = Math.cos(eight), vz = Math.cos(2 * eight), ax = -Math.sin(eight), az = -2 * Math.sin(2 * eight);
      const rate = (ax * vz - vx * az) / (vx * vx + vz * vz);   // how fast the heading turns
      jet.position.set(mid.x + R * Math.sin(eight), (56 + Math.sin(T * 0.9) * 2) * big, mid.z + (R / 2) * Math.sin(2 * eight));
      jet.rotation.set(0, Math.atan2(vx, vz), Math.max(-1.05, Math.min(1.05, -rate * 0.42)), "YXZ"); jet.scale.setScalar(2 * big);
      for (const f of jet.fire) f.scale.set(1, 1, 2.2 + Math.sin(T * 31 + f.position.x) * 0.5);   // the engines' glow flickers
      jet.updateMatrixWorld();
      setLink(jet.localToWorld(A.set(0, -1.1, 3.6)), B.set(car.x, 5 * k, car.z)); link.material.opacity = 0.55;
      const len = D.subVectors(A, B).length(); D.divideScalar(len);
      core.position.copy(B); core.quaternion.setFromUnitVectors(UP, D); core.scale.set(0.2 * big, len, 0.2 * big); core.material.opacity = 0.5;
    } else if (eye === "plane") {   // a left-hand circle over the car
      turn += real * 0.4;   // one round in 16 seconds
      plane.position.set(mid.x + Math.sin(turn) * 62 * big, (88 + Math.sin(T * 0.8) * 2) * big, mid.z + Math.cos(turn) * 62 * big);
      plane.rotation.set(0.02, turn + Math.PI / 2, -0.42, "YXZ"); plane.scale.setScalar(1.6 * big);   // the nose along the circle, the left wing down
      plane.strobe.visible = (T * 1.25) % 1 < 0.12;
      plane.updateMatrixWorld();
      setLink(plane.localToWorld(A.set(0, -2, 5)), B.set(car.x, 5 * k, car.z)); link.material.opacity = 0.55;
      const len = D.subVectors(A, B).length(); D.divideScalar(len);   // the line again as a thin tube: a line alone is one pixel and is lost over the whole city
      core.position.copy(B); core.quaternion.setFromUnitVectors(UP, D); core.scale.set(0.2 * big, len, 0.2 * big); core.material.opacity = 0.5;
    } else if (eye === "drone") {   // behind and above the car, a little late, like a real one
      A.set(car.x - Math.sin(car.ang) * 16 * k, (26 + Math.sin(T * 1.7) * 1.2) * k, car.z - Math.cos(car.ang) * 16 * k);
      if (home !== car || was !== eye) { drone.position.copy(A); yaw = car.ang; }
      drone.position.lerp(A, 1 - Math.exp(-real / 0.45));
      const dy = Math.atan2(Math.sin(car.ang - yaw), Math.cos(car.ang - yaw)); yaw += dy * (1 - Math.exp(-real / 0.6));
      drone.rotation.set(0.12, yaw, 0, "YXZ"); drone.scale.setScalar(k);
      for (const r of drone.rotors) r.rotation.y += real * 38;
      drone.lamp.visible = Math.floor(T * 2.5) % 2 === 0;
      setLink(A.copy(drone.position).setY(drone.position.y - 1.5 * k), B.set(car.x, 5 * k, car.z)); link.material.opacity = 0.55;
    } else {                 // high over the city, the dish on the car
      // Its place is over the far side of the map, where the whole-city view shows it. It stays there while the car is near;
      // when the car goes further than 300 m (times K) from under it, it comes along, so the beam always comes down steeply
      // and does not cut through the houses. It glides to a new place, it does not jump.
      const dx = CX - 250 * K + Math.sin(T * 0.05) * 20 * K - car.x, dz = CZ - 520 * K + Math.cos(T * 0.05) * 20 * K - car.z, m = Math.min(1, (300 * K) / (Math.hypot(dx, dz) || 1));
      if (was !== eye) S.set(car.x + dx * m, 470 * K, car.z + dz * m);
      else { const ease = 1 - Math.exp(-real / 0.9); S.x += (car.x + dx * m - S.x) * ease; S.z += (car.z + dz * m - S.z) * ease; }
      sat.position.copy(S); sat.lookAt(car.x, 0, car.z); sat.scale.setScalar(Math.max(K, camera.position.distanceTo(S) / 420));   // the same size on the screen from anywhere
      sat.updateMatrixWorld();
      sat.localToWorld(A.set(0, 0, 3.9)); B.set(car.x, 1.5, car.z);
      setLink(A, B); link.material.opacity = 0.9;
      const len = D.subVectors(A, B).length(), r = 0.55 * big;   // the beam keeps its width on the screen when the camera is far
      D.divideScalar(len);
      core.position.copy(B); core.quaternion.setFromUnitVectors(UP, D); core.scale.set(r, len, r); core.material.opacity = 0.85;
      glow.position.copy(B); glow.quaternion.copy(core.quaternion); glow.scale.set(r * 4.5, len, r * 4.5);
      const reach = Math.min(len, 470 * r);
      dashes.forEach((d, i) => {   // three dashes run down the beam to the car, one after the other
        const f = (T * 0.4 + i / 3) % 1;
        d.position.copy(B).addScaledVector(D, (1 - f) * reach); d.quaternion.copy(core.quaternion); d.scale.set(r * 2.4, 36 * r, r * 2.4); d.material.opacity = 0.9 * Math.sin(Math.PI * f);
      });
      lock.position.set(car.x, 1.7, car.z); lock.rotation.y = T * 0.8; lock.scale.setScalar(k);
    }
    home = car; was = eye;
  }
  return { plane, jet, sat, drone, link, core, update };
}
