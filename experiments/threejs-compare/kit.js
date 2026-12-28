// The building tools of the town, in plain JavaScript: worn boxes, timbers, tubes, bricks, tiled roofs, plaster sheets. The sizes and the way of
// working follow ../city-pieces/kit/kit.py, which does the same in Python and lets Blender work out the shade. Here the browser does all of it.
// Metres; x along the wall, y inwards, z up; the outer face lies at y = 0 and looks to -y. T is where the piece that is being made stands.
let seed = 4;
export const reseed = n => { seed = n; };
export const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const U = (a = 0, b = 1) => a + (b - a) * rnd();
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// soft noise in space, about -1 to 1: a sum of waves in fixed directions
const K = [], PH = []; for (let i = 0; i < 9; i++) { K.push(unit([U(-1, 1), U(-1, 1), U(-1, 1)]).map(v => v * 0.6 * Math.pow(5 / 0.6, i / 8) * 2.2)); PH.push(U(0, 7)); }
const FALL = K.map((_, i) => 1 / Math.pow(3.2, i / 8) / 2.6);
export function wob(x, y, z, size) { let s = 0; for (let i = 0; i < 9; i++) s += Math.sin((x * K[i][0] + y * K[i][1] + z * K[i][2]) / size + PH[i]) * FALL[i]; return s; }

// turns are three columns: where x, y and z go
export const turn = (x = 0, y = 0, z = 0) => { const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z); return [[cz * cy, sz * cy, -sy], [cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx], [cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx]]; };
export const by = (R, p) => [R[0][0] * p[0] + R[1][0] * p[1] + R[2][0] * p[2], R[0][1] * p[0] + R[1][1] * p[1] + R[2][1] * p[2], R[0][2] * p[0] + R[1][2] * p[1] + R[2][2] * p[2]];
export const times = (R, Q) => Q.map(c => by(R, c));
const ONE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

let T = { at: [0, 0, 0], R: ONE, m: 1 };
export function stand(x = 0, y = 0, z = 0, quarter = 0, mirrored = false, angle = 0) { T = { at: [x, y, z], R: turn(0, 0, quarter * Math.PI / 2 + angle), m: mirrored ? -1 : 1 }; }
const place = p => add(T.at, by(T.R, [p[0] * T.m, p[1], p[2]])), aim = n => by(T.R, [n[0] * T.m, n[1], n[2]]);

// ---- how open a point lies to the sky: rays against a few plain boxes that stand for the houses. What Blender baked in minutes, roughly, in a moment
export const SOLIDS = []; const seenOpen = new Map(), RAYS = []; { const g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < 26; i++) { const z = 1 - (i + 0.5) / 26, r = Math.sqrt(1 - z), a = i * g; RAYS.push([r * Math.cos(a), r * Math.sin(a), Math.sqrt(z)]); } }
export const solid = (at, size) => { const c = place(at), s = aim(size).map(Math.abs); SOLIDS.push([c[0] - s[0] / 2, c[1] - s[1] / 2, c[2] - s[2] / 2, c[0] + s[0] / 2, c[1] + s[1] / 2, c[2] + s[2] / 2]); };
const REACH = 1.6;
export function openness(p, n) {
  const key = `${Math.round(p[0] / 0.12)},${Math.round(p[1] / 0.12)},${Math.round(p[2] / 0.12)},${Math.round(n[0] * 1.3)},${Math.round(n[1] * 1.3)},${Math.round(n[2] * 1.3)}`; let a = seenOpen.get(key); if (a !== undefined) return a;
  const x = unit(Math.abs(n[2]) < 0.9 ? [n[1], -n[0], 0] : [0, n[2], -n[1]]), y = cross(n, x), o = add(p, n, 0.03); let hit = 0;
  const near = SOLIDS.filter(b => o[0] > b[0] - REACH && o[0] < b[3] + REACH && o[1] > b[1] - REACH && o[1] < b[4] + REACH && o[2] > b[2] - REACH && o[2] < b[5] + REACH && !(o[0] > b[0] && o[0] < b[3] && o[1] > b[1] && o[1] < b[4] && o[2] > b[2] && o[2] < b[5]));
  for (const r of RAYS) {
    const d = [x[0] * r[0] + y[0] * r[1] + n[0] * r[2], x[1] * r[0] + y[1] * r[1] + n[1] * r[2], x[2] * r[0] + y[2] * r[1] + n[2] * r[2]]; let best = d[2] < 0 ? -o[2] / d[2] : REACH;
    for (const b of near) { let lo = 0, hi = best; for (let i = 0; i < 3 && lo < hi; i++) { const v = 1 / (d[i] || 1e-9), s = (b[i] - o[i]) * v, e = (b[i + 3] - o[i]) * v; lo = Math.max(lo, Math.min(s, e)); hi = Math.min(hi, Math.max(s, e)); } if (lo < hi) best = lo; }
    hit += best >= REACH ? 1 : Math.pow(Math.max(0, best / REACH), 0.7) * 0.85;
  }
  a = 0.08 + 0.92 * hit / RAYS.length; seenOpen.set(key, a); return a;
}

