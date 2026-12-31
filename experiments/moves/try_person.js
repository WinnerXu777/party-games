// The eight townspeople of ../city-people on the shared skeleton (borrow.py), only to see the movements on somebody.
import * as THREE from 'three';
import { Kind } from '../city-people/people.js';
import { GLSL, open } from './moves.js';
const HEAD = GLSL + `attribute vec4 aBone, aWeight; attribute vec4 tint; attribute vec2 grain; attribute vec3 dyeA, dyeB; varying vec4 vTint; varying vec2 vGrain; varying vec3 vA, vB;
mat4 bent() { ivec4 b = ivec4(aBone + .5); mat4 m = boneNow(b.x) * aWeight.x; if (aWeight.y > 0.) m += boneNow(b.y) * aWeight.y; if (aWeight.z > 0.) m += boneNow(b.z) * aWeight.z; if (aWeight.w > 0.) m += boneNow(b.w) * aWeight.w; return m; }`;
export class Body extends Kind {
  async load(moves) {
    const [h, buf] = await Promise.all([fetch(`${this.base}people/${this.name}.body.json`).then(r => r.json()), open(`${this.base}people/${this.name}.body.gz`)]); this.h = h; this.moves = moves; const n = h.points, at = (a, k, norm) => new THREE.BufferAttribute(a, k, norm);
    this.shared = { position: at(new Float32Array(buf, h.p, n * 3), 3), normal: at(new Float32Array(buf, h.n, n * 3), 3), aBone: at(new Uint8Array(buf, h.bone, n * 4), 4), aWeight: at(new Uint8Array(buf, h.weight, n * 4), 4, true), uv: at(new Float32Array(buf, h.uv, n * 2), 2), tint: at(new Uint8Array(buf, h.c, n * 4), 4, true), grain: at(new Float32Array(buf, h.grain, n * 2), 2) };
    this.index = k => new Uint32Array(buf, h.parts[k][0], h.parts[k][1]); this.u = { tMoves: { value: moves.tex[h.sex] } }; return this;
  }
  wear(material, frag) {
    const vertex = s => { Object.assign(s.uniforms, this.u, material.userData.more || {}); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <beginnormal_vertex>', 'mat4 now_ = bent(); vec3 objectNormal = normalize(mat3(now_) * normal); vTint = tint; vGrain = grain; vA = dyeA; vB = dyeB;').replace('#include <begin_vertex>', (s.vertexShader.includes('#include <beginnormal_vertex>') ? '' : 'mat4 now_ = bent(); ') + 'vec3 transformed = (now_ * vec4(position, 1.)).xyz;'); };
    const two = super.wear(material, frag), look = material.onBeforeCompile;        // super gives the colours; its own way of placing points is replaced
    material.onBeforeCompile = s => { const v = s.vertexShader; look(s); s.vertexShader = v; vertex(s); }; material.customProgramCacheKey = () => 'moved' + material.name;
    const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); depth.onBeforeCompile = s => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD).replace(/#include <beginnormal_vertex>/, '').replace('#include <begin_vertex>', 'vec3 transformed = (bent() * vec4(position, 1.)).xyz;'); }; depth.customProgramCacheKey = () => 'moved_depth'; return [two[0], depth];
  }
  // people: [{ at: t => ({ a, b, k, x, y, z, turn }), size, a, b (dyes) }]
  crowd(people, cloth) { const g = super.crowd(people, cloth); for (const m of this.meshes) m.geometry.setAttribute('normal', this.shared.normal); return g; }
  place(t) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), s = new THREE.Vector3(), v = new THREE.Vector3(); this.now = this.people.map(p => p.at(t));
    this.now.forEach((w, i) => { const S = (this.people[i].size || 1) * this.h.size; this.gait.setXYZ(i, w.a, w.b, w.k); m.compose(v.set(w.x, w.y, w.z || 0), q.setFromAxisAngle(up, w.turn), s.setScalar(S)); for (const o of this.meshes) o.setMatrixAt(i, m); }); this.gait.needsUpdate = true; for (const o of this.meshes) o.instanceMatrix.needsUpdate = true;
  }
}
