// What grows: trees made of limbs and sprays of leaves, reeds, millet, and grass that is laid out around the walker.
import * as THREE from 'three';
import { collect } from '../canal-street/kit.js';
import { limb, mesh, isFine as fine, rnd, U, mix, clamp, wob } from './kit.js';
import { M, shape, scene, phone, unmirrored, shadeOf } from './look.js';
import { height, cover, WATER, stream } from './ground.js';
import { CANAL, POND } from './plan.js';
const { sin, cos, PI, hypot } = Math, PICK = { broad: [0, 0], willow: [0.5, 0], grass: [0, 0.5], reed: [0.5, 0.5] }, unit = v => { const l = hypot(...v) || 1; return v.map(q => q / l); };
/** one card with a spray. at: its foot or its middle; up: where it grows to; n: how the light meets it */
function spray(kind, at, w, h, yaw, tilt, n, tint, open, foot = 0) {
  const m = mesh(kind === 'broad' || kind === 'willow' ? 'leaf' : 'blade'), [u0, v0] = PICK[kind], e = 0.006, X = [cos(yaw), sin(yaw), 0], Y = [-sin(yaw) * sin(tilt), cos(yaw) * sin(tilt), cos(tilt)], c = [], flip = rnd() < 0.5;
  for (const [a, b] of [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]]) c.push(m.point(at.map((v, i) => v + X[i] * a * w + Y[i] * (b - foot) * h), n, u0 + e + ((flip ? -a : a) + 0.5) * (0.5 - 2 * e), v0 + 0.5 - e - b * (0.5 - 2 * e), tint, open)); m.face(c[0], c[1], c[2]); m.face(c[0], c[2], c[3]);
}
let bare_ = false;   // no twigs: a tree far away
function tree({ high = 8, wide = 3.6, trunk = 0.24, bare = 0.32, sprays = 420, tint = [1, 1, 1], lean = 0.6, big = 1.5, kind = 'broad' } = {}) {
  const top = [U(-lean, lean), U(-lean, lean), high * 0.62], T = t => [top[0] * t * t + 0.18 * sin(t * 5), top[1] * t * t + 0.15 * sin(t * 4 + 1), top[2] * t]; limb('bark', [0, 0.25, 0.5, 0.75, 1].map(T), t => trunk * (1.55 * (1 - t) ** 4 + 1 - 0.62 * t), { sides: fine() ? 11 : 10, rows: 14 }); const tips = [], C = [top[0] * 0.8, top[1] * 0.8, high * (kind === 'willow' ? 0.66 : 0.63)];
  for (let i = 0; i < 8; i++) { const s = mix(bare / 0.62, 1, (i + 0.4) / 8), a = i * 2.4 + U(-0.4, 0.4), p = T(Math.min(1, s)), l = wide * U(0.72, 1.05) * (1 - 0.35 * s * s), rise = high * U(0.13, 0.30) * (0.5 + s), q = [p[0] + cos(a) * l, p[1] + sin(a) * l, p[2] + rise], mid = p.map((v, k) => mix(v, q[k], 0.5) + (k === 2 ? 0.12 * l : U(-0.2, 0.2))); limb('bark', [p, mid, q], t => trunk * 0.46 * (1 - 0.78 * t), { sides: fine() ? 7 : 6, rows: fine() ? 7 : 4, cap: false }); tips.push(q);
    for (let j = 0; j < 4; j++) { if (!fine() && (phone || bare_ || j > 1)) { tips.push(q.map((v, k) => v + U(-1, 1) * l * 0.35 * (k < 2 ? 1 : 0.6))); continue; } const f = U(0.35, 0.95), b = a + U(-1.1, 1.1), r = p.map((v, k) => mix(v, q[k], f)), e = [r[0] + cos(b) * l * 0.42, r[1] + sin(b) * l * 0.42, r[2] + high * U(0.03, 0.17)]; limb('bark', [r, r.map((v, k) => mix(v, e[k], 0.5) + (k === 2 ? 0.1 : 0)), e], t => trunk * 0.17 * (1 - 0.7 * t), { sides: 5, rows: 4 }); tips.push(e); } } tips.push([top[0], top[1], high * 0.84]);
  for (let i = 0; i < sprays; i++) { const o = tips[Math.floor(rnd() * tips.length)], g = () => (rnd() + rnd() + rnd() - 1.5) * 1.15; 
    if (kind === 'willow') { const p = [o[0] + g() * 0.9, o[1] + g() * 0.9, o[2] + g() * 0.5 + 0.3], d = unit([p[0] - C[0], p[1] - C[1], 0.5]), l = Math.min(U(1.4, 3.8), p[2] - 0.7), k = U(0.75, 1.15); if (i % 5 < 2) { const q = p.map((v, j) => v + (j === 2 ? U(0, 0.5) : 0)); spray('broad', q, U(0.8, 1.2), U(0.8, 1.2), U(0, 6.28), U(-1.2, 1.2), unit([d[0], d[1], 1]), tint.map(v => v * k * 0.8), 0.9, 0.5); continue; } spray('willow', p, U(0.55, 0.95) * (fine() ? 1 : 1.7), l, Math.atan2(d[1], d[0]) + PI / 2 + U(-0.8, 0.8), U(-0.1, 0.1), unit([d[0], d[1], 0.45]), tint.map(v => v * k), 0.55 + 0.45 * rnd(), 1); }
    else { const p = [o[0] + g() * 1.1, o[1] + g() * 1.1, o[2] + g() * 0.85], d = [p[0] - C[0], p[1] - C[1], (p[2] - C[2]) * 1.25], r = hypot(...d) / wide, n = unit([d[0] + U(-0.5, 0.5), d[1] + U(-0.5, 0.5), d[2] + 0.55 * wide * 0.5]), k = U(0.78, 1.15) * mix(0.72, 1.08, clamp(r, 0, 1)); spray('broad', p, big * U(0.75, 1.1), big * U(0.75, 1.1), U(0, 6.28), U(-1.1, 1.1), n, tint.map(v => v * k), clamp(0.28 + 0.72 * r * mix(0.75, 1, p[2] / high), 0.25, 1), 0.5); } }
}
const KINDS = [
  { seed: 11, near: { high: 9, wide: 3.7, sprays: 560, tint: [0.92, 1.0, 0.86] }, r: 5 }, { seed: 12, near: { high: 7, wide: 3.0, sprays: 430, trunk: 0.19, tint: [1.12, 1.08, 0.72], lean: 1.1 }, r: 4 }, { seed: 13, near: { high: 11.5, wide: 4.4, sprays: 700, trunk: 0.34, tint: [0.78, 0.90, 0.78], big: 1.7 }, r: 6 },
  { seed: 14, near: { high: 8.5, wide: 3.4, sprays: 520, trunk: 0.32, tint: [1.12, 1.18, 0.85], kind: 'willow', bare: 0.36 }, r: 5 }, { seed: 15, near: { high: 2.2, wide: 1.1, sprays: 120, trunk: 0.05, bare: 0.1, tint: [0.95, 1, 0.75], big: 0.95 }, r: 1.6 }
];
const REACH = phone ? [22, 22] : [48, 105], DEEP = 190; let woods = [], lastAt = [1e9, 0], lastView = null; const at = [], O = new THREE.Object3D(), yes = () => true, no = () => false;
/** list: [x, y, kind, size]. Every kind in three finenesses, and once more for the far shadows, where trees behind the eye count too */
export function plant(list) {
  for (const [x, y, k, s = 1, z = null] of list) { const t = { x, y, z: z ?? height(x, y) - 0.05, k, s, a: (x * 12.9 + y * 7.7) % 6.28, c: 0.86 + 0.28 * Math.abs(sin(x * 3.1 + y * 5.3)) }; O.position.set(t.x, t.z, -t.y); O.rotation.y = t.a; O.scale.setScalar(t.s); O.updateMatrix(); t.m = O.matrix.toArray(); t.tone = [t.c * (0.96 + 0.1 * sin(t.a * 9)), t.c, t.c * 0.95]; t.r = KINDS[k].near.high * s * 0.75; at.push(t); }
  woods = KINDS.map((K, k) => { const mine = at.filter(t => t.k === k), one = (f, shade) => { bare_ = f > 1; const made = collect(f === 0, K.seed, () => tree(f === 0 ? K.near : { ...K.near, sprays: Math.round(K.near.sprays * [1, 0.45, 0.20][f]), big: (K.near.big || 1.5) * [1, 1.3, 1.75][f] })), out = []; bare_ = false;
    for (const [m, s] of Object.entries(made.shapes)) if (s.f.length) { const o = new THREE.InstancedMesh(shape(s, true), M[m], Math.max(1, mine.length)); o.name = 'tree ' + m; o.setColorAt(0, new THREE.Color(1, 1, 1)); o.frustumCulled = false; o.castShadow = f === 0 || !!shade; o.receiveShadow = true; o.count = 0; if (shade) shadeOf(o, no, yes, true); else if (f === 0) shadeOf(o, yes, no); scene.add(o); out.push(o); } return out; }; return { mine, lod: [one(0), one(1), one(2)], deep: k === 4 || phone ? [] : one(2, true) }; }); lastAt = [1e9, 0]; lastView = null;
}
const col = new THREE.Color();
const put = (o, i, t) => { o.instanceMatrix.array.set(t.m, i * 16); o.instanceColor.array.set(t.tone, i * 3); }, send = (o, n) => { o.count = n; o.visible = n > 0; o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = true; };
export function growAround(x, y) {
  if (hypot(x - lastAt[0], y - lastAt[1]) < 5) return; lastAt = [x, y]; lastView = null;
  for (const w of woods) if (w.deep.length) { let n = 0; for (const t of w.mine) if (hypot(t.x - x, t.y - y) < DEEP) { for (const o of w.deep) put(o, n, t); n++; } w.deep.forEach(o => send(o, n)); }
  lawn(x, y);
}
/** which trees are drawn, and how finely: all close by, for their shadows, and those before the eye */
export function treesSeen(x, y, yaw, pitch, wide) {
  if (lastView && hypot(x - lastView[0], y - lastView[1]) < 2.5 && Math.abs(sin((yaw - lastView[2]) / 2)) < 0.05 && Math.abs(pitch - lastView[3]) < 0.1) return; lastView = [x, y, yaw, pitch]; const all = Math.abs(pitch) > 0.45, c = Math.cos(Math.min(3.1, wide / 2 + 0.16)), fx = sin(yaw), fy = cos(yaw);
  for (const w of woods) { const n = [0, 0, 0]; for (const t of w.mine) { const dx = t.x - x, dy = t.y - y, d = hypot(dx, dy); if (!all && d > REACH[0] && (dx * fx + dy * fy + t.r) / d < c) continue; const f = d < REACH[0] ? 0 : d < REACH[1] ? 1 : 2, i = n[f]++; for (const o of w.lod[f]) put(o, i, t); } w.lod.forEach((l, f) => l.forEach(o => send(o, n[f]))); }
}
// ---- grass: tufts in a ring around the walker, always the same ones at the same spot
const many = phone ? 2600 : 26000, field = phone ? 17 : 50; let grass = null;
function tuft(kind, w, h, cards, tint) { return collect(true, 5, () => { for (let i = 0; i < cards; i++) spray(kind, [U(-0.08, 0.08), U(-0.08, 0.08), -0.03], w, h, i * PI / cards + U(-0.2, 0.2), U(-0.12, 0.12), [0, 0, 1], tint, 1); }).shapes.blade; }
const hash = (i, j, k) => { const v = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
function lawn(x, y) {
  grass ||= (() => { const o = new THREE.InstancedMesh(shape(tuft('grass', 0.62, 0.40, 2, [1.0, 1.0, 0.8]), true), M.blade, many); o.setColorAt(0, col); o.receiveShadow = true; o.castShadow = false; o.frustumCulled = false; scene.add(o); unmirrored.push(o); return o; })(); let n = 0; const c = 0.42, R = Math.ceil(field / c), ci = Math.round(x / c), cj = Math.round(y / c);
  for (let r = 0; r <= R && n < many; r++) for (let i = -r; i <= r && n < many; i++) for (const j of Math.abs(i) === r ? Array.from({ length: 2 * r + 1 }, (_, k) => k - r) : [-r, r]) { if (n >= many) break; if (i * i + j * j > R * R) continue; const a = ci + i, b = cj + j, h = hash(a, b, 1), px = (a + hash(a, b, 2) - 0.5) * c, py = (b + hash(a, b, 3) - 0.5) * c, g = cover(px, py); if (g[0] < 0.50 + 0.28 * h || hash(a, b, 4) > 0.72 || busy(px, py)) continue; const f = 1 - 0.75 * Math.max(0, r / R - 0.6) / 0.4, s = (0.45 + 0.75 * hash(a, b, 5) + 0.5 * wob(px, py, 2, 5)) * f; O.position.set(px, height(px, py) - 0.02, -py); O.rotation.y = h * 40; O.scale.set(0.9, Math.max(0.3, s), 0.9); O.updateMatrix(); grass.setMatrixAt(n, O.matrix); const d = hash(a, b, 6); col.setRGB(0.62 + 0.5 * d, 0.74 + 0.22 * d, 0.55 + 0.1 * d); grass.setColorAt(n, col); n++; }
  grass.count = n; grass.instanceMatrix.needsUpdate = true; grass.instanceColor.needsUpdate = true;
}
let busy = () => false; export const keepFree = f => { busy = f; };
// ---- reeds along the water and millet in the fields beyond
export function shore() {
  const put = (kind, w, h, list, cards, shadow) => { const o = new THREE.InstancedMesh(shape(tuft(kind, w, h, cards, [1, 1, 0.9]), true), M.blade, list.length); list.forEach(([x, y, z, s], i) => { O.position.set(x, z, -y); O.rotation.y = i * 2.4; O.scale.set(s, s, s); O.updateMatrix(); o.setMatrixAt(i, O.matrix); const d = hash(i, 3, 1); col.setRGB(0.8 + 0.4 * d, 0.85 + 0.25 * d, 0.8); o.setColorAt(i, col); }); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; if (shadow) shadeOf(o, yes, no); scene.add(o); };
  const reeds = [], n = phone ? 700 : 2600; for (let i = 0; i < n * 5 && reeds.length < n; i++) { const x = (hash(i, 1, 1) * 2 - 1) ** 3 * 190, s = hash(i, 1, 2) < 0.5 ? -1 : 1, y = stream(x) + s * mix(13.5, 19.5, hash(i, 1, 3)); if (Math.abs(x) < 4.5 || wob(x, y, 4, 7) < -0.12 || (s > 0 && x > -26 && x < -8) || (s > 0 && x > 9 && x < 24)) continue; const z = height(x, y); if (z > -0.7 || z < WATER - 0.85) continue; reeds.push([x, y, z - 0.05, 0.75 + 0.6 * hash(i, 1, 4)]); } for (let i = 0; i < (phone ? 120 : 420); i++) { const y = -40 + 142 * hash(i, 2, 1), s = hash(i, 2, 2) < 0.5 ? -1 : 1, x = CANAL.x(y) + s * mix(2.6, 4.6, hash(i, 2, 3)); if (wob(x, y, 4, 6) < 0.05 || Math.abs(y - 14) < 5 || Math.abs(y - 56) < 2 || [26, 47, 73, 38, -14].some(q => Math.abs(y - q) < 2)) continue; const z = height(x, y); if (z > -0.9 || z < WATER - 0.8) continue; reeds.push([x, y, z - 0.05, 0.6 + 0.5 * hash(i, 2, 4)]); } for (let i = 0; i < (phone ? 60 : 170); i++) { const a = 6.283 * hash(i, 5, 1), x = POND.x + POND.a * Math.cos(a) * mix(0.86, 1.04, hash(i, 5, 2)), y = POND.y + POND.b * Math.sin(a) * mix(0.86, 1.04, hash(i, 5, 3)); if (wob(x, y, 4, 5) < 0.1 || Math.abs(x - POND.x + 1.2) < 2 && y < POND.y) continue; const z = height(x, y); if (z > -1.1 || z < WATER - 0.7) continue; reeds.push([x, y, z - 0.05, 0.5 + 0.35 * hash(i, 5, 4)]); }
  put('reed', 1.5, 2.3, reeds, 2, !phone);
  const ears = []; for (const [x0, x1, y0, y1] of [[-44, -14, -114, -104.6], [18, 62, -128, -103], [68, 104, -127, -106], [-96, -50, -119, -105.6]]) for (let y = y0; y < y1; y += phone ? 1.7 : 1.15) for (let x = x0; x < x1; x += phone ? 1.5 : 0.95) ears.push([x + 0.3 * hash(x, y, 1), y + 0.15 * hash(x, y, 2), height(x, y) - 0.05, 0.42 + 0.14 * hash(x, y, 3)]); put('reed', 1.9, 2.6, ears, 2, false);
}
