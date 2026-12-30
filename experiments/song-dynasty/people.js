// The people of the Song city, made like its houses: small parts (head, hair, hats, sleeves, robes, legs) joined into figures.
// A figure looks to -y and stands on z = 0, 1.66 m tall. Every point knows its part (how it moves) and its dye (who chooses its colour):
// look.js moves the parts, crowd.js decides who stands where and in which colours.
import { skin, tube, disc, block, rope, within, put, clamp, mix, smooth, unit, add, cross, span, fine } from './kit.js';
import { T } from './parts.js';
const { sin, cos, PI, abs, sqrt, min, max, exp } = Math, TAU = PI * 2;
const BODY = 0.1, ARM = 0.2, HEAD = 0.4, LEG = 0.5;                                   // parts
const ROBE = 0.1, TRIM = 0.2, SKIN = 0.3;                                             // dyes
export const n = (a, b, c) => fine > 1 ? a : fine ? b : c;
/** a curve through rows of numbers */
export const through = rows => t => { const k = clamp(t) * (rows.length - 1), i = min(rows.length - 2, Math.floor(k)), f = k - i, P = j => rows[clamp(j, 0, rows.length - 1)]; return rows[0].map((_, q) => { const a = P(i - 1)[q], b = P(i)[q], c = P(i + 1)[q], d = P(i + 2)[q]; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3); }); };
export const ball = (c, [x, y, z], o = {}, a = n(10, 6, 4), b = n(14, 8, 5)) => skin(o.mat || 'linen', (u, v) => { const g = u * PI, w = v * TAU; return [c[0] + x * sin(g) * cos(w), c[1] + y * sin(g) * sin(w), c[2] + z * cos(g)]; }, a, b, { uv: (u, v) => [v * 0.5, u * 0.3], ...o, normal: (u, v) => { const g = u * PI, w = v * TAU; return unit([sin(g) * cos(w) / x, sin(g) * sin(w) / y, cos(g) / z]); }, flip: false });

// ---- head. d: a direction from its middle
const bump = (x, z, x0, z0, sx, sz) => exp(-(((x - x0) / sx) ** 2) - ((z - z0) / sz) ** 2);
const face = (d, k = 1) => {
  const [x, y, z] = d, front = smooth(0.1, -0.5, y), low = smooth(0.1, -1, z); let X = 0.074 * x * (1 - 0.30 * low), Y = 0.092 * y * (1 - 0.10 * low * (y > 0 ? 2.2 : 0.4)), Z = 0.116 * z; if (y > 0) Y *= 1.04;
  const s = abs(X); let out = 0.021 * bump(X, Z, 0, -0.021, 0.0105, 0.013) + 0.012 * bump(X, Z, 0, 0.002, 0.008, 0.022) + 0.004 * bump(s, Z, 0.024, 0.027, 0.02, 0.008) - 0.0075 * bump(s, Z, 0.029, 0.009, 0.014, 0.011) + 0.0045 * bump(s, Z, 0.042, -0.022, 0.018, 0.02) + 0.006 * bump(X, Z, 0, -0.055, 0.017, 0.007) - 0.003 * bump(X, Z, 0, -0.069, 0.02, 0.006) + 0.007 * bump(X, Z, 0, -0.09, 0.02, 0.014);
  Y -= out * front; return [X * k, Y * k, Z * k]; };
