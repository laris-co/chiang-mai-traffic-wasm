// The small instruments of the cockpit. In cockpit.glb they are one picture ("legends", 1024 x 1024) with numbers painted on it. Here
// that picture is drawn again once a second with what is true now: the clock, speed, heading, height, the way to the destination, the
// air pressure. What no aircraft sends (engines, fuel, cabin, radio) shows dashes instead of a number that would be made up.
import { CanvasTexture, SRGBColorSpace } from "three";
import { course } from "./way.js";

const FACE = "#07131a", PLATE = "#28313b", GREEN = "#7ce8c4", CREAM = "#f5dcae", GREY = "#b8c4cc", ORANGE = "#e8965a", has = (v) => typeof v === "number" && Number.isFinite(v), two = (n) => String(n).padStart(2, "0");
const BOX = { spd: [86, 82], hdg: [254, 82], alt: [422, 82], crs: [598, 82], range: [766, 82], baro: [934, 82], n1: [86, 294], egt: [254, 294], fuel: [422, 294], temp: [766, 294], press: [934, 294] };   // the middle of each window
const TIME = { x: 128.5, y: 829, r: 88 };

export function makePanel(model) {   // model: the cockpit as loaded. Gives show(numbers), or null when it has no such picture
  let material = null; model.traverse((o) => { for (const m of [o.material].flat()) if (m?.map && m.name === "Backlit legends") material = m; });
  if (!material) return null;
  const image = material.map.image, c = document.createElement("canvas"); c.width = image.width; c.height = image.height;
  const x = c.getContext("2d"), t = new CanvasTexture(c); t.flipY = false; t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  const text = (s, px, py, size, colour, weight = 400) => { x.font = `${weight} ${size}px "IBM Plex Sans Thai", sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = colour; x.fillText(s, px, py); };
  const field = (at, w, h, s, size = 29, colour = GREEN) => { x.fillStyle = FACE; x.fillRect(at[0] - w / 2, at[1] - h / 2, w, h); text(s, at[0], at[1] + 2, size, colour); };
  const hand = (angle, long, back, width, colour) => { const s = Math.sin(angle), k = -Math.cos(angle); x.beginPath(); x.moveTo(TIME.x - s * back, TIME.y - k * back); x.lineTo(TIME.x + s * long, TIME.y + k * long); x.lineWidth = width; x.lineCap = "round"; x.strokeStyle = colour; x.stroke(); };
  x.drawImage(image, 0, 0);
  for (const px of [69, 237, 405, 581, 749, 917]) for (const py of [192, 404]) { x.fillStyle = PLATE; x.fillRect(px - 8, py - 9, 16, 18); text("−", px, py, 17, GREY); }   // the picture has an empty box where the minus sign was meant
  for (const k of ["n1", "egt", "fuel", "temp", "press"]) field(BOX[k], 108, 32, "– – –");
  field([649, 761], 190, 46, "– – –", 34, ORANGE);
  const old = [...new Set([material.map, material.emissiveMap])]; material.map = t; if (material.emissiveMap) material.emissiveMap = t; material.needsUpdate = true; for (const o of old) o?.dispose();

  function clock(now) {   // the hands: Chiang Mai time. Below in figures: there, and UTC, which pilots everywhere use
    const at = (zone) => Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(now).map((p) => [p.type, +p.value])), here = at("Asia/Bangkok"), utc = at("UTC");
    x.beginPath(); x.arc(TIME.x, TIME.y, TIME.r, 0, 7); x.fillStyle = FACE; x.fill();
    for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30, big = i % 5 === 0, s = Math.sin(a), k = -Math.cos(a), r = TIME.r - (big ? 11 : 6); x.beginPath(); x.moveTo(TIME.x + s * r, TIME.y + k * r); x.lineTo(TIME.x + s * (TIME.r - 1), TIME.y + k * (TIME.r - 1)); x.lineWidth = big ? 3.4 : 1.3; x.lineCap = "butt"; x.strokeStyle = CREAM; x.stroke(); }
    for (let i = 1; i <= 12; i++) { const a = (i * Math.PI) / 6; text(String(i), TIME.x + Math.sin(a) * 64, TIME.y - Math.cos(a) * 64 + 1, 18, GREY); }
    const m = here.minute + here.second / 60; hand(((here.hour % 12) + m / 60) * (Math.PI / 6), 44, 0, 5, CREAM); hand((m * Math.PI) / 30, 70, 0, 3.6, CREAM); hand((here.second * Math.PI) / 30, 76, 14, 1.8, ORANGE);
    x.beginPath(); x.arc(TIME.x, TIME.y, 5.5, 0, 7); x.fillStyle = CREAM; x.fill();
    x.fillStyle = PLATE; x.fillRect(24, 932, 208, 60); text(`CNX  ${two(here.hour)}:${two(here.minute)}:${two(here.second)}`, TIME.x, 947, 25, GREEN, 600); text(`UTC  ${two(utc.hour)}:${two(utc.minute)}`, TIME.x, 977, 21, GREY);
  }
  return {
    texture: t,
    show(a, head, now = new Date()) {   // a: the aircraft; head: where its nose points, degrees
      clock(now);
      field(BOX.spd, 108, 32, has(a.ias) ? String(Math.round(a.ias)) : has(a.kt) ? String(Math.round(a.kt)) : "– – –"); field(BOX.hdg, 108, 32, String(Math.round(head + 360) % 360 || 360).padStart(3, "0")); field(BOX.alt, 108, 32, a.ground ? "GND" : has(a.ft) ? String(Math.round(a.ft)) : "– – –");
      field(BOX.crs, 108, 32, a.way ? String(Math.round(course(a.lat, a.lon, a.way.to.lat, a.way.to.lon)) || 360).padStart(3, "0") : "– – –"); field(BOX.range, 108, 32, "80"); field(BOX.baro, 108, 32, has(a.qnh) ? a.qnh.toFixed(0) : "– – –");   // CRS: the way to the destination; RANGE: km, as on the screen above it
      t.needsUpdate = true;
    },
  };
}
