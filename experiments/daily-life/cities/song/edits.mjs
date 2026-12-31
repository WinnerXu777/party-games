// What the living Song city changes in the files of experiments/song-dynasty and experiments/people. Those folders are only read: build.mjs and read-city.sh put these changes into the copy they work on.
import fs from 'node:fs'; import path from 'node:path'; import { change } from '../../kit-pack.mjs';
/** list: [old, new], or [first words, last words, new] for a longer piece, the last words included */
export const edit = (text, list, file) => { for (const l of list) { if (l.length === 2) { text = change(text, [l], file); continue; } const i = text.indexOf(l[0]), j = text.indexOf(l[1], i); if (i < 0 || j < 0 || text.indexOf(l[0], i + 1) >= 0) throw new Error(`${file} has changed, cannot find: ${l[0].slice(0, 60)}`); text = text.slice(0, i) + l[2] + text.slice(j + l[1].length); } return text; };

/** the last shelf at the back stood in front of the foot of the stair, so nobody could walk up */
const STAIRS = [['  herbs(w, d) {', '  herbs(w, d, o) {'], ["for (let x = -w + 1.2; x < w - 2.2; x += 2.1) thing('drugs'", "for (let x = -w + 1.2; x < w - (o.up ? 5.1 : 2.2); x += 2.1) thing('drugs'"], ['  books(w, d) {', '  books(w, d, o) {'], ["folk('scholar', [1.9, 2.4, 0]); for (let x = -w + 1.4; x < w - 1.5; x += 2.0)", "folk('scholar', [1.9, 2.4, 0]); for (let x = -w + (o.up ? 1.15 : 1.4); x < w - (o.up ? 5.1 : 1.5); x += 2.0)"]];

