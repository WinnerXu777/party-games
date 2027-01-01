// The Ming city's own drawing tools. Everything in the city is made from the few shapes in this file.
// Metres. x along a front, y inwards, z up; a front stands at y = 0 and looks to -y. In the city x is east and y is north.

// ---- numbers
let q = 1;
export const seed = n => { q = Math.imul(n | 0, 0x9e3779b1) ^ 0x5bd1e995; for (let i = 0; i < 4; i++) rnd(); };
export function rnd() { q = q + 0x6d2b79f5 | 0; let t = Math.imul(q ^ q >>> 15, 1 | q); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
/** what happens inside uses up exactly one random number, however much it asks for: so the plain version of the city for the distance stays the same city */
export function steady(make) { const s = q; try { return make(); } finally { q = s; rnd(); } }
export const U = (a = 0, b = 1) => a + (b - a) * rnd(), pick = a => a[Math.floor(rnd() * a.length)];
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lat = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 0x5f3759df); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 2147483648 - 1; };
/** soft noise in space, -1 to 1 */
export function noise(x, y, z = 0) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c); return mix(mix(mix(lat(i, j, k), lat(i + 1, j, k), a), mix(lat(i, j + 1, k), lat(i + 1, j + 1, k), a), b), mix(mix(lat(i, j, k + 1), lat(i + 1, j, k + 1), a), mix(lat(i, j + 1, k + 1), lat(i + 1, j + 1, k + 1), a), b), c); }
export const fbm = (x, y, z = 0, n = 4) => { let s = 0, k = 1; for (let i = 0; i < n; i++, x *= 2.03, y *= 2.03, z *= 2.03, k *= 0.5) s += k * noise(x, y, z + i * 7.3); return s; };

// ---- where the thing that is being made stands. Places stand inside places
const ONE = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], x: 0, y: 0, z: 0, flip: false };
let T = ONE, shade = 1, inside = false;
export const at = (x, y, z) => [T.x + T.m[0] * x + T.m[1] * y + T.m[2] * z, T.y + T.m[3] * x + T.m[4] * y + T.m[5] * z, T.z + T.m[6] * x + T.m[7] * y + T.m[8] * z];
/** makes something at a place; turn: to the left, in radians; tilt: forward; scale: a number or three; mirror: left for right */
export function put([x, y, z = 0], { turn = 0, tilt = 0, scale = 1, mirror = false } = {}, make) {
  const was = T, [sx, sy, sz] = scale.length ? scale : [scale, scale, scale], c = Math.cos(turn), s = Math.sin(turn), C = Math.cos(tilt), S = Math.sin(tilt), X = mirror ? -sx : sx;
  const r = [c * X, -s * C * sy, s * S * sz, s * X, c * C * sy, -c * S * sz, 0, S * sy, C * sz], a = T.m, m = new Array(9), p = at(x, y, z);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m[i * 3 + j] = a[i * 3] * r[j] + a[i * 3 + 1] * r[3 + j] + a[i * 3 + 2] * r[6 + j];
  T = { m, x: p[0], y: p[1], z: p[2], flip: T.flip !== mirror }; try { return make(); } finally { T = was; }
}
/** a place under a roof, where the open sky no longer counts: light says how much of it still gets in */
export function indoors(light, make) { const a = shade, b = inside; shade = light; inside = true; try { return make(); } finally { shade = a; inside = b; } }

