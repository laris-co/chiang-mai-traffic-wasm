// The aircraft part of engine.wasm. The same program as sky.js, which is the definition: every expression keeps the order and
// grouping written there (tests/sky.mjs compares every number). Its memory is fixed: room for 256 aircraft.
const MOST: i32 = 256;
const JUMP: f64 = 3000, MELT: f64 = 3, LEAN: f64 = 0.7, PITCH: f64 = 0.25;
const IN = memory.data(256 * 9 * 8, 16), ST = memory.data(256 * 14 * 8, 16), POS = memory.data(256 * 3 * 8, 16);
const MAT = memory.data(256 * 16 * 4, 16), ON = memory.data(256, 16);

export function sky_ptr(which: i32): i32 {   // 0 IN, 1 ST, 2 POS, 3 MAT, 4 ON
  switch (which) {
    case 0: return <i32>IN;
    case 1: return <i32>ST;
    case 2: return <i32>POS;
    case 3: return <i32>MAT;
    case 4: return <i32>ON;
  }
  return 0;
}
export function sky_put(i: i32, fresh: i32): void {
  if (i < 0 || i >= MOST) return;
  const a = IN + <usize>i * 72, s = ST + <usize>i * 112, p = POS + <usize>i * 24;
  const hx = load<f64>(a, 24), hz = load<f64>(a, 32), v = load<f64>(a, 40), up = load<f64>(a, 48), age = load<f64>(a, 64);
  const x = load<f64>(a) + hx * v * age, z = load<f64>(a, 16) + hz * v * age;
  let y = load<f64>(a, 8) + up * age; if (y < 0) y = 0;
  let ex: f64 = 0, ey: f64 = 0, ez: f64 = 0;
  if (fresh) { store<f64>(s, 0, 88); store<f64>(s, hx, 96); store<f64>(s, hz, 104); }
  else {
    ex = load<f64>(p) - x; ey = load<f64>(p, 8) - y; ez = load<f64>(p, 16) - z;
    if (ex * ex + ey * ey + ez * ez > JUMP * JUMP) { ex = 0; ey = 0; ez = 0; }
  }
  store<f64>(s, x); store<f64>(s, y, 8); store<f64>(s, z, 16); store<f64>(s, hx, 24); store<f64>(s, hz, 32);
  store<f64>(s, v, 40); store<f64>(s, up, 48); store<f64>(s, load<f64>(a, 56), 56);
  store<f64>(s, ex, 64); store<f64>(s, ey, 72); store<f64>(s, ez, 80);
  store<f64>(p, x + ex); store<f64>(p, y + ey, 8); store<f64>(p, z + ez, 16);
  store<u8>(ON + <usize>i, 1);
}
export function sky_drop(i: i32): void { if (i >= 0 && i < MOST) store<u8>(ON + <usize>i, 0); }
export function sky_step(n: i32, dt: f64, cx: f64, cy: f64, cz: f64, least: f64, per: f64): i32 {
  if (n > MOST) n = MOST;
  let on = 0;
  const melt = 1 / (1 + dt / MELT), ease = dt * 0.8 < 1 ? dt * 0.8 : 1;
  for (let i = 0; i < n; i++) {
    const m = MAT + <usize>i * 64, s = ST + <usize>i * 112, p = POS + <usize>i * 24;
    if (!load<u8>(ON + <usize>i)) { memory.fill(m, 0, 64); continue; }
    on++;
    const v = load<f64>(s, 40), up = load<f64>(s, 48), turn = load<f64>(s, 56), a = turn * dt;
    let hx = load<f64>(s, 24), hz = load<f64>(s, 32);
    const nx = hx - hz * a, nz = hz + hx * a, r = sqrt<f64>(nx * nx + nz * nz);
    hx = nx / r; hz = nz / r; store<f64>(s, hx, 24); store<f64>(s, hz, 32);
    const x = load<f64>(s) + hx * v * dt, z = load<f64>(s, 16) + hz * v * dt;
    let y = load<f64>(s, 8) + up * dt; if (y < 0) y = 0;
    store<f64>(s, x); store<f64>(s, y, 8); store<f64>(s, z, 16);
    const ex = load<f64>(s, 64) * melt, ey = load<f64>(s, 72) * melt, ez = load<f64>(s, 80) * melt;
    store<f64>(s, ex, 64); store<f64>(s, ey, 72); store<f64>(s, ez, 80);
    const X = x + ex, Y = y + ey, Z = z + ez;
    store<f64>(p, X); store<f64>(p, Y, 8); store<f64>(p, Z, 16);
    let gx = load<f64>(s, 96), gz = load<f64>(s, 104), tx = hx, tz = hz;
    if (gx * hx + gz * hz < -0.95) { tx = -gz; tz = gx; }
    gx += (tx - gx) * ease; gz += (tz - gz) * ease;
    const q = sqrt<f64>(gx * gx + gz * gz); gx /= q; gz /= q;
    store<f64>(s, gx, 96); store<f64>(s, gz, 104);
    let want = (v * turn) / 9.81; if (want > LEAN) want = LEAN; if (want < -LEAN) want = -LEAN;
    const lean = load<f64>(s, 88) + (want - load<f64>(s, 88)) * ease; store<f64>(s, lean, 88);
    let c = up / (v > 40 ? v : 40); if (c > PITCH) c = PITCH; if (c < -PITCH) c = -PITCH;
    const dx = cx - X, dy = cy - Y, dz = cz - Z, far = sqrt<f64>(dx * dx + dy * dy + dz * dz) * per, k = far > least ? far : least;
    const w = sqrt<f64>(1 + c * c), fx = gx / w, fy = c / w, fz = gz / w;
    const ux = -fy * gx, uy = fz * gz + fx * gx, uz = -fy * gz;
    const b = sqrt<f64>(1 + lean * lean);
    store<f32>(m, <f32>((k * (gz + ux * lean)) / b)); store<f32>(m, <f32>((k * (uy * lean)) / b), 4); store<f32>(m, <f32>((k * (uz * lean - gx)) / b), 8); store<f32>(m, 0, 12);
    store<f32>(m, <f32>((k * (ux - gz * lean)) / b), 16); store<f32>(m, <f32>((k * uy) / b), 20); store<f32>(m, <f32>((k * (uz + gx * lean)) / b), 24); store<f32>(m, 0, 28);
    store<f32>(m, <f32>(k * fx), 32); store<f32>(m, <f32>(k * fy), 36); store<f32>(m, <f32>(k * fz), 40); store<f32>(m, 0, 44);
    store<f32>(m, <f32>X, 48); store<f32>(m, <f32>Y, 52); store<f32>(m, <f32>Z, 56); store<f32>(m, 1, 60);
  }
  return on;
}