const dir = (up, w) => [sin(up) * sin(w), -sin(up) * cos(w), cos(up)];                 // up from the crown, w round from the nose
const at = (x, z) => { const u = x / 0.066, v = z / 0.116; return unit([u, -sqrt(max(0.02, 1 - u * u - v * v)), v]); };
const paint = (P, a, b, c, o = {}) => skin('linen', (u, v) => { const [x, z] = P(u, v), p = face(at(x, z)); return [p[0], p[1] - (o.off || 0.0012), p[2]]; }, a, b, { tint: c, wind: HEAD, glow: 0, uv: () => [0, 0], ...o });
/** hair or a cap close to the skull: hem(w) says how far down it reaches */
const shell = (k, hem, o) => skin('linen', (a, b) => { const w = (b - 0.5) * TAU, p = face(dir(a * hem(abs(w)), w), 1), g = k + 0.010 * a; const q = dir(a * hem(abs(w)), w); return [p[0] + q[0] * g, p[1] + q[1] * g, p[2] + q[2] * g]; }, n(12, 6, 3), n(28, 14, 7), { wind: HEAD, uv: (a, b) => [b * 1.6, a * 0.2], ...o });
const hairline = w => w < 1.0 ? 0.92 + 0.10 * smooth(0, 1, w) : w < 1.6 ? mix(1.02, 1.72, smooth(1.0, 1.35, w)) : mix(1.72, 2.25, smooth(1.6, 2.4, w));
const HAIR = '#1d1916', INK = '#2a2320';
function head({ hair = 'knot', hat = null, beard = 0, lady = false, size = 1, grey = false } = {}) {
  within([0, 0, 1.545], () => {
    const H = { tint: grey ? '#8c877e' : HAIR, gloss: 0.12 }, C = { wind: HEAD, tint: INK };
    skin('linen', (a, b) => face(dir(a * PI, (b - 0.5) * TAU)), n(44, 14, 6), n(52, 18, 8), { tint: 1, wind: HEAD, glow: SKIN, uv: () => [0, 0], flip: false });
    if (fine) { for (const s of [-1, 1]) {
      ball([s * 0.0735, 0.006, -0.008], [0.009, 0.017, 0.028], { wind: HEAD, glow: SKIN, tint: 0.95 }, 6, 8);
      if (fine > 1) { const lid = (u, h) => h * (1 - (2 * u - 1) ** 2); paint((u, v) => [s * mix(0.016, 0.043, u), 0.0085 + 0.0012 * u + lid(u, 0.0048) * (v * 1.7 - 0.75)], 10, 3, '#d9cdb9', { flip: s < 0 }); paint((u, v) => { const g = u * TAU; return [s * 0.0295 + 0.0048 * v * cos(g), 0.0092 + min(0.0042, 0.0050 * v * sin(g))]; }, 12, 1, '#1b120d', { off: 0.0021, flip: true }); paint((u, v) => [s * mix(0.0145, 0.0455, u), 0.0085 + 0.0014 * u + lid(u, 0.0046) + 0.0022 * v], 10, 1, '#2a1d17', { off: 0.0024, flip: s < 0 }); }
      else paint((u, v) => [s * mix(0.018, 0.043, u), 0.0055 + 0.0085 * v], 2, 1, '#2a1d17', { off: 0.004, flip: s < 0 });
      paint((u, v) => [s * mix(0.013, 0.047, u), 0.0275 + 0.005 * sin(u * 2.4) + (lady ? 0.0022 : 0.0045) * (1 - 0.5 * u) * v], n(10, 3, 1), 1, HAIR, { flip: s < 0 }); }
      paint((u, v) => { const x = mix(-0.0185, 0.0185, u); return [x, -0.0555 + 0.0018 * abs(u - 0.5) * 2 + (0.0050 * sqrt(max(0, 1 - (2 * u - 1) ** 2))) * (v * 2 - 1)]; }, n(12, 4, 1), 2, lady ? '#b2443b' : '#9b5e50', { off: 0.0009 });
      if (beard) { paint((u, v) => { const x = mix(-0.026, 0.026, u); return [x, -0.0445 - 0.003 * abs(2 * u - 1) + 0.004 * v]; }, n(10, 4, 1), 1, H.tint); skin('linen', (a, b) => { const x = (b - 0.5) * 0.05 * (1 - 0.75 * a), p = face(at(x * 1.1, -0.083)); return [p[0], p[1] - 0.004 + 0.012 * a * a - 0.004 * cos(b * PI * 6) * a, p[2] - beard * a]; }, n(8, 4, 2), n(10, 4, 2), { both: true, tint: H.tint, wind: HEAD, uv: (a, b) => [b * 0.3, a * 0.6] }); } }
    if (hair !== 'none') shell(0.006, hairline, H);
    if (hair === 'knot') ball([0, 0.02, 0.135], [0.03, 0.03, 0.034], { wind: HEAD, ...H }); if (hair === 'high') { ball([0, 0.035, 0.145], [0.052, 0.048, 0.05], { wind: HEAD, ...H }); ball([0, 0.045, 0.205], [0.036, 0.034, 0.034], { wind: HEAD, ...H }); if (fine) { tube('clay', [-0.085, 0.03, 0.155], [0.085, 0.03, 0.175], 0.0035, { tint: T.gold, gloss: 0.9, sides: 6, wind: HEAD }); for (const [x, c] of [[-0.058, '#c65a55'], [-0.044, '#e0c9a2'], [0.06, '#c65a55']]) ball([x, -0.005, 0.135], [0.015, 0.012, 0.015], { wind: HEAD, tint: c }, 5, 6); } }
    if (hair === 'low') { ball([0, 0.105, 0.02], [0.042, 0.036, 0.045], { wind: HEAD, ...H }); if (fine) tube('clay', [-0.06, 0.115, 0.035], [0.06, 0.115, 0.045], 0.003, { tint: '#c9c3ae', gloss: 0.9, sides: 6, wind: HEAD }); } if (hair === 'two') for (const s of [-1, 1]) { ball([s * 0.052, 0.012, 0.105], [0.03, 0.03, 0.03], { wind: HEAD, ...H }); if (fine) tube('linen', [s * 0.043, 0.012, 0.088], [s * 0.046, 0.012, 0.094], 0.027, { tint: '#b23a2c', sides: 10, wind: HEAD, cap: false }); }
    if (hat === 'futou') { shell(0.013, w => w < 1.5 ? 1.0 + 0.32 * smooth(0.6, 1.5, w) : 1.32 + 0.62 * smooth(1.5, 2.6, w), { ...C, tint: '#25211f' }); ball([0, 0.026, 0.105], [0.074, 0.068, 0.078], C); if (fine) for (const s of [-1, 1]) skin('linen', (a, b) => [s * (0.018 + 0.03 * a + 0.022 * b), 0.105 + 0.03 * sin(a * 2.6), 0.03 - 0.075 * a], 5, 1, { both: true, ...C }); }
    if (hat === 'tall') { const box = (r, z0, z1, k, c) => skin('linen', (a, b) => { const g = b * TAU + PI / 4, q = 1 / max(abs(cos(g)), abs(sin(g))), e = r * min(q, 1.3) * (1 + k * a); return [e * cos(g) * 0.92, 0.012 + e * sin(g), mix(z0, z1, a)]; }, 3, n(32, 16, 8), { ...C, tint: c, both: true }); box(0.079, 0.035, 0.205, -0.10, '#26221f'); box(0.087, 0.03, 0.125, 0.02, '#312b27'); block('linen', [0, 0.012, 0.203], [0.115, 0.125, 0.004], { ...C, r: 0 }); }
    if (hat === 'wrap') { shell(0.012, w => 0.98 + 0.62 * smooth(0.7, 1.9, w), { wind: HEAD, glow: TRIM, tint: 0.9 }); ball([0, 0.07, 0.105], [0.028, 0.026, 0.024], { wind: HEAD, glow: TRIM, tint: 0.85 }); if (fine) for (const s of [-1, 1]) skin('linen', (a, b) => [s * (0.012 + 0.035 * a) + 0.018 * (b - 0.5), 0.09 + 0.035 * a, 0.1 - 0.075 * a], 3, 1, { both: true, wind: HEAD, glow: TRIM, tint: 0.85 }); }
    if (hat === 'straw') { skin('mat', (a, b) => { const w = b * TAU; return [0.25 * a * cos(w), 0.25 * a * sin(w), 0.175 - 0.135 * a ** 0.9]; }, n(6, 4, 2), n(28, 16, 9), { both: true, tint: '#b79a63', wind: HEAD, uv: (a, b) => [b * 3, a * 0.4] }); if (fine) for (const s of [-1, 1]) rope('linen', [[s * 0.082, -0.01, 0.10], [s * 0.076, -0.02, -0.03], [s * 0.02, -0.07, -0.118]], 0.0022, { sides: 4, tint: T.hemp, wind: HEAD }); }
  }, 0, size);
  tube('linen', [0, 0.012, 1.37], [0, 0.004, 1.47], 0.047, { r1: 0.043, sides: 12, rows: 2, cap: false, tint: 0.96, wind: BODY, glow: SKIN });
}

