// Ways through a city. A net of footholds half a metre apart, found by walking it from the street, over stairs and bridges too.
// Works for any city that can say `free(x, y, z, r)` (nobody is stopped here) and `ground(x, y, z)` (how high the floor is).
export const STEP = 0.5;
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]], LONG = DIRS.map(([a, b]) => Math.hypot(a, b) * STEP);

/** the foothold nearest to a point */
export const atOf = ({ X, Y, Z, cells, x0, y0, W }) => (x, y, z, reach = 1.6) => { let best = -1, bd = 1e9; const r = Math.ceil(reach / STEP), i = Math.round((x - x0) / STEP), j = Math.round((y - y0) / STEP); for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) for (const n of cells.get((j + b) * W + i + a) || []) { const dz = Math.abs(Z[n] - z); if (dz > 0.8) continue; const d = Math.hypot(X[n] - x, Y[n] - y) + dz; if (d < bd) { bd = d; best = n; } } return bd <= reach + 0.8 ? best : -1; };

/** seeds: [x, y, z] on the street; box: [x0, y0, x1, y1]; wide: how much room a body needs */
export function makeNet({ free, ground, seeds, box, wide = 0.26 }) {
  const X = [], Y = [], Z = [], near = [], cells = new Map(), [x0, y0, x1, y1] = box, W = Math.round((x1 - x0) / STEP) + 1;
  const cellOf = (x, y) => Math.round((y - y0) / STEP) * W + Math.round((x - x0) / STEP);
  const add = (i, j, z) => { const c = j * W + i; let l = cells.get(c); if (!l) cells.set(c, l = []); for (const n of l) if (Math.abs(Z[n] - z) < 0.35) return n; const n = X.length; X.push(x0 + i * STEP); Y.push(y0 + j * STEP); Z.push(z); near.push(null); l.push(n); return n; };
  const todo = []; for (const [x, y, z] of seeds) { const i = Math.round((x - x0) / STEP), j = Math.round((y - y0) / STEP); todo.push(add(i, j, ground(x0 + i * STEP, y0 + j * STEP, z))); }
  while (todo.length) {
    const n = todo.pop(); if (near[n]) continue; const i = Math.round((X[n] - x0) / STEP), j = Math.round((Y[n] - y0) / STEP), to = near[n] = new Int32Array(8).fill(-1);
    for (let d = 0; d < 8; d += 2) {
      const [a, b] = DIRS[d], p = i + a, q = j + b; if (p < 0 || p >= W || q < 0 || y0 + q * STEP > y1) continue; let h = Z[n], ok = true;
      for (const t of [0.5, 1]) { const x = X[n] + a * STEP * t, y = Y[n] + b * STEP * t, g = ground(x, y, h); if (g < h - 0.6 || g > h + 0.6 || !free(x, y, g, wide)) { ok = false; break; } h = g; }
      if (ok) { to[d] = add(p, q, h); if (!near[to[d]]) todo.push(to[d]); }
    }
  }
  for (let n = 0; n < X.length; n++) for (let d = 0; d < 8; d += 2) { const m = near[n][d]; if (m >= 0 && near[m][(d + 4) % 8] !== n) near[n][d] = -1; }   // no way that cannot be walked back
  // slantwise, only where both square ways round the corner are open
  for (let n = 0; n < X.length; n++) for (let d = 1; d < 8; d += 2) { const a = near[n][d - 1], b = near[n][(d + 1) % 8]; if (a < 0 || b < 0) continue; const p = near[a][(d + 1) % 8], q = near[b][d - 1]; if (p >= 0 && p === q) near[n][d] = p; }
  // walking close to a wall is a little unpleasant, so people keep to the middle of the street
  const cost = new Float32Array(X.length); for (let n = 0; n < X.length; n++) { let shut = 0; for (let d = 0; d < 8; d += 2) { let m = n; for (let k = 0; k < 2 && m >= 0; k++) m = near[m][d]; if (m < 0) shut++; } cost[n] = 1 + 0.28 * shut; }
  const net = { X: Float32Array.from(X), Y: Float32Array.from(Y), Z: Float32Array.from(Z), near, cost, cells, W, x0, y0, size: X.length, fields: new Map() };
  net.at = atOf(net);
  return net;
}

function flat({ near, cost, size }) {
  const to = new Int32Array(size * 8).fill(-1), far = new Uint8Array(size * 8); for (let n = 0; n < size; n++) for (let d = 0, o = n * 8; d < 8; d++) { const m = near[n][d]; if (m >= 0) { to[o] = m; far[o++] = Math.round(LONG[d] * 10 * cost[m]); } }
  return { to, far, rings: Array.from({ length: 64 }, () => []) };      // no step is longer than 63
}

/** how far every foothold is from one of them, in decimetres (65535: cannot be reached) */
export function field(net, goal) {
  let f = net.fields.get(goal); if (f) return f; f = new Uint16Array(net.size).fill(65535); f[goal] = 0;
  // the neighbours of all footholds in one row of numbers with the length of each step, made once: a big town asks for hundreds of these
  const F = net.flat ||= flat(net), { to, far, rings } = F; let left = 1; rings[0].push(goal);
  for (let c = 0; left > 0; c++) { const l = rings[c & 63]; if (!l.length) continue; for (let k = 0; k < l.length; k++) { const n = l[k]; if (f[n] !== c) continue; for (let o = n * 8, end = o + 8; o < end; o++) { const m = to[o]; if (m < 0) break; const e = c + far[o]; if (e < f[m]) { f[m] = e; rings[e & 63].push(m); left++; } } } left -= l.length; l.length = 0; }
  net.fields.set(goal, f); return f;
}

/** the way from a to b as a list of footholds. `hub` is the middle of the place that b belongs to; its field is kept, so many people can share it:
 *  down the field towards the hub, and the last few metres looked for by themselves */
export function route(net, a, b, hub = b) {
  if (a === b) return [a]; const f = field(net, hub); if (f[a] === 65535 || f[b] === 65535) return null;
  const { X, Y, near, cost } = net, way = [a], stop = f[b] + 45; let n = a;
  while (f[n] > stop) { const to = near[n]; let best = -1, bf = 65535; for (let d = 0; d < 8; d++) { const m = to[d]; if (m >= 0 && f[m] + LONG[d] * 10 * cost[m] < bf && f[m] < f[n]) { bf = f[m] + LONG[d] * 10 * cost[m]; best = m; } } if (best < 0) break; n = best; way.push(n); }
  if (n === b) return way; const h = m => Math.hypot(X[m] - X[b], Y[m] - Y[b]) * 10, from = new Map([[n, -1]]), g = new Map([[n, 0]]), ring = []; let lo = Math.floor(h(n)), left = 1; ring[lo] = [n];
  while (left > 0) {
    while (!ring[lo] || !ring[lo].length) lo++; const c = ring[lo].pop(); left--;
    if (c === b) { const tail = []; for (let q = b; q >= 0 && q !== n; q = from.get(q)) tail.push(q); tail.reverse(); for (const q of tail) way.push(q); return way; }
    const gn = g.get(c), to = near[c]; for (let d = 0; d < 8; d++) { const m = to[d]; if (m < 0) continue; const e = gn + LONG[d] * 10 * cost[m]; if (e < (g.get(m) ?? 1e9) - 1e-6) { g.set(m, e); from.set(m, c); const s = Math.max(lo, Math.floor(e + h(m))); (ring[s] ||= []).push(m); left++; } }
  }
  return null;
}
