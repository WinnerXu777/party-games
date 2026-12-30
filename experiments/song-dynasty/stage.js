// Puts the city on the stage: builds every chunk twice (near and far), keeps the small parts in lists by place,
// and shows only what the eye can use.
import * as THREE from 'three';
import { atoms, collect } from './kit.js';
import './parts.js';
import { CHUNKS, BOATS, SMOKES, boatMake, BANK, POND, pondEdge, PONDZ, WATER } from './city.js';
import { mesh, plan, scene, camera, phone, three, water, pond, smoke, clock, world } from './look.js';
import { gather, walk, hide } from './crowd.js';
import { seeSky, seeLamps } from './light.js';

export const walls = [], floors = [], lamps = [], boats = [], facts = {};
const staying = [], chunks = [], kinds = new Map(), cells = new Map(), CELL = 14;
const NEAR = phone ? 15 : 45, MID = phone ? 42 : 140, REACH = phone ? 0.62 : 1.8, CLOSE = phone ? 22 : 75, ALWAYS = phone ? 24 : 50;
const TINY = /^(bracket|eaveTile|rafter|beast|bell|petals|pad|grass|bowl|bun|silkBall)/;                          // too small for a shadow of their own
const add = (o, to = plan) => { o.matrixAutoUpdate = false; o.updateMatrix(); to.add(o); o.updateMatrixWorld(true); return o; };
const shapes = g => [[g.solid, false], [g.leafy, true]].filter(([s]) => s.f.length);

function place(placed) {
  for (const p of placed) {
    let k = kinds.get(p.name); if (!k) kinds.set(p.name, k = { trim: p.name.startsWith('bracket') ? (phone ? 0.5 : 0.8) : 1, a: atoms.get(p.name), list: [], lod: [], n: [0, 0, 0] }); k.list.push(p); p.k = k;
    const i = Math.floor(p.m[9] / CELL), j = Math.floor(p.m[10] / CELL), key = i + ',' + j; let c = cells.get(key); if (!c) cells.set(key, c = { x: (i + 0.5) * CELL, y: (j + 0.5) * CELL, lo: 0, hi: 0, items: [] });
    c.items.push(p); c.hi = Math.max(c.hi, p.m[11] + 3); c.lo = Math.min(c.lo, p.m[11]);
  }
}
const set = (o, i, p) => { const m = p.m, e = o.instanceMatrix.array, j = i * 16; e[j] = m[0]; e[j + 1] = m[1]; e[j + 2] = m[2]; e[j + 3] = 0; e[j + 4] = m[3]; e[j + 5] = m[4]; e[j + 6] = m[5]; e[j + 7] = 0; e[j + 8] = m[6]; e[j + 9] = m[7]; e[j + 10] = m[8]; e[j + 11] = 0; e[j + 12] = m[9]; e[j + 13] = m[10]; e[j + 14] = m[11]; e[j + 15] = 1; const w = o.geometry.attributes.own.array, q = i * 4, c = p.c; w[q] = c[0]; w[q + 1] = c[1]; w[q + 2] = c[2]; w[q + 3] = c[3]; };
const send = (o, n) => { o.count = n; o.visible = n > 0; if (!n) return; for (const [b, w] of [[o.instanceMatrix, 16], [o.geometry.attributes.own, 4]]) { b.clearUpdateRanges(); b.addUpdateRange(0, n * w); b.needsUpdate = true; } };

export async function build(tell, rest) {
  const t0 = performance.now(), all = CHUNKS.length + 8; let done = 0;
  for (const c of CHUNKS) {
    const o = { ...c, near: [], far: [] }, got = collect(2, c.seed, c.make); walls.push(...got.walls); floors.push(...got.floors); lamps.push(...got.lamps); staying.push(...got.people); place(got.placed);
    const show = (g, to) => { for (const [s, l] of shapes(g)) to.push(add(mesh(s, l))); };
    if (c.box) { show(got, o.near); show(collect(0, c.seed, c.make), o.far); } else show(phone && c.name === 'beyond' ? collect(0, c.seed, c.make) : got, o.near);
    chunks.push(o); tell(++done / all); await rest();
  }
  for (const b of BOATS) {
    const g = new THREE.Group(); for (const [s, l] of shapes(collect(1, 5, boatMake(b), true))) g.add(mesh(s, l)); g.position.set(b.at[0], b.at[1], WATER); g.rotation.z = b.turn; plan.add(g); boats.push({ g, b });
    if (!b.drift) lamps.push({ at: [b.at[0], b.at[1], WATER + 2.2], power: 1.1, warm: [1, 0.56, 0.22], far: 7 });
  }
  let i = 0; for (const [name, k] of kinds) { k.lod = [2, 1, 0].map(f => shapes(collect(f, k.a.seed, k.a.make, true)).map(([s, l]) => { const o = add(mesh(s, l, k.list.length)); o.name = name + f; if (phone && TINY.test(name)) o.castShadow = false; return o; })); if (++i % 12 === 0) { tell(Math.min(1, (done + i / 14) / all)); await rest(); } }
  const n = 96, edge = new THREE.Shape(Array.from({ length: n }, (_, i) => { const g = i / n * 2 * Math.PI, r = pondEdge(g) - 0.15; return new THREE.Vector2(r * Math.cos(g), r * Math.sin(g)); })); pond.geometry = new THREE.ShapeGeometry(edge).rotateX(-Math.PI / 2); pond.position.copy(world(POND[0], POND[1], PONDZ)); pond.visible = true;
  smoke(SMOKES); for (const w of walls) index(w, wallCells); for (const f of floors) index(f, floorCells);
  facts.people = gather(staying, boats, free, groundAt); facts.ms = Math.round(performance.now() - t0); facts.parts = [...kinds.values()].reduce((s, k) => s + k.list.length, 0); facts.kinds = kinds.size; facts.lamps = lamps.length;
}

