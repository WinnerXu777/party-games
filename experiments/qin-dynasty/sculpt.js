// Skins for people and beasts: a list of limbs that melt into one another, and one skin drawn over them. Every point of the skin knows which bones pull it.
// A limb: [bone, x, y, z, r,  x, y, z, r] is a bar that gets thinner, [bone, x, y, z, rx, ry, rz, 'e', tip] an egg (tip: how far it leans forward),
// [bone, x, y, z, rx, ry, rz, 'cut'] an egg that is taken away. Limbs are given for x >= 0 and stand on both sides, unless the skin is lopsided.
import { hang, net, ink, at, clamp } from './kit.js';

/** one bar after the other: bars(bone, [x, y, z, r], [x, y, z, r], ...) */
export const bars = (b, ...p) => p.slice(1).map((q, i) => [Array.isArray(b) ? b[i] : b, ...p[i], ...q]);
const smin = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25; };
function far(l, x, y, z) {
  if (typeof l[7] === 'string') { let b = y - l[2], c = z - l[3]; if (l[8]) { const s = Math.sin(l[8]), o = Math.cos(l[8]), t = b * o - c * s; c = b * s + c * o; b = t; } const a = (x - l[1]) / l[4]; b /= l[5]; c /= l[6]; const q = Math.sqrt(a * a + b * b + c * c), g = Math.sqrt((a / l[4]) ** 2 + (b / l[5]) ** 2 + (c / l[6]) ** 2); return g < 1e-6 ? -Math.min(l[4], l[5], l[6]) : q * (q - 1) / g; }
  const vx = l[5] - l[1], vy = l[6] - l[2], vz = l[7] - l[3], t = clamp(((x - l[1]) * vx + (y - l[2]) * vy + (z - l[3]) * vz) / (vx * vx + vy * vy + vz * vz)), px = x - l[1] - vx * t, py = y - l[2] - vy * t, pz = z - l[3] - vz * t; return Math.sqrt(px * px + py * py + pz * pz) - (l[4] + (l[8] - l[4]) * t);
}
/** cell: how fine; k: how softly limbs melt; soft: over how wide a stretch two bones share the skin; other: the bone on the other side for each bone */
/** for what stands far away everything is modelled coarser */
let rough = 1; export const coarser = (f, make) => { rough = f; try { return make(); } finally { rough = 1; } };
export function skin(limbs, cell, k, { lopsided = false, soft = 0.08, other = {} } = {}) { cell *= rough;
  const add = limbs.filter(l => l[7] !== 'cut'), cut = limbs.filter(l => l[7] === 'cut'), f = (x, y, z) => { if (!lopsided) x = Math.abs(x); let d = 9; for (const l of add) d = smin(d, far(l, x, y, z), k); for (const l of cut) d = -smin(-d, far(l, x, y, z), k * 0.6); return d; };
  const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const l of add) for (const [q, r] of l[7] === 'e' ? [[l.slice(1), l[8] ? Array(3).fill(Math.max(l[4], l[5], l[6])) : [l[4], l[5], l[6]]]] : [[l.slice(1), Array(3).fill(l[4])], [l.slice(5), Array(3).fill(l[8])]]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], q[i] - r[i], i || lopsided ? 9 : -q[0] - r[0]); hi[i] = Math.max(hi[i], q[i] + r[i]); }
  const B = 4, n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i] + 6 * cell) / cell / B) * B), o = lo.map(v => v - 3 * cell), w = n.map(v => v + 1), V = new Float32Array(w[0] * w[1] * w[2]).fill(99), id = (i, j, m) => (m * w[1] + j) * w[0] + i, reach = cell * B * 0.87 + cell * 2;
  for (let a = 0; a < n[0]; a += B) for (let b = 0; b < n[1]; b += B) for (let c = 0; c < n[2]; c += B) { const d = f(o[0] + (a + B / 2) * cell, o[1] + (b + B / 2) * cell, o[2] + (c + B / 2) * cell), away = Math.abs(d) > reach * 1.7 + k * 0.3; for (let i = a; i <= a + B; i++) for (let j = b; j <= b + B; j++) for (let m = c; m <= c + B; m++) { const q = id(i, j, m); if (away) { if (V[q] === 99) V[q] = d; } else V[q] = f(o[0] + i * cell, o[1] + j * cell, o[2] + m * cell); } }
  const p = [], N = [], F = [], J = [], seen = new Map(), E = 0.4 * cell, EDGE = []; for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) EDGE.push([[a & 1, a >> 1 & 1, a >> 2], [b & 1, b >> 1 & 1, b >> 2]]);
  const vert = (i, j, m) => { const key = id(i, j, m); let v = seen.get(key); if (v !== undefined) return v; let sx = 0, sy = 0, sz = 0, c = 0; for (const [a, b] of EDGE) { const u = V[id(i + a[0], j + a[1], m + a[2])], q = V[id(i + b[0], j + b[1], m + b[2])]; if (u < 0 === q < 0) continue; const t = u / (u - q); sx += a[0] + (b[0] - a[0]) * t; sy += a[1] + (b[1] - a[1]) * t; sz += a[2] + (b[2] - a[2]) * t; c++; }
    c = c || 1; const x = o[0] + (i + sx / c) * cell, y = o[1] + (j + sy / c) * cell, z = o[2] + (m + sz / c) * cell, g = [f(x + E, y, z) - f(x - E, y, z), f(x, y + E, z) - f(x, y - E, z), f(x, y, z + E) - f(x, y, z - E)], l = Math.hypot(...g) || 1; v = p.length / 3; p.push(x, y, z); N.push(g[0] / l, g[1] / l, g[2] / l); seen.set(key, v);
    const X = lopsided ? x : Math.abs(x), near = {}; for (const q of add) { const d = far(q, X, y, z); if (!(near[q[0]] < d)) near[q[0]] = d; } const s = Object.entries(near).sort((a, b) => a[1] - b[1]), side = b => x < 0 && !lopsided && other[b] !== undefined ? other[b] : +b; J.push(side(s[0][0]), side((s[1] || s[0])[0]), s[1] ? 0.5 * clamp(1 - (s[1][1] - s[0][1]) / soft) : 0); return v; };
  for (let m = 1; m < n[2]; m++) for (let j = 1; j < n[1]; j++) for (let i = 1; i < n[0]; i++) { const a = V[id(i, j, m)] < 0; for (const [d, q] of [[[1, 0, 0], [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]]], [[0, 1, 0], [[0, 0, 0], [0, 0, -1], [-1, 0, -1], [-1, 0, 0]]], [[0, 0, 1], [[0, 0, 0], [-1, 0, 0], [-1, -1, 0], [0, -1, 0]]]]) if (a !== V[id(i + d[0], j + d[1], m + d[2])] < 0) { const v = q.map(e => vert(i + e[0], j + e[1], m + e[2])); F.push(v[0], v[1], v[2], v[0], v[2], v[3]); } }
  return { p, n: N, f: F, j: J };
}
const kept = new Map();
/** a skin that is worked out once and kept by its name */
export const keep = (name, make) => { name += rough; if (!kept.has(name)) kept.set(name, make()); return kept.get(name); };
/** puts a skin into the figure. tint: a colour, or a function of the point that gives one; bone: all of it on one bone; o: where, s: how big [x, y, z]; ao: how open a point lies */
export function wear(m, s, { tint, bone = null, o = [0, 0, 0], s: S = [1, 1, 1], ao = 1, k = 1, mirror = false } = {}) {
  const pts = [], nor = [], tints = typeof tint === 'function' ? [] : null, X = mirror ? -1 : 1; for (let i = 0; i < s.p.length; i += 3) { const p = [s.p[i], s.p[i + 1], s.p[i + 2]]; if (tints) { const c = tint(p); tints.push(typeof c === 'string' ? ink(c) : c); } pts.push([X * p[0] * S[0] + o[0], p[1] * S[1] + o[1], p[2] * S[2] + o[2]]); const n = [X * s.n[i] / S[0], s.n[i + 1] / S[1], s.n[i + 2] / S[2]], l = Math.hypot(...n) || 1; nor.push(n.map(v => v / l)); }
  let i = 0; hang(bone !== null ? bone : () => { const q = i++ * 3; return [s.j[q], s.j[q + 1], s.j[q + 2]]; }, () => net(m, pts, nor, s.f, { tint: tints ? undefined : tint, tints, k, wrap: true }), ao); void at;
}
