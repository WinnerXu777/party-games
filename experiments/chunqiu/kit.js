// The smallest tools of the Chunqiu city: boxes with soft edges, bars, turned pots, sheets, and notes for feet, light and fire.
// Metres. x east, y north, z up; a front looks to -y (south) unless it is turned. Nothing here is shared with another dynasty.
export const { sin, cos, PI, abs, hypot, min, max, floor: whole, ceil, round, sqrt, sign } = Math;
export const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
// ---- chance that is the same on every visit
let q = 1; export const reseed = n => { q = (n * 2654435761 >>> 0) || 1; }; export const rnd = () => { q ^= q << 13; q ^= q >>> 17; q ^= q << 5; return (q >>> 0) / 4294967296; }, U = (a = 0, b = 1) => a + (b - a) * rnd(), pick = a => a[whole(rnd() * a.length)];
const wave = (x, y) => { const i = whole(x), j = whole(y), h = (a, b) => { let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }, u = x - i, v = y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return mix(mix(h(i, j), h(i + 1, j), s), mix(h(i, j + 1), h(i + 1, j + 1), s), t); };
export const cloud = (x, y, k = 3) => { let s = 0, a = .5, w = 0; for (let i = 0; i < k; i++) { s += a * wave(x, y); w += a; x = x * 2.03 + 7.7; y = y * 2.03 + 3.1; a *= .5; } return s / w; };
export const unit = v => { const l = hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

// ---- colours, in the light of day (0..1, as seen)
export const C = { log: [.92, .88, .82], dark: [.58, .52, .46], pale: [1.18, 1.12, 1.0], red: [.50, .10, .065], black: [.075, .062, .058], bronze: [.80, .58, .27], old: [.42, .40, .27], clay: [.62, .43, .31], grey: [.47, .45, .42], brown: [.42, .32, .25], glaze: [.55, .56, .38], white: [.86, .82, .72], hemp: [.74, .67, .52], indigo: [.17, .22, .31], madder: [.52, .17, .12], ochre: [.72, .49, .20], jade: [.58, .68, .52], char: [.09, .085, .08], rice: [.84, .74, .46], leaf: [.36, .42, .20], fish: [.55, .56, .54], hide: [.38, .26, .17], bone: [.84, .79, .66] };

// ---- where the thing being made stands
let T = { x: 0, y: 0, z: 0, c: 1, s: 0, k: 1 }; const ONE = T;
/** makes something at a place: a is the angle to the left, k its size */
export function at(x, y, z, a, make, k = 1) { const t = T; T = { x: t.x + t.k * (x * t.c - y * t.s), y: t.y + t.k * (x * t.s + y * t.c), z: t.z + t.k * z, c: t.c * cos(a) - t.s * sin(a), s: t.s * cos(a) + t.c * sin(a), k: t.k * k }; try { return make(); } finally { T = t; } }
export const spot = (x, y, z = 0) => [T.x + T.k * (x * T.c - y * T.s), T.y + T.k * (x * T.s + y * T.c), T.z + T.k * z], heading = () => Math.atan2(T.s, T.c);

// ---- one growing shape for each stuff; tier 0 is always drawn, tier 1 (small things) only from near
class Shape {
  constructor() { this.n = 0; this.p = new Float32Array(3072); this.d = new Int8Array(4096); this.t = new Float32Array(2048); this.c = new Uint8Array(4096); this.f = new Uint32Array(6144); this.m = 0; }
  room(v, i) { while ((this.n + v) * 3 > this.p.length) for (const a of 'pdtc') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; } while (this.m + i > this.f.length) { const b = new Uint32Array(this.f.length * 2); b.set(this.f); this.f = b; } }
  point(x, y, z, nx, ny, nz, u, v, c, w = 0) { this.room(1, 0); const i = this.n++, t = T; this.p[i * 3] = t.x + t.k * (x * t.c - y * t.s); this.p[i * 3 + 1] = t.y + t.k * (x * t.s + y * t.c); this.p[i * 3 + 2] = t.z + t.k * z; this.d[i * 4] = (nx * t.c - ny * t.s) * 127; this.d[i * 4 + 1] = (nx * t.s + ny * t.c) * 127; this.d[i * 4 + 2] = nz * 127; this.t[i * 2] = u; this.t[i * 2 + 1] = v; for (let k = 0; k < 3; k++) this.c[i * 4 + k] = clamp(c[k] * 170, 0, 255); this.c[i * 4 + 3] = w * 255; return i; }
  tri(a, b, c) { this.room(0, 3); this.f[this.m++] = a; this.f[this.m++] = b; this.f[this.m++] = c; }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
}
/** several shapes of the same stuff as one */
export const join = l => { if (l.length === 1) return l[0]; const o = { n: 0, m: 0 }; for (const s of l) { o.n += s.n; o.m += s.m; } o.p = new Float32Array(o.n * 3); o.d = new Int8Array(o.n * 4); o.t = new Float32Array(o.n * 2); o.c = new Uint8Array(o.n * 4); o.f = new Uint32Array(o.m); let n = 0, m = 0; for (const s of l) { o.p.set(s.p.subarray(0, s.n * 3), n * 3); o.d.set(s.d.subarray(0, s.n * 4), n * 4); o.t.set(s.t.subarray(0, s.n * 2), n * 2); o.c.set(s.c.subarray(0, s.n * 4), n * 4); for (let i = 0; i < s.m; i++) o.f[m + i] = s.f[i] + n; n += s.n; m += s.m; } return o; };
export const notes = { floors: [], stops: [], rooms: [], lamps: [], smokes: [], doors: [], chests: [], folk: [], beasts: [] };
let shapes = {}, tier = 0; const shape = m => shapes[m + '|' + tier] ||= new Shape();
/** small things that are only drawn from near */
export const small = make => { const was = tier; tier = 1; try { return make(); } finally { tier = was; } };
export function collect(seed, make) { const was = [shapes, tier, T]; shapes = {}; tier = 0; T = ONE; reseed(seed); try { make(); return shapes; } finally { [shapes, tier, T] = was; } }
// a stamp is made once in some variants and then set down many times, turned and sized
const stamps = {};
export function stamp(name, kinds, make, { tint = null } = {}) {
  const s = stamps[name] ||= []; if (!s.length) { const keep = q; for (let i = 0; i < kinds; i++) { const n = notes; const mark = Object.fromEntries(Object.entries(n).map(([k, v]) => [k, v.length])); s.push(collect(i * 77 + name.length * 13 + 5, () => make(i))); for (const k in mark) n[k].length = mark[k]; } q = keep; }
  const v = s[whole(rnd() * kinds)], g = U(.88, 1.08);
  for (const key in v) { const a = v[key], [m, l] = key.split('|'), was = tier; if (+l > tier) tier = +l; const o = shape(m); tier = was; o.room(a.n, a.m); const b = o.n, t = T, tn = tint && a.c; for (let i = 0; i < a.n; i++) { const j = b + i, x = a.p[i * 3], y = a.p[i * 3 + 1], z = a.p[i * 3 + 2], nx = a.d[i * 4], ny = a.d[i * 4 + 1]; o.p[j * 3] = t.x + t.k * (x * t.c - y * t.s); o.p[j * 3 + 1] = t.y + t.k * (x * t.s + y * t.c); o.p[j * 3 + 2] = t.z + t.k * z; o.d[j * 4] = nx * t.c - ny * t.s; o.d[j * 4 + 1] = nx * t.s + ny * t.c; o.d[j * 4 + 2] = a.d[i * 4 + 2]; o.t[j * 2] = a.t[i * 2]; o.t[j * 2 + 1] = a.t[i * 2 + 1]; for (let k = 0; k < 3; k++) o.c[j * 4 + k] = min(255, a.c[i * 4 + k] * g * (tn ? tint[k] : 1)); o.c[j * 4 + 3] = a.c[i * 4 + 3]; } for (let i = 0; i < a.m; i++) o.f[o.m + i] = a.f[i] + b; o.n += a.n; o.m += a.m; }
}

