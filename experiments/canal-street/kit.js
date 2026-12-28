// The building tools of the town, second version: every shape comes in two finenesses from the same call, one for near and one for far away.
// The small mathematics is that of ../threejs-compare/kit.js. Metres; x along the wall, y inwards, z up; a front lies at y = 0 and looks to -y.
import { reseed, rnd, U, clamp, mix, smooth, add, dot, cross, unit, wob, turn, by, times } from '../threejs-compare/kit.js';
export { reseed, rnd, U, clamp, mix, smooth, add, dot, cross, unit, wob, turn, by, times };

// ---- where the piece that is being made stands: three columns and a point. Pieces may stand inside pieces
const ONE = { at: [0, 0, 0], R: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], flip: false };
let T = ONE;
export const place = p => add(T.at, by(T.R, p)), aim = n => by(T.R, n);
/** makes something at a place: quarter turns to the left, mirrored in x, and a free angle on top */
export function within([x, y, z = 0], { quarter = 0, mirrored = false, angle = 0 } = {}, make) {
  const was = T, Q = turn(0, 0, quarter * Math.PI / 2 + angle); if (mirrored) Q[0] = Q[0].map(v => -v);
  T = { at: place([x, y, z]), R: times(T.R, Q), flip: T.flip !== mirrored }; try { return make(); } finally { T = was; }
}

// ---- how open a point lies to the sky: rays against plain boxes that stand for the houses
let boxes = [], cells = new Map(), known = new Map();
const REACH = 1.8, CELL = 2, RAYS = Array.from({ length: 16 }, (_, i) => { const z = 1 - (i + 0.5) / 16, r = Math.sqrt(1 - z), a = i * Math.PI * (3 - Math.sqrt(5)); return [r * Math.cos(a), r * Math.sin(a), Math.sqrt(z)]; });
export const forget = () => { boxes = []; cells = new Map(); known = new Map(); };
/** a box that holds back light: x0, x1, y0, y1, z0, z1 */
export function solid(x0, x1, y0, y1, z0, z1) {
  const p = place([x0, y0, z0]), q = place([x1, y1, z1]), b = [0, 1, 2].map(i => Math.min(p[i], q[i])).concat([0, 1, 2].map(i => Math.max(p[i], q[i]))); boxes.push(b);
  for (let i = Math.floor((b[0] - REACH) / CELL); i <= Math.floor((b[3] + REACH) / CELL); i++) for (let j = Math.floor((b[1] - REACH) / CELL); j <= Math.floor((b[4] + REACH) / CELL); j++) { const k = i * 4096 + j; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(b); }
}
export function openness(p, n) {
  const key = `${Math.round(p[0] / 0.16)},${Math.round(p[1] / 0.16)},${Math.round(p[2] / 0.16)},${Math.round(n[0] * 1.3)},${Math.round(n[1] * 1.3)},${Math.round(n[2] * 1.3)}`; let a = known.get(key); if (a !== undefined) return a;
  const x = unit(Math.abs(n[2]) < 0.9 ? [n[1], -n[0], 0] : [0, n[2], -n[1]]), y = cross(n, x), o = add(p, n, 0.03); let sum = 0;
  const near = (cells.get(Math.floor(o[0] / CELL) * 4096 + Math.floor(o[1] / CELL)) || []).filter(b => o[2] > b[2] - REACH && o[2] < b[5] + REACH && !(o[0] > b[0] && o[0] < b[3] && o[1] > b[1] && o[1] < b[4] && o[2] > b[2] && o[2] < b[5]));
  for (const r of RAYS) {
    const d = [x[0] * r[0] + y[0] * r[1] + n[0] * r[2], x[1] * r[0] + y[1] * r[1] + n[1] * r[2], x[2] * r[0] + y[2] * r[1] + n[2] * r[2]]; let best = d[2] < 0 && o[2] > 0 ? Math.min(REACH, -o[2] / d[2]) : REACH;
    for (const b of near) { let lo = 0, hi = best; for (let i = 0; i < 3 && lo < hi; i++) { const v = 1 / (d[i] || 1e-9), s = (b[i] - o[i]) * v, e = (b[i + 3] - o[i]) * v; lo = Math.max(lo, Math.min(s, e)); hi = Math.min(hi, Math.max(s, e)); } if (lo < hi) best = lo; }
    sum += best >= REACH ? 1 : Math.pow(Math.max(0, best / REACH), 0.7) * 0.85;
  }
  a = 0.08 + 0.92 * sum / RAYS.length; known.set(key, a); return a;
}

