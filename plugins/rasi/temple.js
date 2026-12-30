// The ring round a temple that somebody looks at. The plugin `temples` says which one (temples.chosen); this one hears it, takes no camera and opens no page.
// The temple stays what one looks at: the ring is fine, the temple hides what is behind it, and no name lies on it.
import { BODIES } from "./engine.js";
import { makeRing } from "./ring.js";
import { Vector3 } from "three";
const HERE = [18.7883, 98.9859], P = new Vector3();
/** The place round which a ring stands: { x, y, z, R, high }, y the ground. far: from where one looks, as on a wide screen. R: over the tip and not too small from far away, but never wider than the picture */
export const circleOf = ({ x, y, z, high }, far = 0) => ({ x, y, z, high, R: Math.min(Math.max(16, high * 1.2, far * 0.2), far ? far * 0.4 : 1e9) });
/** The part of the picture that the temple takes: [left, top, right, bottom] */
export function shapeOf(camera, c, w, h) {
  const b = [1e9, 1e9, -1e9, -1e9]; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const [up, wide] of [[0, 0.78], [0.5, 0.6], [1, 0.3]]) { P.set(c.x + dx * c.high * wide, c.y + c.high * up, c.z + dz * c.high * wide).project(camera); if (P.z > 1) continue; const x = ((P.x + 1) * w) / 2, y = ((1 - P.y) * h) / 2; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } return b;
}
/** Where names of others lie in the picture already: those of the temples and of the gates */
export function taken(stage) { const o = stage.getBoundingClientRect(); return [...stage.querySelectorAll(".temple-name, .l-gate:not(.hid)")].filter((e) => e.offsetWidth).map((e) => e.getBoundingClientRect()).map((r) => [r.left - o.left - 2, r.top - o.top - 2, r.right - o.left + 2, r.bottom - o.top + 2]); }
export function roundTemple(host, { SIGNS, bring, open }) {
  let circle = null, view = null, hora = null, ring = null, shown = -1e9, on = true, asking = false, landed = 0; const { camera, stage, layer } = host, here = () => Boolean(circle && view && host.at() === view), num = Number.isFinite;
  const bar = document.createElement("div"); bar.className = "rasi-over"; bar.hidden = true; bar.innerHTML = '<button data-ring aria-pressed="true">วงราศี</button><button data-birth>ดาวจร</button>'; layer.append(bar); const [toggle, birth] = bar.children;
  toggle.onclick = () => { on = !on; toggle.setAttribute("aria-pressed", on); shown = -1e9; }; birth.onclick = open;
  host.hear?.("temples.chosen", (m) => { if (!m || ![m.x, m.y, m.z, m.high].every(num) || m.high <= 0) return; circle = circleOf(m); view = host.at(); landed = performance.now() + 1800; shown = -1e9; });
  const sky = () => (hora && hora.at(host.now(), HERE) ? BODIES.map((_, n) => hora.body(n)) : null);
  host.action?.({ name: "over", words: "ดูว่าดาวดวงไหนอยู่ราศีไหนเหนือเชียงใหม่", about: "The planets above the horizon of Chiang Mai at the moment the map shows, each with its sign of the zodiac (Lahiri). Calculation only", inputs: {}, reads: true, async run() { hora ??= await bring(); const all = sky(); if (!all) return { known: false }; return { known: true, up: all.filter((b) => b.n && hora.up(b)).map((b) => ({ planet: b.name, sign: SIGNS[b.sign], degree: Math.floor(b.degree) })), rising: SIGNS[all[0].sign] }; } });
  host.step(() => {
    const yes = here(); bar.hidden = !yes; if (yes && landed) { if (performance.now() < landed) { ring?.show(false); return; } landed = 0; circle = circleOf(circle, camera.position.distanceTo(host.controls.target) / host.wide()); } if (ring) ring.show(yes && on); if (!yes || !on) return;   // the camera flies there first if (!hora) { if (!asking) { asking = true; bring().then((x) => { hora = x || null; }).catch(() => {}).finally(() => host.later(3000, () => { asking = false; })); } return; }
    if (performance.now() - shown < 1000) return; shown = performance.now(); ring ??= makeRing(host, 1, SIGNS, true); ring.place(circle); const all = sky(); if (all) ring.set(hora, all); ring.show(true);
  });
  host.draw(() => { if (ring && here() && on) ring.arrange(camera, stage.clientWidth, stage.clientHeight, [shapeOf(camera, circle, stage.clientWidth, stage.clientHeight), ...taken(stage)]); });
  return { get circle() { return circle; } };
}