// ---- shapes grow here, one for each material and layer. The layer 'fine' is only drawn close by
class Shape {
  constructor() { this.over = null; this.h = []; this.n = 0; this.room = 256; this.p = new Float32Array(768); this.d = new Float32Array(768); this.t = new Float32Array(512); this.c = new Float32Array(1024); this.f = []; }
  add(x, y, z, nx, ny, nz, u, v, c, a) {
    if (this.over) c = this.over;
    if (this.n === this.room) { this.room *= 2; for (const k of 'pdtc') { const b = new Float32Array(this[k].length * 2); b.set(this[k]); this[k] = b; } }
    const i = this.n++, m = T.m; let j = i * 3;
    this.p[j] = T.x + m[0] * x + m[1] * y + m[2] * z; this.p[j + 1] = T.y + m[3] * x + m[4] * y + m[5] * z; this.p[j + 2] = T.z + m[6] * x + m[7] * y + m[8] * z;
    const a0 = m[0] * nx + m[1] * ny + m[2] * nz, a1 = m[3] * nx + m[4] * ny + m[5] * nz, a2 = m[6] * nx + m[7] * ny + m[8] * nz, l = Math.hypot(a0, a1, a2) || 1; this.d[j] = a0 / l; this.d[j + 1] = a1 / l; this.d[j + 2] = a2 / l;
    this.t[i * 2] = u; this.t[i * 2 + 1] = v; j = i * 4; this.c[j] = c[0]; this.c[j + 1] = c[1]; this.c[j + 2] = c[2]; a *= shade; this.c[j + 3] = inside ? -a : a; return i;
  }
  tri(a, b, c) { this.h.push(home); T.flip ? this.f.push(a, c, b) : this.f.push(a, b, c); }
  /** four corners, turning to the left when seen from the front */
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
}
let out = null, layer = 'main', unitName = '', home = -1;
/** the city is drawn in squares of TILE metres: close by with everything, further off in a plain version made by a second run with coarse = true. A building belongs to one square as a whole */
export const TILE = 32, tileOf = (x, y) => (Math.floor(x / TILE) + 64) * 128 + Math.floor(y / TILE) + 64;
export let coarse = false;
/** a thing that must not be cut in two between the squares */
export function whole(make) { if (home >= 0) return make(); home = tileOf(T.x, T.y); try { return make(); } finally { home = -1; } }
/** one building: its small things and its furniture are shown and hidden by themselves */
export function building(name, x0, x1, y0, y1, make) { const was = unitName, old = home, c = [at(x0, y0, 0), at(x1, y0, 0), at(x1, y1, 0), at(x0, y1, 0)]; unitName = name; home = tileOf((c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2); if (!coarse) units[name] = [Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1]))]; try { return make(); } finally { unitName = was; home = old; } }
export const units = {};
// in the plain version many stuffs become few: [stuff, colour that takes the place of its own]
const WOODY = c => ['paint', c], FAR_STUFF = { lacquer: WOODY(), timber: WOODY(), plank: WOODY(), bark: WOODY(), weave: WOODY(), cloth0: WOODY(), silk: WOODY(), glazeware: WOODY(), porcelain: WOODY([0.5, 0.55, 0.65]), bronze: WOODY([0.16, 0.13, 0.07]), gold: WOODY([0.8, 0.5, 0.15]), goldLeaf: WOODY([0.8, 0.5, 0.15]), silver: WOODY([0.6, 0.6, 0.58]), iron: WOODY([0.09, 0.09, 0.09]), dark: WOODY([0.022, 0.018, 0.015]), beam: WOODY([0.05, 0.17, 0.17]), scrolls: WOODY([0.5, 0.42, 0.3]), relief: ['marble'], relief2: ['marble'], paneLit: ['lantern'], flame: ['lantern', [1, 0.6, 0.2]], ember: ['lantern', [1, 0.3, 0.06]] };
export const farColours = {}; // a flag's cloth, by its word; art.js fills this in
export const shape = mat => { let over = null; if (coarse) { const i = mat.indexOf(':'), f = i > 0 ? WOODY(mat.startsWith('flag') ? farColours[mat.slice(i + 1)] || [0.4, 0.2, 0.12] : [0.05, 0.035, 0.03]) : FAR_STUFF[mat]; if (f) { mat = f[0]; over = f[1] || null; } } const s = (out[layer] ||= {})[mat] ||= new Shape(); s.over = over; return s; };
/** small things that nobody sees from far away */
export function fine(make) { return steady(() => coarse ? undefined : make()); }
/** furniture and goods: only drawn when one stands near the building */
export function furnish(make) { return steady(() => { if (coarse) return; const was = layer; layer = 'in#' + unitName; try { return make(); } finally { layer = was; } }); }
/** runs make and gives back { main, in#building }, each a set of shapes by material. plain: the version for the distance, which notes nothing down */
export function collect(n, make, plain = false) { const was = [out, layer, coarse]; out = {}; layer = 'main'; coarse = plain; seed(n); try { make(); return out; } finally { [out, layer, coarse] = was; } }