// ---- one growing shape for each material
class Mesh {
  constructor() { this.k = 0; this.p = new Float32Array(3 << 10); this.n = new Int8Array(4 << 10); this.t = new Float32Array(2 << 10); this.c = new Uint8Array(4 << 10); this.f = []; }
  point(p, n, u, v, c, open = 1) {
    if (this.k * 3 + 3 > this.p.length) for (const a of 'pntc') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; }
    const k = this.k++; p = place(p); n = aim(n); this.p.set(p, k * 3); for (let i = 0; i < 3; i++) this.n[k * 4 + i] = clamp(Math.round(n[i] * 127), -127, 127); this.t[k * 2] = u; this.t[k * 2 + 1] = v;
    for (let i = 0; i < 3; i++) this.c[k * 4 + i] = clamp((c.length ? c[i] : c) * 160, 0, 255); this.c[k * 4 + 3] = clamp(openness(p, n) * open * 255, 0, 255); return k;
  }
  face(a, b, c) { T.flip ? this.f.push(a, c, b) : this.f.push(a, b, c); }
  /** joins a rows of b points; the front looks to where rows x columns points (flip: the other way) */
  grid(k, a, b, flip, skip) { for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { if (skip?.(i, j)) continue; const q = k + i * b + j; if (flip) { this.face(q, q + 1, q + b); this.face(q + 1, q + b + 1, q + b); } else { this.face(q, q + b, q + 1); this.face(q + 1, q + b, q + b + 1); } } }
}
let made = null; export let fine = true;                                          // fine: this is the version for near
export const mesh = k => made.shapes[k] ||= new Mesh();
/** runs make and gives back its shapes and tiles. near = false: the version for far away */
export function collect(near, seed, make) { const was = [made, fine]; made = { shapes: {}, tiles: { pan: [], cover: [], disc: [], drip: [] } }; fine = near; reseed(seed); try { make(); return made; } finally { [made, fine] = was; } }
/** the same piece of chance for near and far, whatever was made before it */
export const chance = (...n) => reseed(n.reduce((a, b) => Math.imul(a ^ Math.round(b * 1000), 0x5bd1e995) ^ a >>> 13, 7));

