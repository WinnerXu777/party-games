// The light of the Ming city on the living people: its lanterns, the light thrown back in rooms, and its haze (the city's own look.js), and the shadows they throw.
import * as THREE from 'three';
import { HEAD, FOG, S } from './look.js';
const LAMPS = HEAD.slice(HEAD.indexOf('vec3 lampAt'));
/** makes a stuff of three.js take part. person: one of the crowd, whose place under the open sky comes from dressed.js (vOpen); otherwise a thing with a matrix of its own */
export function paint(m, person) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => {
    was.call(m, s); for (const k of ['uLamp', 'uLamp2', 'uBounce', 'uFogA', 'uFogB', 'uSunDir', 'uNight', 'uFog']) s.uniforms[k] = S[k]; s.uniforms.uIndoor = S.uRoom; // the clothes have a uRoom of their own
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>', `#include <project_vertex>\nvWP = (modelMatrix * ${person ? '' : 'instanceMatrix * '}vec4(transformed, 1.0)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform sampler2D uLamp, uLamp2; uniform vec3 uBounce, uFogA, uFogB, uSunDir; uniform float uNight, uIndoor, uFog;\n${LAMPS}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n{ vec3 gN = inverseTransformDirection(normal, viewMatrix), L = lampAt(vWP + gN * vec3(0.5, 0.3, 0.5)); float in_ = ${person ? 'step(vOpen, 0.7)' : '0.0'}; L *= mix(uIndoor * in_, 1.0, uNight); reflectedLight.indirectDiffuse += (in_ * uBounce * 0.8 + L * 0.7) * diffuseColor.rgb; }`)
      .replace('#include <tonemapping_fragment>', `gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(5.0));\n${FOG}\n#include <tonemapping_fragment>`); // not in aomap or opaque: the clothes put their own there
  }; m.customProgramCacheKey = () => key.call(m) + 'ming' + person;
}
/** the same for an animal or a cart, whose place is in its matrix: it stands on the ground where its own nought is */
export function beastShadow(depth) {
  const m = new THREE.ShadowMaterial({ transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { depth?.onBeforeCompile(s); s.uniforms.uSunDir = S.uSunDir; s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '').replace('#include <defaultnormal_vertex>', '').replace('#include <common>', '#include <common>\nuniform vec3 uSunDir;').replace('#include <worldpos_vertex>', `mat4 own_ = modelMatrix * instanceMatrix; vec4 worldPosition = own_ * vec4(transformed, 1.0); vec3 transformedNormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); { float base = own_[3].y, up = max(0.0, worldPosition.y - base); worldPosition.xz -= uSunDir.xz / max(uSunDir.y, 0.05) * up; worldPosition.y = base + 0.018; gl_Position = projectionMatrix * viewMatrix * worldPosition; if (distance(own_[3].xyz, cameraPosition) > 60.0) gl_Position = vec4(0.0, 0.0, -5.0, 1.0); }`);
    s.fragmentShader = s.fragmentShader.replace('( 1.0 - getShadowMask() )', 'smoothstep(0.3, 0.9, getShadowMask())'); };
  m.customProgramCacheKey = () => (depth ? depth.customProgramCacheKey() : 'cart') + 'flat'; return m;
}
/** the shadow of the crowd on the ground beneath it, as the city draws those of its animals: laid flat along the sun, and only where the sun reaches */
export function shadow(depth) {
  const m = new THREE.ShadowMaterial({ transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.onBeforeCompile = s => { depth.onBeforeCompile(s); s.uniforms.uSunDir = S.uSunDir; s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '').replace('#include <defaultnormal_vertex>', '').replace('#include <common>', '#include <common>\nuniform vec3 uSunDir;').replace('#include <worldpos_vertex>', `vec4 worldPosition = vec4(transformed, 1.0); vec3 transformedNormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); { float base = iWhere.y, up = max(0.0, worldPosition.y - base); worldPosition.xz -= uSunDir.xz / max(uSunDir.y, 0.05) * up; worldPosition.y = base + 0.018; gl_Position = projectionMatrix * viewMatrix * worldPosition; if (iD.w < 3500.0 || distance(iWhere.xyz, cameraPosition) > 60.0) gl_Position = vec4(0.0, 0.0, -5.0, 1.0); }`);
    s.fragmentShader = s.fragmentShader.replace('( 1.0 - getShadowMask() )', 'smoothstep(0.3, 0.9, getShadowMask())'); };
  m.customProgramCacheKey = () => depth.customProgramCacheKey() + 'flat'; return m;
}
