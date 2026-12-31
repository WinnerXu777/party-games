// The body of somebody near the visitor, worked out for every picture instead of read off the recording as it is. The recordings of moves.js stay what they are; here
//   a new movement grows out of the pose and the swing of the last one (no jump, no frozen moment), also when it comes in the middle of a change;
//   feet that stand stay where they stand: whoever stops, turns or starts lifts one foot after the other (`feet`);
//   arms that hang keep clear of a coat or a stout belly (`arms`), by the width of what the person wears.
// The result is a row of its own at the end of the picture of numbers, so the shader, the tools in the hands and the shadows need to know nothing about it. No drawing here.
import { MOVES } from './moves.js';
const { min, max, abs, sqrt, sin, cos, acos, atan2, PI, exp, floor } = Math, hypot = (x, y, z = 0, w = 0) => sqrt(x * x + y * y + z * z + w * w), B = 58, WIDE = B * 3 * 11;
export const ROOM = 66;                                                                  // how many of one sex can be worked out at once: six lines of the picture
const SIDES = [{ clav: 6, up: 7, low: 8, hand: 9, thigh: 14, calf: 15, foot: 16, toe: 17, tip: 27 }, { clav: 10, up: 11, low: 12, hand: 13, thigh: 18, calf: 19, foot: 20, toe: 21, tip: 33 }];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ease = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);

// ---- turns are four numbers in a long list, at place i
const mul = (o, k, a, i, b, j) => { const ax = a[i], ay = a[i + 1], az = a[i + 2], aw = a[i + 3], bx = b[j], by = b[j + 1], bz = b[j + 2], bw = b[j + 3]; o[k] = aw * bx + ax * bw + ay * bz - az * by; o[k + 1] = aw * by - ax * bz + ay * bw + az * bx; o[k + 2] = aw * bz + ax * by - ay * bx + az * bw; o[k + 3] = aw * bw - ax * bx - ay * by - az * bz; };
/** inverse(a) * b */
const from = (o, k, a, i, b, j) => { const ax = -a[i], ay = -a[i + 1], az = -a[i + 2], aw = a[i + 3], bx = b[j], by = b[j + 1], bz = b[j + 2], bw = b[j + 3]; o[k] = aw * bx + ax * bw + ay * bz - az * by; o[k + 1] = aw * by - ax * bz + ay * bw + az * bx; o[k + 2] = aw * bz + ax * by - ay * bx + az * bw; o[k + 3] = aw * bw - ax * bx - ay * by - az * bz; };
const V = new Float64Array(3), turnBy = (q, i, x, y, z) => { const a = q[i], b = q[i + 1], c = q[i + 2], w = q[i + 3], u = 2 * (b * z - c * y), v = 2 * (c * x - a * z), t = 2 * (a * y - b * x); V[0] = x + w * u + b * t - c * v; V[1] = y + w * v + c * u - a * t; V[2] = z + w * t + a * v - b * u; };
const backBy = (q, i, x, y, z) => { const a = -q[i], b = -q[i + 1], c = -q[i + 2], w = q[i + 3], u = 2 * (b * z - c * y), v = 2 * (c * x - a * z), t = 2 * (a * y - b * x); V[0] = x + w * u + b * t - c * v; V[1] = y + w * v + c * u - a * t; V[2] = z + w * t + a * v - b * u; };
const mix = (o, k, a, i, b, j, s) => { let r = 1 - s; if (a[i] * b[j] + a[i + 1] * b[j + 1] + a[i + 2] * b[j + 2] + a[i + 3] * b[j + 3] < 0) s = -s; let l = 0; for (let n = 0; n < 4; n++) { const v = a[i + n] * r + b[j + n] * s; o[k + n] = v; l += v * v; } l = 1 / (sqrt(l) || 1); for (let n = 0; n < 4; n++) o[k + n] *= l; };
const Q = new Float64Array(4), Q2 = new Float64Array(4), arc = (ax, ay, az, bx, by, bz) => { const l = 1 / (hypot(ax, ay, az) || 1), m = 1 / (hypot(bx, by, bz) || 1); ax *= l; ay *= l; az *= l; bx *= m; by *= m; bz *= m; Q[0] = ay * bz - az * by; Q[1] = az * bx - ax * bz; Q[2] = ax * by - ay * bx; Q[3] = 1 + ax * bx + ay * by + az * bz; const n = 1 / (hypot(Q[0], Q[1], Q[2], Q[3]) || 1); for (let i = 0; i < 4; i++) Q[i] *= n; };

