// The passenger terminal of Chiang Mai airport, its six jet bridges and what stands before its doors. All numbers are metres of
// the map (x east, y up, z south). Where they come from:
// - walls and places: OpenStreetMap (plugins/airport/airport.json)
// - heights on the apron side: measured in the photograph "Chiang Mai International Airport 2025.jpg" (Wikimedia Commons, CC BY-SA 4.0),
//   whose camera stood on taxiway P. Two A320 tails gave the scale; the error is about half a metre
// - heights on the road side: worked out the same way from a press picture taken from the weather tower. Only the numbers are here
// - colours: read by eye from photographs
// Guessed: the walls behind the canopies and at the north end, which no picture shows well, and where exactly each air conditioner stands.
const CREAM = 0xf3eddf, SHADE = 0xcfc6b2, TRIM = 0xe9dfcc, ROOF = 0xd8cbb6, HIP = 0xeadfcd, INTL = 0xcbc3b0, FLAT = 0xa7aaa6, GLASS = 0x27353d, GREEN = 0x24433c, BLUE = 0x2f5561,
  GOLD = 0xdba520, WOOD = 0x9f7d56, DARK = 0x4d3627, BRICK = 0xc8874f, TEAL = 0x5b7f86, METAL = 0xa2abb0, STEEL = 0xb7bcbd, WHITE = 0xf5f4ef, HOLE = 0x202326, RED = 0xb8252b;
const WEST = -1907.4, EAST = -1840.1, HALL = -1873.1, HEX = [2019.4, 2100.1], BAY = 4.035;   // two equal halls under hexagon roofs, 80.7 m apart: ten bays of 8.07 m, each with a thin post in its middle

