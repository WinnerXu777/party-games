// A finished person of ../city-people who can also be moved by bones: the stored moments and the bones move the same points, and `use` says how much each counts.
import * as THREE from 'three';
import { Kind } from '../city-people/people.js';
import { Skeleton } from './skeleton.js';
export class Boned extends Kind {
  async load() { const [d] = await Promise.all([fetch(`${this.base}people/${this.name}.bones.json`).then(r => r.json()), super.load()]); return this.bone(new Skeleton(d)); }
  bone(sk) { this.sk = sk; this.shared.aBone = new THREE.BufferAttribute(sk.bones, 4); this.shared.aWeight = new THREE.BufferAttribute(sk.weights, 4, true); this.own = { uBones: { value: new Float32Array(sk.n * 16) }, uUse: { value: 0 } }; return this; }
  twin() { const k = Object.assign(Object.create(Boned.prototype), this); delete k.M; return k.bone(this.sk); }      // a second person of the same kind, who moves by themselves
  wear(material, frag) {
    const { own, sk } = this, bend = s => {
      Object.assign(s.uniforms, own); s.vertexShader = s.vertexShader.replace('ivec2 rowOf(', `attribute vec4 aBone, aWeight; uniform mat4 uBones[${sk.n}]; uniform float uUse; mat4 bent() { ivec4 b = ivec4(aBone + 0.5); return uBones[b.x] * aWeight.x + uBones[b.y] * aWeight.y + uBones[b.z] * aWeight.z + uBones[b.w] * aWeight.w; }\nivec2 rowOf(`)
        .replace('vTint = tint;', `if (uUse > 0.0) objectNormal = normalize(mix(objectNormal, mat3(bent()) * facingAt(texelFetch(tWhere, rowOf(${sk.moment}), 0)), uUse)); vTint = tint;`).replace('gait.z);\n#include <morphtarget_vertex>', 'gait.z);'); s.vertexShader = s.vertexShader.replace('vec3 transformed = mix(whereAt(qa), whereAt(qb), gait.z);', `vec3 transformed = mix(whereAt(qa), whereAt(qb), gait.z); if (uUse > 0.0) transformed = mix(transformed, (bent() * vec4(whereAt(texelFetch(tWhere, rowOf(${sk.moment}), 0)), 1.0)).xyz, uUse);`);
    };
    const both = super.wear(material, frag); for (const m of both) { const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => { was(s); bend(s); }; m.customProgramCacheKey = () => key() + 'boned'; } return both;
  }
  // only the arms, for the one through whose eyes one looks
  armsOnly(on) {
    if (!this.whole) { const arm = new Set(this.sk.names.map((k, i) => /[LR] (UpperArm|Forearm|Hand|Finger)/.test(k) ? i : -1)), b = this.sk.bones, w = this.sk.weights, is = v => { let s = 0; for (let k = 0; k < 4; k++) if (arm.has(b[v * 4 + k])) s += w[v * 4 + k]; return s > 165; }; this.whole = this.meshes.map(m => m.geometry.index); this.arms = this.whole.map(({ array: f }) => { const out = []; for (let i = 0; i < f.length; i += 3) if (is(f[i]) && is(f[i + 1]) && is(f[i + 2])) out.push(f[i], f[i + 1], f[i + 2]); return new THREE.BufferAttribute(new Uint32Array(out), 1); }); }
    this.meshes.forEach((m, i) => { m.geometry.setIndex((on ? this.arms : this.whole)[i]); m.visible = !on || this.arms[i].count > 0; });
  }
  // w: { act, u: how far the act is, or a moment }, place, use, G, X: the bones in the street
  show(moment, place, use, G, X) {
    this.gait.setXYZ(0, moment.a, moment.b, moment.k); this.gait.needsUpdate = true; const S = this.h.size, m = new THREE.Matrix4().compose(new THREE.Vector3(place.x, place.y, 0), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), place.a), new THREE.Vector3(S, S, S)); for (const o of this.meshes) { o.setMatrixAt(0, m); o.instanceMatrix.needsUpdate = true; }
    this.own.uUse.value = use; if (use > 0) { const inv = m.clone().invert(), t = new THREE.Matrix4(), B = this.own.uBones.value; this.sk.matrices(B, G, X); for (let i = 0; i < this.sk.n; i++) t.fromArray(B, i * 16).premultiply(inv).toArray(B, i * 16); }
  }
}