const SK = {}; function bones(sex) { if (SK[sex]) return SK[sex]; const S = MOVES.skeleton, s = S[sex], P = S.par, inv = new Float64Array(B * 4), at = new Float64Array(B * 3), under = b => { const l = [b]; for (let i = b + 1; i < B; i++) if (l.includes(P[i])) l.push(i); return l; }; s.rest.forEach((q, b) => { const l = hypot(...q); inv.set([-q[0] / l, -q[1] / l, -q[2] / l, q[3] / l], b * 4); }); s.at.forEach((v, b) => at.set(v, b * 3)); return SK[sex] = { par: P, inv, at, ankle: at[16 * 3 + 2], arm: SIDES.map(a => under(a.up)), leg: SIDES.map(a => [a.foot, a.toe]) }; }
const slots = { M: [], F: [] };
class Body {
  constructor(sex, slot) {
    this.sex = sex; this.slot = slot; this.G = new Float64Array(B * 4); this.X = new Float64Array(B * 3); this.G1 = new Float64Array(B * 4); this.X1 = new Float64Array(B * 3); this.C = new Float64Array(B * 4); this.Y = new Float64Array(B * 3); this.off = new Float64Array(B * 8); this.way = new Float64Array(B * 3); this.t = 9; this.T = 0.4; this.n = 0; this.id = null; this.dt = 1 / 60; this.drop = 0;
    this.feet = [0, 1].map(() => ({ on: 0, x: 0, y: 0, z: 0, q: new Float64Array(4), q0: new Float64Array(4), held: 0, s: 0, long: 0.3, lift: 0, from: new Float64Array(3) })); this.arms = [[0, 0], [0, 0]]; this.root = null; this.idle = 0; this.was = { a: 0, b: 0, k: 0 }; this.now = { a: 0, b: 0, k: 0 }; // two moments of the recording that were shown as they are
  }
}
export function body(sex) { const l = slots[sex]; let i = 0; while (l[i]) i++; if (i >= ROOM) return null; return l[i] = new Body(sex, i); }
export function leave(b) { slots[b.sex][b.slot] = null; }

