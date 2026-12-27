// The shade engine: a map of heights, and the shadow that one position of the Sun throws over all of it. This file is the definition;
// engine.ts is the same program in AssemblyScript, and tests/sun.mjs compares the two, every number of them.
//
// The map lies in cells of `cell` metres, row 0 in the north. H holds the height of what stands in a cell, in tenths of a metre. One walks away from
// the Sun, row after row (or column after column, whichever the light crosses more steeply), along as many lines as there are cells across. Each line
// remembers how high the shadow stands above it: at least as high as what one has just passed, and lower with every step, as steep as the light falls.
// A cell lower than that lies in the shade. So each cell is looked at once, however long the shadows are, and nothing is blurred.
//
// LINE has to be filled before each call: how high the shadow stands where a line enters the map (mountains outside of it; far below 0 when there are
// none), in tenths of a metre. shade() uses it up.
export function jsShade(cols, rows) {
  const n = cols * rows, H = new Uint16Array(n), SUM = new Float32Array(n), MIN = new Uint16Array(n), SKY = new Uint8Array(n), OUT = new Uint8Array(n), LINE = new Float32Array(cols + rows + 2);
  // (ux, uz): towards the Sun over the ground, length 1, x east and z south. tan: of its height. add below 0: OUT becomes 255 in the shade and 0 in the
  // light. Otherwise cells in the light get `add` more in SUM and `minutes` more in MIN
  function shade(ux, uz, tan, cell, add, minutes) {
    const tall = Math.abs(uz) >= Math.abs(ux), m = tall ? Math.abs(uz) : Math.abs(ux), k = (tall ? ux : uz) / m, drop = Math.fround((cell * 10 * tan) / m);
    const N = tall ? rows : cols, W = tall ? cols : rows, base = k < 0 ? N : 0, onN = tall ? cols : 1, onW = tall ? 1 : cols, back = (tall ? uz : ux) > 0;
    for (let i = 0; i < N; i++) {
      let id = Math.floor(k * i + 0.5) + base, c = (back ? N - 1 - i : i) * onN;
      for (let w = 0; w < W; w++, id++, c += onW) {
        const h = H[c], s = LINE[id], lit = h >= s; LINE[id] = (lit ? h : s) - drop;
        if (add < 0) OUT[c] = lit ? 0 : 255; else if (lit) { SUM[c] += add; MIN[c] += minutes; }
      }
    }
  }
  // What was summed up over many directions of the sky becomes SKY: how much of the sky a cell sees, 255 for all of it. Then the sums start again at 0
  const keep = (all) => { for (let c = 0; c < n; c++) SKY[c] = Math.floor((SUM[c] / all) * 255 + 0.5); }, clear = () => { SUM.fill(0); MIN.fill(0); };
  return { kind: "js", cols, rows, H, SUM, MIN, SKY, OUT, LINE, shade, keep, clear };
}

export async function wasmShade(bytes, cols, rows) {
  const { instance } = await WebAssembly.instantiate(bytes, {}), x = instance.exports; if (!x.sun_make(cols, rows)) throw new Error("not enough memory");
  const n = cols * rows, b = x.memory.buffer, at = (i) => x.sun_ptr(i);
  return {
    kind: "wasm", cols, rows, H: new Uint16Array(b, at(0), n), SUM: new Float32Array(b, at(1), n), MIN: new Uint16Array(b, at(2), n), SKY: new Uint8Array(b, at(3), n), OUT: new Uint8Array(b, at(4), n), LINE: new Float32Array(b, at(5), cols + rows + 2),
    shade: x.sun_shade, keep: x.sun_keep, clear: x.sun_clear,
  };
}
