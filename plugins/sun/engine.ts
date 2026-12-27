// The shade engine as engine.wasm. The same program as engine.js, which is the definition and says what every number is (tests/sun.mjs compares them).
let cols: i32 = 0, rows: i32 = 0, H: usize = 0, SUM: usize = 0, MIN: usize = 0, SKY: usize = 0, OUT: usize = 0, LINE: usize = 0;

export function sun_make(c: i32, r: i32): i32 {   // room for a map of c by r cells; 0: there is not enough
  const n: usize = <usize>c * <usize>r; let at: usize = (__heap_base + 15) & ~15;
  SUM = at; at += n * 4; LINE = at; at += <usize>(c + r + 2) * 4; H = at; at += n * 2; MIN = at; at += n * 2; SKY = at; at += n; OUT = at; at += n;
  const need = <i32>((at + 65535) >> 16), have = memory.size(); if (need > have && memory.grow(need - have) < 0) return 0;
  cols = c; rows = r; memory.fill(SUM, 0, at - SUM); return 1;
}
export function sun_ptr(which: i32): usize {   // 0 H, 1 SUM, 2 MIN, 3 SKY, 4 OUT, 5 LINE
  switch (which) { case 0: return H; case 1: return SUM; case 2: return MIN; case 3: return SKY; case 4: return OUT; case 5: return LINE; }
  return 0;
}
export function sun_shade(ux: f64, uz: f64, tan: f64, cell: f64, add: f64, minutes: i32): void {
  const tall = abs<f64>(uz) >= abs<f64>(ux), m = tall ? abs<f64>(uz) : abs<f64>(ux), k = (tall ? ux : uz) / m, drop = <f32>((cell * 10 * tan) / m);
  const N = tall ? rows : cols, W = tall ? cols : rows, base = k < 0 ? N : 0, onN: usize = tall ? <usize>cols : 1, onW: usize = tall ? 1 : <usize>cols, back = (tall ? uz : ux) > 0;
  for (let i = 0; i < N; i++) {
    let line = LINE + (<usize>(<i32>floor<f64>(k * <f64>i + 0.5) + base) << 2), c: usize = <usize>(back ? N - 1 - i : i) * onN;
    if (add < 0) for (let w = 0; w < W; w++, line += 4, c += onW) {
      const h = <f32>load<u16>(H + (c << 1)), s = load<f32>(line), lit = h >= s; store<f32>(line, (lit ? h : s) - drop); store<u8>(OUT + c, lit ? 0 : 255);
    } else for (let w = 0; w < W; w++, line += 4, c += onW) {
      const h = <f32>load<u16>(H + (c << 1)), s = load<f32>(line);
      if (h >= s) { store<f32>(line, h - drop); const p = SUM + (c << 2), q = MIN + (c << 1); store<f32>(p, <f32>(<f64>load<f32>(p) + add)); store<u16>(q, <u16>(load<u16>(q) + minutes)); } else store<f32>(line, s - drop);
    }
  }
}
export function sun_keep(all: f64): void { const n: usize = <usize>cols * <usize>rows; for (let c: usize = 0; c < n; c++) store<u8>(SKY + c, <u8>floor<f64>((<f64>load<f32>(SUM + (c << 2)) / all) * 255 + 0.5)); }
export function sun_clear(): void { const n: usize = <usize>cols * <usize>rows; memory.fill(SUM, 0, n * 4); memory.fill(MIN, 0, n * 2); }