const LOOK = [
  ['const air = { uTime', 'export const air = { uTime'], ['const HAZE = `', 'export const HAZE = `'], ['// ---- the one surface material.', 'export { bounce };\n// ---- the one surface material.'],
  ["import { CELLS } from './kit.js';", "import { CELLS } from './kit.js';\nimport { CUT } from './cut.js';"],
  // the mirror only when water is in view
  ['if (!near) return; mirrorLevel', 'if (!near || CUT.mirror && !waterInView(inGarden)) return; mirrorLevel'],
  ['function reflect() {', `const sight = new THREE.Frustum(), sightM = new THREE.Matrix4(), bank = new THREE.Box3(), pool = new THREE.Sphere();
function waterInView(inGarden) { camera.updateMatrixWorld(); sight.setFromProjectionMatrix(sightM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); if (inGarden) { pool.copy(pond.geometry.boundingSphere || (pond.geometry.computeBoundingSphere(), pond.geometry.boundingSphere)); pool.center.add(pond.position); return sight.intersectsSphere(pool); } for (let a = -350; a < 350; a += 20) { bank.min.set(a, WATER - 0.1, 25.3); bank.max.set(a + 20, WATER + 0.1, 44.7); if (sight.intersectsBox(bank)) return true; } return false; }
function reflect() {`],
  // the sky last
  ['three.autoClear = true; three.setClearColor(0, 1);', 'three.autoClear = true; three.setClearColor(0, 1); dome.renderOrder = CUT.order ? 100 : -10; skyMat.depthTest = CUT.order; water.renderOrder = pond.renderOrder = CUT.order ? 95 : 0;'],
  ['three.setRenderTarget(pic); three.clear(); three.render(scene, camera);', 'three.setRenderTarget(pic); three.clear(); three.render(scene, camera); dome.renderOrder = -10; skyMat.depthTest = false;'],
  // the shade in corners on a quarter of the points
  ['px: { value: new THREE.Vector2() } };', 'px: { value: new THREE.Vector2() }, half_: { value: 0 }, small: { value: new THREE.Vector2() } }; const HALF = `uniform float half_; uniform vec2 small; vec2 snap_(vec2 q) { return half_ > 0.5 ? (floor(q / px + 0.01) + 0.5) * px : q; }`;'],
  ['uniform mat4 inv; uniform vec2 px; uniform float reach;', 'uniform mat4 inv; uniform vec2 px; uniform float reach; ${HALF}'],
  ['void main() { vec3 p = at(vUv); if (-p.z > 120.0) { gl_FragColor = vec4(1.0); return; } vec3 a = at(vUv + vec2(px.x, 0.0)) - p, b = p - at(vUv - vec2(px.x, 0.0)), c = at(vUv + vec2(0.0, px.y)) - p, d = p - at(vUv - vec2(0.0, px.y));', 'void main() { vec2 u_ = snap_(vUv); vec3 p = at(u_); if (-p.z > 120.0) { gl_FragColor = vec4(1.0); return; } vec3 a = at(u_ + vec2(px.x, 0.0)) - p, b = p - at(u_ - vec2(px.x, 0.0)), c = at(u_ + vec2(0.0, px.y)) - p, d = p - at(u_ - vec2(0.0, px.y));'],
  ['vec3 v = at(vUv + vec2(cos(g)', 'vec3 v = at(u_ + vec2(cos(g)'],
  ['uniform vec2 px, nearFar; float z(vec2 q) { float d = texture2D(depth, q).r;', 'uniform vec2 px, nearFar; ${HALF} float z(vec2 q) { float d = texture2D(depth, snap_(q)).r;'],
  ['vec2 q = vUv + vec2(i, j) * px; float k', 'vec2 q = vUv + vec2(i, j) * (half_ > 0.5 ? small : px); float k'],
  ['warm: { value: new THREE.Color(1, 1, 1) }, px: eyeU.px, uTime: time }', 'warm: { value: new THREE.Color(1, 1, 1) }, px: eyeU.px, half_: eyeU.half_, small: eyeU.small, depth: eyeU.depth, uTime: time }'],
  ['uniform vec3 warm; uniform vec2 px;\n', `uniform vec3 warm; uniform vec2 px; uniform highp sampler2D depth; \${HALF} float far_(vec2 q) { float d = texture2D(depth, snap_(q)).r; return 108.0 / (900.0 - d * 899.88); }
  float corner_(vec2 u) { if (half_ < 0.5) return texture2D(ao, u).r; vec2 g = u / small - 0.5, f = fract(g), b = (floor(g) + 0.5) * small; float c = far_(u), s = 0.0, w = 0.0; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1), q = b + o * small; float k = (mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) + 0.002) * (exp(-abs(far_(q) - c) / (0.03 * c + 0.02)) + 1e-5); s += texture2D(ao, q).r * k; w += k; } return s / w; }\n`],
  ['float a = texture2D(ao, vUv).r, b', 'float a = corner_(vUv), b'],
  ['aoRT.forEach(r => r.setSize(W, H));', 'corners();'],
  ['export function resize(w, h, scale = 1) {', 'export function corners() { const n = CUT.corners ? 2 : 1, a = Math.ceil(W / n), b = Math.ceil(H / n); eyeU.half_.value = n - 1; eyeU.small.value.set(1 / a, 1 / b); if (aoRT[0].width !== a || aoRT[0].height !== b) aoRT.forEach(r => r.setSize(a, b)); }\nexport function resize(w, h, scale = 1) {'],
  ['if (!phone) { eyeU.inv', 'if (!phone) { corners(); eyeU.inv'],
];