const L0 = new Float64Array(4), L1 = new Float64Array(4), LC = new Float64Array(4), D = new Float64Array(4), E = new Float64Array(4);
/** what is left of the old movement: for every bone a turn round one axis that dies away and starts with the speed it had */
function change(b, sk, T) {
  const { par } = sk, o = b.off, dt = b.dt; b.t = 0; b.T = T;
  for (let i = 0; i < B; i++) {
    const p = par[i], k = i * 4, x = i * 3, w = i * 8; if (p < 0) { for (let n = 0; n < 4; n++) { L0[n] = b.G[k + n]; L1[n] = b.G1[k + n]; LC[n] = b.C[k + n]; } for (let n = 0; n < 3; n++) b.way[n] = b.X[n] - b.Y[n]; }
    else { from(L0, 0, b.G, p * 4, b.G, k); from(L1, 0, b.G1, p * 4, b.G1, k); from(LC, 0, b.C, p * 4, b.C, k); const q = p * 3; backBy(b.G, p * 4, b.X[x] - b.X[q], b.X[x + 1] - b.X[q + 1], b.X[x + 2] - b.X[q + 2]); const u = V[0], v = V[1], s = V[2]; backBy(b.C, p * 4, b.Y[x] - b.Y[q], b.Y[x + 1] - b.Y[q + 1], b.Y[x + 2] - b.Y[q + 2]); b.way[x] = u - V[0]; b.way[x + 1] = v - V[1]; b.way[x + 2] = s - V[2]; }
    LC[0] = -LC[0]; LC[1] = -LC[1]; LC[2] = -LC[2]; mul(D, 0, L0, 0, LC, 0); mul(E, 0, L1, 0, LC, 0); if (D[3] < 0) for (let n = 0; n < 4; n++) D[n] = -D[n]; const s = hypot(D[0], D[1], D[2]), x0 = 2 * atan2(s, D[3]); if (x0 < 1e-4) { o[w + 3] = o[w + 4] = o[w + 5] = o[w + 6] = o[w + 7] = 0; continue; } const ax = D[0] / s, ay = D[1] / s, az = D[2] / s; let x1 = 2 * atan2(E[0] * ax + E[1] * ay + E[2] * az, E[3]); if (x1 > PI) x1 -= 2 * PI; if (x1 < -PI) x1 += 2 * PI;
    const v0 = clamp((x0 - x1) / dt, -9, 3.5), v = v0 > 0 && x0 + v0 * T * 0.2 > 2.4 ? 0 : v0, t1 = v < 0 ? min(T, -5 * x0 / v) : T, a0 = v < 0 ? max(0, (-8 * v * t1 - 20 * x0) / (t1 * t1)) : 0, t2 = t1 * t1, t3 = t2 * t1;
    o[w] = ax; o[w + 1] = ay; o[w + 2] = az; o[w + 3] = x0; o[w + 4] = v; o[w + 5] = a0; o[w + 6] = t1; o[w + 7] = 1;
  }
}
const left = (o, w, t) => { const x0 = o[w + 3], t1 = o[w + 6]; if (!o[w + 7] || t >= t1) return 0; const v = o[w + 4], a0 = o[w + 5], t2 = t1 * t1, a = -(a0 * t2 + 6 * v * t1 + 12 * x0) / (2 * t2 * t2 * t1), b = (3 * a0 * t2 + 16 * v * t1 + 30 * x0) / (2 * t2 * t2), c = -(3 * a0 * t2 + 12 * v * t1 + 20 * x0) / (2 * t2 * t1); return ((((a * t + b) * t + c) * t + a0 / 2) * t + v) * t + x0; };
function rotate(b, list, px, py, pz, q) { const { G, X } = b; for (const i of list) { const x = i * 3; turnBy(q, 0, X[x] - px, X[x + 1] - py, X[x + 2] - pz); X[x] = px + V[0]; X[x + 1] = py + V[1]; X[x + 2] = pz + V[2]; mul(Q2, 0, q, 0, G, i * 4); G.set(Q2, i * 4); } }

