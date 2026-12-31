// Where feet can go: floors, steps, ground, and what stops them. Used by the page, by the people, and by the walking test.
const CELL = 4, key = (i, j) => i * 4096 + j;
export function ways(notes, land) {
  const F = new Map(), S = new Map(), put = (M, list) => { for (const o of list) { const r = [Math.abs(o.w * o.c) + Math.abs(o.d * o.s) + .4, Math.abs(o.w * o.s) + Math.abs(o.d * o.c) + .4]; for (let i = Math.floor((o.x - r[0]) / CELL); i <= Math.floor((o.x + r[0]) / CELL); i++) for (let j = Math.floor((o.y - r[1]) / CELL); j <= Math.floor((o.y + r[1]) / CELL); j++) { const k = key(i + 99, j + 99); M.has(k) ? M.get(k).push(o) : M.set(k, [o]); } } }; put(F, notes.floors); put(S, notes.stops);
  const near = (M, x, y) => M.get(key(Math.floor(x / CELL) + 99, Math.floor(y / CELL) + 99)) || [], local = (o, x, y) => { const dx = x - o.x, dy = y - o.y; return [dx * o.c + dy * o.s, -dx * o.s + dy * o.c]; };
  /** the height under someone whose feet are at z, or null when there is only water or a fall */
  const under = (x, y, z, up = .42, down = .62) => { let best = land(x, y); if (best !== null && best > z + up) best = null; for (const o of near(F, x, y)) { const [a, b] = local(o, x, y); if (Math.abs(a) > o.w || Math.abs(b) > o.d) continue; const h = o.z0 + (o.z1 - o.z0) * (b / o.d + 1) / 2; if (h <= z + up && (best === null || h > best)) best = h; } return best !== null && best < z - down ? null : best; };
  const free = (x, y, z, r = .27) => { for (const o of near(S, x, y)) { if (o.z1 < z + .43 || o.z0 > z + 1.6) continue; const [a, b] = local(o, x, y), dx = Math.max(0, Math.abs(a) - o.w), dy = Math.max(0, Math.abs(b) - o.d); if (dx * dx + dy * dy < r * r) return false; } return true; };
  /** one step from (x, y, z): the new place, or null */
  const go = (x, y, z, nx, ny, r) => { const h = under(nx, ny, z); return h !== null && free(nx, ny, h, r) ? [nx, ny, h] : null; };
  const inside = (x, y, z) => notes.rooms.find(o => { const [a, b] = local(o, x, y); return Math.abs(a) < o.w && Math.abs(b) < o.d && z > o.z0 - .4 && z < o.z1; });
  return { under, free, go, inside, local };
}
