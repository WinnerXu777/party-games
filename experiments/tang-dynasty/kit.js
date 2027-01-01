// Tang city: the tools every small part is made with. Grown from ../canal-street/kit.js; what is new here:
// real colours (a tint is the true colour of a surface), boxes that shade their neighbours by themselves, glazed tiles,
// cheap boxes, swept rails and tubes, and stamps (a part made once and set down many times).
// Metres; x along the wall, y inwards, z up; a front lies at y = 0 and looks to -y.
import { reseed, rnd, U, clamp, mix, smooth, add, dot, cross, unit, wob, turn, by, times } from './base.js';
export { reseed, rnd, U, clamp, mix, smooth, add, dot, cross, unit, wob, turn, by, times };

/** the plain colour of each material (linear light); a number as tint makes it lighter or darker, three numbers replace it */
export const BASE = {
  plaster: [0.74, 0.70, 0.62], rammed: [0.50, 0.39, 0.27], paving: [0.40, 0.39, 0.37], brick: [0.30, 0.29, 0.28], earth: [0.36, 0.285, 0.20], grass: [0.13, 0.17, 0.06],
  rock: [0.33, 0.31, 0.28], stone: [0.50, 0.48, 0.44], slab: [0.40, 0.385, 0.36], lacquer: [0.40, 0.065, 0.035], timber: [0.17, 0.10, 0.06], board: [0.24, 0.16, 0.10], bark: [0.16, 0.12, 0.09],
  tile: [0.085, 0.09, 0.10], lane: [0.085, 0.09, 0.10], bronze: [0.30, 0.21, 0.10], gold: [0.95, 0.62, 0.20], iron: [0.05, 0.05, 0.055], cloth: [0.7, 0.66, 0.6], silk: [0.6, 0.1, 0.07], paper: [0.82, 0.74, 0.58],
  dark: [0.012, 0.011, 0.01], clay: [0.42, 0.2, 0.11], ember: [1, 0.4, 0.1], flame: [1, 0.6, 0.2], glow: [1, 0.72, 0.4], skin: [0.55, 0.36, 0.25], mud: [0.12, 0.11, 0.08], ao: [0, 0, 0], jade: [0.3, 0.42, 0.34],
  pise: [0.50, 0.39, 0.27], thatch: [0.40, 0.31, 0.17], dyed: [0.5, 0.4, 0.3], felt: [0.45, 0.40, 0.32], fur: [0.4, 0.28, 0.17], leather: [0.26, 0.11, 0.06], grain: [0.6, 0.48, 0.25], bread: [0.58, 0.38, 0.17], fishskin: [0.30, 0.33, 0.34], meat: [0.44, 0.12, 0.09], bone: [0.72, 0.66, 0.52], glass: [0.3, 0.5, 0.5], dyewater: [0.1, 0.15, 0.3]
};
const rgb = (t, mat) => (t.length ? t : (BASE[mat] || [0.5, 0.5, 0.5]).map(v => v * t));
const code = v => clamp(Math.sqrt(Math.max(0, v)) * 200, 0, 255);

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
let registering = false; export const register = on => { registering = on; }, isRegistering = () => registering;
let minting = false;
/** where one can walk: floors (z, or a slope along one axis) and bars that stop you; both as boxes in the world */
export const WALK = { floors: [], bars: [], rooms: [], lamps: [], folk: [], lights: [], notes: [], spots: [] };
const span = (a, b) => { const p = place(a), q = place(b); return [0, 1, 2].map(i => Math.min(p[i], q[i])).concat([0, 1, 2].map(i => Math.max(p[i], q[i]))); };
export function bar(x0, x1, y0, y1, z0, z1) { if (registering && !minting) WALK.bars.push(span([x0, y0, z0], [x1, y1, z1])); }
/** a level floor, with a hole left out: [x0, x1, y0, y1] */
export function floor(x0, x1, y0, y1, z, hole = null) { if (!registering || minting) return; if (hole) { const [a, b, c, d] = hole; if (a > x0) floor(x0, a, y0, y1, z); if (b < x1) floor(b, x1, y0, y1, z); if (c > y0) floor(a, b, y0, c, z); if (d < y1) floor(a, b, d, y1, z); return; } const s = span([x0, y0, z], [x1, y1, z]); WALK.floors.push({ s, a: s[2], b: s[2], axis: -1, full: false }); }
/** a slope from z0 at y0 to z1 at y1 (made turned round if it runs along x). full: solid below */
export function slope(x0, x1, y0, y1, z0, z1, full = true) { if (!registering || minting) return; const p = place([x0, y0, z0]), q = place([x1, y1, z1]), d = aim([0, 1, 0]), axis = Math.abs(d[0]) > 0.7 ? 0 : 1; WALK.floors.push({ s: span([x0, y0, z0], [x1, y1, z1]), a: d[axis] > 0 ? p[2] : q[2], b: d[axis] > 0 ? q[2] : p[2], axis, full }); }
/** the inside of a building: less sky light reaches it */
export function room(x0, x1, y0, y1, z0, z1, k = 0.4) { if (registering && !minting) WALK.rooms.push([...span([x0, y0, z0], [x1, y1, z1]), k]); }
/** an opening that lets daylight into a room: a door or window in a wall that looks to -y, from x0 to x1 and z0 to z1; k: how much of the light comes through */
export function light(x0, x1, z0, z1, k) { if (!registering || minting) return; const nx = Math.max(1, Math.round((x1 - x0) / 1.1)), nz = Math.max(1, Math.round((z1 - z0) / 1.1)), n = aim([0, 1, 0]), area = (x1 - x0) * (z1 - z0) / nx / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) WALK.lights.push({ p: place([mix(x0, x1, (i + 0.5) / nx), 0.1, mix(z0, z1, (j + 0.5) / nz)]), n, w: area * k }); }
/** daylight at a point in a room: straight from the openings, and thrown back by floor and walls, most of it near the openings */
function daylight(r, p, n) {
  if (!r[7]) { r[7] = WALK.lights.filter(l => [0, 1, 2].every(i => l.p[i] > r[i] - 0.4 && l.p[i] < r[i + 3] + 0.4)); const [a, b, c] = [r[3] - r[0], r[4] - r[1], r[5] - r[2]]; r[8] = r[7].reduce((t, l) => t + l.w, 0) / (2 * (a * b + b * c + a * c)); } if (!r[7].length) return r[6];
  let e = 0, back = 0; for (const l of r[7]) { const d = add(p, l.p, -1), q = dot(d, d) + 0.35, c = dot(d, l.n), f = -dot(d, n); if (c <= 0) continue; if (f > 0) e += l.w * c * f / (q * q * Math.PI); back += l.w * c / (Math.sqrt(q) * (q + 5)); }
  return clamp(0.13 + 1.7 * e + 2.4 * r[8] + 0.16 * back, 0.14, 1);
}
let pane = ''; // set while window paper is made: its glow tells inside from outside by the old flat value
let boxes = [], cells = new Map(), known = new Map();
const REACH = 1.8, CELL = 2, RAYS = Array.from({ length: 16 }, (_, i) => { const z = 1 - (i + 0.5) / 16, r = Math.sqrt(1 - z), a = i * Math.PI * (3 - Math.sqrt(5)); return [r * Math.cos(a), r * Math.sin(a), Math.sqrt(z)]; });
export const forget = () => { boxes = []; cells = new Map(); known = new Map(); };
/** a box that holds back light: x0, x1, y0, y1, z0, z1 */
export function solid(x0, x1, y0, y1, z0, z1) { if (!registering) return; bar(x0, x1, y0, y1, z0, z1 - 0.02); floor(x0, x1, y0, y1, z1); veil(x0, x1, y0, y1, z0, z1); }
/** a box that only holds back light */
export function veil(x0, x1, y0, y1, z0, z1) {
  if (!registering) return;
  const p = place([x0, y0, z0]), q = place([x1, y1, z1]), b = [0, 1, 2].map(i => Math.min(p[i], q[i])).concat([0, 1, 2].map(i => Math.max(p[i], q[i]))); boxes.push(b);
  for (let i = Math.floor((b[0] - REACH) / CELL); i <= Math.floor((b[3] + REACH) / CELL); i++) for (let j = Math.floor((b[1] - REACH) / CELL); j <= Math.floor((b[4] + REACH) / CELL); j++) { const k = i * 4096 + j; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(b); }
}
export function openness(p, n) {
  const key = `${pane}${Math.round(p[0] / 0.16)},${Math.round(p[1] / 0.16)},${Math.round(p[2] / 0.16)},${Math.round(n[0] * 1.3)},${Math.round(n[1] * 1.3)},${Math.round(n[2] * 1.3)}`; let a = known.get(key); if (a !== undefined) return a;
  const x = unit(Math.abs(n[2]) < 0.9 ? [n[1], -n[0], 0] : [0, n[2], -n[1]]), y = cross(n, x), o = add(p, n, 0.03); let sum = 0;
  const near = (cells.get(Math.floor(o[0] / CELL) * 4096 + Math.floor(o[1] / CELL)) || []).filter(b => o[2] > b[2] - REACH && o[2] < b[5] + REACH && !(o[0] > b[0] && o[0] < b[3] && o[1] > b[1] && o[1] < b[4] && o[2] > b[2] && o[2] < b[5]));
  for (const r of RAYS) {
    const d = [x[0] * r[0] + y[0] * r[1] + n[0] * r[2], x[1] * r[0] + y[1] * r[1] + n[1] * r[2], x[2] * r[0] + y[2] * r[1] + n[2] * r[2]]; let best = d[2] < 0 && o[2] > 0 ? Math.min(REACH, -o[2] / d[2]) : REACH;
    for (const b of near) { let lo = 0, hi = best; for (let i = 0; i < 3 && lo < hi; i++) { const v = 1 / (d[i] || 1e-9), s = (b[i] - o[i]) * v, e = (b[i + 3] - o[i]) * v; lo = Math.max(lo, Math.min(s, e)); hi = Math.min(hi, Math.max(s, e)); } if (lo < hi) best = lo; }
    sum += best >= REACH ? 1 : Math.pow(Math.max(0, best / REACH), 0.7) * 0.85;
  }
  a = 0.08 + 0.92 * sum / RAYS.length; if (!minting) for (const r of WALK.rooms) if (p[0] > r[0] && p[0] < r[3] && p[1] > r[1] && p[1] < r[4] && p[2] > r[2] && p[2] < r[5]) { a *= pane ? r[6] : daylight(r, p, n); break; } if (!registering) known.set(key, a); return a;
}