// ---- body. Stations from the neck down: y, z, half width, half depth
const CUT = { long: [[0.005, 1.425, 0.056, 0.05], [0.005, 1.395, 0.105, 0.066], [0.0, 1.345, 0.195, 0.092], [0.0, 1.22, 0.186, 0.115], [0.0, 1.06, 0.160, 0.108], [0.0, 0.9, 0.182, 0.128], [0.0, 0.62, 0.208, 0.158], [0.0, 0.34, 0.236, 0.190], [0.0, 0.07, 0.262, 0.216]],
  short: [[0.005, 1.425, 0.056, 0.05], [0.005, 1.395, 0.108, 0.066], [0.0, 1.345, 0.200, 0.094], [0.0, 1.22, 0.192, 0.118], [0.0, 1.06, 0.166, 0.112], [0.0, 0.92, 0.186, 0.130], [0.0, 0.74, 0.205, 0.150], [0.0, 0.58, 0.222, 0.166]],
  sit: [[0.005, 1.065, 0.056, 0.05], [0.005, 1.035, 0.105, 0.066], [0.0, 0.985, 0.195, 0.092], [0.0, 0.86, 0.186, 0.115], [0.0, 0.70, 0.168, 0.116], [-0.03, 0.575, 0.19, 0.125], [-0.17, 0.535, 0.2, 0.095], [-0.34, 0.525, 0.2, 0.085], [-0.44, 0.44, 0.2, 0.085], [-0.462, 0.27, 0.205, 0.095], [-0.47, 0.07, 0.215, 0.115]] };
