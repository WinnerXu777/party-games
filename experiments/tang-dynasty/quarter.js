// Tang city: turns the pieces of city.js into meshes, each piece near (fine) and far (light), and shows the right one.
import * as THREE from 'three';
import { collect, forget, register, mint, tileShapes, openness, WALK } from './kit.js';
import { M, shape, plan, shade, LAMPLIT, setLamps, phone, rich, still, mirrored } from './look.js';
const kinds = Object.fromEntries(Object.entries(tileShapes(phone)).map(([k, s]) => [k, shape(s)])), FLAT = new Set(['ao', 'land', 'paving', 'earth', 'petal', 'mud', 'grasscard']), protos = new Map(); export const parts = [], facts = { ms: 0, missing: new Set() };
const code = v => Math.min(255, Math.sqrt(Math.max(0, v)) * 200);
function many(geo, mat, list, cast) { // list: { m: 12 numbers, c, a }
  const g = new THREE.BufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.boundingSphere = geo.boundingSphere; const o = new THREE.InstancedMesh(g, mat, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4();
  list.forEach(({ m, c, a }, i) => { x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); own.set([code(c[0]), code(c[1]), code(c[2]), a * 255], i * 4); }); g.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = cast; o.receiveShadow = true; o.computeBoundingSphere(); return o;
}
/** seen from afar the small parts are melted into the big shapes of their piece: one call for each material instead of one for each kind of part */
const MELT = 9000;
function melt(made) {
  made.stamps = made.stamps.filter(s => s); const by = new Map(); for (const s of made.stamps) { if (!by.has(s.name)) by.set(s.name, []); by.get(s.name).push(s); } const left = [];
  for (const [name, list] of by) { const p = minted(name, false), size = Object.values(p).reduce((n, m) => n + m.f.length / 3, 0) * list.length; if (size > MELT || Object.keys(p).some(k => !M[k])) { left.push(...list); continue; }
    for (const [k, m] of Object.entries(p)) for (const { m: q, c, a } of list) { const to = made.shapes[k] ||= { k: 0, p: new Float32Array(3 * 256), n: new Int8Array(4 * 256), t: new Float32Array(2 * 256), c: new Uint8Array(4 * 256), f: [] }, first = to.k; while ((to.k + m.k) * 3 > to.p.length) for (const w of 'pntc') { const b = new to[w].constructor(to[w].length * 2); b.set(to[w]); to[w] = b; }
      const len = [0, 3, 6].map(i => Math.hypot(q[i], q[i + 1], q[i + 2]) ** 2 || 1), flip = q[0] * (q[4] * q[8] - q[5] * q[7]) - q[1] * (q[3] * q[8] - q[5] * q[6]) + q[2] * (q[3] * q[7] - q[4] * q[6]) < 0, hue = [...c.map(v => Math.sqrt(Math.max(0, v))), a];
      for (let i = 0; i < m.k; i++) { const j = first + i, [x, y, z] = m.p.subarray(i * 3, i * 3 + 3), [u, v, w] = [0, 1, 2].map(e => m.n[i * 4 + e] / len[e]), n = [0, 1, 2].map(e => q[e] * u + q[3 + e] * v + q[6 + e] * w), l = 127 / (Math.hypot(...n) || 1); for (let e = 0; e < 3; e++) { to.p[j * 3 + e] = q[e] * x + q[3 + e] * y + q[6 + e] * z + q[9 + e]; to.n[j * 4 + e] = Math.round(n[e] * l); } to.t[j * 2] = m.t[i * 2]; to.t[j * 2 + 1] = m.t[i * 2 + 1]; for (let e = 0; e < 4; e++) to.c[j * 4 + e] = Math.min(255, m.c[i * 4 + e] * hue[e]); }
      to.k += m.k; for (let i = 0; i < m.f.length; i += 3) to.f.push(first + m.f[i], first + m.f[i + (flip ? 2 : 1)], first + m.f[i + (flip ? 1 : 2)]); } }
  made.stamps = left;
}
const mints = new Map(), minted = (name, near) => { const key = `${name}|${near}`; if (!mints.has(key)) mints.set(key, Object.fromEntries(Object.entries(mint(name, near).shapes).filter(([, m]) => m.f.length))); return mints.get(key); };
/** what throws a shadow in the light of a lantern: walls, posts, things of stone and wood; not leaves, gold, tiles or the small parts under the eaves */
const LIT = /^(lacquer|stone|plaster|pise|thatch|brick|slab|timber)$/, UNLIT = /^(far|bracket|lamp|stud)|:(?!lacquer|stone|plaster|pise|thatch|brick|slab|timber)/;
export function group(made, near) {
  if (!near) melt(made);
  const g = new THREE.Group(); for (const [k, m] of Object.entries(made.shapes)) { if (!m.f.length) continue; if (!M[k]) { facts.missing.add(k); continue; } const o = new THREE.Mesh(shape(m), M[k]); o.castShadow = !FLAT.has(k); o.receiveShadow = k !== 'ao'; o.name = k; if (k === 'ao') o.renderOrder = 1; g.add(o); }
  for (const [name, set, mat] of [['tiles', made.tiles, M.tile], ['glazed', made.glazed, M.glaze]]) for (const [k, list] of Object.entries(set)) if (list.length) { const o = many(kinds[k], mat, list.map(t => ({ ...t, a: openness([t.m[9], t.m[10], t.m[11] + 0.04], t.n) })), false); o.name = 'tiles'; o.userData.of = [name, k]; g.add(o); } // the boards below them cast the shadow
  if (near && made.roofs.length) g.userData.roofs = roofs(made.roofs, g);
  const by = new Map(); for (const s of made.stamps) { if (!by.has(s.name)) by.set(s.name, []); by.get(s.name).push(s); }
  for (const [name, list] of by) { const key = `${name}|${near}`; if (!protos.has(key)) { const p = minted(name, near); protos.set(key, Object.entries(p).filter(([k, m]) => m.f.length && (M[k] || !facts.missing.add(k))).map(([k, m]) => [k, shape(m)])); } for (const [k, geo] of protos.get(key)) { const o = many(geo, M[k], list, !FLAT.has(k) && k !== 'dark'); o.name = `${name}:${k}`; if (k === 'ao') { o.renderOrder = 1; o.receiveShadow = false; } g.add(o); } }
  for (const o of g.children) if (o.castShadow && (o.name.includes(':') ? !UNLIT.test(o.name) : LIT.test(o.name))) o.layers.enable(LAMPLIT);
  return g;
}
// ---- the roofs near by: single tiles only from close by, plain lanes further off, and nothing of a slope that looks away from the visitor
const TILES = phone ? 9 : 17, ENDS = phone ? 12 : 30;
function roofs(list, g) {
  const sets = g.children.filter(o => o.userData.of).map(o => ({ o, of: o.userData.of, end: /disc|drip/.test(o.userData.of[1]), m: o.instanceMatrix.array.slice(), c: o.geometry.attributes.own.array.slice() })), lane = g.children.find(o => o.name === 'lane'); if (lane) lane.castShadow = false;
  return { list, sets, lane, all: lane?.geometry.index.array.slice(), state: '' };
}
function showRoofs(r, x, y, z) {
  const how = r.list.map(({ seen }) => { let d = 1e9, faced = false; for (const [a, b, c, n, o, q] of seen) { d = Math.min(d, Math.hypot(a - x, b - y, c - z)); faced ||= (x - a) * n + (y - b) * o + (z - c) * q > -0.4; } return [faced ? d < TILES ? 2 : 1 : 0, d < ENDS ? 1 : 0]; }), state = how.join(';'); if (state === r.state) return; r.state = state;
  for (const { o, of: [set, k], end, m, c } of r.sets) { let n = 0; const M4 = o.instanceMatrix, own = o.geometry.attributes.own; r.list.forEach(({ from, to }, i) => { if (end ? !how[i][1] : how[i][0] < 2) return; const a = from[set][k], b = to[set][k]; M4.array.set(m.subarray(a * 16, b * 16), n * 16); own.array.set(c.subarray(a * 4, b * 4), n * 4); n += b - a; }); o.count = n; o.visible = n > 0; M4.needsUpdate = own.needsUpdate = true; }
  if (r.lane) { let n = 0; const ix = r.lane.geometry.index; r.list.forEach(({ from, to }, i) => { if (how[i][0] !== 1) return; ix.array.set(r.all.subarray(from.lane, to.lane), n); n += to.lane - from.lane; }); r.lane.geometry.setDrawRange(0, n); r.lane.visible = n > 0; ix.needsUpdate = true; }
}
// the water mirrors the plain version of every house, without the gold and the tiles along the edges of its roofs
const trim = [];
mirrored.before = () => { for (const p of parts) if (p.close) { p.near.visible = false; p.far.visible = true; } for (const o of trim) o.visible = false; }; mirrored.after = () => { for (const p of parts) if (p.close) { p.near.visible = true; p.far.visible = false; } for (const o of trim) o.visible = true; };
/** a boat: fine close by, plain further off */
export function afloat(seed, make) { const g = new THREE.Group(), near = group(collect(true, seed, make), true), far = group(collect(false, seed, make), false); near.visible = false; g.add(near, far); g.userData.look = (x, y, z) => { const c = Math.cos(g.rotation.z), s = Math.sin(g.rotation.z), a = x - g.position.x, b = y - g.position.y, d = Math.hypot(a, b, z); near.visible = d < 34; far.visible = !near.visible; if (near.visible && near.userData.roofs) showRoofs(near.userData.roofs, a * c + b * s, b * c - a * s, z - g.position.z); }; return g; }
/** The plain forms of all pieces lie in one store for each material: one call draws whatever is in view of it, instead of one call for each piece */
function together() {
  const by = new Map(); for (const p of parts) { p.own = []; for (const o of [...p.far.children]) if (o.isInstancedMesh) { if (o.name === 'tiles') trim.push(o); } else { p.far.remove(o); if (!by.has(o.name)) by.set(o.name, []); by.get(o.name).push([p, o]); } }
  for (const [k, list] of by) { const sum = f => list.reduce((n, [, o]) => n + f(o.geometry), 0), b = new THREE.BatchedMesh(list.length, sum(g => g.attributes.position.count), sum(g => g.index.count), M[k]), { castShadow, receiveShadow, renderOrder } = list[0][1]; Object.assign(b, { castShadow, receiveShadow, renderOrder, name: k, frustumCulled: false }); b.layers.mask = list[0][1].layers.mask; const one = new THREE.Matrix4();
    for (const [p, o] of list) { const at = b.addInstance(b.addGeometry(o.geometry)); b.setMatrixAt(at, one); p.own.push([b, at]); o.geometry.dispose(); } plan.add(b); if (k === 'gold') trim.push(b); }
  for (const p of parts) { let on = true; Object.defineProperty(p.far, 'visible', { get: () => on, set: v => { if (v === on) return; on = v; for (const [b, at] of p.own) b.setVisibleAt(at, v); } }); }
}
export async function make(list, tell, pause) {
  const t0 = performance.now(); forget(); register(true); for (const p of list) collect(false, p.seed, p.make); register(false);
  for (const [i, p] of list.entries()) { const far = collect(false, p.seed, p.make); p.far = group(far, false); plan.add(p.far); parts.push(p); tell?.(i + 1, list.length); await pause?.(); }
  together();
  setLamps(WALK.lamps); facts.ms = performance.now() - t0; if (facts.missing.size) console.warn('no material for', [...facts.missing].join(', ')); shade();
}
let stood = [1e9, 0, 0]; let reach = phone ? 17 : rich ? 45 : 24; export const setReach = r => { reach = r; };
const drop = g => { plan.remove(g); g.traverse(o => { if (o.isInstancedMesh) { o.geometry.deleteAttribute('own'); o.dispose(); } else if (o.isMesh) o.geometry.dispose(); }); };
/** shows each piece near or far. The fine version is made when the visitor comes close, one piece a picture, and thrown away again on phones */
export function choose(x, y, z, all = false) {
  let change = false, close = false; const todo = []; for (const p of parts) { if (p.back) continue; const [a, b, c, d] = p.box, e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 14)); if (!p.near && e < reach + 9) todo.push([e, p]); if (p.near && e > reach + (phone ? 25 : 60)) { drop(p.near); p.near = null; p.far.visible = true; p.close = false; } const was = p.close; p.close = !!p.near && e < reach + (was ? 3 : 0); if (p.near && p.close !== was) { p.near.visible = p.close; p.far.visible = !p.close; change = true; close ||= e < 30; } }
  if (change || Math.hypot(x - stood[0], y - stood[1], z - stood[2]) > 0.6) { stood = [x, y, z]; for (const p of parts) if (p.close && p.near.userData.roofs) showRoofs(p.near.userData.roofs, x, y, z); }
  todo.sort((p, q) => p[0] - q[0]); for (const [, p] of all ? todo : todo.slice(0, 1)) { p.near = group(collect(true, p.seed, p.make), true); p.near.visible = false; plan.add(p.near); } if (todo.length && all) return choose(x, y, z); if (close) shade(); /* beyond 30 m both forms throw much the same shadow */ return todo.length;
}