// ---- one growing shape for each material
class Mesh {
  constructor() { this.k = 0; this.p = new Float32Array(3 << 10); this.n = new Int8Array(4 << 10); this.t = new Float32Array(2 << 10); this.c = new Uint8Array(4 << 10); this.f = []; }
  point(p, n, u, v, c, open = 1) {
    if (this.k * 3 + 3 > this.p.length) for (const a of 'pntc') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; }
    const k = this.k++; p = place(p); n = aim(n); if (!(n[0] * n[0] + n[1] * n[1] + n[2] * n[2] > 0.01)) n = [0, 0, 1]; this.p.set(p, k * 3); for (let i = 0; i < 3; i++) this.n[k * 4 + i] = clamp(Math.round(n[i] * 127), -127, 127); this.t[k * 2] = u; this.t[k * 2 + 1] = v;
    for (let i = 0; i < 3; i++) this.c[k * 4 + i] = code(c[i]); this.c[k * 4 + 3] = clamp(openness(p, n) * open * 255, 0, 255); return k;
  }
  face(a, b, c) { T.flip ? this.f.push(a, c, b) : this.f.push(a, b, c); }
  /** joins a rows of b points; the front looks to where rows x columns points (flip: the other way) */
  grid(k, a, b, flip, skip) { for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { if (skip?.(i, j)) continue; const q = k + i * b + j; if (flip) { this.face(q, q + 1, q + b); this.face(q + 1, q + b + 1, q + b); } else { this.face(q, q + b, q + 1); this.face(q + 1, q + b, q + b + 1); } } }
}
let made = null; export { getMade as made }; function getMade() { return made; } export let fine = true;                                          // fine: this is the version for near
/** goods that look like another stuff share its surface, so that they cost no drawing of their own */
const SAME = { felt: 'dyed', fur: 'dyed', grain: 'dyed', bread: 'paper', bone: 'paper', fishskin: 'silkroll', meat: 'skinfruit', leather: 'skinfruit', glass: 'glaze', dyewater: 'silkroll', signcloth: 'sign', signwood: 'sign', signboard: 'sign' };
export const mesh = k => made.shapes[k = SAME[k] || k] ||= new Mesh();
/** runs make and gives back its shapes and tiles. near = false: the version for far away */
export function collect(near, seed, make) { const was = [made, fine]; made = { shapes: {}, tiles: { pan: [], cover: [], disc: [], drip: [] }, glazed: { pan: [], cover: [], disc: [], drip: [] }, stamps: [], roofs: [] }; fine = near; reseed(seed); try { make(); return made; } finally { [made, fine] = was; } }
/** the same piece of chance for near and far, whatever was made before it */
export const chance = (...n) => reseed(n.reduce((a, b) => Math.imul(a ^ Math.round(b * 1000), 0x5bd1e995) ^ a >>> 13, 7));

