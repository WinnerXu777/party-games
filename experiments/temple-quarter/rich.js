// Rich computer-tier lighting for Temple Quarter:
// 1) Three 3D LightProbeGridWebGL volumes (Grand Forecourt, Main Hall Interior, South Approach)
//    supporting baked 2-bounce GI (optional graceful fallback if light/<mood>.bin is absent).
// 2) Eye adaptation inside the shaded Main Hall.
// 3) Reuses volumetric sun/moon rays (Air) from ../canal-street/rich.js.
import * as THREE from 'three';
import { LightProbeGridWebGL } from 'three/examples/jsm/lighting/LightProbeGridWebGL.js';
import { Air, phone, rich } from '../canal-street/rich.js';
export { Air, phone, rich };

const ask = new URLSearchParams(location.search);

// [cx, cy(up), cz(-north), width, height, depth, nx, ny, nz, fadeDist, boost]
// Grid 0: Grand Forecourt + Galleries + Gate (x -22..22, y 0..10, z -8..25 -> north -25..8)
// Grid 1: Main Hall Interior (x -10.5..10.5, y 1.2..6.8, z -20.5..-8.3 -> north 8.3..20.5)
// Grid 2: South Street Approach (x -18..18, y 0..8, z 25..36 -> north -36..-25)
const GRIDS = [
  [0, 5.0, 9.5, 48, 10.0, 36.0, 6, 2, 5, 2.2, 1.0],
  [0, 4.0, -14.4, 20.6, 5.4, 12.2, 4, 2, 4, 0.75, 1.7],
  [0, 4.0, 32.0, 40, 8.0, 11.0, 4, 2, 2, 1.8, 1.0]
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
      vec3 gE; float gW, soft[3], boost[3];
      ${GRIDS.map((g, i) => `soft[${i}] = ${g[9].toFixed(2)}; boost[${i}] = ${g[10].toFixed(2)};`).join(' ')}
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i++) {
        gE = min(gP - probesMin[i], probesMax[i] - gP) / soft[i] + 1.0;
        gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
        if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[i], probesMin[i], probesMax[i], probesResolution[i], gP, gN) * gain * boost[i], gW);
      }
      #pragma unroll_loop_end
    }
    #endif`);
}

const kept = {};
export async function light(name, scene) {
  if (!rich || ask.has('bake')) {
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

/** Eye adaptation: opens exposure smoothly when walking inside the dim Main Hall (north 8.2..20.5). */
export const dim = p => (rich && Math.abs(p.x) < 10.2 && p.z < -8.2 && p.z > -20.6 && p.y < 7.2 ? 1 : 0);

/** Bake 2-bounce SH light probes and return base64-encoded half-float binary. */
export function bake(three, scene, water, bounces = 1) {
  const wasGain = gain.value, wasHas = hasGrid.value;
  gain.value = 1;
  const bed = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 5).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x222a22, roughness: 1 })
  );
  bed.position.copy(water.position);
  water.visible = false;
  scene.add(bed);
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
    const bright = (x, y, z) => get(x, y, z, 0) + get(x, y, z, 1) + get(x, y, z, 2);
    const P = [];
    let fixed = 0;
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
      const near = [];
      for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        if (x + a >= 0 && x + a < X && y + b >= 0 && y + b < Y && z + c >= 0 && z + c < Z) near.push([x + a, y + b, z + c]);
      }
      const best = Math.max(...near.map(p => bright(...p)));
      const dark = bright(x, y, z) < best * 0.16;
      const from = dark ? near.filter(p => bright(...p) > best * 0.4) : [[x, y, z]];
      fixed += dark ? 1 : 0;
      P.push(Array.from({ length: 28 }, (_, k) => from.reduce((s, p) => s + get(...p, k), 0) / from.length));
    }
    const data = new Uint16Array(X * Y * 7 * S * 4);
    for (let t = 0; t < 7; t++) for (let q = 0; q < S; q++) {
      const z = Math.min(Z - 1, Math.max(0, q - 1));
      for (let i = 0; i < X * Y; i++) for (let c = 0; c < 4; c++) {
        data[((t * S + q) * X * Y + i) * 4 + c] = THREE.DataUtils.toHalfFloat(Math.max(-60000, Math.min(60000, P[z * X * Y + i][t * 4 + c])));
      }
    }
    out.push(new Uint8Array(data.buffer));
    return [fixed, P.length, Math.max(...P.map(p => p[0]))];
  });
  gain.value = wasGain;
  hasGrid.value = wasHas;
  three.setRenderTarget(null);
  three.toneMapping = tm;
  scene.remove(bed);
  water.visible = true;
  let raw = '';
  for (const b of out) for (let i = 0; i < b.length; i += 8192) raw += String.fromCharCode(...b.subarray(i, i + 8192));
  return { mended, text: btoa(raw) };
}
