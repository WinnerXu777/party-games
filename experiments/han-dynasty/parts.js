// The parts of a Han house, each made of the tools in kit.js: walls, columns, brackets, windows, doors, roofs, stairs, railings.
// A part is made with its front at the south; its measures are arguments, so that no two houses need be the same.
import { box, beam, rod, pot, sheet, plate, painted, picture, roundel, lying, cast, trim, tiny, at, floor, solid, place, ink, U, rnd, pick, mix, clamp, add, sub, cross, unit, len, KINDS } from './kit.js';
import { SCULPT } from './sculpt.js';

export const RED = '#742317', DEEP = '#521a13', BLACK = '#1d1916', WOOD = '#5b4230', PALE = '#80623f', WHITE = '#d9cfba', CREAM = '#cdbb95', OCHRE = '#b88a4a', GREY = '#5d6264';

// ---- walls
/** one face of a wall with holes [x0, x1, z0, z1] in it */
function face(m, x0, x1, z0, z1, y, back, holes, tint, k) {
  const ticks = (a, b, more, cell) => { const s = [...new Set([a, ...more.filter(v => v > a + 0.01 && v < b - 0.01), b])].sort((p, q) => p - q), o = [a]; for (let i = 1; i < s.length; i++) { const n = Math.max(1, Math.ceil((s[i] - s[i - 1]) / cell)); for (let j = 1; j <= n; j++) o.push(s[i - 1] + (s[i] - s[i - 1]) * j / n); } return o; };
  const X = ticks(x0, x1, holes.flatMap(h => [h[0], h[1]]), 0.8), Z = ticks(z0, z1, holes.flatMap(h => [h[2], h[3]]), 0.7), off = rnd() * 3;
  for (let i = 0; i < Z.length - 1; i++) { let a = 0; const open = j => holes.some(h => (X[j] + X[j + 1]) / 2 > h[0] && (X[j] + X[j + 1]) / 2 < h[1] && (Z[i] + Z[i + 1]) / 2 > h[2] && (Z[i] + Z[i + 1]) / 2 < h[3]);
    while (a < X.length - 1) { if (open(a)) { a++; continue; } let b = a + 1; while (b < X.length - 1 && !open(b)) b++; const A = a, n = b - a; sheet(m, (u, v) => [X[A + Math.round(v * n)] ?? mix(X[A], X[b], v), y, mix(Z[i], Z[i + 1], u)], 1, n, { tint, k, normal: () => [0, back ? 1 : -1, 0], uv: (u, v, p) => [p[0] + off, p[2]] }); a = b; } }
}
/** a wall along x with its outer face at y = 0, t thick. holes that reach the floor can be walked through */
export function wall(x0, x1, z0, z1, t, { holes = [], out = ['plaster', WHITE], inn = out, k = 1, top = false, block = true, ends = false } = {}) {
  face(out[0], x0, x1, z0, z1, 0, false, holes, out[1], k); face(inn[0], x0, x1, z0, z1, t, true, holes, inn[1], k);
  for (const h of holes) { const [a, b, c, d] = h, S = (P, n) => sheet(out[0], P, 1, 1, { tint: out[1], k, normal: () => n, uv: (u, v, p) => [p[0] + p[1], p[2]] }); S((u, v) => [a, u * t, mix(c, d, v)], [1, 0, 0]); S((u, v) => [b, u * t, mix(c, d, v)], [-1, 0, 0]); if (d < z1) S((u, v) => [mix(a, b, v), u * t, d], [0, 0, -1]); if (c > z0 + 0.01) S((u, v) => [mix(a, b, v), u * t, c], [0, 0, 1]); }
  if (top) sheet(out[0], (u, v) => [mix(x0, x1, v), u * t, z1], 1, Math.ceil((x1 - x0) / 1.2), { tint: out[1], k, normal: () => [0, 0, 1], uv: (u, v, p) => [p[0], p[1]] });
  if (ends) for (const [x, s] of [[x0, -1], [x1, 1]]) sheet(out[0], (u, v) => [x, u * t, mix(z0, z1, v)], 1, Math.ceil((z1 - z0) / 1.2), { tint: out[1], k, normal: () => [s, 0, 0], uv: (u, v, p) => [p[1], p[2]] });
  if (block) { let a = x0; for (const h of holes.filter(h => h[2] < z0 + 0.3).sort((p, q) => p[0] - q[0])) { if (h[0] > a) solid(a, 0, h[0], t, z0, z1); a = h[1]; } if (a < x1) solid(a, 0, x1, t, z0, z1); }
}
/** a leaning wall of pounded earth, with little steps in its layers: foot x0..x1, y0..y1; it leans in by lean on every side it has */
export function mound(x0, y0, x1, y1, z0, z1, lean, { m = 'earth', tint, sides = 'snew', top = true, wear = 0.06, block = true } = {}) {
  const f = (t) => lean * t, n = Math.ceil((z1 - z0) / 1.1), bump = (a, t, o) => { const z = mix(z0, z1, t) * 0.42 + o; return wear * (Math.sin(a * 1.7 + z) * 0.5 + Math.sin(a * 0.63 + z * 2.1) * 0.7 + Math.sin(a * 4.1 + z * 3) * 0.2) * (t < 1 ? 1 : 0.4); }, X = (a, t) => mix(x0 + f(t), x1 - f(t), a), Y = (a, t) => mix(y0 + f(t), y1 - f(t), a);
  const P = { s: (a, t) => [X(a, t), y0 + f(t) + bump(X(a, t), t, 0)], n: (a, t) => [X(a, t), y1 - f(t) - bump(X(a, t), t, 5)], w: (a, t) => [x0 + f(t) + bump(Y(a, t), t, 9) * (a > 0 && a < 1 ? 1 : 0), Y(a, t)], e: (a, t) => [x1 - f(t) - bump(Y(a, t), t, 2) * (a > 0 && a < 1 ? 1 : 0), Y(a, t)] };
  for (const s of sides) { const L = 'sn'.includes(s) ? x1 - x0 : y1 - y0; sheet(m, (t, a) => [...P[s](a, t), mix(z0, z1, t)], n, Math.max(1, Math.ceil(L / 1.1)), { tint, flip: s === 'n' || s === 'w', uv: (t, a, p) => ['sn'.includes(s) ? p[0] : p[1], p[2]] }); }
  if (top) sheet(m === 'earth' ? 'dirt' : m, (a, b) => [mix(x0 + lean, x1 - lean, b), mix(y0 + lean, y1 - lean, a), z1], Math.ceil((y1 - y0) / 1.3), Math.ceil((x1 - x0) / 1.3), { tint, normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]] });
  if (block) solid(x0, y0, x1, y1, z0, z1);
}
/** a flat ground or floor made of one stuff */
export function ground(m, x0, y0, x1, y1, z, { tint, k = 1, cell = 1.2, walk = true } = {}) { sheet(m, (a, b) => [mix(x0, x1, b), mix(y0, y1, a), z], Math.max(1, Math.ceil((y1 - y0) / cell)), Math.max(1, Math.ceil((x1 - x0) / cell)), { tint, k, normal: () => [0, 0, 1], uv: (a, b, p) => [p[0], p[1]] }); if (walk) floor(x0, y0, x1, y1, z); }
/** a platform with a stone rim: the ground on which a house stands */
export function platform(x0, y0, x1, y1, z0, z1, { m = 'ashlar', top = 'brick', rim = 0.32, tint, topTint } = {}) {
  const h = z1 - z0; box(m, x0, y0, z0 - 0.3, x1, y1, z1 - 0.13, { skip: 'z- z+', seg: 1.2, r: 0.02, tint }); const e = 0.04;
  for (const [a, b, c, d] of [[x0 - e, y0 - e, x1 + e, y0 + rim], [x0 - e, y1 - rim, x1 + e, y1 + e], [x0 - e, y0 + rim, x0 + rim, y1 - rim], [x1 - rim, y0 + rim, x1 + e, y1 - rim]]) box('stone', a, b, z1 - 0.14, c, d, z1, { skip: 'z-', tint: tint || '#94917f', r: 0.015, grain: c - a > d - b ? 0 : 1 });
  ground(top, x0 + rim, y0 + rim, x1 - rim, y1 - rim, z1, { tint: topTint, walk: false }); floor(x0 - e, y0 - e, x1 + e, y1 + e, z1); if (h > 0.42) solid(x0, y0, x1, y1, z0, z1);
}