/** the seven boards of the scan */
export const COLS = [[0, .132], [.132, .287], [.287, .422], [.422, .563], [.563, .707], [.707, .851], [.851, 1]];
const ONEBOX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
/** a box. r: how round the edges are; seg: how fine; rough: how uneven; grain: the axis the wood runs along; col: one board of the scan; skip: sides nobody sees, as 'y+'; keep: also there from far away */
export function block(mat, at, size, { R = ONEBOX, r = 0.006, seg = 1, grain = 2, scale = 1, tint = 1, rough = 0, lump = 0.15, col = null, skip = '', even = false, keep = false } = {}) {
  const o = [U(), U()], flip = rnd() < 0.5, k = even ? 1 : U(0.87, 1.07), off = [U(-50, 50), U(-50, 50), U(-50, 50)], h = size.map(v => v / 2), order = [...size].sort((a, b) => a - b);
  if (registering) { if (R === ONEBOX && order[0] > 0.18 && order[1] > 0.5) solid(at[0] - h[0], at[0] + h[0], at[1] - h[1], at[1] + h[1], at[2] - h[2], at[2] + h[2]); return; }
  if (!fine && !keep && order[1] < 0.07) return; const m = mesh(mat), c = rgb(tint, mat).map(v => v * k), round = fine && r > 0 && order[0] > 0.035; r = round ? Math.min(r, Math.min(...h) * 0.95) : 0; if (!fine) rough = 0;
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
  if (registering) return;
  const k = U(0.9, 1.05), o = [U(), U()]; if (!fine) { if (Math.max(r0, r1) < 0.035 && !keep) return; sides = Math.min(sides, 6); rows = Math.min(rows, 5); }
  const D = add(b, a, -1), L = Math.hypot(...D), z = unit(D), x = unit(cross(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = cross(z, x), m = mesh(mat), first = m.k, c = rgb(tint, mat).map(v => v * k), at = t => (bulge ? bulge(t) : r0 + (r1 - r0) * t);
  for (let i = 0; i <= rows; i++) { const t = i / rows, r = at(t), dr = (at(Math.min(1, t + 0.01)) - at(Math.max(0, t - 0.01))) / (0.02 * L); for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI, d = add(add([0, 0, 0], x, Math.cos(g)), y, Math.sin(g)); m.point(add(add(a, z, t * L), d, r), unit(add(d, z, -dr)), g * Math.max(r0, r1) / scale + o[0], t * L / scale + o[1], c, open); } }
  m.grid(first, rows + 1, sides + 1, true); if (!cap) return;
  for (const [t, s] of [[0, -1], [1, 1]]) { const N = z.map(v => v * s), r = at(t), q = add(a, z, t * L), mid = m.point(q, N, o[0], o[1], c.map(v => v * 0.8), open), ring = []; for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI; ring.push(m.point(add(add(q, x, r * Math.cos(g)), y, r * Math.sin(g)), N, o[0] + r * Math.cos(g) / scale, o[1] + r * Math.sin(g) / scale, c.map(v => v * 0.8), open)); } for (let j = 0; j < sides; j++) s > 0 ? m.face(mid, ring[j], ring[j + 1]) : m.face(mid, ring[j + 1], ring[j]); }
}
/** any surface: P(a, b) for a and b from 0 to 1. uv in metres unless given. both: seen from both sides */
export function skin(mat, P, na, nb, { uv = null, tint = 1, flip = false, both = false, open = 1, shade = null } = {}) {
  if (registering) return; const m = mesh(mat), c = rgb(tint, mat); if (!fine) { na = Math.max(1, Math.ceil(na / 3)); nb = Math.max(1, Math.ceil(nb / 3)); }
  for (const side of both ? [1, -1] : [1]) { const f = (side > 0) === flip, first = m.k; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) { const a = i / na, b = j / nb, e = 1e-3, p = P(a, b); let n = unit(cross(add(P(a, Math.min(1, b + e)), P(a, Math.max(0, b - e)), -1), add(P(Math.min(1, a + e), b), P(Math.max(0, a - e), b), -1))); if (!(Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) > 0.1)) { const a1 = clamp(a, 0.03, 0.97), b1 = clamp(b, 0.03, 0.97); n = unit(cross(add(P(a1, b1 + e), P(a1, b1 - e), -1), add(P(a1 + e, b1), P(a1 - e, b1), -1))); } if (!f) n = n.map(v => -v); const t = uv ? uv(a, b, p) : [p[0], p[2]], k = shade ? shade(a, b) : 1; m.point(p, n, t[0], t[1], c.map(v => v * k), open); } m.grid(first, na + 1, nb + 1, f); }
}
/** a flat wall from x0 to x1 and from z0 to top (a height, or a function of x) with holes [x0, x1, z0, z1]. The picture goes on in metres; its height is the height over the ground */
export function wall(mat, x0, x1, z0, top, y, { holes = [], tint = 1, shift = 0, wave = 0.007, back = false } = {}) {
  if (registering) return; const f = typeof top === 'function' ? top : () => top, m = mesh(mat), cell = fine ? 0.5 : 3, ticks = (a, b, more) => { const s = [a, ...more.filter(v => v > a + 0.01 && v < b - 0.01).sort((p, q) => p - q), b], o = [a]; for (let i = 1; i < s.length; i++) { const n = Math.max(1, Math.ceil((s[i] - s[i - 1]) / cell)); for (let k = 1; k <= n; k++) o.push(s[i - 1] + (s[i] - s[i - 1]) * k / n); } return o; };
  const bent = typeof top === 'function', high = bent ? Math.max(f(x0), f(x1), f((x0 + x1) / 2)) : top, X = ticks(x0, x1, [...holes.flatMap(h => [h[0], h[1]]), ...(bent ? [(x0 + x1) / 2] : [])]), Z = ticks(z0, high, holes.flatMap(h => [h[2], h[3]])), first = m.k, n = [0, back ? 1 : -1, 0], c = rgb(tint, mat);
  const lowTop = bent ? Math.min(f(x0), f(x1)) : high; for (const z of Z) for (const x of X) { const v = !bent || z <= lowTop ? z : z0 + (z - lowTop) / (high - lowTop) * (f(x) - lowTop) + lowTop - z0; m.point([x, y + (wave && fine ? wave * wob(x + shift, v, 3, 1.3) : 0), v], n, x + shift, place([0, 0, v])[2], c); }
  m.grid(first, Z.length, X.length, !back, (i, j) => { const x = (X[j] + X[j + 1]) / 2, z = (Z[i] + Z[i + 1]) / 2; return holes.some(h => x > h[0] && x < h[1] && z > h[2] && z < h[3]); });
}