// ---- one growing shape for each material
class Mesh {
  constructor() { this.k = 0; this.p = new Float32Array(3 << 16); this.n = new Float32Array(3 << 16); this.t = new Float32Array(2 << 16); this.c = new Uint8Array(4 << 16); this.f = []; }
  room(n) { while ((this.k + n) * 3 > this.p.length) for (const a of 'pntc') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; } }
  point(p, n, u, v, c, open = 1) { this.room(1); const k = this.k++; p = place(p); n = aim(n); this.p.set(p, k * 3); this.n.set(n, k * 3); this.t[k * 2] = u; this.t[k * 2 + 1] = v; for (let i = 0; i < 3; i++) this.c[k * 4 + i] = clamp((c.length ? c[i] : c) * 200, 0, 255); this.c[k * 4 + 3] = clamp(openness(p, n) * open * 255, 0, 255); return k; }
  face(a, b, c) { T.m < 0 ? this.f.push(a, c, b) : this.f.push(a, b, c); }
  grid(k, a, b, flip) { for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const q = k + i * b + j; if (flip) { this.face(q, q + 1, q + b); this.face(q + 1, q + b + 1, q + b); } else { this.face(q, q + b, q + 1); this.face(q + 1, q + b, q + b + 1); } } }
}
export const M = {}; export const mesh = k => M[k] ||= new Mesh();
export const COLS = [[0, .132], [.132, .287], [.287, .422], [.422, .563], [.563, .707], [.707, .851], [.851, 1]];
const steps = (h, r, seg) => { const n = Math.max(1, Math.ceil(2 * (h - r) / seg)), o = [-h]; for (let i = 0; i <= n; i++) o.push(-h + r + 2 * (h - r) * i / n); o.push(h); return o; };

