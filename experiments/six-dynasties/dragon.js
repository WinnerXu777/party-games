// A dragon painted on a wall, in the slim manner of the southern courts: long neck, one horn swept back, tufts at the elbows, three claws, clouds round it. The eyes are left out on purpose.
// dragon(x0, x1, z0, z1, y, pose): flat on the wall at y, seen from -y. Four poses; each has its own body, colours and clouds.
import { sheet, plate, trim, mix } from './kit.js';
const N = (n, f) => { for (let i = 0; i < n; i++) f(i); };
// from the tail to the head, across and up, in parts of the picture
const POSE = [
  { way: [[.95, .1], [.8, .2], [.72, .5], [.58, .72], [.44, .55], [.4, .28], [.28, .24], [.2, .46], [.16, .7]], legs: [[.3, -1], [.42, 1], [.66, -1], [.78, 1]], c: '#4f7a5e', belly: '#d8b878', fin: '#a8452c' },
  { way: [[.06, .84], [.16, .9], [.3, .78], [.36, .5], [.5, .28], [.66, .34], [.72, .58], [.8, .74], [.9, .66]], legs: [[.3, 1], [.45, -1], [.62, 1], [.74, -1]], c: '#3f5f80', belly: '#d9cfae', fin: '#c98a3a' },
  { way: [[.52, .1], [.68, .08], [.86, .2], [.88, .46], [.72, .6], [.5, .5], [.34, .46], [.24, .62], [.14, .8]], legs: [[.34, 1], [.48, -1], [.66, -1], [.8, 1]], c: '#a04a34', belly: '#e0c48a', fin: '#3f5a50' },
  { way: [[.1, .2], [.08, .5], [.24, .7], [.42, .56], [.5, .3], [.66, .16], [.8, .3], [.84, .56], [.76, .84]], legs: [[.28, -1], [.44, 1], [.64, -1], [.78, 1]], c: '#5d6468', belly: '#d8cdb4', fin: '#8a3a2a' }
];
const INK = '#26221e', LIGHT = { m: 'plaster' };
export function dragon(x0, x1, z0, z1, y, pose = 0) {
  const P = POSE[pose % 4], W = x1 - x0, H = z1 - z0, pts = P.way.map(([a, b]) => [x0 + a * W, z0 + b * H]), n = pts.length - 1, k = H / 2.4;
  const at = t => { const v = Math.min(.9999, Math.max(0, t)) * n, i = Math.floor(v), f = v - i, [a, b, c, d] = [-1, 0, 1, 2].map(q => pts[Math.min(n, Math.max(0, i + q))]), g = j => .5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f); return [g(0), g(1)]; };
  const dir = t => { const p = at(t - .012), q = at(t + .012), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const fat = t => k * (.012 + .15 * Math.pow(Math.sin(Math.min(1, t * 1.28) * 1.72), 1.1) * (t > .62 ? 1 - (t - .62) * .95 : 1)), flat = { normal: () => [0, -1, 0], both: true };
  // a strip along the body between two parts of its width, -1 the belly side, 1 the back; the belly is the lower side of the head
  const sd = dir(.97)[0] > 0 ? 1 : -1, strip = (a, b, lift, tint, wide = 0, n = 72, t0 = 0, t1 = 1) => sheet(LIGHT.m, (u, v) => { const t = mix(t0, t1, u), p = at(t), d = dir(t), r = fat(t), s = (mix(a, b, v) * r + Math.sign(mix(a, b, v)) * wide) * sd; return [p[0] - d[1] * s, y - lift, p[1] + d[0] * s]; }, n, 1, { tint, ...flat });
  // any flat figure in the frame of a point: along, up
  const shape = (o, d, up, list, lift, tint) => { const q = list.map(([a, b]) => [o[0] + d[0] * a * k + up[0] * b * k, o[1] + d[1] * a * k + up[1] * b * k]); plate(LIGHT.m, q, y - lift - .001, .001, { tint }); }, line = (list, w, lift, tint) => N(list.length - 1, i => { const [a, b] = [list[i], list[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]; sheet(LIGHT.m, (u, v) => [mix(a[0], b[0], u) + e[0] * (v * 2 - 1) * (i === list.length - 2 ? 1 - u * .8 : 1), y - lift, mix(a[1], b[1], u) + e[1] * (v * 2 - 1) * (i === list.length - 2 ? 1 - u * .8 : 1)], 1, 1, { tint, ...flat }); });
  const curl = (c, r, a0, turns, w, lift, tint, side = 1) => line(Array.from({ length: 15 }, (_, i) => { const t = i / 14, a = a0 + side * t * turns * 6.283, q = r * (1 - .78 * t); return [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q]; }), w, lift, tint);
  // clouds like ribbons in the wind
  [[.5, .9], [.1, .1], [.93, .9], [.62, .04], [.04, .62], [.96, .42]].forEach(([a, b], i) => { if ((i + pose) % 3 === 2) return; const c = [x0 + a * W, z0 + b * H], s = i % 2 ? 1 : -1; curl(c, .17 * k, 1 + i, 1.2, .045 * k, .001, ['#c9a45c', '#8fa08c', '#b9745a'][(i + pose) % 3], s); line([[c[0], c[1] - .15 * k], [c[0] + s * .22 * k, c[1] - .2 * k], [c[0] + s * .44 * k, c[1] - .13 * k], [c[0] + s * .7 * k, c[1] - .17 * k]], .04 * k, .0015, ['#c9a45c', '#8fa08c', '#b9745a'][(i + pose) % 3]); });
  // legs behind and before the body: thigh, shin, foot with three claws, flames at the elbow
  P.legs.forEach(([t, s], i) => { const o = at(t), d = dir(t), up = [-d[1] * s * sd, d[0] * s * sd], g = i % 2 ? -1 : 1, knee = [o[0] + up[0] * .26 * k - d[0] * .1 * g * k, o[1] + up[1] * .26 * k - d[1] * .1 * g * k], foot = [knee[0] + up[0] * .16 * k + d[0] * .2 * k, knee[1] + up[1] * .16 * k + d[1] * .2 * k], lift = .003;
    const bow = (A, B, C, w0, w1, lift, tint, e) => sheet(LIGHT.m, (u, v) => { const t = -e * .0 + u, q = k => (1 - t) * (1 - t) * A[k] + 2 * t * (1 - t) * B[k] + t * t * C[k], g = k => 2 * (1 - t) * (B[k] - A[k]) + 2 * t * (C[k] - B[k]), L = Math.hypot(g(0), g(1)) || 1, w = (mix(w0, w1, Math.pow(t, .7)) * .5 + e) * (2 * v - 1); return [q(0) - g(1) / L * w, y - lift, q(1) + g(0) / L * w]; }, 10, 1, { tint, ...flat });
    const mid = [o[0] + up[0] * .2 * k + d[0] * .1 * g * k, o[1] + up[1] * .2 * k + d[1] * .1 * g * k], shin = [knee[0] + up[0] * .14 * k - d[0] * .02 * k, knee[1] + up[1] * .14 * k - d[1] * .02 * k];
    for (const [e, l, c] of [[.016 * k, 0, INK], [0, .001, P.c]]) { bow(o, mid, knee, .24 * k, .1 * k, lift + l, c, e); bow([knee[0] - up[0] * .03 * k, knee[1] - up[1] * .03 * k], shin, foot, .12 * k, .06 * k, lift + l, c, e); }
    N(3, j => { const a = Math.atan2(d[1], d[0]) + (j - 1) * .55, e = [foot[0] + Math.cos(a) * .1 * k, foot[1] + Math.sin(a) * .1 * k], f = [e[0] + Math.cos(a - .7 * s * sd) * .07 * k, e[1] + Math.sin(a - .7 * s * sd) * .07 * k]; line([foot, e, f], .034 * k, lift + .002, INK); });
    N(3, j => line([knee, [knee[0] - d[0] * (.12 + j * .04) * k + up[0] * .05 * (j - 1) * k, knee[1] - d[1] * (.12 + j * .04) * k + up[1] * .05 * (j - 1) * k], [knee[0] - d[0] * (.22 + j * .06) * k + up[0] * .12 * j * k, knee[1] - d[1] * (.22 + j * .06) * k + up[1] * .12 * j * k]], .03 * k, lift + .002, P.fin)); });
  // the body: an ink line, the coat, the belly in rungs, the crest, the scales
  strip(-1, 1, .005, INK, .014 * k); strip(-1, 1, .006, P.c); strip(-1, -.42, .007, P.belly);
  trim(() => { N(46, i => { const t = .1 + i * .0187, p = at(t), d = dir(t), r = fat(t), q = (a, b) => [p[0] + d[0] * a * r - d[1] * b * r * sd, p[1] + d[1] * a * r + d[0] * b * r * sd]; line([q(-.1, -1), q(.12, -.7), q(0, -.42)], .009 * k, .008, INK); for (const b of i % 2 ? [-.2, .35] : [.08, .65]) line([q(.16, b - .2), q(-.12, b), q(.16, b + .2), q(.17, b + .2)], .008 * k, .008, '#2c3a34'); });
    N(26, i => { const t = .06 + i * .034, p = at(t), d = dir(t), r = fat(t); shape(p, d, [-d[1] * sd, d[0] * sd], [[-.05, r / k * .98], [.03, r / k * .98], [-.07, r / k + .07]], .0065, P.fin); }); });
  // tail tuft
  const e = at(0), b = dir(0); N(4, j => line([e, [e[0] - b[0] * .1 * k + b[1] * (j - 1.5) * .05 * k, e[1] - b[1] * .1 * k - b[0] * (j - 1.5) * .05 * k], [e[0] - b[0] * .2 * k + b[1] * (j - 1.5) * .15 * k, e[1] - b[1] * .2 * k - b[0] * (j - 1.5) * .15 * k]], .035 * k, .007, P.fin));
  // the head looks level or a little up, whatever the neck does
  const o = at(1), lean = .18, d = [sd * Math.cos(lean), Math.sin(lean)], up = [-d[1] * sd, d[0] * sd], J = (l, lift, c) => shape(o, d, up, l, lift, c);
  const mane = Array.from({ length: 6 }, (_, i) => i); mane.forEach(i => { const a = 2.5 + i * .28, f = (r, w) => [o[0] + (d[0] * Math.cos(a + w) + up[0] * Math.sin(a + w)) * r * k, o[1] + (d[1] * Math.cos(a + w) + up[1] * Math.sin(a + w)) * r * k]; line([f(.05, 0), f(.22, .1), f(.34 + (i % 2) * .08, -.12)], .05 * k, .009, P.fin); });
  J([[-.2, -.1], [-.17, .12], [-.04, .2], [.1, .17], [.2, .09], [.36, .1], [.42, .15], [.47, .08], [.46, .0], [.3, -.03], [.14, -.05], [.27, -.1], [.38, -.11], [.36, -.17], [.2, -.2], [.0, -.18]], .0095, INK);
  J([[-.17, -.08], [-.14, .1], [-.03, .17], [.1, .14], [.2, .06], [.35, .07], [.41, .11], [.44, .07], [.43, .03], [.3, .0], [.1, -.03], [.02, -.06]], .0105, P.c); J([[.02, -.09], [.12, -.08], [.26, -.13], [.34, -.13], [.33, -.15], [.19, -.175], [.02, -.15], [-.1, -.1]], .0105, P.belly); J([[.1, -.05], [.3, -.03], [.4, -.07], [.44, -.05], [.38, -.1], [.27, -.09]], .011, '#b8402c');
  N(4, i => J([[.2 + i * .06, -.005], [.235 + i * .06, .0], [.215 + i * .06, -.045]], .0115, '#efe6cf')); J([[-.02, .1], [.06, .15], [.16, .1], [.1, .085]], .0115, P.fin); // the brow, and the empty white where the eye belongs
  J([[.03, .05], [.07, .078], [.12, .07], [.13, .045], [.08, .035]], .0115, '#efe8d6'); line([[.38, .07], [.4, .085]].map(([a, b]) => [o[0] + d[0] * a * k + up[0] * b * k, o[1] + d[1] * a * k + up[1] * b * k]), .02 * k, .012, INK);
  const H_ = l => l.map(([a, b]) => [o[0] + d[0] * a * k + up[0] * b * k, o[1] + d[1] * a * k + up[1] * b * k]);
  line(H_([[-.06, .15], [-.16, .27], [-.3, .33], [-.44, .31]]), .05 * k, .012, '#d8c48a'); line(H_([[-.14, .25], [-.18, .34], [-.25, .41]]), .03 * k, .012, '#d8c48a'); line(H_([[-.1, .07], [-.24, .14], [-.28, .1]]), .05 * k, .012, P.c);
  line(H_([[.42, .03], [.54, .0], [.58, .1], [.7, .12]]), .016 * k, .012, INK); line(H_([[.36, -.02], [.46, -.14], [.58, -.14], [.66, -.24]]), .016 * k, .012, INK); N(3, i => line(H_([[.12 - i * .06, -.17], [.1 - i * .07, -.27], [.02 - i * .09, -.35]]), .028 * k, .012, P.fin));
}
