// The tools every Song part is made with. Metres; x along a front, y inwards, z up; a front looks to -y.
// An atom is a small part made once and placed many times (atom, put). Everything else is a skin of its building.

// ---- chance and small mathematics
let q = 1;
export const reseed = n => { q = n | 0 || 1; };
export const rnd = () => { q = q + 0x6D2B79F5 | 0; let t = Math.imul(q ^ q >>> 15, 1 | q); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const U = (a, b) => a + (b - a) * rnd(), pick = a => a[Math.floor(rnd() * a.length)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
export const span = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0.5));

// ---- surfaces: the order of art/surfaces, and how many metres one picture covers
export const SKINS = { wood: [0, 0.9, 1.5], lacquer: [1, 1.1, 1.6], planks: [2, 1.7, 1.7], plaster: [3, 3.2, 3.2], brick: [4, 2.5, 2.5], paving: [5, 2.2, 2.2], slab: [6, 2.7, 2.7], earth: [7, 3.4, 3.4], rock: [8, 2.6, 2.6], roof: [9, 1.04, 2.0], thatch: [10, 1.5, 1.5], linen: [11, 0.6, 0.6], turf: [12, 3.2, 3.2], bark: [13, 0.8, 1.1], clay: [14, 1.2, 1.2], mat: [15, 1.1, 1.1], sign: [16, 1, 1], leaf: [17, 1, 1] };
let dye = [1, 1, 1];
const lin = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4, seen = new Map();
/** '#aabbcc' or a grey number, as linear colour */
export const colour = c => { if (Array.isArray(c)) return c; if (typeof c === 'number') return [c, c, c]; let v = seen.get(c); if (!v) seen.set(c, v = [1, 3, 5].map(i => lin(parseInt(c.slice(i, i + 2), 16)))); return v; };

// ---- where the piece being made stands
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]; let T = ONE;                       // three columns and a point
export const place = p => [T[0] * p[0] + T[3] * p[1] + T[6] * p[2] + T[9], T[1] * p[0] + T[4] * p[1] + T[7] * p[2] + T[10], T[2] * p[0] + T[5] * p[1] + T[8] * p[2] + T[11]];
const aim = n => [T[0] * n[0] + T[3] * n[1] + T[6] * n[2], T[1] * n[0] + T[4] * n[1] + T[7] * n[2], T[2] * n[0] + T[5] * n[1] + T[8] * n[2]];
const frame = (at, turn, tilt, size) => { const p = place(at), c = Math.cos(turn), s = Math.sin(turn), [k, l, m] = Array.isArray(size) ? size : [size, size, size]; let X = [c, s, 0], Y = [-s, c, 0], Z = [0, 0, 1]; if (tilt) { const [a, b] = tilt, ca = Math.cos(a), sa = Math.sin(a), y = Y, z = Z; Y = add([0, 0, 0], y, ca); Y = add(Y, z, sa); Z = add(add([0, 0, 0], z, ca), y, -sa); if (b) { const cb = Math.cos(b), sb = Math.sin(b), x = X, w = Z; X = add(add([0, 0, 0], x, cb), w, -sb); Z = add(add([0, 0, 0], w, cb), x, sb); } } return [...aim(X).map(v => v * k), ...aim(Y).map(v => v * l), ...aim(Z).map(v => v * m), ...p]; };
/** makes something at a place, turned to the left by turn */
export function within(at, make, turn = 0, size = 1, tilt = null) { const was = T; T = frame(at, turn, tilt, size); try { return make(); } finally { T = was; } }