/** the leg goes to a foot that is told where to stand: ankle at x, y, z, turned like q */
function leg(b, s, x, y, z, q) {
  const { G, X } = b, h = s.thigh * 3, k = s.calf * 3, f = s.foot * 3, H = [X[h], X[h + 1], X[h + 2]], a = hypot(X[k] - H[0], X[k + 1] - H[1], X[k + 2] - H[2]), c = hypot(X[f] - X[k], X[f + 1] - X[k + 1], X[f + 2] - X[k + 2]); let tx = x - H[0], ty = y - H[1], tz = z - H[2]; const d0 = hypot(tx, ty, tz) || 1e-6, d = clamp(d0, abs(a - c) + 0.03, (a + c) * 0.9985); tx /= d0; ty /= d0; tz /= d0;
  let px = X[k] - H[0], py = X[k + 1] - H[1], pz = X[k + 2] - H[2]; let n = px * tx + py * ty + pz * tz; px -= n * tx; py -= n * ty; pz -= n * tz; let l = hypot(px, py, pz); if (l < 0.02) { const m = -ty; px = -m * tx; py = -1 - m * ty; pz = -m * tz; l = hypot(px, py, pz) || 1; }
  px /= l; py /= l; pz /= l; const u = (a * a - c * c + d * d) / (2 * d), r = sqrt(max(0, a * a - u * u)), K = [H[0] + tx * u + px * r, H[1] + ty * u + py * r, H[2] + tz * u + pz * r], A = [H[0] + tx * d, H[1] + ty * d, H[2] + tz * d], o = [X[f] - X[k], X[f + 1] - X[k + 1], X[f + 2] - X[k + 2]];
  arc(X[k] - H[0], X[k + 1] - H[1], X[k + 2] - H[2], K[0] - H[0], K[1] - H[1], K[2] - H[2]); mul(Q2, 0, Q, 0, G, s.thigh * 4); G.set(Q2, s.thigh * 4); arc(o[0], o[1], o[2], A[0] - K[0], A[1] - K[1], A[2] - K[2]); mul(Q2, 0, Q, 0, G, s.calf * 4); G.set(Q2, s.calf * 4); X[k] = K[0]; X[k + 1] = K[1]; X[k + 2] = K[2];
  const t = s.toe * 3, g = s.foot * 4; backBy(G, g, X[t] - X[f], X[t + 1] - X[f + 1], X[t + 2] - X[f + 2]); const v = [V[0], V[1], V[2]]; from(Q2, 0, G, g, G, s.toe * 4); X[f] = A[0]; X[f + 1] = A[1]; X[f + 2] = A[2]; G.set(q, g); turnBy(G, g, v[0], v[1], v[2]); X[t] = A[0] + V[0]; X[t + 1] = A[1] + V[1]; X[t + 2] = A[2] + V[2]; const w = [Q2[0], Q2[1], Q2[2], Q2[3]]; mul(G, s.toe * 4, G, g, w, 0);
}
const TQ = new Float64Array(4), YAW = new Float64Array(4), goal = [new Float64Array(7), new Float64Array(7)];
/** r: where the person is { x, y, turn, size }. walks: the movement covers ground with its own feet. Feet are kept in metres of the town, their height over the person's floor */
function feet(b, sk, r, walks, fresh, dt) {
  const { C, Y, X } = b, was = b.root, moved = was && (hypot(r.x - was.x, r.y - was.y) > 4e-4 || abs(r.turn - was.turn) > 6e-4), c = cos(r.turn), s = sin(r.turn), S = r.size, h = r.turn / 2, F = b.feet; let any = false;
  const plant = (f, a) => { const w = was || r, C0 = cos(w.turn), S0 = sin(w.turn), i = a.foot * 3; f.x = w.x + S * (C0 * b.X1[i] - S0 * b.X1[i + 1]); f.y = w.y + S * (S0 * b.X1[i] + C0 * b.X1[i + 1]); f.z = S * b.X1[i + 2]; YAW[0] = YAW[1] = 0; YAW[2] = sin(w.turn / 2); YAW[3] = cos(w.turn / 2); mul(f.q, 0, YAW, 0, b.G1, a.foot * 4); f.on = 1; f.s = 0; f.held = 0; };
  for (let k = 0; k < 2; k++) { const f = F[k], a = SIDES[k]; if (Y[a.foot * 3 + 2] > sk.ankle + 0.30) { f.on = 0; continue; } if (!f.on && b.n > 1 && (fresh || !walks && moved)) plant(f, a); if (f.on) any = true; } if (!any) { b.drop *= exp(-dt * 9); return b.drop > 0.001; }
  YAW[0] = YAW[1] = 0; YAW[2] = sin(h); YAW[3] = cos(h); let need = 0; const G = goal, err = [0, 0], step = (f, long, lift) => { f.on = 2; f.s = 0; f.long = long; f.lift = lift; f.from[0] = f.x; f.from[1] = f.y; f.from[2] = f.z; f.q0.set(f.q); };
  for (let k = 0; k < 2; k++) { const a = SIDES[k], i = a.foot * 3, g = G[k]; g[0] = r.x + S * (c * Y[i] - s * Y[i + 1]); g[1] = r.y + S * (s * Y[i] + c * Y[i + 1]); g[2] = S * Y[i + 2]; mul(TQ, 0, YAW, 0, C, a.foot * 4); g[3] = TQ[0]; g[4] = TQ[1]; g[5] = TQ[2]; g[6] = TQ[3]; const f = F[k]; if (f.on === 1) { const q = f.q, e = abs(q[0] * g[3] + q[1] * g[4] + q[2] * g[5] + q[3] * g[6]); err[k] = hypot(g[0] - f.x, g[1] - f.y) + 0.22 * 2 * acos(min(1, e)) + max(0, f.z - g[2]) * 1.5; } }
  for (const k of err[0] >= err[1] ? [0, 1] : [1, 0]) {
    const f = F[k], o = F[1 - k], g = G[k]; if (f.on !== 1) continue; if (walks) { if (g[2] > S * (sk.ankle + 0.022) || f.held > 0.45 || err[k] > 0.4) step(f, 0.24, 0.012 * S); f.held += dt; continue; } f.held = 0;
    if (err[k] < 0.022) { if (!moved && b.t > 0.1) step(f, 0.16, 0); continue; } if (err[k] < (moved ? 0.085 : 0.03) || o.on === 2 && o.s < 0.72) continue; step(f, clamp(0.20 + 0.32 * err[k], 0.22, 0.36), S * clamp(0.02 + 0.13 * err[k], 0.025, 0.065));
  }
  // a stride that is too wide for the legs brings the hips down
  let drop = 0; for (let k = 0; k < 2; k++) { const f = F[k], a = SIDES[k], g = G[k]; let x = f.x, y = f.y, z = f.z, q = f.q; if (f.on === 0) { g[0] = NaN; continue; }
    if (f.on === 2) { f.s = min(1, f.s + dt / f.long); const e = ease(f.s); x = f.from[0] + (g[0] - f.from[0]) * e; y = f.from[1] + (g[1] - f.from[1]) * e; z = f.from[2] + (g[2] - f.from[2]) * e + f.lift * sin(PI * min(1, f.s * 1.06)) ** 2; mix(f.q, 0, f.q0, 0, g, 3, e); q = f.q; f.x = x; f.y = y; f.z = z; if (f.s >= 1) { f.on = 0; if (!walks && moved) f.on = 1; } }
    const ux = (x - r.x) / S, uy = (y - r.y) / S; g[0] = c * ux + s * uy; g[1] = -s * ux + c * uy; g[2] = z / S; YAW[2] = -sin(h); mul(TQ, 0, YAW, 0, q, 0); YAW[2] = sin(h); g[3] = TQ[0]; g[4] = TQ[1]; g[5] = TQ[2]; g[6] = TQ[3];
    const i = a.thigh * 3, j = a.calf * 3, n = a.foot * 3, L = (hypot(X[j] - X[i], X[j + 1] - X[i + 1], X[j + 2] - X[i + 2]) + hypot(X[n] - X[j], X[n + 1] - X[j + 1], X[n + 2] - X[j + 2])) * 0.996, flat = hypot(g[0] - X[i], g[1] - X[i + 1]); drop = max(drop, X[i + 2] - g[2] - sqrt(max(0.05, L * L - flat * flat))); }
  drop = min(drop, 0.22); b.drop += (drop - b.drop) * (drop > b.drop ? 1 - exp(-dt * 22) : 1 - exp(-dt * 9)); if (b.drop > 1e-4) for (let i = 0; i < B; i++) X[i * 3 + 2] -= b.drop; for (let k = 0; k < 2; k++) if (!Number.isNaN(G[k][0])) leg(b, SIDES[k], G[k][0], G[k][1], G[k][2], G[k].subarray(3)); else if (b.drop > 1e-4) { const a = SIDES[k], n = a.foot * 3; leg(b, a, X[n], X[n + 1], X[n + 2] + b.drop, b.G.slice(a.foot * 4, a.foot * 4 + 4)); } return true;
}
/** w: the width of the clothes, from `width` below; hold: which hands are busy [left, right]; much: 0 to 1 */
function arms(b, sk, w, stout, hold, much, dt) {
  const { G, X } = b, at = sk.at; mul(TQ, 0, G, 0, sk.inv, 0); const P = [TQ[0], TQ[1], TQ[2], TQ[3]]; const upright = min(1, max(0, (X[2] - 0.72) / 0.08));
  for (let k = 0; k < 2; k++) {
    const a = SIDES[k], u = a.up * 3, sx = X[u], sy = X[u + 1], sz = X[u + 2], keep = b.arms[k]; let ox = 0, oy = 0; const free = much * upright * (hold[k] ? 0 : 1);
    if (free > 0) for (const [i, j, f, thick] of [[a.hand, a.tip, 1, 0.022], [a.hand, a.tip, 0.5, 0.034], [a.hand, a.tip, 0, 0.032], [a.low, a.hand, 0.5, 0.042]]) {
      const x = X[i * 3] + (X[j * 3] - X[i * 3]) * f, y = X[i * 3 + 1] + (X[j * 3 + 1] - X[i * 3 + 1]) * f, z = X[i * 3 + 2] + (X[j * 3 + 2] - X[i * 3 + 2]) * f; backBy(P, 0, x - X[0], y - X[1], z - X[2]); const rx = V[0], ry = V[1], h = V[2] + at[2], far = hypot(rx, ry), R = room(w, rx, ry, h) + stout * 0.034 + thick, in_ = min(0.16, R - far); if (in_ <= 0 || R <= 0.05) continue;
      // away from the body: mostly to the side, so that the arm still swings to the front and back
      let nx = rx / (far || 1), ny = ry / (far || 1) * 0.45; const n = hypot(nx, ny) || 1; if (abs(nx) < 0.25) nx = (k ? -1 : 1) * 0.6; nx /= n; ny /= n; const by = in_ / max(0.35, nx * rx / (far || 1) + ny * ry / (far || 1)) / max(0.25, sz - z); if (by * by > ox * ox + oy * oy) { ox = nx * by; oy = ny * by; } }
    const l = hypot(ox, oy), m = min(l, 0.42) * free; ox = l ? ox / l * m : 0; oy = l ? oy / l * m : 0; const s = b.n < 2 ? 1 : 1 - exp(-dt * 11); keep[0] += (ox - keep[0]) * s; keep[1] += (oy - keep[1]) * s; const t = hypot(keep[0], keep[1]); if (t < 0.002) continue;
    turnBy(P, 0, keep[0] / t, keep[1] / t, 0); const dx = V[0], dy = V[1], dz = V[2], hx = X[a.hand * 3] - sx, hy = X[a.hand * 3 + 1] - sy, hz = X[a.hand * 3 + 2] - sz; let ax = hy * dz - hz * dy, ay = hz * dx - hx * dz, az = hx * dy - hy * dx; const n = hypot(ax, ay, az) || 1, q = [ax / n * sin(t / 2), ay / n * sin(t / 2), az / n * sin(t / 2), cos(t / 2)]; rotate(b, sk.arm[k], sx, sy, sz, q);
  }
}
const ROUND = 24, LOW = 0.50, HIGH = 1.14, FLOORS = 16;
/** how far a garment stands off the middle of the hips, in 24 directions and 16 heights: from its points at rest */
export function width(position, bone, weight, sex) {
  const at = MOVES.skeleton[sex].at[0], w = new Float32Array(ROUND * FLOORS), arm = i => i >= 6 && i <= 13 || i >= 22 && i <= 33 || i === 47 || i === 48 || i >= 49 && i <= 54, n = position.length / 3;
  for (let i = 0; i < n; i++) { let a = 0; for (let k = 0; k < 4; k++) if (arm(bone[i * 4 + k])) a += weight[i * 4 + k]; if (a > 25) continue; const x = position[i * 3] - at[0], y = position[i * 3 + 1] - at[1], z = position[i * 3 + 2], f = floor((z - LOW) / (HIGH - LOW) * FLOORS); if (f < 0 || f >= FLOORS) continue; const d = floor((atan2(y, x) / (2 * PI) + 1) * ROUND) % ROUND, r = hypot(x, y), j = f * ROUND + d; if (r > w[j] && r < 0.5) w[j] = r; }
  for (let f = 0; f < FLOORS; f++) for (let d = 0; d < ROUND; d++) if (!w[f * ROUND + d]) w[f * ROUND + d] = max(w[f * ROUND + (d + 1) % ROUND], w[f * ROUND + (d + ROUND - 1) % ROUND]); return w;
}
const room = (w, x, y, z) => { const g = (z - LOW) / (HIGH - LOW) * FLOORS - 0.5; if (!w || g < -1 || g > FLOORS) return 0; const f0 = clamp(floor(g), 0, FLOORS - 1), f1 = min(FLOORS - 1, f0 + 1), v = clamp(g - f0, 0, 1), a = (atan2(y, x) / (2 * PI) + 1) * ROUND - 0.5, d = floor(a), u = a - d, r = f => w[f * ROUND + (d + ROUND) % ROUND] * (1 - u) + w[f * ROUND + (d + 1) % ROUND] * u; return r(f0) * (1 - v) + r(f1) * v; };

