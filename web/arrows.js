// Where the arrows of the one-way roads stand: [x, z, ux, uz, road], (ux, uz) the way the traffic drives.
// A long street is many short roads in the map. So the arrows are not spaced along each road alone: a new one also keeps
// away from every arrow that is there already and points the same way. The other side of a divided road points the other
// way and gets its own.
const EVERY = 70, APART = 45, HALF = 7;   // metres; HALF: an arrow points from HALF behind its place to HALF ahead of it

export function arrows(roads) {
  const out = [], cells = new Map(), cell = (x, z) => Math.floor(x / APART) + "," + Math.floor(z / APART);
  const free = (x, z, ux, uz) => {
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      for (const a of cells.get(cell(x + i * APART, z + j * APART)) || []) if (Math.hypot(a[0] - x, a[1] - z) < APART && a[2] * ux + a[3] * uz > 0.5) return false;
    }
    return true;
  };
  for (const r of roads) {
    if (!r.one) continue;
    const far = [0]; for (let i = 1; i < r.p.length; i++) far.push(far[i - 1] + Math.hypot(r.p[i][0] - r.p[i - 1][0], r.p[i][1] - r.p[i - 1][1]));
    const len = far[far.length - 1], n = Math.max(1, Math.round(len / EVERY));
    if (len < HALF * 4) continue;   // too short to carry one
    const at = (d) => {
      let i = 1; while (i < far.length - 1 && far[i] < d) i++;
      const [x1, z1] = r.p[i - 1], [x2, z2] = r.p[i], t = (d - far[i - 1]) / (far[i] - far[i - 1] || 1);
      return [x1 + (x2 - x1) * t, z1 + (z2 - z1) * t];
    };
    for (let k = 0; k < n; k++) {
      const d = ((k + 0.5) * len) / n, [x, z] = at(d), a = at(d - HALF), b = at(d + HALF), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < HALF * 1.8) continue;   // the road bends too much here
      const one = [x, z, (b[0] - a[0]) / l, (b[1] - a[1]) / l, r];
      if (!free(...one)) continue;
      const c = cell(x, z); if (!cells.has(c)) cells.set(c, []);
      cells.get(c).push(one); out.push(one);
    }
  }
  return out;
}

// One arrow lying on the ground, added to out as three triangles of x, y, z: s metres from tail to tip
export function arrow(out, [x, z, ux, uz], s) {
  const put = (along, side) => out.push(x + (ux * along - uz * side) * s, 0, z + (uz * along + ux * side) * s);
  put(-0.5, -0.07); put(0.1, -0.07); put(0.1, 0.07);
  put(-0.5, -0.07); put(0.1, 0.07); put(-0.5, 0.07);
  put(0.1, -0.22); put(0.5, 0); put(0.1, 0.22);
}
