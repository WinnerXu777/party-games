// Trees, bushes, reeds and grass of the Han city. A tree grows by the same simple rule again and again; its leaves are cards from the leaf sheet.
import { rod, leaf, blade, solid, trim, at, rnd, U, pick, add, unit, cross, mix, len } from './kit.js';

const turn = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = (k[0] * v[0] + k[1] * v[1] + k[2] * v[2]) * (1 - c); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; };
const KIND = {
  locust:   { h: 8.5, r: .23, first: .30, split: [2, 3], spread: .62, depth: 5, shrink: .74, card: 1.15, n: 6, tint: [.88, .93, .74], up: .10 },
  mulberry: { h: 5.6, r: .20, first: .30, split: [2, 3], spread: .72, depth: 4, shrink: .76, card: 1.15, n: 6, tint: [.82, .9, .74], up: .05 },
  pine:     { h: 9.5, r: .24, first: .42, split: [2, 3], spread: .85, depth: 4, shrink: .72, card: 1.2, n: 8, tint: [.9, 1.0, .9], up: -.12, flat: true },
  willow:   { h: 7.5, r: .26, first: .32, split: [2, 3], spread: .66, depth: 4, shrink: .74, card: 1.0, n: 5, tint: [.95, .98, .7], up: .08, hang: true }
};
/** a tree at x, y, z; s: its size */
export function tree(kind, x, y, z = 0, s = 1) {
  const K = KIND[kind], H = K.h * s, tips = []; solid(x - K.r * s, y - K.r * s, x + K.r * s, y + K.r * s, z, z + 3);
  const bark = kind === 'pine' ? '#6d5140' : '#66594b', grow = (p, d, l, r, lev) => { const k = lev ? 2 : 4; let a = p, dir = d; for (let i = 0; i < k; i++) { dir = unit(add(dir, [U(-1, 1), U(-1, 1), U(-.4, .8) + K.up * 4], lev ? .13 : .06)); const b = add(a, dir, l / k), r0 = r * (1 - i / k * .3), r1 = r * (1 - (i + 1) / k * .3); rod('bark', add(a, dir, -r0 * .35), b, r0 * (lev === 0 && i === 0 ? 1.45 : 1), { r1, sides: lev < 1 ? 11 : lev < 2 ? 7 : lev < 3 ? 5 : 3, cap: false, tint: bark }); a = b; if (lev >= K.depth - 1 && i) tips.push([a, dir]); }
    if (lev >= K.depth) { tips.push([a, dir]); return; } const n = K.split[0] + (rnd() < (lev < 2 ? .85 : .35) ? 1 : 0), o = rnd() * 6.283, side = unit(cross(dir, Math.abs(dir[2]) < .9 ? [0, 0, 1] : [1, 0, 0])); for (let i = 0; i < n; i++) { const t = turn(side, dir, o + i / n * 6.283 + U(-.35, .35)); let q = turn(dir, t, K.spread * U(.65, 1.2)); if (K.flat && lev > 0) q = unit([q[0], q[1], q[2] * .35]); if (q[2] < -.1) q[2] = -.1; grow(a, unit(q), l * K.shrink * U(.85, 1.12), r * .7 * Math.pow(n > 2 ? .85 : 1, 1) * .92, lev + 1); } };
  grow([x, y, z - .1], unit([U(-.07, .07), U(-.07, .07), 1]), H * K.first, K.r * s, 0);
  let c = [0, 0, 0]; for (const [p] of tips) c = add(c, p, 1 / tips.length); c[2] -= H * .10; const w = K.card * Math.sqrt(s), R = Math.max(...tips.map(t => len(add(t[0], c, -1))));
  for (const [p, d] of tips) for (let i = 0; i < K.n; i++) { const o = add(p, [U(-1, 1), U(-1, 1), U(-.7, .7)], .42 * w), out = unit(add(o, c, -1)), n = unit(add(out, [U(-1, 1), U(-1, 1), U(-.2, 1)], .45)), deep = mix(.62, 1.05, Math.min(1, len(add(o, c, -1)) / R)), k = deep * U(.82, 1.15), t = K.tint.map((v, j) => v * (j === 0 ? U(.9, 1.15) : 1));
    if (K.hang) { const l = U(1.6, 3.2) * s, a = rnd() * 6.283, sd = [Math.cos(a), Math.sin(a), 0]; leaf('willow', add(o, [0, 0, .2]), unit([U(-.12, .12), U(-.12, .12), -1]), sd, l * .5, l, n, { k, sway: 1.6 > 1 ? 1 : 1, hang: true, tint: t }); }
    else { const up = unit(add(add([d[0], d[1], d[2] * .4], out, .6), [U(-1, 1), U(-1, 1), U(-.6, .6)], .6)), sd = unit(cross(up, unit([U(-1, 1), U(-1, 1), K.flat ? 2.5 : 1.1]))); leaf(kind, add(o, up, -w * .5), up, sd, w * U(.85, 1.25), w * U(.85, 1.25), n, { k, sway: .55, tint: t }); } }
  return { top: z + H };
}
/** tufts of grass or reeds in a patch */
export function tufts(kind, x0, y0, x1, y1, n, z = 0, { s = .4, bare = () => false } = {}) { for (let i = 0; i < n; i++) { const x = U(x0, x1), y = U(y0, y1); if (bare(x, y)) continue; const a = rnd() * 3.14, h = s * U(.65, 1.3), zz = typeof z === 'function' ? z(x, y) : z, k = U(.75, 1.1); if (kind !== 'reeds') { const t = kind === 'dry' ? [1.45, 1.4, 1.2] : [U(.95, 1.25), 1.22, .9]; for (let j = 0; j < 18; j++) { const c = rnd() * 6.283, r = Math.sqrt(rnd()) * s * .42, q = h * U(.55, 1.15), o = q * U(.15, .8), e = c + U(-.7, .7); blade(kind, [x + Math.cos(c) * r, y + Math.sin(c) * r, zz - .02], [Math.cos(e) * o, Math.sin(e) * o, q], .02 * (.6 + s), { k: k * U(.85, 1.2), tint: t }); } continue; } for (const b of [0, 1.57]) leaf(kind, [x, y, zz - .03], [U(-.1, .1), U(-.1, .1), 1], [Math.cos(a + b), Math.sin(a + b), 0], h * 1.3, h, [0, 0, 1], { k, sway: .5, tint: kind === 'dry' ? [1.3, 1.15, .8] : [1, 1.05, .85] }); } }
/** a clipped round bush */
export function bush(x, y, z, r = .5, kind = 'mulberry') { for (let i = 0; i < 46; i++) { const a = rnd() * 6.283, u = U(-.2, 1), q = Math.sqrt(1 - u * u), n = [q * Math.cos(a), q * Math.sin(a), u], p = add([x, y, z + r * .55], n, r * .72), up = unit(cross(n, unit([U(-1, 1), U(-1, 1), .3]))); leaf(kind, add(p, up, -r * .4), up, unit(add(cross(up, n), n, U(-.5, .5))), r * .9, r * .8, unit(add(n, [0, 0, .5])), { k: U(.6, .95), sway: .2 }); } }
