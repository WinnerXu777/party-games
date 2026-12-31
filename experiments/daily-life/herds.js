// The animals of a town: oxen before carts, pack trains, droves, and those that stand, graze or run about. For every dynasty; what goes where is said by the city (cities/song/traffic.js).
// Shapes and movements are those of experiments/moves (beasts.js, horses.js, rides.js). Here they get a will: a team goes its road, waits for whoever is in the way, stops where it unloads, and people walk around it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Beasts } from 'beasts.js'; import { Horses } from 'horses.js';                                                   // these three from experiments/moves
import { VEHICLES } from 'rides.js';
import { plain } from 'things.js';
import { socketAt } from './tools.js';
const { sin, cos, min, max, abs, hypot, floor, atan2, PI } = Math, TAU = PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - floor(v); }, clamp = (v, a = 0, b = 1) => min(b, max(a, v)), bend = (a, b) => (b - a + PI * 5) % TAU - PI;
/** the view, with room around it for shadows that fall in */
const VIEW = new THREE.Frustum(), BALL = new THREE.Sphere();
/** where the rope is tied, on the head at rest */
const NOSE = { horse: [0, -1.52, 1.50], ox: [0, -1.50, 1.02], cow: [0, -1.40, 1.0], donkey: [0, -1.00, .88], camel: [0, -1.70, 1.84], goat: [0, -.55, .55] };
/** how much room an animal takes on the ground: how far its two circles lie before and behind the middle, and how wide they are */
const ROOM = { horse: [.62, .44], ox: [.55, .48], cow: [.5, .45], camel: [.6, .5], donkey: [.4, .36], goat: [0, .34], sheep: [0, .36], pig: [0, .36], dog: [0, .28] };
/** how high one sits; people are not all as tall as the movement, but the saddle stays where it is */
const SEAT = { horse: 1.425, donkey: 1.1, camel: 2.03 };
const POS = V(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = V(0, 0, 1), SIDE = V(1, 0, 0), SC = V(), M4 = new THREE.Matrix4(), M5 = new THREE.Matrix4();
const place = (o, w, size = 1) => o.compose(POS.set(w.x, w.y, w.z), Q.setFromAxisAngle(UP, w.turn).multiply(Q2.setFromAxisAngle(SIDE, -(w.pitch || 0))), SC.setScalar(size));

/** a road through these points [x, y], its corners rounded: at(s) gives the place, the height, the direction and the slope after s metres */
export function road(points, ground, z0 = 0) {
  const P = [], put = (x, y) => { const l = P[P.length - 1]; if (!l || hypot(l[0] - x, l[1] - y) > 1e-3) P.push([x, y]); }, n = points.length;
  points.forEach(([x, y, r = 5], i) => { if (!i || i === n - 1) return put(x, y); const a = points[i - 1], b = points[i + 1], la = hypot(a[0] - x, a[1] - y), lb = hypot(b[0] - x, b[1] - y), k = min(r, la / 2, lb / 2), p = [x + (a[0] - x) * k / la, y + (a[1] - y) * k / la], q = [x + (b[0] - x) * k / lb, y + (b[1] - y) * k / lb]; for (let j = 0; j <= 16; j++) { const t = j / 16, u = 1 - t; put(u * u * p[0] + 2 * u * t * x + t * t * q[0], u * u * p[1] + 2 * u * t * y + t * t * q[1]); } });
  const S = .25, X = [], Y = [], Z = []; let left = 0, z = z0; for (let i = 0; i + 1 < P.length; i++) { const [a, b] = P[i], [c, d] = P[i + 1], l = hypot(c - a, d - b); let s = left; for (; s < l; s += S) { const x = a + (c - a) * s / l, y = b + (d - b) * s / l; const g = ground(x, y, z); if (g > -5) z = g; X.push(x); Y.push(y); Z.push(z); } left = s - l; }
  // a cart does not feel every joint of the paving
  const soft = Z.map((_, i) => { let v = 0, w = 0; for (let k = -3; k <= 3; k++) if (Z[i + k] !== undefined) { v += Z[i + k]; w++; } return v / w; }), last = X.length - 1, of = (A, s) => { const f = clamp(s / S, 0, last - 1e-3), i = floor(f); return A[i] + (A[i + 1] - A[i]) * (f - i); };
  return { long: last * S, X, Y, Z: soft, at: s => { const e = clamp(s, .5, last * S - .5), x0 = of(X, e - .4), x1 = of(X, e + .4), y0 = of(Y, e - .4), y1 = of(Y, e + .4), over = s - clamp(s, 0, last * S), turn = atan2(x1 - x0, -(y1 - y0)); return { x: of(X, s) + sin(turn) * over, y: of(Y, s) - cos(turn) * over, z: of(soft, s), turn, pitch: Math.atan((of(soft, e + .4) - of(soft, e - .4)) / .8) }; } };
}

// ---- one kind of animal, any number of them: three shapes by distance, and what they wear
class Kind {
  constructor(H, name) { this.H = H; this.name = name; this.list = []; }
  async load(base) {
    if (this.name !== 'horse') { this.B = await new Beasts(this.name).load(base); return this; }
    const B = this.B = await new Horses().load(base); B.clips = Object.fromEntries(Object.entries(B.clips).map(([k, c]) => [k === 'h_graze' ? 'eat' : k.slice(2), c])); for (const a of this.list) a.size *= B.size; return this;
  }
  ready() {
    const { H, B, list } = this, n = list.length, col = c => new THREE.Color(c); H.paint(B.mat, false); list.forEach((a, k) => { a.look = B.look(a, a.odd * 97 | 0, col); });
    const make = (key, room) => { const g = new THREE.BufferGeometry(); Object.assign(g.attributes, B.geo[key].attributes); g.setIndex(B.geo[key].index); const o = new THREE.InstancedMesh(g, B.mat, room), A = {}; o.customDepthMaterial = B.depth; o.receiveShadow = true; o.frustumCulled = false; o.count = 0; o.visible = false; o.name = H.name; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); for (const [a, s] of [['gait', 3], ['cBody', 4], ['cPoint', 4], ['cMane', 4]]) { A[a] = new THREE.InstancedBufferAttribute(new Float32Array(room * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(a, A[a]); } H.plan.add(o); H.cast(o, key.startsWith('lod') ? +key[3] : 1); return { o, A, n: 0 }; };
    this.lod = [0, 1, 2].map(i => make('lod' + i, n)); this.wear = {}; for (const w of new Set(list.flatMap(a => a.wear || []))) if (B.geo[w]) this.wear[w] = make(w, list.filter(a => a.wear?.includes(w)).length);
  }
  put(s, a, L) { const i = s.n++, m = a.m; place(M4, a, a.size).toArray(s.o.instanceMatrix.array, i * 16); s.A.gait.setXYZ(i, m.A, m.B, m.K); for (const k in L) s.A[k].setXYZW(i, ...L[k]); }
  draw(cam) {
    const all = [...this.lod, ...Object.values(this.wear)]; for (const s of all) s.n = 0;
    for (const a of this.list) { if (a.away) continue; const dx = a.x - cam.x, dy = a.y - cam.y, d = hypot(dx, dy, a.z + .8 - cam.z); if (d > this.H.seen || cam.off(a, 7)) continue; const back = d > 4 && dx * cam.dx + dy * cam.dy < -1.5, big = B => this.B.j.lod[0].T[1] > 9e4, near = big() ? 7 : 5, f = d < near && !back ? 0 : d < near * 4 ? 1 : 2; this.put(this.lod[f], a, a.look.coat); if (d < 60) for (const w of a.wear || []) if (this.wear[w]) this.put(this.wear[w], a, a.look.wear); }
    for (const s of all) { s.o.count = s.n; s.o.visible = s.n > 0; if (s.n) { s.o.instanceMatrix.needsUpdate = true; for (const k in s.A) s.A[k].needsUpdate = true; } }
  }
  /** the clock of one animal, softly from one movement into the next. far: metres walked */
  play(a, id, dt, far = 0) {
    const m = a.m, C = this.B.clips; let c = C[id]; if (m.id !== id) { if (m.id) { m.was = m.k > .5 ? m.b : m.a; m.mix = 0; } else m.mix = 1; m.u = c.loop && !m.id ? a.odd : 0; m.id = id; m.over = false; }
    m.u += c.stride ? far / (c.stride * a.size) : dt / c.seconds; if (c.loop) m.u -= floor(m.u); else if (m.u >= 1) { m.u = 1; m.over = true; } const last = c.loop ? c.count : c.count - 1, f = min(m.u * last, last - 1e-4), i = floor(f); m.a = c.first + i; m.b = c.first + (i + 1) % c.count; m.k = f - i;
    if (m.mix < 1) { m.mix = min(1, m.mix + dt / .4); m.A = m.was; m.B = m.k > .5 ? m.b : m.a; m.K = m.mix * m.mix * (3 - 2 * m.mix); } else { m.A = m.a; m.B = m.b; m.K = m.k; }
  }
  /** a point of the animal at rest, where it is now */
  point(a, bone, p, out = V()) { const B = this.B, e = B.now, r = [a.m.A, a.m.B].map(row => { const o = (row * B.B + B.ix[bone]) * 12; return [0, 1, 2].map(k => e[o + k * 4] * p[0] + e[o + k * 4 + 1] * p[1] + e[o + k * 4 + 2] * p[2] + e[o + k * 4 + 3]); }); return out.set(...r[0].map((v, i) => v + (r[1][i] - v) * a.m.K)).applyMatrix4(place(M4, a, a.size)); }
}

// ---- carts: every kind of them two orders to draw, the body and the wheels
const PAINT = { wood: '#7d6046', dark: '#4a382a', bamboo: '#a98f58', iron: '#3c3b3a', brass: '#8a6b32', straw: '#a88b55', sackcloth: '#8f7a55', lacquer: '#4a160e', red: '#7c2a1e', hoodcloth: '#4b3a28', hoodtrim: '#2b2119', curtain: '#5b6a52', gauze: '#1c1e1c', stone: '#8b8880', grain: '#c9a866', basket: '#8d7044', gold: '#a37c34', rope: '#8f7a52', brick: '#7f776b', paper: '#c9bd9c', umbrella: '#4d120b' };
const painted = (parts, own) => { const G = parts.map(({ m, g }) => { g = plain(g.clone()); const n = g.attributes.position.count, C = new Float32Array(n * 3), c = new THREE.Color(own?.[m] || PAINT[m] || PAINT.wood), T = new Float32Array(n).fill(/cloth|curtain|sack/.test(m) ? 1 : m === 'iron' || m === 'brass' || m === 'gold' ? 2 : 0); for (let i = 0; i < n; i++) C.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('stuff', new THREE.BufferAttribute(T, 1)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); return g; }); return mergeGeometries(G); };
/** wood with a grain along it, cloth with a weave, worn iron */
const timber = () => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .86, side: THREE.DoubleSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float stuff; varying float vStuff; varying vec2 vG; varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStuff = stuff; vG = uv; vR = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vStuff; varying vec2 vG; varying vec3 vR; float h_(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h_(i), h_(i + vec2(1, 0)), f.x), mix(h_(i + vec2(0, 1)), h_(i + vec2(1, 1)), f.x), f.y); }`).replace('#include <color_fragment>', `#include <color_fragment>
{ float far_ = smoothstep(6., 25., length(vViewPosition)), k_ = vStuff < .5 ? .62 + .5 * n_(vec2(vG.x * 26., vG.y * 1.7)) + .22 * (n_(vG * vec2(95., 5.)) - .5) : vStuff < 1.5 ? .8 + .2 * mix(sin(vG.x * 900.) * sin(vG.y * 900.), 0., far_) + .22 * (n_(vG * 14.) - .5) : .75 + .5 * n_(vG * 40.); diffuseColor.rgb *= k_ * (.82 + .3 * n_(vR.xy * 2.3 + vR.z * 3.1)); float mud_ = smoothstep(.55, .0, vR.z + .12 * n_(vR.xy * 9.)); if (vStuff < 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.19, .15, .105), mud_ * .5); }`); }; m.customProgramCacheKey = () => 'timber'; return m; };
/** the same shape for far away: corners closer together than `cell` metres become one, and what is left without a surface goes */
const coarse = (g, cell = .05) => { const P = g.attributes.position, seen = new Map(), at = [], keep = []; for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v / cell)).join(); let j = seen.get(k); if (j === undefined) seen.set(k, j = i); at.push(j); } const done = new Set(); for (let i = 0; i < P.count; i += 3) { const t = [at[i], at[i + 1], at[i + 2]]; if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2]) continue; const k = [...t].sort((a, b) => a - b).join(); if (done.has(k)) continue; done.add(k); keep.push(...t.map((v, q) => [v, i + q])); }
  const o = new THREE.BufferGeometry(); for (const n in g.attributes) { const A = g.attributes[n], s = A.itemSize, a = new Float32Array(keep.length * s); keep.forEach(([v, w], i) => { const f = n === 'position' ? v : w; for (let q = 0; q < s; q++) a[i * s + q] = A.array[f * s + q]; }); o.setAttribute(n, new THREE.BufferAttribute(a, s)); } return o; };
const FAR = 32;
class Carts {
  constructor(H) { this.H = H; this.kinds = new Map(); this.mat = timber(); H.paint(this.mat, false); }
  add(name, make, paint) { let k = this.kinds.get(name); if (!k) { k = { K: make(), paint, list: [] }; this.kinds.set(name, k); } const c = { K: k.K, x: 0, y: 0, z: 0, turn: 0, pitch: 0, rolled: 0 }; k.list.push(c); return c; }
  ready() {
    const mesh = (g, n, form) => { const o = new THREE.InstancedMesh(g, this.mat, n); o.receiveShadow = true; o.frustumCulled = false; o.name = this.H.name; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.H.plan.add(o); this.H.cast(o, form); return o; };
    for (const k of this.kinds.values()) { const { K, list, paint } = k; k.hubs = K.hubs || [[-K.gauge / 2, 0], [K.gauge / 2, 0]]; const one = (parts, n) => { if (!parts.length) return [null, null]; const g = painted(parts, paint); return [mesh(g, n, 1), mesh(coarse(g), n, 2)]; }; k.body = one(K.body, list.length); k.wheels = one(K.wheel, list.length * k.hubs.length); }
  }
  get meshes() { return [...this.kinds.values()].flatMap(k => [...k.body, ...k.wheels]).filter(Boolean); }
  draw(cam) {
    for (const { K, list, hubs, body, wheels } of this.kinds.values()) { const n = [0, 0], w = [0, 0]; for (const c of list) { const d = hypot(c.x - cam.x, c.y - cam.y); if (c.away || d > this.H.seen || cam.off(c, 9)) continue; const f = d < FAR ? 0 : 1; place(M4, c); body[f]?.setMatrixAt(n[f], M4); n[f]++; if (wheels[f]) for (const h of hubs) { M5.makeRotationX(c.rolled / K.r); M5.setPosition(h[0], h[1], K.r + (K.lift || 0)); M5.premultiply(M4); wheels[f].setMatrixAt(w[f]++, M5); } } for (const [l, m] of [[body, n], [wheels, w]]) l.forEach((o, f) => { if (o) { o.count = m[f]; o.visible = m[f] > 0; o.instanceMatrix.needsUpdate = true; } }); }
  }
}

export class Herds {
  /** plan: a group with z up; paint(material, person): the city's own light; cast(mesh, form): how it throws shadows; post: dressed.js, for the people who go with animals; free, ground: the city's */
  constructor({ plan, camera, paint = () => {}, cast = o => { o.castShadow = true; }, post, free, ground, base = 'beasts/', name = 'beasts', seen = 230, near = 45 }) { Object.assign(this, { plan, camera, paint, cast, post, free, ground, base, name, seen, near }); this.kinds = new Map(); this.teams = []; this.idle = []; this.roam = []; this.ropes = []; this.cells = new Map(); this.carts = new Carts(this); this.time = 0; this.n = 0; this.narrows = []; this.mills = []; }
  /** a gate or a bridge where two teams cannot pass each other: whoever comes the other way waits outside */
  narrow(x0, y0, x1, y1) { this.narrows.push({ box: [x0, y0, x1, y1], on: new Map() }); }
  /** from where to where this road leads through a narrow place, and which way */
  through(q, way) { let v = q.on.get(way); if (v === undefined) { const [a, b, c, d] = q.box; let i = -1, k = -1; way.X.forEach((x, n) => { if (x > a && x < c && way.Y[n] > b && way.Y[n] < d) { if (i < 0) i = n; k = n; } }); v = null; if (i >= 0) { v = []; let from = i; for (let n = i; n <= k + 1; n++) { const x = way.X[n], y = way.Y[n], ok = n <= k && x > a && x < c && y > b && y < d; if (ok && from < 0) from = n; if (!ok && from >= 0) { const m = n - 1; v.push({ s0: from * .25, s1: m * .25, north: abs(way.Y[m] - way.Y[from]) > abs(way.X[m] - way.X[from]) ? way.Y[m] > way.Y[from] : way.X[m] > way.X[from] }); from = -1; } } } q.on.set(way, v); } return v; }
  /** the way a team leads through a narrow place now, or null */
  inside(q, T, more = 0) { return this.through(q, T.way)?.find(v => T.s + T.back < v.s1 && T.s + T.front + more > v.s0) || null; }
  waits(T) { for (const q of this.narrows) { const v = this.through(q, T.way)?.find(v => T.s + T.front < v.s0 + .3 && T.s + T.front > v.s0 - 1.2); if (v && this.teams.some(O => O !== T && !O.away && (this.inside(q, O)?.north ?? v.north) !== v.north)) return true; } return false; }
  /** a stone roller mill that a donkey turns */
  mill(x, y, colour, o = {}) { const z = this.ground(x, y, 1), at = (n, k) => Object.assign(this.carts.add(n, VEHICLES[k], colour), { x, y, z, turn: 0 }); at('millstone', 'millstone'); const M = { x, y, z, a: 0, beam: at('millbeam', 'millbeam'), beast: this.animal('donkey', { wear: ['halter'], coat: 'dark', ...o }) }; this.mills.push(M); return M; }
  grind(M, dt, hour) { const a = M.beast, c = a.K.B.clips.walk, on = hour > 6 && hour < 18 && (this.time + 20) % 140 < 110, v = M.v = clamp((M.v || 0) + (on ? .5 : -1) * dt, 0, c.stride * a.size / c.seconds * .85); M.a += v * dt / 1.95; const t = M.a; M.beam.turn = t; M.beam.rolled += v * dt * .6 / 1.95; a.x = M.x + cos(t) * 1.95; a.y = M.y + sin(t) * 1.95; a.z = M.z; a.turn = t + PI; a.K.play(a, v > .05 ? 'walk' : 'stand', dt, v * dt); }
  animal(kind, o = {}) { let k = this.kinds.get(kind); if (!k) this.kinds.set(kind, k = new Kind(this, kind)); const i = this.n++, a = { kind, K: k, odd: odd(i), size: 1 * (.95 + .1 * odd(i + .4)), x: 0, y: 0, z: 0, turn: 0, pitch: 0, m: { id: null, u: 0, a: -1, k: 0 }, ...o }; k.list.push(a); return a; }
  /** stands about, eats and looks up. lie: it may lie down too */
  stay(kind, x, y, turn, o = {}) { const a = this.animal(kind, { x, y, z: this.ground(x, y, 1), turn, ...o }); this.idle.push(a); return a; }
  /** runs about here, not farther than r from x, y */
  wander(kind, x, y, r, o = {}) { const a = this.animal(kind, { x, y, z: this.ground(x, y, 1), turn: odd(this.n + .2) * TAU, home: [x, y, r], ...o }); this.roam.push(a); return a; }
  /**
   * a team on a road. from: where on it at first; animals: [{ kind, ahead, out, ...}] metres before the axle (or before the head of a drove) and to the left; cart: { name, make, paint };
   * folk: [{ act, clip, ahead, out, ...}] people who go along; ropes: how they hold them; hours: when on the road; stops: [[metres, seconds]]; wide: how broad the whole is
   */
  team(way, { from = 0, animals = [], cart = null, folk = [], hours = [5, 20], stops = [], wide = 1.9, pace, tied = [], ...o }) {
    const T = { i: this.teams.length, way, from, s: from, v: 0, hours, stops, wide, wait: 0, rest: 0, animals: animals.map(a => { const b = this.animal(a.kind, a); b.ahead = a.ahead || 0; b.out = a.out || 0; return b; }), folk: folk.map(({ out = 0, ahead = 0, ...f }) => Object.assign(this.post({ group: 'worker', x: 0, y: 0, z: 0, turn: 0, ...f }), { ahead, aside: out })), cart: cart && this.carts.add(cart.name, cart.make, cart.paint), tied, ...o }; T.pace = pace; T.front = max(cart ? 1.2 : 0, ...T.animals.map(a => a.ahead + (ROOM[a.kind]?.[0] || 0) + .9)); T.back = min(cart ? -1.3 : 0, ...T.animals.map(a => a.ahead - .9)); this.teams.push(T); return T;
  }
  async load() { await Promise.all([...this.kinds.values()].map(k => k.load(this.base))); for (const k of this.kinds.values()) k.ready(); this.carts.ready(); for (const T of this.teams) T.pace ||= min(...T.animals.map(a => { const c = a.K.B.clips.walk; return c.stride * a.size / c.seconds; })); const g = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true); g.rotateX(PI / 2); const m = new THREE.MeshStandardMaterial({ color: '#5a4730', roughness: .9 }); this.paint(m, false); this.rope = new THREE.InstancedMesh(g, m, 900); this.rope.frustumCulled = false; this.rope.count = 0; this.rope.name = this.name; this.cast(this.rope, 1); this.plan.add(this.rope); this.on = true; return this; }
  /** is this spot on a road? People do not stop to talk there */
  lane(x, y) { if (!this.lanes) { this.lanes = new Set(); for (const T of this.teams) if (!T.way.kept) { T.way.kept = true; const { X, Y } = T.way, r = 1.35; for (let i = 0; i < X.length; i += 2) for (let a = -r; a <= r; a += .45) for (let b = -r; b <= r; b += .45) if (a * a + b * b <= r * r) this.lanes.add(floor((X[i] + a) * 2) * 8192 + floor((Y[i] + b) * 2)); } } return this.lanes.has(floor(x * 2) * 8192 + floor(y * 2)); }
  /** sets every team where it would be at this hour */
  seed(hour) { for (const T of this.teams) { const go = hour >= T.hours[0] && hour < T.hours[1]; T.s = T.from; T.v = 0; T.wait = T.rest = 0; T.at = 0; T.away = !go; T.next = 0; for (const a of T.animals) a.m.id = null; }
    // nobody starts inside another team
    const spots = T => { const l = []; for (let s = T.back - .6; s <= T.front + .8; s += .8) { const w = T.way.at(T.s + s); l.push([w.x, w.y, w.z]); } return l; }, done = []; for (const T of this.teams) { if (T.away) continue; let l = spots(T); const jam = O => this.narrows.some(n => { const v = this.inside(n, T, 2), u = v && this.inside(n, O, 2); return u && u.north !== v.north; }); for (let i = 0; i < 90 && done.some(([O, q]) => jam(O) || q.some(a => l.some(b => abs(a[2] - b[2]) < 1.5 && hypot(a[0] - b[0], a[1] - b[1]) < (O.wide + T.wide) / 2 + .3))); i++) { T.s += 2; l = spots(T); } done.push([T, l]); } }
  // ---- one moment on
  step(dt, town, me) {
    if (!this.on) return; this.time += dt; const hour = town.hour; if (this.was === undefined || abs(town.t - this.was) > 40 + dt * 4) this.seed(hour); this.was = town.t;
    for (const T of this.teams) this.drive(T, dt, hour, town, me); for (const M of this.mills) this.grind(M, dt, hour); for (const a of this.idle) this.rest(a, dt); for (const a of this.roam) this.run(a, dt, town, me); this.room(town);
  }
  drive(T, dt, hour, town, me) {
    if (T.away) { if (hour >= T.hours[0] && hour < T.hours[1] && (T.next -= dt) <= 0) { T.away = false; T.did = null; T.s = 0; T.v = 0; } }
    else if (T.s + T.back > T.way.long) { T.away = true; T.next = 5 + 20 * odd(T.i + floor(this.time)); }
    if (T.away) { for (const a of T.animals) a.away = true; for (const p of T.folk) { p.away = true; } if (T.cart) T.cart.away = true; return; }
    let want = T.pace; const stop = T.stops.find(([s]) => s > T.s && s < T.s + .6 && T.did !== s); if (stop) { T.did = stop[0]; T.rest = stop[1]; } if (T.rest > 0) { T.rest -= dt; want = 0; }
    const why = want && dt ? this.waits(T) ? 'gate' : this.blocked(T, town, me) : 0; if (why) { want = 0; if (why === 'somebody') T.wait += dt; } else T.wait = max(0, T.wait - dt * .5); T.push = max(0, (T.push || 0) - dt); T.why = why; T.v += clamp(want - T.v, -1.6 * dt, .7 * dt); if (!want && T.v < .06) T.v = 0; const d = T.v * dt; T.s += d; if (T.cart) { const w = T.way.at(T.s), L = T.animals[0]?.ahead || 0; T.cart.away = false; if (L > .5) { const n = T.way.at(T.s + L); w.turn = atan2(n.x - w.x, -(n.y - w.y)); } const j = T.v ? .004 * sin(T.s * 23) : 0; Object.assign(T.cart, w); T.cart.z += j; T.cart.rolled += d; }
    for (const a of T.animals) { const s = T.s + a.ahead + (a.stray ? a.stray * .5 * sin(this.time * .13 + a.odd * 40) : 0), w = T.way.at(s), out = a.out + (a.stray ? a.stray * .35 * sin(this.time * .21 + a.odd * 70) : 0), was = [a.x, a.y]; a.away = false; a.x = w.x + cos(w.turn) * out; a.y = w.y + sin(w.turn) * out; a.z = w.z; a.pitch = w.pitch; a.turn = a.stray && a.m.id ? a.turn + bend(a.turn, w.turn + a.stray * .25 * cos(this.time * .4 + a.odd * 50)) * min(1, dt * 2) : w.turn; const far = a.m.id ? min(hypot(a.x - was[0], a.y - was[1]), 2 * dt) : 0; a.K.play(a, T.v > .05 ? 'walk' : 'stand', dt, a.stray ? max(far, T.v * dt * .8) : d); }
    for (const p of T.folk) { const w = T.way.at(T.s + p.ahead); p.away = false; p.x = w.x + cos(w.turn) * p.aside; p.y = w.y + sin(w.turn) * p.aside; p.z = w.z; p.turn = w.turn; p.go = p.pace = T.v; if (p.on) { const a = T.animals[p.on - 1]; const way = a.kind === 'horse' ? p.pad ? 'ride_pad' : 'ride' : 'ride_' + a.kind; p.x = a.x; p.y = a.y; p.z = a.z + SEAT[a.kind] * (a.size / (a.kind === 'horse' ? .86 : 1) - p.size); p.turn = a.turn; p.go = 0; p.clip = [`${way}_${a.m.id === 'walk' ? 'walk' : 'stand'}`, []]; p.clock = a.m.u; } else p.clip = T.v > .05 ? p.walks : p.stands; }
  }
  /** somebody or something before the nose. Those who stand there are given a while to go; after that the driver finds a way past */
  blocked(T, town, me) {
    const w = T.way.at(T.s + T.front), c = cos(w.turn), s = sin(w.turn), side = T.wide / 2, before = (x, y, z, r, deep) => { if (abs(z - w.z) > 1.6) return false; const dx = x - w.x, dy = y - w.y, on = dx * s - dy * c, off = dx * c + dy * s; return on > -r - .4 && on < deep + r && abs(off) < side + r - .15; };
    if (me && before(me.x, me.y, me.z, .3, 1.5)) return 'you'; if (T.wait > 7) { T.wait = 0; T.push = 6; }
    for (const p of town.near(w.x, w.y, 3)) if (!p.inside && before(p.x, p.y, p.z, .25, p.way ? .5 : 1.1)) { if (T.push > 0) { if (!p.way && !(p.slot && !p.slot.free)) { const e = (p.x - w.x) * c + (p.y - w.y) * s > 0 ? 1 : -1, x = p.x + c * e * .03, y = p.y + s * e * .03; if (this.free(x, y, p.z, .24)) { p.x = x; p.y = y; } } } else return 'somebody'; }
    for (const O of this.teams) { if (O === T || O.away) continue; const mine = O.i > T.i; for (const b of O.blobs || []) if (hypot(b.x - w.x, b.y - w.y) < 4 && before(b.x, b.y, b.z, b.r, 1.3)) { if (cos(b.turn - w.turn) > .5 ? !(O.way === T.way && O.s < T.s) : !mine) return 'cart'; } } return 0;
  }
  rest(a, dt) { const m = a.m, o = a; o.left = (o.left ?? 3 + 9 * a.odd) - dt; let id = o.does || (a.odd < .5 ? 'stand' : 'eat'); if (['head_down', 'head_up', 'lie_down', 'get_up'].includes(id)) { if (m.over) { id = { head_down: 'eat', head_up: 'stand', lie_down: 'lie', get_up: 'stand' }[id]; o.left = id === 'stand' ? 3 + 8 * odd(this.time) : id === 'lie' ? 40 + 60 * odd(this.time) : 8 + 14 * odd(this.time); } } else if (o.left <= 0) { id = id === 'eat' ? 'head_up' : id === 'lie' ? 'get_up' : a.lie && odd(this.time) < .4 ? 'lie_down' : 'head_down'; if (!a.K.B.clips[id]) id = 'stand'; } o.does = id; a.K.play(a, id, dt); }
  /** a small animal about its own business */
  run(a, dt, town, me) {
    const [hx, hy, r] = a.home; if (a.away = !!a.night && (town.hour < 5.5 || town.hour > 19.5)) return; if (!a.to) { this.rest(a, dt); a.stay = (a.stay ?? 4 * a.odd) - dt; const near = me && hypot(me.x - a.x, me.y - a.y) < 1.1; if (a.stay > 0 && !near || a.does !== 'stand' && !near) return; for (let i = 0; i < 6; i++) { const t = near ? atan2(a.y - me.y, a.x - me.x) + (odd(this.time + i) - .5) : odd(this.time + a.odd + i) * TAU, d = r * (.25 + .6 * odd(this.time + i * 3 + a.odd * 9)), x = a.x + cos(t) * d, y = a.y + sin(t) * d; if (hypot(x - hx, y - hy) > r) continue; let ok = true; for (let q = .3; q < d + .3 && ok; q += .3) { const u = a.x + cos(t) * q, v = a.y + sin(t) * q, g = this.ground(u, v, a.z); ok = abs(g - a.z) < .25 && this.free(u, v, g, .25); } if (!ok) continue; a.to = [x, y]; a.fast = near || !!a.quick && odd(this.time + 7) < .45; break; } if (!a.to) a.stay = 2; return; }
    const dx = a.to[0] - a.x, dy = a.to[1] - a.y, l = hypot(dx, dy), id = a.fast && a.K.B.clips.trot ? 'trot' : 'walk', c = a.K.B.clips[id], v = c.stride * a.size / c.seconds, b = bend(a.turn, atan2(dx, -dy)); a.turn += clamp(b, -3.5 * dt, 3.5 * dt); const go = v * dt * (abs(b) > 1 ? .3 : 1); a.x += sin(a.turn) * min(go, l); a.y -= cos(a.turn) * min(go, l); a.z += (this.ground(a.x, a.y, a.z) - a.z) * min(1, dt * 8); a.K.play(a, id, dt, go); a.walked = (a.walked || 0) + dt; if (l < .15 || a.walked > 12) { a.to = null; a.walked = 0; a.stay = 3 + 14 * odd(this.time + a.odd); a.does = 'stand'; a.left = 1 + 3 * a.odd; }
  }
  /** the circles that nobody walks through, in squares of four metres for town.js and for the visitor */
  room(town) {
    const C = this.cells; C.clear(); const put = (l, x, y, z, r, turn) => { const b = { x, y, z, r, turn }; l?.push(b); for (let i = floor((x - r - 1.6) / 4); i <= floor((x + r + 1.6) / 4); i++) for (let j = floor((y - r - 1.6) / 4); j <= floor((y + r + 1.6) / 4); j++) { const k = i * 4096 + j; let q = C.get(k); if (!q) C.set(k, q = []); q.push(b); } }, body = (a, l) => { const R = ROOM[a.kind]; if (!R || a.away) return; for (const e of R[0] ? [-1, 1] : [0]) put(l, a.x + sin(a.turn) * R[0] * e * a.size, a.y - cos(a.turn) * R[0] * e * a.size, a.z, R[1] * a.size, a.turn); };
    for (const T of this.teams) { T.blobs = []; if (T.away) continue; for (const a of T.animals) body(a, T.blobs); const c = T.cart; if (c) for (const e of c.K.long || [-.75, .1, .85]) put(T.blobs, c.x - sin(c.turn) * e, c.y + cos(c.turn) * e, c.z, c.K.half || .92, c.turn); for (const p of T.folk) if (!p.on) put(T.blobs, p.x, p.y, p.z, .25, p.turn); } for (const a of this.roam) body(a); for (const M of this.mills) { put(null, M.x, M.y, M.z, 1.15, 0); body(M.beast); } for (const a of this.idle) if (a.kind === 'horse' || a.kind === 'camel') body(a); town.herd = this;
  }
  around(x, y) { return this.cells.get(floor(x / 4) * 4096 + floor(y / 4)) || []; }
  hit(x, y, z, r = .3) { for (const b of this.around(x, y)) if (abs(b.z - z) < 1.2 && hypot(b.x - x, b.y - y) < b.r + r) return b; return null; }
  // ---- the picture
  draw() {
    if (!this.on) return; const e = this.camera.matrixWorld.elements, cam = { x: this.camera.position.x, y: -this.camera.position.z, z: this.camera.position.y, dx: -e[8], dy: e[10], off: (o, r) => !VIEW.intersectsSphere((BALL.radius = r, BALL.center.set(o.x, o.z + 1, -o.y), BALL)) }; VIEW.setFromProjectionMatrix(M5.multiplyMatrices(this.camera.projectionMatrix, M4.copy(this.camera.matrixWorld).invert())); for (const k of this.kinds.values()) k.draw(cam); this.carts.draw(cam); let n = 0; const d = V(), c = V(), z = V(0, 0, 1), string = (pts, sag, r) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], N = sag ? 7 : 1; let p = a; for (let k = 1; k <= N; k++) { const t = k / N, q = a.clone().lerp(b, t); q.z -= sag * 4 * t * (1 - t); if (n < 900) { d.subVectors(q, p); const l = d.length() || 1e-5; this.rope.setMatrixAt(n++, M4.compose(c.addVectors(p, q).multiplyScalar(.5), Q.setFromUnitVectors(z, d.divideScalar(l)), SC.set(r, r, l * 1.03))); } p = q; } } };
    for (const T of this.teams) { if (T.away) continue; const o = T.cart || T.animals[0]; if (hypot(o.x - cam.x, o.y - cam.y) > this.near) continue; for (const f of T.tied) { const l = f(T, this); if (l) string(l.points, l.sag ?? .08, l.r ?? .008); } } this.rope.count = n; this.rope.visible = n > 0; this.rope.instanceMatrix.needsUpdate = true;
  }
  set visible(v) { if (!this.on) return; for (const k of this.kinds.values()) for (const s of [...k.lod, ...Object.values(k.wear)]) s.o.visible = v && s.o.count > 0; for (const o of this.carts.meshes) o.visible = v && o.count > 0; this.rope.visible = v && this.rope.count > 0; }
}
/** for cities that draw shadows or the shade in corners from scenes of their own: the same animal or cart once more, in this material. It is filled together with the first */
export function twin(o, material) { const q = new THREE.InstancedMesh(o.geometry, material, 0); q.instanceMatrix = o.instanceMatrix; q.frustumCulled = false; q.matrixAutoUpdate = false; Object.defineProperty(q, 'count', { get: () => o.count, set() {} }); Object.defineProperty(q, 'visible', { get: () => o.visible, set() {} }); return q; }
/** which way its surface looks, for the shade in corners */
export const surface = depth => { const m = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending }); if (depth) { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '').replace('#include <defaultnormal_vertex>', '').replace('#include <normal_vertex>', ''); depth.onBeforeCompile(s); s.vertexShader = s.vertexShader.replace('#include <morphtarget_vertex>', 'vec3 objectNormal = normalize(mat3(now_) * normal);\n#include <defaultnormal_vertex>\n#include <normal_vertex>\n#include <morphtarget_vertex>'); }; m.customProgramCacheKey = () => depth.customProgramCacheKey() + 'n'; } return m; };
export { VEHICLES };
// ---- ropes: from what to what
export const nose = a => a.K.point(a, 'Head', NOSE[a.kind]);
export const hand = (p, s = 'R') => p.out?.m.A >= 0 && socketAt(p.sex, `${s} Hold`, p.x, p.y, p.z, p.turn, p.size, p.out.m);
/** person f holds animal a */
/** the reins of rider f on animal a */
export const reins = (f = 0, a = 0) => [1, -1].map(m => T => { const h = hand(T.folk[f], m > 0 ? 'L' : 'R'), b = T.animals[a], K = b.K; return h && { points: b.kind === 'horse' ? [K.point(b, 'Head', [.078 * m, -1.47, 1.60]), K.point(b, 'Neck3', [.185 * m, -.98, 1.76]), K.point(b, 'Neck1', [.150 * m, -.62, 1.80]), h] : b.kind === 'camel' ? [K.point(b, 'Head', [.055 * m, -1.60, 1.92]), K.point(b, 'Neck1', [.17 * m, -1.05, 1.62]), h] : [K.point(b, 'Head', [.055 * m, -.90, .96]), K.point(b, 'Neck1', [.10 * m, -.52, 1.14]), h], sag: .03, r: .006 }; });
export const led = (f = 0, a = 0, s = 'R') => T => { const h = hand(T.folk[f], s); return h && { points: [nose(T.animals[a]), h], sag: .1 }; };
/** animal b goes behind animal a, tied to its load */
export const behind = (a, b) => T => { const p = T.animals[a], q = { x: p.x - sin(p.turn) * .75 * p.size, y: p.y + cos(p.turn) * .75 * p.size }; return { points: [nose(T.animals[b]), V(q.x, q.y, p.z + (p.kind === 'camel' ? 1.75 : 1.0))], sag: .12 }; };
/** a point of the cart, where it is now */
export const onCart = (T, x, y, z) => V(x, y, z).applyMatrix4(place(M4, T.cart));