/**
 * one moment more. m: the clock of moves.js (a, b, k); r: { x, y, turn, size } as shown; o: { walks, T: seconds a change takes, width, stout, hold: [left, right], arms: 0 to 1 }.
 * Gives the number of the row with the finished pose
 */
export function pose(b, m, r, o, dt) {
  if (b.idle) { b.idle = 0; for (const c of [b.was, b.now]) { [b.G1, b.G] = [b.G, b.G1]; [b.X1, b.X] = [b.X, b.X1]; told(b, c); b.G.set(b.C); b.X.set(b.Y); } }
  const sk = bones(b.sex), { C, Y } = b, G0 = b.G1, P0 = b.X1; told(b, m);
  const fresh = b.id !== m.id; if (fresh && b.n > 0) { if (b.n < 2) { b.G1.set(b.G); b.X1.set(b.X); } change(b, sk, o.T || 0.42); } if (fresh) b.id = m.id; b.G1 = b.G; b.X1 = b.X; b.G = G0; b.X = P0; b.t += dt; const { G, X, off, way } = b;
  if (b.t < b.T) { const par = sk.par, s = 1 - ease(b.t / b.T); for (let i = 0; i < B; i++) { const p = par[i], c = i * 4, x = i * 3, a = left(off, i * 8, b.t); if (p < 0) { LC[0] = C[0]; LC[1] = C[1]; LC[2] = C[2]; LC[3] = C[3]; } else from(LC, 0, C, p * 4, C, c); if (a) { const h = sin(a / 2), w = i * 8; D[0] = off[w] * h; D[1] = off[w + 1] * h; D[2] = off[w + 2] * h; D[3] = cos(a / 2); mul(E, 0, D, 0, LC, 0); } else { E[0] = LC[0]; E[1] = LC[1]; E[2] = LC[2]; E[3] = LC[3]; }
    if (p < 0) { G.set(E, 0); X[0] = Y[0] + way[0] * s; X[1] = Y[1] + way[1] * s; X[2] = Y[2] + way[2] * s; continue; } mul(G, c, G, p * 4, E, 0); const y = p * 3; backBy(C, p * 4, Y[x] - Y[y], Y[x + 1] - Y[y + 1], Y[x + 2] - Y[y + 2]); turnBy(G, p * 4, V[0] + way[x] * s, V[1] + way[x + 1] * s, V[2] + way[x + 2] * s); X[x] = X[y] + V[0]; X[x + 1] = X[y + 1] + V[1]; X[x + 2] = X[y + 2] + V[2]; } }
  else { G.set(C); X.set(Y); }
  if (o.feet !== false) feet(b, sk, r, o.walks, fresh && !(o.walks && b.walked), dt); else for (const f of b.feet) f.on = 0; b.walked = o.walks; if (o.arms) arms(b, sk, o.width, o.stout || 0, o.hold || [0, 0], o.arms, dt);
  if (b.root) { b.root.x = r.x; b.root.y = r.y; b.root.turn = r.turn; } else b.root = { x: r.x, y: r.y, turn: r.turn }; b.n++; b.dt = max(dt, 1e-3); return write(b, sk);
}