const STAGE = [
  ["import { mesh, plan, scene, camera, phone, three, water, pond, smoke, clock, world } from './look.js';", "import { mesh, plan, scene, camera, phone, three, water, pond, smoke, clock, world, sun, now } from './look.js';\nimport { CUT } from './cut.js';\nimport { STAND, DEEP, renew } from './hold.js';"],
  ['const shapes = g =>', `// ---- the shadow picture has two halves: the first 45 metres before the eye, and the rest as far as 170. What is shown casts into the near half, and only the first \`o.close\` of a list; the far half has its own lists, on a layer that is never shown
const deepEye = sun.shadow.getCamera(1); sun.shadow.camera.layers.enable(1);
const only = (o, far) => {
  const list = o.isInstancedMesh; o.layers.enable(far ? DEEP : STAND); const stop = far ? (cam) => cam !== deepEye : (cam) => cam === deepEye;
  o.onBeforeShadow = (r, q, c, cam) => { if (!CUT.shade || CUT.rest) return; if (list) { o.full = o.count; if (stop(cam)) o.count = 0; else if (!far) o.count = o.close ?? o.count; } else if (stop(cam) || o.shut) o.geometry.setDrawRange(0, 0); };
  o.onAfterShadow = () => { if (!CUT.shade || CUT.rest) return; if (list) o.count = o.full; else o.geometry.setDrawRange(0, Infinity); }; return o;
};
/** the same shape again, only for the far half */
const deep = (o, n) => { const q = n ? new THREE.InstancedMesh(o.geometry, o.material, n) : new THREE.Mesh(o.geometry, o.material); q.customDepthMaterial = o.customDepthMaterial; q.castShadow = true; q.layers.set(1); q.visible = false; q.name = 'far ' + (o.name || 'chunk'); if (n) { q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.count = 0; } return only(add(q), true); };
/** a wide piece without a place of its own (the city wall, the houses beyond) cut into squares, so that only what is in view is drawn, and what is far away in its simple form like every other house */
const SQUARE = 45, squares = s => {
  const m = mesh(s, false), g = m.geometry, P = g.attributes.position.array, I = g.index.array, by = new Map(); for (let t = 0; t < I.length; t += 3) { const x = (P[I[t] * 3] + P[I[t + 1] * 3] + P[I[t + 2] * 3]) / 3, y = (P[I[t] * 3 + 1] + P[I[t + 1] * 3 + 1] + P[I[t + 2] * 3 + 1]) / 3, k = Math.floor(x / SQUARE) + ',' + Math.floor(y / SQUARE); let l = by.get(k); if (!l) by.set(k, l = []); l.push(I[t], I[t + 1], I[t + 2]); }
  const out = new Map(); for (const [k, l] of by) { const q = new THREE.BufferGeometry(); for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); q.setIndex(new THREE.BufferAttribute(new I.constructor(l), 1)); const b = q.boundingBox = new THREE.Box3(), v = new THREE.Vector3(); for (const i of l) b.expandByPoint(v.fromArray(P, i * 3)); q.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(q, m.material); o.castShadow = o.receiveShadow = true; out.set(k, o); } return out;
};
const shapes = g =>`],
  ["else show(phone && c.name === 'beyond' ? collect(0, c.seed, c.make) : got, o.near);", "else if (!phone && (c.name === 'beyond' || c.name === 'wall')) { const near = squares(got.solid), far = squares(collect(0, c.seed, c.make).solid); for (const k of new Set([...near.keys(), ...far.keys()])) { const a = near.get(k), b = far.get(k), box = new THREE.Box3(); for (const q of [a, b]) if (q) { add(q); box.union(q.geometry.boundingBox); } chunks.push(ready_({ ...c, wide: true, box: [box.min.x, box.min.y, box.max.x, box.max.y], near: a ? [a] : [], far: b ? [b] : [] })); } tell(++done / all); await rest(); continue; } else show(phone && c.name === 'beyond' ? collect(0, c.seed, c.make) : got, o.near);"],
  ['chunks.push(o); tell(++done / all);', 'chunks.push(ready_(o)); tell(++done / all);'],
  ['export async function build(tell, rest) {', 'export const inside = { chunks, cells, kinds };\nconst ready_ = o => { for (const q of [...o.near, ...o.far]) { only(q, false); if (!q.geometry.boundingBox) q.geometry.computeBoundingBox(); } o.deep = (o.far.length ? o.far : o.near).map(q => deep(q)); return o; };\nexport async function build(tell, rest) {'],
  ['if (phone && TINY.test(name)) o.castShadow = false; return o; }));', 'if (phone && TINY.test(name)) o.castShadow = false; return only(o, false); })); k.deep = k.lod[k.lod[2].some(o => o.userData.leafy) ? 1 : 2].map(o => deep(o, k.list.length)); k.m = 0;'],
  // the brackets under the eaves are more than half a million triangles; from 24 and 75 metres on the simpler ones look the same (compared at 1920 points)
  ["p.name.startsWith('bracket') ? (phone ? 0.5 : 0.8)", "p.name.startsWith('bracket') ? (phone ? 0.5 : 0.55)"],
  ['export function lightCity(m) {', 'export function lightCity(m) {\n  CUT.rest = true; for (const c of chunks) c.deep.forEach(o => { o.visible = false; }); for (const k of kinds.values()) k.deep.forEach(o => { o.visible = false; });'],
  ['walk(0); last = null;\n}', 'walk(0); last = null; CUT.rest = false;\n}'],
  ['export function choose(force) {', '\n}\nexport function float()', `/** where the shadow of a ball can fall: into the view at all, near, far */
const fall = [false, false], p0 = new THREE.Vector3(), p1 = new THREE.Vector3(), from = new THREE.Vector3();
function falls(x, y, z, r, top) {
  const d = now.dir, s = Math.max(0, top - WATER) / Math.max(0.12, d.z); p0.set(x, z, -y); p1.set(x - d.x * s, z - d.z * s, -(y - d.y * s)); fall[0] = fall[1] = false; for (const q of view.planes) if (Math.max(q.distanceToPoint(p0), q.distanceToPoint(p1)) < -r - 1) return;
  const a = p0.sub(from).dot(way), b = p1.sub(from).dot(way); fall[0] = Math.min(a, b) - r < 48; fall[1] = Math.max(a, b) + r > 34 && Math.min(a, b) - r < 175;
}
const put = (o, i, p) => { const m = p.m, e = o.instanceMatrix.array, j = i * 16; for (let q = 0; q < 4; q++) { e[j + q * 4] = m[q * 3]; e[j + q * 4 + 1] = m[q * 3 + 1]; e[j + q * 4 + 2] = m[q * 3 + 2]; e[j + q * 4 + 3] = q === 3 ? 1 : 0; } }, inView = [];
/** what is shown in which form, for where the visitor is. The work is spread over some pictures, so that none of them comes late; at once when forced, or when the visitor has turned or gone too far for what was chosen */
const WAIT = 1; let run = null; export function choose(force) {
  if (force || last && CUT.spread && (camera.getWorldDirection(way).dot(last[3]) < 0.994 || Math.hypot(last[0] - camera.position.x, last[1] + camera.position.z, last[2] - camera.position.y) > 2)) { last = null; run = null; for (const _ of choosing()); return true; }
  run ||= choosing(); const t = performance.now(); for (;;) { const q = run.next(); if (q.done) { run = null; return true; } if (q.value === WAIT || CUT.spread && performance.now() - t > 0.8) return false; }
}
function* choosing() {
  camera.updateMatrixWorld(); while (last && Math.hypot(last[0] - camera.position.x, last[1] + camera.position.z, last[2] - camera.position.y) < 0.7 && camera.getWorldDirection(way).dot(last[3]) > 0.9985) yield WAIT; const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y; camera.updateMatrixWorld(); camera.getWorldDirection(way); last = [cx, cy, cz, way.clone()]; from.copy(camera.position);
  eye.copy(camera, false); eye.fov = Math.min(120, camera.fov + 14); eye.updateProjectionMatrix(); view.setFromProjectionMatrix(pv.multiplyMatrices(eye.projectionMatrix, camera.matrixWorldInverse));
  for (const c of chunks) {
    if (c.box) { const [a, b, d, e] = c.box, l = Math.hypot(Math.max(a - cx, 0, cx - d), Math.max(b - cy, 0, cy - e), Math.max(0, cz - 14)), near = c.wide && !CUT.wide || l < CLOSE * detail + (c.on ? 2 : 0); c.on = near; c.near.forEach(o => { o.visible = near; if (c.wide) o.frustumCulled = CUT.wide; o.renderOrder = CUT.order ? Math.round(l / 5) : 0; }); c.far.forEach(o => { o.visible = !near; o.renderOrder = CUT.order ? Math.round(l / 5) : 0; }); }
    else c.near.forEach(o => { o.renderOrder = CUT.order ? 90 : 0; });
    if (!CUT.shade) { c.deep.forEach(o => { o.visible = false; }); continue; }
    let far = false; for (const o of c.on === false ? c.far : c.near) { const { min, max } = o.geometry.boundingBox; falls((min.x + max.x) / 2, (min.y + max.y) / 2, (min.z + max.z) / 2, Math.hypot(max.x - min.x, max.y - min.y, max.z - min.z) / 2, max.z); o.shut = !fall[0]; o.shut ? o.layers.disable(STAND) : o.layers.enable(STAND); far ||= fall[1]; } c.deep.forEach(o => { o.visible = far; });
  }
  for (const k of kinds.values()) { k.n = [0, 0, 0]; k.m = 0; } inView.length = 0; yield;
  for (const c of cells.values()) {
    const l = Math.hypot(c.x - cx, c.y - cy), r = CELL * 0.75 + (c.hi - c.lo) / 2 + 3; if (l > ALWAYS) { ball.center.set(c.x, (c.lo + c.hi) / 2, -c.y); ball.radius = r; if (!view.intersectsSphere(ball)) continue; }
    c.l = l; c.close = c.deep = true; if (CUT.shade) { falls(c.x, c.y, (c.lo + c.hi) / 2, r, c.hi); c.close = fall[0]; c.deep = fall[1]; } inView.push(c);
  }
  if (CUT.order) inView.sort((a, b) => a.l - b.l); yield; let many = 0;
  // first those that cast into the near half, then the others
  for (const close of [true, false]) {
    for (const c of inView) if (c.close === close) for (const p of c.items) { const k = p.k, a = k.a, near = a.near * k.trim * detail, l = Math.hypot(p.m[9] - cx, p.m[10] - cy, p.m[11] - cz); if (l > a.reach * (a.reach < 180 ? REACH : 1)) continue; const f = l < NEAR * near ? 0 : l < MID * near ? 1 : 2, i = k.n[f]++; for (const o of k.lod[f]) set(o, i, p); if (CUT.shade && c.deep) { const j = k.m++; for (const o of k.deep) put(o, j, p); } if (++many % 24 === 0) yield; }
    if (close) for (const k of kinds.values()) k.c = [...k.n];
  }
  for (const k of kinds.values()) { if (++many % 6 === 0) yield; k.lod.forEach((l, f) => l.forEach(o => { o.close = k.c[f]; o.close ? o.layers.enable(STAND) : o.layers.disable(STAND); send(o, k.n[f]); o.renderOrder = CUT.order ? [1, 7, 16][f] : 0; })); for (const o of k.deep) { o.count = k.m; o.visible = k.m > 0; if (k.m) { o.instanceMatrix.clearUpdateRanges(); o.instanceMatrix.addUpdateRange(0, k.m * 16); o.instanceMatrix.needsUpdate = true; } } } renew();
}
export function float()`],
];