// ---- tiled roofs. A roof is a surface P(u, s): u along the eave, s up the slope, both in metres. Near: single tiles; far: one bar for each lane
export const PITCH = 0.22, SHOW = 0.165;
function tile(kind, at, X, S, N, tint, long = 1, glaze = null) { if (T.flip) X = X.map(v => -v); const q = place(at), g = clamp(0.8 + 0.3 * (rnd() + rnd() - 1), 0.4, 1.15) * tint, w = U(-0.05, 0.07); const b = glaze || BASE.tile; (glaze ? made.glazed : made.tiles)[kind].push({ m: [...aim(X), ...aim(S).map(v => v * long), ...aim(N), ...q], c: [b[0] * g * (1 + w), b[1] * g, b[2] * g * (1 - w)], n: aim(N) }); }
const marks = () => ({ lane: made.shapes.lane?.f.length || 0, ...Object.fromEntries(['tiles', 'glazed'].map(k => [k, Object.fromEntries(Object.entries(made[k]).map(([n, l]) => [n, l.length]))])) });
export function tiled(P, u0, u1, len, { keep = null, tint = 0.8, slip = 0.01, under = true, rafters = 0.62, ends = true, moss = 0, glaze = null, edge = 99, soffit = 0.75, rafter = 0.8, down = 0 } = {}) {
  if (registering) return;
  const n = Math.max(1, Math.round((u1 - u0) / PITCH)), pitch = (u1 - u0) / n, rows = Math.floor(len / SHOW), frame = (u, s) => { const S = unit(add(P(u, s + 0.05), P(u, s - 0.05), -1)); let X = unit(add(P(u + 0.05, s), P(u - 0.05, s), -1)), N = cross(X, S); if (N[2] < 0) { N = N.map(v => -v); X = X.map(v => -v); } return [X, S, N]; };
  // a roof near by is there twice: as single tiles and as plain lanes. quarter.js shows the tiles only from close by, and nothing of a slope that looks away
  const roof = fine ? { from: marks(), seen: [] } : null; if (roof) for (const q of [0.04, 0.5, 0.96]) for (let j = 0; j <= 4; j++) { const u = mix(u0, u1, j / 4), s = len * q; roof.seen.push([...place(P(u, s)), ...aim(frame(u, clamp(s, 0.05, len - 0.05))[2])]); }
  for (let i = 0; i < n; i++) for (const [kind, u, up] of [['pan', u0 + (i + 0.25) * pitch, 0], ['cover', u0 + (i + 0.75) * pitch, 0.034]]) {
    const lane = U(0.92, 1.06) * tint; if (fine) {
      for (let k = 0; k < rows; k++) { const s = k * SHOW; if (keep && !keep(u, s + SHOW / 2)) continue; let [X, S, N] = frame(u, s + 0.08); const a = U(-0.02, 0.02) - 0.1; const S2 = unit(add(S, N, a)), X2 = unit(add(X, S, U(-0.03, 0.03))); tile(kind, add(add(P(u, s - (rnd() < slip ? U(0.01, 0.05) : 0)), N, 0.055 + up), X, U(-0.004, 0.004)), X2, S2, cross(X2, S2)[2] < 0 ? cross(S2, X2) : cross(X2, S2), lane * (1 - moss * smooth(-0.2, 0.8, wob(u, s, 1, 0.9)) * 0.35), 1, glaze && s < edge ? glaze : null); }
      if (ends && (!keep || keep(u, 0.02))) { const [X, S, N] = frame(u, 0.05); tile(kind === 'cover' ? 'disc' : 'drip', add(P(u, -0.006), N, 0.05 + up), X, S, N, lane, 1, glaze); }
    }
    {
      let a = 0, b = len; if (keep) { while (a < len && !keep(u, a)) a += 0.1; b = a; while (b < len && keep(u, b)) b += 0.1; } if (b - a < 0.1) continue; const m = mesh('lane'), first = m.k, cuts = fine || glaze && edge < b - a ? 3 : 2, w = kind === 'cover' ? !fine ? [[-0.07, 0, -0.8], [0, 0.05, 0], [0.07, 0, 0.8]] : [[-0.07, 0, -0.8], [-0.04, 0.045, -0.4], [0.04, 0.045, 0.4], [0.07, 0, 0.8]] : [[-0.09, 0.02, 0.3], [0.09, 0.02, -0.3]];
      for (let k = 0; k <= cuts; k++) { const s = glaze && edge < b - a ? [a, a + edge, a + edge + 0.02, b][k] : mix(a, b, k / cuts), lc = (glaze && (s - a < edge + 0.01) ? glaze : BASE.lane).map(v => v * lane), [X, , N] = frame(u, clamp(s, 0.05, len - 0.05)); for (const [x, h, q] of w) m.point(add(add(P(u, s), X, x), N, 0.055 + up + h), unit(add(N, X, q)), u + x, s, lc); } const [X] = frame(u, len / 2); m.grid(first, cuts + 1, w.length, X[0] * (frame(u, len / 2)[1][1]) - X[1] * (frame(u, len / 2)[1][0]) > 0);
    }
  }
  if (roof) { roof.to = marks(); made.roofs.push(roof); }
  if (under) { const [X, S] = frame((u0 + u1) / 2, len / 2), up = X[0] * S[1] - X[1] * S[0] > 0; for (const [d, s] of [[0.012, 1], [-0.012, -1]]) { const m = mesh('board'), first = m.k, a = fine ? 6 : 3, b = Math.max(2, Math.ceil((u1 - u0) / (fine ? 0.8 : 2))); for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) { const u = mix(u0, u1, j / b); let v = len * i / a; if (keep) while (v > 0 && !keep(u, v)) v -= 0.05; const N = frame(u, clamp(v, 0.05, len - 0.05))[2]; m.point(add(P(u, v), N, d), N.map(q => q * s), v / 2, u / 2, rgb(soffit, 'board')); } const e = frame(u0, 0.1); const right = cross(add(P(u1, 0.1), P(u0, 0.1), -1), e[1])[2] > 0; m.grid(first, a + 1, b + 1, right === (s > 0)); } }
  if (fine && rafters) for (let i = 0; i < Math.round((u1 - u0) / 0.24); i++) { const u = u0 + 0.12 + i * 0.24; if (u > u1 - 0.05 || (keep && !keep(u, rafters * 0.7))) continue; const N = frame(u, 0.1)[2]; tube('timber', add(P(u, 0.03), N, -0.05), add(P(u, rafters), N, -0.05), 0.045, { sides: 5, tint: rafter, cap: true }); }
}
/** the shapes the tiles are copies of */
const WHITE = [1, 1, 1];
export function tileShapes(light = false) {
  const out = {}, was = [T, made, fine]; T = ONE; fine = true; const one = f => { made = { shapes: {} }; f(mesh('s')); const s = made.shapes.s; for (let i = 0; i < s.k; i++) s.c[i * 4 + 3] = 255; for (let i = 0; i < s.k; i++) for (let j = 0; j < 3; j++) s.c[i * 4 + j] = 200; return s; };
  const bow = (w, rise, up, n) => m => { const r = (w * w / 4 + rise * rise) / (2 * rise), top = Math.asin(Math.min(1, w / 2 / r)), at = j => { const a = top * (j / n * 2 - 1); return [[r * Math.sin(a), up * (r * Math.cos(a) - (r - rise))], [Math.sin(a) * up, Math.cos(a)]]; }; let first = m.k; for (const y of [0, SHOW + 0.045]) for (let j = 0; j <= n; j++) { const [q, d] = at(j); m.point([q[0], y, q[1]], [d[0], 0, d[1]], q[0], y, WHITE); } m.grid(first, 2, n + 1, true); first = m.k; for (const d of [0, -0.02]) for (let j = 0; j <= n; j++) { const [q] = at(j); m.point([q[0], 0, q[1] + d], [0, -1, 0], q[0], d, WHITE); } m.grid(first, 2, n + 1, false); };
  out.pan = one(bow(0.19, 0.036, -1, light ? 2 : 3)); out.cover = one(bow(0.145, 0.05, 1, light ? 3 : 5));
  out.disc = one(m => { const n = 10, mid = m.point([0, -0.012, 0.004], [0, -1, 0], 0.5, 0.5, WHITE), ring = []; for (let j = 0; j <= n; j++) { const a = j / n * 2 * Math.PI, x = Math.cos(a), z = Math.sin(a); ring.push(m.point([x * 0.07, -0.01, z * 0.054], unit([x * 0.5, -1, z * 0.5]), x * 0.07, z * 0.05, WHITE)); } for (let j = 0; j < n; j++) m.face(mid, ring[j], ring[j + 1]); });
  out.drip = one(m => { const p = [[-0.088, 0], [-0.06, -0.045], [0, -0.08], [0.06, -0.045], [0.088, 0], [0, -0.03]].map(([x, z]) => m.point([x, -0.008, z], [x * 3, -0.95, z], x, z, WHITE)); for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) m.face(p[5], p[a], p[b]); });
  [T, made, fine] = was; return out;
}

