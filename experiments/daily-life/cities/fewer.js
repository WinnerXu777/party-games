// For cities that draw shadows and mirrors from scenes of their own (Six Dynasties, Qin): the living people and animals once more, but plainer. Shadows reach a good 30 metres, so whoever is farther away is left out,
// and those close by throw the shadow of the second form, which nobody can tell apart on the ground.
import * as THREE from 'three';
/** a form of the crowd with the people of another one: the corners of `form`, the people of `who` */
function lent(form, who) {
  const g = new THREE.InstancedBufferGeometry(), a = form.geometry, b = who.geometry; g.setIndex(a.index); for (const k in a.attributes) if (!a.attributes[k].isInstancedBufferAttribute) g.setAttribute(k, a.attributes[k]); for (const k in b.attributes) if (b.attributes[k].isInstancedBufferAttribute) g.setAttribute(k, b.attributes[k]);
  Object.defineProperty(g, 'instanceCount', { get: () => b.instanceCount, set() {} }); return g;
}
/** puts the shadows of the people into `shade`; crowd: the Crowd of experiments/people */
export function shadows(crowd, shade) {
  const add = (form, who) => { if (!form || !who) return; const d = form.customDepthMaterial; d.colorWrite = false; const s = new THREE.Mesh(form === who ? who.geometry : lent(form, who), d); s.frustumCulled = false; s.matrixAutoUpdate = false; Object.defineProperty(s, 'visible', { get: () => who.visible, set() {} }); shade.add(s); };
  for (const k of Object.values(crowd.kinds)) { const [a, b] = k.near; add(b || a, a); if (b && b !== a) add(b, b); } for (const s of 'MF') { add(crowd['far' + s], crowd['head' + s]); add(crowd['far' + s], crowd['far' + s]); }
}
/** for a mirror in the water: hides who is farther than the second form goes, and gives back what shows them again */
export const plain = (crowd, herds) => () => { const off = [...Object.values(crowd.kinds).map(k => k.near[2]), ...herds.flatMap(H => [...H.kinds.values()].map(k => k.lod[2]?.o))].filter(m => m?.visible); off.forEach(m => { m.visible = false; }); return () => off.forEach(m => { m.visible = true; }); };
/** nobody is drawn who stands behind a wall: behind(x, y, height of the head) says so, in the city's own measure (z up) */
export function only(crowd, behind) { const F = crowd.frustum; crowd.frustum = { setFromProjectionMatrix: m => F.setFromProjectionMatrix(m), intersectsSphere: b => F.intersectsSphere(b) && !behind(b.center.x, -b.center.z, b.center.y + 1.05) }; }
