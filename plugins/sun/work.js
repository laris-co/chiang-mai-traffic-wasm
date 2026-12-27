// What runs beside the page, in a worker, so that the picture never waits: the map of heights, the shadows and the sums. A worker is made from the
// text of this one function (index.js), so it may use nothing from outside but what it is given: self, and open(bytes, cols, rows), the shade engine.
// It is asked with { id, what, ... } and answers with { id, ... }; in between it may say { id, done: 0 to 1 }.
export function work(self, open) {
  const RAD = Math.PI / 180; let e = null, cols = 0, rows = 0, cell = 1, X0 = 0, Z0 = 0, land = null, spots = null, seen = false;
  const say = (m, give) => self.postMessage(m, give || []), box = (x, z) => { const i = Math.floor((x - X0) / cell), j = Math.floor((z - Z0) / cell); return i < 0 || j < 0 || i >= cols || j >= rows ? -1 : j * cols + i; };
  let sheet = null;   // the outlines, kept for the means of the roofs
  // An outline: every cell whose middle lies in it stands as high as the house, unless something higher is there. With each() nothing is written: each(first
  // cell, last cell) of every row. Gives a place on the roof: the middle of its longest row, which lies in the house whatever its shape
  function fill(xz, from, to, h, each) {
    let long = -1, px = xz[from * 2], pz = xz[from * 2 + 1];
    let a = 1e9, b = -1e9; for (let k = from; k < to; k++) { const z = xz[k * 2 + 1]; if (z < a) a = z; if (z > b) b = z; }
    const v = Math.min(65535, Math.round(h * 10)), last = Math.min(rows - 1, Math.floor((b - Z0) / cell - 0.5));
    for (let j = Math.max(0, Math.ceil((a - Z0) / cell - 0.5)); j <= last; j++) {
      const z = Z0 + (j + 0.5) * cell, cut = []; for (let k = from, q = to - 1; k < to; q = k++) { const p = xz[k * 2 + 1], r = xz[q * 2 + 1]; if (p > z !== r > z) cut.push(xz[k * 2] + ((z - p) / (r - p)) * (xz[q * 2] - xz[k * 2])); } cut.sort((p, q) => p - q);
      for (let c = 0; c + 1 < cut.length; c += 2) {
        if (cut[c + 1] - cut[c] > long) { long = cut[c + 1] - cut[c]; px = (cut[c] + cut[c + 1]) / 2; pz = z; }
        const f = Math.max(0, Math.ceil((cut[c] - X0) / cell - 0.5)), m = Math.min(cols - 1, Math.floor((cut[c + 1] - X0) / cell - 0.5)); if (each) { if (m >= f) each(j * cols + f, j * cols + m, v); } else for (let i = f; i <= m; i++) if (e.H[j * cols + i] < v) e.H[j * cols + i] = v;
      }
    }
    return [px, pz];
  }
  function ground(x, z) {   // how high the land stands outside of the city, from a grid of a few hundred metres
    const a = (x - land.x0) / land.step, b = (z - land.z0) / land.step, i = Math.floor(a), j = Math.floor(b), n = land.n, h = land.h; if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) return -1e5;
    const p = a - i, q = b - j, k = j * n + i; return (h[k] * (1 - p) + h[k + 1] * p) * (1 - q) + (h[k + n] * (1 - p) + h[k + n + 1] * p) * q;
  }
  const over = (x, z, ux, uz, tan) => { let top = -1e8; for (let r = 150; r < 45000; r *= 1.06) { const v = ground(x + ux * r, z + uz * r) - r * tan; if (v > top) top = v; } return top; };   // how high the shadow of the mountains stands over a place
  function lines(ux, uz, tan) {   // LINE before a call of shade(): the shadow of the mountains where each line comes into the map. Every 16th line, the others in between
    e.LINE.fill(-1e9); if (!land || tan > 0.62) return;
    const tall = Math.abs(uz) >= Math.abs(ux), k = (tall ? ux : uz) / (tall ? Math.abs(uz) : Math.abs(ux)), N = tall ? rows : cols, W = tall ? cols : rows, base = k < 0 ? N : 0, back = (tall ? uz : ux) > 0;
    const at = (id) => {
      const w0 = id - base; let i = 0; if (w0 < 0) i = Math.floor((w0 + 0.5) / k) + 1; else if (w0 >= W) i = Math.ceil((w0 - W + 0.5) / k); if (!(i < N)) i = N - 1;
      const w = Math.max(0, Math.min(W - 1, w0 - Math.floor(k * i + 0.5))), p = back ? N - 1 - i : i; return over(X0 + ((tall ? w : p) + 0.5) * cell, Z0 + ((tall ? p : w) + 0.5) * cell, ux, uz, tan) * 10;
    };
    const all = cols + rows + 1; for (let a = 0, u = at(0); a < all; a += 16) { const b = Math.min(all, a + 16), v = at(b); for (let i = a; i <= b; i++) e.LINE[i] = u + ((v - u) * (i - a)) / (b - a); u = v; }
  }
  function light(az, alt, add, minutes) { const ux = Math.sin(az * RAD), uz = -Math.cos(az * RAD), tan = Math.tan(alt * RAD); lines(ux, uz, tan); e.shade(ux, uz, tan, cell, add, minutes); }
  const roofs = (list, make) => { const n = spots.length / 2; for (let i = 0; i < n; i++) { const c = box(spots[i * 2], spots[i * 2 + 1]); list[i] = c < 0 ? 0 : make(c); } return list; };

  const does = {
    async make(m) {
      ({ cols, rows, cell, X0, Z0, land } = m); e = await open(m.wasm, cols, rows); const { start, xz, height, trees } = m, n = height.length; spots = new Float32Array(n * 2); let area = 0; const wide = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        [spots[i * 2], spots[i * 2 + 1]] = fill(xz, start[i], start[i + 1], height[i]); let a = 0;
        for (let k = start[i], q = start[i + 1] - 1; k < start[i + 1]; q = k++) a += xz[q * 2] * xz[k * 2 + 1] - xz[k * 2] * xz[q * 2 + 1]; wide[i] = Math.abs(a) / 2; area += wide[i];
      }
      for (let i = 0; i + 3 < trees.length; i += 4) { const [x, z, r, h] = trees.subarray(i, i + 4), k = 8, ring = new Float32Array(k * 2); for (let q = 0; q < k; q++) { ring[q * 2] = x + r * Math.cos((q * 2 * Math.PI) / k); ring[q * 2 + 1] = z + r * Math.sin((q * 2 * Math.PI) / k); } fill(ring, 0, k, h); }
      sheet = { start, xz, height, wide }; return { area };
    },
    shadow({ az, alt, buffer }) {   // two bytes for each cell, both the same: one picture for the graphics card, whichever of them it reads
      const n = cols * rows, out = buffer ? new Uint8Array(buffer) : new Uint8Array(n * 2); light(az, alt, -1, 0); const o = e.OUT; for (let c = 0; c < n; c++) out[c * 2] = out[c * 2 + 1] = o[c];
      return { buffer: out.buffer, roofs: roofs(new Uint8Array(spots.length / 2), (c) => o[c]).buffer };
    },
    energy({ id, steps, sky, ramp }) {   // steps: [azimuth, height, watt hours for a square metre, minutes]. sky: the watt hours from the whole of the sky
      const n = cols * rows, all = steps.length + (seen ? 0 : 48); let done = 0;
      if (!seen) {   // how much of the sky each cell sees: twelve sides, four heights, each for its part of the light of an even sky
        const parts = [[5, 0, 10], [17, 10, 25], [34, 25, 45], [58, 45, 90]]; e.clear();
        for (const [alt, a, b] of parts) for (let s = 0; s < 12; s++) { light(s * 30 + 7, alt, (Math.sin(b * RAD) ** 2 - Math.sin(a * RAD) ** 2) / 12, 0); say({ id, done: ++done / all }); }
        e.keep(1); seen = true;
      }
      e.clear(); let open_ = sky; for (const [az, alt, wh, min] of steps) { light(az, alt, wh, min); open_ += wh; say({ id, done: ++done / all }); }
      const out = new Uint8Array(n * 4), S = e.SUM, K = e.SKY, total = (c) => S[c] + (K[c] / 255) * sky;
      for (let c = 0; c < n; c++) { const t = Math.max(0, Math.min(255, Math.round((total(c) / open_) * 255))) * 4, o = c * 4; out[o] = ramp[t]; out[o + 1] = ramp[t + 1]; out[o + 2] = ramp[t + 2]; out[o + 3] = 255; }
      const on = roofs(new Float32Array(spots.length / 2), total); let sum = 0, area = 0;   // the mean over the roof, where nothing higher covers it; a house smaller than a cell has the one place
      for (let i = 0; i < on.length; i++) { let s = 0, m = 0; fill(sheet.xz, sheet.start[i], sheet.start[i + 1], sheet.height[i], (f, t, v) => { for (let c = f; c <= t; c++) if (e.H[c] === v) { s += total(c); m++; } }); if (m) on[i] = s / m; sum += on[i] * sheet.wide[i]; area += sheet.wide[i]; }
      return { buffer: out.buffer, roofs: on.buffer, open: open_, roof: sum / area, area };
    },
    // One place: how high it stands, and for each list of steps how much light it gets and for how long. Looked up along every ray by itself
    spot({ x, z, ray, days }) {
      if (ray) {   // or what the pointer is on: along the line of sight, from the height of the highest house down to the first thing that is as high as the line
        let [px, py, pz, dx, dy, dz] = ray; const flat = Math.hypot(dx, dz) || 1e-6, step = Math.min((cell * 0.6) / flat, 4 / -dy); if (py > 160) { const k = (py - 160) / -dy; px += dx * k; py += dy * k; pz += dz * k; }
        for (;;) { const c = box(px, pz); if (py <= (c < 0 ? 0 : e.H[c] / 10)) break; px += dx * step; py += dy * step; pz += dz * step; } x = px; z = pz;
      }
      const c = box(x, z); if (c < 0) return { outside: true }; const h = e.H[c];
      const free = (az, alt) => { const ux = Math.sin(az * RAD), uz = -Math.cos(az * RAD), tan = Math.tan(alt * RAD); for (let r = cell; h / 10 + r * tan < 320; r += cell) { const o = box(x + ux * r, z + uz * r); if (o < 0) break; if (e.H[o] > h + r * tan * 10) return false; } return !land || over(x, z, ux, uz, tan) <= h / 10; };
      let sees = 0; for (const [alt, a, b] of [[5, 0, 10], [17, 10, 25], [34, 25, 45], [58, 45, 90]]) for (let s = 0; s < 12; s++) if (free(s * 30 + 7, alt)) sees += (Math.sin(b * RAD) ** 2 - Math.sin(a * RAD) ** 2) / 12;
      return { x, z, high: h / 10, sees, days: days.map(({ steps, sky }) => { let wh = sky * sees, min = 0; for (const [az, alt, w, m] of steps) if (free(az, alt)) { wh += w; min += m; } return { wh, min }; }) };
    },
  };
  self.onmessage = async ({ data }) => { try { const r = await does[data.what](data), give = [r.buffer, r.roofs].filter(Boolean); say({ id: data.id, ...r }, give); } catch (x) { say({ id: data.id, wrong: String((x && x.message) || x) }); } };
  return does;   // for the tests, which have no worker
}