// ---- growth, cloth and small things
/** a few blades of grass, only near */
export function tuft(x, y, z, size, n) {
  if (!fine || registering) return; const m = mesh('blade'); for (let i = 0; i < n; i++) { const a = U(0, 6.283), l = size * U(0.45, 1.15), w = 0.0022 * (1 + size * 5), d = [Math.cos(a), Math.sin(a), 0], side = [-d[1], d[0], 0], b = add([x, y, z], d, U(0, 0.02)), out = l * U(0.15, 0.75), dry = rnd() ** 2, k = U(0.7, 1.25), c = [mix(0.12, 0.36, dry) * k, mix(0.2, 0.31, dry) * k, mix(0.05, 0.13, dry) * k], N = unit(add([0, 0, 1], d, 0.35)), first = m.k; for (let j = 0; j < 4; j++) { const s = j / 3, p = add(add(b, d, s * s * out), [0, 0, 1], (s - 0.3 * s ** 3) * l), q = w * (1 - s) ** 0.6; m.point(add(p, side, -q), N, 0, s * size, c.map(v => v * (0.45 + 0.55 * s))); m.point(add(p, side, q), N, 0, s * size, c.map(v => v * (0.45 + 0.55 * s))); } m.grid(first, 4, 2, false); }
}
/** hanging cloth, w wide and h long, from a point on its upper edge; dir: along x (0) or along y (1). It moves with the wind, more towards its lower edge */
export function cloth(x, y, z, w, h, tint, { dir = 0, folds = 3 } = {}) { const o = U(0, 6); skin('cloth', (a, b) => { const f = 0.03 * Math.sin(b * folds * 6.283 + o) * (0.4 + a); return dir ? [x + f, y + b * w, z - a * h] : [x + b * w, y + f, z - a * h]; }, 5, Math.max(6, Math.round(folds * 5)), { uv: (a, b) => [b * w, a * h], tint }); }