// ---- the few forms
const near = c => { const k = U(.90, 1.08); return [c[0] * k, c[1] * k, c[2] * k]; }, W1 = [1, 1, 1];
/** a box from corner to corner with soft edges; the grain runs along its longest side */
export function box(mat, x0, y0, z0, x1, y1, z1, { tint = W1, r = .012, grain = null, plain = false } = {}) {
  const m = shape(mat), c = plain ? tint : near(tint), h = [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], o = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; hull(m, o, h, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], c, r, grain);
}
function hull(m, o, h, R, c, r, grain) {
  r = min(r, h[0] * .7, h[1] * .7, h[2] * .7); const g = grain ?? (h[0] >= h[1] && h[0] >= h[2] ? 0 : h[1] >= h[2] ? 1 : 2), du = U(0, 7), dv = U(0, 7), id = [], P = (s, d) => { const l = [0, 1, 2].map(i => s[i] * (h[i] - (i === d ? 0 : r))), n = R[d].map(v => v * s[d]), a = d === g ? (g + 1) % 3 : 3 - d - g; return m.point(o[0] + l[0] * R[0][0] + l[1] * R[1][0] + l[2] * R[2][0], o[1] + l[0] * R[0][1] + l[1] * R[1][1] + l[2] * R[2][1], o[2] + l[0] * R[0][2] + l[1] * R[1][2] + l[2] * R[2][2], ...n, l[d === g ? a : a] + du + d * .37, (d === g ? l[3 - d - a] : l[g]) + dv, c); };
  for (let i = 0; i < 8; i++) { const s = [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]; id.push([P(s, 0), P(s, 1), P(s, 2)]); }
  const F = (a, b, c2, d) => m.quad(a, b, c2, d); for (let d = 0; d < 3; d++) { const a = (d + 1) % 3, b = (d + 2) % 3, A = 1 << a, B = 1 << b, D = 1 << d; F(id[D][d], id[D | A][d], id[D | A | B][d], id[D | B][d]); F(id[0][d], id[B][d], id[A | B][d], id[A][d]); if (r > .001) { for (const [e, w] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const k = (e ? A : 0) | (w ? B : 0), flip = e ^ w; const p = [id[k][a], id[k][b], id[k | D][b], id[k | D][a]]; flip ? F(p[3], p[2], p[1], p[0]) : F(p[0], p[1], p[2], p[3]); } } }
  if (r > .001) for (let i = 0; i < 8; i++) ((i & 1) + (i >> 1 & 1) + (i >> 2)) % 2 ? m.tri(id[i][0], id[i][1], id[i][2]) : m.tri(id[i][2], id[i][1], id[i][0]);
}
/** a hewn timber from a to b, w to the side and h high */
export function beam(mat, a, b, w, h, { tint = W1, r = .015, up = [0, 0, 1] } = {}) { const z = unit(sub(b, a)); if (abs(z[0] * up[0] + z[1] * up[1] + z[2] * up[2]) > .97) up = [0, 1, 0]; const x = unit(cross(up, z)), y = cross(z, x); hull(shape(mat), lerp(a, b, .5), [w / 2, h / 2, hypot(...sub(b, a)) / 2], [x, y, z], near(tint), r, 2); }
/** a bar along points, with radii (a number, or one for each point) */
export function bar(mat, pts, r, { sides = 8, tint = W1, cap = true, wind = 0, flat = 1, up = null } = {}) {
  const m = shape(mat), c = near(tint), n = pts.length, first = m.n, R = i => (r.length ? r[i] : r), du = U(0, 5); let x = null, L = 0; const max1 = r.length ? max(...r) : r;
  for (let i = 0; i < n; i++) { const z = unit(sub(pts[min(n - 1, i + 1)], pts[max(0, i - 1)])); x = x ? unit(sub(x, z.map(v => v * (x[0] * z[0] + x[1] * z[1] + x[2] * z[2])))) : unit(cross(up || (abs(z[2]) < .9 ? [0, 0, 1] : [0, 1, 0]), z)); const y = cross(z, x); if (i) L += hypot(...sub(pts[i], pts[i - 1])); for (let j = 0; j <= sides; j++) { const a = j / sides * 2 * PI, u = cos(a), v = sin(a) * flat, d = [x[0] * u + y[0] * v, x[1] * u + y[1] * v, x[2] * u + y[2] * v], e = [x[0] * u + y[0] * v / flat / flat, x[1] * u + y[1] * v / flat / flat, x[2] * u + y[2] * v / flat / flat]; m.point(pts[i][0] + d[0] * R(i), pts[i][1] + d[1] * R(i), pts[i][2] + d[2] * R(i), ...unit(e), a * max1 + du, L + du, c, wind * i / (n - 1)); } }
  const w = sides + 1; for (let i = 0; i < n - 1; i++) for (let j = 0; j < sides; j++) { const k = first + i * w + j; m.quad(k, k + 1, k + w + 1, k + w); }
  if (cap) for (const [i, s] of [[0, -1], [n - 1, 1]]) if (R(i) > .004) { const z = unit(sub(pts[min(n - 1, i + 1)], pts[max(0, i - 1)])).map(v => v * s), k = m.n, b = first + i * w; for (let j = 0; j < sides; j++) { const p = (b + j) * 3; void p; const a = j / sides * 2 * PI; void a; } const o = pts[i], xx = unit(cross(abs(z[2]) < .9 ? [0, 0, 1] : [0, 1, 0], z)), yy = cross(z, xx); m.point(...o, ...z, 0, 0, c.map(v => v * .8)); for (let j = 0; j <= sides; j++) { const a = j / sides * 2 * PI, d = add(xx.map(v => v * cos(a) * R(i)), yy, sin(a) * R(i)); m.point(o[0] + d[0], o[1] + d[1], o[2] + d[2], ...z, cos(a) * R(i), sin(a) * R(i), c.map(v => v * .8)); } for (let j = 0; j < sides; j++) m.tri(k, k + 1 + j, k + 2 + j); }
}
export const pole = (mat, a, b, r, o = {}) => bar(mat, [a, b], r, o);
/** a log that grew: a little crooked, thinner at one end */
export function trunk(mat, a, b, r, { r1 = r * .86, sides = 10, tint = W1, rows = 4, bend = .012 } = {}) { const L = hypot(...sub(b, a)), p = [], s = [], w = [U(-1, 1) * bend * L, U(-1, 1) * bend * L]; for (let i = 0; i <= rows; i++) { const t = i / rows, k = sin(t * PI); p.push([mix(a[0], b[0], t) + w[0] * k, mix(a[1], b[1], t) + w[1] * k, mix(a[2], b[2], t)]); s.push(mix(r, r1, t) * U(.95, 1.05)); } bar(mat, p, s, { sides, tint }); }
/** turned on a wheel: profile of [radius, height] from below to above (and back inside); lobes makes it fluted; wide squeezes it */
export function turned(mat, x, y, z, prof, { sides = 16, tint = W1, wide = 1, lobes = 0, deep = 0, tile = 1 } = {}) {
  const m = shape(mat), c = near(tint), first = m.n, n = prof.length; let L = 0; const big = max(...prof.map(p => p[0]));
  for (let i = 0; i < n; i++) { const p = prof[i], a = prof[max(0, i - 1)], b = prof[min(n - 1, i + 1)], dr = b[0] - a[0], dz = b[1] - a[1], l = hypot(dr, dz) || 1; if (i) L += hypot(p[0] - a[0], p[1] - a[1]); for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * PI, k = 1 + (lobes ? deep * cos(g * lobes) : 0); m.point(x + cos(g) * p[0] * k, y + sin(g) * p[0] * k * wide, z + p[1], cos(g) * dz / l, sin(g) * dz / l, -dr / l, g / 2 / PI * max(1, round(big * 2 * PI / .5 * tile)) * .5, L * tile, c); } }
  const w = sides + 1; for (let i = 0; i < n - 1; i++) for (let j = 0; j < sides; j++) { const k = first + i * w + j; m.quad(k, k + 1, k + w + 1, k + w); }
}
/** any surface P(a, b), a and b from 0 to 1. both: seen from both sides. wind(a, b): how much it moves */
export function sheet(mat, P, na, nb, { tint = W1, both = false, flip = false, uv = null, wind = null, shade = null, mark = null } = {}) {
  const m = shape(mat), c = near(tint), e = 1e-3; for (const s of both ? [1, -1] : [1]) { const first = m.n, f = (s < 0) !== flip; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) { const a = i / na, b = j / nb, p = P(a, b), a2 = a > .5 ? a - e : a + e, b2 = b > .5 ? b - e : b + e; let n = unit(cross(sub(P(a2, b), p).map(v => a > .5 ? -v : v), sub(P(a, b2), p).map(v => b > .5 ? -v : v))); if (f) n = n.map(v => -v); const t = uv ? uv(a, b, p) : [p[0] + p[1], p[2]], k = shade ? shade(a, b) : 1, M_ = mark ? mark(p) : null; m.point(...p, ...n, t[0], t[1], M_ ? [M_[2] ?? 0, M_[0] * 1.5, M_[1] * 1.5] : k === 1 ? c : c.map(v => v * k), M_ ? M_[3] ?? 0 : wind ? wind(a, b) : 0); } const w = nb + 1; for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const k = first + i * w + j; f ? m.quad(k, k + 1, k + w + 1, k + w) : m.quad(k, k + w, k + w + 1, k + 1); } }
}
/** a leaf card from the leaf sheet: cell 0..7, standing on p, side s, up u, w wide, h high */
export function card(cell, p, s, u, w, h, tint = W1, n = null, wind = [0, 1]) { const m = shape('leaf'), i = cell % 4, j = cell >> 2, c = near(tint), N = n || unit(cross(s, u)), k = m.n; for (const [a, b] of [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]) m.point(p[0] + s[0] * a * w + u[0] * b * h, p[1] + s[1] * a * w + u[1] * b * h, p[2] + s[2] * a * w + u[2] * b * h, ...N, (i + .5 + a * .97) / 4, (j + 1 - .015 - b * .97) / 2, c, wind[b ? 1 : 0]); m.quad(k, k + 1, k + 2, k + 3); }

