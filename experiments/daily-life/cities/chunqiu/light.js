// The light of the Chunqiu city on the living people: sun and sky are those of three.js; how much sky and firelight each spot gets was worked out beforehand and is the city's own (look.js).
import { L, LIGHT as LOOK } from './look.js';
// the animals of experiments/moves have names of their own that are the same as three of the city's
const LIGHT = LOOK.replace(/\bv([ABC])\b/g, 'light$1');
/** makes a stuff of three.js take part. person: one of the crowd, otherwise a thing with a matrix of its own */
export function paint(m, person) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => {
    was.call(m, s); for (const k in L) s.uniforms[k.replace(/^v([ABC])$/, 'light$1')] ||= L[k];
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;').replace('#include <project_vertex>', `#include <project_vertex>\nvSpot = (modelMatrix * ${person ? '' : 'instanceMatrix * '}vec4(transformed, 1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSpot;\n${LIGHT}`)
      .replace('#include <lights_fragment_maps>', `vec3 gN = inverseTransformDirection(geometryNormal, viewMatrix); lookUp(vSpot, gN); vec3 gR = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
iblIrradiance += getIBLIrradiance(geometryNormal) * max(seen(gN), uDim); irradiance += warm(gN); radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * clamp(seen(gR) * 1.15, 0., 1.) + warm(gR) * .32 * (1. - material.roughness * .5);`)
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(14.));\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => key.call(m) + 'chunqiu' + person;
}