const rgb = t => (t.length ? t : [t, t, t]);
/** the seven boards of the scan */
export const COLS = [[0, .132], [.132, .287], [.287, .422], [.422, .563], [.563, .707], [.707, .851], [.851, 1]];
const ONEBOX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
/** a box. r: how round the edges are; seg: how fine; rough: how uneven; grain: the axis the wood runs along; col: one board of the scan; skip: sides nobody sees, as 'y+'; keep: also there from far away */
export function block(mat, at, size, { R = ONEBOX, r = 0.006, seg = 1, grain = 2, scale = 1, tint = 1, rough = 0, lump = 0.15, col = null, skip = '', even = false, keep = false } = {}) {
  const o = [U(), U()], flip = rnd() < 0.5, k = even ? 1 : U(0.87, 1.07), off = [U(-50, 50), U(-50, 50), U(-50, 50)], h = size.map(v => v / 2), order = [...size].sort((a, b) => a - b);
  if (!fine && !keep && order[1] < 0.07) return; const m = mesh(mat), c = rgb(tint).map(v => v * k), round = fine && order[0] > 0.035; r = round ? Math.min(r, Math.min(...h) * 0.95) : 0; if (!fine) rough = 0;
  const cut = v => { if (!round) return [-v, v]; const n = rough ? Math.max(1, Math.ceil(2 * (v - r) / seg)) : 1, a = [-v]; for (let i = 0; i <= n; i++) a.push(-v + r + 2 * (v - r) * i / n); a.push(v); return a; }, ax = h.map(cut);
  for (let d = 0; d < 3; d++) {
    const [a, b] = [0, 1, 2].filter(i => i !== d);
    for (const s of [-1, 1]) {
      if (skip.includes('xyz'[d] + (s < 0 ? '-' : '+'))) continue;
      const g = d !== grain ? grain : a, w = d !== grain ? (a === grain ? b : a) : b, first = m.k;
      for (const i of ax[a]) for (const j of ax[b]) {
        const q = [0, 0, 0]; q[a] = i; q[b] = j; q[d] = s * h[d]; let n = [0, 0, 0], p = q; n[d] = s;
        if (round) { const core = q.map((v, e) => clamp(v, -(h[e] - r), h[e] - r)); n = unit([q[0] - core[0], q[1] - core[1], q[2] - core[2]]); p = add(core, n, r); }
        if (rough) p = add(p, n, rough * wob(p[0] + off[0], p[1] + off[1], p[2] + off[2], lump));
        let u = q[w] / scale + o[0] + d * 0.37; const v = q[g] / scale + o[1]; if (col) u = col[0] + 0.012 + (col[1] - col[0] - 0.024) * clamp((q[w] * (flip ? -1 : 1) + h[w]) / (2 * h[w]), 0, 1);
        m.point(add(by(R, p), at), by(R, n), u, v, c);
      }
      m.grid(first, ax[a].length, ax[b].length, (s > 0) === (d === 1));
    }
  }
}
/** a timber from a to b, w wide (to the side) and h high */
export function beam(a, b, w, h, { up = [0, 0, 1], mat = 'timber', ...more } = {}) { const z = unit(add(b, a, -1)); if (Math.abs(dot(z, up)) > 0.95) up = [0, 1, 0]; const x = unit(cross(up, z)); block(mat, [0, 1, 2].map(i => (a[i] + b[i]) / 2), [w, h, Math.hypot(...add(b, a, -1))], { R: [x, cross(z, x), z], r: 0.012, seg: 0.6, ...more }); }
/** a round bar, or with bulge(t) anything turned on a lathe */
export function tube(mat, a, b, r0, { r1 = r0, sides = 10, rows = 1, tint = 1, scale = 1, cap = true, bulge = null, open = 1, keep = false } = {}) {
  const k = U(0.9, 1.05), o = [U(), U()]; if (!fine) { if (Math.max(r0, r1) < 0.035 && !keep) return; sides = Math.min(sides, 6); rows = Math.min(rows, 5); }
  const D = add(b, a, -1), L = Math.hypot(...D), z = unit(D), x = unit(cross(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = cross(z, x), m = mesh(mat), first = m.k, c = rgb(tint).map(v => v * k), at = t => (bulge ? bulge(t) : r0 + (r1 - r0) * t);
  for (let i = 0; i <= rows; i++) { const t = i / rows, r = at(t), dr = (at(Math.min(1, t + 0.01)) - at(Math.max(0, t - 0.01))) / (0.02 * L); for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI, d = add(add([0, 0, 0], x, Math.cos(g)), y, Math.sin(g)); m.point(add(add(a, z, t * L), d, r), unit(add(d, z, -dr)), g * Math.max(r0, r1) / scale + o[0], t * L / scale + o[1], c, open); } }
  m.grid(first, rows + 1, sides + 1, true); if (!cap) return;
  for (const [t, s] of [[0, -1], [1, 1]]) { const N = z.map(v => v * s), r = at(t), q = add(a, z, t * L), mid = m.point(q, N, o[0], o[1], c.map(v => v * 0.8), open), ring = []; for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI; ring.push(m.point(add(add(q, x, r * Math.cos(g)), y, r * Math.sin(g)), N, o[0] + r * Math.cos(g) / scale, o[1] + r * Math.sin(g) / scale, c.map(v => v * 0.8), open)); } for (let j = 0; j < sides; j++) s > 0 ? m.face(mid, ring[j], ring[j + 1]) : m.face(mid, ring[j + 1], ring[j]); }
}
/** any surface: P(a, b) for a and b from 0 to 1. uv in metres unless given. both: seen from both sides */
export function skin(mat, P, na, nb, { uv = null, tint = 1, flip = false, both = false, open = 1, shade = null } = {}) {
  const m = mesh(mat), c = rgb(tint); if (!fine) { na = Math.max(1, Math.ceil(na / 3)); nb = Math.max(1, Math.ceil(nb / 3)); }
  for (const side of both ? [1, -1] : [1]) { const f = (side > 0) === flip, first = m.k; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) { const a = i / na, b = j / nb, e = 1e-3, p = P(a, b); let n = unit(cross(add(P(a, Math.min(1, b + e)), P(a, Math.max(0, b - e)), -1), add(P(Math.min(1, a + e), b), P(Math.max(0, a - e), b), -1))); if (!f) n = n.map(v => -v); const t = uv ? uv(a, b, p) : [p[0], p[2]], k = shade ? shade(a, b) : 1; m.point(p, n, t[0], t[1], c.map(v => v * k), open); } m.grid(first, na + 1, nb + 1, f); }
}
/** a flat wall from x0 to x1 and from z0 to top (a height, or a function of x) with holes [x0, x1, z0, z1]. The picture goes on in metres; its height is the height over the ground */
export function wall(mat, x0, x1, z0, top, y, { holes = [], tint = 1, shift = 0, wave = 0.007, back = false } = {}) {
  const f = typeof top === 'function' ? top : () => top, m = mesh(mat), cell = fine ? 0.5 : 3, ticks = (a, b, more) => { const s = [a, ...more.filter(v => v > a + 0.01 && v < b - 0.01).sort((p, q) => p - q), b], o = [a]; for (let i = 1; i < s.length; i++) { const n = Math.max(1, Math.ceil((s[i] - s[i - 1]) / cell)); for (let k = 1; k <= n; k++) o.push(s[i - 1] + (s[i] - s[i - 1]) * k / n); } return o; };
  const bent = typeof top === 'function', high = bent ? Math.max(f(x0), f(x1), f((x0 + x1) / 2)) : top, X = ticks(x0, x1, [...holes.flatMap(h => [h[0], h[1]]), ...(bent ? [(x0 + x1) / 2] : [])]), Z = ticks(z0, high, holes.flatMap(h => [h[2], h[3]])), first = m.k, n = [0, back ? 1 : -1, 0], c = rgb(tint);
  const lowTop = bent ? Math.min(f(x0), f(x1)) : high; for (const z of Z) for (const x of X) { const v = !bent || z <= lowTop ? z : z0 + (z - lowTop) / (high - lowTop) * (f(x) - lowTop) + lowTop - z0; m.point([x, y + (wave && fine ? wave * wob(x + shift, v, 3, 1.3) : 0), v], n, x + shift, place([0, 0, v])[2], c); }
  m.grid(first, Z.length, X.length, !back, (i, j) => { const x = (X[j] + X[j + 1]) / 2, z = (Z[i] + Z[i + 1]) / 2; return holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]); });
}

