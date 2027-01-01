// Where one can go: the stops and floors that the parts have noted, asked for by the walker and by the townspeople alike.
import { height, WATER } from './ground.js';
import { EDGE, hole } from './plan.js';
export function ways(notes) {
  const cells = new Map(), CELL = 6, key = (i, j) => i * 4096 + j, R = 0.32;
  for (const kind of ['stops', 'floors']) for (const b of notes[kind]) { const rx = Math.abs(b.a[0]) + Math.abs(b.b[0]) + 0.6, ry = Math.abs(b.a[1]) + Math.abs(b.b[1]) + 0.6; b.la = Math.hypot(...b.a); b.lb = Math.hypot(...b.b); for (let i = Math.floor((b.x - rx) / CELL); i <= Math.floor((b.x + rx) / CELL); i++) for (let j = Math.floor((b.y - ry) / CELL); j <= Math.floor((b.y + ry) / CELL); j++) { const k = key(i, j); if (!cells.has(k)) cells.set(k, { stops: [], floors: [] }); cells.get(k)[kind].push(b); } }
  const cell = (x, y) => cells.get(key(Math.floor(x / CELL), Math.floor(y / CELL))), local = (b, x, y) => { const dx = x - b.x, dy = y - b.y; return [(dx * b.a[0] + dy * b.a[1]) / b.la, (dx * b.b[0] + dy * b.b[1]) / b.lb]; };
  /** the height of the floor or the soil under someone who stands at height z */
  function ground(x, y, z) { let h = height(x, y); for (const b of cell(x, y)?.floors || []) { const [u, v] = local(b, x, y); if (Math.abs(u) > b.la || Math.abs(v) > b.lb) continue; const f = b.z0 + (b.z1 - b.z0) * (v / b.lb + 1) / 2; if (f <= z + 0.62 && f > h) h = f; } return h; }
  function free(x, y, z) {
    if (x < EDGE.x0 || x > EDGE.x1 || y > EDGE.y1 || y < EDGE.y0) return false; const g = ground(x, y, z), c = cell(x, y); if (g < WATER + 0.35 && hole(x, y) === null || g > z + 0.62 || g < z - 1.1) return false;
    for (const b of c?.floors || []) { const [u, v] = local(b, x, y); if (Math.abs(u) > b.la || Math.abs(v) > b.lb) continue; const f = b.z0 + (b.z1 - b.z0) * (v / b.lb + 1) / 2; if (f > z + 0.62 && f < z + 2.3) return false; }
    for (const b of c?.stops || []) { if (b.z > g + 1.5 || b.top < g + 0.35) continue; const [u, v] = local(b, x, y); if (Math.abs(u) < b.la + R && Math.abs(v) < b.lb + R) return false; } return true;
  }
  function covered(x, y) { const c = cell(x, y); if (!c) return false; for (const b of c.floors) { const [u, v] = local(b, x, y); if (Math.abs(u) < b.la + 0.2 && Math.abs(v) < b.lb + 0.2) return true; } for (const b of c.stops) { const [u, v] = local(b, x, y); if (b.la > 0.5 && b.lb > 0.5 && Math.abs(u) < b.la && Math.abs(v) < b.lb) return true; } return false; }
  return { ground, free, covered };
}
// ---- the ways of the townspeople: a net of squares, and for each goal an arrow in every square that leads there
export const NET = { S: 0.5, X: -186, Y: -176, W: 606, H: 748 }, STEP = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
export function net(notes, goals) {
  const { ground, free } = ways(notes), { S, X, Y, W, H } = NET, z = new Float32Array(W * H).fill(NaN), tight = new Uint8Array(W * H), at = (x, y) => Math.round((y - Y) / S) * W + Math.round((x - X) / S), todo = [at(0, 0)]; z[todo[0]] = ground(0, 0, 1);
  while (todo.length) { const c = todo.pop(), i = c % W, j = (c - i) / W; for (let d = 0; d < 8; d += 2) { const a = i + STEP[d][0], b = j + STEP[d][1]; if (a < 1 || b < 1 || a >= W - 1 || b >= H - 1) continue; const q = b * W + a; if (!Number.isNaN(z[q])) continue; const x = X + a * S, y = Y + b * S; if (free(x, y, z[c])) { const g = ground(x, y, z[c]); if (g > 7) continue; z[q] = g; todo.push(q); } } }
  for (let c = W; c < W * H - W; c++) if (!Number.isNaN(z[c])) { let n = 0; for (const [a, b] of STEP) if (Number.isNaN(z[c + b * W + a])) n++; tight[c] = n ? 3 : 1; } for (let c = W; c < W * H - W; c++) if (tight[c] === 1) for (const [a, b] of STEP) if (tight[c + b * W + a] === 3) { tight[c] = 2; break; }
  const out = []; for (const g of goals) {
    let s = -1, near = 9; const c0 = at(g.at[0], g.at[1]); for (let b = -8; b <= 8; b++) for (let a = -8; a <= 8; a++) { const c = c0 + b * W + a, l = Math.hypot(a, b) * (g.in ? 1 : 1); if (l < near && Math.abs(z[c] - (g.at[2] ?? z[c])) < 0.7) { near = l; s = c; } } if (s < 0) continue;
    const way = new Uint8Array(W * H).fill(255), cost = new Int32Array(W * H).fill(1e9), ring = Array.from({ length: 64 }, () => []); cost[s] = 0; way[s] = 8; ring[0].push(s); let left = 1;
    for (let t = 0; left; t++) { const r = ring[t & 63]; while (r.length) { const c = r.pop(); left--; if (cost[c] !== t) continue; for (let d = 0; d < 8; d++) { const [a, b] = STEP[d], q = c + b * W + a; if (!tight[q] || Math.abs(z[q] - z[c]) > 0.62) continue; if (d & 1 && (!tight[c + a] || !tight[c + b * W])) continue; const n = t + (d & 1 ? 14 : 10) * tight[q]; if (n < cost[q]) { cost[q] = n; way[q] = d ^ 4; ring[n & 63].push(q); left++; } } } }
    out.push({ at: [X + (s % W) * S, Y + Math.floor(s / W) * S, z[s]], in: g.in, way });
  }
  return { z, goals: out };
}