/** the surface of a robe: a from the neck to the hem, b round from the middle of the back */
const cloth = (cut, folds = 1, grow = 0) => { const S = through(CUT[cut]), waist = cut === 'sit' ? 0.42 : cut === 'short' ? 0.6 : 0.52; return (a, b, out = 0) => { const [y, z, rx, ry] = S(a), q = S(min(1, a + 0.01)), p = S(max(0, a - 0.01)); let ty = q[0] - p[0], tz = q[1] - p[1]; const l = Math.hypot(ty, tz) || 1; ty /= l; tz /= l; const w = b * TAU, c = -sin(w), s = -cos(w), k = smooth(waist - 0.05, 1, a), f = folds * (0.012 * sin(w * 9 + 1.3 * sin(w * 2)) + 0.016 * sin(w * 5 + 2) + 0.007 * sin(w * 16 + a * 3)) * k + folds * 0.006 * sin(a * 40 + sin(w * 2) * 3) * bump(a, 0, waist - 0.06, 0, 0.07, 1), e = 1 / (abs(c) ** 2.4 + abs(s) ** 2.4) ** (1 / 2.4), X = (rx + grow + out) * e * c + f * c, F = (ry + grow + out) * e * s + f * s; return [X, y + tz * F, z - ty * F]; }; };
const robe = (P, { b0 = 0, b1 = 1, a0 = 0, a1 = 1, dye = ROBE, tint = 1, both = false, na = n(34, 14, 6), nb = n(56, 22, 9) } = {}) => skin('linen', (a, b) => P(mix(a0, a1, a), mix(b0, b1, b)), na, nb, { both, wind: BODY, glow: dye, tint, flip: false, uv: (a, b) => [b * 1.4, a * 1.5] });
const strip = (P, f, w, o = {}) => skin('linen', (a, b) => { const [s, r] = f(a), [s1, r1] = f(min(1, a + 0.02)), [s0, r0] = f(max(0, a - 0.02)), l = Math.hypot((s1 - s0) * 1.4, r1 - r0) || 1; return P(s - (r1 - r0) / l * w * (b - 0.5) / 1.4, r + (s1 - s0) * 1.4 / l * w * (b - 0.5), o.off || 0.011); }, n(22, 9, 3), 2, { both: true, wind: BODY, glow: TRIM, uv: (a, b) => [b * 0.1, a], ...o });
const belt = (P, a, tint = 0.8, dye = TRIM) => skin('linen', (u, v) => P(a + 0.028 * u, v, 0.007 + 0.004 * sin(u * PI)), 3, n(40, 18, 8), { wind: BODY, glow: dye, tint, uv: (u, v) => [v, u * 0.06] });
/** a collar crossing over the chest, the left side over the right as all Song people wore it, and a white one below it */
const crossed = P => { if (!fine) return; const O = { glow: 0, tint: '#ddd6c4', off: 0.006 }; strip(P, t => [0.012 + 0.17 * t, 0.665 - 0.165 * t], 0.05, O); strip(P, t => [0.012 + 0.17 * t, 0.335 + 0.165 * t], 0.05, O); strip(P, t => [0.018 + 0.22 * t, 0.30 + 0.19 * t], 0.05, { off: 0.010 }); strip(P, t => [0.018 + 0.42 * t, 0.70 - 0.36 * t], 0.05, { off: 0.014 }); strip(P, t => [0.016, 0.29 - 0.58 * t], 0.05, { off: 0.010 }); };
const round = P => skin('linen', (u, v) => P(0.012 + 0.03 * u, v, 0.010 * sin(u * PI)), 3, n(28, 14, 6), { wind: BODY, glow: TRIM, uv: (u, v) => [v, u * 0.1] });