// ---- new for Tang
/** a cheap box with sharp edges: for the many small pieces that nobody looks at from a hand's width */
export function box(mat, at, size, { tint = 1, R = ONEBOX, scale = 1, skip = '', grain = 2, open = 1 } = {}) {
  if (registering) { const o = [...size].sort((a, b) => a - b); if (R === ONEBOX && o[0] > 0.18 && o[1] > 0.5) solid(at[0] - size[0] / 2, at[0] + size[0] / 2, at[1] - size[1] / 2, at[1] + size[1] / 2, at[2] - size[2] / 2, at[2] + size[2] / 2); return; }
  const m = mesh(mat), k = U(0.93, 1.05), c = rgb(tint, mat).map(v => v * k), o = [U(), U()], h = size.map(v => v / 2);
  for (let d = 0; d < 3; d++) for (const s of [-1, 1]) {
    if (skip.includes('xyz'[d] + (s < 0 ? '-' : '+'))) continue; const [a, b] = [0, 1, 2].filter(i => i !== d), g = d !== grain ? grain : a, w = g === a ? b : a, n = [0, 0, 0], first = m.k; n[d] = s;
    for (const i of [-1, 1]) for (const j of [-1, 1]) { const q = [0, 0, 0]; q[a] = i * h[a]; q[b] = j * h[b]; q[d] = s * h[d]; m.point(add(by(R, q), at), by(R, n), (q[w] + at[w]) / scale + o[0], (q[g] + at[g]) / scale + o[1], c, open); }
    m.grid(first, 2, 2, (s > 0) === (d === 1));
  }
}
/** a bar with a rectangular section that follows points: ridges, eave boards, handrails, kerbs. The first point's side is worked out flat, so it never twists */
export function rail(mat, pts, w, h, { tint = 1, scale = 1, taper = 1, closed = false, open = 1 } = {}) {
  if (registering) return; const m = mesh(mat), c = rgb(tint, mat), n = pts.length, o = U(); let run = 0;
  const secs = pts.map((p, i) => { const a = pts[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], t = unit(add(b, a, -1)), side = unit(Math.abs(t[2]) > 0.98 ? [1, 0, 0] : [t[1], -t[0], 0]), up = cross(side, t), k = mix(1, taper, i / (n - 1)); if (i) run += Math.hypot(...add(p, pts[i - 1], -1)); return { p, side, up: up[2] < 0 ? up.map(v => -v) : up, k, run }; });
  for (const [sx, su, nx, nu] of [[[-1, 1], [1, 1], 0, 1], [[-1, 1], [-1, -1], 0, -1], [[1, 1], [-1, 1], 1, 0], [[-1, -1], [-1, 1], -1, 0]]) {
    const first = m.k; for (const s of secs) for (const j of [0, 1]) m.point(add(add(s.p, s.side, sx[j] * w / 2 * s.k), s.up, su[j] * h / 2 * s.k), add(s.side.map(v => v * nx), s.up, nu), j * (nx ? h : w) / scale + o, s.run / scale, c, open);
    const q = m.p, f0 = first * 3, A = i => [q[f0 + i * 3], q[f0 + i * 3 + 1], q[f0 + i * 3 + 2]], N = cross(add(A(2), A(0), -1), add(A(1), A(0), -1)), want = aim(add(secs[0].side.map(v => v * nx), secs[0].up, nu)); m.grid(first, n, 2, dot(N, want) < 0 !== T.flip);
  }
  if (!closed) for (const [i, d] of [[0, -1], [n - 1, 1]]) { const s = secs[i], t = unit(cross(s.up, s.side)).map(v => v), out = unit(add(pts[i], pts[i ? i - 1 : 1], -1)), first = m.k; for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) m.point(add(add(s.p, s.side, a * w / 2 * s.k), s.up, b * h / 2 * s.k), out, a * w / 2, b * h / 2, c, open); const N = cross(s.side, s.up); m.grid(first, 2, 2, dot(N, out) < 0); }
}
const spline = (pts, u) => { const n = pts.length - 1, s = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), t = s - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n, i + 2)]; return [0, 1, 2].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)); };
/** a smooth tube through points; rad(t, angle) is its thickness: trunks, branches, tails, ropes */
export function limb(mat, pts, rad, { rows = 12, sides = 8, tint = 1, scale = 1, cap = true } = {}) {
  if (registering) return; if (!fine) { rows = Math.max(3, Math.round(rows / 2)); sides = Math.max(5, Math.round(sides * 0.6)); } const m = mesh(mat), c = rgb(tint, mat), first = m.k, P = Array.from({ length: rows + 1 }, (_, i) => spline(pts, i / rows)); let x = null, run = 0; const o = U();
  for (let i = 0; i <= rows; i++) { const t = unit(add(P[Math.min(rows, i + 1)], P[Math.max(0, i - 1)], -1)); x = unit(x ? add(x, t, -dot(x, t)) : cross(Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], t)); const y = cross(t, x); if (i) run += Math.hypot(...add(P[i], P[i - 1], -1)); for (let j = 0; j <= sides; j++) { const a = j / sides * 2 * Math.PI, d = add(x.map(v => v * Math.cos(a)), y, Math.sin(a)), r = rad(i / rows, a); m.point(add(P[i], d, r), d, j / sides * Math.max(1, Math.round(rad(0.2, 0) * 6.283 / scale * 2) / 2), run / scale + o, c); } }
  m.grid(first, rows + 1, sides + 1, true); if (cap) { const e = m.point(P[rows], unit(add(P[rows], P[rows - 1], -1)), 0, 0, c); for (let j = 0; j < sides; j++) m.face(e, first + rows * (sides + 1) + j, first + rows * (sides + 1) + j + 1); }
}
/** a flat picture on four corners: below left, below right, above right, above left */
export function sheet(mat, a, b, c, d, { tint = 1, uv = [0, 0, 1, 1], open = 1, both = false } = {}) {
  if (registering) return; pane = mat === 'window' ? 'w' : ''; const m = mesh(mat), n = unit(cross(add(b, a, -1), add(d, a, -1))), col = rgb(tint, mat); for (const s of both ? [1, -1] : [1]) { const N = n.map(v => v * s), k = [m.point(a, N, uv[0], uv[1], col, open), m.point(b, N, uv[2], uv[1], col, open), m.point(c, N, uv[2], uv[3], col, open), m.point(d, N, uv[0], uv[3], col, open)]; if (s > 0) { m.face(k[0], k[1], k[2]); m.face(k[0], k[2], k[3]); } else { m.face(k[0], k[2], k[1]); m.face(k[0], k[3], k[2]); } } pane = '';
}
/** a soft dark patch where something stands on the ground */
export function ground(x, y, z, rx, ry = rx, k = 0.6) { if (registering) return; const m = mesh('ao'), mid = m.point([x, y, z + 0.012], [0, 0, 1], 0.5, 0.5, [k, k, k]), n = 14, ring = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; ring.push(m.point([x + Math.cos(a) * rx, y + Math.sin(a) * ry, z + 0.012], [0, 0, 1], 0, 0, [0, 0, 0])); } for (let i = 0; i < n; i++) m.face(mid, ring[i], ring[i + 1]); }
/** a stamp: a part that is made once, at the origin, and set down many times. size: one number or three */
const makers = new Map(); export const define = (name, make) => makers.set(name, make);
/** what stands here and can be used: a bed, a loom, a stove, a seat, a house */
export function note(kind, x, y, z = 0, angle = 0, more = {}) { if (!registering || minting) return; const d = aim([Math.sin(angle), -Math.cos(angle), 0]); WALK.notes.push({ kind, p: place([x, y, z]), a: Math.atan2(d[0], -d[1]), ...more }); }
/** a place of the town that says itself what people do there. slots: [x, y, turn, act, is it the keeper, z] */
export function spot(kind, name, x, y, z = 0, { slots = [], face, ...more } = {}) { if (!registering || minting) return; const turned = t => { const d = aim([Math.sin(t), -Math.cos(t), 0]); return Math.atan2(d[0], -d[1]); }, p = place([x, y, z]); WALK.spots.push({ kind, name, x: p[0], y: p[1], z: p[2], ...more, ...(face !== undefined && { face: turned(face) }), slots: slots.map(([a, b, t, act, host, c]) => { const q = place([a, b, c ?? z]); return { x: q[0], y: q[1], z: q[2], turn: turned(t), act, ...(host && { host: true }) }; }) }); }
/** somebody stands or sits here: a role of figures.js, looking to -y turned by angle */
export function folk(role, x, y, z = 0, angle = 0, more = {}) { if (!registering || minting) return; const d = aim([Math.sin(angle), -Math.cos(angle), 0]); WALK.folk.push({ role, p: place([x, y, z]), a: Math.atan2(d[0], -d[1]), ...more }); }
export function stamp(name, make, [x, y, z = 0] = [0, 0, 0], { angle = 0, size = 1, tint = 1, open = null } = {}) {
  makers.set(name, make); if (registering) { if (!minting && /lamp/.test(name)) WALK.lamps.push({ name, p: place([x, y, z]) }); return; } const Q = turn(0, 0, angle), s = size.length ? size : [size, size, size];
  const at = place([x, y, z]); made.stamps.push({ name, m: [0, 1, 2].flatMap(i => aim(Q[i]).map(v => v * s[i])).concat(at), c: tint.length ? tint : [tint, tint, tint], a: open ?? openness(add(at, [0, 0, 0.4]), [0, 0, 1]) });
}
/** makes the part behind a stamp, away from everything else, with its own small shadows */
export function mint(name, near) {
  const was = [T, boxes, cells, known]; T = ONE; minting = true; forget(); try { registering = true; collect(near, 1, makers.get(name)); registering = false; return collect(near, 1, makers.get(name)); } finally { registering = minting = false; [T, boxes, cells, known] = was; }
}

