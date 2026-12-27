// The temples, without a browser: what is known of each, the files of the models, how they come and go, and how the hilltop lies on the land.
//   bun tests/temples.mjs   (part of `bun run check`)
import { existsSync, readFileSync, statSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { readBuildings } from "../web/buildings.js";
import { makeGround, readHeights } from "../plugins/satellite/terrain.js";
import { dress, makeModels, tops } from "../plugins/temples/models.js";
import { shadowOf } from "../plugins/temples/shadow.js";
import { sunAt } from "../plugins/sun/sun.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); }, at = (f) => new URL("../" + f, import.meta.url), file = (f) => readFileSync(at(f)), json = (f) => JSON.parse(file(f)), n0 = (v) => Math.round(v).toLocaleString("en-US");
const list = json("plugins/temples/temples.json"), [X0, Z0, X1, Z1] = json("web/city.json").box, by = (id) => list.find((t) => t.id === id), inside = (p, x, z) => { let s = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) s = !s; return s; };

// ---------- the list
check(list.map((t) => t.id).join() === "phra-singh,chedi-luang,chiang-man,doi-suthep" && list.every((t) => /[ก-๙]/.test(t.name) && t.short && t.about.length > 20 && t.about.length < 220), `${list.length} temples, each with its name and a sentence or two in Thai`);
check(list.every((t) => (t.on === "city" ? t.at[0] > X0 && t.at[0] < X1 && t.at[1] > Z0 && t.at[1] < Z1 : t.on === "terrain" && (t.at[0] < X0 || t.at[0] > X1 || t.at[1] < Z0 || t.at[1] > Z1))), "those in the city lie inside the city map, the one on the mountain outside of it, where the land is");
check(list.every((t) => t.high > 5 && t.high < 100 && t.see.length === 3 && t.see[0] >= 0 && t.see[0] < 360 && t.see[1] >= 8 && t.see[1] < 60 && t.see[2] > t.high && t.see[2] < 600), "how high each is, and from where it is shown: a direction, a height over the horizon, a distance");
{   // the plain houses they stand for: they are houses of this map, and nothing else goes with them. On the mountain the map has none; there it is the chedi in OpenStreetMap (way 323784892)
  const f = file("web/buildings.bin"), h = readBuildings(f.buffer.slice(f.byteOffset, f.byteOffset + f.length)), gone = list.map((t) => []), wide = list.map((t) => t.hide.map(() => 0));
  for (let i = 0; i < h.n; i++) { let x = 0, z = 0; const s = h.start[i], n = h.start[i + 1] - s; for (let k = s; k < s + n; k++) { x += h.xz[k * 2] / n; z += h.xz[k * 2 + 1] / n; } list.forEach((t, j) => { if (Math.hypot(x - t.at[0], z - t.at[1]) < 150) t.hide.forEach((o, k) => { if (inside(o, x, z)) { gone[j].push(i); wide[j][k]++; } }); }); }
  check(list.every((t, j) => (t.on === "terrain" ? !t.hide.length : t.hide.length && wide[j].every((n) => n >= 1) && gone[j].length < t.hide.length + 6 && gone[j].every((i) => h.flag[i] & 1))), `plain houses that make room: ${list.filter((t) => t.hide.length).map((t) => `${gone[list.indexOf(t)].length} at ${t.id}`).join(", ")}, all of them on the grounds of a temple`);
  const [lat, lon] = [18.804956, 98.921592], chedi = [(lon - 98.9859) * 111320 * Math.cos((18.7883 * Math.PI) / 180), (18.7883 - lat) * 110640], off = list.map((t) => (t.on === "terrain" ? Math.hypot(t.at[0] - chedi[0], t.at[1] - chedi[1]) : t.hide.some((o) => inside(o, ...t.at)) ? 0 : 1e3)); check(off.every((d) => d < 15), "each stands where the map has it: in the city on the outline of its plain house, on the mountain at the chedi");
}