export function makeTerminal(k, airport) {
  const north = airport.stands.reduce((all, s) => ((all[s.ref] = s.p[s.p.length - 1][1]), all), {});   // z of the line on which an aircraft stands

  // ---------- the two hexagon roofs, the landmark of this airport ----------
  // Six ribbed faces rise to a step half way up and on to a grey ring; on it a small lantern with a roof of its own and a white spire.
  const hexagon = (cz) => {
    const ring = (a) => k.ngon(HALL, cz, a / Math.cos(Math.PI / 6), 6);   // a = from the middle to a flat side; the points look north and south
    const slope = (a, ya, b, yb, cut, colour) => {   // the faces between two rings, laid in sheets like the real ones, a light cap on each hip
      const A = ring(a), B = ring(b), on = (P, i, t, y) => { const p = P[i], q = P[(i + 1) % 6]; return [p[0] + (q[0] - p[0]) * t, y, p[1] + (q[1] - p[1]) * t]; };
      for (let i = 0; i < 6; i++) for (let j = 0; j < cut.length - 1; j++)
        k.face(j === 0 || j === cut.length - 2 ? HIP : k.vary(colour, i * 7 + j + a, 0.05), on(A, i, cut[j], ya), on(A, i, cut[j + 1], ya), on(B, i, cut[j + 1], yb), on(B, i, cut[j], yb));
    };
    k.loft(ring(28.5), 8.9, ring(28.5), 10.2, 0x4a4f50);   // a dark gap under the eaves: the roof seems to float
    k.loft(ring(28.5), 10.15, ring(29.75), 10.15, SHADE); k.loft(ring(29.75), 10.15, ring(29.8), 11.3, 0xf4ebda); k.loft(ring(30.1), 11.3, ring(30.1), 11.75, 0xe6dac5);
    slope(30.1, 11.75, 20.7, 14.55, [0, 0.012, 0.26, 0.5, 0.74, 0.988, 1], ROOF);
    k.loft(ring(20.7), 14.55, ring(20.55), 14.85, HIP);
    slope(20.55, 14.85, 10.85, 17.7, [0, 0.018, 0.26, 0.5, 0.74, 0.982, 1], ROOF);
    k.loft(ring(10.85), 17.7, ring(7.3), 17.72, 0xb9b5b1);
    for (let i = 0; i < 4; i++) k.loft(ring(7.3), 17.7 + i * 0.29, ring(7.3), 17.99 + i * 0.29, i % 2 ? 0xcdbfa6 : 0xb5a78e);
    k.loft(ring(7.3), 18.8, ring(8.15), 18.8, 0x8d8272); k.loft(ring(8.15), 18.8, ring(8.15), 19.05, HIP);
    slope(8.15, 19.05, 0.3, 21.15, [0, 0.03, 0.97, 1], ROOF);
    k.tube(HALL, cz, 0.8, 21, 0.28, 21.9, 6, WHITE); k.tube(HALL, cz, 0.28, 21.9, 0.04, 23.7, 6, WHITE);

    // The Lanna gable over the bridge: boards of brown wood between cream barge boards that cross at the top and end in gold.
    const x = -1911.9, foot = 10, top = 13.65, half = 4.85;
    for (const s of [-1, 1]) {
      k.face(k.vary(ROOF, s, 0.05), [x, top, cz], [-1896.9, top, cz], [-1902.9, foot, cz + s * half], [x, foot, cz + s * half]);
      k.beam([x, foot - 0.1, cz + s * (half + 0.15)], [x, top + 0.1, cz], 0.35, 0.75, WHITE);
      k.beam([x - 0.1, top - 0.35, cz - s * 0.4], [x - 0.1, 14.75, cz + s * 0.95], 0.3, 0.6, GOLD); k.beam([x - 0.1, 14.7, cz + s * 0.92], [x - 0.1, 15.9, cz + s * 1.6], 0.22, 0.34, GOLD);
      k.beam([x - 0.1, foot - 0.1, cz + s * (half + 0.2)], [x - 0.1, foot + 0.7, cz + s * (half - 0.75)], 0.4, 0.9, GOLD);
      for (let i = 0; i < 5; i++) { const a = s * half * i / 5, b = s * half * (i + 1) / 5, h = (v) => top - 0.3 - (Math.abs(v) / half) * (top - foot - 0.1); k.face(k.vary(WOOD, i + s * 9, 0.16), [x + 1.1, 9.5, cz + a], [x + 1.1, 9.5, cz + b], [x + 1.1, h(b), cz + b], [x + 1.1, h(a), cz + a]); }
    }
  };
  HEX.forEach(hexagon);

  // ---------- the domestic half: a long low block under the two roofs ----------
  const NORTH = 1961.6, SPLIT = 2007.3, BOX = 2132.4;
  k.flat([[WEST, SPLIT], [-1905.6, SPLIT], [-1874.6, NORTH], [-1864.1, 1967.4], [-1849, 1975.9], [EAST, 1980.6], [EAST, BOX], [WEST, BOX]], 9, FLAT);
  k.box(-1906.2, -1878.5, 0, 9.9, NORTH, SPLIT + 1.2, CREAM, 0x9ea4a7); k.rim([[-1906.2, NORTH], [-1878.5, NORTH], [-1878.5, SPLIT + 1.2], [-1906.2, SPLIT + 1.2]], 9.9, 10.25, 0.4, CREAM);
  k.wall([-1878.5, NORTH], [-1874.6, NORTH], 0, 9.05, CREAM);
  for (const [p, q, n] of [[[-1874.6, NORTH], [-1849, 1975.9], 7], [[-1849, 1975.9], [EAST, 1980.6], 2]]) { k.wall(p, q, 0, 0.6, CREAM); k.windows(p, q, 0.6, 3.6, n, { cols: 3, rows: 1, post: 0.9 }); k.wall(p, q, 3.6, 5.6, CREAM); k.windows(p, q, 5.6, 8, n, { cols: 3, rows: 2, post: 0.9 }); k.wall(p, q, 8, 9.05, TRIM); }
  k.prism([[-1877, 1969.4], [-1851.5, 1984.2], [-1851.8, 1994], [-1880.5, 1979.3]], 9, 10.05, TRIM, 0xe2d7c3);
  k.box(-1906.4, -1842, 9, 10.4, 2037, 2082.6, 0x86a0a5, 0x9d9f9a);   // the link between the halls: a flat roof with a corrugated blue-grey edge
  for (let i = 0; i < 9; i++) k.box(-1884 + (i % 3) * 7.5, -1881.6 + (i % 3) * 7.5, 10.4, 11.7, 2054.6 + Math.floor(i / 3) * 4, 2056.8 + Math.floor(i / 3) * 4, 0xd5d7d4);

  // Apron side. Bays from north to south as the photograph shows them: G = glass doors and windows, B = blank wall, D = a dark opening for the baggage carts.
  const at = (i) => [WEST, SPLIT + i * BAY], ground = "BGDDBBBGGGGGGGGGGGGDDGGGGBBDDGB";
  for (let i = 0; i < 31; i++) {
    const p = at(i), q = at(i + 1), what = ground[i];
    if (what === "G") { k.wall(p, q, 0, 0.35, CREAM); k.windows(p, q, 0.35, 3.5, 1, { cols: 4, rows: 3, post: 0.45 }); k.wall(p, q, 3.5, 3.9, CREAM); }
    else { k.wall(p, q, 0, 3.3, what === "D" ? HOLE : CREAM); k.wall(p, q, 3.3, 3.9, CREAM); }
    k.windows(p, q, 6, 8.15, 1, { cols: 4, rows: 2, post: i % 2 ? [0.33, 0.16] : [0.16, 0.33] });
  }
  k.wall(at(0), at(31), 3.9, 6, CREAM); k.box(WEST - 0.75, WEST, 8.15, 9.45, SPLIT, BOX, CREAM, 0x8d9aa0, SHADE);
  k.box(WEST - 0.12, WEST, 3.86, 4, 2019.4, BOX, RED); k.box(-1906.4, -1906.2, 5.7, 5.86, NORTH, SPLIT, RED);
  k.wall([-1906.35, NORTH], [-1906.35, SPLIT], 0, 4, SHADE); k.windows([-1906.35, NORTH + 0.2], [-1906.35, SPLIT], 6, 9.1, 11, { cols: 2, rows: 3, post: 0.75, bar: 0.16 });
  { const x = -1915.4;   // the long awning. Two aerial pictures agree on where its edge is, to half a metre; before it runs the road of the ground staff
    k.face(METAL, [x, 5.05, NORTH], [x, 5.05, 2015.6], [-1906.4, 5.35, 2015.6], [-1906.4, 5.35, NORTH]); k.stripes([x, NORTH], [x, 2015.6], 4.05, 5.1, 90, 0x86a3a8, TEAL);
    for (const z of [NORTH, 2015.6]) k.face(TEAL, [x, 4.05, z], [-1906.4, 4.35, z], [-1906.4, 5.35, z], [x, 5.1, z]); for (let z = 1963; z < 2016; z += 8.07) k.tube(x + 0.9, z, 0.16, 0, 0.16, 4.2, 6, WHITE); }
  for (const [z0, z1, x0] of [[2042.5, 2075.4, -1915.7], [2075.4, 2091.7, -1913.6], [2101.6, 2131.6, -1915.6]]) {   // low cream roofs over the baggage belts
    k.box(x0, WEST, 4.35, 4.75, z0, z1, TRIM, 0xdfd3bf, SHADE); for (let z = z0 + 0.6; z < z1; z += 8.07) k.box(x0 + 0.9, x0 + 1.15, 0, 4.35, z, z + 0.25, WHITE);
  }
  for (let i = 0; i < 6; i++) k.beam([-1914.6, 4.5, 2139.6 + i * 3.8], [WEST, 4.5, 2139.6 + i * 3.8], 0.25, 0.25, WHITE);   // an open white frame, no roof on it
  for (const x of [-1914.6, -1911]) k.beam([x, 4.5, 2139.6], [x, 4.5, 2158.6], 0.25, 0.25, WHITE);
  for (const z of [2139.7, 2149, 2158.5]) k.tube(-1914.6, z, 0.12, 0, 0.12, 4.5, 4, WHITE);

  // ---------- the white box between the halls and the international building ----------
  const box = (z0, z1, y0, y1, colour) => k.wall([WEST, z0], [WEST, z1], y0, y1, colour), S = 2207.2;
  k.box(WEST, -1899.5, 9.5, 11.9, BOX, S, CREAM, 0xaeb3b5); k.rim([[WEST, BOX], [-1899.5, BOX], [-1899.5, S], [WEST, S]], 11.9, 12.3, 0.4, CREAM);
  for (const [z0, z1, what] of [[BOX, 2135.9, "G"], [2135.9, 2143, "D"], [2143, 2151, "G"], [2151, 2158, "B"], [2158, 2166, "G"], [2166, 2174, "B"], [2174, 2182, "G"], [2182, 2190.2, "D"], [2190.2, 2196.5, "G"], [2196.5, 2204.8, "G"], [2204.8, S, "B"]]) {
    if (what === "G") { box(z0, z1, 0, 0.9, CREAM); k.windows([WEST, z0], [WEST, z1], 0.9, 3.3, Math.round((z1 - z0) / 3.8), { cols: 3, rows: 3, post: 1.1 }); box(z0, z1, 3.3, 3.8, CREAM); } else { box(z0, z1, 0, 3.4, what === "D" ? HOLE : CREAM); box(z0, z1, 3.4, 3.8, CREAM); }
  }
  k.box(WEST - 1.6, WEST, 4.1, 4.45, BOX, S, WHITE, WHITE, SHADE); box(BOX, S, 3.8, 6.2, CREAM); k.box(WEST - 0.1, WEST, 3.84, 3.98, BOX, S, RED);
  for (const [a, b, n] of [[2133.7, 2165.6, 8], [2174.1, 2201.5, 7]]) k.windows([WEST, a], [WEST, b], 6.2, 9.5, n, { cols: 3, rows: 2, post: 0.16, bar: 0.1, glass: GREEN, frame: 0x93a39b });
  for (const [a, b] of [[BOX, 2133.7], [2165.6, 2174.1], [2201.5, S]]) box(a, b, 6.2, 9.5, CREAM);
  k.sign("apron", [-1906.6, 2141], [-1906.6, 2195], 12.45, 14.35); for (let z = 2142; z < 2195; z += 5.3) k.beam([-1905.2, 12.2, z], [-1906.5, 13.9, z], 0.08, 0.08, STEEL);
  k.flat([[-1899.5, BOX], [EAST, BOX], [EAST, 2189.4], [-1875.8, 2189.4], [-1875.8, 2214.8], [-1899.5, 2214.8]], 9.6, 0xb1b6b8);
  for (const [a, b, ya, yb] of [[-1898.4, -1890.3, 12, 12.9], [-1890.3, -1882.2, 12.9, 12]]) k.face(k.vary(0xdccfb9, a, 0.03), [a, ya, 2150.8], [b, yb, 2150.8], [b, yb, 2213], [a, ya, 2213]);
  k.loft([[-1898.4, 2150.8], [-1882.2, 2150.8], [-1882.2, 2213], [-1898.4, 2213]], 9.6, [[-1898.4, 2150.8], [-1882.2, 2150.8], [-1882.2, 2213], [-1898.4, 2213]], 12, TRIM);
  k.face(0xd6cab6, [-1898.4, 12, 2150.8], [-1890.3, 12.9, 2150.8], [-1882.2, 12, 2150.8]);
  k.box(-1893.3, -1877.6, 9.6, 9.75, 2136.8, 2150.4, 0x5c625f, 0x4b514f); k.box(-1891, -1884, 9.75, 11.2, 2140, 2146.5, 0x8c918c); k.box(-1882, -1879.4, 9.75, 11, 2139, 2142, 0xc2c4bf);
  for (let i = 0; i < 12; i++) { const x = -1868 + (i % 4) * 6, z = 2131 + Math.floor(i / 4) * 5.4; k.box(x, x + 4.2, 9.6, 11.2, z, z + 3.6, 0xd2d5d2, 0x787f80); }

  // ---------- road side: brick, a band of blue glass, a white parapet, and a brown canopy over the pavement ----------
  const back = EAST - 6.4, side = (z0, z1, y0, y1, colour) => k.wall([EAST, z0], [EAST, z1], y0, y1, colour);
  k.box(back - 0.1, -1838.6, 0, 0.16, 1978.4, 2307.8, 0xd2ccbf, 0xc6bfb2);   // the pavement before the doors
  k.wall([back, 1980], [back, 2189.4], 0, 4.3, 0xe3dac6); k.face(SHADE, [back, 4.3, 1978], [EAST, 4.3, 1980.6], [EAST, 4.3, 2189.4], [back, 4.3, 2189.4]);
  for (let z = 1986; z < 2186; z += 16.14) k.windows([back + 0.12, z], [back + 0.12, z + 9], 0.1, 3, 2, { cols: 4, rows: 1, post: 0.4, glass: 0x32454d });
  for (let z = 2003.25; z < 2190; z += 8.07) k.tube(EAST + 0.1 - 0.6, z, 0.48, 0, 0.48, 4.3, 10, STEEL);
  side(1980.6, 2189.4, 4.3, 5.5, CREAM);
  for (const [a, b, what] of [[1980.6, 1986, "white"], [1986, 2004, "glass"], [2004, 2038, "brick"], [2038, 2069.4, "glass"], [2069.4, 2076, "brick"], [2076, 2086, "white"], [2086, 2114, "brick"], [2114, 2121, "white"]]) {
    if (what === "glass") k.windows([EAST, a], [EAST, b], 5.5, 8.45, Math.round((b - a) / 5.2), { cols: 4, rows: 2, post: 0.14, bar: 0.12, glass: BLUE, frame: 0x9fb0b4 }); else side(a, b, 5.5, 8.45, what === "brick" ? BRICK : CREAM);
  }
  side(1980.6, 2121, 8.45, 9.05, WHITE); k.box(EAST - 0.5, EAST - 0.02, 9, 9.05, 1980.6, 2121, WHITE); k.box(-1842, EAST, 9.05, 10.2, 2121, 2189.4, WHITE);
  for (const [a, b] of [[2121, 2155.9], [2158.6, 2179]]) k.windows([EAST, a], [EAST, b], 5.5, 8.5, Math.round((b - a) / 4), { cols: 3, rows: 3, post: 0.12, bar: 0.12, glass: BLUE, frame: 0xc3ced0 });
  side(2155.9, 2158.6, 5.5, 8.5, WHITE); side(2179, 2189.4, 5.5, 8.5, WHITE); side(2121, 2189.4, 8.5, 9.05, WHITE);
  for (let i = 0; i < 7; i++) k.wall([-1843.6, 2118.4], [-1843.6, 2189.4], 9.6 + i * 0.46, 10.06 + i * 0.46, i % 2 ? 0xb7a78c : 0xe0d4be);   // the louvre wall behind the airport's name
  k.box(-1844.2, -1843.6, 12.82, 12.9, 2118.4, 2189.4, 0xcbbda4);
  for (const [a, b] of [[2036, 2083.5], [2117, 2189.4]]) { k.box(EAST, EAST + 2.7, 5, 5.22, a, b, 0x6b5644, 0x9a8570, 0x5a4a3c); for (let z = a + 2; z < b; z += 4) k.beam([EAST, 4.55, z], [EAST + 1.9, 5, z], 0.14, 0.22, 0x574535); }
  const frame = (x, z0, z1, y0, y1, colour) => { for (let z = z0; z <= z1 + 0.1; z += (z1 - z0) / 10) { k.beam([x - 0.25, y0, z], [x - 0.25, y1, z], 0.12, 0.12, colour); k.beam([x - 1.5, y0, z], [x - 0.3, y1 - 0.5, z], 0.08, 0.08, colour); } for (const y of [y0 + 0.9, y1]) k.beam([x - 0.25, y, z0], [x - 0.25, y, z1], 0.1, 0.1, colour); };
  k.sign("domestic", [-1840.6, 2070], [-1840.6, 2040.4], 9.15, 12.7); frame(-1840.6, 2040.8, 2069.6, 9, 12.3, WHITE);
  k.sign("airport", [-1842.4, 2159.5], [-1842.4, 2140.6], 10.2, 13.15); frame(-1842.4, 2140.8, 2159.3, 10.1, 13, 0xe4d9c2);

  // ---------- the two canopies: four gables side by side, crossed white boards with gold on each ----------
  for (const first of [2006.7, 2087.35]) {
    const P = 8.05, low = 4.95, high = 7.75, edge = -1830.1, tip = -1828.6, col = edge - 0.8, z0 = first - P / 2, z1 = z0 + 4 * P;   // they span the road: the columns stand on its far side, in the line of the hedge
    for (let i = 0; i < 4; i++) {
      const c = first + i * P;
      for (const s of [-1, 1]) {
        for (let j = 0; j < 5; j++) { const a = j / 5, b = (j + 1) / 5, pt = (t, x) => [x === 0 ? EAST : edge + (tip - edge) * (1 - t), high - (high - low) * t, c + s * (P / 2) * t]; k.face(k.vary(j % 2 ? 0xe2d7c3 : 0xd6cab4, i * 5 + j, 0.03), pt(a, 0), pt(a, 1), pt(b, 1), pt(b, 0)); }
        k.beam([edge + 0.05, low - 0.1, c + s * (P / 2 - 0.1)], [tip + 0.05, high + 0.15, c], 0.3, 0.62, WHITE);
        k.beam([tip + 0.1, high - 0.3, c - s * 0.35], [tip + 0.35, 8.6, c + s * 0.8], 0.2, 0.42, GOLD); k.beam([tip + 0.35, 8.52, c + s * 0.76], [tip + 0.55, 9.5, c + s * 1.3], 0.14, 0.24, GOLD);
      }
      k.face(DARK, [edge - 1.6, low - 0.1, c - P / 2 + 0.3], [edge - 1.6, low - 0.1, c + P / 2 - 0.3], [edge - 1.6, high - 0.35, c]);   // dark wood in the gable, a lozenge of light shingles hanging in it
      k.face(0x9b6247, [edge - 1.45, low + 0.1, c], [edge - 1.45, low + 1, c + 1.2], [edge - 1.45, high - 0.8, c], [edge - 1.45, low + 1, c - 1.2]);
    }
    for (let i = 0; i < 5; i++) {
      const z = z0 + i * P; k.tube(col, z, 0.42, 0, 0.42, 4.4, 10, STEEL);
      k.beam([edge + 0.2, low - 0.45, z], [edge + 0.35, low + 0.65, z], 0.9, 0.3, GOLD);
    }
    k.box(col - 0.4, col + 0.4, 4.35, 4.95, z0, z1, WHITE, WHITE, SHADE); for (const z of [z0, z1]) k.box(EAST, col + 0.4, 4.35, 4.95, z - 0.3, z + 0.3, WHITE, WHITE, SHADE);
    k.face(0x6d5646, [EAST, 4.55, z0], [col - 0.4, 4.55, z0], [col - 0.4, 4.55, z1], [EAST, 4.55, z1]);
  }

  // ---------- the international building: a ring of tiled roof round a sunken flat roof; in it a long roof with a lantern, and a small one at the north-east ----------
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], grow = (m) => [[-1909.2 + m, 2214.8 + m], [-1875.8 + m, 2214.8 + m], [-1875.8 + m, 2189.4 + m], [-1842.2 - m, 2189.4 + m], [-1842.2 - m, 2309.2 - m], [-1909.2 + m, 2309.2 - m]];
  const tiles = (A, ya, B, yb, colour) => A.forEach((p, i) => { const j = (i + 1) % A.length, a = A[j], b = B[j], c = B[i]; k.face(k.vary(colour, i + ya, 0.05), [p[0], ya, p[1]], [a[0], ya, a[1]], [b[0], yb, b[1]], [c[0], yb, c[1]]); });
  k.loft(grow(1.3), 9.7, grow(0), 9.95, 0x8f8672); k.loft(grow(0), 9.95, grow(0), 10.75, 0xddd4c0);
  tiles(grow(0), 10.75, grow(3.4), 12.75, INTL); k.loft(grow(3.4), 12.75, grow(3.6), 13.1, 0xe5dfd0); tiles(grow(3.6), 13.1, grow(8.5), 16.3, INTL); k.loft(grow(8.5), 16.3, grow(8.8), 16.45, 0xe5dfd0);
  k.loft(grow(8.8), 16.4, grow(8.8), 9, 0x6b8186); k.flat(grow(8.8), 9, 0xb4b9bb);
  const long = (m) => rect(-1895.7 + m, -1875.3 - m, 2224.5 + m, 2299.4 - m);
  k.loft(long(0.6), 9, long(0.6), 16.4, 0x87897f); k.loft(long(0), 16.4, long(0), 16.65, 0xe5dfd0); tiles(long(0), 16.65, long(7), 19.15, INTL); k.loft(long(7), 19.15, long(7), 19.85, 0x2f3638);
  k.windows([-1888.75, 2231.4], [-1888.75, 2292.5], 19.25, 19.75, 30, { cols: 1, rows: 1, post: 0.25 });
  { const e = long(6.5), a = 2234.7, b = 2289.2, x = -1885.5; k.loft(e, 19.8, e, 20.05, 0xe5dfd0);   // a hipped roof 54 m long at its ridge
    k.face(k.vary(INTL, 3, 0.05), [e[0][0], 20.05, e[0][1]], [x, 22.75, a], [x, 22.75, b], [e[3][0], 20.05, e[3][1]]); k.face(k.vary(INTL, 4, 0.05), [e[1][0], 20.05, e[1][1]], [x, 22.75, a], [x, 22.75, b], [e[2][0], 20.05, e[2][1]]);
    k.face(INTL, [e[0][0], 20.05, e[0][1]], [e[1][0], 20.05, e[1][1]], [x, 22.75, a]); k.face(INTL, [e[3][0], 20.05, e[3][1]], [e[2][0], 20.05, e[2][1]], [x, 22.75, b]);
    k.tube(x, a, 0.06, 22.7, 0.03, 27, 4, STEEL); k.tube(x, b, 0.06, 22.7, 0.03, 27, 4, STEEL); }
  const small = (r) => rect(-1859.05 - r, -1859.05 + r, 2206.5 - r, 2206.5 + r);
  k.loft(small(8.3), 9, small(8.3), 16.4, 0xd3cab6); tiles(small(8.3), 16.45, small(3.5), 19.15, INTL); k.loft(small(3.3), 19.1, small(3.3), 19.75, 0x2f3638); k.loft(small(4), 19.7, small(4), 19.95, 0xe5dfd0); tiles(small(4), 19.95, small(0.15), 22.2, INTL);
  k.tube(-1859.05, 2206.5, 0.05, 22.1, 0.03, 26, 4, STEEL);
  for (const [x, z] of [[-1862, 2217.5], [-1854.5, 2217.5], [-1862, 2229.5], [-1854.5, 2229.5]]) { k.box(x, x + 2.4, 9, 11.2, z, z + 7, 0x6d7474); k.box(x + 2.6, x + 5, 9, 10.8, z, z + 7, 0xd6d9d7, 0x858c8c); }   // air conditioners

  const wall = (p, q, y0, y1, colour) => k.wall(p, q, y0, y1, colour), W = -1908, E = -1843.5, T = 2308;
  k.box(W, W + 0.4, 0, 4, 2213.5, T - 0.05, 0x8f8a7e); wall([W, 2213.5], [W, T], 4, 5.7, CREAM); k.windows([W, 2213.5], [W, T], 5.7, 8.9, 18, { cols: 4, rows: 2, post: 0.6, glass: 0x2b3336 }); wall([W, 2213.5], [W, T], 8.9, 9.8, CREAM);
  for (let i = 0; i < 9; i++) { const z = 2215 + i * 10.5; k.windows([W - 0.05, z], [W - 0.05, z + 5.2], 0.2, 3.4, 1, { cols: 4, rows: 2, post: 0.5 }); k.wall([W - 0.05, z + 5.8], [W - 0.05, z + 9.8], 0, 3.5, i % 3 === 1 ? HOLE : SHADE); }
  k.box(-1912.8, W, 4.35, 4.7, S, 2306.6, WHITE, 0xe9e6de, SHADE); for (let z = 2209; z < 2306; z += 10.5) k.tube(-1912.3, z, 0.2, 0, 0.2, 4.35, 6, WHITE);
  wall([W, T], [E, T], 0, 5.7, CREAM); k.windows([W, T], [E, T], 5.7, 8.9, 12, { cols: 4, rows: 2, post: 0.6, glass: 0x2b3336 }); wall([W, T], [E, T], 8.9, 9.8, CREAM);
  wall([back, 2189.4], [back, T], 0, 4.4, 0xddd4c0); k.face(SHADE, [back, 4.4, 2189.4], [E, 4.4, 2189.4], [E, 4.4, T], [back, 4.4, T]);
  for (let z = 2194; z < 2304; z += 11) k.windows([back + 0.12, z], [back + 0.12, z + 6.6], 0.1, 3.1, 2, { cols: 3, rows: 1, post: 0.3, glass: 0x32454d });
  wall([E, 2189.4], [E, T], 4.4, 5.5, 0xdcd2be); k.windows([E, 2189.4], [E, T], 5.5, 9.1, 23, { cols: 3, rows: 2, post: 0.55, glass: 0x2a3a44, frame: 0xd9d2c2 }); wall([E, 2189.4], [E, T], 9.1, 9.8, 0xdcd2be);
  k.face(0xb9a88d, [E, 5.3, 2189.4], [E + 6, 4.75, 2189.4], [E + 6, 4.75, 2306], [E, 5.3, 2306]); k.box(E + 5.8, E + 6, 4.45, 4.8, 2189.4, 2306, 0x8d7b63);   // a sloping awning; thin struts hold the great eaves
  for (let z = 2192; z < 2307; z += 5.15) { k.beam([E, 6.2, z], [E + 1.2, 9.7, z], 0.1, 0.1, 0x6d6a62); k.tube(E + 0.2, z, 0.3, 0, 0.3, 4.5, 8, STEEL); }
  k.sign("international", [-1850.2, 2262.6], [-1850.2, 2231.4], 16.55, 19.35); frame(-1850.2, 2231.8, 2262.2, 16.4, 19, WHITE);

  k.box(-1906, -1887, 0, 8.2, T, 2319.4, CREAM, 0xddd1bc); k.windows([-1906.05, T + 1], [-1906.05, 2319], 5.6, 7.4, 3, { cols: 3, rows: 2, post: 0.6 });   // the small block from which bridge 8 leaves
  k.box(-1906.6, -1901.9, 4.6, 8.1, 1948.8, NORTH, TRIM, 0xddd1bc, SHADE); for (const x of [-1906.2, -1902.4]) k.tube(x, 1949.4, 0.3, 0, 0.3, 4.6, 8, WHITE);   // and the one for bridge 3
  { const a = -1864.2, b = -1855.9, m = (a + b) / 2; k.wall([a, T], [a, 2381], 0, 1, CREAM); for (const x of [a, b]) { k.windows([x, 2309.5], [x, 2381], 1, 3.4, 12, { cols: 3, rows: 1, post: 0.8 }); k.wall([x, 2309.5], [x, 2381], 0, 1, CREAM); k.wall([x, 2309.5], [x, 2381], 3.4, 4, CREAM); }   // the low wing for the buses
    k.wall([a, 2381], [b, 2381], 0, 4, CREAM); k.face(CREAM, [a, 4, 2381], [b, 4, 2381], [m, 5.1, 2381]); for (const x of [a - 0.7, b + 0.7]) k.face(k.vary(0xe0d5c1, x, 0.03), [x, 3.9, 2309.3], [m, 5.1, 2309.3], [m, 5.1, 2381.7], [x, 3.9, 2381.7]); k.box(b, -1845.9, 0, 4.4, 2309.3, 2316.9, CREAM, 0xe0d5c1); }

  // ---------- jet bridges ----------
  // A fixed corridor from the wall to a round tower, from there a tunnel in two parts that slopes down to the cab. The cab stops 3.2 m before the line
  // of the stand, so that it is beside the door of an A320 or 737 and clear of the body of a wide one; everything else keeps behind the wing's reach.
  const PANEL = 0xe2dfd5, FOLD = 0xc3bfb3, LID = 0xcfcfcb;
  for (const [ref, rx, rz, wx, wz] of [["3", -1930, 1950.6, -1904, 1950.6], ["4", -1929.2, 2018.7, WEST, 2018.7], ["5", -1929, 2099.7, WEST, 2099.7], ["6", -1928.6, 2169.1, WEST, 2169.1], ["7", -1929, 2243.7, W, 2243.7], ["8", -1929, 2315.4, -1906, 2315.4]]) {
    const cabX = -1949, cabZ = north[ref] - 4.9, len = Math.hypot(cabX - rx, cabZ - rz), a = Math.atan2(cabZ - rz, cabX - rx);
    const tunnel = (u0, u1, w, h, floor, n, light, fold) => { for (let i = 0; i < n; i++) { const a0 = u0 + (u1 - u0) * i / n, a1 = u0 + (u1 - u0) * (i + 1) / n, f0 = floor(a0), f1 = floor(a1), c = i % 2 ? fold : light;   // corrugated sheet: light and dark folds in turn
      for (const s of [-w / 2, w / 2]) k.face(c, [a0, f0, s], [a1, f1, s], [a1, f1 + h, s], [a0, f0 + h, s]); k.face(i % 2 ? LID : 0xd6d6d2, [a0, f0 + h, -w / 2], [a1, f1 + h, -w / 2], [a1, f1 + h, w / 2], [a0, f0 + h, w / 2]); k.face(0x7f7f7b, [a0, f0, -w / 2], [a1, f1, -w / 2], [a1, f1, w / 2], [a0, f0, w / 2]); } };
    const ends = (u, w, h, floor, colour) => k.face(colour, [u, floor, -w / 2], [u, floor, w / 2], [u, floor + h, w / 2], [u, floor + h, -w / 2]);
    k.turn(wx, wz, Math.PI, () => { tunnel(0, wx - rx - 1.6, 2.5, 2.6, () => 5.2, 22, PANEL, FOLD); for (const u of [5.4, ref === "3" ? 14.6 : wx - rx - 3]) k.tube(u, 0, 0.36, 0, 0.36, 5.2, 10, WHITE); });   // on both sides of the road that passes below
    k.tube(rx, rz, 2.05, 5, 2.05, 8, 14, 0xd3d2cb, LID); k.tube(rx, rz, 0.55, 0, 0.62, 5, 10, WHITE); k.tube(rx, rz, 1.1, 0, 1.1, 0.35, 10, 0xb9b6ad, 0xb9b6ad);
    k.turn(rx, rz, a, () => {
      const slope = (u) => 5.2 - (u / len) * 1.6, mid = len * 0.52;
      tunnel(1.6, mid + 1.5, 2.4, 2.45, slope, 18, PANEL, FOLD); tunnel(mid, len - 1.5, 2.95, 2.9, (u) => slope(u) - 0.2, 14, 0xdedbd1, 0xcac6bb); ends(mid, 2.95, 2.9, slope(mid) - 0.2, FOLD);
      for (const s of [-1.5, 1.5]) { const u0 = mid + 1.2, u1 = len - 2.6, y = (u) => slope(u) + 0.5, p = (u, h) => [u, y(u) + h, s * 1.02]; k.face(0x9ccbe4, p(u0 + 1.1, 0), p(u1 - 1.1, 0), p(u1 - 1.1, 1.65), p(u0 + 1.1, 1.65)); k.face(0x2f6fae, p(u0, 0), p(u0 + 1.1, 0), p(u0 + 1.1, 1.65), p(u0, 1.65)); k.face(0xb23a48, p(u1 - 1.1, 0), p(u1, 0), p(u1, 1.65), p(u1 - 1.1, 1.65)); }   // the light blue hoardings, without their adverts
      const w = len - 4.6, f = slope(w) - 0.2; for (const s of [-1.25, 1.25]) { k.box(w - 0.25, w + 0.25, 0.7, f, s - 0.25, s + 0.25, 0xd9d7cf); k.turn(0, 0, 0, () => k.beam([w - 0.55, 0.5, s], [w + 0.55, 0.5, s], 0.45, 1, 0x26282a)); } k.box(w - 0.4, w + 0.4, f - 0.5, f, -1.7, 1.7, 0xc9c6bd); k.box(w - 0.3, w + 0.3, 0.35, 0.75, -1.5, 1.5, 0x8f8f8a);
      k.beam([len - 1.6, slope(len) - 0.1, 2.35], [len - 8, 0.15, 2.35], 0.95, 0.25, 0x8d9294); for (const s of [1.85, 2.85]) k.beam([len - 1.6, slope(len) + 0.9, s], [len - 8, 1.1, s], 0.06, 0.08, 0xaab0b1); k.box(len - 2.6, len - 1, slope(len) - 0.2, slope(len) - 0.05, 1.4, 2.9, 0x8d9294);
    });
    k.box(cabX - 1.75, cabX + 1.75, 3.35, 6.35, cabZ - 1.7, cabZ + 0.9, 0xd8d5cb, LID, 0x7f7f7b); k.box(cabX - 1.55, cabX + 1.55, 3.5, 6.1, cabZ + 0.9, cabZ + 1.7, 0x3c3f42, 0x4a4d50); k.windows([cabX - 1.8, cabZ - 1.4], [cabX - 1.8, cabZ + 0.7], 4.6, 5.7, 1, { cols: 2, rows: 1, post: 0.2 });
    { const m = 0.56, x = rx + (cabX - rx) * m, z = rz + (cabZ - rz) * m; k.tube(x, z, 0.06, 7, 0.06, 8.2, 4, STEEL); k.box(x - 0.08, x + 0.08, 8.1, 9.2, z - 0.65, z + 0.65, 0xe8a020); for (const s of [-1, 1]) k.sign("stand" + ref, [x + s * 0.12, z + s * 0.65], [x + s * 0.12, z - s * 0.65], 8.1, 9.2); }   // to be read from both sides
  }

  // ---------- before the doors: tent, pavilion, covered ways, hedge ----------
  { const rimLine = [[-1839.7, 2170.5], [-1836.9, 2170], [-1832.6, 2168.6], [-1829, 2165.6], [-1828.1, 2169.5], [-1825.9, 2173], [-1825.9, 2179.5], [-1828.1, 2183], [-1829, 2186.1], [-1832.6, 2183.4], [-1837.2, 2182], [-1839.7, 2181.8]], low = (p, i) => [p[0], i === 3 || i === 8 ? 4.4 : 5.4, p[1]], A = [-1831, 9.6, 2172.3], B = [-1831, 9.6, 2179.8], M = [-1831, 7.4, 2176];   // a white tent with two points
    for (let i = 0; i < 12; i++) { const p = rimLine[i], q = rimLine[(i + 1) % 12], peak = (p[1] + q[1]) / 2 < 2176 ? A : B, half = [(p[0] + peak[0]) / 2, 6.6, (p[1] + peak[2]) / 2], next = [(q[0] + peak[0]) / 2, 6.6, (q[1] + peak[2]) / 2]; const c = k.vary(0xf6f3ec, i, 0.05); k.face(c, low(p, i), low(q, (i + 1) % 12), next, half); k.face(c, half, next, peak); }
    for (const x of [-1839.7, -1825.9]) k.face(0xf0ede5, [x, 5.4, x < -1830 ? 2181.8 : 2179.5], [x, 5.4, x < -1830 ? 2170.5 : 2173], M);
    for (const [x, z] of [[-1829, 2166], [-1829, 2185.7], [-1838.5, 2170.6], [-1838.5, 2181.6]]) k.tube(x, z, 0.12, 0, 0.12, 5, 6, WHITE); for (const p of [A, B]) k.tube(p[0], p[2], 0.1, 0, 0.1, 9.7, 6, WHITE); }
  k.box(-1826, -1804.3, 4, 4.5, 2169.7, 2183.2, WHITE, 0xeceae4, SHADE); for (const x of [-1825, -1818, -1811, -1805]) for (const z of [2170.6, 2182.3]) k.tube(x, z, 0.18, 0, 0.18, 4, 6, WHITE); k.box(-1823, -1806, 0, 3.2, 2172, 2181, GLASS, 0x9aa0a0);
  const shelter = (x0, x1, z0, z1, h, colour, posts = 6, along = "z", inset = 0.4) => {   // a covered way: a thin roof with a low ridge on two rows of posts. posts: about how far apart, or, where it crosses a road, where they stand
    const m = along === "z" ? (x0 + x1) / 2 : (z0 + z1) / 2, r = 0.45;
    if (along === "z") for (const x of [x0, x1]) k.face(k.vary(colour, x, 0.04), [x, h, z0], [m, h + r, z0], [m, h + r, z1], [x, h, z1]); else for (const z of [z0, z1]) k.face(k.vary(colour, z, 0.04), [x0, h, z], [x0, h + r, m], [x1, h + r, m], [x1, h, z]);
    const from = along === "z" ? z0 : x0, L = (along === "z" ? z1 : x1) - from, n = Math.max(1, Math.round(L / posts)), a = inset, b = inset + 0.25;
    for (const t of Array.isArray(posts) ? posts : Array.from({ length: n + 1 }, (_, i) => from + 0.3 + (L - 0.6) * i / n)) for (const s of [0, 1]) along === "z" ? k.box(s ? x1 - b : x0 + a, s ? x1 - a : x0 + b, 0, h + 0.03, t - 0.12, t + 0.12, WHITE) : k.box(t - 0.12, t + 0.12, 0, h + 0.03, s ? z1 - b : z0 + a, s ? z1 - a : z0 + b, WHITE);
  };
  shelter(-1877.1, -1870.4, 1833.4, 1959, 4.6, 0xe4d9c5, [...Array.from({ length: 19 }, (_, i) => 1833.7 + i * 6.12), 1952.4, 1958.7], "z", 1.2); k.prism([[-1870.6, 1957.3], [-1846.3, 1970.7], [-1848.1, 1974.4], [-1849, 1975.9], [-1864.1, 1967.4], [-1874.6, 1961.5]], 4.5, 4.95, TRIM, 0xe4d9c5); k.box(-1849.2, -1842, 4.5, 4.95, 1975, 2001.5, TRIM, 0xe4d9c5, SHADE);
  for (const [x, z] of [[-1868, 1959.6], [-1858, 1965], [-1848.6, 1971], [-1842.4, 1980], [-1842.4, 1990], [-1842.4, 2000]]) k.tube(x, z, 0.35, 0, 0.35, 4.5, 8, STEEL);
  shelter(-1816.7, -1809.4, 2118.1, 2167.6, 3.6, 0xe9e2d2, 3.6);   // the colonnade in the car park
  shelter(-1837.4, -1824.4, 2249.8, 2260.7, 4.9, 0xe6e4de, [-1830.3, -1824.7], "x"); shelter(-1827.6, -1824.2, 2260.7, 2293, 3.3, 0xe6e4de, 5.4); shelter(-1827.6, -1783.6, 2293, 2297.4, 3.3, 0xf0ede6, 5.5, "x"); shelter(-1783.6, -1761, 2288.3, 2300, 5.4, 0xf0ede6, [-1783.2, -1773.4, -1767.4, -1761.3], "x"); shelter(-1761, -1696, 2293, 2297.4, 3.3, 0xf0ede6, 5.5, "x"); shelter(-1700.6, -1696, 2297.4, 2324.5, 3.3, 0xeae6dd, 5.4);
  k.turn(-1827.8, 2137.7, 0, () => {   // a small Lanna house of dark wood under a pale roof
    k.box(-1.6, 1.6, 0.5, 2.9, -2.6, 2.6, 0x7a4d2e); k.box(-1.9, 1.9, 0.2, 0.5, -2.9, 2.9, 0x55392a); for (const s of [-1, 1]) { k.face(0xdad8d0, [0, 5.3, -3.4], [0, 5.3, 3.4], [s * 2.5, 2.6, 3.2], [s * 2.5, 2.6, -3.2]); k.face(0x5f3b26, [-1.6, 2.9, s * 2.6], [1.6, 2.9, s * 2.6], [0, 5.1, s * 2.6]); for (const t of [-1, 1]) k.beam([t * 2.5, 2.5, s * 3.35], [-t * 0.6, 5.9, s * 3.35], 0.14, 0.28, 0x55392a); } });
  for (const [a, b] of [[1993, 2057], [2062, 2132], [2188, 2246], [2264, 2290]]) { k.box(-1830.7, -1829.7, 0, 1, a, b, 0x6d6a38, 0x7f7a3e); for (let z = a + 2; z < b; z += 4.6) k.tube(-1830.2, z, 0.48, 1, 0.04, 3.4, 6, k.vary(0x2f5a34, z, 0.15)); }   // the clipped hedge with its cone-shaped trees, between the road and the car park; it is open where people cross
  for (const [x0, x1, z0, z1] of [[-1815.3, -1805.4, 2056.8, 2063], [-1815.2, -1805.4, 2253.9, 2260]]) { k.box(x0, x1, 2.75, 3, z0, z1, 0x59645c, 0x68736a, 0x3d4440); for (const x of [x0 + 0.4, (x0 + x1) / 2, x1 - 0.4]) for (const z of [z0 + 0.4, z1 - 0.4]) k.tube(x, z, 0.1, 0, 0.1, 2.8, 5, 0x4a524c); }   // two dark roofs on thin posts where people cross the car park; their height is a guess
}
