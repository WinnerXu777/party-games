// Tang city: turns the pieces of city.js into meshes, each piece near (fine) and far (light), and shows the right one.
import * as THREE from 'three';
import { collect, forget, register, mint, tileShapes, openness, WALK } from './kit.js';
import { M, shape, plan, shade, setLamps, phone, rich } from './look.js';
const kinds = Object.fromEntries(Object.entries(tileShapes(phone)).map(([k, s]) => [k, shape(s)])), FLAT = new Set(['ao', 'land', 'paving', 'earth', 'petal', 'mud', 'grasscard']), protos = new Map(); export const parts = [], facts = { ms: 0, missing: new Set() };
const code = v => Math.min(255, Math.sqrt(Math.max(0, v)) * 200);
function many(geo, mat, list, cast) { // list: { m: 12 numbers, c, a }
  const g = new THREE.BufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.boundingSphere = geo.boundingSphere; const o = new THREE.InstancedMesh(g, mat, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4();
  list.forEach(({ m, c, a }, i) => { x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); own.set([code(c[0]), code(c[1]), code(c[2]), a * 255], i * 4); }); g.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = cast; o.receiveShadow = true; o.computeBoundingSphere(); return o;
}
export function group(made, near) {
  const g = new THREE.Group(); for (const [k, m] of Object.entries(made.shapes)) { if (!m.f.length) continue; if (!M[k]) { facts.missing.add(k); continue; } const o = new THREE.Mesh(shape(m), M[k]); o.castShadow = !FLAT.has(k); o.receiveShadow = k !== 'ao'; o.name = k; if (k === 'ao') o.renderOrder = 1; g.add(o); }
  for (const [set, mat] of [[made.tiles, M.tile], [made.glazed, M.glaze]]) for (const [k, list] of Object.entries(set)) if (list.length) { const o = many(kinds[k], mat, list.map(t => ({ ...t, a: openness([t.m[9], t.m[10], t.m[11] + 0.04], t.n) })), false); o.name = 'tiles'; g.add(o); } // the boards below them cast the shadow
  const by = new Map(); for (const s of made.stamps) { if (!by.has(s.name)) by.set(s.name, []); by.get(s.name).push(s); }
  for (const [name, list] of by) { const key = `${name}|${near}`; if (!protos.has(key)) { const p = mint(name, near); protos.set(key, Object.entries(p.shapes).filter(([k, m]) => m.f.length && (M[k] || !facts.missing.add(k))).map(([k, m]) => [k, shape(m)])); } for (const [k, geo] of protos.get(key)) { const o = many(geo, M[k], list, !FLAT.has(k) && k !== 'dark'); o.name = `${name}:${k}`; if (k === 'ao') { o.renderOrder = 1; o.receiveShadow = false; } g.add(o); } }
  return g;
}
export async function make(list, tell, pause) {
  const t0 = performance.now(); forget(); register(true); for (const p of list) collect(false, p.seed, p.make); register(false);
  for (const [i, p] of list.entries()) { const far = collect(false, p.seed, p.make); p.far = group(far, false); plan.add(p.far); parts.push(p); tell?.(i + 1, list.length); await pause?.(); }
  setLamps(WALK.lamps); facts.ms = performance.now() - t0; if (facts.missing.size) console.warn('no material for', [...facts.missing].join(', ')); shade();
}
let reach = phone ? 17 : rich ? 34 : 24; export const setReach = r => { reach = r; };
const drop = g => { plan.remove(g); g.traverse(o => { if (o.isInstancedMesh) { o.geometry.deleteAttribute('own'); o.dispose(); } else if (o.isMesh) o.geometry.dispose(); }); };
/** shows each piece near or far. The fine version is made when the visitor comes close, one piece a picture, and thrown away again on phones */
export function choose(x, y, z, all = false) {
  let change = false; const todo = []; for (const p of parts) { if (p.back) continue; const [a, b, c, d] = p.box, e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 14)); if (!p.near && e < reach + 9) todo.push([e, p]); if (p.near && e > reach + (phone ? 25 : 60)) { drop(p.near); p.near = null; p.far.visible = true; p.close = false; } const was = p.close; p.close = !!p.near && e < reach + (was ? 3 : 0); if (p.near && p.close !== was) { p.near.visible = p.close; p.far.visible = !p.close; change = true; } }
  todo.sort((p, q) => p[0] - q[0]); for (const [, p] of all ? todo : todo.slice(0, 1)) { p.near = group(collect(true, p.seed, p.make), true); p.near.visible = false; plan.add(p.near); } if (todo.length && all) return choose(x, y, z); if (change) shade(); return todo.length;
}
