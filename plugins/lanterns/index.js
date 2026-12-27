import { InstancedMesh, CylinderGeometry, MeshBasicMaterial, Color,
  Object3D, Vector3, DynamicDrawUsage } from "three";

const MOST = 5000;             // the most lanterns in the sky at a time
const GATE = [18.7877, 98.9933];   // Tha Phae Gate
const TOP = 900;               // metres: so high, then the light goes out
const ICON = [["path", { d: "M8 3h8l2 11a6 6 0 0 1-12 0z" }]];
const DUSK = { haze: 0x1b2440, fog: [500, 4200],
  sun: [-3000, 900, 1500, 0.35], max: 4000 };

export default function lanterns(host) {
  const { page, group, map } = host;
  const [gx, gz] = map.xz(...GATE);

  // its page in the panel
  page.innerHTML = `
    <header><h1>โคมลอย</h1><p class="lead">ปล่อยจากประตูท่าแพ</p></header>
    <p><span class="lantern-count">0</span> ดวงบนฟ้า</p>
    <div class="lantern-row">
      <button data-n="1">ปล่อย 1</button>
      <button data-n="100">100</button>
      <button data-n="1000">1,000</button>
    </div>
    <label>ลม <output>2.0</output> ม./วิ
      <input class="lantern-wind" type="range" min="0" max="8" step="0.5" value="2">
    </label>`;
  const count = page.querySelector(".lantern-count");
  let wind = 2;
  page.querySelector("input").oninput = (e) => {
    wind = +e.target.value;
    page.querySelector("output").textContent = wind.toFixed(1);
  };

  // all lanterns have one shape and are drawn with one call
  const paper = new CylinderGeometry(1, 0.7, 2.2, 10, 1, false);
  const mesh = new InstancedMesh(paper, new MeshBasicMaterial(), MOST);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.count = 0;
  group.add(mesh);

  // one lantern is five numbers: x, y, z, how fast it rises, where it is in its swing
  const S = new Float64Array(MOST * 5);
  let n = 0;
  const glow = new Color(), box = new Object3D();

  function release(many) {
    for (let i = 0; i < many && n < MOST; i++, n++) {
      const r = 45 * Math.sqrt(Math.random()), a = Math.random() * 6.283;
      S.set([gx + r * Math.cos(a), 2 - (Math.random() * many) / 25,
        gz + r * Math.sin(a), 2.2 + Math.random() * 1.4,
        Math.random() * 6.283], n * 5);
    }
  }

  // every frame: up, and along with the wind. One that is high enough is replaced by the last
  host.step((seconds) => {
    for (let i = 0; i < n; i++) {
      const k = i * 5;
      S[k + 1] += S[k + 3] * seconds;
      S[k + 4] += seconds;
      if (S[k + 1] > 2) {
        const high = Math.min(1, S[k + 1] / 200);
        S[k] += (wind * high + 0.6 * Math.sin(S[k + 4])) * seconds;
        S[k + 2] += 0.6 * Math.cos(S[k + 4] * 0.7) * seconds;
      }
      if (S[k + 1] > TOP) { n--; S.copyWithin(k, n * 5, n * 5 + 5); i--; }
    }
  });

  // far from the camera they are drawn a little larger, or they would be smaller than a dot
  const eye = new Vector3();
  host.draw(() => {
    mesh.count = n;
    if (!n) return;
    for (let i = 0; i < n; i++) {
      const k = i * 5, up = S[k + 1];
      box.position.set(S[k], up, S[k + 2]);
      const far = eye.copy(host.camera.position).distanceTo(box.position);
      box.scale.setScalar(up < 0 ? 0 : Math.max(1, far / 450));
      box.updateMatrix();
      mesh.setMatrixAt(i, box.matrix);
      const f = 0.85 + 0.15 * Math.sin(S[k + 4] * 7);
      mesh.setColorAt(i, glow.setRGB(1 * f, 0.5 * f, 0.13 * f));
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  });
  host.every(250, () => { count.textContent = n.toLocaleString("en-US"); });
  for (const b of page.querySelectorAll("[data-n]"))
    b.onclick = () => release(+b.dataset.n);

  // the view: outside the gate, looking into the city, towards evening
  host.view({ id: "lantern-gate", name: "ท่าแพ", icon: ICON,
    enter() {
      host.range(DUSK);
      host.fly({ pos: new Vector3(gx + 420, 70, gz + 260),
        target: new Vector3(gx, 120, gz) });
      if (!n) release(300);
    },
    leave() { host.range(null); } });
  host.hint("กดปุ่มในแผงเพื่อปล่อยโคมเพิ่ม");
  host.fact("สมมติ", "โคมลอยทุกดวง");
  Object.assign(host.expose, { release, count: () => n });
}
