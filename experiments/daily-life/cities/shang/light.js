// The light of the Shang city on the living people: sun, sky and fires are those of three.js and need nothing; the darkness of rooms and the haze are the city's own (look.js).
import { all, HAZE, ROOMS } from './look.js';
/** makes a stuff of three.js take part. person: one of the crowd, otherwise a thing with a matrix of its own */
export function paint(m, person) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => {
    was.call(m, s); for (const k of ['uSun', 'uHaze', 'uGlow', 'uThick', 'uLow', 'uBase', 'roomA', 'roomB']) s.uniforms[k] = all[k];
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;').replace('#include <project_vertex>', `#include <project_vertex>\nvSpot = (modelMatrix * ${person ? '' : 'instanceMatrix * '}vec4(transformed, 1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSpot; uniform vec4 roomA[${ROOMS}]; uniform vec3 roomB[${ROOMS}];\n${HAZE}
      float roomDark() { float k = 1.; for (int i = 0; i < ${ROOMS}; i++) { vec3 a = vSpot - roomA[i].xyz, b = roomB[i] - vSpot; float e = min(min(min(a.x, b.x), min(a.z, b.z)), min(a.y + 1., b.y)); k = min(k, mix(1., roomA[i].w, smoothstep(-.7, 2.2, e))); } return k; }`)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n{ float k_ = roomDark(); reflectedLight.indirectDiffuse *= k_; reflectedLight.indirectSpecular *= mix(k_, 1., .25); }')
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(14.));\n#include <opaque_fragment>').replace('#include <fog_fragment>', 'gl_FragColor.rgb = hazed(gl_FragColor.rgb, vSpot);');
  }; m.customProgramCacheKey = () => key.call(m) + 'shang' + person;
}
