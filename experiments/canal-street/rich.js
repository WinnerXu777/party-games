// The richer picture for computers. A phone gets none of this: `rich` is false there, and it loads no file named here.
import * as THREE from 'three';
import { LightProbeGridWebGL } from 'three/examples/jsm/lighting/LightProbeGridWebGL.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
const ask = new URLSearchParams(location.search); export const phone = matchMedia('(pointer: coarse)').matches && !(matchMedia('(any-pointer: fine)').matches && Math.min(screen.width, screen.height) >= 700), /* a laptop with a touch screen is a computer */ rich = !phone && !ask.has('plain');

// ---- light that bounces: a grid of points that know what light arrives there from every side. Worked out once by bake() below, stored in light/, and read by every material.
// [middle x, height, -middle y, width, height, depth, points each way, how softly it ends in metres]
const GRIDS = [[0, 4, 0, 44, 10, 15.2, 22, 5, 8, 1.2], [8, 3.4, 14.3, 16, 6.8, 13.4, 8, 4, 7, 0.6], [3, 1.75, -9.5, 13.6, 3.3, 4.9, 9, 3, 4, 0.25]];
const grids = rich ? GRIDS.map(([x, y, z, w, h, d, nx, ny, nz], i) => { const g = new LightProbeGridWebGL(w, h, d, nx, ny, nz); g.position.set(x, y, z); g.priority = i; g.updateBoundingBox(); g._ensureTextures(); return g; }) : [];
const START = THREE.ShaderChunk.lights_fragment_begin, FROM = START.indexOf('#if NUM_LIGHT_PROBE_GRIDS > 0'), END = START.indexOf('#endif', START.lastIndexOf('getLightProbeGridIrradiance')) + 6;
export const gain = { value: 1 };
/** lets a material take its soft light from the grids, and from the one picture of the street where no grid reaches */
export function bounced(s) {
  if (!rich) return; s.uniforms.gain = gain; s.fragmentShader = 'uniform float gain;\n' + s.fragmentShader.replace('#include <lights_fragment_begin>', START.slice(0, FROM) + START.slice(END)).replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    { vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix), gE; float gW, soft[3], boost[3]; boost[0] = 1.0; boost[1] = 1.5; boost[2] = 1.0; ${GRIDS.map((g, i) => `soft[${i}] = ${g[9].toFixed(2)};`).join(' ')}
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i++) { gE = min(gP - probesMin[i], probesMax[i] - gP) / soft[i] + 1.0; gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0); if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[i], probesMin[i], probesMax[i], probesResolution[i], gP, gN) * gain * boost[i], gW); }
      #pragma unroll_loop_end
    }
    #endif`);
}
const kept = {}; export async function light(name, scene) {
  if (!rich || ask.has('bake')) { if (rich) scene.add(...grids); return; } const all = await (kept[name] ||= fetch(`light/${name}.bin`).then(r => { if (!r.ok) throw new Error('no light'); return r.arrayBuffer(); }).then(b => { let at = 0; return grids.map(g => { const { x, y, z } = g.resolution, n = x * y * 7 * (z + 2) * 4, t = new THREE.Data3DTexture(new Uint16Array(b, at, n), x, y, 7 * (z + 2)); at += n * 2; Object.assign(t, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, unpackAlignment: 1, needsUpdate: true }); return t; }); }));
  return () => { grids.forEach((g, i) => { g.texture = all[i]; }); scene.add(...grids); };
}
/** how much wider the eye opens here: inside the inn it is darker, and one gets used to that */
export const dim = p => (rich && p.x > -4 && p.x < 10 && p.z < -7.2 && p.z > -12 && p.y < 3.4 ? 1 : 0);
/** works the light out and gives it back as bytes (base64). Points that ended up inside a wall take the light of their neighbours */
export function bake(three, scene, water, bounces = 2) {
  const was = gain.value; gain.value = 1;
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(128, 6.02).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2c3426, roughness: 1 })); bed.position.copy(water.position); water.visible = false; scene.add(bed); const gl = three.getContext(), out = [], tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping;
  for (let pass = 0; pass <= bounces; pass++) for (const g of grids) g.bake(three, scene, { cubemapSize: 16, near: 0.05, far: 90, pass });
  const mended = grids.map(g => {
    const { x: X, y: Y, z: Z } = g.resolution, S = Z + 2, slice = Array.from({ length: 7 * S }, (_, i) => { three.setRenderTarget(g._renderTarget, i); const b = new Float32Array(X * Y * 4); gl.readPixels(0, 0, X, Y, gl.RGBA, gl.FLOAT, b); return b; }), get = (x, y, z, k) => slice[(k >> 2) * S + 1 + z][(y * X + x) * 4 + (k & 3)], bright = (x, y, z) => get(x, y, z, 0) + get(x, y, z, 1) + get(x, y, z, 2), P = []; let fixed = 0;
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) { const near = []; for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (x + a >= 0 && x + a < X && y + b >= 0 && y + b < Y && z + c >= 0 && z + c < Z) near.push([x + a, y + b, z + c]); const best = Math.max(...near.map(p => bright(...p))), dark = bright(x, y, z) < best * 0.16, from = dark ? near.filter(p => bright(...p) > best * 0.4) : [[x, y, z]]; fixed += dark; P.push(Array.from({ length: 28 }, (_, k) => from.reduce((s, p) => s + get(...p, k), 0) / from.length)); }
    const data = new Uint16Array(X * Y * 7 * S * 4); for (let t = 0; t < 7; t++) for (let q = 0; q < S; q++) { const z = Math.min(Z - 1, Math.max(0, q - 1)); for (let i = 0; i < X * Y; i++) for (let c = 0; c < 4; c++) data[((t * S + q) * X * Y + i) * 4 + c] = THREE.DataUtils.toHalfFloat(Math.max(-60000, Math.min(60000, P[z * X * Y + i][t * 4 + c]))); } out.push(new Uint8Array(data.buffer)); return [fixed, P.length, Math.max(...P.map(p => p[0]))];
  }); gain.value = was; three.setRenderTarget(null); three.toneMapping = tm; scene.remove(bed); water.visible = true; let raw = ''; for (const b of out) for (let i = 0; i < b.length; i += 8192) raw += String.fromCharCode(...b.subarray(i, i + 8192)); return { mended, text: btoa(raw) };
}