// ---------- the credits: what CC BY asks for, on the page and in the notice
const notice = file("NOTICE.md").toString(), page = { innerHTML: "" };
check(list.every(({ credit: c }) => c.title && c.author && /^https:\/\/sketchfab\.com\/3d-models\/[\w-]*[0-9a-f]{32}$/.test(c.url) && c.licence === "CC BY 4.0" && c.licenceUrl === "https://creativecommons.org/licenses/by/4.0/" && c.changes), "each model has its title, its author, where it is from, its licence with a link, and what was changed");
check(list.every(({ credit: c }) => [c.title, c.author, c.url, c.licenceUrl].every((v) => notice.includes(v))) && /not under the MIT licence/i.test(notice.slice(notice.indexOf("## The temples"), notice.indexOf("## The temples") + 1200)), "the same in NOTICE.md, which says that these files are not under the MIT licence");
check(list.every(({ credit: c, id }) => c.url.endsWith(by(id).make.uid)), "the link leads to the model that the tool works with");

// ---------- the files
let closed = 0; globalThis.self ??= globalThis; globalThis.createImageBitmap = async () => ({ width: 8, height: 8, close() { closed++; } });   // Bun has no pictures for a graphics card: a dummy that counts how often it is given back
function size(b) {   // of a picture: JPEG, PNG or WebP
  if (b[0] === 0xff) for (let i = 2; i < b.length; ) { const k = b[i + 1], l = b.readUInt16BE(i + 2); if (k >= 0xc0 && k < 0xcf && k !== 0xc4 && k !== 0xc8) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l; }
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; const k = b.toString("latin1", 12, 16); if (k === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; if (k === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1];
}
const name = (t, kind) => `${t.id}${kind === "far" ? "-far" : ""}.glb`, open = async (n) => { const b = file("plugins/temples/" + n); return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "")).scene; }, LIMIT = { near: [60000, 2048], far: [2500, 512] }, KNOWN = ["KHR_mesh_quantization", "EXT_texture_webp", "KHR_texture_transform", "KHR_materials_unlit"], models = {}; let bytes = 0, waiting = 0;
for (const t of list) for (const kind of ["near", "far"]) {
  const f = name(t, kind), wrong = []; if (!existsSync(at("plugins/temples/" + f))) { check(false, f + " is not there"); continue; }
  const b = file("plugins/temples/" + f), n = b.readUInt32LE(12), j = JSON.parse(b.toString("utf8", 20, 20 + n)), bin = b.subarray(28 + n), [most, wide] = LIMIT[kind]; bytes += b.length; if (/stand-in/.test(j.asset.generator)) waiting++;
  const tri = j.meshes.flatMap((m) => m.primitives).reduce((s, p) => s + (j.accessors[p.indices ?? p.attributes.POSITION].count / 3), 0), pics = (j.images || []).map((i) => { const v = j.bufferViews[i.bufferView]; return size(Buffer.from(bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength))); });
  if (tri > most) wrong.push(`${n0(tri)} triangles, more than ${n0(most)}`); if (pics.length !== 1 || Math.max(...pics.flat()) > wide) wrong.push(`pictures ${pics.map((p) => p.join(" x "))}, not one of at most ${wide}`); if (t[kind].bytes !== b.length || t[kind].triangles !== tri) wrong.push(`temples.json says ${t[kind].bytes} bytes and ${t[kind].triangles} triangles`);
  const strange = (j.extensionsUsed || []).filter((e) => !KNOWN.includes(e)); if (strange.length) wrong.push("needs " + strange); if (j.animations?.length || j.cameras?.length || j.skins?.length) wrong.push("there is more in it than a shape");
  const o = (models[f] = dress(await open(f), 1, t.on === "terrain" ? 40 : 0)), g = tops(o), box = new THREE.Box3(); for (const m of o.children) if (m.name !== "hem") box.union(m.geometry.boundingBox);
  if (t.on === "city" && (box.min.y < -1 || box.min.y > 0.3)) wrong.push(`its lowest point is at ${box.min.y.toFixed(2)} m: the city map is flat and hides nothing`); if (box.max.y > t.high * (t.on === "city" ? 1.08 : 1.4) || box.max.y < t.high * ({ city: 0.92, terrain: 0.6 }[t.on] - (kind === "far" ? 0.12 : 0))) wrong.push(`${box.max.y.toFixed(1)} m high, and temples.json says ${t.high}`);
  const mid = [(box.min.x + box.max.x) / 2, (box.min.z + box.max.z) / 2]; if (Math.hypot(...mid) > g.wide * 0.2) wrong.push(`its middle is ${mid.map((v) => v.toFixed(1))} from the origin`); if (g.wide < 8 || g.wide > (t.on === "city" ? 110 : 420)) wrong.push(`${g.wide.toFixed(0)} m wide`);
  check(!wrong.length, `${f}: ${wrong.length ? wrong.join("; ") : `${n0(tri)} triangles, a picture of ${pics[0].join(" x ")}, ${n0(b.length)} bytes, ${g.wide.toFixed(0)} m wide and ${g.top.toFixed(1)} m high`}`);
}
check(bytes < 7e6, `all of them together: ${(bytes / 1e6).toFixed(1)} MB, at most 7`);
for (const t of list) { const a = tops(models[name(t, "near")]), b = tops(models[name(t, "far")]); check(b.top < a.top + 0.6 && b.top > 0.8 * a.top - 0.6 && Math.abs(a.wide - b.wide) < 0.06 * a.wide + 1.5, `${t.id}: the near and the far one are the same size, so nothing jumps when they change places (of thin tips the far one may lose some: ${Math.max(0, a.top - b.top).toFixed(1)} m)`); }