/** a level sheet with a hole in it, seen from above (or from below) */
const room2 = (a, b, c, d, z) => { const p = place([(a + b) / 2, (c + d) / 2, z]); return WALK.rooms.some(r => p[0] > r[0] && p[0] < r[3] && p[1] > r[1] && p[1] < r[4] && p[2] > r[2] && p[2] < r[5]); };
export function deck(mat, x0, x1, y0, y1, z, { hole = null, tint = 1, down = false, s = 2 } = {}) { const part = (a, b, c, d) => { if (b - a < 0.02 || d - c < 0.02) return; const uv = [a / s, c / s, b / s, d / s]; if (fine && room2(a, b, c, d, z)) { const n = Math.max(1, Math.round((b - a) / 0.9)), m = Math.max(1, Math.round((d - c) / 0.9)); skin(mat, (u, v) => [mix(a, b, u), mix(c, d, v), z], n, m, { tint, flip: down, uv: (u, v, p) => [p[0] / s, p[1] / s] }); return; } down ? sheet(mat, [a, d, z], [b, d, z], [b, c, z], [a, c, z], { tint, uv: [uv[0], uv[3], uv[2], uv[1]] }) : sheet(mat, [a, c, z], [b, c, z], [b, d, z], [a, d, z], { tint, uv }); }; if (!hole) return part(x0, x1, y0, y1); const [a, b, c, d] = hole; part(x0, a, y0, y1); part(b, x1, y0, y1); part(a, b, y0, c); part(a, b, d, y1); }