// ---- tiled roofs. A roof is a surface P(u, s): u along the eave, s up the slope, both in metres. Near: single tiles; far: one bar for each lane
export const PITCH = 0.22, SHOW = 0.165;
function tile(kind, at, X, S, N, tint, long = 1) { if (T.flip) X = X.map(v => -v); const q = place(at), g = clamp(0.8 + 0.3 * (rnd() + rnd() - 1), 0.4, 1.15) * tint, w = U(-0.05, 0.07); made.tiles[kind].push({ m: [...aim(X), ...aim(S).map(v => v * long), ...aim(N), ...q], c: [g * (1 + w), g, g * (1 - w)], n: aim(N) }); }
export function tiled(P, u0, u1, len, { keep = null, tint = 0.8, slip = 0.01, under = true, rafters = 0.62, ends = true, moss = 0 } = {}) {
  const n = Math.max(1, Math.round((u1 - u0) / PITCH)), pitch = (u1 - u0) / n, rows = Math.floor(len / SHOW), frame = (u, s) => { const S = unit(add(P(u, s + 0.05), P(u, s - 0.05), -1)); let X = unit(add(P(u + 0.05, s), P(u - 0.05, s), -1)), N = cross(X, S); if (N[2] < 0) { N = N.map(v => -v); X = X.map(v => -v); } return [X, S, N]; };
  for (let i = 0; i < n; i++) for (const [kind, u, up] of [['pan', u0 + (i + 0.25) * pitch, 0], ['cover', u0 + (i + 0.75) * pitch, 0.034]]) {
    const lane = U(0.92, 1.06) * tint; if (fine) {
      for (let k = 0; k < rows; k++) { const s = k * SHOW; if (keep && !keep(u, s + SHOW / 2)) continue; let [X, S, N] = frame(u, s + 0.08); const a = U(-0.02, 0.02) - 0.1; const S2 = unit(add(S, N, a)), X2 = unit(add(X, S, U(-0.03, 0.03))); tile(kind, add(add(P(u, s - (rnd() < slip ? U(0.01, 0.05) : 0)), N, 0.055 + up), X, U(-0.004, 0.004)), X2, S2, cross(X2, S2)[2] < 0 ? cross(S2, X2) : cross(X2, S2), lane * (1 - moss * smooth(-0.2, 0.8, wob(u, s, 1, 0.9)) * 0.35)); }
      if (ends && (!keep || keep(u, 0.02))) { const [X, S, N] = frame(u, 0.05); tile(kind === 'cover' ? 'disc' : 'drip', add(P(u, -0.006), N, 0.05 + up), X, S, N, lane); }
    } else {
      let a = 0, b = len; if (keep) { while (a < len && !keep(u, a)) a += 0.1; b = a; while (b < len && keep(u, b)) b += 0.1; } if (b - a < 0.1) continue; const m = mesh('lane'), first = m.k, cuts = 3, w = kind === 'cover' ? [[-0.07, 0, -0.8], [-0.04, 0.045, -0.4], [0.04, 0.045, 0.4], [0.07, 0, 0.8]] : [[-0.09, 0.02, 0.3], [0.09, 0.02, -0.3]];
      for (let k = 0; k <= cuts; k++) { const s = mix(a, b, k / cuts), [X, , N] = frame(u, clamp(s, 0.05, len - 0.05)); for (const [x, h, q] of w) m.point(add(add(P(u, s), X, x), N, 0.055 + up + h), unit(add(N, X, q)), u + x, s, [lane * 0.5, lane * 0.5, lane * 0.5]); } const [X] = frame(u, len / 2); m.grid(first, cuts + 1, w.length, X[0] * (frame(u, len / 2)[1][1]) - X[1] * (frame(u, len / 2)[1][0]) > 0);
    }
  }
  if (under) { const [X, S] = frame((u0 + u1) / 2, len / 2), up = X[0] * S[1] - X[1] * S[0] > 0; for (const [d, s] of [[0.012, 1], [-0.012, -1]]) { const m = mesh('board'), first = m.k, a = fine ? 6 : 3, b = Math.max(2, Math.ceil((u1 - u0) / (fine ? 0.8 : 2))); for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) { const u = mix(u0, u1, j / b); let v = len * i / a; if (keep) while (v > 0 && !keep(u, v)) v -= 0.05; const N = frame(u, clamp(v, 0.05, len - 0.05))[2]; m.point(add(P(u, v), N, d), N.map(q => q * s), v / 2, u / 2, 0.75); } const e = frame(u0, 0.1); const right = cross(add(P(u1, 0.1), P(u0, 0.1), -1), e[1])[2] > 0; m.grid(first, a + 1, b + 1, right === (s > 0)); } }
  if (fine && rafters) for (let i = 0; i < Math.round((u1 - u0) / 0.24); i++) { const u = u0 + 0.12 + i * 0.24; if (u > u1 - 0.05 || (keep && !keep(u, rafters * 0.7))) continue; const N = frame(u, 0.1)[2]; tube('timber', add(P(u, 0.03), N, -0.05), add(P(u, rafters), N, -0.05), 0.034, { sides: 5, tint: 0.8 }); }
}
/** the shapes the tiles are copies of */
export function tileShapes() {
  const out = {}, was = [T, made, fine]; T = ONE; fine = true; const one = f => { made = { shapes: {} }; f(mesh('s')); const s = made.shapes.s; for (let i = 0; i < s.k; i++) s.c[i * 4 + 3] = 255; return s; };
  const bow = (w, rise, up, n) => m => { const r = (w * w / 4 + rise * rise) / (2 * rise), top = Math.asin(Math.min(1, w / 2 / r)), at = j => { const a = top * (j / n * 2 - 1); return [[r * Math.sin(a), up * (r * Math.cos(a) - (r - rise))], [Math.sin(a) * up, Math.cos(a)]]; }; let first = m.k; for (const y of [0, SHOW + 0.045]) for (let j = 0; j <= n; j++) { const [q, d] = at(j); m.point([q[0], y, q[1]], [d[0], 0, d[1]], q[0], y, 0.62); } m.grid(first, 2, n + 1, true); first = m.k; for (const d of [0, -0.02]) for (let j = 0; j <= n; j++) { const [q] = at(j); m.point([q[0], 0, q[1] + d], [0, -1, 0], q[0], d, 0.6); } m.grid(first, 2, n + 1, false); };
  out.pan = one(bow(0.19, 0.036, -1, 3)); out.cover = one(bow(0.145, 0.05, 1, 5));
  out.disc = one(m => { const n = 10, mid = m.point([0, -0.012, 0.004], [0, -1, 0], 0.5, 0.5, 0.42), ring = []; for (let j = 0; j <= n; j++) { const a = j / n * 2 * Math.PI, x = Math.cos(a), z = Math.sin(a); ring.push(m.point([x * 0.07, -0.01, z * 0.054], unit([x * 0.5, -1, z * 0.5]), x * 0.07, z * 0.05, 0.68)); } for (let j = 0; j < n; j++) m.face(mid, ring[j], ring[j + 1]); });
  out.drip = one(m => { const p = [[-0.088, 0], [-0.06, -0.045], [0, -0.08], [0.06, -0.045], [0.088, 0], [0, -0.03]].map(([x, z]) => m.point([x, -0.008, z], [x * 3, -0.95, z], x, z, 0.62)); for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) m.face(p[5], p[a], p[b]); });
  [T, made, fine] = was; return out;
}

