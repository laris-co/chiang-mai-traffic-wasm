// The shape of the aircraft: a small twin-engine airliner of plain shapes, no airline's colours, no markings.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const BLUE = 0x2b7de9;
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
function makePlane() {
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

// makePlane() is some twenty small shapes: here they become one that carries its colours, so all aircraft are one drawing
export function oneShape() {
  const g = makePlane(), parts = []; g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); p.applyMatrix4(o.matrixWorld);
    const n = p.attributes.position.count, col = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.material.color.toArray(col, i * 3);
    const q = new THREE.BufferGeometry(); q.setAttribute("position", p.attributes.position); q.setAttribute("normal", p.attributes.normal); q.setAttribute("color", new THREE.BufferAttribute(col, 3)); parts.push(q);
  });
  return mergeGeometries(parts);
}