/** a box with worn edges. R: turn; r: how round the edges are; seg: how fine; grain: the axis the wood runs along; col: one board of the scan; skip: sides nobody sees, as 'x-', 'z+' */
export function block(mat, at, size, { R = ONE, r = 0.006, seg = 0.3, grain = 2, scale = 1, tint = 1, rough = 0, lump = 0.12, col = null, skip = '', even = false } = {}) {
  const h = size.map(v => v / 2); r = Math.min(r, Math.min(...h) * 0.95); const ax = h.map(v => steps(v, r, seg)), o = [U(), U()], flip = rnd() < 0.5, k = even ? 1 : U(0.88, 1.06), m = mesh(mat), c = (tint.length ? tint : [tint, tint, tint]).map(v => v * k), off = [U(-50, 50), U(-50, 50), U(-50, 50)];
  const knock = (p, n) => { const w = add(add(by(R, p), at), off), e = lump * 0.12, f = (x, y, z) => wob(x, y, z, lump) + 0.35 * wob(x, y, z, lump / 4), v = f(...w), g = [f(w[0] + e, w[1], w[2]) - v, f(w[0], w[1] + e, w[2]) - v, f(w[0], w[1], w[2] + e) - v].map(q => q / e * rough), N = by(R, n), d = dot(g, N); return [add(p, n, v * rough), unit([N[0] - g[0] + N[0] * d, N[1] - g[1] + N[1] * d, N[2] - g[2] + N[2] * d])]; };
  for (let d = 0; d < 3; d++) {
    const [a, b] = [0, 1, 2].filter(i => i !== d);
    for (const s of [-1, 1]) {
      if (skip.includes('xyz'[d] + (s < 0 ? '-' : '+'))) continue;
      const g = d !== grain ? grain : a, w = d !== grain ? (a === grain ? b : a) : b, first = m.k;
      for (const i of ax[a]) for (const j of ax[b]) {
        const q = [0, 0, 0]; q[a] = i; q[b] = j; q[d] = s * h[d]; const core = q.map((v, e) => clamp(v, -(h[e] - r), h[e] - r)), n = unit([q[0] - core[0], q[1] - core[1], q[2] - core[2]]), p = add(core, n, r); let u = q[w] / scale + o[0] + d * 0.37; const v = q[g] / scale + o[1];
        if (col) u = col[0] + 0.012 + (col[1] - col[0] - 0.024) * clamp((q[w] * (flip ? -1 : 1) + h[w]) / (2 * h[w]), 0, 1);
        if (rough) { const [P, N] = knock(p, n); m.point(add(by(R, P), at), N, u, v, c); } else m.point(add(by(R, p), at), by(R, n), u, v, c);
      }
      m.grid(first, ax[a].length, ax[b].length, (s > 0) === (d === 1));
    }
  }
}
export function beam(a, b, w, h, { up = [0, 0, 1], ...more } = {}) { const z = unit(add(b, a, -1)); if (Math.abs(dot(z, up)) > 0.95) up = [0, 1, 0]; const x = unit(cross(up, z)), y = cross(z, x); block('timber', [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [w, h, Math.hypot(...add(b, a, -1))], { R: [x, y, z], r: 0.012, seg: 0.25, rough: 0.004, lump: 0.35, ...more }); }
/** a round bar, or with `bulge` anything turned on a lathe */
export function tube(mat, a, b, r0, { r1 = r0, sides = 12, seg = 0.2, tint = 1, scale = 1, cap = true, bulge = null, open = 1 } = {}) {
  const L = Math.hypot(...add(b, a, -1)), z = unit(add(b, a, -1)), x = unit(cross(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = cross(z, x), n = Math.max(2, Math.floor(L / seg) + 1), m = mesh(mat), o = [U(), U()], first = m.k, k = U(0.9, 1.05), c = (tint.length ? tint : [tint, tint, tint]).map(v => v * k), at = t => bulge ? bulge(t) : r0 + (r1 - r0) * t;
  for (let i = 0; i < n; i++) { const t = i / (n - 1), r = at(t), dr = (at(Math.min(1, t + 0.01)) - at(Math.max(0, t - 0.01))) / (0.02 * L); for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI, d = add(add([0, 0, 0], x, Math.cos(g)), y, Math.sin(g)); m.point(add(add(a, z, t * L), d, r), unit(add(d, z, -dr)), g * Math.max(r0, r1) / scale + o[0], t * L / scale + o[1], c, open); } }
  m.grid(first, n, sides + 1, true);
  if (cap) for (const [e, s] of [[0, -1], [n - 1, 1]]) { const N = z.map(v => v * s), r = at(e ? 1 : 0), q = add(a, z, e ? L : 0), mid = m.point(q, N, o[0], o[1], c.map(v => v * 0.75), open), ring = []; for (let j = 0; j <= sides; j++) { const g = j / sides * 2 * Math.PI; ring.push(m.point(add(add(q, x, r * Math.cos(g)), y, r * Math.sin(g)), N, o[0] + r * Math.cos(g) / scale, o[1] + r * Math.sin(g) / scale, c.map(v => v * 0.75), open)); } for (let j = 0; j < sides; j++) s > 0 ? m.face(mid, ring[j], ring[j + 1]) : m.face(mid, ring[j + 1], ring[j]); }
}
/** a plaster wall: place(u, v, h) says where a point lies; the material draws what has broken away. u and v go on as the picture's metres */
export function sheet(mat, W, H, at, normal, { keep = () => true, cell = 0.16, shift = [0, 0], tint = 1 } = {}) {
  const m = mesh(mat), a = Math.ceil(H / cell) + 1, b = Math.ceil(W / cell) + 1, first = m.k, P = []; const c = [tint, tint, tint];
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const u = j / (b - 1) * W, v = i / (a - 1) * H, e = smooth(0, 0.07, Math.min(u, W - u)), p = at(u, v, 0.014 + 0.007 * wob(u + shift[0], v, 0, 1.2) * e); P.push(p); m.point(p, normal, u + shift[0], v + shift[1], c); }
  const n = cross(add(P[b], P[0], -1), add(P[1], P[0], -1)), flip = dot(n, normal) < 0;
  for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const q = i * b + j, mid = [0, 1, 2].map(e => (P[q][e] + P[q + 1][e] + P[q + b][e] + P[q + b + 1][e]) / 4); if (!keep(mid)) continue; const k = first + q; if (flip) { m.face(k, k + 1, k + b); m.face(k + 1, k + b + 1, k + b); } else { m.face(k, k + b, k + 1); m.face(k + 1, k + b, k + b + 1); } }
}
/** carving: high(x, z) says how far a point stands out */
export function relief(mat, x0, x1, z0, z1, y, high, cell = 0.008, tint = 1) {
  const a = Math.ceil((z1 - z0) / cell) + 1, b = Math.ceil((x1 - x0) / cell) + 1, m = mesh(mat), first = m.k, H = []; let top = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const h = high(x0 + (x1 - x0) * j / (b - 1), z0 + (z1 - z0) * i / (a - 1)); H.push(h); top = Math.max(top, h); }
  const g = (i, j) => H[clamp(i, 0, a - 1) * b + clamp(j, 0, b - 1)]; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const x = x0 + (x1 - x0) * j / (b - 1), z = z0 + (z1 - z0) * i / (a - 1), t = tint * (0.55 + 0.45 * g(i, j) / top); m.point([x, y - g(i, j), z], unit([-(g(i, j + 1) - g(i, j - 1)) / (2 * cell), -1, -(g(i + 1, j) - g(i - 1, j)) / (2 * cell)]), x / 1.1, z / 1.1, [t, t, t]); } m.grid(first, a, b, true);
}