// ---- timber
/** a column on its stone, tapering a little. eight: an eight-sided one */
export function column(x, y, z0, z1, r, { tint = RED, foot = BLACK, eight = false, base = true, m = 'lacquer', half = false } = {}) {
  if (base) pot('stone', x, y, z0, [[r * 1.75, -0.04], [r * 1.75, 0.05], [r * 1.5, 0.13], [r * 1.2, 0.16]], { sides: 12 }); const b = base ? 0.14 : 0;
  if (foot) rod(m, [x, y, z0 + b], [x, y, z0 + 0.62], r * 1.015, { sides: eight ? 8 : 12, tint: foot, flat: eight, cap: false });
  rod(m, [x, y, z0 + (foot ? 0.62 : b)], [x, y, z1], r, { r1: r * 0.86, sides: eight ? 8 : 12, tint, flat: eight, cap: false }); if (!half) solid(x - r, y - r, x + r, y + r, z0, z1);
}
/** the wooden cushion block at the foot and the ends of a bracket */
export function dou(x, y, z, s, { tint = RED } = {}) { const h = s * 0.62; box('lacquer', x - s / 2, y - s / 2, z + h * 0.42, x + s / 2, y + s / 2, z + h, { tint, r: 0.01, skip: 'z-' }); rod('lacquer', [x, y, z], [x, y, z + h * 0.43], s * 0.5, { prof: [[0, s * 0.5], [0.55, s * 0.55], [1, s * 0.707]], sides: 4, twist: Math.PI / 4, tint, flat: true, cap: false }); return h; }
/** a bow-shaped arm, l long, along x */
function arm(x, y, z, l, h, d, tint) { const p = [[-l / 2, h], [-l / 2, h * 0.55], [-l * 0.46, h * 0.25], [-l * 0.36, h * 0.04], [-l * 0.2, 0], [l * 0.2, 0], [l * 0.36, h * 0.04], [l * 0.46, h * 0.25], [l / 2, h * 0.55], [l / 2, h], [l * 0.28, h], [l * 0.2, h * 0.84], [l * 0.1, h], [-l * 0.1, h], [-l * 0.2, h * 0.84], [-l * 0.28, h]]; at(x, y, z, () => plate('lacquer', p, -d / 2, d, { tint })); }
/** one block and three: the bracket of the Han, 0.62 s high. out: how far a second one is carried to the front */
export function bracket(x, y, z, s = 1, { tint = RED, block = BLACK, out = 0, arms = 1 } = {}) {
  at(x, y, z, () => { const h = dou(0, 0, 0, 0.42 * s, { tint: block }); arm(0, 0, h * 0.75, 1.5 * s, 0.24 * s, 0.17 * s, tint); const t = h * 0.75 + 0.24 * s; for (const i of [-1, 0, 1]) dou(i * 0.6 * s, 0, t, 0.25 * s, { tint: block });
    if (out) { beam('lacquer', [0, 0.35, h * 0.75 + 0.1 * s], [0, -out - 0.12, h * 0.75 + 0.14 * s], 0.17 * s, 0.24 * s, { tint }); const q = h * 0.75 + 0.24 * s; dou(0, -out, q, 0.27 * s, { tint: block }); arm(0, -out, q + 0.13 * s, 1.35 * s, 0.22 * s, 0.16 * s, tint); for (const i of [-1, 0, 1]) dou(i * 0.55 * s, -out, q + 0.35 * s, 0.22 * s, { tint: block }); } });
  return 0.62 * s;
}
/** a painted band on the front of a beam from x0 to x1 */
export function band(name, x0, x1, z0, z1, y, { back = false } = {}) { const l = x1 - x0, one = (z1 - z0) * 5, n = Math.max(1, Math.round(l / one)); for (let i = 0; i < n; i++) picture(name, x0 + l * i / n, x0 + l * (i + 1) / n, z0, z1, y, { back, rough: 0.6 }); }

