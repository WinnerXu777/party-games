// Where one can stand in a city that is given as walls and floors (for tests, and for the plain town).
// wall: [x0, y0, x1, y1, from, to]; floor: [x0, y0, x1, y1, a, b, c], height a + b x + c y. The same rule as in the Song city.
export function standing({ walls, floors, river = null }) {
  const G = 6, wc = new Map(), fc = new Map(), key = (x, y) => Math.floor(x / G) * 4096 + Math.floor(y / G), put = (b, m) => { for (let i = Math.floor((b[0] - 0.4) / G); i <= Math.floor((b[2] + 0.4) / G); i++) for (let j = Math.floor((b[1] - 0.4) / G); j <= Math.floor((b[3] + 0.4) / G); j++) { const k = i * 4096 + j; if (!m.has(k)) m.set(k, []); m.get(k).push(b); } };
  for (const w of walls) put([w[0], w[1], w[2], w[3], w[4] ?? -1e9, w[5] ?? 1e9], wc); for (const f of floors) put(f, fc);
  return { ground(x, y, z) { let h = river && y > river[0] && y < river[1] ? -9 : 0; for (const f of fc.get(key(x, y)) || []) if (x >= f[0] && x <= f[2] && y >= f[1] && y <= f[3]) { const v = f[4] + f[5] * x + f[6] * y; if (v <= z + 0.62 && v > h) h = v; } return h; },
    free(x, y, z, r = 0.24) { for (const w of wc.get(key(x, y)) || []) if (x > w[0] - r && x < w[2] + r && y > w[1] - r && y < w[3] + r && w[4] < z + 1.5 && w[5] > z + 0.5) return false; return true; } };
}
