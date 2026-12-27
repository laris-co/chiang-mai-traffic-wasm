// The real ground: mountains from the Copernicus elevation model with a Sentinel-2 picture on them, from the edge of the city map to
// 460 km (terrain.js). Inside the city the drawn map stays, unless somebody wants the picture there too.
import { ClampToEdgeWrapping, LinearMipmapLinearFilter, PlaneGeometry, SRGBColorSpace, TextureLoader } from "three";
import { makeTerrain } from "./terrain.js";

export default async function satellite(host) {
  const { page, map, lit } = host, pictures = await host.file("satellite.json"), near = pictures.layers.reduce((a, l) => (l.metres < a.metres ? l : a));
  const ground = await makeTerrain({ url: host.url, file: host.file, watch: host.watch, canvas: host.canvas, phone: Math.min(innerWidth, innerHeight) < 700 && matchMedia("(pointer: coarse)").matches, alive: host.alive }); if (!host.alive()) return;
  host.group.add(ground.mesh);
  page.innerHTML = `
    <header><h1>พื้นดินจริง</h1><p class="lead">ภูเขาจริงและภาพถ่ายจากดาวเทียม ไกลถึง 460 กม. รอบเชียงใหม่ ความสูงไม่ได้ขยาย</p></header>
    <section><h2>พื้นในตัวเมือง</h2><div class="seg" role="group" aria-label="พื้นในตัวเมือง"><button data-city="0">แผนที่วาด</button><button data-city="1">ภาพดาวเทียม</button></div></section>
    <section><h2>มาจากไหน</h2><p class="note">ภาพ: ดาวเทียม Sentinel-2 ในเมืองถ่ายเมื่อ ${new Date(near.date).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}</p><p class="note credit-ground"></p></section>`;
  page.querySelector(".credit-ground").textContent = [pictures.credit, ground.about.credit, ground.about.liability].filter(Boolean).join(". ") + ".";   // word for word what the two licences ask for (NOTICE.md)
  host.credit(` · พื้นดิน <a href="licenses.txt" target="_blank" title="${pictures.credit}">Copernicus ${new Date(near.date).getFullYear()}</a>`);   // the full words are on the page and in licenses.txt

  // The picture inside the city lies over the drawn ground and under the streets. It is fetched when it is wanted for the first time
  let inCity = false, city = null, coming = false;
  async function photo() {
    if (city) city.visible = inCity; if (!inCity || city || coming) return; coming = true;
    const address = URL.createObjectURL(await host.file(near.file, "blob", "กำลังปูภาพดาวเทียมในเมือง")), t = await new TextureLoader().loadAsync(address).finally(() => URL.revokeObjectURL(address)); if (!host.alive()) return t.dispose();
    t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8;
    const [x0, z0, x1, z1] = map.box, [a, b, c, d] = near.box, g = new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - a) / (c - a), 1 - (p.getZ(i) - b) / (d - b));
    city = host.painted(g, 0xffffff, 1.5); city.material.map = t; city.visible = inCity; coming = false;
  }
  const paint = () => { for (const b of page.querySelectorAll("[data-city]")) lit(b, (b.dataset.city === "1") === inCity); photo().catch((e) => { coming = false; console.warn(near.file, e); }); };
  const flip = host.toggle((yes) => { inCity = yes; host.keep("photo", yes ? "city" : ""); paint(); });   // its tab is the switch between the two
  for (const b of page.querySelectorAll("[data-city]")) b.onclick = () => flip(b.dataset.city === "1"); paint(); if (host.param("photo") === "city") flip(true);

  host.draw(() => {
    ground.dim(Boolean(host.ask("radar")?.()));   // under the radar the ground steps back, and its picture lies over the city too
    if (host.controls.enabled) ground.lift(host.camera, host.controls.target); else ground.lift(host.camera, null, 2);   // whoever moved the camera last: it never stands inside a mountain
  });
  host.give("ground", { heightAt: ground.heightAt });
  Object.assign(host.expose, { ground });
}