// ---- light: the whole city stands still in its far form while the light is measured
export function lightCity(m) {
  for (const c of chunks) { const far = c.far.length > 0; c.near.forEach(o => { o.visible = !far; }); c.far.forEach(o => { o.visible = far; }); }
  for (const k of kinds.values()) k.lod.forEach((l, f) => l.forEach(o => { const n = f === 2 && k.a.reach >= 60 ? k.list.length : 0; if (n) k.list.forEach((p, i) => set(o, i, p)); send(o, n); }));
  hide(true); const hid = []; scene.traverse(o => { if (o.userData.leafy && o.visible) { o.visible = false; hid.push(o); } }); boats.forEach(b => { b.g.visible = false; }); water.visible = pond.visible = false;
  if (!facts.sky) { seeSky(three, scene, phone ? 20 : 56); facts.sky = true; } seeLamps(three, scene, m.dir, lamps, m.lamp);
  hid.forEach(o => { o.visible = true; }); boats.forEach(b => { b.g.visible = true; }); water.visible = pond.visible = true; walk(0); last = null;
}

// ---- what is shown from here
let detail = 1; export const ease = () => { if (detail < 0.45) return false; detail *= 0.8; last = null; return true; };   // a slow computer sees a little less far
let last = null; const view = new THREE.Frustum(), pv = new THREE.Matrix4(), ball = new THREE.Sphere(), way = new THREE.Vector3(), eye = new THREE.PerspectiveCamera();
export function choose(force) {
  camera.updateMatrixWorld(); camera.getWorldDirection(way); const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y;
  if (!force && last && Math.hypot(last[0] - cx, last[1] - cy, last[2] - cz) < 0.7 && way.dot(last[3]) > 0.9985) return false; last = [cx, cy, cz, way.clone()];
  for (const c of chunks) if (c.box) { const [a, b, d, e] = c.box, l = Math.hypot(Math.max(a - cx, 0, cx - d), Math.max(b - cy, 0, cy - e), Math.max(0, cz - 14)), near = l < CLOSE * detail + (c.on ? 2 : 0); c.on = near; c.near.forEach(o => { o.visible = near; }); c.far.forEach(o => { o.visible = !near; }); }
  eye.copy(camera, false); eye.fov = Math.min(120, camera.fov + 14); eye.updateProjectionMatrix(); view.setFromProjectionMatrix(pv.multiplyMatrices(eye.projectionMatrix, camera.matrixWorldInverse));
  for (const k of kinds.values()) k.n = [0, 0, 0];
  for (const c of cells.values()) {
    if (Math.hypot(c.x - cx, c.y - cy) > ALWAYS) { ball.center.set(c.x, (c.lo + c.hi) / 2, -c.y); ball.radius = CELL * 0.75 + (c.hi - c.lo) / 2 + 3; if (!view.intersectsSphere(ball)) continue; }
    for (const p of c.items) { const k = p.k, a = k.a, near = a.near * k.trim * detail, l = Math.hypot(p.m[9] - cx, p.m[10] - cy, p.m[11] - cz); if (l > a.reach * (a.reach < 180 ? REACH : 1)) continue; const f = l < NEAR * near ? 0 : l < MID * near ? 1 : 2, i = k.n[f]++; for (const o of k.lod[f]) set(o, i, p); }
  }
  for (const k of kinds.values()) k.lod.forEach((l, f) => l.forEach(o => send(o, k.n[f]))); return true;
}
export function float() { const t = clock.value; for (const { g, b } of boats) { const p = b.at[0]; g.position.z = WATER + 0.05 * Math.sin(t * 0.9 + p); g.rotation.x = 0.014 * Math.sin(t * 0.7 + p * 2); g.rotation.y = 0.006 * Math.sin(t * 0.55 + p); if (b.drift) g.position.x = ((p + t * b.drift + 90) % 180 + 180) % 180 - 90; } }

// ---- where one can stand
const GRID = 6, wallCells = new Map(), floorCells = new Map(), key = (x, y) => Math.floor(x / GRID) * 4096 + Math.floor(y / GRID);
function index(b, map) { for (let i = Math.floor((b[0] - 0.4) / GRID); i <= Math.floor((b[2] + 0.4) / GRID); i++) for (let j = Math.floor((b[1] - 0.4) / GRID); j <= Math.floor((b[3] + 0.4) / GRID); j++) { const k = i * 4096 + j; if (!map.has(k)) map.set(k, []); map.get(k).push(b); } }
export function groundAt(x, y, z) { let h = y > BANK[0] && y < BANK[1] ? -9 : 0; for (const f of floorCells.get(key(x, y)) || []) if (x >= f[0] && x <= f[2] && y >= f[1] && y <= f[3]) { const v = f[4] + f[5] * x + f[6] * y; if (v <= z + 0.62 && v > h) h = v; } return h; }
export function free(x, y, z, r = 0.24) { for (const w of wallCells.get(key(x, y)) || []) if (x > w[0] - r && x < w[2] + r && y > w[1] - r && y < w[3] + r && w[4] < z + 1.5 && w[5] > z + 0.5) return false; return true; }