// ---- sun rays in the air: walks from the eye to what is seen and asks the sun's shadow map on the way. Half as wide and high, then smoothed without crossing edges
export class Air extends Pass {
  constructor(camera, sun, depth) {
    super(); Object.assign(this, { camera, sun, depth, amount: 0.02, target: new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }) }); const v = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', far = 'uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }', u = { tDepth: { value: null }, nf: { value: new THREE.Vector2() } };
    this.march = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...u, tSun: { value: null }, toSun: { value: null }, back: { value: null }, cam: { value: null }, dir: { value: new THREE.Vector3() } }, vertexShader: v, fragmentShader: `${far} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }` }));
    this.add = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...u, tDiffuse: { value: null }, tAir: { value: this.target.texture }, px: { value: new THREE.Vector2() }, sunlight: { value: new THREE.Color() } }, vertexShader: v, fragmentShader: `${far} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }` }));
  }
  setSize(w, h) { this.target.setSize(Math.ceil(w / 2), Math.ceil(h / 2)); this.add.material.uniforms.px.value.set(1 / Math.ceil(w / 2), 1 / Math.ceil(h / 2)); }
  render(three, write, read) {
    const m = this.march.material.uniforms, a = this.add.material.uniforms, s = this.sun; m.tDepth.value = this.depth(); m.nf.value.set(this.camera.near, this.camera.far); m.tSun.value = s.shadow.map.depthTexture; m.toSun.value = s.shadow.matrix; m.back.value = this.camera.projectionMatrixInverse; m.cam.value = this.camera.matrixWorld; m.dir.value.copy(s.position).sub(s.target.position).normalize(); a.tDepth.value = m.tDepth.value; a.nf.value = m.nf.value; a.tDiffuse.value = read.texture; a.sunlight.value.copy(s.color).multiplyScalar(s.intensity * this.amount);
    three.setRenderTarget(this.target); this.march.render(three); three.setRenderTarget(this.renderToScreen ? null : write); this.add.render(three);
  }
}
