// A real picture from space as the ground: Sentinel-2, in three layers that lie on each other (near: the city, mid: the valley and
// its mountains, wide: the whole north). They are fetched one after the other, the one that is needed first, after the map is there.
import { ClampToEdgeWrapping, LinearMipmapLinearFilter, PlaneGeometry, SRGBColorSpace, TextureLoader } from "three";

const DIM = 0x7d8f96, FULL = 0xffffff;   // under the radar view the picture steps back, so that what flies over it stands out

export default async function satellite(host) {
  const { page, map, camera, controls, lit } = host, data = await host.file("satellite.json");
  page.innerHTML = `
    <header><h1>ภาพดาวเทียม</h1><p class="lead">พื้นดินจริงใต้แผนที่และใต้เครื่องบิน ถ่ายโดยดาวเทียม Sentinel-2</p></header>
    <section><h2>ในตัวเมือง</h2><div class="seg" role="group" aria-label="ภาพดาวเทียมในตัวเมือง"><button data-city="0">แผนที่วาด</button><button data-city="1">ภาพจริง</button></div><p class="note">นอกเมืองเป็นภาพจริงเสมอ</p></section>
    <section><h2>ภาพที่ใช้</h2><dl class="real satellite-layers"></dl></section>
    <p class="note">${data.credit}</p>`;
  const list = page.querySelector(".satellite-layers"), size = (b) => `${Math.round((b[2] - b[0]) / 1000)} กม.`;
  for (const l of data.layers) { const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = size(l.box); dd.textContent = `${Math.round(l.metres)} ม. ต่อจุด · ${l.date}`; list.append(dt, dd); }
  host.credit(' · ภาพดาวเทียม <a href="https://dataspace.copernicus.eu/" target="_blank" rel="noopener">Copernicus Sentinel-2</a>');

  let inCity = host.param("photo") === "city";
  const layers = data.layers.map((l, i) => {   // the widest at the bottom. Above the plain ground (0), below the rings of the radar (0.6) and the drawn map (1)
    const rank = 0.1 + 0.1 * (data.layers.length - i), [x0, z0, x1, z1] = l.box;
    return { ...l, rank, mesh: null, state: "", plane: () => new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2) };
  });
  const loader = new TextureLoader();
  async function fetchOne(l) {
    l.state = "on its way"; const t = await loader.loadAsync(host.url(l.file)); if (!host.alive()) return t.dispose();
    t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8;
    l.mesh = host.painted(l.plane(), FULL, l.rank); l.mesh.material.map = t; l.mesh.material.needsUpdate = true; l.state = "there"; over();
  }
  // Inside the city the drawn map lies over the picture; where somebody wants the picture there too, it is laid over the drawn
  // ground, under the streets. The outline of the city map is cut out of the near layer for that
  let city = null;
  function over() {
    const near = layers.reduce((a, l) => (l.metres < a.metres ? l : a)); if (!near.mesh) return;
    if (!city) {
      const [x0, z0, x1, z1] = map.box, [a, b, c, d] = near.box, g = new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - a) / (c - a), 1 - (p.getZ(i) - b) / (d - b));
      city = host.painted(g, FULL, 1.5); city.material.map = near.mesh.material.map;
    }
    city.visible = inCity;
  }
  const paint = () => { for (const b of page.querySelectorAll("[data-city]")) lit(b, (b.dataset.city === "1") === inCity); };
  for (const b of page.querySelectorAll("[data-city]")) b.onclick = () => { inCity = b.dataset.city === "1"; host.keep("photo", inCity ? "city" : ""); over(); paint(); }; paint();

  (async () => {   // what is needed first: from close the near one, from far up the wide one
    const far = camera.position.distanceTo(controls.target), order = [...layers].sort((a, b) => (far > 60000 ? b.metres - a.metres : a.metres - b.metres));
    for (const l of order) { if (!host.alive()) return; try { await fetchOne(l); } catch (e) { console.warn("satellite " + l.file, e); } }
  })();
  let dim = null;
  host.draw(() => { const d = Boolean(host.ask("radar")?.()); if (d === dim) return; dim = d; for (const l of layers) l.mesh?.material.color.set(d ? DIM : FULL); });
  host.every(1000, () => { dim = null; });   // a layer that came in later gets its shade too
  host.give("photo ground", true);
}