// ---- bricks and stone
export function bond(x0, x1, z0, z1, holes = [], long = 0.25, high = 0.2 / 3, gap = 0.004) {
  const out = []; for (let r = 0; r < Math.round((z1 - z0) / high); r++) { const a = z0 + r * high; for (let x = x0 - (r % 2 ? long / 2 : 0); x < x1 - 1e-6; x += long) { let at = [[x + gap, x + long - gap]]; for (const h of holes) if (a + high > h[2] + 0.01 && a < h[3] - 0.01) at = at.flatMap(([u, v]) => [[u, Math.min(v, h[0])], [Math.max(u, h[1]), v]].filter(p => p[1] - p[0] > 0.015)); for (const [u, v] of at) if (v > x0 && u < x1) out.push([Math.max(u, x0), Math.min(v, x1), a + gap, a + high - gap]); } } return out;
}
export function bricks(list, y, { tone = [0.66, 0.95], warm = 0.06, jit = 0.003, r = 0.006, rough = 0.0015 } = {}) {
  for (const [a, b, c, d] of list) { const g = U(...tone) * (rnd() < 0.06 ? 0.7 : 1), w = U(0, warm); block('brick', [(a + b) / 2, y + 0.05 + U(-jit, jit), (c + d) / 2], [b - a, 0.1, d - c], { r, seg: 0.12, grain: 0, scale: 0.9, tint: [g * (1 + w), g, g * (1 - w * 0.8)], rough, lump: 0.08, skip: 'y+' }); }
}
export function course(x0, x1, y, z0, z1, deep, tint = 0.9) { const n = Math.max(1, Math.floor((x1 - x0) / 0.55)), e = [0]; for (let i = 0; i < n; i++) e.push(e[i] + U(0.6, 1.5)); for (let i = 0; i < n; i++) { const p = x0 + e[i] / e[n] * (x1 - x0), q = x0 + e[i + 1] / e[n] * (x1 - x0), k = U(0.72, 1.02) * tint; block('stone', [(p + q) / 2, y + deep / 2 + U(-0.012, 0.012), (z0 + z1) / 2], [q - p - U(0.004, 0.012), deep, z1 - z0 - 0.004], { R: turn(U(-0.01, 0.01), U(-0.004, 0.004), U(-0.008, 0.008)), r: 0.018, seg: 0.06, grain: 0, scale: 1.1, tint: [k, k * 0.985, k * 0.95], rough: 0.009, lump: 0.13, skip: 'y+' }); } }