// ---------- the light: plain numbers, a normal for every point that leans to the sky, and the map's own kind of paint
{
  const m = models["chedi-luang.glb"].children[0], g = m.geometry, N = g.attributes.normal.array; let off = 0, down = 0; for (let i = 0; i < N.length; i += 3) { if (Math.abs(Math.hypot(N[i], N[i + 1], N[i + 2]) - 1) > 1e-5) off++; if (N[i + 1] < 0) down++; }
  check(["position", "normal", "uv"].every((k) => g.attributes[k].array instanceof Float32Array && !g.attributes[k].isInterleavedBufferAttribute) && !off && !down, "whatever packing a file has, the card gets plain numbers; all normals are 1 long and none looks down");
  // The light of the map (web/main.js): the sky from above, the Sun of noon. What a wall gets, as a part of its colour
  const NOON = new THREE.Vector3(-900, 1500, 800).normalize(), low = new THREE.Vector3(-1, 0.07, 0).normalize(), hemi = (y) => 1.25 * (0.52 + 0.48 * (0.5 * y + 0.5) + 0), lit = (n, s, i) => (i * Math.max(0, n.dot(s)) + hemi(n.y)) / Math.PI, wall = (x, z, bend) => new THREE.Vector3(x, 0, z).normalize().add(new THREE.Vector3(0, bend, 0)).normalize();
  const box = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({ map: new THREE.Texture() })), scene = new THREE.Group(); scene.add(box); const d = dress(scene).children[0], q = d.geometry.attributes.normal, c = d.material.color.r, side = (x) => { for (let i = 0; i < q.count; i++) if (Math.sign(Math.round(q.getX(i) * 100)) === x && Math.abs(q.getZ(i)) < 1e-6) return new THREE.Vector3().fromBufferAttribute(q, i); };
  const ratio = lit(side(1), NOON, 1.7) / lit(side(-1), NOON, 1.7), plain = lit(wall(1, 0, 0), NOON, 1.7) / lit(wall(-1, 0, 0), NOON, 1.7), roof = c * lit(new THREE.Vector3(0, 1, 0), NOON, 1.7), dusk = c * lit(new THREE.Vector3(0, 1, 0), low, 1.08);
  check(ratio > plain + 0.12 && ratio < 0.95 && roof > 0.9 && roof < 1.1 && dusk < roof * 0.65, `the shady side of a scan keeps ${Math.round(100 * ratio)} percent of the light of the sunny one (a plain house ${Math.round(100 * plain)}), its roof has ${Math.round(100 * roof)} percent of its colour at noon and ${Math.round(100 * dusk)} when the Sun is low`);
}
{   // both sides of a surface get the same light: every triangle is there twice, the second time round the other way, and nothing is left to three.js, which would turn the normal of a back round
  const flat = (lies) => { const s = new THREE.Group(), g = new THREE.PlaneGeometry(4, 4, 2, 2); if (lies) g.rotateX(-Math.PI / 2); s.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: new THREE.Texture(), side: THREE.DoubleSide }))); return s; }, m = dress(flat()).children[0], I = m.geometry.index.array, n = I.length / 2, key = (k) => [I[k], I[k + 1], I[k + 2]], P = m.geometry.attributes.position, up = (k) => { const [a, b, c] = key(k).map((i) => new THREE.Vector3().fromBufferAttribute(P, i)); return Math.sign(b.sub(a).cross(c.sub(a)).z); };
  let pairs = 0; for (let k = 0; k < n; k += 3) if (key(k).sort().join() === key(n + k).sort().join() && up(k) === 1 && up(n + k) === -1) pairs++; const h = dress(flat(true), 1, 3).children.find((o) => o.name === "hem").geometry.index.count / 3; check(m.material.side === THREE.FrontSide && n === 24 && pairs === 8 && P.count === 9 && h === 16 * 2, "a double-sided scan is drawn with the same light on both sides; its hem is still that of its open edges");
}
// ---------- the hem of a hilltop: a square of 20 m, cut into 200 triangles that share no point, as a scan is where its picture is split
{
  const flat = new THREE.PlaneGeometry(20, 20, 10, 10).rotateX(-Math.PI / 2).toNonIndexed(), scene = new THREE.Group(); scene.add(new THREE.Mesh(flat, new THREE.MeshStandardMaterial({ map: new THREE.Texture() }))); const all = dress(scene, 1, 7), h = all.children.find((o) => o.name === "hem"), g = h.geometry, P = g.attributes.position, I = g.index.array, n = I.length / 2, v = (k) => new THREE.Vector3().fromBufferAttribute(P, I[k]); let rim = 0, out = 0, back = 0, low = 0;
  for (let k = 0; k < I.length; k += 3) { const t = [v(k), v(k + 1), v(k + 2)], m = t[0].clone().add(t[1]).add(t[2]).divideScalar(3), facing = Math.sign(t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).dot(m.setY(0))); if (k < n) out += facing > 0; else back += facing < 0; if (t.every((p) => (Math.abs(p.y) < 1e-6 ? Math.abs(Math.max(Math.abs(p.x), Math.abs(p.z)) - 10) < 1e-4 : p.y === -7 && Math.abs(Math.hypot(p.x, p.z) - 2.8) >= 10 - 1e-4))) rim++; low = Math.min(low, ...t.map((p) => p.y)); }
  const holed = flat.clone(); { const p = holed.attributes.position.array; p.copyWithin(330 * 3, 333 * 3, 336 * 3); holed.setAttribute("position", new THREE.BufferAttribute(p.slice(), 3)); } const s2 = new THREE.Group(); s2.add(new THREE.Mesh(holed, new THREE.MeshStandardMaterial({ map: new THREE.Texture() }))); const n2 = dress(s2, 1, 7).children.find((o) => o.name === "hem").geometry.index.count / 2;   // one triangle in the middle is missing
  const t = tops(all); check(n === 80 * 3 && n2 === n && rim === 160 && out === 80 && back === 80 && low === -7 && all.children.length === 2 && !dress(scene).children.some((o) => o.name === "hem") && t.cols === 20 && Math.abs(t.top) < 1e-6 && t.high.every((y) => Math.abs(y) < 1e-6), "a hilltop gets a hem: from its 40 open edges it goes 7 m down and outward, the seams and a hole inside of it get none, and nobody takes it for the hilltop itself");
}
// ---------- how high they stand
{
  const g = tops(models["chedi-luang-far.glb"]), a = new THREE.Group(); a.add(new THREE.Mesh(new THREE.ConeGeometry(10, 30, 64).translate(3, 15, -4))); const c = tops(a, 1), top = (x, z) => c.high[Math.floor(z - c.z0) * c.cols + Math.floor(x - c.x0)]; let worst = 0, n = 0; for (let z = -12; z < 4; z++) for (let x = -5; x < 11; x++) { const r = Math.hypot(x + 0.5 - 3, z + 0.5 + 4); if (r > 8.5) continue; n++; worst = Math.max(worst, Math.abs(top(x, z) - 30 * (1 - r / 10))); }
  check(n > 200 && worst < 2.4 && c.top === 30 && Number.isNaN(top(-6.5, -13.5)), `seen from above: a cone of 30 m, square by square, within ${worst.toFixed(1)} m (the highest point of each counts)`); check(g.top > 25 && g.high.reduce((s, v) => s + (v === v), 0) > 0.75 * g.cols * g.rows, `Chedi Luang: ${g.cols} x ${g.rows} squares, ${g.top.toFixed(0)} m, where its plain house had 3`);
}

