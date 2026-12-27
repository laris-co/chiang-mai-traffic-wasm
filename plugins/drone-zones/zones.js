// Zones, and what they mean for one place. Without a browser: tests/zones.mjs. A zone: { id, name, kind, effect: "forbid" | "permit" | "info",
// circle: [lat, lon, metres] or points: [[lat, lon], …], floor, top (metres over the ground; top null: without end), why, guess }
export const LIMIT = 90;   // metres over the ground without a permit: CAAT leaflet of 2019, looked up 24 December 2026
export const OWN = [{ id: "cnx-9km", name: "รอบสนามบิน 9 กม.", kind: "restricted", effect: "permit", circle: [18.76704, 98.96287, 9000], points: null, floor: 0, top: null, why: "ในระยะ 9 กม. จากสนามบินต้องได้รับอนุญาตก่อน", guess: false }];
export function inside(z, x, z_, xz) {
  if (z.circle) { const [a, b] = xz(z.circle[0], z.circle[1]); return Math.hypot(x - a, z_ - b) <= z.circle[2]; }
  let yes = false; const l = z.points.map((p) => xz(...p)); for (let i = 0, k = l.length - 1; i < l.length; k = i++) if (l[i][1] > z_ !== l[k][1] > z_ && x < ((l[k][0] - l[i][0]) * (z_ - l[i][1])) / (l[k][1] - l[i][1]) + l[i][0]) yes = !yes; return yes;
}
export function verdict(all, x, z, xz) { const here = all.filter((q) => inside(q, x, z, xz)), no = here.filter((q) => q.effect === "forbid"), ask = here.filter((q) => q.effect === "permit"); return { word: no.length ? "ห้ามบิน" : ask.length ? "ต้องขออนุญาตก่อน" : "ไม่อยู่ในเขตที่แสดง", kind: no.length ? "no" : ask.length ? "ask" : "free", here }; }
