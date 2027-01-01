// Walking: floors and stairs to stand on, walls that stop you, and which room you are in.
import { clamp } from './kit.js';
export function walker({ floors, blocks, rooms, land, edge }) {
  const C = 4, grid = (list) => { const m = new Map(); for (const b of list) for (let i = Math.floor(b.x0 / C); i <= Math.floor(b.x1 / C); i++) for (let j = Math.floor(b.y0 / C); j <= Math.floor(b.y1 / C); j++) { const k = i * 4096 + j; let a = m.get(k); if (!a) m.set(k, a = []); a.push(b); } return (x, y) => m.get(Math.floor(x / C) * 4096 + Math.floor(y / C)) || []; };
  const F = grid(floors), B = grid(blocks.map(b => ({ ...b, x0: b.x0 - .5, y0: b.y0 - .5, x1: b.x1 + .5, y1: b.y1 + .5, b }))), STEP = .5, R = .26;
  const heightOf = (f, x, y) => f.z0 === f.z1 ? f.z0 : f.z0 + (f.z1 - f.z0) * clamp(f.axis === 'x' ? (x - f.x0) / (f.x1 - f.x0) : (y - f.y0) / (f.y1 - f.y0));
  /** the highest thing to stand on at x, y that feet at z can reach; null: water or nothing */
  function under(x, y, z) { const g = land(x, y); let h = g > -.5 && g <= z + STEP + .3 ? g : -99; for (const f of F(x, y)) if (x >= f.x0 - .01 && x <= f.x1 + .01 && y >= f.y0 - .01 && y <= f.y1 + .01) { const t = heightOf(f, x, y); if (t <= z + STEP && t > h) h = t; } return h < -50 ? null : h; }
  const hit = (x, y, z) => { for (const { b } of B(x, y)) if (x > b.x0 - R && x < b.x1 + R && y > b.y0 - R && y < b.y1 + R && z + STEP < b.z1 && z + 1.6 > b.z0) return true; return z > 5 ? Math.abs(x) > edge.x + 2.4 || y < edge.s || y > edge.n + 1 : Math.abs(x) > edge.x || y < edge.s || y > edge.n; };
  const me = { x: 0, y: 0, z: 0, up: 0 };
  function put(x, y, z = 0) { me.x = x; me.y = y; me.z = under(x, y, z + .6) ?? z; me.up = 0; }
  const free = (x, y, z) => !hit(x, y, z) && under(x, y, z) !== null;
  function go(dx, dy, dt) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / .12)); let moved = false; const stuck = hit(me.x, me.y, me.z);
    for (let i = 0; i < n; i++) { const X = me.x + dx / n, Y = me.y + dy / n, ok = (x, y) => (stuck || !hit(x, y, me.z)) && under(x, y, me.z) !== null; if (ok(X, Y)) { me.x = X; me.y = Y; moved = true; } else if (ok(X, me.y)) { me.x = X; moved = true; } else if (ok(me.x, Y)) { me.y = Y; moved = true; } else break; const h = under(me.x, me.y, me.z); if (h !== null && h > me.z) me.z = h; }
    const h = under(me.x, me.y, me.z); if (h !== null && h < me.z - .001) { const fall = me.z - h; if (fall < .55) me.z = h; else { me.up += 9.8 * dt; me.z = Math.max(h, me.z - me.up * dt); } } else me.up = 0; return moved;
  }
  /** the room at x, y, z (feet) and how deep one is in it, 0..1 */
  function where(x, y, z) { let best = null, deep = 0; for (const r of rooms) if (x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1 && z > r.z0 - .6 && z < r.z1 - .3) { const d = clamp(Math.min(x - r.x0, r.x1 - x, y - r.y0, r.y1 - y) / 1.1); if (!best || (r.x1 - r.x0) * (r.y1 - r.y0) < (best.x1 - best.x0) * (best.y1 - best.y0)) { best = r; deep = d; } } return [best, deep]; }
  return { me, put, go, under, hit, free, where, rooms, heightOf };
}