// ---------- they come and go. The page is made up: nothing is drawn, and the files arrive when the test wants it
const quiet = console.warn; console.warn = () => {};
const later = () => new Promise((ok) => setTimeout(ok, 0)), far0 = new THREE.Vector3(0, 5000, 9000), close = (t) => new THREE.Vector3(t.at[0] + 40, (t.y || 0) + 30, t.at[1] + 40);
const fake = () => { const m = new THREE.Mesh(new THREE.BoxGeometry(80, 20, 80).translate(0, 10, 0), new THREE.MeshStandardMaterial({ map: new THREE.Texture({ width: 8, height: 8, close() { fake.closed++; } }) })), s = new THREE.Group(); s.add(m); return s; };
function world({ most = 4, ground, temples = list } = {}) {
  const w = { alive: true, asked: [], bare: new Set(), freed: 0, ground, pending: new Map() }; fake.closed = 0;
  w.host = { group: new THREE.Group(), alive: () => w.alive, ask: (n) => (n === "ground" ? w.ground : undefined), map: { without(o, touch) { const e = { o, touch }; w.bare.add(e); return () => w.bare.delete(e); } }, remove(o) { w.freed++; o.traverse((c) => { if (c.isMesh) { c.geometry.dispose(); c.material.dispose(); } }); o.removeFromParent(); } };
  w.open = (n) => { w.asked.push(n); return new Promise((ok, no) => w.pending.set(n, { ok: () => ok(fake()), no: () => no(new Error(n + " 404")) })); }; w.models = makeModels({ host: w.host, list: temples, open: w.open, most }); w.all = w.models.all; w.t = (id) => w.all.find((t) => t.id === id);
  w.come = async (n, how = "ok") => { const p = w.pending.get(n); w.pending.delete(n); p[how](); await later(); await later(); }; w.clock = 1000; w.wait = (ms, eye, wanted) => { for (const end = w.clock + ms; w.clock < end; ) { w.clock += 250; w.models.step(w.clock, eye, wanted); } }; return w;
}
const land = () => ({ heightAt: () => 700 }), HIGH = 700 + (by("doi-suthep").raise || 0);
{
  const w = world({ ground: land() }), begun = w.models.start(), cl = w.t("chedi-luang"), ds = w.t("doi-suthep"); check(w.asked.length === 4 && w.asked.every((n) => n.endsWith("-far.glb")) && !w.bare.size, "at first it asks for the four small models, and the plain houses stay until they are there");
  await w.come("chedi-luang-far.glb"); check(w.bare.size === 1 && [...w.bare][0].touch && [...w.bare][0].o === by("chedi-luang").hide && cl.far.visible && cl.group.position.x === cl.at[0] && cl.group.position.y === 0, "one that is there stands in its place, and only the plain houses of that one are gone");
  await w.come("phra-singh-far.glb"); await w.come("chiang-man-far.glb", "no"); await w.come("doi-suthep-far.glb"); await begun; const cm = w.t("chiang-man"); check(!cm.far && /404/.test(cm.wrong) && w.bare.size === 2 && w.host.group.children.length === 4, "one that does not come leaves its plain houses alone, and the others too");
  check(ds.y === HIGH && ds.group.visible && w.models.topAt(ds.at[0], ds.at[1]) === HIGH + 20 && w.models.topAt(cl.at[0] + 39, cl.at[1]) === 20 && w.models.topAt(cl.at[0] + 60, cl.at[1]) === -Infinity, "the one on the mountain stands on the land; how high they stand is known everywhere");
  w.asked.length = 0; w.wait(3000, far0); w.wait(250, close(cl)); w.wait(1000, far0); check(!w.asked.length, "nobody close, or only for a moment: nothing more is asked for");
  w.wait(1000, close(cl)); check(w.asked.join() === "chedi-luang.glb" && cl.coming, "close for a while: the near model of that one, once"); w.wait(2000, close(cl)); await w.come("chedi-luang.glb"); check(w.asked.length === 1 && cl.near && !cl.coming && !cl.far.visible && cl.group.children.length === 2 && w.bare.size === 2, "when it is there it is seen and the far one is not; the houses hear nothing of it");
  const near = cl.near.children[0]; let gone = 0; near.geometry.addEventListener("dispose", () => gone++); near.material.addEventListener("dispose", () => gone++); w.wait(15000, far0); check(cl.near && !gone, "15 seconds away: it is still there"); w.wait(6000, far0); check(!cl.near && cl.far.visible && gone === 2 && fake.closed === 1 && cl.group.children.length === 1 && w.bare.size === 2, "20 seconds away: given back, with its shape, its paint and its picture; the far one is seen again");
  w.asked.length = 0; w.models.step(w.clock += 250, far0, cl); check(w.asked.join() === "chedi-luang.glb", "somebody picks a temple from far away: its near model comes at once"); await w.come("chedi-luang.glb", "no"); check(cl.far.visible && /404/.test(cl.wrong) && !cl.coming, "it does not come: the far one stays");
  const tries = []; for (let k = 0; k < 800; k++) { w.models.step(w.clock += 250, close(cl), cl); if (w.pending.has("chedi-luang.glb")) { tries.push(k / 4); await w.come("chedi-luang.glb", "no"); } } check(tries.length === 3 && Math.abs(tries[0] - 10) < 1 && Math.abs(tries[1] - tries[0] - 20) < 1 && Math.abs(tries[2] - tries[1] - 40) < 1, `asked again after ${tries.map((t, i) => Math.round(t - (tries[i - 1] || 0))).join(", ")} seconds, then no more`);
  w.ground = undefined; w.wait(250, far0); check(!ds.group.visible && ds.y === null, "the mountains are switched off: nothing hangs in the air"); w.ground = land(); w.wait(250, far0); check(ds.group.visible && ds.y === HIGH, "they are back, and so is the temple");
  w.models.end(); w.alive = false; check(!w.bare.size && w.all.every((t) => !t.near && !t.far) && w.host.group.children.every((g) => !g.children.length) && fake.closed === 4, "switched off: every plain house is back, every picture given back");
}
{
  const w = world({ ground: land() }), begun = w.models.start(); await w.come("chedi-luang-far.glb"); w.models.step(w.clock, far0, w.t("chedi-luang")); w.models.end(); w.alive = false; const freed = w.freed; for (const n of [...w.pending.keys()]) await w.come(n); await begun;
  check(w.freed - freed === 4 && fake.closed === 5 && !w.bare.size && w.host.group.children.every((g) => !g.children.length), "switched off while four models are on their way: they come, and go at once, and nothing stays");
}
{
  const w = world({ ground: land(), temples: [{ ...by("doi-suthep"), raise: 2.5 }] }), begun = w.models.start(); await w.come("doi-suthep-far.glb"); await begun; check(w.all[0].y === 702.5 && w.all[0].group.position.y === 702.5, "raise in temples.json puts it higher by hand");
}
{
  const w = world({ most: 1, ground: land() }), begun = w.models.start(); for (const n of [...w.pending.keys()]) await w.come(n); await begun; const cl = w.t("chedi-luang"), ps = w.t("phra-singh"); w.wait(1000, far0, ps); await w.come("phra-singh.glb"); w.wait(1000, far0, cl); await w.come("chedi-luang.glb"); const one = w.all.filter((t) => t.near).length === 1 && cl.near; w.asked.length = 0;
  cl.at = [ps.at[0] + 60, ps.at[1]]; cl.group.position.x = cl.at[0]; for (let k = 0; k < 40; k++) { w.wait(500, new THREE.Vector3(ps.at[0] + 50, 20, ps.at[1])); for (const n of [...w.pending.keys()]) await w.come(n); } check(one && w.asked.length <= 1 && w.all.filter((t) => t.near).length === 1, "a phone has one near model at a time, and two temples side by side do not take it from each other over and over");
}
console.warn = quiet;

