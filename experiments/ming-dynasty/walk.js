// Feet: floors, stairs and walls for one walker. No jumping; one steps up what is low enough and stops at the rest.
import { walls, floors, voids } from './kit.js';
import { land } from './places.js';
const STEP = 0.52, TALL = 1.7, CELL = 4, grids = [new Map(), new Map(), new Map()];
const box = c => [Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1]))];
const file = (g, c, v, r = 0) => { const b = box(c); for (let i = Math.floor((b[0] - r) / CELL); i <= Math.floor((b[2] + r) / CELL); i++) for (let j = Math.floor((b[1] - r) / CELL); j <= Math.floor((b[3] + r) / CELL); j++) { const k = i * 4096 + j; g.has(k) ? g.get(k).push(v) : g.set(k, [v]); } };
const near = (g, x, y) => g.get(Math.floor(x / CELL) * 4096 + Math.floor(y / CELL)) || [];
/** is a point inside a four-cornered area, whichever way it turns */
export function within(c, x, y) { let s = 0; for (let e = 0; e < 4; e++) { const a = c[e], b = c[(e + 1) & 3], q = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (Math.abs(q) < 1e-7) continue; if (!s) s = Math.sign(q); else if (q * s < 0) return false; } return true; }
export function lay() { for (const g of grids) g.clear(); for (const w of walls) file(grids[0], w.c, w, 0.4); for (const f of floors) file(grids[1], f.c, f); for (const v of voids) file(grids[2], v, v); }
const levelOf = (f, x, y) => { const [a, b, , d] = f.c, ux = b[0] - a[0], uy = b[1] - a[1], vx = d[0] - a[0], vy = d[1] - a[1], D = ux * vy - uy * vx || 1, px = x - a[0], py = y - a[1], s = (px * vy - py * vx) / D, t = (ux * py - uy * px) / D; return f.z[0] + (f.z[1] - f.z[0]) * s + (f.z[3] - f.z[0]) * t; };
/** the highest ground that feet at height z can stand on, or null over water */
export function ground(x, y, z) { let best = null; for (const f of near(grids[1], x, y)) if (within(f.c, x, y)) { const h = levelOf(f, x, y); if (h <= z + STEP && (best === null || h > best)) best = h; } let open = true; for (const v of near(grids[2], x, y)) if (within(v, x, y)) { open = false; break; } if (open) { const h = land(x, y); if (h <= z + STEP && (best === null || h > best)) best = h; } return best; }
function distance(c, x, y) { if (within(c, x, y)) return 0; let d = 1e9; for (let e = 0; e < 4; e++) { const a = c[e], b = c[(e + 1) & 3], ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy || 1))); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t)); } return d; }
export const blocked = (x, y, z, r = 0.27) => { for (const w of near(grids[0], x, y)) if (z + STEP < w.z1 && z + TALL > w.z0 && distance(w.c, x, y) < r) return w; return null; };
const free = (x, y, z) => { if (x < -92 || x > 92 || y < -78 || y > 143) return null; const g = ground(x, y, z); if (g === null || g < z - 1.1 || blocked(x, y, g)) return null; return g; };
/** one small step; slides along walls. Gives back the new [x, y, z of the feet] */
export function step(x, y, z, dx, dy) { const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.12)); dx /= n; dy /= n; for (let i = 0; i < n; i++) { let g = free(x + dx, y + dy, z); if (g !== null) { x += dx; y += dy; z = g; continue; } const l = Math.hypot(dx, dy); let moved = false; for (const a of [0.45, -0.45, 0.9, -0.9, 1.3, -1.3]) { const c = Math.cos(a), s = Math.sin(a), ex = (dx * c - dy * s) * c, ey = (dx * s + dy * c) * c; g = free(x + ex, y + ey, z); if (g !== null) { x += ex; y += ey; z = g; moved = true; break; } } if (!moved || !l) break; } return [x, y, z]; }