// ---- growth, cloth and small things
/** a few blades of grass, only near */
export function tuft(x, y, z, size, n) {
  if (!fine) return; const m = mesh('grass'); for (let i = 0; i < n; i++) { const a = U(0, 6.283), l = size * U(0.45, 1.15), w = 0.0022 * (1 + size * 5), d = [Math.cos(a), Math.sin(a), 0], side = [-d[1], d[0], 0], b = add([x, y, z], d, U(0, 0.02)), out = l * U(0.15, 0.75), dry = rnd() ** 2, k = U(0.7, 1.25), c = [mix(0.12, 0.36, dry) * k, mix(0.2, 0.31, dry) * k, mix(0.05, 0.13, dry) * k], N = unit(add([0, 0, 1], d, 0.35)), first = m.k; for (let j = 0; j < 4; j++) { const s = j / 3, p = add(add(b, d, s * s * out), [0, 0, 1], (s - 0.3 * s ** 3) * l), q = w * (1 - s) ** 0.6; m.point(add(p, side, -q), N, 0, s * size, c.map(v => v * (0.45 + 0.55 * s))); m.point(add(p, side, q), N, 0, s * size, c.map(v => v * (0.45 + 0.55 * s))); } m.grid(first, 4, 2, false); }
}
/** hanging cloth, w wide and h long, from a point on its upper edge; dir: along x (0) or along y (1). It moves with the wind, more towards its lower edge */
export function cloth(x, y, z, w, h, tint, { dir = 0, folds = 3 } = {}) { const o = U(0, 6); skin('cloth', (a, b) => { const f = 0.03 * Math.sin(b * folds * 6.283 + o) * (0.4 + a); return dir ? [x + f, y + b * w, z - a * h] : [x + b * w, y + f, z - a * h]; }, 5, Math.max(6, Math.round(folds * 5)), { uv: (a, b) => [b * w, a * h], tint }); }
