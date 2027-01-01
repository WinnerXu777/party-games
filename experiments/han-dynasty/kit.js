// The smallest tools of the Han city: every shape in it is made with these few functions, and with nothing from another dynasty.
// Metres; x to the east, y to the north, z up. A piece is made with its front at the south (it looks to -y), then put in its place with at().
import { PAINT } from './paint.js';

// ---- chance: the same numbers on every machine
let seed = 1;
export const reseed = n => { seed = n | 0 || 1; };
export const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const U = (a, b) => a + (b - a) * rnd(), pick = list => list[Math.floor(rnd() * list.length)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;

// ---- small mathematics
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(a[0], a[1], a[2]), unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// ---- colours. A tint is the true colour of a thing, as #rrggbb; kept as the root of its light, so that dark ones stay fine
const known = new Map();
export function ink(c, k = 1) { let v = Array.isArray(c) ? c : known.get(c); if (!v) { const n = parseInt(c.slice(1), 16); v = [n >> 16, n >> 8 & 255, n & 255].map(s => { s /= 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); known.set(c, v); } return [v[0] * k, v[1] * k, v[2] * k]; }

// ---- what things are made of: picture (a layer of the big sheet), metres it covers, roughness, metal, depth of its grain, colour when none is given
export const LAYERS = ['earth', 'plaster', 'timber', 'smooth', 'boards', 'slab', 'ashlar', 'brick', 'tile', 'thatch', 'bark', 'mat', 'linen', 'grass', 'dirt', 'gravel', 'clay'];
export const KINDS = {
  earth:   ['earth', 4, 1, 0, .65, '#b2936a'],     plaster: ['plaster', 2.6, 1, 0, .6, '#d9cfba'],  timber:  ['timber', 1.3, .95, 0, .8, '#5b4230'],
  lacquer: ['smooth', 1.6, .52, 0, .35, '#7d2219'], boards: ['boards', 2, .9, 0, .9, '#5e4632'],   slab:    ['slab', 3.2, .95, 0, .9, '#8b877c'],
  ashlar:  ['ashlar', 3, 1, 0, 1, '#8f8a7c'],    brick:   ['brick', 2, .95, 0, 1, '#6d6e6b'],     tile:    ['tile', 2.4, 1, 0, 1, '#5d6264'],
  thatch:  ['thatch', 1.6, 1, 0, 1.2, '#9a8152'], bark:   ['bark', 1.2, 1, 0, 1.3, '#66574a'],    mat:     ['mat', .55, 1, 0, .9, '#b79b62'],
  linen:   ['linen', .7, 1, 0, .7, '#cfc3a6'],   silk:    ['linen', .5, .42, 0, .3, '#8e2b22'],    grass:   ['grass', 5, 1, 0, 1, '#6c7040'],
  dirt:    ['dirt', 3, 1, 0, .9, '#a88c68'],     gravel:  ['gravel', 2.4, 1, 0, 1, '#8d7a60'],    clay:    ['clay', 1.2, .8, 0, .5, '#7f5b3e'],
  glaze:   ['clay', 1.2, .22, 0, .3, '#4c5a2e'], bronze:  ['clay', .8, .42, .85, .35, '#8a6a38'], old:     ['clay', .5, .62, .55, .8, '#4f6a58'],
  skin:    ['clay', 2.2, .78, 0, .10, '#c08d66'], hair: ['clay', .6, .82, 0, .25, '#1a1512'],
  iron:    ['clay', .6, .55, .7, .7, '#3a3835'], stone:   ['clay', 1.5, .95, 0, 1.4, '#8d8a80'],  field:   ['gravel', 9, 1, 0, .5, '#7f7a4c']
};
export const KIND = Object.fromEntries(Object.keys(KINDS).map((k, i) => [k, i]));

// ---- where the piece that is being made stands
const ONE = { p: [0, 0, 0], c: 1, s: 0, m: 1 };
let T = ONE;
export const place = p => { const x = p[0] * T.m; return [T.p[0] + T.c * x - T.s * p[1], T.p[1] + T.s * x + T.c * p[1], T.p[2] + p[2]]; };
const aim = n => { const x = n[0] * T.m; return [T.c * x - T.s * n[1], T.s * x + T.c * n[1], n[2]]; };
/** makes something at a place; turn: quarter turns to the left, angle: any angle on top, mirror: left and right changed */
export function at(x, y, z, make, { turn = 0, angle = 0, mirror = false } = {}) {
  const was = T, a = turn * Math.PI / 2 + angle, c = angle ? Math.cos(a) : [1, 0, -1, 0][turn & 3], s = angle ? Math.sin(a) : [0, 1, 0, -1][turn & 3], m = T.m;
  T = { p: place([x, y, z]), c: T.c * c - T.s * s * m, s: T.s * c + T.c * s * m, m: m * (mirror ? -1 : 1) };
  try { return make(); } finally { T = was; }
}

// ---- the growing shapes. Sheets: 'all' (one picture for each kind), 'paint' (the painted sheet), 'leaf', 'glow'
const longer = a => { const b = new Uint32Array(a.length * 2); b.set(a); return b; }, SMALL = .14;   // what is smaller than SMALL is not seen from far off
// f: all triangles. g: the few that are enough from some way off and for the shadows, on the same points
class Shape {
  constructor() { this.k = 0; this.n = 0; this.m = 0; this.g = new Uint32Array(1024); this.p = new Float32Array(3072); this.q = new Int8Array(4096); this.t = new Float32Array(2048); this.c = new Uint8Array(4096); this.f = new Uint32Array(4096); }
  point(p, n, u, v, c, w) {
    if (this.k * 3 + 3 > this.p.length) for (const a of this.b ? 'pqtcb' : 'pqtc') { const b = new this[a].constructor(this[a].length * 2); b.set(this[a]); this[a] = b; }
    const k = this.k++; p = place(p); n = aim(n); this.p[k * 3] = p[0]; this.p[k * 3 + 1] = p[1]; this.p[k * 3 + 2] = p[2];
    for (let i = 0; i < 3; i++) { this.q[k * 4 + i] = Math.round(clamp(n[i], -1, 1) * 127); this.c[k * 4 + i] = Math.round(Math.sqrt(clamp(c[i])) * 255); } this.c[k * 4 + 3] = w; this.t[k * 2] = u; this.t[k * 2 + 1] = v; if (this.b) { const [a, b, f] = joint(p); this.b[k * 4] = a; this.b[k * 4 + 1] = b; this.b[k * 4 + 2] = Math.round(f * 65535); } return k;
  }
  /** a triangle whose front is the side that its three normals look to. way: 1 for near by, 2 for far off, 3 for both */
  tri(a, b, c, way = 3) {
    const P = this.p, Q = this.q, A = a * 3, B = b * 3, C = c * 3, ux = P[B] - P[A], uy = P[B + 1] - P[A + 1], uz = P[B + 2] - P[A + 2], vx = P[C] - P[A], vy = P[C + 1] - P[A + 1], vz = P[C + 2] - P[A + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    if (x * x + y * y + z * z < 1e-14) return;
    const d = x * (Q[a * 4] + Q[b * 4] + Q[c * 4]) + y * (Q[a * 4 + 1] + Q[b * 4 + 1] + Q[c * 4 + 1]) + z * (Q[a * 4 + 2] + Q[b * 4 + 2] + Q[c * 4 + 2]), q = d < 0 ? c : b, r = d < 0 ? b : c;
    if (way & 1) { const n = this.n; if (n + 3 > this.f.length) this.f = longer(this.f); this.f[n] = a; this.f[n + 1] = q; this.f[n + 2] = r; this.n += 3; }
    if (way & 2) { const n = this.m; if (n + 3 > this.g.length) this.g = longer(this.g); this.g[n] = a; this.g[n + 1] = q; this.g[n + 2] = r; this.m += 3; }
  }
  quad(a, b, c, d, way) { this.tri(a, b, c, way); this.tri(a, c, d, way); }
}
let made = null, tier = 'big';
// people have joints: while a body is made, all goes to the sheet 'folk', and each point knows which two bones it hangs on
export const BONES = 13;
let body = null, hang = 0;
function joint(p) { const o = body.id * BONES; if (typeof hang === 'number') return [o + hang, o + hang, 0]; const t = body.T, x = p[0] - t.p[0], y = p[1] - t.p[1], v = hang([(t.c * x + t.s * y) * t.m, t.c * y - t.s * x, p[2] - t.p[2]]); return [o + v[0], o + v[1], clamp(v[2])]; }
/** makes a body here; rec: how it moves (see act.js) */
export function jointed(rec, make) { const was = [body, hang]; body = { ...rec, id: made.folk.length, T }; hang = 0; made.folk.push(body); try { return make(); } finally { [body, hang] = was; } }
/** what is made hangs on one bone, or on two: on(p) gives [bone, bone, how much of the second] */
export function hangs(b, make) { const was = hang; hang = b; try { return make(); } finally { hang = was; } }
const shape = s => { if (body && s === 'all') { const S = made.shapes[tier + ' folk'] ||= new Shape(); S.b ||= new Uint16Array(4096); return S; } return made.shapes[tier + ' ' + s] ||= new Shape(); };
/** what stands where and who does what there, for the living town (experiments/daily-life): a bed, a table, a loom, a stove, somebody at work */
export const NOTE = { list: [], only: false };
export function note(kind, more = {}, p = [0, 0, 0]) { const d = aim([0, -1, 0]); NOTE.list.push({ kind, p: place(p), a: Math.atan2(d[0], -d[1]), ...more }); }
/** somebody works here: does nothing but write it down. a: where he looks, 0: south */
export const worker = (x, y, z, a, act, who = {}) => at(x, y, z, () => note('who', { who: { act, ...who } }), { angle: a });
/** runs make, and leaves nothing of it behind */
export function unseen(make) { const was = new Map(Object.entries(made.shapes).map(([k, s]) => [k, [s.n, s.k, s.m]])), f = made.folk.length, out = make(); for (const [k, s] of Object.entries(made.shapes)) was.has(k) ? [s.n, s.k, s.m] = was.get(k) : delete made.shapes[k]; made.folk.length = f; return out; }
/** runs make and gives back what it made */
export function collect(make, s = 1) { const was = [made, tier, T]; made = { shapes: {}, lamps: [], floors: [], blocks: [], rooms: [], smokes: [], flags: [], folk: [] }; tier = 'big'; T = ONE; reseed(s); try { make(); return made; } finally { [made, tier, T] = was; } }
const on = t => make => { const was = tier; if (tier !== 'tiny') tier = t; try { return make(); } finally { tier = was; } };
/** trim: rafters, window bars and the like, not drawn from very far. tiny: what stands in the rooms, only drawn from near */
export const trim = on('trim'), tiny = on('tiny');

// ---- how one can walk
/** a floor from x0, y0 to x1, y1 at height z; with z2 it climbs along y ('y') or x ('x') */
export function floor(x0, y0, x1, y1, z, z2 = z, along = 'y') {
  const a = place([x0, y0, z]), b = place([x1, y1, z2]), turned = Math.abs(T.s) > 0.7, axis = turned ? (along === 'y' ? 'x' : 'y') : along, i = axis === 'x' ? 0 : 1, up = a[i] <= b[i];
  made.floors.push({ x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]), z0: up ? a[2] : b[2], z1: up ? b[2] : a[2], axis });
}
/** something one cannot walk through */
export function solid(x0, y0, x1, y1, z0 = 0, z1 = 2) { const a = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => place([x, y, z0])); made.blocks.push({ x0: Math.min(...a.map(p => p[0])), y0: Math.min(...a.map(p => p[1])), x1: Math.max(...a.map(p => p[0])), y1: Math.max(...a.map(p => p[1])), z0: a[0][2], z1: a[0][2] + z1 - z0 }); }
/** the inside of a building: its name shows when one goes in, and the eye gets used to the dark */
export function room(name, note, x0, y0, x1, y1, z0, z1) { const a = place([x0, y0, z0]), b = place([x1, y1, z1]); made.rooms.push({ name, note, x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]), z0: a[2], z1: b[2] }); }
/** a flame that gives light; power 1 is one good oil lamp. day: how much of it burns by day */
export function flame(x, y, z, power = 1, { size = 0.05, day = 1 } = {}) {
  const p = place([x, y, z]), id = made.lamps.length; made.lamps.push({ p, power, day }); const g = shape('glow'), k = 128;
  for (const a of [0, 1.05, 2.1]) { const c = Math.cos(a) * size, s = Math.sin(a) * size, n = [0, -1, 0], q = [[-c, -s, -0.3 * size, 0, 0], [c, s, -0.3 * size, 1, 0], [c, s, 3.6 * size, 1, 1], [-c, -s, 3.6 * size, 0, 1]].map(v => g.point([x + v[0], y + v[1], z + v[2]], n, v[3], v[4], [day, id * 0.37 % 1, 0], k)); g.quad(...q); }
}
export const smoke = (x, y, z, k = 1) => made.smokes.push([...place([x, y, z]), k]);

