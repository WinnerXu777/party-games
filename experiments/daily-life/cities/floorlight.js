// The light on the living people in the cities that work out their light beforehand and then draw with one sun and shadow maps (Han, Qin, Six Dynasties): each has its own look.js.
// The people stand in the same light: what was worked out for the floor under their feet, laid down here as a map with one sheet for every metre and a half of height.
import * as THREE from 'three';
const CELL = 0.5, LOW = -2.35, STEP = 1.5, SHEETS = 16;
export class FloorLight {
  constructor([x0, y0, x1, y1]) { Object.assign(this, { x0, y0, W: Math.ceil((x1 - x0) / CELL), H: Math.ceil((y1 - y0) / CELL) }); const n = this.W * this.H * SHEETS; this.L = new Uint8Array(n * 4); this.D = new Uint8Array(n * 4); this.near = new Float32Array(n).fill(9); }
  /** s: a shape of kit.js, b: its light. Whatever looks up counts as floor */
  add(s, b) {
    const { W, H, L, D, near, x0, y0 } = this; for (let k = 0; k < s.k; k++) { if (s.q[k * 4 + 2] < 100) continue; const x = (s.p[k * 3] - x0) / CELL - .5, y = (s.p[k * 3 + 1] - y0) / CELL - .5, z = Math.floor((s.p[k * 3 + 2] + .02 - LOW) / STEP); if (z < 0 || z >= SHEETS || x < -3 || y < -3 || x > W + 3 || y > H + 3) continue;
      const a = Math.round(x), c = Math.round(y); for (let j = Math.max(0, c - 2); j <= Math.min(H - 1, c + 2); j++) for (let i = Math.max(0, a - 2); i <= Math.min(W - 1, a + 2); i++) { const d = (i - x) ** 2 + (j - y) ** 2, o = (z * H + j) * W + i; if (d >= near[o]) continue; near[o] = d; for (let e = 0; e < 4; e++) { L[o * 4 + e] = b.light[k * 4 + e]; D[o * 4 + e] = b.dir[k * 4 + e]; } } }
  }
  done() {
    const { W, H, L, D, near } = this, S = W * H, up = new Uint8Array(S); for (let o = 0; o < near.length; o++) { const c = o % S; if (near[o] < 9) { up[c] = 0; continue; } const b = o - S; if (b >= 0 && near[b] < 9 && up[c] < 2) { up[c]++; near[o] = near[b]; for (let e = 0; e < 4; e++) { L[o * 4 + e] = L[b * 4 + e]; D[o * 4 + e] = D[b * 4 + e]; } } else { L.set([225, 115, 95, 0], o * 4); D.set([127, 127, 0, 0], o * 4); } }
    const t = d => { const t = new THREE.DataArrayTexture(d, W, H, SHEETS); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }; return { uFloorL: { value: t(L) }, uFloorD: { value: t(D) }, uFloorB: { value: new THREE.Vector4(this.x0, this.y0, 1 / (W * CELL), 1 / (H * CELL)) } };
  }
}
const fragment = (COMMON, LIGHT) => 'varying vec3 vP; varying vec4 vL; varying vec2 vLamp;\n#define vD vec4(vLamp, 0., 0.)\n' + COMMON + LIGHT.replace(/^\s*in vec3 vP.*$/m, '');
/** look: { COMMON, LIGHT, more: its own uniforms besides those of all, key } of the city. Makes a stuff of three.js take the city's light. person: one of the crowd (y up, its place in iWhere), otherwise a thing (z up, a matrix each) */
export const painter = ({ COMMON, LIGHT, more = [], key: city }, U, floor) => (m, person) => {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => {
    was.call(m, s); Object.assign(s.uniforms, floor); for (const k of ['uTime', 'uClip', 'uSun', 'uSunCol', 'uNine', 'uBounce', 'uLampCol', 'uFogCol', 'uFog', 'uMood', 'uSky', 'uSkyK', 'uNear', 'uFar', 'uNearM', 'uFarM', 'uTexel', 'uShadowOn', ...more]) s.uniforms[k] = U[k];
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec4 vL; varying vec2 vLamp; uniform mediump sampler2DArray uFloorL, uFloorD; uniform vec4 uFloorB;').replace('#include <project_vertex>', `#include <project_vertex>
      { vec3 o_ = ${person ? 'vec3(iWhere.x, -iWhere.z, iWhere.y)' : 'instanceMatrix[3].xyz'}, q_ = vec3((o_.xy - uFloorB.xy) * uFloorB.zw, floor((o_.z + .02 - (${LOW})) / ${STEP.toFixed(1)})); vP = (modelMatrix * ${person ? '' : 'instanceMatrix * '}vec4(transformed, 1.)).xyz; vL = textureLod(uFloorL, q_, 0.); vL.yz = max(vL.yz, vec2(.17, .14)); vLamp = textureLod(uFloorD, q_, 0.).xy; }`);
    const cloth = s.fragmentShader.includes('varying vec4 vMore'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#define TAPS 6\n#include <common>\n' + fragment(COMMON, LIGHT)).replace('#include <opaque_fragment>', `if (vP.z < uClip) discard; { vec3 a_ = min(diffuseColor.rgb, vec3(.92)); ${cloth ? 'a_ *= mix(.5, 1., smoothstep(.05, .6, vMore.y * 1.25));' + (/\bint what\b/.test(s.fragmentShader) ? ' if (what == 3) a_ *= vec3(1.1, 1.02, 1.);' : '') : person ? 'a_ *= vec3(1.1, 1.02, 1.);' : ''} outgoingLight = air(light(a_, inverseTransformDirection(normal, viewMatrix), inverseTransformDirection(nonPerturbedNormal, viewMatrix), roughnessFactor, metalnessFactor, 0., hash(gl_FragCoord.xy)), vP); }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => key.call(m) + city + person;
};