// ---- arms. hand, elbow: where they are for the right arm; wide: how far the sleeve hangs
function arm(s, elbow, hand, { wide = 0.05, still = false, bare = false, dye = ROBE, up = [0, 0.5, 1], open = 0.045 } = {}) {
  const O = { wind: still ? BODY : ARM }, A = [0.160, 0.0, 1.312], pts = [[0.075, 0.004, 1.342], A, elbow.map((v, i) => mix(A[i], v, 0.5)), elbow, elbow.map((v, i) => mix(v, hand[i], 0.55)), hand], L = through(pts), cuff = bare ? 0.62 : 0.93;
  const frame = t => { const p = L(t), z = unit(add(L(min(1, t + 0.02)), L(max(0, t - 0.02)), -1)), x = unit(cross(up, z)), y = cross(z, x); return [p, x, y]; };
  skin('linen', (a, b) => { const t = a * cuff, [p, x, y] = frame(t), w = b * TAU, r = mix(0.066, open, smooth(0, 0.7, t)) * mix(0.35, 1, smooth(0, 0.16, t)) + 0.004 * sin(t * 46 + 3 * cos(w)), h = wide * smooth(0.42, 1, t) ** 1.4 * (1 + 0.12 * sin(w * 3 + t * 9)), c = cos(w), q = sin(w), d = q < 0 ? (r + h) * q : r * q; const v = add(add(p, x, r * c * (1 + 0.25 * smooth(0.6, 1, t) * (wide > 0.1 ? 1 : 0))), y, d); return [v[0] * s, v[1], v[2]]; }, n(24, 10, 4), n(20, 10, 5), { ...O, both: fine > 0, glow: dye, tint: 1, flip: s > 0, uv: (a, b) => [b * 0.4, a * 0.7] });
  if (wide > 0.1 && fine) skin('linen', (a, b) => { const t = mix(cuff - 0.035, cuff + 0.004, a), [p, x, y] = frame(t), w = b * TAU, r = open + 0.004, h = wide * smooth(0.42, 1, t) ** 1.4 * (1 + 0.12 * sin(w * 3 + t * 9)), c = cos(w), q = sin(w), v = add(add(p, x, r * c * 1.28), y, q < 0 ? (r + h) * q : r * q); return [v[0] * s, v[1], v[2]]; }, 1, n(20, 10, 5), { ...O, both: true, glow: TRIM, flip: s < 0, uv: (a, b) => [b * 0.4, a * 0.05] });
  if (bare) skin('linen', (a, b) => { const [p, x, y] = frame(mix(0.55, 1, a)), w = b * TAU, r = mix(0.036, 0.026, a), v = add(add(p, x, r * cos(w)), y, r * sin(w)); return [v[0] * s, v[1], v[2]]; }, n(6, 3, 2), n(12, 7, 4), { ...O, glow: SKIN, flip: s > 0 });
  if (fine) { const [p, , ] = frame(1), z = unit(add(hand, elbow, -1)), c = add(p, z, 0.045); ball([c[0] * s, c[1], c[2]], [0.026 + 0.022 * abs(z[0]), 0.026 + 0.026 * abs(z[1]), 0.026 + 0.03 * abs(z[2])], { ...O, glow: SKIN, tint: 1 }, n(9, 5, 3), n(12, 7, 4)); if (fine > 1) ball([(c[0] - 0.024) * s, c[1] - 0.012, c[2] + 0.008], [0.011, 0.018, 0.018], { ...O, glow: SKIN }, 6, 8); }
}
const HANG = [[0.225, 0.02, 1.085], [0.205, -0.075, 0.86]], FOLD = [[0.235, 0.0, 1.10], [0.045, -0.20, 1.06]], WORK = [[0.225, -0.02, 1.09], [0.14, -0.27, 1.0]], POLE = [[0.27, -0.09, 1.20], [0.10, -0.27, 1.36]];
const arms = (l, r, o = {}) => { arm(-1, ...l, o); arm(1, ...r, o); };
// ---- legs and feet
const shoe = (x, y = 0, c = '#2b2623', part = LEG) => ball([x, y - 0.045, 0.036], [0.044, 0.125, 0.04], { tint: c, wind: part }, n(8, 5, 3), n(14, 8, 5));
const legs = (dye = 0, c = '#6d6350') => { for (const s of [-1, 1]) { skin('linen', (a, b) => { const w = b * TAU, z = mix(0.88, 0.09, a), r = mix(0.088, 0.05, a) + 0.006 * sin(a * 30 + cos(w) * 2) * smooth(0.5, 0.9, a); return [s * 0.088 + r * cos(w), 0.006 + r * 1.05 * sin(w), z]; }, n(16, 8, 4), n(16, 9, 5), { wind: LEG, glow: dye, tint: c, flip: false, uv: (a, b) => [b * 0.4, a * 0.8] }); shoe(s * 0.088); } };
const feet = (y = 0, c) => { for (const s of [-1, 1]) shoe(s * 0.085, y, c, BODY); };
const seated = f => within([0, 0, -0.36], f);