// ---- what the city notes down while it is made: how high things stand (for the light of the sky), lamps, smoke, and where one cannot walk
export const FIELD = { n: 800, step: 0.5, x0: -200, y0: -140, h: null };
export const lamps = [], smokes = [], walls = [], flags = [], floors = [], voids = [], rooms = [], folk = [];
export const forget = () => { FIELD.h = new Float32Array(FIELD.n * FIELD.n).fill(-2); for (const l of [lamps, smokes, walls, flags, floors, voids, rooms, folk]) l.length = 0; };
/** somebody stands, sits or works here. turn: which way they look, to the left from -y; more: { seat: height of a seat, tall, back: true for one behind a counter }. Uses no random numbers, so the city stays as it is */
export function person(who, x, y, z = 0, turn = 0, pose = 'stand', more = {}) { if (coarse) return; const a = at(x, y, z), b = at(x + Math.sin(turn), y - Math.cos(turn), z); folk.push({ who, at: a, turn: Math.atan2(b[0] - a[0], a[1] - b[1]), pose, inside, unit: unitName, ...more }); }
/** yes or no for this very place, always the same: p: how often yes */
export function here(p, k = 0) { const a = at(k * 0.37, k * 0.61, 0); return Math.abs(Math.sin(a[0] * 12.9898 + a[1] * 78.233 + a[2] * 37.719) * 43758.5453) % 1 < p; }
/** a body that holds back the light of the sky. stop: nobody walks through it either */
export function solid(x0, x1, y0, y1, z, stop = true) {
  if (coarse) return;
  const c = [at(x0, y0, z), at(x1, y0, z), at(x1, y1, z), at(x0, y1, z)], top = c[0][2], b = [Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1]))], s = FIELD.step, n = FIELD.n;
  const inner = (x, y) => { let o = 0; for (let i = 0; i < 4; i++) { const a = c[i], e = c[(i + 1) % 4], k = (e[0] - a[0]) * (y - a[1]) - (e[1] - a[1]) * (x - a[0]); if (Math.abs(k) > 1e-6) o |= k > 0 ? 1 : 2; } return o !== 3; };
  for (let j = Math.max(0, Math.floor((b[1] - FIELD.y0) / s)); j <= Math.min(n - 1, (b[3] - FIELD.y0) / s); j++) for (let i = Math.max(0, Math.floor((b[0] - FIELD.x0) / s)); i <= Math.min(n - 1, (b[2] - FIELD.x0) / s); i++) if (inner(FIELD.x0 + (i + 0.5) * s, FIELD.y0 + (j + 0.5) * s)) FIELD.h[j * n + i] = Math.max(FIELD.h[j * n + i], top);
  if (stop) walls.push({ c: c.map(p => [p[0], p[1]]), z0: T.z - 1, z1: top });
}
const four = (x0, x1, y0, y1) => [at(x0, y0, 0), at(x1, y0, 0), at(x1, y1, 0), at(x0, y1, 0)].map(p => [p[0], p[1]]);
/** something one cannot walk through, from z0 to z1 over the ground of this place */
export const stop = (x0, x1, y0, y1, z0 = -0.5, z1 = 2.4) => coarse || walls.push({ c: four(x0, x1, y0, y1), z0: at(0, 0, z0)[2], z1: at(0, 0, z1)[2] });
/** something one can stand on. za: its height at y0 (or at x0 when along is 'x'), zb: at the other end */
export const floor = (x0, x1, y0, y1, za, zb = za, along = 'y') => { if (coarse) return; const A = at(0, 0, za)[2], B = at(0, 0, zb)[2]; floors.push({ c: four(x0, x1, y0, y1), z: along === 'y' ? [A, A, B, B] : [A, B, B, A] }); };
/** ground that carries nobody: water */
export const hole = (x0, x1, y0, y1) => coarse || voids.push(four(x0, x1, y0, y1));
let box4 = null;
/** a closed room: its lamps shine only inside, and the eye gets used to its light */
export function chamber(x0, x1, y0, y1, z0, z1, make) { const was = box4; box4 = four(x0, x1, y0, y1); if (!coarse) rooms.push({ c: box4, z0: at(0, 0, z0)[2], z1: at(0, 0, z1)[2] }); try { return make(); } finally { box4 = was; } }
export const lamp = (x, y, z, { tint = [1, 0.56, 0.22], power = 1, reach = 5, halo = 1 } = {}) => coarse || lamps.push({ at: at(x, y, z), tint, power, reach, halo, clip: box4 });
export const smoke = (x, y, z, size = 1) => coarse || smokes.push({ at: at(x, y, z), size });
const RING = Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.6283), Math.sin(i * 0.6283)]), FAR = [0.7, 1.6, 3.2, 6, 11];
/** how much of the sky a point sees over the roofs around it */
export function sky(x, y, z, nx, ny, nz) {
  const { n, step, x0, y0, h } = FIELD, px = x + nx * 0.6, py = y + ny * 0.6, pz = z + nz * 0.1 + 0.05; let sum = 0, all = 0;
  for (const [a, b] of RING) { const w = 0.5 * Math.max(0, nz) + 0.35 + 0.65 * Math.max(0, a * nx + b * ny) - 0.35 * Math.max(0, -(a * nx + b * ny)); if (w <= 0) continue; let k = 0; for (const d of FAR) { const i = (px + a * d - x0) / step | 0, j = (py + b * d - y0) / step | 0; if (i < 0 || j < 0 || i >= n || j >= n) break; const e = h[j * n + i] - pz; if (e > 0) { const t = e / Math.hypot(e, d); if (t > k) k = t; } } sum += w * (1 - k * k * 0.92); all += w; }
  return (all ? sum / all : 1) * (0.62 + 0.38 * clamp(nz * 0.7 + 0.75));
}