// ---- growing shapes
export class Shape {
  constructor() { this.k = 0; this.p = new Float32Array(3 << 9); this.n = new Int8Array(4 << 9); this.t = new Float32Array(2 << 9); this.c = new Uint8Array(4 << 9); this.i = new Uint8Array(4 << 9); this.f = []; }
  point(p, n, u, v, c, open, info) {
    if (this.k * 3 + 3 > this.p.length) for (const a of 'pntci') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; }
    const k = this.k++; p = place(p); n = unit(aim(n)); this.p.set(p, k * 3); for (let i = 0; i < 3; i++) { this.n[k * 4 + i] = Math.round(n[i] * 127); this.c[k * 4 + i] = Math.min(255, Math.sqrt(Math.max(0, c[i] * dye[i])) * 255); }
    this.c[k * 4 + 3] = clamp(open) * 255; this.t[k * 2] = u; this.t[k * 2 + 1] = v; this.i.set(info, k * 4); return k;
  }
}
let out = null, leaves = null, inside = 0;
/** 2 near, 1 middle, 0 far */
export let fine = 2;
export const atoms = new Map(); let placed = null, lamps = null, walls = null, floors = null, people = null;
/** collects what make builds: one solid shape, one leafy shape, and the atoms it places */
export function collect(level, seed, make, whole = false) {
  const was = [out, leaves, placed, lamps, walls, floors, fine, T, inside, people]; people = []; out = new Shape(); leaves = new Shape(); placed = []; lamps = []; walls = []; floors = []; fine = level; T = ONE; inside = whole ? 1 : 0; reseed(seed);
  try { make(); return { solid: out, leafy: leaves, placed, lamps, walls, floors, people }; } finally { [out, leaves, placed, lamps, walls, floors, fine, T, inside, people] = was; }
}
/** names a small part. reach: how far away it is still drawn; near: up to where the fine version stands */
export function atom(name, make, { reach = 200, near = 1, seed = 7 } = {}) { atoms.set(name, { name, make, reach, near, seed: seed + name.length * 31 }); return (at, o) => put(name, at, o); }
/** places a small part */
export function put(name, at, { turn = 0, size = 1, tilt = null, tint = 1 } = {}) {
  const a = atoms.get(name); if (!a) throw Error('no part ' + name); if (inside) { const keep = q, was = dye; dye = colour(tint).map((v, i) => v * was[i]); within(at, a.make, turn, size, tilt); dye = was; q = keep + 1; return; }
  const c = colour(tint); placed.push({ name, m: frame(at, turn, tilt, size), c: [c[0], c[1], c[2], rnd()] });
}
/** a lamp: colour, strength and how far it reaches */
export function lamp(at, power = 1, warm = [1, 0.56, 0.22], far = 7) { if (!inside) lamps.push({ at: place(at), power, warm, far }); }
/** the middle of a room, for the check that every room can be reached */
export const rooms = []; export const mark = (name, at) => { if (!inside && fine > 1) rooms.push([name, ...place(at)]); };
/** somebody who stands or sits here all day: a figure of people.js */
export function folk(kind, at, turn = 0, o = {}) { if (!inside && people) { const p = place(at), x = aim([Math.cos(turn), Math.sin(turn), 0]); people.push({ kind, at: p, turn: Math.atan2(x[1], x[0]), ...o }); } }
const corners = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => place([...p, 0]));
/** a box nobody walks through: x0, y0, x1, y1 and its heights */
export function stop(x0, y0, x1, y1, z0 = 0, z1 = 2.2) { if (inside) return; const c = corners(x0, y0, x1, y1), z = c[0][2]; walls.push([Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1])), z + z0, z + z1]); }
/** a floor to stand on. With z1 it is a stair that climbs from z at y0 to z1 at y1 (across: from x0 to x1). Quarter turns only */
export function floor(x0, y0, x1, y1, z, z1 = z, across = false) { if (inside) return; const c = corners(x0, y0, x1, y1), a = place([x0, y0, z]), b = place(across ? [x1, y0, z1] : [x0, y1, z1]), d = [b[0] - a[0], b[1] - a[1]], l = d[0] ** 2 + d[1] ** 2 || 1, k = (b[2] - a[2]) / l; floors.push([Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1])), a[2] - k * (a[0] * d[0] + a[1] * d[1]), k * d[0], k * d[1]]); }

