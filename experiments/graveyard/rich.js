// Rich computer-tier lighting for Quarter 9: Graveyard:
// 1) 3D LightProbeGridWebGL bounced-light volume (graceful fallback to live courtyard IBL if light/<mood>.bin is absent).
// 2) Reuses volumetric sun/moon rays (Air) from ../canal-street/rich.js.
import * as THREE from 'three';
import { LightProbeGridWebGL } from 'three/examples/jsm/lighting/LightProbeGridWebGL.js';
import { Air, phone, rich } from '../canal-street/rich.js';
export { Air, phone, rich };

const ask = new URLSearchParams(location.search);

// Single broad hillside probe volume spanning the 32 x 36 m graveyard compound
const GRIDS = [
  [0, 5.2, 0.5, 36, 10.0, 40.0, 5, 2, 5, 2.5, 1.0]
];

const grids = rich ? GRIDS.map(([x, y, z, w, h, d, nx, ny, nz], i) => {
  const g = new LightProbeGridWebGL(w, h, d, nx, ny, nz);
  g.position.set(x, y, z);
  g.priority = i;
  g.updateBoundingBox();
  g._ensureTextures();
  return g;
}) : [];

const START = THREE.ShaderChunk.lights_fragment_begin;
const FROM = START.indexOf('#if NUM_LIGHT_PROBE_GRIDS > 0');
const END = START.indexOf('#endif', START.lastIndexOf('getLightProbeGridIrradiance')) + 6;
export const gain = { value: 1 };
export const hasGrid = { value: 0 };

export function bounced(s) {
  if (!rich) return;
  s.uniforms.gain = gain;
  s.uniforms.uHasGrid = hasGrid;
  s.fragmentShader = 'uniform float gain, uHasGrid;\n' + s.fragmentShader
    .replace('#include <lights_fragment_begin>', START.slice(0, FROM) + START.slice(END))
    .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE = min(gP - probesMin[0], probesMax[0] - gP) / 2.50 + 1.0;
      float gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
      if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[0], probesMin[0], probesMax[0], probesResolution[0], gP, gN) * gain, gW);
    }
    #endif`);
}

const kept = {};
const hasBakedGrid = !!document.querySelector('meta[name="has-light-grid"]');
export async function light(name, scene) {
  if (!rich || ask.has('bake') || !hasBakedGrid) {
    if (rich) { scene.add(...grids); hasGrid.value = 0; }
    return null;
  }
  try {
    const all = await (kept[name] ||= fetch(`light/${name}.bin`).then(r => {
      if (!r.ok) throw new Error('no light');
      return r.arrayBuffer();
    }).then(b => {
      let at = 0;
      return grids.map(g => {
        const { x, y, z } = g.resolution, n = x * y * 7 * (z + 2) * 4;
        const t = new THREE.Data3DTexture(new Uint16Array(b, at, n), x, y, 7 * (z + 2));
        at += n * 2;
        Object.assign(t, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, unpackAlignment: 1, needsUpdate: true });
        return t;
      });
    }));
    return () => {
      grids.forEach((g, i) => { g.texture = all[i]; });
      scene.add(...grids);
      hasGrid.value = 1;
    };
  } catch {
    hasGrid.value = 0;
    return null;
  }
}

export function bake(three, scene, bounces = 1) {
  const wasGain = gain.value, wasHas = hasGrid.value;
  gain.value = 1;
  const gl = three.getContext(), out = [], tm = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  for (let pass = 0; pass <= bounces; pass++) {
    hasGrid.value = pass > 0 ? 1 : 0;
    for (const g of grids) g.bake(three, scene, { cubemapSize: 8, near: 0.1, far: 90, pass });
  }
  const mended = grids.map(g => {
    const { x: X, y: Y, z: Z } = g.resolution, S = Z + 2;
    const slice = Array.from({ length: 7 * S }, (_, i) => {
      three.setRenderTarget(g._renderTarget, i);
      const b = new Float32Array(X * Y * 4);
      gl.readPixels(0, 0, X, Y, gl.RGBA, gl.FLOAT, b);
      return b;
    });
    const get = (x, y, z, k) => slice[(k >> 2) * S + 1 + z][(y * X + x) * 4 + (k & 3)];
    const P = [];
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
      P.push(Array.from({ length: 28 }, (_, k) => get(x, y, z, k)));
    }
    const data = new Uint16Array(X * Y * 7 * S * 4);
    for (let t = 0; t < 7; t++) for (let q = 0; q < S; q++) {
      const z = Math.min(Z - 1, Math.max(0, q - 1));
      for (let i = 0; i < X * Y; i++) for (let c = 0; c < 4; c++) {
        data[((t * S + q) * X * Y + i) * 4 + c] = THREE.DataUtils.toHalfFloat(Math.max(-60000, Math.min(60000, P[z * X * Y + i][t * 4 + c])));
      }
    }
    out.push(new Uint8Array(data.buffer));
    return [0, P.length];
  });
  gain.value = wasGain;
  hasGrid.value = wasHas;
  three.setRenderTarget(null);
  three.toneMapping = tm;
  let raw = '';
  for (const b of out) for (let i = 0; i < b.length; i += 8192) raw += String.fromCharCode(...b.subarray(i, i + 8192));
  return { mended, text: btoa(raw) };
}