// ---- the few shapes
const WOOD = new Set(['timber', 'plank', 'paint', 'lacquer', 'bark']);
const three = t => t.length ? t : [t, t, t];
/** a box with softened edges. c: its middle, s: its size, soft: how round. skip: sides nobody sees, as 'z-' */
export function box(mat, c, s, { tint = 1, soft = 0.012, ao = 1, skip = '', turn = 0, tilt = 0, low = 1, vary = 0.07 } = {}) {
  if (turn || tilt) return put(c, { turn, tilt }, () => box(mat, [0, 0, 0], s, { tint, soft, ao, skip, low, vary }));
  const m = shape(mat), k = 1 + U(-vary, vary), col = three(tint).map(v => v * k), h = [s[0] / 2, s[1] / 2, s[2] / 2], r = Math.min(soft, h[0] * 0.8, h[1] * 0.8, h[2] * 0.8, coarse ? 0 : 9), wood = WOOD.has(mat), L = s[0] >= s[1] && s[0] >= s[2] ? 0 : s[1] >= s[2] ? 1 : 2, ou = wood ? U(0, 7) : 0, ov = wood ? U(0, 7) : 0, v = {};
  if (coarse) { const [a, b, c2] = [...s].sort((p, e) => e - p); if (a < 0.3 || b < 0.07 && a < 1.5 || c2 < 0.03 && b < 0.12) return; }
  for (let d = 0; d < 3; d++) { const [a, b] = d === 0 ? [1, 2] : d === 1 ? [0, 2] : [0, 1]; for (const e of [-1, 1]) for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const p = [0, 0, 0], n = [0, 0, 0]; p[d] = e * h[d]; p[a] = i * (h[a] - r); p[b] = j * (h[b] - r); n[d] = e; const w = [p[0] + c[0], p[1] + c[1], p[2] + c[2]];
    let t; if (wood) { const g = d === L ? a : L, o = d === L ? b : 3 - d - L; t = [p[o] + ou, p[g] + ov]; } else t = d === 2 ? [w[0], w[1]] : [d === 0 ? w[1] : w[0], w[2]];
    v[`${d}${e}${i}${j}`] = m.add(w[0], w[1], w[2], n[0], n[1], n[2], t[0], t[1], col, ao * (p[2] < 0 ? low : 1) * (d === 2 && e < 0 ? 0.6 : 1));
  } }
  const V = (d, x, y, z) => { const p = [x, y, z], e = p[d], [a, b] = d === 0 ? [y, z] : d === 1 ? [x, z] : [x, y]; return v[`${d}${e}${a}${b}`]; }, no = (d, e) => skip.includes('xyz'[d] + (e > 0 ? '+' : '-'));
  if (!no(0, 1)) m.quad(V(0, 1, -1, -1), V(0, 1, 1, -1), V(0, 1, 1, 1), V(0, 1, -1, 1)); if (!no(0, -1)) m.quad(V(0, -1, 1, -1), V(0, -1, -1, -1), V(0, -1, -1, 1), V(0, -1, 1, 1));
  if (!no(1, -1)) m.quad(V(1, -1, -1, -1), V(1, 1, -1, -1), V(1, 1, -1, 1), V(1, -1, -1, 1)); if (!no(1, 1)) m.quad(V(1, 1, 1, -1), V(1, -1, 1, -1), V(1, -1, 1, 1), V(1, 1, 1, 1));
  if (!no(2, 1)) m.quad(V(2, -1, -1, 1), V(2, 1, -1, 1), V(2, 1, 1, 1), V(2, -1, 1, 1)); if (!no(2, -1)) m.quad(V(2, -1, 1, -1), V(2, 1, 1, -1), V(2, 1, -1, -1), V(2, -1, -1, -1));
  if (r < 0.004 || coarse) return;
  for (const x of [-1, 1]) for (const y of [-1, 1]) if (!no(0, x) && !no(1, y)) { const f = x * y < 0; const a = V(0, x, y, -1), b = V(0, x, y, 1), c1 = V(1, x, y, 1), d = V(1, x, y, -1); f ? m.quad(d, a, b, c1) : m.quad(a, d, c1, b); }
  for (const x of [-1, 1]) for (const z of [-1, 1]) if (!no(0, x) && !no(2, z)) { const f = x * z > 0; const a = V(0, x, -1, z), b = V(0, x, 1, z), c1 = V(2, x, 1, z), d = V(2, x, -1, z); f ? m.quad(a, b, c1, d) : m.quad(b, a, d, c1); }
  for (const y of [-1, 1]) for (const z of [-1, 1]) if (!no(1, y) && !no(2, z)) { const f = y * z < 0; const a = V(1, -1, y, z), b = V(1, 1, y, z), c1 = V(2, 1, y, z), d = V(2, -1, y, z); f ? m.quad(a, b, c1, d) : m.quad(b, a, d, c1); }
}
/** a timber from a to b */
export function bar(mat, a, b, w, h = w, o = {}) { const d = sub(b, a), l = Math.hypot(...d), g = Math.hypot(d[0], d[1]); put([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], { turn: g > 1e-4 ? Math.atan2(-d[0], d[1]) : 0, tilt: Math.atan2(d[2], g) }, () => box(mat, [0, 0, 0], [w, l, h], o)); }
/** any surface: P(a, b) for a and b from 0 to 1. Its front looks to where a x b points. shade(a, b): how open it lies */
export function sheet(mat, P, na, nb, { uv = null, tint = 1, ao = null, both = false, back = false } = {}) {
  if (coarse) { const a = P(0, 0), b = P(1, 1), c = P(1, 0), d = P(0, 1), l = Math.max(Math.hypot(...sub(b, a)), Math.hypot(...sub(d, c)), Math.hypot(...sub(P(0.5, 0.5), a))); if (l < 0.35) return; if (l < 5) { na = Math.min(na, l < 1.5 ? 4 : 6); nb = Math.min(nb, l < 1.5 ? 3 : 5); } }
  const m = shape(mat), fixed = typeof tint === 'function' ? null : three(tint), G = []; for (let i = 0; i <= na; i++) { const r = []; for (let j = 0; j <= nb; j++) r.push(P(i / na, j / nb)); G.push(r); }
  for (const s of both ? [1, -1] : [back ? -1 : 1]) { const first = m.n; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) {
    const p = G[i][j]; let da = sub(G[Math.min(na, i + 1)][j], G[Math.max(0, i - 1)][j]), db = sub(G[i][Math.min(nb, j + 1)], G[i][Math.max(0, j - 1)]); if (Math.hypot(...da) < 1e-6) da = sub(G[Math.min(na, i + 1)][j ? j - 1 : 1], G[Math.max(0, i - 1)][j ? j - 1 : 1]); if (Math.hypot(...db) < 1e-6) db = sub(G[i ? i - 1 : 1][Math.min(nb, j + 1)], G[i ? i - 1 : 1][Math.max(0, j - 1)]);
    const n = unit(cross(da, db)), t = uv ? uv(i / na, j / nb, p) : [p[0], p[2]]; m.add(p[0], p[1], p[2], n[0] * s, n[1] * s, n[2] * s, t[0], t[1], fixed || three(tint(i / na, j / nb, p)), ao ? ao(i / na, j / nb, p) : 1);
  } for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const k = first + i * (nb + 1) + j; s > 0 ? m.quad(k, k + nb + 1, k + nb + 2, k + 1) : m.quad(k, k + 1, k + nb + 2, k + nb + 1); } }
}
/** a line of [radius, height] with soft bends; corners sharper than about 65 degrees stay corners */
const soften = (line, n) => { const d = line.slice(1).map((p, i) => { const l = Math.hypot(p[0] - line[i][0], p[1] - line[i][1]) || 1e-6; return [(p[0] - line[i][0]) / l, (p[1] - line[i][1]) / l, l]; }), out = []; for (let i = 0; i < line.length - 1; i++) { const [a, b] = [line[i], line[i + 1]], e = d[i], at = (p, q) => p && q && p[0] * q[0] + p[1] * q[1] > 0.4 ? [p[0] + q[0], p[1] + q[1]] : null, unit2 = v => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l]; }, s = at(d[i - 1], e), t = at(e, d[i + 1]), A = s ? unit2(s) : e, B = t ? unit2(t) : e; for (let k = 0; k < n; k++) { const f = k / n, h = f * f * (3 - 2 * f), u = f * (1 - f) * (1 - f) * e[2], v = f * f * (f - 1) * e[2]; out.push([Math.max(0, a[0] + (b[0] - a[0]) * h + u * A[0] + v * B[0]), a[1] + (b[1] - a[1]) * h + u * A[1] + v * B[1]]); } } out.push(line.at(-1)); return out; };
const ROUND = { porcelain: [2.4, 3], glazeware: [2.2, 3], bronze: [1.8, 3], gold: [1.6, 2], lantern: [1.8, 3], weave: [1.8, 2], marble: [1.7, 2], lacquer: [1.6, 2], silk: [1.6, 2] };
/** anything turned on a wheel round a standing axis: line = [[radius, height], ...] from below upwards. sides < 9 gives flat sides when flat is set */
export function turned(mat, x, y, z, line, { sides = 12, tint = 1, flat = false, scale = 1, ao = 1, twist = 0 } = {}) {
  const big = coarse && Math.max(line.reduce((s, p) => Math.max(s, p[0]), 0) * 2, Math.abs(line.at(-1)[1] - line[0][1])); if (coarse && !flat) sides = Math.min(sides, big > 3 ? 10 : 6);
  if (!coarse && !flat && ROUND[mat] && line.length > 2 && sides > 4) { const [a, b] = ROUND[mat]; sides = Math.round(sides * a); line = soften(line, b); }
  const m = shape(mat), k = 1 + U(-0.05, 0.05), c = three(tint).map(v => v * k), step = 6.28318 / sides; let len = 0; if (coarse && big < 0.3) return;
  for (let i = 0; i < line.length - 1; i++) {
    const [r0, z0] = line[i], [r1, z1] = line[i + 1], d = Math.hypot(r1 - r0, z1 - z0); if (d < 1e-6) continue; const nr = (z1 - z0) / d, nz = (r0 - r1) / d, a0 = i ? line[i - 1] : null, b1 = line[i + 2];
    const bend = (o, p, e) => { if (!o) return [nr, nz]; const w = Math.hypot(e[0] - p[0], e[1] - p[1]) || 1, n = [(e[1] - p[1]) / w, (p[0] - e[0]) / w]; return n[0] * nr + n[1] * nz > 0.72 ? unit([n[0] + nr, n[1] + nz, 0]) : [nr, nz]; }, na = bend(a0, a0, line[i]), nb = bend(b1, line[i + 1], b1);
    if (flat) for (let j = 0; j < sides; j++) { const g = (j + 0.5) * step + twist, C = Math.cos(g), S = Math.sin(g), w0 = r0 * Math.sin(step / 2), w1 = r1 * Math.sin(step / 2), e0 = r0 * Math.cos(step / 2), e1 = r1 * Math.cos(step / 2), f = (e, w, h, u, v) => m.add(x + C * e - S * w, y + S * e + C * w, z + h, C * nr, S * nr, nz, u, v, c, ao); m.quad(f(e0, -w0, z0, -w0, len), f(e0, w0, z0, w0, len), f(e1, w1, z1, w1, len + d), f(e1, -w1, z1, -w1, len + d)); }
    else { const first = m.n; for (const [r, h, n, v] of [[r0, z0, na, len], [r1, z1, nb, len + d]]) for (let j = 0; j <= sides; j++) { const g = j * step + twist, C = Math.cos(g), S = Math.sin(g); m.add(x + C * r, y + S * r, z + h, C * n[0], S * n[0], n[1], j * step * Math.max(r0, r1) / scale, v / scale, c, ao); } for (let j = 0; j < sides; j++) { const a = first + j; m.quad(a, a + 1, a + sides + 2, a + sides + 1); } }
    len += d;
  }
}
/** a round bar along a line of points; r: a number or a function of the way along */
export function rope(mat, pts, r, { sides = 6, tint = 1, ao = 1, cap = false } = {}) {
  if (coarse) { const w = typeof r === 'function' ? r(0.4) : r; if (w < 0.03) return; sides = Math.min(sides, 4); if (pts.length > 7) pts = pts.filter((p, i) => !(i % 2) || i === pts.length - 1); }
  const m = shape(mat), c = three(tint), R = typeof r === 'function' ? r : () => r, first = m.n; let side = null, len = 0;
  pts.forEach((p, i) => { const d = unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])); side = side ? unit(sub(side, d.map(v => v * (side[0] * d[0] + side[1] * d[1] + side[2] * d[2])))) : unit(cross(Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], d)); const up = cross(d, side), w = R(i / (pts.length - 1)); if (i) len += Math.hypot(...sub(p, pts[i - 1])); for (let j = 0; j <= sides; j++) { const g = j / sides * 6.28318, C = Math.cos(g), S = Math.sin(g), n = [side[0] * C + up[0] * S, side[1] * C + up[1] * S, side[2] * C + up[2] * S]; m.add(p[0] + n[0] * w, p[1] + n[1] * w, p[2] + n[2] * w, n[0], n[1], n[2], j / sides * 6.28 * Math.max(w, 0.05), len, c, ao); } });
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < sides; j++) { const k = first + i * (sides + 1) + j; m.quad(k, k + 1, k + sides + 2, k + sides + 1); }
  if (cap) for (const [i, s] of [[0, -1], [pts.length - 1, 1]]) { const p = pts[i], d = unit(sub(pts[i ? i : 1], pts[i ? i - 1 : 0])).map(v => v * s), o = m.add(...p, ...d, 0, 0, c, ao), k = first + i * (sides + 1); for (let j = 0; j < sides; j++) { const a = m.add(m.p[0], 0, 0, ...d, 0, 0, c, ao), b = m.add(0, 0, 0, ...d, 0, 0, c, ao); for (const [t, e] of [[a, k + j], [b, k + j + 1]]) for (let z = 0; z < 3; z++) m.p[t * 3 + z] = m.p[e * 3 + z]; s > 0 ? m.tri(o, a, b) : m.tri(o, b, a); } }
}
/** a flat standing face from x0 to x1 and z0 to z1 at y, looking to -y, with openings [x0, x1, z0, z1]. top: a number or a function of x */
export function wall(mat, x0, x1, z0, z1, y, { holes = [], tint = 1, cell = 1.6, back = false, eave = 0, foot = 1, shift = 0 } = {}) {
  const line = (a, b, more) => { const s = [a, ...more.filter(v => v > a + 0.01 && v < b - 0.01).sort((p, q) => p - q), b], o = [a]; for (let i = 1; i < s.length; i++) { const n = Math.max(1, Math.ceil((s[i] - s[i - 1]) / cell - 0.01)); for (let k = 1; k <= n; k++) o.push(mix(s[i - 1], s[i], k / n)); } return o; };
  const X = line(x0, x1, holes.flatMap(h => [h[0], h[1]])), Z = line(z0, z1, [...holes.flatMap(h => [h[2], h[3]]), ...(eave ? [z1 - 0.7] : []), ...(foot < 1 ? [z0 + 0.35] : [])]), m = shape(mat), c = three(tint), first = m.n, n = back ? 1 : -1;
  for (const z of Z) for (const x of X) m.add(x, y, z, 0, n, 0, x + shift, z, c, (eave ? mix(1, 1 - eave, smooth(z1 - 1.5, z1, z)) : 1) * (foot < 1 ? mix(foot, 1, smooth(z0, z0 + 0.7, z)) : 1));
  for (let i = 0; i < Z.length - 1; i++) for (let j = 0; j < X.length - 1; j++) { const x = (X[j] + X[j + 1]) / 2, z = (Z[i] + Z[i + 1]) / 2; if (holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3])) continue; const k = first + i * X.length + j; back ? m.quad(k + 1, k, k + X.length, k + X.length + 1) : m.quad(k, k + 1, k + X.length + 1, k + X.length); }
}
/** a picture on a flat standing face; r = [u0, v0, u1, v1], v downwards as in a drawing */
export function picture(mat, x0, x1, z0, z1, y, r = [0, 0, 1, 1], { tint = 1, ao = 1, back = false } = {}) { const m = shape(mat), c = three(tint), n = back ? 1 : -1, [u0, u1] = back ? [r[2], r[0]] : [r[0], r[2]], p = (x, z, u, v) => m.add(x, y, z, 0, n, 0, u, v, c, ao), a = p(x0, z0, u0, r[3]), b = p(x1, z0, u1, r[3]), d = p(x1, z1, u1, r[1]), e = p(x0, z1, u0, r[1]); back ? m.quad(b, a, e, d) : m.quad(a, b, d, e); }
/** a flat plate lying or standing anywhere, by its outline (turning left when seen from the front) */
export function plate(mat, pts, { tint = 1, ao = 1, uv = p => [p[0], p[1]] } = {}) { const m = shape(mat), c = three(tint), n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))), k = pts.map(p => m.add(...p, ...n, ...uv(p), c, ao)); for (let i = 1; i < k.length - 1; i++) m.tri(k[0], k[i], k[i + 1]); }
