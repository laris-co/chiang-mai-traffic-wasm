// Chiang Mai International Airport (VTCC, CNX): the pavement with its markings and lights (ground.js, lights.js), the buildings
// (buildings.js), all from airport.json, which tools/make-airport.py makes; and, when the live sky is on, who lands, who stands
// and who has just left.
import * as THREE from "three";
import { TowerControl, PlaneLanding, Building2, ArrowUpRight } from "lucide";
import { drawGround, makeLights } from "./ground.js";
import { makeAirportBuildings } from "./buildings.js";

const n0 = (v) => Math.round(v).toLocaleString("en-US");

export default async function airport(host) {
  const { page, map } = host, data = await host.file("airport.json"), run = data.runway, [nx, nz] = run.ends.north, [sx, sz] = run.ends.south;
  drawGround(data, host.painted);
  const lights = makeLights(data); host.group.add(lights.group);
  const houses = makeAirportBuildings(data); host.group.add(houses);
  const back = [map.without([data.outline]), map.without(data.buildings.map((b) => b.p), true)];   // the plain houses on the airport's ground, and those that reach into its buildings

  page.innerHTML = `
    <header><h1>สนามบินเชียงใหม่</h1><p class="lead">รันเวย์ ${run.name} ยาว ${n0(Math.hypot(sx - nx, sz - nz))} ม. กว้าง ${run.width} ม. ทางขับ หลุมจอด และอาคารตามผังจริง</p></header>
    <section class="airport-board" hidden><h2>ตอนนี้ที่สนามบิน</h2><ul></ul><p class="note">แตะลำที่อยู่บนพื้นเพื่อเข้าห้องนักบิน ลำที่จอดและปิดเครื่องส่งแล้วแสดงตรงที่เห็นล่าสุด ไม่เกิน 90 นาที</p></section>
    <section><h2>มาจากไหน</h2><p class="note">รันเวย์และไฟจากเอกสารการบินของไทย (AIP) ทางขับ หลุมจอด และแนวอาคารจาก OpenStreetMap หน้าตาอาคารทำขึ้นใหม่ให้ใกล้ของจริง ห้ามใช้เดินอากาศ</p></section>`;

  // ---------- views
  const wide = host.wide, at = (pos, target) => () => ({ pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target) }), mid = [(nx + sx) / 2, (nz + sz) / 2];
  const PLACES = { airport: at([mid[0] - 1900 * wide(), 1350 * wide(), mid[1] + 1900 * wide()], [mid[0] + 250, 0, mid[1]]), terminal: at([-2560, 230, 2420], [-1990, 0, 1880]), landing: at([sx + 150, 34, sz + 560], [sx - 10, 24, sz - 200]) };
  for (const [id, name, icon] of [["airport", "ทั้งสนามบิน", TowerControl], ["terminal", "อาคารผู้โดยสาร", Building2], ["landing", "ดูเครื่องลง", PlaneLanding]]) host.view({ id: "cnx-" + id, name, icon, enter: () => host.fly(PLACES[id]()) });

  // ---------- the board: from what the live sky knows, if it is on
  const board = page.querySelector(".airport-board"), rows = board.querySelector("ul");
  const from = (a) => (a.way ? `จาก ${a.way.from.th || a.way.from.city} · ` : ""), to = (a) => (a.way ? `ไป ${a.way.to.th || a.way.to.city} · ` : "");
  function now() {
    const sky = host.ask("aircraft"); if (!sky) { board.hidden = true; return; }
    const seen = [];
    for (const a of sky.planes.values()) {
      const [x, y, z] = sky.position(a), km = Math.hypot(x - mid[0], z - mid[1]) / 1000, home = Math.atan2(mid[0] - x, z - mid[1]), off = Math.abs(((((a.track * Math.PI) / 180 - home) * 180) / Math.PI + 540) % 360 - 180);
      if (a.ground && km < 4) seen.push([a, 1, sky.rests(a) ? `${from(a)}จอดอยู่` : a.kt > 40 ? "อยู่บนรันเวย์" : a.kt > 3 ? "กำลังขับ" : "จอด", km]);
      else if (!a.ground && km < 45 && y < 3500 && a.fpm < -200 && off < 80) seen.push([a, 0, `${from(a)}กำลังลง อีก ${km < 10 ? km.toFixed(1) : n0(km)} กม.`, km]);
      else if (!a.ground && km < 45 && a.fpm > 300 && off > 90) seen.push([a, 2, `${to(a)}เพิ่งขึ้น สูง ${n0(y)} ม.`, km]);
    }
    seen.sort((p, q) => p[1] - q[1] || p[3] - q[3]); board.hidden = false;
    while (rows.children.length < Math.max(1, seen.length)) { const li = document.createElement("li"); li.innerHTML = "<button><b></b><span></span></button>"; rows.append(li); }
    [...rows.children].forEach((li, i) => {
      const s = seen[i], b = li.firstChild; li.hidden = !s && i > 0; b.disabled = !s; if (!s) { b.children[0].textContent = i ? "" : "ตอนนี้ไม่มีเครื่องที่ส่งสัญญาณ"; b.children[1].textContent = ""; return; }
      b.children[0].textContent = s[0].call || s[0].reg || s[0].id.toUpperCase(); b.children[1].textContent = s[2]; b.onclick = () => sky.pick(s[0]);
    });
  }
  host.give("sky wanted", () => host.mine());   // while the airport is looked at, the live sky asks as often as for its own page
  host.every(1000, now); now();
  host.draw(() => lights.update(host.camera));
  host.give("airport", { data, elevation: run.elevation });
  Object.assign(host.expose, { data, lights, houses });
  return () => { for (const b of back) b(); };
}
