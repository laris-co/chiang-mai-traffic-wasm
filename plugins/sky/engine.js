// The aircraft part of the engine in plain JavaScript: where every aircraft is between two reports, and how it is turned.
// engine.ts is the same program for engine.wasm; tests/sky.mjs proves that both give the same numbers bit for bit. There
// are only + - * / sqrt and comparisons, in the order written here.
//
// A report (position, speed, direction) comes every few seconds. In between an aircraft flies on as it was last seen. When the
// next report says it is somewhere else, the difference melts away in a few seconds, so that it never jumps.
// Metres, seconds; x east, y up, z south. A direction is a unit vector (hx, hz); turn is in radians a second, clockwise > 0.
export const MOST = 256;
export const IN_SIZE = 9;    // what the page writes for one aircraft: x, y, z, hx, hz, speed, climb, turn, age of the report
export const ST_SIZE = 14;   // the engine's own: x, y, z, hx, hz, speed, climb, turn, the melting difference (3), lean, shown direction (2)
export const JUMP = 3000, MELT = 3, LEAN = 0.7, PITCH = 0.25;

export function jsSky() {
  const IN = new Float64Array(MOST * IN_SIZE), ST = new Float64Array(MOST * ST_SIZE), POS = new Float64Array(MOST * 3), MAT = new Float32Array(MOST * 16), ON = new Uint8Array(MOST);
  function put(i, fresh) {   // take the report in IN; fresh: this aircraft was not there before
    if (i < 0 || i >= MOST) return;
    const a = i * IN_SIZE, s = i * ST_SIZE, p = i * 3;
    const hx = IN[a + 3], hz = IN[a + 4], v = IN[a + 5], up = IN[a + 6], age = IN[a + 8];
    const x = IN[a] + hx * v * age, z = IN[a + 2] + hz * v * age;   // it has flown on since the report was made
    let y = IN[a + 1] + up * age; if (y < 0) y = 0;
    let ex = 0, ey = 0, ez = 0;
    if (fresh) { ST[s + 11] = 0; ST[s + 12] = hx; ST[s + 13] = hz; }
    else {
      ex = POS[p] - x; ey = POS[p + 1] - y; ez = POS[p + 2] - z;
      if (ex * ex + ey * ey + ez * ez > JUMP * JUMP) { ex = 0; ey = 0; ez = 0; }
    }
    ST[s] = x; ST[s + 1] = y; ST[s + 2] = z; ST[s + 3] = hx; ST[s + 4] = hz; ST[s + 5] = v; ST[s + 6] = up; ST[s + 7] = IN[a + 7];
    ST[s + 8] = ex; ST[s + 9] = ey; ST[s + 10] = ez;
    POS[p] = x + ex; POS[p + 1] = y + ey; POS[p + 2] = z + ez;
    ON[i] = 1;
  }
  function drop(i) { if (i >= 0 && i < MOST) ON[i] = 0; }
  // Move the first n aircraft by dt seconds and write their matrices. (cx, cy, cz) is the camera: an aircraft is drawn `least`
  // times its size, and bigger when it is far, `per` for every metre, or it would be less than a point. Gives how many there are.
  function step(n, dt, cx, cy, cz, least, per) {
    if (n > MOST) n = MOST;
    let on = 0;
    const melt = 1 / (1 + dt / MELT), ease = dt * 0.8 < 1 ? dt * 0.8 : 1;
    for (let i = 0; i < n; i++) {
      const m = i * 16, s = i * ST_SIZE, p = i * 3;
      if (!ON[i]) { for (let k = 0; k < 16; k++) MAT[m + k] = 0; continue; }
      on++;
      const v = ST[s + 5], up = ST[s + 6], turn = ST[s + 7], a = turn * dt;
      let hx = ST[s + 3], hz = ST[s + 4];
      const nx = hx - hz * a, nz = hz + hx * a, r = Math.sqrt(nx * nx + nz * nz);
      hx = nx / r; hz = nz / r; ST[s + 3] = hx; ST[s + 4] = hz;
      const x = ST[s] + hx * v * dt, z = ST[s + 2] + hz * v * dt;
      let y = ST[s + 1] + up * dt; if (y < 0) y = 0;
      ST[s] = x; ST[s + 1] = y; ST[s + 2] = z;
      const ex = ST[s + 8] * melt, ey = ST[s + 9] * melt, ez = ST[s + 10] * melt;
      ST[s + 8] = ex; ST[s + 9] = ey; ST[s + 10] = ez;
      const X = x + ex, Y = y + ey, Z = z + ez;
      POS[p] = X; POS[p + 1] = Y; POS[p + 2] = Z;
      // the direction it is drawn in follows the reported one a little late
      let gx = ST[s + 12], gz = ST[s + 13], tx = hx, tz = hz;
      if (gx * hx + gz * hz < -0.95) { tx = -gz; tz = gx; }
      gx += (tx - gx) * ease; gz += (tz - gz) * ease;
      const q = Math.sqrt(gx * gx + gz * gz); gx /= q; gz /= q;
      ST[s + 12] = gx; ST[s + 13] = gz;
      // it leans into a turn as far as that turn needs at that speed, and points up or down as it climbs
      let want = (v * turn) / 9.81; if (want > LEAN) want = LEAN; if (want < -LEAN) want = -LEAN;
      const lean = ST[s + 11] + (want - ST[s + 11]) * ease; ST[s + 11] = lean;
      let c = up / (v > 40 ? v : 40); if (c > PITCH) c = PITCH; if (c < -PITCH) c = -PITCH;
      const dx = cx - X, dy = cy - Y, dz = cz - Z, far = Math.sqrt(dx * dx + dy * dy + dz * dz) * per, k = far > least ? far : least;
      const w = Math.sqrt(1 + c * c), fx = gx / w, fy = c / w, fz = gz / w;                    // forward
      const ux = -fy * gx, uy = fz * gz + fx * gx, uz = -fy * gz;                              // up = forward x left, left = (gz, 0, -gx)
      const b = Math.sqrt(1 + lean * lean);
      MAT[m] = (k * (gz + ux * lean)) / b; MAT[m + 1] = (k * (uy * lean)) / b; MAT[m + 2] = (k * (uz * lean - gx)) / b; MAT[m + 3] = 0;
      MAT[m + 4] = (k * (ux - gz * lean)) / b; MAT[m + 5] = (k * uy) / b; MAT[m + 6] = (k * (uz + gx * lean)) / b; MAT[m + 7] = 0;
      MAT[m + 8] = k * fx; MAT[m + 9] = k * fy; MAT[m + 10] = k * fz; MAT[m + 11] = 0;
      MAT[m + 12] = X; MAT[m + 13] = Y; MAT[m + 14] = Z; MAT[m + 15] = 1;
    }
    return on;
  }
  return { kind: "js", IN, ST, POS, MAT, ON, put, drop, step };
}

// The same face for engine.wasm. Its memory is fixed, so the arrays look into it for good
export async function wasmSky(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {}), x = instance.exports, b = x.memory.buffer;
  return { kind: "wasm", IN: new Float64Array(b, x.sky_ptr(0), MOST * IN_SIZE), ST: new Float64Array(b, x.sky_ptr(1), MOST * ST_SIZE), POS: new Float64Array(b, x.sky_ptr(2), MOST * 3), MAT: new Float32Array(b, x.sky_ptr(3), MOST * 16), ON: new Uint8Array(b, x.sky_ptr(4), MOST), put: x.sky_put, drop: x.sky_drop, step: x.sky_step };
}
