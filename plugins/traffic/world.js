// The road graph, the areas trips stay in and the fleet: everything the traffic needs and nothing that draws.
// The page (web/main.js) and the engine check (tests/check.mjs) build the world with this one file, so they test the same map.

export const SPEED = (k) => (/_link$/.test(k) ? 9 : /^(motorway|trunk|primary|secondary)/.test(k) ? 13 : /^tertiary/.test(k) ? 11 : 7.5);   // metres a second
export const EDGE_M = 250;       // trips end at least this far inside the edge of the map
export const OLD_CITY_M = 2600;  // every second vehicle stays within this distance of the middle of the old city, which is (0, 0)
export const TURN_M = 150;       // the two sides of a road cut by the map's edge are joined when their ends are closer than this
const TURN_ROAD = { k: "turn", one: true, n: "" };   // such a join: not a road of the map, one-way, no name
export const MIX = { car: 0.6, truck: 0.14, bus: 0.1, songthaew: 0.16 };   // made up: how many of each kind are on the road

export function buildWorld(city, rnd) {
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  // ---------- road graph (one-way streets kept): a node for every point of a road, an edge for every direction one may drive
  const nodes = new Map(), nodeList = [];
  const nodeAt = (p) => {
    const k = p[0] + "," + p[1]; let n = nodes.get(k);
    if (!n) { n = { id: nodeList.length, x: p[0], z: p[1], out: [] }; nodes.set(k, n); nodeList.push(n); }
    return n;
  };
  for (const r of city.roads) {
    for (let i = 0; i < r.p.length - 1; i++) {
      const a = nodeAt(r.p[i]), b = nodeAt(r.p[i + 1]); if (a === b) continue;
      if (r.k !== "residential") a.big = b.big = true;   // on a through road, not a soi
      const len = Math.hypot(b.x - a.x, b.z - a.z), v = SPEED(r.k);
      a.out.push({ a, b, len, v, road: r, cost: len / v });
      if (!r.one) b.out.push({ a: b, b: a, len, v, road: r, cost: len / v });
    }
  }

  // ---------- one-way streets make dead ends. Vehicles use only the part of the network where every node reaches every other,
  // so a route always exists.
  // Where the map ends, a divided road is cut in two: one side comes in from nowhere, the other goes out to nowhere, and no
  // trip could use either. Traffic that leaves comes back: the end of such a way out is joined to the start of a way in when
  // the two are close (the two sides of one road).
  const turns = [];
  {
    const nn = nodeList.length;
    const floods = (seed) => {   // [the nodes the seed reaches, the nodes that reach the seed, who points at each node]
      const rev = Array.from({ length: nn }, () => []);
      for (const n of nodeList) for (const e of n.out) rev[e.b.id].push(n.id);
      const flood = (forward) => {
        const seen = new Uint8Array(nn), todo = [seed]; seen[seed] = 1;
        while (todo.length) {
          const u = todo.pop();
          if (forward) { for (const e of nodeList[u].out) if (!seen[e.b.id]) { seen[e.b.id] = 1; todo.push(e.b.id); } }
          else for (const v of rev[u]) if (!seen[v]) { seen[v] = 1; todo.push(v); }
        }
        return seen;
      };
      return [flood(true), flood(false), rev];
    };
    const withOut = nodeList.filter((n) => n.out.length), middle = [...withOut].sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)).slice(0, 12);
    for (const seed of middle) {
      let [f, b, rev] = floods(seed.id), size = 0;
      for (let i = 0; i < nn; i++) if (f[i] && b[i]) size++;
      if (size <= withOut.length / 2) continue;
      const ends = nodeList.filter((n) => n.big && !n.out.length && f[n.id]), starts = nodeList.filter((n) => n.big && n.out.length && !rev[n.id].length && b[n.id]), pairs = [];
      for (const a of ends) for (const z of starts) { const len = Math.hypot(z.x - a.x, z.z - a.z); if (len < TURN_M) pairs.push({ a, z, len }); }
      pairs.sort((p, q) => p.len - q.len);
      for (const { a, z, len } of pairs) {   // the nearest pairs first; each end and each start once
        if (a.out.length || turns.some((t) => t.b === z)) continue;
        const e = { a, b: z, len, v: SPEED("_link"), road: TURN_ROAD, cost: len / SPEED("_link") };
        a.out.push(e); turns.push(e);
      }
      if (turns.length) [f, b] = floods(seed.id);
      for (const n of nodeList) n.ok = Boolean(f[n.id] && b[n.id]);
      break;
    }
    if (!nodeList.some((n) => n.ok)) for (const n of nodeList) n.ok = n.out.length > 0;   // no big connected part: every node with a way out
  }
  const edges = [];   // every directed edge, numbered node by node: the engine knows an edge by this number
  for (const n of nodeList) for (const e of n.out) { e.id = edges.length; edges.push(e); }

  // ---------- where trips may end: anywhere but the edge of the map; for every second vehicle, near the old city
  const [x0, z0, x1, z1] = city.box, usable = nodeList.filter((n) => n.out.length && n.ok);
  for (const n of usable) {
    n.area = n.x > x0 + EDGE_M && n.x < x1 - EDGE_M && n.z > z0 + EDGE_M && n.z < z1 - EDGE_M;
    n.down = n.area && Math.hypot(n.x, n.z) < OLD_CITY_M;
  }
  const areaNodes = usable.filter((n) => n.area), areaBig = areaNodes.filter((n) => n.big), downBig = areaBig.filter((n) => n.down);
  return { nodeList, edges, turns, usable, areaNodes, areaBig, downBig, pick };
}

// Who drives, the same every time: kind, a slot in the mesh of that kind, how fast this driver is, and where it starts.
export function makeFleet(w, nmax, rnd) {
  const names = Object.keys(MIX), order = names.flatMap((k) => Array(Math.round(MIX[k] * 50)).fill(k));
  const used = Object.fromEntries(names.map((k) => [k, 0])), fleet = [];
  for (let i = 0; i < nmax; i++) {
    const kind = order[(i * 17) % order.length], c = { id: i, kind, slot: used[kind]++, down: i % 2 === 0, k: 0.85 + rnd() * 0.3 };
    c.node = w.pick(c.down ? w.downBig : rnd() < 0.7 ? w.areaBig : w.areaNodes) || w.pick(w.usable);
    fleet.push(c);
  }
  return { fleet, used, names };
}