const PAGE = [
  // nobody stands in the visitor's face on arrival: the nearest spot with some room before the eyes
  ['async function go(i) {', `function roomy() {
  const f = [Math.sin(yaw), Math.cos(yaw)], tight = (a, b) => { let t = 0; for (const p of everyone) { if (p.x === undefined || p.inside || p.away || Math.abs(p.z - z) > 1.6) continue; const u = p.x - a, v = p.y - b, l = Math.hypot(u, v); if (l < 1.3) t = Math.max(t, 2 - l); else if (l < 3.6 && (u * f[0] + v * f[1]) / l > 0.8) t = Math.max(t, 1 - l / 4); } return t; };
  let best = [tight(x, y), x, y]; for (let r = 0.5; r <= 3 && best[0] > 0; r += 0.5) for (let k = 0; k < 16; k++) { const c = Math.cos(k / 16 * 6.2832), s = Math.sin(k / 16 * 6.2832); let ok = true; for (let q = 0.25; q <= r + 0.01 && ok; q += 0.25) { const g = groundAt(x + c * q, y + s * q, z); ok = Math.abs(g - z) < 0.3 && free(x + c * q, y + s * q, g, 0.35); } if (!ok) continue; const t = tight(x + c * r, y + s * r); if (t < best[0]) best = [t, x + c * r, y + s * r]; }
  if (best[1] === x && best[2] === y) return; x = best[1]; y = best[2]; z = foot = groundAt(x, y, z); aim(); choose(true);
}
addEventListener('people', () => { if (!fly) roomy(); });
async function go(i) {`],
  ['aim(); choose(true); blink();\n', 'aim(); if (!fly) roomy(); choose(true); blink();\n'],
  ['await mood(name); lightCity(now); choose(true); dirty = true; }', 'await mood(name); lightCity(now); choose(true); if (ready && !fly) roomy(); dirty = true; }'],
  ['let last = 0, slow = 0, seen = 0, count = 0;', "let last = 0, slow = 0, seen = 0, count = 0; export const own = { held: false };       // held: the speed test draws the pictures itself"],
  ['last = t; if (document.hidden) return;', 'last = t; if (document.hidden || own.held) return;'],
];