const look = ({ wind = 0, glow = 0, gloss = 0 } = {}, mat) => [SKINS[mat][0], clamp(wind) * 255, clamp(glow) * 255, clamp(gloss) * 255];
const quad = (s, a, b, c, d) => s.f.push(a, b, c, a, c, d);
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], by = (R, p) => [0, 1, 2].map(i => R[0][i] * p[0] + R[1][i] * p[1] + R[2][i] * p[2]);
/** a box with softened edges. grain: the axis the wood runs along; skip: sides nobody sees, as 'z-' */
export function block(mat, at, size, { R = I3, r = 0.008, tint = 1, grain = null, skip = '', open = 1, taper = 1, ...o } = {}) {
  const h = size.map(v => v / 2), s = out, info = look(o, mat), [, su, sv] = SKINS[mat], c0 = colour(tint), k = U(0.93, 1.05), c = c0.map(v => v * k), ou = U(0, 1), ov = U(0, 1), g = grain ?? size.indexOf(Math.max(...size)), id = {};
  if (fine < 2 || Math.min(...size) < r * 3) r = 0;
  for (let d = 0; d < 3; d++) for (const e of [-1, 1]) {
    if (skip.includes('xyz'[d] + (e < 0 ? '-' : '+'))) continue; const a = (d + 1) % 3, b = (d + 2) % 3, v = d === g ? a : g, w = 3 - d - v, ids = [];
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 0, 0], n = [0, 0, 0]; p[d] = e * h[d]; p[a] = i * (h[a] - r); p[b] = j * (h[b] - r); n[d] = e; const t = p[2] > 0 ? taper : 1; const at2 = by(R, [p[0] * t, p[1] * t, p[2]]); const z = s.point(add(at, at2), by(R, n), (p[w] + at[w === 2 ? 2 : w]) / su + ou, p[v] / sv + ov, c, open, info); ids.push(z); id[[d, e, ...p.map(Math.sign)]] = z; }
    e > 0 ? quad(s, ...ids) : quad(s, ids[0], ids[3], ids[2], ids[1]);
  }
  if (!r || skip) return;
  for (let d = 0; d < 3; d++) { const a = (d + 1) % 3, b = (d + 2) % 3; for (const i of [-1, 1]) for (const j of [-1, 1]) { const S = (e) => { const p = [0, 0, 0]; p[d] = e; p[a] = i; p[b] = j; return p; }, A = id[[a, i, ...S(-1)]], B = id[[a, i, ...S(1)]], C = id[[b, j, ...S(1)]], D = id[[b, j, ...S(-1)]]; i * j > 0 ? quad(s, A, D, C, B) : quad(s, A, B, C, D); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const t = [0, 1, 2].map(d => id[[d, [x, y, z][d], x, y, z]]); x * y * z > 0 ? s.f.push(t[0], t[1], t[2]) : s.f.push(t[0], t[2], t[1]); }
}
/** a timber from a to b, w wide and h high */
export function beam(mat, a, b, w, h = w, o = {}) { const z = unit(add(b, a, -1)), up = Math.abs(z[2]) > 0.95 ? [0, 1, 0] : [0, 0, 1], x = unit(cross(up, z)); block(mat, [0, 1, 2].map(i => (a[i] + b[i]) / 2), [w, h, Math.hypot(...add(b, a, -1))], { R: [x, cross(z, x), z], grain: 2, ...o }); }
/** any surface P(a, b), a and b from 0 to 1. uv in metres. both: seen from both sides */
export function skin(mat, P, na, nb, { uv = null, tint = 1, flip = false, both = false, open = 1, shade = null, cells = null, normal = null, ...o } = {}) {
  const s = mat === 'leaf' ? leaves : out, info = look(o, mat), [, su, sv] = SKINS[mat], c = colour(tint), e = 1e-3, grid = [];
  for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) {
    const a = i / na, b = j / nb, p = P(a, b); const face = (a, b) => cross(add(P(Math.min(1, a + e), b), P(Math.max(0, a - e), b), -1), add(P(a, Math.min(1, b + e)), P(a, Math.max(0, b - e)), -1)); let n = normal ? normal(a, b, p) : face(a, b); if (!normal) { if (Math.hypot(...n) < 1e-9) n = face(clamp(a, 0.02, 0.98), clamp(b, 0.02, 0.98)); n = Math.hypot(...n) < 1e-12 ? [0, 0, 1] : unit(n); } if (flip && !normal) n = n.map(v => -v);
    const t = cells ? cells(a, b) : uv ? uv(a, b, p) : [p[0], p[2]], k = shade ? shade(a, b) : 1; grid.push([p, n, cells ? t[0] : t[0] / su, cells ? t[1] : t[1] / sv, c.map(v => v * k)]);
  }
  for (const w of both ? [1, -1] : [1]) { const k0 = s.k; for (const [p, n, u, v, c] of grid) s.point(both && !normal ? add(p, n, w * 0.004) : p, w > 0 ? n : n.map(v => -v), u, v, c, open, info); for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const k = k0 + i * (nb + 1) + j; (w > 0) !== flip ? quad(s, k, k + nb + 1, k + nb + 2, k + 1) : quad(s, k, k + 1, k + nb + 2, k + nb + 1); } }
}
/** a round bar from a to b; bulge(t) gives the radius of a turned shape */
export function tube(mat, a, b, r0, { r1 = r0, sides = 10, rows = 1, cap = true, bulge = null, ...o } = {}) {
  const D = add(b, a, -1), L = Math.hypot(...D), z = unit(D), x = unit(cross(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = cross(z, x), R = t => bulge ? bulge(t) : mix(r0, r1, t); if (fine < 2) { sides = Math.max(fine ? 6 : 4, Math.ceil(sides * (fine ? 0.6 : 0.4))); rows = Math.max(1, Math.ceil(rows * (fine ? 0.5 : 0.3))); }
  const m = Math.max(r0, r1), u0 = U(0, 1);
  skin(mat, (t, g) => { const w = g * 2 * Math.PI, r = R(t); return add(add(add(a, z, t * L), x, r * Math.cos(w)), y, r * Math.sin(w)); }, rows, sides, { uv: (t, g) => [g * 2 * Math.PI * m + u0, t * L + u0], flip: true, normal: (t, g) => { const w = g * 2 * Math.PI, dr = (R(Math.min(1, t + 0.01)) - R(Math.max(0, t - 0.01))) / ((Math.min(1, t + 0.01) - Math.max(0, t - 0.01)) * L); return unit(add(add(add([0, 0, 0], x, Math.cos(w)), y, Math.sin(w)), z, -dr)); }, ...o });
  if (cap) for (const [t, e] of [[0, -1], [1, 1]]) disc(mat, add(a, z, t * L), z.map(v => v * e), R(t), sides, o);
}
export function disc(mat, at, n, r, sides = 10, { tint = 1, open = 1, ...o } = {}) { if (r < 0.004) return; const s = out, info = look(o, mat), [, su, sv] = SKINS[mat], c = colour(tint), x = unit(cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n)), y = cross(n, x), k = s.point(at, n, 0.3, 0.3, c, open, info); for (let i = 0; i <= sides; i++) { const g = i / sides * 2 * Math.PI, p = [r * Math.cos(g), r * Math.sin(g)]; s.point(add(add(at, x, p[0]), y, p[1]), n, 0.3 + p[0] / su, 0.3 + p[1] / sv, c, open, info); if (i) s.f.push(k, k + i, k + i + 1); } }
/** a bent bar through points; r may be a number or a function of 0 to 1 */
export function rope(mat, pts, r, { sides = 6, rows = null, ...o } = {}) {
  const n = pts.length - 1, at = t => { t = clamp(t) * n; const i = Math.min(n - 1, Math.floor(t)), f = t - i, P = k => pts[clamp(k, 0, n)], a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); return [0, 1, 2].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); }; rows ??= n * (fine > 1 ? 4 : fine ? 2 : 1); if (fine < 2) sides = Math.max(3, sides - (fine ? 2 : 4));
  const F = []; let x = null, len = 0, last = null; for (let i = 0; i <= rows; i++) { const t = i / rows, p = at(t), z = unit(add(at(t + 0.01), at(t - 0.01), -1)); x = x ? unit(add(x, z, -dot(x, z))) : unit(cross(Math.abs(z[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], z)); if (last) len += Math.hypot(...add(p, last, -1)); last = p; F.push([p, x, cross(z, x), len, typeof r === 'function' ? r(t) : r]); }
  const f = a => F[Math.round(clamp(a) * rows)], dir = b => [Math.cos(b * 2 * Math.PI), Math.sin(b * 2 * Math.PI)];
  skin(mat, (a, b) => { const [p, X, Y, , R] = f(a), [c, s] = dir(b); return add(add(p, X, c * R), Y, s * R); }, rows, sides, { uv: (a, b) => [b * 6.28 * f(0)[4], f(a)[3]], flip: true, normal: (a, b) => { const [, X, Y] = f(a), [c, s] = dir(b); return add(add([0, 0, 0], X, c), Y, s); }, ...o }); return at;
}
/** a flat wall from x0 to x1 and z0 to z1 at y, with holes [x0, x1, z0, z1], seen from -y (back: from +y) */
export function wall(mat, x0, x1, z0, z1, y, { holes = [], back = false, ...o } = {}) {
  const cut = (a, b, m) => [a, ...m.filter(v => v > a + 0.01 && v < b - 0.01).sort((p, q) => p - q), b], X = cut(x0, x1, holes.flatMap(h => [h[0], h[1]])), Z = cut(z0, z1, holes.flatMap(h => [h[2], h[3]]));
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) { const x = (X[i] + X[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2; if (holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]) || Z[j + 1] - Z[j] < 0.005 || X[i + 1] - X[i] < 0.005) continue; skin(mat, (a, b) => [mix(X[i], X[i + 1], a), y, mix(Z[j], Z[j + 1], b)], 1, 1, { flip: back, uv: (a, b, p) => [p[0], p[2]], ...o }); }
}
export const CELLS = {};                                                              // the painted boards, filled by look.js before anything is made
/** a painted picture: name of a cell in art/signs.json */
export function picture(name, P, na = 1, nb = 1, o = {}) { const c = CELLS[name], [u0, v0, u1, v1] = c; skin('sign', P, na, nb, { cells: (a, b) => [mix(u0 + 0.001, u1 - 0.001, a), mix(v1 - 0.001, v0 + 0.001, b)], ...o }); }
export const leafy = (cell, P, na, nb, o = {}) => { const [x, y, w, h] = cell; skin('leaf', P, na, nb, { cells: (a, b) => [x + w * mix(0.01, 0.99, a), y + h * mix(0.99, 0.01, b)], both: false, ...o }); };
