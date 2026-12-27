// The aircraft part of engine.wasm. The same program as engine.js, which is the definition and says what every number is: every
// expression keeps the order and grouping written there (tests/sky.mjs compares every number). Its memory is fixed: room for
// 256 aircraft.
const MOST: i32 = 256;
const JUMP: f64 = 3000, HOP: f64 = 600, MELT: f64 = 5, LEAN: f64 = 0.7, PITCH: f64 = 0.25, HARD: f64 = 3, FADE: f64 = 10, ROLL: f64 = 60, SHAKE: f64 = 0.005;
const BRAKE: f64 = 2, TAXI: f64 = 7, SLOW: f64 = 20, FAST: f64 = 35, CREEP: f64 = 0.5;
const IN = memory.data(256 * 14 * 8, 16), ST = memory.data(256 * 14 * 8, 16), GO = memory.data(256 * 12 * 8, 16), POS = memory.data(256 * 3 * 8, 16);
const MAT = memory.data(256 * 16 * 4, 16), ON = memory.data(256, 16);

export function sky_ptr(which: i32): i32 {   // 0 IN, 1 ST, 2 POS, 3 MAT, 4 ON, 5 GO
  switch (which) {
    case 0: return <i32>IN;
    case 1: return <i32>ST;
    case 2: return <i32>POS;
    case 3: return <i32>MAT;
    case 4: return <i32>ON;
    case 5: return <i32>GO;
  }
  return 0;
}
function fly(i: i32, dt: f64): void {
  const a = IN + <usize>i * 112, s = ST + <usize>i * 112, g = GO + <usize>i * 96, was = load<f64>(s, 40), push = load<f64>(g, 48), w = load<f64>(s, 56) * dt;
  let v = was;
  if (load<f64>(a, 88) > 0) {
    if (load<f64>(g, 32) > load<f64>(g, 40)) { if (was > 0) { v = was - BRAKE * dt; if (v < 0) v = 0; } else { v = was + BRAKE * dt; if (v > 0) v = 0; } }
    else if (was > TAXI && load<f64>(g, 32) >= load<f64>(g, 64)) { v = was + push * dt; if (v < TAXI) v = TAXI; }
  } else if (load<f64>(s, 8) <= 0 && load<f64>(a, 8) > 0) { v = was - BRAKE * dt; if (v < 0) v = 0; }
  else { v = was + push * dt; if (v < 0) v = 0; store<f64>(g, push / (1 + dt / FADE), 48); }
  store<f64>(s, v, 40); store<f64>(s, load<f64>(s, 56) / (1 + dt / ROLL), 56);
  let hx = load<f64>(s, 24), hz = load<f64>(s, 32);
  const nx = hx - hz * w, nz = hz + hx * w, r = sqrt<f64>(nx * nx + nz * nz), d = ((was + v) / 2) * dt;
  hx = nx / r; hz = nz / r; store<f64>(s, hx, 24); store<f64>(s, hz, 32);
  store<f64>(s, load<f64>(s) + hx * d); store<f64>(s, load<f64>(s, 16) + hz * d, 16);
  const y = load<f64>(s, 8) + load<f64>(s, 48) * dt; store<f64>(s, y < 0 ? 0 : y, 8);
}
export function sky_put(i: i32, fresh: i32): void {
  if (i < 0 || i >= MOST) return;
  const a = IN + <usize>i * 112, s = ST + <usize>i * 112, g = GO + <usize>i * 96, p = POS + <usize>i * 24, ground = load<f64>(a, 88) > 0;
  const x = load<f64>(a), z = load<f64>(a, 16), hx = load<f64>(a, 24), hz = load<f64>(a, 32), v = load<f64>(a, 40), up = load<f64>(a, 48), turn = load<f64>(a, 56), ox = load<f64>(p), oy = load<f64>(p, 8), oz = load<f64>(p, 16);
  let age = load<f64>(a, 64), push = load<f64>(a, 72), wait = load<f64>(a, 80), ux = load<f64>(g, 72), uz = load<f64>(g, 88);
  if (!(age > 0)) age = 0; if (age > 100) age = 100;
  if (push > HARD) push = HARD; if (push < -HARD) push = -HARD;
  if (!(wait > 1)) wait = 1; if (wait > 16) wait = 16;
  let melt = MELT, lead = age;
  if (ground) {
    const back = v < 0, w = back ? -v : v;
    let now = (w - SLOW) / (FAST - SLOW); if (now < 0) now = 0; if (now > 1) now = 1;
    melt = wait;
    if (fresh) lead = 0;
    else {
      const dx = ox - x, dz = oz - z, u = sqrt<f64>(ux * ux + uz * uz), far = sqrt<f64>(dx * dx + dz * dz) / (w + 8);
      if (far > melt) melt = far;
      const ahead = back ? -(dx * hx + dz * hz) : dx * hx + dz * hz, slow = u / 3;
      if (w > slow + 1 && ahead - w * age > melt * (w - slow)) melt = (ahead - w * age) / (w - slow);
      if (melt > 30) melt = 30;
      const need = ahead + (w > u ? w : u) * (melt / 3), can = w * (age + melt);
      if (need > can * now) now = need < can ? need / can : 1;
      lead = age * now - melt * (1 - now);
    }
  }
  store<f64>(s, x); store<f64>(s, load<f64>(a, 8), 8); store<f64>(s, z, 16); store<f64>(s, hx, 24); store<f64>(s, hz, 32); store<f64>(s, v, 40); store<f64>(s, up, 48); store<f64>(s, turn * ((turn * turn) / (turn * turn + SHAKE * SHAKE)), 56);
  if (ground && fresh && age > wait) store<f64>(s, 0, 40);
  store<f64>(g, melt, 24); store<f64>(g, 0, 32); store<f64>(g, melt > wait ? melt : wait, 40); store<f64>(g, push, 48); store<f64>(g, lead < 0 ? -lead : 0, 64);
  if (lead < 0) { store<f64>(s, x + hx * v * lead); store<f64>(s, z + hz * v * lead, 16); }
  for (let t = lead; t > 0; t -= 0.5) fly(i, t < 0.5 ? t : 0.5);
  let ex: f64 = 0, ey: f64 = 0, ez: f64 = 0, dx: f64 = 0, dy: f64 = 0, dz: f64 = 0;
  if (fresh) { store<f64>(s, 0, 88); store<f64>(s, hx, 96); store<f64>(s, hz, 104); store<f64>(g, 0, 56); }
  else {
    ex = ox - load<f64>(s); ey = oy - load<f64>(s, 8); ez = oz - load<f64>(s, 16);
    const far = ground ? HOP : JUMP, w = load<f64>(s, 40);
    if (ex * ex + ey * ey + ez * ez > far * far) { ex = 0; ey = 0; ez = 0; }
    else {
      if (ground) {
        const qx = load<f64>(s, 24) * w * melt - ex, qz = load<f64>(s, 32) * w * melt - ez, most = (3 * sqrt<f64>(qx * qx + qz * qz)) / melt, u = sqrt<f64>(ux * ux + uz * uz);
        if (u > most) { ux = (ux * most) / u; uz = (uz * most) / u; }
      }
      dx = ux - load<f64>(s, 24) * w; dy = load<f64>(g, 80) - (load<f64>(s, 8) > 0 ? up : 0); dz = uz - load<f64>(s, 32) * w;
    }
  }
  store<f64>(s, ex, 64); store<f64>(s, ey, 72); store<f64>(s, ez, 80); store<f64>(g, dx); store<f64>(g, dy, 8); store<f64>(g, dz, 16);
  store<f64>(g, load<f64>(s, 24) * load<f64>(s, 40) + dx, 72); store<f64>(g, (load<f64>(s, 8) > 0 ? up : 0) + dy, 80); store<f64>(g, load<f64>(s, 32) * load<f64>(s, 40) + dz, 88);
  store<f64>(p, load<f64>(s) + ex); store<f64>(p, load<f64>(s, 8) + ey, 8); store<f64>(p, load<f64>(s, 16) + ez, 16);
  store<u8>(ON + <usize>i, 1);
}
export function sky_drop(i: i32): void { if (i >= 0 && i < MOST) store<u8>(ON + <usize>i, 0); }
export function sky_step(n: i32, dt: f64, cx: f64, cy: f64, cz: f64, least: f64, per: f64): i32 {
  if (n > MOST) n = MOST;
  let on = 0;
  const soft = dt * 0.8 < 1 ? dt * 0.8 : 1;
  for (let i = 0; i < n; i++) {
    const m = MAT + <usize>i * 64, a = IN + <usize>i * 112, s = ST + <usize>i * 112, g = GO + <usize>i * 96, p = POS + <usize>i * 24;
    if (!load<u8>(ON + <usize>i)) { memory.fill(m, 0, 64); continue; }
    on++;
    const ground = load<f64>(a, 88) > 0, t = load<f64>(g, 32) + dt, T = load<f64>(g, 24); store<f64>(g, t, 32);
    fly(i, dt);
    const hx = load<f64>(s, 24), hz = load<f64>(s, 32), v = load<f64>(s, 40), air = !ground && load<f64>(s, 8) > 0;
    let ease = soft; if (ground) ease = t < T ? dt / (T - t + dt) : 1;
    let gx = load<f64>(s, 96), gz = load<f64>(s, 104), tx = hx, tz = hz;
    if (gx * hx + gz * hz < -0.95) { tx = -gz; tz = gx; }
    gx += (tx - gx) * ease; gz += (tz - gz) * ease;
    const q = sqrt<f64>(gx * gx + gz * gz); gx /= q; gz /= q;
    store<f64>(s, gx, 96); store<f64>(s, gz, 104);
    let X = load<f64>(s), Y = load<f64>(s, 8), Z = load<f64>(s, 16);
    if (t < T) { const u = t / T, e = 1 - u * u * (3 - 2 * u), d = t * (1 - u) * (1 - u); X += load<f64>(s, 64) * e + load<f64>(g) * d; Y += load<f64>(s, 72) * e + load<f64>(g, 8) * d; Z += load<f64>(s, 80) * e + load<f64>(g, 16) * d; if (Y < 0) Y = 0; }
    if (ground && v >= 0) {
      const b = (X - load<f64>(p)) * gx + (Z - load<f64>(p, 16)) * gz + CREEP * dt;
      if (b < 0) { X -= gx * b; Z -= gz * b; }
    }
    if (dt > 0) { store<f64>(g, (X - load<f64>(p)) / dt, 72); store<f64>(g, (Y - load<f64>(p, 8)) / dt, 80); store<f64>(g, (Z - load<f64>(p, 16)) / dt, 88); }
    store<f64>(p, X); store<f64>(p, Y, 8); store<f64>(p, Z, 16);
    let want = air ? (v * load<f64>(s, 56)) / 9.81 : 0; if (want > LEAN) want = LEAN; if (want < -LEAN) want = -LEAN;
    const lean = load<f64>(s, 88) + (want - load<f64>(s, 88)) * soft; store<f64>(s, lean, 88);
    let nose = air ? load<f64>(s, 48) / (v > 40 ? v : 40) : 0; if (nose > PITCH) nose = PITCH; if (nose < -PITCH) nose = -PITCH;
    const c = load<f64>(g, 56) + (nose - load<f64>(g, 56)) * soft; store<f64>(g, c, 56);
    const dx = cx - X, dy = cy - Y, dz = cz - Z, far = sqrt<f64>(dx * dx + dy * dy + dz * dz) * per, real = load<f64>(a, 96) * least, k = far > real ? far : real;
    const w = sqrt<f64>(1 + c * c), fx = gx / w, fy = c / w, fz = gz / w;
    const ux = -fy * gx, uy = fz * gz + fx * gx, uz = -fy * gz;
    const b = sqrt<f64>(1 + lean * lean);
    store<f32>(m, <f32>((k * (gz + ux * lean)) / b)); store<f32>(m, <f32>((k * (uy * lean)) / b), 4); store<f32>(m, <f32>((k * (uz * lean - gx)) / b), 8); store<f32>(m, 0, 12);
    store<f32>(m, <f32>((k * (ux - gz * lean)) / b), 16); store<f32>(m, <f32>((k * uy) / b), 20); store<f32>(m, <f32>((k * (uz + gx * lean)) / b), 24); store<f32>(m, 0, 28);
    store<f32>(m, <f32>(k * fx), 32); store<f32>(m, <f32>(k * fy), 36); store<f32>(m, <f32>(k * fz), 40); store<f32>(m, 0, 44);
    store<f32>(m, <f32>X, 48); store<f32>(m, <f32>(Y + k * load<f64>(a, 104)), 52); store<f32>(m, <f32>Z, 56); store<f32>(m, 1, 60);
  }
  return on;
}