// ---------- the hilltop on the real land. The land is coarse, one height every 60 to 76 metres, and stays as it is: the hilltop is raised so far that the land leaves its court free
{
  const about = json("plugins/satellite/terrain.json"), heights = readHeights(about, gunzipSync(file("plugins/satellite/terrain.bin.gz"))), t = by("doi-suthep"), COURT = 45;
  for (const every of [1, 2]) {
    const g = await makeGround(about, heights, every), was = g.positions.slice(), host = { group: new THREE.Group(), alive: () => true, ask: () => ({ heightAt: g.heightAt }), map: { without: () => () => {} }, remove() {} }, m = makeModels({ host, list: [t], open: () => open("doi-suthep-far.glb") }), under = g.heightAt(...t.at); await m.start(); const [d] = m.all, { x0, z0, step, cols, rows, high } = d.grid;
    let over = 0, worst = 0, n = 0, court = 0, all = 0; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const y = high[j * cols + i], x = x0 + (i + 0.5) * step, z = z0 + (j + 0.5) * step; if (y !== y) continue; n++; const o = g.heightAt(t.at[0] + x, t.at[1] + z) - d.y - y; if (o <= 0) continue; all++; if (Math.hypot(x, z) < COURT) { over++; worst = Math.max(worst, o); } else court++; }
    const right = d.y === under + (t.raise || 0), same = g.positions.every((v, k) => v === was[k]); m.end();
    check(n > 500 && over / n < 0.005 && worst < 1.5 && all / n < 0.15 && right && same && (t.raise || 0) <= 12, `${every === 1 ? "computer" : "phone   "}: Doi Suthep stands ${n0(d.y + about.base)} m above the sea, ${t.raise || 0} m higher than the land has it; within ${COURT} m of the chedi the land lies over ${((100 * over) / n).toFixed(1)} percent of the scan, further out over ${((100 * court) / n).toFixed(1)}, where trees and slope meet`);
  }
}
// ---------- the shadow on the page: the same Sun as in the plugin "sun", which is compared with JPL
{
  const t = by("chedi-luang"), LAT = 18.7883 - t.at[1] / 110640, LON = 98.9859 + t.at[0] / (111320 * Math.cos((18.7883 * Math.PI) / 180)); let far = 0, turn = 0, up = 0, down = 0;
  for (let k = 0; k < 24 * 73; k++) { const ms = Date.UTC(2026, 0, 1) + k * 5 * 36e5, s = shadowOf(t.high, ms, LAT, LON), q = sunAt(ms, LAT, LON); if (q.alt < 1) { down += !s.up; if (s.up) far = 9; continue; } up++; far = Math.max(far, Math.abs(s.metres * Math.tan((q.alt * Math.PI) / 180) - t.high) / (1 + 0.5 * Math.tan((q.alt * Math.PI) / 180))); turn = Math.max(turn, Math.abs(((s.bearing - q.az - 180 + 900) % 360) - 180)); }
  const noon = shadowOf(41.5, Date.UTC(2026, 11, 27, 5, 25), LAT, LON), six = shadowOf(41.5, Date.UTC(2026, 11, 27, 10, 30), LAT, LON), night = shadowOf(41.5, Date.UTC(2026, 11, 27, 16), LAT, LON);
  check(far <= 1 && turn <= 0.51 && up > 700 && down > 700 && noon.towards === "เหนือ" && six.towards === "ตะวันออกเฉียงเหนือ" && six.metres > 400 && !night.up && !night.early && shadowOf(41.5, Date.UTC(2026, 11, 27, 22), LAT, LON).early && shadowOf(41.5, Date.UTC(2026, 11, 27, 10, 52), LAT, LON).rim && !shadowOf(41.5, Date.UTC(2026, 11, 27, 10, 58), LAT, LON).rim, `the shadow of Chedi Luang: ${noon.metres} m to the north at noon in December, ${six.metres} m to the north-east at half past five, none at night; ${up} moments of a year agree with the plugin "sun"`);
}
if (waiting) console.log(`WAIT  ${waiting} of the ${list.length * 2} models are stand-ins, simple shapes of the right size: the scans are not here yet`);
console.log(bad ? `${bad} FAILED` : "TEMPLES: ALL PASSED"); process.exit(bad ? 1 : 0);