/** the parked carts and their oxen are drawn by traffic.js; here only the room they take. One stood where carts now drive to the river road */
const TOWN = [
  ['const ox = (x, y, t) => {', 'export const PARKED = [], parked = (x, y, t) => { if (!PARKED.some(p => p[0] === x && p[1] === y)) PARKED.push([x, y, t]); const c = Math.abs(cos(t)), s = Math.abs(sin(t)), w = 0.95 * c + 1.15 * s, d = 0.95 * s + 1.15 * c; stop(x - w, y - d, x + w, y + d); ox(x, y, t); };\nconst ox = (x, y, t) => {'], [" folk('ox', [a, b, 0], t);", ''],
  ["solid('cart', 13, -17.6, 2, 3, { turn: 1.2 }); ox(13, -17.6, 1.2); solid('cart', -21, -20.2, 2, 3, { turn: -1.75 }); ox(-21, -20.2, -1.75);", 'parked(14.6, -21.7, 1.5); parked(-20.4, -20.9, -1.62);'], ["solid('cart', -3.6, 62.5, 2.1, 3.2, { turn: 0.15 }); ox(-3.6, 62.5, 0.15);", 'parked(-4.3, 62.5, 0.06);'], ["solid('cart', 6.6, -54.4, 2.1, 3.2, { turn: 2.6 }); ox(6.6, -54.4, 2.6);", 'parked(6.6, -54.4, 2.6);'],
  // the willows before the shops, cut back on the side of the houses
  ["tree('willow' + (1 + (y / 6 | 0) % 3), s * 6.9, y + s, U(0.74, 0.88));", "{ const size = U(0.74, 0.88); put('streetWillow' + (1 + (y / 6 | 0) % 3), [s * 6.9, y + s, 0], { turn: (s > 0 ? 0 : PI) + 0.08 * (U(0, TAU) - PI), size }); stop(s * 6.9 - 0.35, y + s - 0.35, s * 6.9 + 0.35, y + s + 0.35); }"],
  ["tree('blossom2', -52.2, 79.6, 1.0);", "tree('blossom2', -52.2, 79.6, 0.76);"],
];
/** a willow that a house stands beside: no twig reaches farther than 1.2 m to that side (+x) */
const PARTS = [
  ['const willow = seed => () => { reseed(seed);', 'const willow = (seed, side = 0) => () => { const cut = p => side && p[0] > 0 ? [side * (1 - Math.exp(-p[0] / side)), p[1], p[2]] : p; reseed(seed);'],
  ["trunk([add(top, [0, 0, -0.2]), mid, end, far], 0.11, 0.02, '#5f5344', { sides: 5 });", "trunk([add(top, [0, 0, -0.2]), mid, end, far].map(cut), 0.11, 0.02, '#5f5344', { sides: 5 });"],
  ['return [x0 + out[0] * bow + (u - 0.5) * w * cos(tw), y0 + out[1] * bow + (u - 0.5) * w * sin(tw), z0 + 0.12 * sin(d * PI) - d * L]; }', 'return cut([x0 + out[0] * bow + (u - 0.5) * w * cos(tw), y0 + out[1] * bow + (u - 0.5) * w * sin(tw), z0 + 0.12 * sin(d * PI) - d * L]); }'],
  ["for (const i of [1, 2, 3]) atom('willow' + i, willow(40 + i * 7), { reach: 600, near: 1.3 });", "for (const i of [1, 2, 3]) { atom('willow' + i, willow(40 + i * 7), { reach: 600, near: 1.3 }); atom('streetWillow' + i, willow(40 + i * 7, 1.2), { reach: 600, near: 1.3 }); }"],
];
export const CITY = { 'buildings.js': STAIRS, 'city.js': TOWN, 'parts.js': PARTS, 'look.js': LOOK, 'stage.js': STAGE, 'page.js': PAGE };