// ---- notes. Boxes may be turned; a floor may slope along its own y from z0 to z1
const turnedBox = (x0, y0, x1, y1) => { const [x, y] = spot((x0 + x1) / 2, (y0 + y1) / 2); return { x, y, c: T.c, s: T.s, w: abs(x1 - x0) / 2 * T.k, d: abs(y1 - y0) / 2 * T.k }; };
export const ground = (x0, y0, x1, y1, z0, z1 = z0) => notes.floors.push({ ...turnedBox(x0, y0, x1, y1), z0: spot(0, 0, z0)[2], z1: spot(0, 0, z1)[2] });
export const stop = (x0, y0, x1, y1, z0 = 0, z1 = 2) => notes.stops.push({ ...turnedBox(x0, y0, x1, y1), z0: spot(0, 0, z0)[2], z1: spot(0, 0, z1)[2] });
export const room = (name, x0, y0, x1, y1, z0, z1) => notes.rooms.push({ ...turnedBox(x0, y0, x1, y1), name, z0: spot(0, 0, z0)[2], z1: spot(0, 0, z1)[2] });
/** a fire that gives light: p how strong (1 is a hearth), flame how high */
export const fire = (x, y, z, p = 1, flame = .35, smoke = 0) => { const [a, b, c] = spot(x, y, z); notes.lamps.push({ x: a, y: b, z: c, p, flame: flame * T.k }); if (smoke) notes.smokes.push({ x: a, y: b, z: c + .4, k: smoke }); };
/** someone who stands (or sits) here and does something; who and what are lists of words for folk.js */
export const folk = (x, y, z, a, who, does, more = {}) => { const [px, py, pz] = spot(x, y, z); notes.folk.push({ x: px, y: py, z: pz, a: heading() + a, who, does, ...more }); };
export const beast = (x, y, z, a, kind, more = {}) => { const [px, py, pz] = spot(x, y, z); notes.beasts.push({ x: px, y: py, z: pz, a: heading() + a, kind, ...more }); };