/** the recording at one moment, as it is */
function told(b, m) { const raw = MOVES.raw[b.sex], { C, Y } = b, i0 = m.a * B * 7, i1 = m.b * B * 7, k = m.k, u = (1 - k) / 8000, v = k / 8000; for (let i = 0; i < B; i++) { const p = i0 + i * 7, q = i1 + i * 7, x = i * 3; mix(C, i * 4, raw, p, raw, q, k); Y[x] = raw[p + 4] * u + raw[q + 4] * v; Y[x + 1] = raw[p + 5] * u + raw[q + 5] * v; Y[x + 2] = raw[p + 6] * u + raw[q + 6] * v; } }
/** true if this moment is nothing else than the recording: the last change is over, the feet are where they belong and no arm has to be kept away. Then nothing needs to be worked out, only remembered for the next change */
export function plain(b, m, r, o, dt) {
  const w = b.root; if (b.id !== m.id || b.n < 3 || b.t < b.T || o.arms || b.feet[0].on || b.feet[1].on || b.drop > 1e-3 || !o.walks && (hypot(r.x - w.x, r.y - w.y) > 4e-4 || abs(r.turn - w.turn) > 6e-4)) return false;
  const old = b.was; b.was = b.now; b.now = old; old.a = m.a; old.b = m.b; old.k = m.k; if (!b.idle) { b.idle = 1; Object.assign(b.was, old); } else b.idle = 9; w.x = r.x; w.y = r.y; w.turn = r.turn; b.dt = max(dt, 1e-3); b.t += dt; b.walked = o.walks; return true;
}

