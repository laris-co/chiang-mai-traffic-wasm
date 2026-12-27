// The aircraft part of the engine in plain JavaScript: where every aircraft is between two reports, and how it is turned.
// engine.ts is the same program for engine.wasm; tests/sky.mjs proves that both give the same numbers bit for bit. There are
// only + - * / sqrt and comparisons, in the order written here: a sine differs in its last digit from one library to the next.
//
// A report (position, speed, direction) comes every few seconds. In between an aircraft flies on as it was last seen: its speed
// goes on changing as it did, a turn goes on, both less and less. When the next report says it is somewhere else, the difference
// melts away in a few seconds, without a jump in its place or in its speed.
// On the ground a guess is soon wrong: it brakes, it turns off, it waits. So a slow aircraft on the ground is shown a little
// late: it rolls to the place of the last report and gets there when the next one is due. It stays on the taxiway and does not
// have to come back. When no report comes it brakes and stands.
// Metres, seconds; x east, y up, z south. A direction is a unit vector (hx, hz); turn is in radians a second, clockwise > 0.
export const MOST = 256;
// What the page writes for one aircraft:
//    0 x, 1 y, 2 z  the reported place; y: how high its wheels are over the ground
//    3 hx, 4 hz     the way it flies; on the ground the way its nose points
//    5 speed        on the ground less than 0 when it is pushed back, tail first
//    6 climb        7 turn        8 age: seconds since the place was measured
//    9 push         how fast the speed changes, from the last two reports
//   10 wait         seconds until the next report is due
//   11 ground       1: it is on the ground
//   12 size         how many times as long as the shape the real aircraft is
//   13 foot         how far under the shape's origin the wheels end, in the shape's own metres
export const IN_SIZE = 14;
export const ST_SIZE = 14;   // the engine's own: x, y, z, hx, hz, speed, climb, turn, the melting difference (3), lean, shown direction (2)
export const GO_SIZE = 12;   // and how it gets from report to report: the difference's own speed (3), seconds it takes to melt, seconds since the report, when it brakes, push, nose up or down, when the push begins, the speed it is drawn with (3)
export const JUMP = 3000, HOP = 600, MELT = 5, LEAN = 0.7, PITCH = 0.25;
export const HARD = 3, FADE = 10, ROLL = 60, SHAKE = 0.005;   // the most push; seconds in which push and turn go down to a third; a turn slower than SHAKE is mostly noise
export const BRAKE = 2, TAXI = 7, SLOW = 20, FAST = 35, CREEP = 0.5;   // on the ground: braking when nothing is heard; push does not brake it below TAXI; shown late below SLOW, as it is now over FAST; the fastest it may be put back

