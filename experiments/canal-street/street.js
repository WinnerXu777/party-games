// Builds Canal Street part by part. Each part exists twice, for near and for far, made by the same calls.
import * as THREE from 'three';
import { collect, forget, within, solid, tileShapes, openness, U, chance, fine } from './kit.js';
import { house, width, G } from './pieces.js';
import * as L from './landmarks.js';
import { HOUSES, FREE, BEHIND, STREET, draw as drawHouse } from './plan.js';
import { M, shape, plan, shade, phone, rich } from './look.js';
const kinds = tileShapes(), FLAT = new Set(['mud', 'dye']); export const parts = [], facts = { ms: 0 };
export let specs = HOUSES;

function group(made) {
  const g = new THREE.Group(); g.tri = 0; for (const [k, m] of Object.entries(made.shapes)) if (m.f.length) { const o = new THREE.Mesh(shape(m), M[k]); o.castShadow = !FLAT.has(k); o.receiveShadow = true; o.name = k; g.add(o); g.tri += m.f.length / 3; }
  for (const [k, list] of Object.entries(made.tiles)) if (list.length) { const s = shape(kinds[k]), o = new THREE.InstancedMesh(s, M.tile, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4(); list.forEach(({ m, c, n }, i) => { x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); own.set([c[0] * 160, c[1] * 160, c[2] * 160, openness([m[9], m[10], m[11] + 0.04], n) * 255].map(v => Math.min(255, v)), i * 4); }); s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); g.add(o); g.tri += kinds[k].f.length / 3 * list.length; }
  return g;
}
const drop = g => { if (!g) return; plan.remove(g); g.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); }); };
function build(p) { drop(p.near); drop(p.far); p.far = group(collect(false, p.seed, p.make)); p.near = p.back ? null : group(collect(true, p.seed, p.make)); plan.add(p.far); if (p.near) { plan.add(p.near); p.near.visible = false; } if (p.at) for (const g of [p.near, p.far]) g?.position.set(...p.at); }

const place = ({ x, y, side, spec, seed }) => { const X = width(spec), draw = () => { house(spec, seed); if (spec.inn) L.innHall(X, 5); if (spec.sign) { chance(seed, 9); within([0, -(spec.jut || 0) - (spec.upper?.includes('balcony') ? 0.7 : 0)], {}, () => L.sign(...spec.sign.slice(1), spec.sign[0])); } }; within(side === 'south' ? [x + X, y] : [x, y], { quarter: side === 'south' ? 2 : 0 }, draw); };
const boxOf = h => (h.side === 'south' ? [h.x, h.y - (h.spec.depth || 8), h.x + width(h.spec), h.y] : [h.x, h.y, h.x + width(h.spec), h.y + (h.spec.depth || 8)]);

