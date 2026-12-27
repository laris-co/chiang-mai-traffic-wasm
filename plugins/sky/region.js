// What lies under the radar view: borders, rivers, lakes, the big roads as lines, and the names of towns, airports and mountains
// (region.json, made by tools/make-region.py from open data). Names come and go with the distance: the big ones from far, the
// small ones from near. Which of them have room is decided together with the names of the aircraft (aircraft.js).
import * as THREE from "three";

const LINES = [["provinces", 0x9fc0ca, 0.34], ["states", 0x9fc0ca, 0.2], ["roads", 0xc9b98a, 0.22], ["rivers", 0x62b6dc, 0.75], ["countries", 0xffd166, 0.8]];
const SEEN = { town: [0, 1.2e6, 3.4e5, 1.5e5], airport: [0, 1.2e6, 3.6e5, 1.6e5], peak: [0, 1.7e5] };   // by size: a name shows when the camera is nearer than this

export async function drawRegion(host, over) {   // over: the group that shows only from far up
  const data = await host.file("region.json"); if (!host.alive()) return [];
  for (const [kind, colour, opacity] of LINES) {
    const pos = []; for (const l of data[kind] || []) { const p = l.p || l; for (let i = 0; i < p.length - 1; i++) pos.push(p[i][0], 0, p[i][1], p[i + 1][0], 0, p[i + 1][1]); }
    if (!pos.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity, depthTest: false, depthWrite: false, fog: false })); l.renderOrder = 12; l.frustumCulled = false; over.add(l);
  }
  const lakes = []; for (const l of data.lakes || []) if (l.p.length > 3) { const s = new THREE.Shape(); l.p.forEach((c, i) => (i ? s.lineTo(c[0], -c[1]) : s.moveTo(c[0], -c[1]))); lakes.push(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2)); }
  for (const g of lakes) { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x3f8fb5, transparent: true, opacity: 0.8, depthTest: false, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 11; over.add(m); }
  // names, the more important ones first
  const names = [], add = (kind, text, at, size, rank, sub) => { const o = host.label("l-" + kind + " s" + size, at[0], 0, at[1]); o.element.textContent = text; if (sub) { const s = document.createElement("small"); s.textContent = sub; o.element.append(s); } if (kind === "airport") o.center.set(0.5, 0.5); else if (kind === "peak") o.center.set(0.5, 0.2); o.visible = false; names.push({ o, rank, from: SEEN[kind][size] }); };
  for (const a of data.airports || []) if (a.iata !== "CNX") add("airport", a.iata || a.icao, a.at, a.size, a.size * 10, "");
  for (const t of data.towns || []) add("town", t.n, t.at, t.size, 5 + t.size * 10 + (t.n === "เชียงใหม่" ? -20 : 0));
  for (const p of data.peaks || []) add("peak", p.n, p.at, 1, 60, p.h.toLocaleString("en-US") + " ม.");
  return names.sort((a, b) => a.rank - b.rank);
}