// ---- the figures
export const FIGURES = {
  /** a scholar: long robe with wide sleeves, tall hat */
  scholar() { const P = cloth('long', 1.1); robe(P); crossed(P); belt(P, 0.50); strip(P, t => [0.985, t], 0.05, { glow: TRIM }); if (fine) skin('linen', (a, b) => { const p = P(0.53 + 0.36 * a, 0.5 + 0.022 * (b - 0.5) * (1 + a), 0.014); return p; }, 8, 2, { both: true, wind: BODY, glow: TRIM, tint: 0.85 }); arms(FOLD, FOLD, { wide: 0.30, open: 0.055, still: true }); feet(-0.03); head({ hat: 'tall', beard: 0.09 }); },
  /** a townsman: round collar, belt, black cap */
  townsman() { const P = cloth('long', 0.8); robe(P, { a1: 0.86 }); round(P); belt(P, 0.49, '#33291f', 0); legs(0, '#d2c8b2'); arms(HANG, HANG, { wide: 0.05 }); head({ hat: 'futou', beard: 0.02 }); },
  /** a working man: short tunic, trousers, headcloth */
  worker() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#77694f'); arms(HANG, HANG, { bare: true, wide: 0.0, open: 0.052 }); head({ hat: 'wrap' }); },
  /** a porter with a pole across the shoulder and two baskets */
  porter() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#6a614e'); arm(1, ...POLE, { bare: true, wide: 0, open: 0.052, still: true }); arm(-1, ...HANG, { bare: true, wide: 0, open: 0.052 }); head({ hat: 'straw' }); rope('wood', [[0.15, -1.0, 1.36], [0.14, 0, 1.445], [0.15, 1.0, 1.36]], 0.02, { tint: T.straw, sides: 7 }); for (const y of [-0.95, 0.95]) { for (const [a, b] of [[-0.22, 0], [0.22, 0], [0, 0.22], [0, -0.22]]) rope('linen', [[0.15, y, 1.36], [0.15 + a, y + b, 0.60]], 0.006, { tint: T.hemp, sides: 4, rows: 1 }); put(y < 0 ? 'basketGreens' : 'basketPeach', [0.15, y, 0.32], { size: 0.95 }); } },
  /** a lady: narrow long jacket open in front over a pleated skirt */
  lady() { lady(FOLD, FOLD, 0.07); head({ hair: 'high', lady: true }); },
  /** a woman on her way with a basket on her arm */
  wife() { lady([[0.225, 0.0, 1.10], [0.12, -0.20, 1.02]], HANG, 0.03, false); head({ hair: 'low', lady: true }); within([-0.17, -0.14, 0.80], () => { put('basket', [0, 0, 0], { size: [0.52, 0.52, 0.42] }); if (fine) rope('mat', span(9, (_, t) => [0.13 * cos(t * PI), 0, 0.14 + 0.13 * sin(t * PI)]), 0.007, { tint: T.straw, sides: 5 }); }); },
  child() { const P = cloth('short', 0.7); robe(P); round(P); belt(P, 0.585); legs(TRIM, 0.9); arms(HANG, HANG, { wide: 0.02 }); within([0, 0, -0.42], () => head({ hair: 'two', size: 1.0 }), 0, [1.48, 1.42, 1.30]); },
  keeper() { const P = cloth('long', 0.8); robe(P, { a1: 0.9 }); crossed(P); belt(P, 0.49); feet(); arms(WORK, WORK, { wide: 0.05 }); head({ hat: 'futou', beard: 0.03 }); skin('linen', (a, b) => P(0.54 + 0.3 * a, 0.5 + 0.34 * (b - 0.5), 0.012), n(10, 5, 2), n(14, 6, 3), { wind: BODY, glow: 0, tint: '#c9bfa6', both: true }); },
  monk() { const P = cloth('long', 1.0); robe(P); crossed(P); strip(P, t => [0.05 + 0.44 * t, 0.62 - 0.44 * t], 0.13, { tint: 0.8, off: 0.017 }); belt(P, 0.5, 0.7); const J = [[0.225, -0.02, 1.09], [0.012, -0.21, 1.20]]; arms(J, J, { wide: 0.2, open: 0.052, still: true }); feet(-0.03, '#7b6a4e'); head({ hair: 'none' }); if (fine) for (let i = 0; i < 26; i++) { const g = i / 26 * TAU; ball([0.105 * sin(g), -0.105 - 0.035 * (1 - cos(g)), 1.24 + 0.14 * cos(g)], [0.009, 0.009, 0.009], { mat: 'wood', wind: BODY, tint: '#4b2f20' }, 4, 5); } },
  boatman() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#7a6d55'); arms([[0.23, -0.02, 1.12], [0.10, -0.29, 1.10]], [[0.23, -0.02, 1.12], [0.06, -0.29, 0.98]], { bare: true, wide: 0, open: 0.052, still: true }); head({ hat: 'straw', beard: 0.02 }); tube('wood', [0.09, -0.36, -0.9], [0.07, -0.30, 2.3], 0.02, { tint: T.straw, sides: 7 }); },
  /** a dancer of the playhouse with long water sleeves */
  dancer() { lady([[0.33, -0.05, 1.34], [0.44, -0.18, 1.55]], [[0.30, -0.06, 1.22], [0.47, -0.20, 1.16]], 0.34, true, [0, 0.2, 1]); head({ hair: 'high', lady: true }); for (const [s, x, z] of [[-1, 0.44, 1.55], [1, 0.47, 1.16]]) skin('linen', (a, b) => [s * (x + 0.34 * a + 0.05 * sin(a * 7)), -0.18 + 0.10 * (b - 0.5) + 0.12 * sin(a * 5 + 1), z + 0.02 - 0.75 * a * a - 0.10 * b * (1 - a * 0.5)], n(18, 8, 3), 2, { both: true, glow: 0, tint: '#e8e0cd', wind: BODY }); },
  sitter() { const P = cloth('sit', 0.6); robe(P); crossed(P); belt(P, 0.40); feet(-0.47); seated(() => { arms(WORK, FOLD, { wide: 0.07, still: true }); head({ hat: 'futou', beard: 0.03 }); }); },
  sitScholar() { const P = cloth('sit', 0.7); robe(P); crossed(P); belt(P, 0.40); feet(-0.47); seated(() => { arms(FOLD, WORK, { wide: 0.24, open: 0.055, still: true }); head({ hat: 'tall', beard: 0.12, grey: true }); }); },
  sitWorker() { const P = cloth('sit', 0.6); robe(P); crossed(P); belt(P, 0.40); feet(-0.47); seated(() => { arms(WORK, WORK, { bare: true, wide: 0, open: 0.052, still: true }); head({ hat: 'wrap' }); }); },
  sitLady() { const Q = cloth('sit', 1.2); robe(Q, { dye: TRIM }); const P = cloth('sit', 0.5, 0.012); jacket(P, 0.93); feet(-0.46, '#8a4a44'); seated(() => { arms(FOLD, WORK, { wide: 0.08, still: true }); head({ hair: 'high', lady: true }); }); }
};
function jacket(P, a1) { robe(P, { b0: 0.55, b1: 1.45, a0: 0.02, a1, both: true }); if (fine) for (const b of [0.55, 1.45]) skin('linen', (a, v) => P(mix(0.02, a1, a), b + (b > 1 ? -1 : 1) * 0.034 * v, 0.007), n(30, 12, 4), 2, { both: true, wind: BODY, glow: 0, tint: '#ddcfae', uv: (a, v) => [v * 0.1, a] }); }
function lady(l, r, wide, still = true, up) { const Q = cloth('long', 1.7); robe(Q, { dye: TRIM, nb: n(72, 24, 9) }); belt(Q, 0.40, '#e2d8c4', 0); const P = cloth('long', 0.7, 0.012); jacket(P, 0.80); feet(-0.02, '#8a4a44'); const o = { wide, still, ...(up && { up }) }; arm(-1, ...l, o); arm(1, ...r, { ...o, still: r !== HANG && still }); }
export const TALL = { lady: 0.955, wife: 0.945, child: 0.66, sitLady: 0.955, dancer: 0.95 };
