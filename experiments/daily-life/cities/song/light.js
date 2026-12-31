// The light of the Song city on the living people: its sky, lamps and thrown-back sunlight, which are kept in three small 3D pictures, and its haze (the city's own light.js and look.js).
import { air, bounce, HAZE } from './look.js';
import { uniforms as soft, GLSL as SOFT } from './city-light.js';
/** makes a stuff of three.js take part. person: one of the crowd, otherwise a thing with a matrix of its own */
export function paint(m, person) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => {
    was.call(m, s); Object.assign(s.uniforms, air, soft, { bounce });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', `#include <project_vertex>\nvW = (modelMatrix * ${person ? '' : 'instanceMatrix * '}vec4(transformed, 1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 bounce; varying vec3 vW;\n${HAZE}\n${SOFT}`)
      .replace('#include <lights_fragment_maps>', `vec3 Nw = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix), Np = vec3(Nw.x, -Nw.z, Nw.y), b = inBox(vec3(vW.x, -vW.z, vW.y) + Np * .3); float ins = within(b); vec4 S = texture(vSky, b), L = texture(vLit, b); vec3 W = texture(vWays, b).xyz;
        float seen = mix(1., clamp((S.a + 2. * dot(S.xyz, Np)) / max(1. + Np.z, .4), 0., 1.), ins); seen = mix(seen, seen * seen, .25); iblIrradiance += getIBLIrradiance(geometryNormal) * seen;
        irradiance += bounce * mix(.8, L.a, ins) * (.62 - .38 * Np.z) * mix(1., .35 + .65 * S.a, ins) + bounce * .09 * ins * (1. - S.a); float wl = length(W) + 1e-4; vec3 wd = W / wl; float sure = clamp(wl / (dot(L.rgb, vec3(.3, .6, .1)) + 1e-4), 0., 1.);
        irradiance += L.rgb * ins * mix(.8, 1.7 * pow(max(dot(wd, Np) * .6 + .4, 0.), 1.4), sure) * PI; radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * clamp(seen * 1.25 + .05, 0., 1.);`)
      .replace('#include <opaque_fragment>', 'airy = mix(1., mix(clamp(S.a * 3., 0., 1.), 1., smoothstep(12., 45., length(cameraPosition - vW))), ins); outgoingLight = hazy(min(outgoingLight, vec3(30.)), vW);\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => key.call(m) + 'song' + person;
}
