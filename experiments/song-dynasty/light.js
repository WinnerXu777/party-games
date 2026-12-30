// Soft light for the whole city, kept in three small 3D pictures that every surface reads.
//   sky:   how much sky each spot sees and from which side (24 looks from above, once)
//   lamps: the light of every lantern at once, however many there are, and the sunlight thrown back by the ground
//   ways:  where the lantern light comes from
// So shade gathers under eaves and in rooms, and streets glow at night, without a lamp costing anything while you walk.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

export const LOW = new THREE.Vector3(-76, -72, -3), SIZE = new THREE.Vector3(152, 214, 31);
const ask = new URLSearchParams(location.search);
export const phone = ask.has('phone') || (!ask.has('full') && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900);
const N = phone ? [138, 194, 22] : [228, 321, 34], D = phone ? 1536 : 3072;
const box = () => { const t = new THREE.WebGL3DRenderTarget(...N, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false }); t.texture.minFilter = t.texture.magFilter = THREE.LinearFilter; return t; };
const sky = box(), lit = box(), ways = box();
export const uniforms = { vSky: { value: sky.texture }, vLit: { value: lit.texture }, vWays: { value: ways.texture }, vLow: { value: LOW }, vSize: { value: SIZE } };
/** plan point to place in the pictures; heights lie closer together near the ground */
export const GLSL = `
precision highp sampler3D; uniform sampler3D vSky, vLit, vWays; uniform vec3 vLow, vSize;
vec3 inBox(vec3 p) { p = (p - vLow) / vSize; p.z = pow(max(p.z, 0.0), 0.6667); return p; }
float within(vec3 b) { vec3 d = min(b, 1.0 - b); return smoothstep(0.0, 0.03, min(d.x, min(d.y, d.z * 3.0))); }`;
const SLICE = `precision highp float; uniform float slice; uniform vec3 vLow, vSize; varying vec2 vUv;
vec3 spot() { return vLow + vSize * vec3(vUv, pow(slice, 1.5)); }
uniform highp sampler2D shade; uniform mat4 seen; float open(vec3 p) { vec4 q = seen * vec4(p.x, p.z, -p.y, 1.0); return step(q.z - 0.0012, texture2D(shade, q.xy).r); }`;
const V = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const make = (body, more = {}, blend = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: SLICE + body, depthTest: false, depthWrite: false, uniforms: { slice: { value: 0 }, vLow: uniforms.vLow, vSize: uniforms.vSize, shade: { value: null }, seen: { value: new THREE.Matrix4() }, ...more }, ...blend }));
const addUp = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, transparent: true };
const look = make('uniform vec3 way; uniform float part; void main() { gl_FragColor = vec4(way, 1.0) * open(spot()) * part; }', { way: { value: new THREE.Vector3() }, part: { value: 1 } }, addUp);
const throwBack = make(`uniform sampler2D list; uniform int count; uniform float lampOn, which;
void main() { vec3 p = spot(), sum = vec3(0.0), dir = vec3(0.0); float back = 0.0;
  if (which < 0.5) { for (int i = 0; i < 14; i++) { float f = float(i) + 0.5, r = sqrt(f / 14.0) * 4.6, a = f * 2.4; back += open(vec3(p.x + r * cos(a), p.y + r * sin(a), max(p.z - 1.3, 0.15) + 0.2 * mod(f, 3.0))); } back /= 14.0; }
  for (int i = 0; i < count; i++) { vec4 a = texelFetch(list, ivec2(i, 0), 0), b = texelFetch(list, ivec2(i, 1), 0); vec3 d = a.xyz - p; float q = dot(d, d) / (b.w * b.w); if (q > 1.0) continue; float k = a.w * (1.0 - q) * (1.0 - q) / (0.55 + dot(d, d)); sum += b.rgb * k; dir += normalize(d + 1e-4) * k * dot(b.rgb, vec3(0.3, 0.6, 0.1)); }
  gl_FragColor = which < 0.5 ? vec4(sum * lampOn, back) : vec4(dir * lampOn, 0.0); }`, { list: { value: null }, count: { value: 0 }, lampOn: { value: 1 }, which: { value: 0 } });

const depth = new THREE.WebGLRenderTarget(D, D, { depthTexture: new THREE.DepthTexture(D, D, THREE.UnsignedIntType) }); depth.depthTexture.minFilter = depth.depthTexture.magFilter = THREE.NearestFilter;
const eye = new THREE.OrthographicCamera(-125, 125, 125, -125, 1, 520), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false });
const HALF = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
function see(three, scene, way, quad) {                                                                        // what lies in the way, seen from one side of the sky
  eye.position.set(way.x * 260, way.z * 260, -way.y * 260).add(new THREE.Vector3(0, 0, -35)); eye.up.set(0, Math.abs(way.z) > 0.98 ? 0 : 1, Math.abs(way.z) > 0.98 ? 1 : 0); eye.lookAt(0, 0, -35); eye.updateMatrixWorld();
  const was = [scene.overrideMaterial, scene.background]; scene.overrideMaterial = flat; scene.background = null; three.setRenderTarget(depth); three.clear(); three.render(scene, eye); [scene.overrideMaterial, scene.background] = was;
  quad.material.uniforms.shade.value = depth.depthTexture; quad.material.uniforms.seen.value.copy(HALF).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
}
const slices = (three, box, quad) => { for (let i = 0; i < N[2]; i++) { quad.material.uniforms.slice.value = (i + 0.5) / N[2]; three.setRenderTarget(box, i); quad.render(three); } };
const keep = (three, f) => { const was = [three.autoClear, three.shadowMap.enabled, three.getRenderTarget(), three.shadowMap.autoUpdate]; three.autoClear = false; three.shadowMap.enabled = false; f(); [three.autoClear, three.shadowMap.enabled] = was; three.setRenderTarget(was[2]); };
/** once, after the city is built. Hide leaves and water first */
export function seeSky(three, scene, looks = 24) {
  keep(three, () => {
    three.setClearColor(0, 0); for (let i = 0; i < N[2]; i++) { three.setRenderTarget(sky, i); three.clear(); }
    for (let i = 0; i < looks; i++) { const z = 0.06 + 0.92 * (i + 0.5) / looks, r = Math.sqrt(1 - z * z), a = i * 2.39996, way = look.material.uniforms.way.value.set(r * Math.cos(a), r * Math.sin(a), z); look.material.uniforms.part.value = 1 / looks; see(three, scene, way, look); slices(three, sky, look); }
  });
}
const list = new Float32Array(4 * 512 * 2), listed = new THREE.DataTexture(list, 512, 2, THREE.RGBAFormat, THREE.FloatType); throwBack.material.uniforms.list.value = listed;
/** once for each time of day. sun: where it stands, in plan directions */
export function seeLamps(three, scene, sun, lamps, on) {
  lamps.slice(0, 512).forEach((l, i) => { list.set([...l.at, l.power], i * 4); list.set([...l.warm, l.far], (512 + i) * 4); }); listed.needsUpdate = true; const u = throwBack.material.uniforms; u.count.value = Math.min(512, lamps.length); u.lampOn.value = on;
  keep(three, () => { see(three, scene, sun, throwBack); u.which.value = 0; slices(three, lit, throwBack); u.which.value = 1; slices(three, ways, throwBack); });
}
