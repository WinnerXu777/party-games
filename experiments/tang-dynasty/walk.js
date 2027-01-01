// Tang city: walking. The floors and bars were noted down by the parts themselves (kit.js), so every door that looks open is open.
import { WALK } from './kit.js';
import { BOUNDS, WET } from './city.js';
const CELL = 5, floors = new Map(), bars = new Map(), key = (i, j) => i * 4096 + j, none = [];
const put = (map, b, v) => { for (let i = Math.floor(b[0] / CELL); i <= Math.floor(b[3] / CELL); i++) for (let j = Math.floor(b[1] / CELL); j <= Math.floor(b[4] / CELL); j++) { const k = key(i, j); if (!map.has(k)) map.set(k, []); map.get(k).push(v); } };
export function prepare() { for (const f of WALK.floors) put(floors, f.s, f); for (const b of WALK.bars) put(bars, b, b); }
const at = (map, x, y) => map.get(key(Math.floor(x / CELL), Math.floor(y / CELL))) || none, R = 0.27, UP = 0.52, HEAD = 1.72;
const high = (f, x, y) => (f.axis < 0 ? f.a : f.a + (f.b - f.a) * ((f.axis ? y : x) - f.s[f.axis]) / Math.max(0.01, f.s[f.axis + 3] - f.s[f.axis]));
/** the floor under a point for feet at height z, or null if one cannot stand there */
export function floorAt(x, y, z) {
  if (x < BOUNDS[0] || x > BOUNDS[2] || y < BOUNDS[1] || y > BOUNDS[3]) return null; let best = WET.some(w => typeof w === 'function' ? w(x, y) : x > w[0] && x < w[2] && y > w[1] && y < w[3]) ? -99 : 0; if (z < best - UP) best = -99;
  for (const f of at(floors, x, y)) { if (x < f.s[0] || x > f.s[3] || y < f.s[1] || y > f.s[4]) continue; const h = high(f, x, y); if (h <= z + UP) { if (h > best) best = h; } else if (h < z + HEAD || f.full) return null; } return best < z - 1.3 ? null : best;
}
export function free(x, y, z) { for (let i = -1; i <= 1; i += 2) for (let j = -1; j <= 1; j += 2) for (const b of at(bars, x + i * R, y + j * R)) if (x > b[0] - R && x < b[3] + R && y > b[1] - R && y < b[4] + R && b[5] > z + UP && b[2] < z + HEAD) return false; return true; }
/** one step of the feet; gives back where they end */
export function go([x, y, z], dx, dy) { const tryTo = (a, b) => { const h = floorAt(a, b, z); return h !== null && free(a, b, h) ? [a, b, h] : null; }; return tryTo(x + dx, y + dy) || (Math.abs(dx) > 1e-5 && tryTo(x + dx, y)) || (Math.abs(dy) > 1e-5 && tryTo(x, y + dy)) || [x, y, z]; }
export const inside = (x, y, z) => WALK.rooms.some(r => r[6] < 0.7 && x > r[0] && x < r[3] && y > r[1] && y < r[4] && z > r[2] && z < r[5]);