export function jsSky() {
  const IN = new Float64Array(MOST * IN_SIZE), ST = new Float64Array(MOST * ST_SIZE), GO = new Float64Array(MOST * GO_SIZE), POS = new Float64Array(MOST * 3), MAT = new Float32Array(MOST * 16), ON = new Uint8Array(MOST);
  function fly(i, dt) {   // the reported motion goes on for dt seconds
    const a = i * IN_SIZE, s = i * ST_SIZE, g = i * GO_SIZE, was = ST[s + 5], push = GO[g + 6], w = ST[s + 7] * dt;
    let v = was;
    if (IN[a + 11] > 0) {
      if (GO[g + 4] > GO[g + 5]) { if (was > 0) { v = was - BRAKE * dt; if (v < 0) v = 0; } else { v = was + BRAKE * dt; if (v > 0) v = 0; } }
      else if (was > TAXI && GO[g + 4] >= GO[g + 8]) { v = was + push * dt; if (v < TAXI) v = TAXI; }
    } else if (ST[s + 1] <= 0 && IN[a + 1] > 0) { v = was - BRAKE * dt; if (v < 0) v = 0; }   // it has come down to the ground: it has landed
    else { v = was + push * dt; if (v < 0) v = 0; GO[g + 6] = push / (1 + dt / FADE); }
    ST[s + 5] = v; ST[s + 7] = ST[s + 7] / (1 + dt / ROLL);
    let hx = ST[s + 3], hz = ST[s + 4];
    const nx = hx - hz * w, nz = hz + hx * w, r = Math.sqrt(nx * nx + nz * nz), d = ((was + v) / 2) * dt;
    hx = nx / r; hz = nz / r; ST[s + 3] = hx; ST[s + 4] = hz;
    ST[s] = ST[s] + hx * d; ST[s + 2] = ST[s + 2] + hz * d;
    const y = ST[s + 1] + ST[s + 6] * dt; ST[s + 1] = y < 0 ? 0 : y;
  }
  function put(i, fresh) {   // take the report in IN; fresh: this aircraft was not there before
    if (i < 0 || i >= MOST) return;
    const a = i * IN_SIZE, s = i * ST_SIZE, g = i * GO_SIZE, p = i * 3, ground = IN[a + 11] > 0;
    const x = IN[a], z = IN[a + 2], hx = IN[a + 3], hz = IN[a + 4], v = IN[a + 5], up = IN[a + 6], turn = IN[a + 7], ox = POS[p], oy = POS[p + 1], oz = POS[p + 2];
    let age = IN[a + 8], push = IN[a + 9], wait = IN[a + 10], ux = GO[g + 9], uz = GO[g + 11];   // u: the speed it is drawn with now
    if (!(age > 0)) age = 0; if (age > 100) age = 100;
    if (push > HARD) push = HARD; if (push < -HARD) push = -HARD;
    if (!(wait > 1)) wait = 1; if (wait > 16) wait = 16;
    let melt = MELT, lead = age;   // lead: the motion starts so many seconds after the report
    if (ground) {
      const back = v < 0, w = back ? -v : v;
      let now = (w - SLOW) / (FAST - SLOW); if (now < 0) now = 0; if (now > 1) now = 1;   // 1: shown where it is now; 0: late, where it was reported
      melt = wait;
      if (fresh) lead = 0;
      else {
        const dx = ox - x, dz = oz - z, u = Math.sqrt(ux * ux + uz * uz), far = Math.sqrt(dx * dx + dz * dz) / (w + 8);
        if (far > melt) melt = far;                                                             // a long way is not made in a moment
        const ahead = back ? -(dx * hx + dz * hz) : dx * hx + dz * hz, slow = u / 3;            // it is drawn so far beyond the reported place
        if (w > slow + 1 && ahead - w * age > melt * (w - slow)) melt = (ahead - w * age) / (w - slow);   // the real one must catch up first: that takes longer
        if (melt > 30) melt = 30;
        const need = ahead + (w > u ? w : u) * (melt / 3), can = w * (age + melt);              // it must come so far in that time, or it would have to roll back
        if (need > can * now) now = need < can ? need / can : 1;
        lead = age * now - melt * (1 - now);
      }
    }
    ST[s] = x; ST[s + 1] = IN[a + 1]; ST[s + 2] = z; ST[s + 3] = hx; ST[s + 4] = hz; ST[s + 5] = v; ST[s + 6] = up; ST[s + 7] = turn * ((turn * turn) / (turn * turn + SHAKE * SHAKE));
    if (ground && fresh && age > wait) ST[s + 5] = 0;   // an old report: nobody knows where it has gone
    GO[g + 3] = melt; GO[g + 4] = 0; GO[g + 5] = melt > wait ? melt : wait; GO[g + 6] = push; GO[g + 8] = lead < 0 ? -lead : 0;
    if (lead < 0) { ST[s] = x + hx * v * lead; ST[s + 2] = z + hz * v * lead; }
    for (let t = lead; t > 0; t -= 0.5) fly(i, t < 0.5 ? t : 0.5);   // it has flown on since the report was made
    let ex = 0, ey = 0, ez = 0, dx = 0, dy = 0, dz = 0;
    if (fresh) { ST[s + 11] = 0; ST[s + 12] = hx; ST[s + 13] = hz; GO[g + 7] = 0; }
    else {
      ex = ox - ST[s]; ey = oy - ST[s + 1]; ez = oz - ST[s + 2];
      const far = ground ? HOP : JUMP, w = ST[s + 5];
      if (ex * ex + ey * ey + ez * ez > far * far) { ex = 0; ey = 0; ez = 0; }
      else {
        if (ground) {   // no faster at the start than what brings it to the place without going too far
          const qx = ST[s + 3] * w * melt - ex, qz = ST[s + 4] * w * melt - ez, most = (3 * Math.sqrt(qx * qx + qz * qz)) / melt, u = Math.sqrt(ux * ux + uz * uz);
          if (u > most) { ux = (ux * most) / u; uz = (uz * most) / u; }
        }
        dx = ux - ST[s + 3] * w; dy = GO[g + 10] - (ST[s + 1] > 0 ? up : 0); dz = uz - ST[s + 4] * w;
      }
    }
    ST[s + 8] = ex; ST[s + 9] = ey; ST[s + 10] = ez; GO[g] = dx; GO[g + 1] = dy; GO[g + 2] = dz;
    GO[g + 9] = ST[s + 3] * ST[s + 5] + dx; GO[g + 10] = (ST[s + 1] > 0 ? up : 0) + dy; GO[g + 11] = ST[s + 4] * ST[s + 5] + dz;
    POS[p] = ST[s] + ex; POS[p + 1] = ST[s + 1] + ey; POS[p + 2] = ST[s + 2] + ez;
    ON[i] = 1;
  }
  function drop(i) { if (i >= 0 && i < MOST) ON[i] = 0; }
  // Move the first n aircraft by dt seconds and write their matrices. (cx, cy, cz) is the camera. An aircraft is drawn `least`
  // times its real size (1: as big as it is), and when it is far at least `per` times the
  // shape's own size for every metre, the same for all: or it would be less than a point, and a 747 twice the sign an A320 is.
  // Whatever its size, it stands on its wheels: they are in the reported place, the shape's origin over them. Gives how many there are.
  function step(n, dt, cx, cy, cz, least, per) {
    if (n > MOST) n = MOST;
    let on = 0;
    const soft = dt * 0.8 < 1 ? dt * 0.8 : 1;
    for (let i = 0; i < n; i++) {
      const m = i * 16, a = i * IN_SIZE, s = i * ST_SIZE, g = i * GO_SIZE, p = i * 3;
      if (!ON[i]) { for (let k = 0; k < 16; k++) MAT[m + k] = 0; continue; }
      on++;
      const ground = IN[a + 11] > 0, t = GO[g + 4] + dt, T = GO[g + 3]; GO[g + 4] = t;
      fly(i, dt);
      const hx = ST[s + 3], hz = ST[s + 4], v = ST[s + 5], air = !ground && ST[s + 1] > 0;
      // the direction it is drawn in follows the reported one a little late; on the ground it gets there together with the place
      let ease = soft; if (ground) ease = t < T ? dt / (T - t + dt) : 1;
      let gx = ST[s + 12], gz = ST[s + 13], tx = hx, tz = hz;
      if (gx * hx + gz * hz < -0.95) { tx = -gz; tz = gx; }
      gx += (tx - gx) * ease; gz += (tz - gz) * ease;
      const q = Math.sqrt(gx * gx + gz * gz); gx /= q; gz /= q;
      ST[s + 12] = gx; ST[s + 13] = gz;
      let X = ST[s], Y = ST[s + 1], Z = ST[s + 2];
      if (t < T) { const u = t / T, e = 1 - u * u * (3 - 2 * u), d = t * (1 - u) * (1 - u); X += ST[s + 8] * e + GO[g] * d; Y += ST[s + 9] * e + GO[g + 1] * d; Z += ST[s + 10] * e + GO[g + 2] * d; if (Y < 0) Y = 0; }
      if (ground && v >= 0) {   // nobody rolls backwards on his own wheels: it waits, or creeps to its place
        const b = (X - POS[p]) * gx + (Z - POS[p + 2]) * gz + CREEP * dt;
        if (b < 0) { X -= gx * b; Z -= gz * b; }
      }
      if (dt > 0) { GO[g + 9] = (X - POS[p]) / dt; GO[g + 10] = (Y - POS[p + 1]) / dt; GO[g + 11] = (Z - POS[p + 2]) / dt; }
      POS[p] = X; POS[p + 1] = Y; POS[p + 2] = Z;
      // in the air it leans into a turn as far as that turn needs at that speed, and points up or down as it climbs
      let want = air ? (v * ST[s + 7]) / 9.81 : 0; if (want > LEAN) want = LEAN; if (want < -LEAN) want = -LEAN;
      const lean = ST[s + 11] + (want - ST[s + 11]) * soft; ST[s + 11] = lean;
      let nose = air ? ST[s + 6] / (v > 40 ? v : 40) : 0; if (nose > PITCH) nose = PITCH; if (nose < -PITCH) nose = -PITCH;
      const c = GO[g + 7] + (nose - GO[g + 7]) * soft; GO[g + 7] = c;
      const dx = cx - X, dy = cy - Y, dz = cz - Z, far = Math.sqrt(dx * dx + dy * dy + dz * dz) * per, real = IN[a + 12] * least, k = far > real ? far : real;
      const w = Math.sqrt(1 + c * c), fx = gx / w, fy = c / w, fz = gz / w;                    // forward
      const ux = -fy * gx, uy = fz * gz + fx * gx, uz = -fy * gz;                              // up = forward x left, left = (gz, 0, -gx)
      const b = Math.sqrt(1 + lean * lean);
      MAT[m] = (k * (gz + ux * lean)) / b; MAT[m + 1] = (k * (uy * lean)) / b; MAT[m + 2] = (k * (uz * lean - gx)) / b; MAT[m + 3] = 0;
      MAT[m + 4] = (k * (ux - gz * lean)) / b; MAT[m + 5] = (k * uy) / b; MAT[m + 6] = (k * (uz + gx * lean)) / b; MAT[m + 7] = 0;
      MAT[m + 8] = k * fx; MAT[m + 9] = k * fy; MAT[m + 10] = k * fz; MAT[m + 11] = 0;
      MAT[m + 12] = X; MAT[m + 13] = Y + k * IN[a + 13]; MAT[m + 14] = Z; MAT[m + 15] = 1;
    }
    return on;
  }
  return { kind: "js", IN, ST, POS, MAT, ON, GO, put, drop, step };
}

// The same face for engine.wasm. Its memory is fixed, so the arrays look into it for good
export async function wasmSky(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {}), x = instance.exports, b = x.memory.buffer, f64 = (which, size) => new Float64Array(b, x.sky_ptr(which), MOST * size);
  return { kind: "wasm", IN: f64(0, IN_SIZE), ST: f64(1, ST_SIZE), POS: f64(2, 3), MAT: new Float32Array(b, x.sky_ptr(3), MOST * 16), ON: new Uint8Array(b, x.sky_ptr(4), MOST), GO: f64(5, GO_SIZE), put: x.sky_put, drop: x.sky_drop, step: x.sky_step };
}
