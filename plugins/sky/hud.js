// The head-up display of the pilot's view: drawn anew in every frame over the picture. The ladder and the horizon lie on the
// world outside, whichever way the head turns. Every number comes from the aircraft's own ADS-B messages; what it did not
// send is left out, never made up. Between two reports height and place are the engine's.
import { Vector3 } from "three";
import { away, code, course } from "./way.js";

const RAD = 180 / Math.PI, GREEN = "#7dffb0", HALO = "rgba(0,28,16,.72)", has = (v) => typeof v === "number" && Number.isFinite(v), pad = (n) => String(((Math.round(n) % 360) + 360) % 360 || 360).padStart(3, "0");

export function makeHud(canvas, engine) {
  const x = canvas.getContext("2d"), V = new Vector3(); let w = 0, h = 0;
  const text = (s, px, py, size = 14, align = "left") => { x.font = `600 ${size}px ui-monospace, Menlo, Consolas, monospace`; x.textAlign = align; x.lineWidth = 4; x.strokeStyle = HALO; x.strokeText(s, px, py); x.fillStyle = GREEN; x.fillText(s, px, py); };
  const line = (...p) => { x.beginPath(); for (let i = 0; i < p.length; i += 4) { x.moveTo(p[i], p[i + 1]); x.lineTo(p[i + 2], p[i + 3]); } x.lineWidth = 4; x.strokeStyle = HALO; x.stroke(); x.lineWidth = 1.8; x.strokeStyle = GREEN; x.stroke(); };
  // where the direction (compass angle, angle over the horizon; radians) is on the screen, or null when it is behind
  const at = (camera, head, up) => { V.set(Math.sin(head) * Math.cos(up), Math.sin(up), -Math.cos(head) * Math.cos(up)).multiplyScalar(1000).add(camera.position).project(camera); return V.z > 1 ? null : [((V.x + 1) * w) / 2, ((1 - V.y) * h) / 2]; };
  function tape(px, cy, value, step, gap, tall, side, now, small) {   // a scale that runs past a pointer; side: -1 the numbers to the left of the line, 1 to the right
    x.save(); x.beginPath(); x.rect(px - 80, cy - tall, 160, tall * 2); x.clip(); line(px, cy - tall, px, cy + tall);
    for (let v = Math.ceil((value - (tall / gap) * step) / step) * step; v <= value + (tall / gap) * step; v += step) { const y = cy - ((v - value) / step) * gap; if (v < 0) continue; line(px, y, px + side * 8, y); if (Math.abs(y - cy) > 20) text(String(v), px + side * 13, y + 4, 12, side < 0 ? "right" : "left"); }
    x.restore();
    const W = small ? 52 : 66; x.fillStyle = "rgba(0,28,16,.8)"; x.strokeStyle = GREEN; x.lineWidth = 1.8; x.beginPath(); x.rect(side < 0 ? px - W - 6 : px + 6, cy - 14, W, 28); x.fill(); x.stroke(); text(now, side < 0 ? px - 12 : px + W, cy + 6, small ? 14 : 17, "right");
  }
  function draw(camera, flight, head, climb, lean) {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(r.width * d) || canvas.height !== Math.round(r.height * d)) { canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); }
    w = r.width; h = r.height; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.lineJoin = "round";
    const { a } = flight, small = w < 620, f = at(camera, head, climb); if (!f) return;   // f: straight ahead. The display is on the glass there: who looks down or to the side looks away from it
    const cx = f[0], cy = f[1] + h * (small ? 0.073 : -0.017), side = Math.min(330, w * (small ? 0.3 : 0.36)), tall = Math.min(110, h * 0.17);
    // on the world: the horizon, a ladder every 5 degrees, the point the aircraft flies to
    for (const p of [-15, -10, -5, 0, 5, 10, 15]) {
      const half = (p ? 4 : 14) / RAD, gap = 1.6 / RAD, q = [-half, -gap, gap, half].map((o) => at(camera, head + o, p / RAD)); if (q.some((k) => !k)) continue;
      if (Math.abs(q[1][0] - cx) > side || Math.abs(q[1][1] - cy) > tall * 1.5) continue;
      line(...q[0], ...q[1], ...q[2], ...q[3]); if (p) text(String(Math.abs(p)), q[3][0] + 6, q[3][1] + 4, 12);
    }
    { x.beginPath(); x.arc(f[0], f[1], 7, 0, 7); x.lineWidth = 4; x.strokeStyle = HALO; x.stroke(); x.lineWidth = 1.8; x.strokeStyle = GREEN; x.stroke(); line(f[0] - 22, f[1], f[0] - 7, f[1], f[0] + 7, f[1], f[0] + 22, f[1], f[0], f[1] - 16, f[0], f[1] - 7); }
    // on the glass
    const since = flight.old / 60, ft = a.ground ? 0 : Math.max(0, a.ft + (a.fpm ?? 0) * Math.min(since, 1)), speed = has(a.ias) ? a.ias : a.kt ?? 0;
    tape(cx - side, cy, speed, 10, 22, tall, -1, has(a.ias) || has(a.kt) ? String(Math.round(speed)) : "---", small); tape(cx + side, cy, ft, 100, 22, tall, 1, a.ground ? "GND" : String(Math.round(ft / 10) * 10), small);
    text(has(a.ias) ? "IAS" : "GS", cx - side - 8, cy - tall - 8, 12, "right"); text("ALT ft", cx + side + 8, cy - tall - 8, 12);
    const hy = cy - tall - (small ? 24 : 30), deg = head * RAD, half = small ? 70 : 130, per = 6;   // the compass
    if (!small) { x.save(); x.beginPath(); x.rect(cx - half, hy - 26, half * 2, 34); x.clip(); for (let k = Math.ceil((deg - half / per) / 5) * 5; k <= deg + half / per; k += 5) { const px = cx + (k - deg) * per; line(px, hy, px, hy - (k % 10 ? 5 : 9)); if (k % 10 === 0) text(pad(k), px, hy - 13, 11, "center"); } x.restore(); line(cx - 6, hy + 7, cx, hy + 1, cx, hy + 1, cx + 6, hy + 7); }
    if (!small) text(pad(deg) + "°", cx, hy + 22, 16, "center");
    if (small) return text(`HDG ${pad(deg)}°  ${a.ground ? "ON GROUND" : has(a.fpm) ? `VS ${a.fpm > 0 ? "+" : ""}${Math.round(a.fpm)}` : ""}`, cx, cy + tall + 18, 13, "center");   // on a phone the rest stands on the screens below: here it would only cover them
    const rows = (list, px, align, y) => list.filter((t) => t).forEach((t, i) => text(t, px, y + i * 17, small ? 11 : 13, align));
    rows([has(a.mach) && "M " + a.mach.toFixed(3).replace(/^0/, ""), has(a.kt) && `GS ${Math.round(a.kt)} kt`, has(a.tas) && `TAS ${Math.round(a.tas)} kt`, `BANK ${Math.abs(Math.atan(lean) * RAD).toFixed(0)}°${lean > 0.02 ? " R" : lean < -0.02 ? " L" : ""}`], cx - side + (small ? -44 : 0), small ? "left" : "right", cy + tall + 20);
    rows([a.ground ? "ON GROUND" : has(a.fpm) && `VS ${a.fpm > 0 ? "+" : ""}${Math.round(a.fpm)}`, !a.ground && has(flight.over) && flight.over < 2300 && `RA ${Math.round(Math.max(0, flight.over) / 0.3048 / 10) * 10}`, has(a.sel) && `SEL ${Math.round(a.sel)}`, has(a.qnh) && `QNH ${a.qnh.toFixed(0)}`], cx + side + (small ? 44 : 0), small ? "right" : "left", cy + tall + 20);
    const P = engine.POS, i = a.slot * 3, ex = -2427 - P[i], nz = 3902 - P[i + 2], home = (Math.atan2(ex, -nz) * RAD + 360) % 360, nm = Math.hypot(ex, nz) / 1852;
    rows([[a.call, a.reg, a.type].filter(Boolean).join("  "), a.way ? `${code(a.way.from)}-${code(a.way.to)}  DEST ${pad(course(a.lat, a.lon, a.way.to.lat, a.way.to.lon))}° ${Math.round(away(a.lat, a.lon, a.way.to.lat, a.way.to.lon) / 1.852)} NM` : `CNX ${pad(home)}° ${nm.toFixed(1)} NM`, has(a.wd) && has(a.ws) && `WIND ${pad(a.wd)}°/${Math.round(a.ws)} kt${has(a.oat) ? `  OAT ${Math.round(a.oat)}°C` : ""}`, `${a.squawk ? "SQK " + a.squawk + "  " : ""}DATA ${flight.old.toFixed(1)} s`], cx, "center", cy + tall + 20);
  }
  return { draw, clear() { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, canvas.width, canvas.height); } };
}
