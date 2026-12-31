// What people hold and what stands before them, for any city: plain shapes with one colour each, one order to draw per kind of thing.
// The hand is found here on the processor from the same numbers that move the body, so a city needs no shader of its own.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TOOLS, STAGE, box, round, rod, V } from 'things.js';                         // both from experiments/moves
import { WORK_TOOLS, WORK_STAGE } from 'things_work.js';
import { TIME_TOOLS, TIME_STAGE, TIME_SOCK } from 'things_times.js';
import { MOVES, HELD } from './moves.js';
const PAINT = { wood: '#8a6240', dark: '#4e3826', bamboo: '#b0935a', iron: '#45484b', brass: '#a37c34', straw: '#a88b55', basket: '#957744', grain: '#c4a45f', green: '#56713a', leaf: '#74904a', sack: '#a58d62', net: '#7d755d', cloth: '#7f8f97', dyecloth: '#2f4d6e', dyewater: '#1d3247', paddywater: '#4a5344', water: '#3f5654', paper: '#ddd3b8', rice: '#e6dfcd', red: '#8e2f24', skin: '#b98360', stone: '#807a70', brick: '#86705c', claybrick: '#8d8377', claywet: '#7d5a40', mud: '#6f5840', plaster: '#d5cdbd', glaze: '#b4c6b4', glow: '#ff9a4a', lit: '#e8b978', lampred: '#e0452c', bone: '#d8cba8', bronze: '#8a6b32', gold: '#b98a32', steel: '#8d9194', lacquer: '#5d1f18', leather: '#6b452c', hide: '#8a6038', bark: '#5c4733', meat: '#8a4a34', ink: '#1f1d1b', news: '#cfc8b4', pulp: '#cbc4ae', foam: '#a9b98a', darkglaze: '#2f2723', mudwall: '#93795a', leafdark: '#35512a', leafdeep: '#263c20', lionfur: '#c8862e', kitewing: '#b8452f', hood: '#33302d' };
const OWN = {
  cloth: () => [{ m: 'cloth', g: rod(V(-.13, 0, 0), V(.13, 0, 0), .036, .036) }], lamp: () => [{ m: 'wood', g: rod(V(0, .10, -.02), V(0, -.40, .13), .009, .012) }, { m: 'dark', g: rod(V(0, -.39, .125), V(0, -.39, .02), .003) }, { m: 'dark', g: box(.1, .1, .012, 0, -.39, .02) }, { m: 'glow', g: round([[0, -.22], [.05, -.21], [.1, -.15], [.112, -.10], [.1, -.05], [.05, .01], [0, .02]], 14).translate(0, -.39, 0) }, { m: 'dark', g: box(.07, .07, .012, 0, -.39, -.225) }].map(p => ({ ...p, upright: true, level: true })), torch: () => [{ m: 'wood', g: rod(V(0, 0, -.16), V(0, 0, .36), .015, .022) }, { m: 'dark', g: round([[0, .3], [.034, .32], [.04, .4], [.03, .43], [0, .43]], 10) }, { m: 'glow', g: round([[0, .4], [.04, .43], [.05, .48], [.034, .55], [.014, .62], [0, .67]], 10) }].map(p => ({ ...p, g: p.g.rotateX(.38), upright: true })),
  dishes: () => [{ m: 'red', g: box(.5, .34, .025, 0, -.05, .02) }, ...[[-.14, -.02], [.14, -.08], [.02, .03]].map(([x, y]) => ({ m: 'glaze', g: round([[0, .035], [.03, .035], [.062, .085], [.055, .085], [.025, .045], [0, .045]], 14).translate(x, y, 0) }))]
}, MAKE = { ...TIME_STAGE, ...WORK_STAGE, ...STAGE, ...TIME_TOOLS, ...WORK_TOOLS, ...TOOLS, ...OWN }, HAND = Object.fromEntries(Object.entries(TIME_SOCK).concat(Object.entries(HELD))), SHINES = new Set(['glow', 'lit', 'lampred']);
/** which hand holds it: 'L Hold', 'R Hold', or null for what hangs elsewhere */
export const handOf = what => { const h = HAND[what]; return h === 'L Hold' || h === 'R Hold' ? h : null; };
const painted = p => { const g = p.g.index ? p.g.toNonIndexed() : p.g.clone(), n = g.attributes.position.count, c = new THREE.Color(PAINT[p.m] || PAINT.wood), C = new Float32Array(n * 3); for (let i = 0; i < n; i++) C.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); return g; };
const M = new THREE.Matrix4(), N = new THREE.Matrix4(), P = new THREE.Vector3();
/** the matrix of one bone at a moment between two rows */
function bone(sex, a, b, k, i, out) { const d = MOVES.all[sex], p = (a * 174 + i * 3) * 4, q = (b * 174 + i * 3) * 4, e = out.elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) e[c * 4 + r] = d[p + r * 4 + c] * (1 - k) + d[q + r * 4 + c] * k; e[3] = e[7] = e[11] = 0; e[15] = 1; return out; }
export class Things {
  /** plan: a group with z up. dress(material, glow): a city's own touch on the two materials */
  constructor(plan, { room = 90, name = 'things' } = {}) { this.plan = plan; this.room = room; this.name = name; this.kinds = new Map(); this.rest = {}; this.matt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: THREE.DoubleSide }); this.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.2), vertexColors: true }); }
  kind(what) {
    let k = this.kinds.get(what); if (k) return k; k = []; this.kinds.set(what, k); if (!MAKE[what]) { console.warn('no shape for', what); return k; } const parts = MAKE[what](); for (const up of [0, 1, 2]) for (const glow of [false, true]) { const l = parts.filter(p => (p.level ? 2 : p.upright ? 1 : 0) === up && SHINES.has(p.m) === glow).map(painted); if (!l.length) continue; const o = new THREE.InstancedMesh(l.length > 1 ? mergeGeometries(l) : l[0], glow ? this.glow : this.matt, this.room); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; o.count = 0; o.visible = false; o.name = this.name; o.receiveShadow = !glow; this.plan.add(o); k.push({ o, up }); } return k;
  }
  socket(sex, name) { const key = sex + name; if (this.rest[key]) return this.rest[key]; const S = MOVES.skeleton, i = S.names.indexOf(name), at = V(...S[sex].at[i]); return this.rest[key] = { i, way: new THREE.Matrix4().compose(at, new THREE.Quaternion(...S[sex].rest[i]).normalize(), V(1, 1, 1)), up: new THREE.Matrix4().makeTranslation(at) }; }
  begin() { for (const k of this.kinds.values()) for (const p of k) p.n = 0; }
  body(x, y, z, turn, size) { return N.makeRotationZ(turn).scale(P.set(size, size, size)).setPosition(x, y, z); }
  put(k, m) { for (const p of k) { const n = p.n || 0; if (n >= this.room) return; p.o.setMatrixAt(n, m[p.up]); p.n = n + 1; } }
  /** in somebody's hands. Parts marked `level` keep upright and point the way the person looks, however the hand is turned. m: { A, B, K } as moves.js leaves it */
  hold(what, sex, x, y, z, turn, size, m) {
    if (what === 'pole') { this.hang('load', 'L Shoulder', sex, x, y, z, turn, size, m); this.hang('load', 'Back', sex, x, y, z, turn, size, m); } this.hang(what, HAND[what] || HELD.lamp, sex, x, y, z, turn, size, m);
  }
  hang(what, socket, sex, x, y, z, turn, size, m) { const k = this.kind(what), s = this.socket(sex, socket); this.body(x, y, z, turn, size); bone(sex, m.A, m.B, m.K, s.i, M); N.multiply(M); A.multiplyMatrices(N, s.way); B.multiplyMatrices(N, s.up); this.body(0, 0, 0, turn, size).setPosition(P.setFromMatrixPosition(B)); this.put(k, [A, B, N]); }
  /** on the ground before somebody */
  stand(what, x, y, z, turn, size) { this.body(x, y, z, turn, size); this.put(this.kind(what), [N, N, N]); }
  end() { for (const k of this.kinds.values()) for (const p of k) { p.o.count = p.n || 0; p.o.visible = !!p.n; if (p.n) p.o.instanceMatrix.needsUpdate = true; } }
}
const A = new THREE.Matrix4(), B = new THREE.Matrix4();
/** where a socket of somebody's body is now, for a rope to the hand */
export function socketAt(sex, name, x, y, z, turn, size, m, out = new THREE.Vector3()) { const S = MOVES.skeleton, i = S.names.indexOf(name); bone(sex, m.A, m.B, m.K, i, M); return out.set(...S[sex].at[i]).applyMatrix4(M).multiplyScalar(size).applyAxisAngle(P.set(0, 0, 1), turn).add(P.set(x, y, z)); }