// ---- windows and doors
/** a window with upright bars, or with a lozenge lattice, in a hole x0..x1, z0..z1 of a wall t thick */
export function lattice(x0, x1, z0, z1, t, { kind = 'bars', tint = RED } = {}) {
  const f = 0.09, y0 = -0.03, y1 = t + 0.03; for (const [a, b, c, d] of [[x0 - 0.02, x1 + 0.02, z0 - 0.05, z0 + f], [x0 - 0.02, x1 + 0.02, z1 - f, z1 + 0.05], [x0 - 0.03, x0 + f, z0 + f, z1 - f], [x1 - f, x1 + 0.03, z0 + f, z1 - f]]) box('lacquer', a, y0, c, b, y1, d, { tint, r: 0.01 });
  trim(() => { const a = x0 + f, b = x1 - f, c = z0 + f, d = z1 - f, y = t / 2, w = b - a, h = d - c;
    if (kind === 'bars') { const n = Math.round(w / 0.13); for (let i = 0; i < n; i++) { const x = a + (i + 0.5) * w / n; rod('lacquer', [x, y, c], [x, y, d], 0.036, { sides: 4, flat: true, cap: false, tint }); } beam('lacquer', [a, y, (c + d) / 2], [b, y, (c + d) / 2], 0.05, 0.05, { tint }); }
    else { const s = 0.27, line = (x, sg) => { let p = [x, c], q = [x + sg * h, d]; const cl = (p, q) => { if (p[0] < a) { p[1] += (a - p[0]) / (q[0] - p[0]) * (q[1] - p[1]); p[0] = a; } if (p[0] > b) { p[1] += (b - p[0]) / (q[0] - p[0]) * (q[1] - p[1]); p[0] = b; } }; if (Math.max(p[0], q[0]) <= a || Math.min(p[0], q[0]) >= b) return; cl(p, q); cl(q, p); if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.08) beam('lacquer', [p[0], y + sg * 0.012, p[1]], [q[0], y + sg * 0.012, q[1]], 0.035, 0.035, { tint, seg: 9 }); }; for (let x = a - Math.ceil(h / s) * s; x < b; x += s) line(x, 1); for (let x = a; x < b + h + s; x += s) line(x, -1); } });
}
/** a bronze beast face with its ring, on a door */
export function knocker(x, y, z, s = 1) { trim(() => { at(x, y, z, () => { plate('bronze', [[-0.09, 0.07], [-0.12, 0.13], [-0.05, 0.1], [0, 0.15], [0.05, 0.1], [0.12, 0.13], [0.09, 0.07], [0.09, -0.03], [0.04, -0.09], [-0.04, -0.09], [-0.09, -0.03]].map(p => [p[0] * s, p[1] * s]), -0.025, 0.03); for (const i of [-1, 1]) rod('bronze', [i * 0.045 * s, -0.045, 0.035 * s], [i * 0.045 * s, 0, 0.035 * s], 0.022 * s, { sides: 6 }); rod('bronze', [0, -0.05, -0.03 * s], [0, 0, -0.03 * s], 0.028 * s, { sides: 6 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, b = (i + 1) / 10 * 6.283, q = g => [Math.sin(g) * 0.075 * s, -0.04, -0.1 * s + Math.cos(g) * 0.075 * s]; rod('bronze', q(a), q(b), 0.011 * s, { sides: 5, cap: false }); } }); }); }
/** two leaves in a hole x0..x1, z0..z1; open: how far, in quarter turns */
export function doors(x0, x1, z0, z1, t, { tint = DEEP, frame = RED, open = 1.04, ring = true, studs = 0 } = {}) {
  const f = 0.12, w = (x1 - x0) / 2 - f; box('lacquer', x0 - 0.05, -0.05, z0, x0 + f, t + 0.05, z1, { tint: frame }); box('lacquer', x1 - f, -0.05, z0, x1 + 0.05, t + 0.05, z1, { tint: frame }); box('lacquer', x0 - 0.12, -0.06, z1 - 0.02, x1 + 0.12, t + 0.06, z1 + 0.16, { tint: frame }); box('timber', x0, -0.03, z0 - 0.02, x1, t + 0.03, z0 + 0.09, { tint: BLACK });
  for (const s of [-1, 1]) at(s < 0 ? x0 + f : x1 - f, t - 0.03, z0 + 0.1, () => { const h = z1 - z0 - 0.13; box('boards', 0, -0.05, 0, w, 0, h, { tint, uv: [rnd(), rnd()] }); trim(() => { for (const z of [0.12, h * 0.5, h - 0.12]) for (const y of [-0.075, 0]) box('lacquer', 0.02, y, z - 0.06, w - 0.02, y + 0.025, z + 0.06, { tint: frame }); for (let i = 0; i < studs; i++) for (const z of [0.12, h * 0.5, h - 0.12]) rod('bronze', [(i + 0.5) * w / studs, -0.1, z], [(i + 0.5) * w / studs, -0.07, z], 0.03, { prof: [[0, 0.004], [0.4, 0.024], [1, 0.034]], sides: 8 }); }); if (ring) knocker(w - 0.2, -0.05, h * 0.47, 1.1); }, { angle: -s * open * Math.PI / 2, mirror: s > 0 });
}

// ---- roofs
/** one slope of a roof. A, B: the eave, left and right as one looks at it from outside; C, D: the top, right and left */
function slope(A, B, C, D, { sag = 0.12, lift = 0.14, pitch = 0.3, discs = true, rafters = true, under = true, tint, straw = false, wood = WOOD, eaveEnd = 'eave words' } = {}) {
  const e = unit(sub(B, A)), W = len(sub(B, A)), v = sub(D, A), dl = v[0] * e[0] + v[1] * e[1] + v[2] * e[2], up = add(v, e, -dl), w = sub(C, B), dr = -(w[0] * e[0] + w[1] * e[1] + w[2] * e[2]), L = len(up), N = unit(cross(e, up)), n0 = N[2] < 0 ? [-N[0], -N[1], -N[2]] : N;
  const P = (x, t, h = 0) => { const q = Math.abs(2 * x / W - 1) ** 7 * lift * (1 - t) ** 2 - sag * Math.sin(Math.PI * t) * L * 0.12; return [A[0] + e[0] * x + up[0] * t + n0[0] * h, A[1] + e[1] * x + up[1] * t + n0[1] * h, A[2] + e[2] * x + up[2] * t + n0[2] * h + q]; }, tm = x => Math.min(1, dl > 0.01 ? x / dl : 1, dr > 0.01 ? (W - x) / dr : 1), cols = Math.max(2, Math.ceil(W / 1.1)), rows = Math.max(2, Math.ceil(L / 1.2)), at3 = (t, b, h) => P(mix(dl * t, W - dr * t, b), t, h);
  const uv = (t, b) => [mix(dl * t, W - dr * t, b), t * L];
  if (straw) { const th = 0.3; sheet('thatch', (t, b) => { const x = mix(dl * t, W - dr * t, b); return P(x, t, th + 0.05 * Math.sin(x * 2.3 + t * 9) + 0.03 * Math.sin(x * 7.1 - t * 5)); }, rows * 2, cols * 2, { uv, tint }); sheet('thatch', (a, b) => { const p = P(b * W, 0, 0), q = P(b * W, 0, th); return [mix(p[0], q[0], a), mix(p[1], q[1], a), mix(p[2], q[2], a) - (1 - a) * 0.05 * (1 + Math.sin(b * W * 9))]; }, 1, cols * 2, { uv: (a, b) => [b * W, a * th], tint, k: 0.75, both: true }); }
  else {
    sheet('tile', (t, b) => at3(t, b, 0.05), rows, cols, { uv, tint: tint || GREY, k: 0.5 }); const n = Math.round(W / pitch), p = W / n, r = 0.082, K = ink(tint || GREY);
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * p, T = tm(x); if (T * L < 0.12) continue; const m = Math.max(1, Math.round(T * L / 2.2)), k = U(0.86, 1.08); sheet('tile', (a, b) => { const g = Math.PI * b, q = P(x, a * T, 0.05 + r * 0.95 * Math.sin(g)); return add(q, e, -r * Math.cos(g)); }, m, 4, { tint: tint || GREY, k, normal: (a, b) => { const g = Math.PI * b; return add([n0[0] * Math.sin(g), n0[1] * Math.sin(g), n0[2] * Math.sin(g)], e, -Math.cos(g)); }, uv: (a, b) => [(i + b) * 0.6, a * T * L] }); if (discs) trim(() => roundel(eaveEnd, add(P(x, 0, 0.085), unit([up[0], up[1], 0]), -0.012), unit([-up[0], -up[1], 0]), 0.092, { sides: 9 })); }
    sheet('tile', (a, b) => { const p = P(b * W, 0, a * 0.055); return p; }, 1, cols, { uv: (a, b) => [b * W, a * 0.1], tint: tint || GREY, k: 0.5, flip: true });
  }
  if (under) sheet('boards', (t, b) => at3(t, b, -0.005), rows, cols, { flip: true, uv: (t, b) => [t * L, mix(dl * t, W - dr * t, b)], tint: PALE });
  { const m = Math.max(1, Math.ceil(W / 1.4)); for (let i = 0; i < m; i++) { const a = P(W * i / m, 0, -0.02), b = P(W * (i + 1) / m, 0, -0.02); beam('lacquer', a, b, 0.09, 0.13, { tint: straw ? wood : RED }); } }
  if (rafters) trim(() => { const n = Math.round(W / 0.32); for (let i = 0; i < n; i++) { const x = (i + 0.5) * W / n, T = tm(x); if (T * L < 0.3) continue; const m = T * L > 3 ? 2 : 1; for (let j = 0; j < m; j++) rod('timber', P(x, j ? T / 2 : 0.012, -0.06), P(x, T * (j + 1) / m, -0.06), 0.05, { sides: 6, tint: wood, cap: j === 0 }); } });
}
/** the thick ridge along a line, with a raised end at a */
function hipRidge(a, b, s = 1, tint = GREY) { const n = 3, d = sub(b, a), up = t => 0.12 - Math.sin(Math.PI * t) * len(d) * 0.012; for (let i = 0; i < n; i++) beam('tile', add(add(a, d, i / n), [0, 0, 1], up(i / n)), add(add(a, d, (i + 1) / n), [0, 0, 1], up((i + 1) / n)), 0.24 * s, 0.26 * s, { tint, k: 0.8, r: 0.04 }); const u = unit([-d[0], -d[1], 0]); for (const [f, h, l] of [[0.02, 0.26, 0.5], [0.06, 0.37, 0.34]]) beam('tile', add(add(a, u, f - l), [0, 0, 1], h * s + 0.03), add(add(a, u, f), [0, 0, 1], h * s + 0.12), 0.17 * s, 0.1 * s, { tint, k: 0.75, r: 0.03 }); trim(() => roundel('eave clouds', add(add(a, u, 0.03), [0, 0, 1], 0.13 * s), u, 0.13 * s, { sides: 12 })); }
/** the main ridge from x0 to x1 at y, z, with its horned ends; bird: a bronze-coloured phoenix stands in the middle */
export function ridge(x0, x1, y, z, s = 1, { bird = false, tint = GREY } = {}) {
  box('tile', x0, y - 0.17 * s, z - 0.12, x1, y + 0.17 * s, z + 0.2 * s, { tint, k: 0.8, r: 0.03 }); rod('tile', [x0, y, z + 0.22 * s], [x1, y, z + 0.22 * s], 0.13 * s, { sides: 8, tint, k: 0.9 });
  for (const [x, f] of [[x0, -1], [x1, 1]]) { for (let i = 0; i < 4; i++) beam('tile', [x - f * (0.75 - i * 0.14) * s, y, z + (0.3 + i * 0.1) * s], [x + f * (0.04 + i * 0.06) * s, y, z + (0.36 + i * 0.16) * s], (0.24 - i * 0.03) * s, 0.12 * s, { tint, k: 0.78, r: 0.03 }); trim(() => roundel('eave words', [x + f * 0.05, y, z + 0.06 * s], [f, 0, 0], 0.17 * s, { sides: 14 })); }
  if (bird) { box('tile', (x0 + x1) / 2 - 0.4 * s, y - 0.2 * s, z + 0.1, (x0 + x1) / 2 + 0.4 * s, y + 0.2 * s, z + 0.48 * s, { tint, k: 0.8 }); cast('old', SCULPT.phoenix, (x0 + x1) / 2, y, z + 0.46 * s, { size: 1.1 * s, tint: '#6f6a3c' }); }
}
/** a roof with four slopes from the eave box o to the box i (or the line, or the point) above it */
export function hip(o, z0, i, z1, { ridgeSize = 1, bird = false, top = true, ...more } = {}) {
  const [a, b, c, d] = o, [e, f, g, h] = i, p = [[a, b, z0], [c, b, z0], [c, d, z0], [a, d, z0]], q = [[e, f, z1], [g, f, z1], [g, h, z1], [e, h, z1]]; for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; if (len(sub(p[k], p[l])) > 0.1) slope(p[k], p[l], q[l], q[k], more); }
  if (!more.straw) for (let k = 0; k < 4; k++) hipRidge(add(p[k], [0, 0, 1], (more.lift ?? 0.14)), q[k], ridgeSize * 0.9, more.tint); if (top) { if (g - e > 0.3) ridge(e - 0.1, g + 0.1, (f + h) / 2, z1 + 0.05, ridgeSize, { bird, tint: more.tint }); else if (h - f < 0.3) pot('tile', (e + g) / 2, (f + h) / 2, z1 - 0.1, [[0.34, 0], [0.3, 0.2], [0.2, 0.26], [0.26, 0.42], [0.2, 0.6], [0.07, 0.72], [0.02, 0.95]].map(p => [p[0] * ridgeSize, p[1] * ridgeSize]), { sides: 12, k: 0.8 }); }
}
/** a roof with two slopes; walls: where the gable walls stand, to be filled up to the roof [x, x] */
export function gable(o, z0, z1, { walls = null, fill = ['plaster', WHITE], ridgeSize = 0.8, straw = false, thick = 0.2, sagged = 0, ...more } = {}) {
  const [a, b, c, d] = o, m = (b + d) / 2; slope([a, b, z0], [c, b, z0], [c, m, z1], [a, m, z1], { lift: 0.05, straw, ...more }); slope([c, d, z0], [a, d, z0], [a, m, z1], [c, m, z1], { lift: 0.05, straw, ...more });
  for (const x of [a, c]) for (const [y, s] of [[b, 1], [d, -1]]) beam('timber', [x, y, z0 - 0.02], [x, m, z1 - 0.02], 0.07, 0.24, { tint: more.wood || WOOD });
  if (straw) { for (let i = -2; i <= 2; i++) rod('thatch', [a - 0.05, m + i * 0.17, z1 + 0.38 - Math.abs(i) * 0.09], [c + 0.05, m + i * 0.17, z1 + 0.38 - Math.abs(i) * 0.09], 0.13, { sides: 8 }); trim(() => { for (let x = a + 0.4; x < c; x += 1.1) for (const s of [-1, 1]) beam('timber', [x, m + s * 0.55, z1 + 0.02], [x + 0.1, m - s * 0.2, z1 + 0.7], 0.07, 0.07); }); } else { ridge(a, c, m, z1 + 0.05, ridgeSize, { tint: more.tint }); for (const x of [a + 0.12, c - 0.12]) for (const y of [b, d]) beam('tile', [x, y, z0 + 0.16], [x, m, z1 + 0.16], 0.24, 0.16, { tint: more.tint || GREY, k: 0.8, r: 0.03 }); }
  if (walls) for (const x of walls) { const k = (z1 - z0) / (m - b), zz = y => z0 + (y - b) * k * (y < m ? 1 : 0) + (y >= m ? (d - y) * k : 0); for (const [X, s] of [[x - thick / 2, -1], [x + thick / 2, 1]]) sheet(fill[0], (t, q) => { const y = mix(walls.y0, walls.y1, q); return [X, y, mix(walls.z, Math.max(walls.z, zz(y) - 0.08), t)]; }, 3, 10, { tint: fill[1], normal: () => [s, 0, 0], uv: (t, q, p) => [p[1], p[2]] }); }
}