// ---- shapes
const kindOf = m => { const k = KINDS[m]; if (!k) throw Error('no such stuff: ' + m); return [k, KIND[m]]; };
const paintUV = name => { const r = PAINT[name]; if (!r) throw Error('no such picture: ' + name); return r; };
/** a box with soft edges. grain: the axis along which wood or cloth runs (0, 1, 2); seg: big sides are cut so fine; skip: sides that nobody sees, like 'z- x+' */
export function box(m, x0, y0, z0, x1, y1, z1, { tint, k = 1, r = 0.008, grain = null, seg = 1.1, skip = '', uv = null, R = null, o = null } = {}) {
  const [K, id] = kindOf(m), S = shape('all'), c = ink(tint || K[5], k * U(0.93, 1.05)), mid = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h = [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2]; r = Math.min(r, Math.min(...h) * 0.45);
  if (grain === null) grain = h[2] >= h[0] && h[2] >= h[1] ? 2 : h[0] >= h[1] ? 0 : 1; const off = uv || [rnd(), rnd()];
  const cut = h.map(v => { const n = Math.max(1, Math.ceil(2 * v / seg)), a = []; for (let i = 0; i <= n; i++) a.push(-(v - r) + 2 * (v - r) * i / n); return a; }), first = {}, far = 2 * Math.hypot(...h) < SMALL ? 1 : 3, thin = [...h].sort((a, b) => a - b)[1] < .15;
  const put = R ? q => add(add(add(o || mid, R[0], q[0]), R[1], q[1]), R[2], q[2]) : q => add(mid, q), look = R ? n => [0, 1, 2].map(i => R[0][i] * n[0] + R[1][i] * n[1] + R[2][i] * n[2]) : n => n;
  for (let d = 0; d < 3; d++) { const a = (d + 1) % 3, b = (d + 2) % 3; for (const s of [-1, 1]) {
    const key = 'xyz'[d] + (s < 0 ? '-' : '+'); if (skip.includes(key)) continue; first[key] = S.k; const n = [0, 0, 0]; n[d] = s; const N = look(n), g = d === grain ? b : grain, w = 3 - d - g;
    for (const i of cut[a]) for (const j of cut[b]) { const q = [0, 0, 0]; q[d] = s * h[d]; q[a] = i; q[b] = j; const P = put(q), W = R ? add(q, h) : P; S.point(P, N, W[w] / K[1] + off[0], W[g] / K[1] + off[1], c, id); }
    const A = cut[a].length, B = cut[b].length; for (let i = 0; i < A - 1; i++) for (let j = 0; j < B - 1; j++) { const v = first[key] + i * B + j; S.quad(v, v + 1, v + B + 1, v + B, thin ? 1 : far); } if (thin && far > 1) { const v = first[key]; S.quad(v, v + B - 1, v + A * B - 1, v + A * B - B, 2); }
  } }
  const vid = (d, s, q) => { const f = first['xyz'[d] + (s < 0 ? '-' : '+')]; if (f === undefined) return -1; const a = (d + 1) % 3, b = (d + 2) % 3; return f + q[a] * cut[b].length + q[b]; };
  for (let e = 0; e < 3; e++) { const a = (e + 1) % 3, b = (e + 2) % 3; for (const s of [-1, 1]) for (const t of [-1, 1]) for (let i = 0; i < cut[e].length - 1; i++) {
    const q = [0, 0, 0]; q[a] = s < 0 ? 0 : cut[a].length - 1; q[b] = t < 0 ? 0 : cut[b].length - 1; q[e] = i; const v = vid(a, s, q), w = vid(b, t, q); if (v < 0 || w < 0) continue; q[e] = i + 1; S.quad(v, vid(a, s, q), vid(b, t, q), w, 1);
  } }
  for (const s of [0, 1]) for (const t of [0, 1]) for (const u of [0, 1]) { const q = [s, t, u].map((v, i) => v * (cut[i].length - 1)), v = [s, t, u].map((w, i) => vid(i, w * 2 - 1, q)); if (Math.min(...v) >= 0) S.tri(...v, 1); }
}
/** a squared timber from a to b, w wide and h high */
export function beam(m, a, b, w, h, more = {}) { const z = unit(sub(b, a)); let up = Math.abs(z[2]) > 0.95 ? [0, 1, 0] : [0, 0, 1]; const x = unit(cross(up, z)); up = cross(z, x); const l = len(sub(b, a)) / 2; box(m, -w / 2, -h / 2, -l, w / 2, h / 2, l, { grain: 2, ...more, R: [x, up, z], o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2] }); }
/** a round bar from a to b; prof: radii along it as [t, r] pairs */
export function rod(m, a, b, r0, { r1 = r0, prof = null, sides = 10, tint, k = 1, cap = true, twist = 0, flat = false } = {}) {
  const [K, id] = kindOf(m), S = shape('all'), c = ink(tint || K[5], k * U(0.93, 1.05)), D = sub(b, a), L = len(D), z = unit(D), x = unit(cross(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = cross(z, x), P = prof || [[0, r0], [1, r1]], big = Math.max(...P.map(p => p[1])), first = S.k, o = rnd(), per = Math.max(1, Math.round(big * 6.283 / K[1] * 4) / 4), seg = flat ? 2 : 1;
  P.forEach(([t, r], i) => { const p = P[Math.max(0, i - 1)], q = P[Math.min(P.length - 1, i + 1)], dz = (q[0] - p[0]) * L, dr = q[1] - p[1], l = Math.hypot(dz, dr) || 1;
    for (let j = 0; j <= sides * seg - (seg - 1); j++) { const e = flat ? Math.floor((j + 1) / 2) : j, f = flat ? Math.floor(j / 2) + 0.5 : j, g = e / sides * 6.28318 + twist, G = f / sides * 6.28318 + twist, d = add([x[0] * Math.cos(g), x[1] * Math.cos(g), x[2] * Math.cos(g)], y, Math.sin(g)), n = add([x[0] * Math.cos(G), x[1] * Math.cos(G), x[2] * Math.cos(G)], y, Math.sin(G)); S.point(add(add(a, z, t * L), d, r), unit(add([n[0] * dz / l, n[1] * dz / l, n[2] * dz / l], z, -dr / l)), e / sides * per + o, t * L / K[1] + o, c, id); } });
  const w = flat ? sides * 2 : sides + 1; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < w - 1; j += seg) { const v = first + i * w + j; S.quad(v, v + 1, v + w + 1, v + w, flat ? 3 : 1); }
  const few = Math.hypot(L, 2 * big) < SMALL, hop = flat || few ? 0 : Math.ceil(sides / (big < .05 ? 4 : 6)), rows = P.map((_, i) => i).filter(i => P.length < 5 || i % 2 === 0 || i === P.length - 1); if (hop) for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < sides; j += hop) { const u = first + rows[i] * w, v = first + rows[i + 1] * w, e = Math.min(sides, j + hop); S.quad(u + j, u + e, v + e, v + j, 2); }
  if (cap) for (const [t, r, s] of [[P[0][0], P[0][1], -1], [P[P.length - 1][0], P[P.length - 1][1], 1]]) { if (r < 0.004) continue; const N = [z[0] * s, z[1] * s, z[2] * s], q = add(a, z, t * L), e = S.k; for (let j = 0; j < sides; j++) { const g = j / sides * 6.28318 + twist; S.point(add(add(q, x, r * Math.cos(g)), y, r * Math.sin(g)), N, o + r * Math.cos(g) / K[1], o + r * Math.sin(g) / K[1], c, id); } for (let j = 1; j < sides - 1; j++) S.tri(e, e + j, e + j + 1, flat ? 3 : 1); if (hop && r > .05) for (let j = hop; j < sides - 1; j += hop) S.tri(e, e + j, e + Math.min(sides - 1, j + hop), 2); }
}
/** something turned on a wheel, standing at x, y, z: prof is a list of [radius, height] */
export function pot(m, x, y, z, prof, { sides = 14, tint, k = 1, s = 1 } = {}) { const H = prof[prof.length - 1][1]; let low = Math.min(...prof.map(p => p[1])), l = H - low; if (l < 1e-6) l = 1e-6; rod(m, [x, y, z + low * s], [x, y, z + H * s], 0.1, { prof: prof.map(([r, h]) => [(h - low) / l, r * s]), sides, tint, k, cap: true }); }
/** any surface P(a, b), a and b from 0 to 1. both: seen from both sides */
export function sheet(m, P, na, nb, { tint, k = 1, uv = null, both = false, flip = false, normal = null } = {}) {
  const [K, id] = kindOf(m), S = shape('all'), c = typeof tint === 'function' ? tint : ink(tint || K[5], k); surface(S, P, na, nb, uv ? (a, b, p) => { const t = uv(a, b, p); return [t[0] / K[1], t[1] / K[1]]; } : (a, b, p) => [(p[0] + p[1]) / K[1], p[2] / K[1]], c, id, both, flip, normal);
}
/** a free net: points, triangles, one stuff; normals [x, y, z] for each point */
export function net(m, pts, nor, tri, { tint, k = 1, tints = null } = {}) { const [K, id] = kindOf(m), S = shape('all'), c = ink(tint || K[5], k), f = S.k; pts.forEach((p, i) => S.point(p, nor[i], p[0] / K[1], p[1] / K[1], tints ? tints[i] : c, id)); for (let i = 0; i < tri.length; i += 3) S.tri(f + tri[i], f + tri[i + 1], f + tri[i + 2]); }
function surface(S, P, na, nb, uv, c, id, both, flip, normal) {
  for (const side of both ? [1, -1] : [1]) { const first = S.k, sg = side * (flip ? -1 : 1);
    for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) { const a = i / na, b = j / nb, e = 1e-3, p = P(a, b), n = normal ? normal(a, b) : unit(cross(sub(P(a, Math.min(1, b + e)), P(a, Math.max(0, b - e))), sub(P(Math.min(1, a + e), b), P(Math.max(0, a - e), b)))), t = uv(a, b, p), w = typeof id === 'function' ? id(a, b) : id; S.point(p, [n[0] * sg, n[1] * sg, n[2] * sg], t[0], t[1], typeof c === 'function' ? c(a, b) : c, w); }
    const ha = na === 4 || na > 11 ? 2 : 1, hb = nb === 4 || nb > 11 ? 2 : 1, one = ha * hb < 2;
    for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const v = first + i * (nb + 1) + j; S.quad(v, v + 1, v + nb + 2, v + nb + 1, one ? 3 : 1); }
    if (!one) for (let i = 0; i < na; i += ha) for (let j = 0; j < nb; j += hb) { const u = first + i * (nb + 1), v = first + Math.min(na, i + ha) * (nb + 1), e = Math.min(nb, j + hb); S.quad(u + j, u + e, v + e, v + j, 2); } }
}
/** a flat outline [[x, z], ...] in the plane y = 0 made d thick (from y0 to y0 + d) */
export function plate(m, pts, y0, d, { tint, k = 1, soft = false } = {}) {
  const [K, id] = kindOf(m), S = shape('all'), c = ink(tint || K[5], k * U(0.93, 1.05)), o = rnd(); let A = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1]; }); if (A < 0) pts = [...pts].reverse(); const n = pts.length;
  const T3 = ears(pts); for (const s of [-1, 1]) { const f = S.k; for (const p of pts) S.point([p[0], s < 0 ? y0 : y0 + d, p[1]], [0, s, 0], p[0] / K[1] + o, p[1] / K[1] + o, c, id); for (const t of T3) S.tri(f + t[0], f + t[1], f + t[2]); }
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], e = unit([q[1] - p[1], 0, p[0] - q[0]]), l = Math.hypot(q[0] - p[0], q[1] - p[1]) / K[1]; let N = [e, e]; if (soft) { const b = pts[(i + n - 1) % n], g = pts[(i + 2) % n]; N = [unit(add(e, unit([p[1] - b[1], 0, b[0] - p[0]]))), unit(add(e, unit([g[1] - q[1], 0, q[0] - g[0]])))]; } const f = S.k; S.point([p[0], y0, p[1]], N[0], 0, o, c, id); S.point([q[0], y0, q[1]], N[1], l, o, c, id); S.point([q[0], y0 + d, q[1]], N[1], l, o + d / K[1], c, id); S.point([p[0], y0 + d, p[1]], N[0], 0, o + d / K[1], c, id); S.quad(f, f + 1, f + 2, f + 3); }
}
function ears(pts) { const id = pts.map((_, i) => i), out = [], turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let guard = 999; while (id.length > 3 && guard--) for (let i = 0; i < id.length; i++) { const a = id[(i + id.length - 1) % id.length], b = id[i], c = id[(i + 1) % id.length]; if (turn(pts[a], pts[b], pts[c]) <= 1e-12) { if (guard < 50) { id.splice(i, 1); break; } continue; } if (id.some(q => q !== a && q !== b && q !== c && turn(pts[a], pts[b], pts[q]) >= 0 && turn(pts[b], pts[c], pts[q]) >= 0 && turn(pts[c], pts[a], pts[q]) >= 0)) continue; out.push([a, b, c]); id.splice(i, 1); break; } if (id.length === 3) out.push([...id]); return out; }
/** a picture from the painted sheet on any surface; wave: a cloth that moves in the wind, more towards b = 1. rough 0..1, part: which part of the picture [u0, v0, u1, v1] */
export function painted(name, P, na = 1, nb = 1, { both = false, flip = false, wave = 0, rough = 0.8, k = 1, part = [0, 0, 1, 1], normal = null } = {}) {
  const r = paintUV(name), w = Math.round(rough * 100); surface(shape('paint'), P, na, nb, (a, b) => [r[0] + r[2] * mix(part[0], part[2], a), r[1] + r[3] * mix(part[1], part[3], b)], (a, b) => [k, k, wave ? 0.5 + 0.5 * b * wave : 0.0], w, both, flip, normal);
}
/** a picture flat on a wall that looks to -y: from x0 to x1 and from z0 up to z1 */
export const picture = (name, x0, x1, z0, z1, y, more = {}) => painted(name, (a, b) => [more.back ? mix(x1, x0, a) : mix(x0, x1, a), y, mix(z1, z0, b)], Math.max(1, Math.round(Math.abs(x1 - x0) / 0.9)), Math.max(1, Math.round((z1 - z0) / 0.9)), { normal: () => [0, more.back ? 1 : -1, 0], ...more });
/** a picture lying flat, looking up */
export const lying = (name, x0, y0, x1, y1, z, more = {}) => painted(name, (a, b) => [mix(x0, x1, a), mix(y1, y0, b), z], more.n || 1, more.n || 1, { normal: () => [0, 0, 1], ...more });
/** a round picture: its middle, the way it looks, its radius */
export function roundel(name, p, n, r, { sides = 12, rough = 0.9, k = 1, turn = 0 } = {}) { const R = paintUV(name), S = shape('paint'), x = unit(Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [-n[1], n[0], 0]), y = Math.abs(n[2]) > 0.9 ? [0, 1, 0] : cross(n, x), f = S.k, c = [k, k, 0], w = Math.round(rough * 100); for (let j = 0; j < sides; j++) { const g = j / sides * 6.28318 + turn, u = Math.cos(g), v = Math.sin(g); S.point(add(add(p, x, r * u), y, r * v), n, R[0] + R[2] * (0.5 + 0.49 * Math.cos(g - turn)), R[1] + R[3] * (0.5 - 0.49 * Math.sin(g - turn)), c, w); } for (let j = 1; j < sides - 1; j++) S.tri(f, f + j, f + j + 1); }
/** leaves and grass: cells of the leaf sheet */
export const LEAF = { locust: [0, 0, .5, .5], mulberry: [.5, 0, .5, .5], pine: [0, .5, .5, .5], willow: [.5, .5, .25, .25], grass: [.75, .5, .25, .25], reeds: [.5, .75, .25, .25], dry: [.75, .75, .25, .25] };
/** one card with leaves: its root, the way it grows, the way to its side, its size. n: the way it takes the light */
export function leaf(kind, p, up, side, w, h, n, { k = 1, sway = 0.5, hang = false, tint = [1, 1, 1] } = {}) { const S = shape('leaf'), r = LEAF[kind], f = S.k, e = 0.004; for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) S.point(add(add(p, side, (a - 0.5) * w), up, b * h), n, r[0] + r[2] * mix(e, 1 - e, a), r[1] + r[3] * mix(e, 1 - e, hang ? b : 1 - b), [k * tint[0] * (hang ? 1 : mix(0.8, 1, b)) / 2, k * tint[1] / 2, k * tint[2] / 2], Math.round(255 * sway * b)); S.quad(f, f + 1, f + 2, f + 3, f & 4 ? 1 : 3); }
const SPOT = { grass: [1664, 1408], dry: [1722, 1938] };
/** one real blade of grass: its root, where its tip goes, its width; it bends over on the way */
export function blade(kind, p, tip, w, { k = 1, sway = 0.4, tint = [1, 1, 1] } = {}) { const S = shape('leaf'), f = S.k, a = Math.atan2(tip[0], -tip[1]) + U(-0.5, 0.5), sd = [Math.cos(a) * w / 2, Math.sin(a) * w / 2, 0], o = SPOT[kind], u = o[0] + U(0, 36), v = o[1] + U(0, 36), n = unit([tip[0] * 0.5, tip[1] * 0.5, 1]); for (const [t, s] of [[0, -1], [0, 1], [0.55, -0.8], [0.55, 0.8], [1, 0]]) { const l = k * mix(0.55, 1.12, t) / 2; S.point([p[0] + tip[0] * t * t + sd[0] * s, p[1] + tip[1] * t * t + sd[1] * s, p[2] + tip[2] * (1.25 * t - 0.25 * t * t)], n, (u + 5 * s) / 2048, (v + 12 * t) / 2048, [l * tint[0], l * tint[1], l * tint[2]], Math.round(255 * sway * t)); } S.tri(f, f + 1, f + 3, 1); S.tri(f, f + 3, f + 2, 1); S.tri(f + 2, f + 3, f + 4, 1); if (f % 10 < 5) S.tri(f, f + 1, f + 4, 2); }
/** a ready shape (from sculpt.js) put into the sheet */
export function cast(m, s, x, y, z, { size = 1, angle = 0, tint, k = 1 } = {}) { const [K, id] = kindOf(m), S = shape('all'), c = typeof tint === 'function' ? null : ink(tint || K[5], k), f = S.k; at(x, y, z, () => { const dye = typeof tint === 'function'; for (let i = 0; i < s.p.length; i += 3) { const p = [s.p[i] * size, s.p[i + 1] * size, s.p[i + 2] * size], n = [s.n[i], s.n[i + 1], s.n[i + 2]]; S.point(p, n, (p[0] + p[1]) / K[1], p[2] / K[1], dye ? tint(p, n) : c, id); } for (let i = 0; i < s.f.length; i += 3) S.tri(f + s.f[i], f + s.f[i + 1], f + s.f[i + 2]); }, { angle }); }
