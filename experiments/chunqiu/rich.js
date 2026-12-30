// Rich desktop lighting wrapper for Spring & Autumn Wu-Yue River Town (~500 BCE).
import * as THREE from 'three';
import { LightProbeGridWebGL } from 'three/examples/jsm/lighting/LightProbeGridWebGL.js';
import { Air, phone, rich } from '../canal-street/rich.js';
export { Air, phone, rich };

const ask = new URLSearchParams(location.search);
const GRIDS = [[0, 6.0, 2, 110, 14.0, 96.0, 5, 2, 5, 4.0, 1.0]];
const grids = rich ? GRIDS.map(([x, y, z, w, h, d, nx, ny, nz], i) => {
  const g = new LightProbeGridWebGL(w, h, d, nx, ny, nz);
  g.position.set(x, y, z); g.priority = i; g.updateBoundingBox(); g._ensureTextures();
  return g;
}) : [];

const START = THREE.ShaderChunk.lights_fragment_begin;
const FROM = START.indexOf('#if NUM_LIGHT_PROBE_GRIDS > 0');
const END = START.indexOf('#endif', START.lastIndexOf('getLightProbeGridIrradiance')) + 6;
export const gain = { value: 1 };
export const hasGrid = { value: 0 };

export function bounced(s) {
  if (!rich) return;
  s.uniforms.gain = gain; s.uniforms.uHasGrid = hasGrid;
  s.fragmentShader = 'uniform float gain, uHasGrid;\n' + s.fragmentShader
    .replace('#include <lights_fragment_begin>', START.slice(0, FROM) + START.slice(END))
    .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE = min(gP - probesMin[0], probesMax[0] - gP) / 4.00 + 1.0;
      float gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
      if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[0], probesMin[0], probesMax[0], probesResolution[0], gP, gN) * gain, gW);
    }
    #endif`);
}

export async function light(name, scene) {
  if (rich) { scene.add(...grids); hasGrid.value = 0; }
  return null;
}

export function bake(three, scene, bounces = 1) { return { mended: [], text: '' }; }