function list() {
  const out = [], part = (name, box, seed, make, more = {}) => out.push({ name, box, seed, make, ...more }), south = f => within([0, 0], { quarter: 2 }, f);
  for (const [name, h] of Object.entries(specs)) part(name, boxOf(h), h.seed, () => place(h), { house: true });
  part('tower', [12, 7, 17, 12], 71, () => within([12, 7], {}, L.watchtower)); part('yard', [0, -21, 16, -7], 72, () => within([16, -7], { quarter: 2 }, () => L.dyeYard(16, 14))); part('bridge', [-18.5, -4.6, -15.5, 4.6], 73, () => within([-17, 0], {}, L.bridge)); part('planks', [15.2, -3.3, 16.8, 3.3], 74, () => within([16, 0], {}, () => L.plankBridge(3.35)));
  for (let i = 0; i < 4; i++) { const a = -22 + i * 11, b = a + 11; part(`north${i}`, [a, 3, b, 7], 80 + i, () => { L.paving(a, b, 3.33, 7.0); within([0, 3], {}, () => L.quay(a, b, { gaps: [[-18.5, -15.5], [15.2, 16.8]] })); }); part(`south${i}`, [a, -7, b, -3], 90 + i, () => { L.paving(a, b, -7.0, -3.33); within([0, -3], { quarter: 2 }, () => L.quay(-b, -a, { gaps: [[-16.8, -15.2], [15.5, 18.5]] })); }); }
  part('landing', [5, -4.3, 8, -3], 99, () => within([8.2, -3], { quarter: 2 }, () => L.landing(3.2, 1.3)));
  for (const [i, x, y] of [[0, -22, 3], [1, -22, -7], [2, 22, 3], [3, 22, -7]]) part(`gate${i}`, [x - 1, y, x + 1, y + 4], 100 + i, () => within([x, y + 0.2], { quarter: 1 }, () => L.gate(3.6)));
  part('alley', [9, 7, 12.4, 16], 110, () => { L.paving(10, 12, 7, 15.6, { wide: 0.5, tint: 0.85 }); within([10, 15.6], {}, () => L.streetWall(2, 3.2)); within([12, 15.6], { quarter: -1 }, () => { solid(0, 3.6, 0, 0.3, 0, 3); L.streetWall(3.6, 3.0, { shift: 9 }); }); L.laundry(10.1, 11.9, 9.6, 3.6); within([10.35, 11.5], {}, () => { L.basket(0, 0); L.basket(0.05, 0.6, 0.28); }); });
  part('lane', [-2.4, -15, 0, -7], 111, () => { L.earth(-2.4, 0, -14, -7); within([0, -7.2], { quarter: 2 }, () => {}); within([-0.1, -13.2], { quarter: 2 }, () => L.streetWall(2.1, 3.0)); L.laundry(-2.0, -0.1, -8.6, 3.0); within([-1.7, -10.8], { quarter: 1 }, () => L.firewood(0, 0, 1.7)); }); part('harbour', [16, -15, 19.4, -7], 112, () => { L.paving(16, 19.4, -14, -7, { tint: 0.8 }); within([19.2, -11], { quarter: 2 }, () => L.gate(3.0, { high: 3.0 })); });
  part('gap', [-12, 7, -11, 15], 113, () => within([-11.7, 7.6], {}, () => { L.streetWall(0.55, 3.4, { shift: 3 }); })); part('gap2', [-5.2, 7, -4, 15], 114, () => within([-5.1, 7.8], {}, () => L.streetWall(1.05, 3.2, { shift: 21 })));
  // what lies about
  part('thingsA', [-21, 3, -5, 7], 120, () => { L.stall(-9.6, 4.35, 2, [0.3, 0.05, 0.03]); L.mooring(-13.5, 3.5); L.mooring(-6.5, 3.5); L.lampPost(-12.2, 3.7); within([-20, 6.6], {}, () => { L.basket(0, 0); }); L.table(-6.9, 5.7); });
  part('thingsB', [-5, 3, 10, 7], 121, () => { within([-2.6, 4.0], {}, () => L.willow(6.4)); for (let i = 0; i < 7; i++) stoneRing(-2.6, 4.0, i); L.mooring(3.5, 3.5); L.mooring(9.4, 3.5); L.lampPost(6.4, 3.7); L.bench(1.4, 3.9, 0, 1.3); within([8.6, 6.55], {}, () => { for (let i = 0; i < 4; i++) jarAt(i * 0.5, 0, 1.6 - 0.1 * i, i); }); });
  part('thingsC', [10, 3, 22, 7], 122, () => { L.stall(13.2, 4.3, 1.9, [0.06, 0.11, 0.2]); L.lampPost(18.6, 3.7); within([17.8, 6.5], {}, () => { L.basket(0, 0, 0.26); L.basket(0.6, 0.05, 0.22, [0.6, 0.12, 0.08]); }); });
  part('thingsD', [-21, -7, 0, -3], 123, () => { within([10.6, -3.9], {}, () => {}); L.lampPost(-10.8, -3.7, -1); L.mooring(-6, -3.5); L.well(-3.4, -4.9); L.basket(-5.2, -6.5, 0.28); within([-13.5, -6.4], {}, () => { for (let i = 0; i < 3; i++) jarAt(i * 0.5, 0, 1.5, i + 1); }); within([-1.2, -4.3], {}, () => {}); within([-19.9, -7], { quarter: 0 }, () => {}); });
  part('thingsE', [0, -7, 22, -3], 124, () => { within([11.6, -4.1], {}, () => L.willow(5.8)); for (let i = 0; i < 7; i++) stoneRing(11.6, -4.1, i); L.lampPost(3.2, -3.7, -1); L.mooring(9.5, -3.5); within([4.8, -6.6], {}, () => { L.basket(0, 0, 0.3); L.basket(0.65, 0.05, 0.26); }); L.bench(14.0, -6.5, 0, 1.4); });
  part('awningB', [-8.3, -8.6, -6.3, -6], 125, () => within([-2.3, -7], { quarter: 2 }, () => within([0, -0.45], {}, () => L.awning(0.1, 1.95, 2.85, 1.25, [0.34, 0.25, 0.13]))));
  const boats = [[-10.2, 1.75, 0.05, { long: 5.6 }], [1.8, 1.7, -0.06, { long: 5.0, load: [0.72, 0.62, 0.48], cover: false }], [11.9, -1.85, 3.2, { long: 5.6 }], [-5.4, -1.8, 3.1, { long: 4.4, cover: false, wide: 1.05 }]]; boats.forEach(([x, y, a, o], i) => part(`boat${i}`, [x - 3, y - 1, x + 3, y + 1], 130 + i, () => within([0, 0], { angle: a }, () => L.boat(o)), { at: [x, y, L.WATER], bob: i }));
  // the town behind and the canal further on, only ever light
  BEHIND.forEach(([x, y, q, bays, seed]) => part(`behind${seed}`, [x, y, x + 1, y + 1], seed, () => { let k = seed * 7919; const r = () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; }; r(); const h = drawHouse(r, bays), X = width(h); within(q ? [x + X, y] : [x, y], { quarter: q }, () => house(h, seed)); }, { back: true }));
  part('ends', [-64, -60, 64, 60], 140, () => { for (const [a, b] of [[-64, -22], [22, 64]]) { L.paving(a, b, 3.33, 7, { long: 2, wide: 1.2 }); L.paving(a, b, -7, -3.33, { long: 2, wide: 1.2 }); within([0, 3], {}, () => L.quay(a, b)); within([0, -3], { quarter: 2 }, () => L.quay(-b, -a)); } L.earth(-64, 64, 7, 60, -0.05, 0.8); L.earth(-64, 64, -60, -7, -0.05, 0.8); }, { back: true }); return out;
}
const stoneRing = (x, y, i) => within([x, y], { angle: i / 7 * 6.283 }, () => L.ring()), jarAt = (x, y, s, k) => L.jarOn(x, y, s, k);