/** experiments/people/people.js: of cloth over cloth the outer one is seen, also from far away where the shapes are simple and the few millimetres between them get lost; and in every list the people near enough for the near half of the shadow picture come first */
export const PEOPLE = [
  ['for (const p of this.people) { if (p.hidden) continue; const w', 'for (const late of [false, true]) { if (late) for (const m of all) m.close = m.n; for (const p of this.people) { if (p.hidden) continue; const w'],
  ['* zoom, K = this.kinds[p.kind].near;', '* zoom; if (d > 58 !== late) continue; const K = this.kinds[p.kind].near;'],
  ['\n    for (const m of all) m.end();', ' }\n    for (const m of all) m.end(); for (const m of this.deep.values()) m.end();'],
  ['K[d < this.far[0] ? 0 : d < this.far[1] ? 1 : 2].put(p.data); this[', "const n_ = d < this.far[0] ? 0 : d < this.far[1] ? 1 : 2; K[n_].put(p.data); if (n_ === 2 && d > 40) { this.deep.get(K[2])?.put(p.data); this.deep.get(this['far' + p.sex])?.put(p.data); } this["],
  ['for (const m of all) m.start();', 'for (const m of all) m.start(); this.deep ||= new Map(); for (const m of this.deep.values()) m.start();'],
  ['  update(camera) {', `  /** lists of their own for those who are far away, to cast into the far half of the shadow picture */
  farShade() { this.deep = new Map([this.farM, this.farF, ...Object.values(this.kinds).map(k => k.near[2])].map(m => { const q = new Many(m.geometry, m.material, m.customDepthMaterial, m.most, !!m.geometry.attributes.iFace); q.layers.set(1); q.visible = false; q.name = 'far people'; this.add(q); return [m, q]; })); return [...this.deep.values()]; }
  update(camera) {`],
];

if (process.argv[1]?.endsWith('edits.mjs')) { const [from, to] = process.argv.slice(2); for (const n of fs.readdirSync(from).filter(n => n.endsWith('.js'))) { const t = fs.readFileSync(path.join(from, n), 'utf8'); fs.writeFileSync(path.join(to, n), n === 'buildings.js' ? edit(t, STAIRS, n) : n === 'city.js' ? edit(t, TOWN, n) : n === 'parts.js' ? edit(t, PARTS, n) : t); } fs.cpSync(path.join(from, 'art'), path.join(to, 'art'), { recursive: true }); }