// ---- stairs and railings
/** stairs along y from y0 (at z0) up to y1 (at z1), from x0 to x1 */
export function stairs(x0, x1, y0, y1, z0, z1, { m = 'timber', tint, step = 0.19, open = false, rail = null, cheeks = true } = {}) {
  const n = Math.max(2, Math.round((z1 - z0) / step)), d = (y1 - y0) / n, h = (z1 - z0) / n, wood = m === 'timber' || m === 'boards';
  for (let i = 0; i < n; i++) wood ? box(m, x0, y0 + i * d - 0.03, z0 + (i + 1) * h - 0.055, x1, y0 + (i + 1) * d + 0.02, z0 + (i + 1) * h, { tint, grain: 0 }) : box(m, x0, y0 + i * d - 0.02, z0 + i * h - 0.02, x1, y1, z0 + (i + 1) * h, { tint, grain: 0, skip: 'z- y+', seg: 1.6, r: 0.015 });
  if (cheeks) for (const x of [x0, x1]) wood ? beam('timber', [x, y0 - 0.1, z0 + 0.02], [x, y1, z1 - 0.06], 0.07, 0.28, { tint }) : at(x, 0, 0, () => { plate(m === 'slab' ? 'stone' : m, [[y0 - 0.35, z0], [y0 - 0.35, z0 + 0.16], [y0, z0 + 0.3], [y1, z1 + 0.05], [y1, z0]], x === x0 ? 0 : -0.28, 0.28, { tint }); }, { turn: 1 });
  floor(x0, y0, x1, y1, z0, z1, 'y'); if (rail) for (const x of rail === 'both' ? [x0, x1] : rail === 'left' ? [x0] : [x1]) { slant([x, y0, z0], [x, y1, z1]); solid(x - 0.06, Math.min(y0, y1), x + 0.06, Math.max(y0, y1), z0 + 0.5, z1 + 1); }
}
function slant(a, b) { const n = Math.max(1, Math.round(len(sub(b, a)) / 1.3)), d = sub(b, a); for (let i = 0; i <= n; i++) { const p = add(a, d, i / n); box('lacquer', p[0] - 0.045, p[1] - 0.045, p[2], p[0] + 0.045, p[1] + 0.045, p[2] + 0.98, { tint: RED }); } for (const h of [0.45, 0.92]) beam('lacquer', add(a, [0, 0, 1], h), add(b, [0, 0, 1], h), 0.06, 0.07, { tint: RED }); }
/** a railing from a to b, both [x, y], at height z. kind: 'bars' (lying bars), 'cross', 'stone' */
export function rail(a, b, z, { kind = 'bars', tint = RED, h = 0.95, block = true, m = 'lacquer', gap = 1.7, knob = true } = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / gap)), P = (t, q) => [mix(a[0], b[0], t), mix(a[1], b[1], t), z + q], w = kind === 'stone' ? 0.11 : 0.055, M = kind === 'stone' ? 'stone' : m, c = kind === 'stone' ? '#9a978a' : tint;
  for (let i = 0; i <= n; i++) { const p = P(i / n, 0); box(M, p[0] - w, p[1] - w, p[2] - 0.02, p[0] + w, p[1] + w, p[2] + h + 0.08, { tint: c }); if (knob) pot(kind === 'stone' ? 'stone' : 'bronze', p[0], p[1], p[2] + h + 0.08, [[w * 0.7, 0], [w * 1.1, 0.05], [w * 0.95, 0.12], [w * 0.3, 0.17]], { sides: 8 }); }
  beam(M, P(0, h - 0.04), P(1, h - 0.04), w * 1.5, 0.09, { tint: c }); beam(M, P(0, 0.12), P(1, 0.12), w * 1.3, 0.08, { tint: c });
  if (kind === 'stone') { for (let i = 0; i < n; i++) beam('stone', P((i + 0.06) / n, h * 0.5), P((i + 0.94) / n, h * 0.5), 0.09, h * 0.55, { tint: '#8f8c80' }); }
  else trim(() => { if (kind === 'bars') for (const q of [0.33, 0.53, 0.73]) beam(M, P(0, h * q), P(1, h * q), 0.035, 0.045, { tint: c }); else for (let i = 0; i < n; i++) for (const s of [0, 1]) beam(M, P((i + s) / n, 0.15), P((i + 1 - s) / n, h - 0.08), 0.035, 0.05, { tint: c }); });
  if (block) solid(Math.min(a[0], b[0]) - w, Math.min(a[1], b[1]) - w, Math.max(a[0], b[0]) + w, Math.max(a[1], b[1]) + w, z, z + h);
}
/** a wooden floor with a hole [x0, y0, x1, y1] for the stairs */
export function deck(x0, y0, x1, y1, z, { hole = null, m = 'boards', tint = PALE, thick = 0.16, beams = 1.1 } = {}) {
  const parts = hole ? [[x0, y0, x1, hole[1]], [x0, hole[3], x1, y1], [x0, hole[1], hole[0], hole[3]], [hole[2], hole[1], x1, hole[3]]] : [[x0, y0, x1, y1]];
  for (const [a, b, c, d] of parts) if (c - a > 0.02 && d - b > 0.02) { box(m, a, b, z - thick, c, d, z, { tint, grain: 0, r: 0.004 }); floor(a, b, c, d, z); }
  trim(() => { for (let x = x0 + beams / 2; x < x1; x += beams) for (const [a, b] of hole && x > hole[0] - 0.05 && x < hole[2] + 0.05 ? [[y0, hole[1]], [hole[3], y1]] : [[y0, y1]]) if (b - a > 0.2) box('timber', x - 0.07, a, z - thick - 0.18, x + 0.07, b, z - thick, { grain: 1 }); });
}
/** a name board over a door */
export function nameBoard(name, x, y, z, w = 1.7) { const h = w * 0.4; at(x, y, z, () => { box('lacquer', -w / 2 - 0.05, 0, -h / 2 - 0.05, w / 2 + 0.05, 0.07, h / 2 + 0.05, { tint: BLACK }); painted('board ' + name, (a, b) => [mix(-w / 2, w / 2, a), -0.004, mix(h / 2, -h / 2, b)], 1, 1, { normal: () => [0, -1, 0], rough: 0.45 }); }); }
/** a shop flag on a pole that stands out from the wall at x, y, z */
export function shopFlag(name, x, y, z, { l = 1.1, h = 1.5 } = {}) { const w = h / 3; rod('timber', [x, y, z], [x, y - l, z + 0.25], 0.03, { sides: 6 }); const Y = y - l + 0.05, zt = z + 0.12; rod('timber', [x, Y, zt], [x, Y + w + 0.1, zt - 0.03], 0.018, { sides: 5 }); for (const s of [-1, 1]) painted('flag ' + name, (a, b) => [x + s * 0.004, Y + 0.05 + (s > 0 ? a : 1 - a) * w, zt - 0.02 - b * h], 3, 8, { wave: 1, normal: () => [s, 0, 0] }); }
/** a tall banner on a mast that stands on the ground */
export function mast(name, x, y, z, H = 7, { h = 3.6 } = {}) { const w = h / 3; box('stone', x - 0.22, y - 0.22, z - 0.1, x + 0.22, y + 0.22, z + 0.45); solid(x - 0.2, y - 0.2, x + 0.2, y + 0.2, z, z + 2); rod('lacquer', [x, y, z + 0.4], [x, y, z + H], 0.065, { r1: 0.04, sides: 8, tint: BLACK }); pot('bronze', x, y, z + H, [[0.05, 0], [0.1, 0.08], [0.07, 0.18], [0.02, 0.42]], { sides: 8 }); rod('lacquer', [x - 0.12, y - 0.07, z + H - 0.25], [x + w + 0.12, y - 0.07, z + H - 0.25], 0.03, { sides: 6, tint: BLACK }); for (const s of [-1, 1]) painted('flag ' + name, (a, b) => [x + 0.05 + (s < 0 ? a : 1 - a) * w, y - 0.07 + s * 0.004, z + H - 0.27 - b * h], 3, 10, { wave: 1, normal: () => [0, s, 0] }); }