// ---- roofs: every tile is a copy of one of a few shapes
export const TILES = { pan: [], cover: [], disc: [], drip: [], far: [] }; const PITCH = 0.2, SHOW = 0.1, THICK = 0.012;
export function put(kind, at, X, S, N, tilt = 0, tint = 1, jit = 1, long = 1) {
  let R = times([X, S, N], turn(tilt + U(-0.02, 0.02) * jit, U(-0.03, 0.03) * jit, U(-0.035, 0.035) * jit)).map(aim); const p = place(at), g = clamp(0.74 + 0.17 * (rnd() + rnd() + rnd() - 1.5) * 2, 0.36, 1.2) * tint, warm = U(-0.05, 0.07); if (T.m < 0) R[0] = R[0].map(v => -v);
  TILES[kind].push({ m: [...R[0], ...R[1].map(v => v * long), ...R[2], ...p], c: [g * (1 + warm), g, g * (1 - warm)], n: aim(N) });
}
export function roof(x0, x1, eave, ridge, { sag = 0.03, tint = 1, slip = 0.012, gone = null, show = SHOW } = {}) {
  const e = [0, ...eave], r = [0, ...ridge], L = Math.hypot(...add(r, e, -1)), S = unit(add(r, e, -1)); let X = [1, 0, 0]; if (cross(X, S)[2] < 0) X = [-1, 0, 0]; const N = cross(X, S), cols = Math.max(1, Math.round((x1 - x0) / PITCH)), pitch = (x1 - x0) / cols, rows = Math.floor(L / show), tilt = Math.atan(THICK * 1.6 / show);
  const on = (x, s, up) => add(add(add(e, [x, 0, 0]), S, s), N, 0.045 + wob(x + T.at[0], s, eave[0], 1.7) * 0.016 - sag * Math.sin(Math.PI * s / L) + up + THICK * 1.6);
  for (let c = 0; c < cols; c++) for (const [kind, x, up] of [['pan', x0 + (c + 0.25) * pitch, 0], ['cover', x0 + (c + 0.75) * pitch, 0.036]]) {
    const lane = U(0.93, 1.05); for (let k = 0; k < rows; k++) { if (gone && gone(x, k * show)) continue; put(kind, on(x + U(-0.004, 0.004), k * show + (rnd() < slip ? -U(0.01, 0.045) : 0) + U(-0.004, 0.004), up), X, S, N, -tilt, lane * tint); }
    put(kind === 'cover' ? 'disc' : 'drip', on(x, -0.006, up), X, S, N, 0, 0.9 * tint, 0.5);
  }
}
export function rafters(x0, x1, eave, ridge, out) {
  const e = [0, ...eave], S = unit(add([0, ...ridge], e, -1)); let N = cross([1, 0, 0], S); if (N[2] < 0) N = N.map(v => -v); const n = Math.round((x1 - x0) / 0.21), a = add(e, N, -0.091);
  for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n + U(-0.012, 0.012); tube('timber', add(add(a, [x, 0, 0]), S, U(0.02, 0.05)), add(add(a, [x, 0, 0]), S, out), 0.036 * U(0.9, 1.08), { sides: 8, seg: 1, tint: 0.8 }); }
  const s = S[1] > 0 ? 1 : -1; block('timber', add(add(add(e, N, -0.03), S, out / 2 + 0.01), [(x0 + x1) / 2, 0, 0]), [x1 - x0 + 0.012, out, 0.016], { R: [[s, 0, 0], S, N], grain: 0, tint: 0.62, seg: 0.4 });
  const c = add(add(e, N, -0.02), S, 0.02); beam(add(c, [x0, 0, 0]), add(c, [x1, 0, 0]), 0.05, 0.035, { tint: 0.7 });
}
/** a few blades of grass */
export function tuft(x, y, z, size, n, lean = 0) {
  const m = mesh('grass'); for (let i = 0; i < n; i++) { const a = U(0, 6.283), l = size * U(0.45, 1.15), w = U(0.0016, 0.0032) * (1 + size * 4), d = [Math.cos(a), Math.sin(a) - lean, 0], side = [-d[1], d[0], 0], b = add(add([x, y, z], d, U(0, 0.018)), side, U(-0.02, 0.02)), out = l * U(0.15, 0.75), dry = rnd() ** 2, k = U(0.7, 1.25), c = [mix(0.105, 0.33, dry) * k, mix(0.155, 0.27, dry) * k, mix(0.045, 0.12, dry) * k], N = unit(add([0, 0, 1], d, 0.35)), first = m.k;
    for (let j = 0; j < 5; j++) { const s = j / 4, p = add(add(b, d, s * s * out), [0, 0, 1], (s - 0.35 * s ** 3 * (out / l) * 1.6) * l), q = w * (1 - s) ** 0.6, t = c.map(v => v * (0.45 + 0.55 * s)); m.point(add(p, side, -q), N, 0, 0, t); m.point(add(p, side, q), N, 0, 0, t); } m.grid(first, 5, 2, false); }
}
// the shapes that the tiles are copies of: a bent plate with thickness, a round end, a leaf-shaped lip
export function shapes() {
  const make = f => { const keep = { ...M }; for (const k in M) delete M[k]; const was = T; T = { at: [0, 0, 5000], R: ONE, m: 1 }; f(); T = was; const m = M.s; for (let i = 0; i < m.k; i++) m.p[i * 3 + 2] -= 5000; for (const k in M) delete M[k]; Object.assign(M, keep); return m; };
  const shell = (w, rise, long, up) => make(() => {
    const m = mesh('s'), r = (w * w / 4 + rise * rise) / (2 * rise), top = Math.asin(w / 2 / r), n = 7, at = (j, v, d) => { const th = top * (j / (n - 1) * 2 - 1), k = 1 - 0.06 * v / long; return [[(r * up > 0 ? (r - d) : (r + d)) * Math.sin(th) * k, v, up * ((up > 0 ? r - d : r + d) * Math.cos(th) - (r - rise))], [Math.sin(th) * up, 0, Math.cos(th)]]; };
    for (const [d, s] of [[0, 1], [THICK, -1]]) { const first = m.k; for (const v of [-0.004, long]) for (let j = 0; j < n; j++) { const [p, q] = at(j, v, d); m.point(p, q.map(e => e * s), p[0] * 1.6, v * 1.6, 1); } m.grid(first, 2, n, s > 0); }
    const first = m.k; for (const d of [0, THICK]) for (let j = 0; j < n; j++) { const [p] = at(j, -0.004, d); m.point(p, [0, -1, 0], p[0] * 1.6, p[2] * 1.6, 0.95); } m.grid(first, 2, n, false);
  });
  const end = down => make(() => { const m = mesh('s'), n = 16, mid = m.point([0, -0.012, down ? -0.045 : 0.004], [0, -1, 0], 0.5, 0.5, 0.8), ring = []; for (let j = 0; j <= n; j++) { const a = j / n * 2 * Math.PI, x = Math.cos(a), z = Math.sin(a), p = down ? [x * 0.082, -0.01, z > 0 ? -0.03 + 0.0 * z : -0.03 + z * 0.045 * (1 - Math.abs(x) * 0.6)] : [x * 0.068, -0.01, 0.0 + z * 0.052]; ring.push(m.point(p, unit([x * 0.5, -1, z * 0.5]), p[0] * 1.6, p[2] * 1.6, 1)); } for (let j = 0; j < n; j++) m.face(mid, ring[j], ring[j + 1]); });
  const rod = make(() => { const m = mesh('s'), first = m.k; for (const v of [0, 1]) for (let j = 0; j < 7; j++) { const a = Math.PI * (1 - j / 6); m.point([Math.cos(a) * 0.075, v, Math.sin(a) * 0.075 - 0.02], [Math.cos(a), 0, Math.sin(a)], j * 0.05, v * 5, 1); } m.grid(first, 2, 7, true); });
  return { pan: shell(0.178, 0.04, 0.2, -1), cover: shell(0.142, 0.046, 0.2, 1), disc: end(false), drip: end(true), far: rod };
}