/** builds everything, one part after another; tell(done, all) between them */
export async function make(tell, pause) { const t0 = performance.now(), all = list(); forget(); for (const p of all) collect(false, p.seed, p.make); /* a first round, so that every part knows what stands around it */ for (const [i, p] of all.entries()) { const old = parts.find(q => q.name === p.name); if (old) { drop(old.near); drop(old.far); parts.splice(parts.indexOf(old), 1); } build(p); parts.push(p); tell?.(i + 1, all.length); await pause?.(); } facts.ms = performance.now() - t0; shade(); }
/** another street from the same pieces: draws the free houses anew */
export async function another(n, pause) {
  let k = n * 104729 + 7; const r = () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; }; r(); specs = { ...HOUSES }; if (n) for (const name of FREE) { const h = HOUSES[name]; let spec, tries = 0; do spec = drawHouse(r, h.spec.ground.length); while (width(spec) > width(h.spec) + (name === 'tea' ? 0.1 : 0.02) && tries++ < 60); specs[name] = { ...h, seed: h.seed + n * 100, spec: { ...spec, depth: h.spec.depth || 8 } }; }
  const all = list(); forget(); for (const p of all) if (!p.back || p.name !== 'ends') collect(false, p.seed, p.make); for (const p of all) if (FREE.includes(p.name) || p.name === 'awningB') { const old = parts.findIndex(q => q.name === p.name); drop(parts[old].near); drop(parts[old].far); if (p.name === 'awningB' && n) p.make = () => {}; build(p); parts[old] = p; await pause?.(); } shade();
}
let reach = phone ? 13 : rich ? 40 : 24, mirroring = false; export const setReach = r => { reach = r; }, getReach = () => reach;
/** near or far version of each part, by the distance from the eye (plan axes) */
export function choose(x, y, z, t) { for (const p of parts) { if (p.near) { const [a, b, c, d] = p.box, e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 9)), was = p.close; p.close = e < reach + (was ? 1.5 : 0); p.near.visible = p.close; p.far.visible = !p.close; } if (p.at) for (const g of [p.near, p.far]) { g.position.z = L.WATER + 0.018 * Math.sin(t * 0.9 + p.bob * 2); g.rotation.x = 0.012 * Math.sin(t * 0.7 + p.bob); } } }
export const onlyFar = on => { for (const p of parts) if (p.near) { p.near.visible = !on && p.close; p.far.visible = on || !p.close; } };