/** the turns and places of all bones as the shader wants them, in the row of this body */
function write(b, sk) {
  const d = MOVES.all[b.sex], row = MOVES.from[b.sex].value + b.slot, { G, X } = b, { inv, at } = sk; let o = row * 174 * 4;
  for (let i = 0; i < B; i++) { const c = i * 4, p = i * 3; mul(TQ, 0, G, c, inv, c); const x = TQ[0], y = TQ[1], z = TQ[2], w = TQ[3], a = at[p], e = at[p + 1], f = at[p + 2], m0 = 1 - 2 * (y * y + z * z), m1 = 2 * (x * y - z * w), m2 = 2 * (x * z + y * w), m4 = 2 * (x * y + z * w), m5 = 1 - 2 * (x * x + z * z), m6 = 2 * (y * z - x * w), m8 = 2 * (x * z - y * w), m9 = 2 * (y * z + x * w), m10 = 1 - 2 * (x * x + y * y); d[o++] = m0; d[o++] = m1; d[o++] = m2; d[o++] = X[p] - (m0 * a + m1 * e + m2 * f); d[o++] = m4; d[o++] = m5; d[o++] = m6; d[o++] = X[p + 1] - (m4 * a + m5 * e + m6 * f); d[o++] = m8; d[o++] = m9; d[o++] = m10; d[o++] = X[p + 2] - (m8 * a + m9 * e + m10 * f); }
  used[b.sex] |= 1 << floor(b.slot / 11); return row;
}
const used = { M: 0, F: 0 };
/** sends what was worked out to the graphics card: only the lines that somebody uses */
export function send() { for (const sex of ['M', 'F']) { const t = MOVES.live[sex].value; if (!used[sex] || !t) continue; if (t.userData.sent) for (let l = 0; l < ROOM / 11; l++) if (used[sex] >> l & 1) t.addUpdateRange(l * WIDE * 4, WIDE * 4); t.needsUpdate = true; used[sex] = 0; } }
