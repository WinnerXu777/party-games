// How the Shang city is lit and drawn: sky, sun with two rings of shadow, haze, surfaces, water, leaves, fire, smoke, birds and the last grading of the picture.
import * as THREE from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { WATER, height, cover, stream } from './ground.js';
import { CANAL, EDGE, LINES, POND, soil, toCanal, toPond } from './plan.js';

const ask = new URLSearchParams(location.search);
export const still = ask.has('still');
export const phone = ask.has('phone') || (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900);
const rich = !phone;
export const at = (x, y, z) => new THREE.Vector3(x, z, -y);

export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.toneMapping = THREE.NoToneMapping; three.info.autoReset = false;
document.body.prepend(three.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(58, 1, 0.12, 4200), plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2; scene.add(plan);

// ---- pictures
const loader = new THREE.TextureLoader(), waiting = [], wide = Math.min(rich ? 16 : 4, three.capabilities.getMaxAnisotropy());
export const ready = () => Promise.all(waiting);
export const loaded = { n: 0, of: 0 };
const FINER = new Set(['rammed', 'thatch', 'earth', 'grass', 'plank', 'log', 'bark', 'lime'].flatMap(n => [`${n}_col`, `${n}_nor`]));   // these come twice as fine on a computer
function pic(name, { colour = false, size = 1, high = size, clampIt = false } = {}) {
  const t = new THREE.Texture(); t.flipY = false; t.anisotropy = wide; t.wrapS = t.wrapT = clampIt ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.repeat.set(1 / size, 1 / high); if (colour) t.colorSpace = THREE.SRGBColorSpace;
  loaded.of++; waiting.push(loader.loadAsync(`tex/${name}${rich && FINER.has(name) ? '_2k' : ''}.webp`).then(q => { t.image = q.image; t.needsUpdate = true; loaded.n++; })); return t;
}
const spots = (() => {                                            // four soft noises in one small picture that repeats
  const n = 256, d = new Uint8Array(n * n * 4); let q = 77; const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let c = 0; c < 4; c++) { const H = new Float32Array(n * n); [4, 8, 16, 32, 64].forEach((g, k) => { const L = Float32Array.from({ length: g * g }, r); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * g, v = y / n * g, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const w = (i, j) => L[(j % g) * g + i % g]; H[y * n + x] += ((w(i, j) * (1 - a) + w(i + 1, j) * a) * (1 - b) + (w(i, j + 1) * (1 - a) + w(i + 1, j + 1) * a) * b - 0.5) * 0.58 ** k; } }); let s = 0; for (const h of H) s += h * h; s = Math.sqrt(s / H.length); H.forEach((h, i) => { d[i * 4 + c] = Math.max(0, Math.min(255, 127.5 + h / s * 42)); }); }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
})();

// ---- what all surfaces share
const ROOMS = 8;
const all = { uTime: { value: 0 }, spots: { value: spots }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uHaze: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uThick: { value: 0.001 }, uLow: { value: 0.012 }, uBase: { value: 0 }, uWet: { value: 0 }, tRoof: { value: null }, roomA: { value: Array.from({ length: ROOMS }, () => new THREE.Vector4(0, 0, 0, 1)) }, roomB: { value: Array.from({ length: ROOMS }, () => new THREE.Vector3()) } };
const HAZE = `uniform vec3 uSun, uHaze, uGlow; uniform float uThick, uLow, uBase;
  vec3 hazed(vec3 c, vec3 w) { vec3 d = w - cameraPosition; float l = length(d); d /= l; float low = exp(-max(0.0, (w.y + cameraPosition.y) * 0.5) * uLow); float f = 1.0 - exp(-l * (uThick * low + uBase)); return mix(c, mix(uHaze, uGlow, pow(max(dot(d, uSun), 0.0), 5.0)), f); }`;
const SP = 'uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 3.0; }';
// how high the highest thing stands over every spot: what lies below it stays dry
const YARD = [-190, -202, 312, 382], ROOF = `uniform sampler2D tRoof; float roofOver(vec2 p) { vec2 u = vec2(p.x - (${YARD[0]}.0), ${YARD[1] + YARD[3]}.0 - p.y) / vec2(${YARD[2]}.0, ${YARD[3]}.0); return u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0 ? -50.0 : texture2D(tRoof, u).r; }`;
/** rings of drops on still water: a push on the direction of the surface */
const RINGS = `vec2 rings(vec2 p, float time) { vec2 o = vec2(0.0); for (int k = 0; k < 3; k++) { vec2 q = p * (2.6 + float(k) * 0.7) + float(k) * 7.31, g = floor(q), f = fract(q) - 0.5; float h = fract(sin(dot(g, vec2(127.1, 311.7))) * 43758.5453), t = fract(time * (0.9 + 0.3 * h) + h * 9.0); vec2 c = f - (vec2(h, fract(h * 57.0)) - 0.5) * 0.4; float r = length(c); o += c / max(r, 0.02) * sin((r - t * 0.45) * 60.0) * smoothstep(0.07, 0.0, abs(r - t * 0.45)) * (1.0 - t); } return o; }`;
const T = (255 / 160).toFixed(4);
/** gives a material the colours of the points, the haze, dark rooms and its own touches. body: changes diffuseColor; rough: changes roughnessFactor; bend: moves the points */
function dress(m, { head = '', body = '', rough = '', nor = '', bend = '', glow = false, leaf = false, more = {}, vhead = '', pools = false } = {}) {
  const WETTER = `\nif (uWet > 0.0) { damp_ = uWet * smoothstep(-0.55, -0.25, vW.y - roofOver(vW.xz)) * mix(0.35, 1.0, smoothstep(0.1, 0.8, abs(vWN.y))); ${pools ? 'float low_ = smoothstep(0.10, 0.42, sp(vW.xz * 0.047).g * 0.6 + sp(vW.xz * 0.19).r * 0.35 + 0.5 * (vTint.b * 0.6275)) * smoothstep(0.985, 0.998, vWN.y) * (1.0 - vTint_.y); pool_ = damp_ * low_; damp_ = max(damp_, pool_);' : ''} diffuseColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.56, 0.54), damp_); diffuseColor.rgb *= 1.0 - 0.45 * pool_; }`;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, all, more);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 tint; varying vec4 vTint; varying vec3 vW; varying vec3 vWN; varying vec2 vAt; uniform float uTime;\n${vhead}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvTint = vec4(tint.rgb * ${T}, tint.a); vAt = uv;\n${bend}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n{ vec4 w = vec4(transformed, 1.0); vec3 n = objectNormal;\n#ifdef USE_INSTANCING\nw = instanceMatrix * w; n = mat3(instanceMatrix) * n;\n#endif\nvW = (modelMatrix * w).xyz; vWN = normalize(mat3(modelMatrix) * n); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vTint; varying vec3 vW; varying vec3 vWN; varying vec2 vAt; uniform float uTime; uniform vec4 roomA[${ROOMS}]; uniform vec3 roomB[${ROOMS}];\nuniform float uWet; ${ROOF}\n${RINGS}\n${SP}\n${HAZE}\n${head}\nfloat damp_ = 0.0, pool_ = 0.0;
      float rooms() { float k = 1.0; for (int i = 0; i < ${ROOMS}; i++) { vec3 a = vW - roomA[i].xyz, b = roomB[i] - vW; float e = min(min(min(a.x, b.x), min(a.z, b.z)), min(a.y + 1.0, b.y)); k = min(k, mix(1.0, roomA[i].w, smoothstep(-0.7, 2.2, e))); } return k; }`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n{ vec4 big = sp(vW.xz * 0.021 + vW.y * 0.013), small = sp(vW.xz * 0.23 + vW.yx * 0.17); ${body} }\ndiffuseColor.rgb *= vTint.rgb;${WETTER}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}\nif (uWet > 0.0) { roughnessFactor = mix(roughnessFactor, ${leaf ? '0.45' : '0.40'}, damp_ * 0.8); roughnessFactor = mix(roughnessFactor, 0.04, pool_); }`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${nor}\n${pools ? 'if (pool_ > 0.0) { vec2 q_ = rings(vW.xz, uTime) * 0.10 * smoothstep(16.0, 4.0, distance(vW, cameraPosition)); normal = normalize(mix(normal, normalize((viewMatrix * vec4(q_.x, 1.0, q_.y, 0.0)).xyz), pool_)); }' : ''}`)
      .replace('#include <aomap_fragment>', `float shut = rooms(), open = mix(0.12, 1.0, clamp(vTint.a, 0.0, 1.0)); reflectedLight.indirectDiffuse *= open * shut; reflectedLight.indirectSpecular *= open * mix(shut, 1.0, 0.25);${leaf ? `
        { vec3 V = normalize(cameraPosition - vW); float th = pow(max(dot(-V, uSun), 0.0), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.25, 1.15, 0.45) * uGlow * th * 0.9 * clamp(vTint.a, 0.0, 1.0); }` : ''}`)
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(14.0));\n#include <opaque_fragment>').replace('#include <fog_fragment>', 'gl_FragColor.rgb = hazed(gl_FragColor.rgb, vW);');
    if (leaf) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
    if (glow) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vTint.rgb;');
  };
  m.customProgramCacheKey = () => JSON.stringify([head, body, rough, nor, bend, glow, leaf, vhead, pools]); return m;
}
const both = { side: THREE.DoubleSide };
const std = o => new THREE.MeshStandardMaterial({ roughness: 0.9, ...o });
const scan = (name, size, { bump = 1, high = size, rough = 0.92, ...o } = {}, d) => dress(std({ map: pic(`${name}_col`, { colour: true, size, high }), normalMap: pic(`${name}_nor`, { size, high }), normalScale: new THREE.Vector2(bump, bump), roughness: rough, ...o }), d);
const plain = (o, d) => dress(std(o), d);
const DAMP = 'float foot = exp(-max(0.0, vW.y) * 1.5) * step(abs(vWN.y), 0.6); diffuseColor.rgb *= 1.0 - 0.34 * foot * (0.7 + 0.5 * small.r); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.12, 0.14, 0.05), clamp(foot * 0.5 * small.g + 0.04, 0.0, 0.35) * step(abs(vWN.y), 0.6));';
const SWAY = k => `{ float a = uTime * 1.3 + position.x * 0.5 + position.y * 0.7; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * min(uv.y, 2.5) * ${k}; }`;
const BRONZE = { metalness: 1, roughness: 0.34 };
const PATINA = 'float p = smoothstep(0.35, 1.5, small.r + big.g * 0.5 - vWN.y * 0.3); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.27, 0.20), p * 0.55);';
const maskLow = { value: pic('mask_low') };
export const M = {
  rammed: scan('rammed', 3, { bump: 0.85, rough: 0.96 }, { body: `diffuseColor.rgb *= 1.0 + 0.13 * big.r + 0.07 * small.b; float run = smoothstep(0.4, 1.6, sp(vec2((vW.x + vW.z) * 0.30, vW.y * 0.022)).g) * step(abs(vWN.y), 0.6); diffuseColor.rgb *= 1.0 - 0.28 * run; float sun_ = smoothstep(0.75, 0.98, vWN.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.19, 0.07), sun_ * smoothstep(0.1, 1.2, small.g + big.b) * 0.6 * step(1.2, vW.y)); ${DAMP}` }),
  thatch: scan('thatch', 2.2, { bump: 1.4, rough: 0.97, ...both }, { body: 'diffuseColor.rgb *= 1.0 + 0.16 * big.r + 0.12 * small.r; diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.33)) * vec3(0.98, 0.96, 0.92), clamp(0.30 + 0.4 * big.g, 0.0, 0.7)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.13, 0.03), smoothstep(0.7, 1.9, small.b + big.b) * 0.5);' }),
  trod: scan('earth', 2.6, { bump: 0.7, rough: 0.95 }, { body: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * vec3(1.35, 1.02, 0.70), 0.6) * (1.12 + 0.12 * big.r + 0.10 * small.g);' }),
  plank: scan('plank', 1.5, { rough: 0.84 }, { body: 'diffuseColor.rgb *= 1.0 + 0.14 * small.r;' }),
  log: scan('log', 0.9, { high: 1.8, bump: 1.2, rough: 0.9 }, { body: `diffuseColor.rgb *= 1.0 + 0.12 * small.r + 0.10 * big.g; diffuseColor.rgb *= 1.0 - 0.45 * smoothstep(-1.2, -1.95, vW.y);` }),
  bark: scan('bark', 1.4, { bump: 1.6, rough: 0.97 }, { body: 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.17, 0.05), smoothstep(0.2, 1.6, small.g - vWN.x) * 0.35);' }),
  lime: scan('lime', 2.4, { bump: 0.8, rough: 0.93 }, { body: `float peel = smoothstep(1.15, 1.45, small.r + 0.7 * sp(vW.xy * 0.9 + vW.zy * 0.9).g + 0.8 * exp(-max(0.0, vW.y) * 1.2)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.29, 0.15), peel * 0.75); ${DAMP}` }),
  mural: plain({ map: pic('mural_col', { colour: true }), normalMap: pic('lime_nor', { size: 0.5 }), roughness: 0.92 }),
  lacquer: plain({ normalMap: pic('log_nor', { size: 0.9, high: 1.8 }), normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.46 }, { body: 'diffuseColor.rgb *= 1.0 + 0.16 * small.r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.14, 0.09), smoothstep(1.2, 1.9, small.g + exp(-max(0.0, vW.y) * 2.0)) * 0.5);', rough: 'roughnessFactor = clamp(0.44 + 0.16 * sp(vW.xy * 0.7 + vW.zy * 0.7).g, 0.26, 0.8);' }),
  beam: plain({ map: pic('beam_col', { colour: true, size: 2.0, high: 0.5 }), roughness: 0.55 }),
  bronze: plain({ ...BRONZE, normalMap: pic('mask_nor'), normalScale: new THREE.Vector2(1.5, 1.5) }, { head: 'uniform sampler2D maskLow;', more: { maskLow }, body: `${PATINA} float dn = texture2D(maskLow, vAt).r; diffuseColor.rgb *= 1.0 - 0.80 * dn;`, rough: 'roughnessFactor = mix(roughnessFactor, 0.85, texture2D(maskLow, vAt).r * 0.8);' }),
  bronzeL: plain({ ...BRONZE, normalMap: pic('lei_nor', { size: 1 }), normalScale: new THREE.Vector2(1.1, 1.1) }, { body: PATINA }),
  bronzeP: plain({ ...BRONZE, roughness: 0.3 }, { body: PATINA }),
  pot: plain({ normalMap: pic('lime_nor', { size: 0.6 }), normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.9 }, { body: 'diffuseColor.rgb *= 1.0 + 0.15 * small.r + 0.12 * sin(vW.y * 90.0) * 0.5; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05), smoothstep(0.8, 1.9, small.b) * 0.5);' }),
  stone: scan('lime', 1.6, { bump: 1.5, rough: 0.86 }, { body: `diffuseColor.rgb = vec3(0.36, 0.35, 0.32) * (diffuseColor.r * 1.35) * (1.0 + 0.2 * small.g); ${DAMP}` }),
  smooth: plain({ roughness: 0.5 }), skin: plain({ roughness: 0.72 }),
  cloth: plain({ normalMap: pic('lime_nor', { size: 0.5 }), normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.95, ...both }, { body: 'diffuseColor.rgb *= 1.0 + 0.10 * small.r;' }),
  little: plain({ ...both }, { body: `if (vAt.y > 0.5) { ${PATINA} } else diffuseColor.rgb *= 1.0 + 0.10 * small.r;`, rough: 'roughnessFactor = vAt.x;', nor: 'metalnessFactor = vAt.y;' }),   // many stuffs in one mesh: uv holds how rough and whether of metal (join)
  flag: plain({ roughness: 0.95, ...both }, { bend: SWAY('0.035') }),
  banner: plain({ map: pic('banner_col', { colour: true }), roughness: 0.9, ...both }, { bend: `{ float k = uv.y; float a = uTime * 1.9 + position.x + uv.y * 4.0; transformed.y += (sin(a) * 0.16 + 0.05 * sin(a * 2.3 + uv.x * 4.0)) * k; transformed.x += 0.10 * sin(a * 0.7) * k; }` }),
  mat: scan('thatch', 0.7, { bump: 0.7, ...both }),
  dark: plain({ color: 0x0b0806, roughness: 1 }),
  ember: plain({ color: 0x120804, emissive: 0xff5a14, emissiveIntensity: 3, roughness: 1 }, { glow: true, more: {}, body: '' }),
  molten: plain({ color: 0x301000, emissive: 0xff7a1c, emissiveIntensity: 7, roughness: 0.4 }, { glow: true })
};
// ---- leaves: one picture of 2 x 2 sprays; edges by coverage, so that they stay full and soft from afar
const leafy = (bend) => dress(std({ map: pic('leaves', { colour: true, clampIt: true }), alphaTest: 0.32, roughness: 0.78, alphaToCoverage: true, ...both }), { leaf: true, bend, body: 'diffuseColor.a = clamp((diffuseColor.a - 0.40) / max(fwidth(diffuseColor.a), 0.0001) + 0.72, 0.0, 1.0); diffuseColor.rgb *= 1.0 + 0.16 * big.r + 0.18 * small.g;' });
M.leaf = leafy(`{ float k = clamp(position.y * 0.12, 0.0, 1.0); vec3 o = vec3(instanceMatrix[3].xyz); float a = uTime * 1.1 + o.x * 0.7 + o.z * 0.9; transformed += vec3(sin(a + position.y * 0.6), 0.35 * sin(a * 2.3 + position.x * 2.0), cos(a * 0.83 + position.z)) * 0.055 * k; transformed += normal * 0.02 * sin(a * 3.1 + position.x * 5.0 + position.z * 4.0); }`);
M.blade = leafy(`{ vec3 o = vec3(instanceMatrix[3].xyz); float a = uTime * 1.7 + o.x * 0.35 + o.z * 0.5; transformed.xz += vec2(sin(a) + 0.4 * sin(a * 2.6), cos(a * 0.7)) * 0.10 * position.y * position.y; }`);
M.leafBark = M.bark;

/** the material of the townspeople: one for cloth, skin, hair, eyes, fur, bronze, straw and clay. move: how a body moves */
export function dressed(move, { vhead, bend }) {
  const m = plain({ normalMap: pic('lime_nor', { size: 0.5 }), normalScale: new THREE.Vector2(0.45, 0.45), ...both }, { vhead: `${move}\n${vhead}`, head: vhead, bend, body: 'if (vStuff < 0.5) { float weave = sin(vAt.x * 260.0) * sin(vAt.y * 260.0) * smoothstep(1.3, 0.3, max(fwidth(vAt.x), fwidth(vAt.y)) * 260.0); diffuseColor.rgb *= 1.0 + 0.10 * small.r + 0.06 * weave; } else if (vStuff > 7.5 && vStuff < 8.5) { vec2 g = abs(fract(vAt) - 0.5); float d = max(g.x, g.y), k = smoothstep(0.30, 0.20, abs(fract(d * 5.0) - 0.5)) * step(0.10, d + step(0.0, fract(vAt.x) - 0.5) * 0.2); diffuseColor.rgb *= mix(vec3(0.75), vec3(1.9, 4.2, 3.0), k * 0.75 * smoothstep(1.2, 0.3, max(fwidth(vAt.x), fwidth(vAt.y)) * 3.0) + 0.12); } else if (vStuff > 3.5 && vStuff < 4.5) diffuseColor.rgb *= 1.0 + 0.16 * small.g + 0.10 * sp(vAt * vec2(0.9, 0.25)).b;',
    rough: 'float is_ = floor(vStuff + 0.5); roughnessFactor = is_ == 0.0 ? 0.92 : is_ == 1.0 ? 0.56 : is_ == 2.0 ? 0.42 : is_ == 3.0 ? 0.08 : is_ == 4.0 ? 0.70 : is_ == 5.0 ? 0.30 : is_ == 9.0 ? 0.22 : 0.88;', nor: 'metalnessFactor = is_ == 5.0 ? 1.0 : 0.0; if (is_ == 9.0 || is_ > 0.5 && is_ < 5.5) normal = normalize(mix(nonPerturbedNormal, normal, is_ == 1.0 ? 0.10 : 0.0));' });
  const was = m.onBeforeCompile; m.onBeforeCompile = s => { was(s); s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal; vec3 moved = position; move(moved, objectNormal, uTime);'); }; return m;
}
/** what goes into the one mesh of little things: [colour of the stuff itself, rough, metal]; the pictures on them are too fine to be seen from afar */
const PLAIN = { smooth: [[1, 1, 1], 0.5, 0], skin: [[1, 1, 1], 0.72, 0], dark: [[0.0033, 0.0024, 0.0018], 1, 0], bronzeP: [[1, 1, 1], 0.3, 1] };
const AFAR = { ...PLAIN, plank: [[0.208, 0.136, 0.075], 0.84, 0], log: [[0.181, 0.117, 0.062], 0.9, 0], lacquer: [[1, 1, 1], 0.46, 0], stone: [[0.33, 0.32, 0.29], 0.86, 0], pot: [[1, 1, 1], 0.9, 0], cloth: [[1, 1, 1], 0.95, 0], mat: [[0.294, 0.181, 0.088], 0.92, 0], beam: [[0.071, 0.008, 0.006], 0.55, 0], bronze: [[0.7, 0.7, 0.7], 0.45, 1], bronzeL: [[1, 1, 1], 0.34, 1], trod: [[0.33, 0.21, 0.13], 0.95, 0] };
/** ground that one sees from afar, like the top of the city wall, keeps its picture: is any triangle larger than one square metre? */
function broad(m) { const P = m.p, I = m.f; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; if (Math.abs((P[b] - P[a]) * (P[c + 1] - P[a + 1]) - (P[b + 1] - P[a + 1]) * (P[c] - P[a])) > 2) return true; } return false; }
/** the shapes of a piece with all its little things in one; fewer calls for the same picture */
export function join(shapes, near) {
  const P = near ? PLAIN : AFAR, out = {}, mine = []; let k = 0, f = 0; for (const [n, m] of Object.entries(shapes)) if (P[n] && !(n === 'trod' && broad(m))) { mine.push([m, P[n]]); k += m.k; f += m.f.length; } else out[n] = m; if (!mine.length) return out;
  const o = { k, p: new Float32Array(k * 3), n: new Int8Array(k * 4), t: new Float32Array(k * 2), c: new Uint8Array(k * 4), f: k > 65535 ? new Uint32Array(f) : new Uint16Array(f) }; let a = 0, b = 0;
  for (const [m, [tone, rough, metal]] of mine) { o.p.set(m.p.subarray(0, m.k * 3), a * 3); o.n.set(m.n.subarray(0, m.k * 4), a * 4); for (let i = 0; i < m.k; i++) { const q = (a + i) * 4, w = i * 4; for (let j = 0; j < 3; j++) o.c[q + j] = Math.round(m.c[w + j] * tone[j]); o.c[q + 3] = m.c[w + 3]; o.t[(a + i) * 2] = rough; o.t[(a + i) * 2 + 1] = metal; } for (let i = 0; i < m.f.length; i++) o.f[b + i] = m.f[i] + a; a += m.k; b += m.f.length; }
  out.little = o; return out;
}
const TWO = new Set(['thatch', 'cloth', 'mat']), UNSEEN = new Set(['mat', 'dark', 'beam', 'mural', 'flag', 'banner', 'ember', 'molten']), casting = [new THREE.MeshBasicMaterial(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })], SHADE = 3;
/** the same shapes only for the shadow picture: where the points are, nothing else */
export function caster(shapes) {
  return [false, true].flatMap(two => { const list = Object.entries(shapes).filter(([n]) => !UNSEEN.has(n) && TWO.has(n) === two).map(e => e[1]); if (!list.length) return []; let k = 0, f = 0; for (const m of list) { k += m.k; f += m.f.length; }
    const p = new Float32Array(k * 3), I = k > 65535 ? new Uint32Array(f) : new Uint16Array(f); let a = 0, b = 0; for (const m of list) { p.set(m.p.subarray(0, m.k * 3), a * 3); for (let i = 0; i < m.f.length; i++) I[b + i] = m.f[i] + a; a += m.k; b += m.f.length; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); const o = new THREE.Mesh(g, casting[+two]); o.castShadow = true; o.layers.set(SHADE); return [o]; });
}
/** the shadow picture has a near half (to 45 m) and a far one: near, far say whether a thing is drawn into it. only: a shape for shadows alone */
export function shadeOf(o, near, far, only = false) { const was = o.frustumCulled ? o.intersectsFrustum.bind(o) : () => true; o.frustumCulled = true; if (only) o.layers.set(SHADE); o.intersectsFrustum = f => (f === sun.shadow.getFrustum(0) ? near() : f === sun.shadow.getFrustum(1) ? far() : true) && was(f); return o; }
export function shape(m, turned = false) {
  const g = new THREE.BufferGeometry(), a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  const n = g.attributes.normal; g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(n.array), 4, true)); g.setIndex(new THREE.BufferAttribute(m.f.BYTES_PER_ELEMENT ? m.f : m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  { // where a surface runs to a point its direction is unknown: take it from the triangles there
    const N = g.attributes.normal.array, P = g.attributes.position.array, I = g.index.array, bad = new Map(); for (let i = 0; i < m.k; i++) if (!N[i * 4] && !N[i * 4 + 1] && !N[i * 4 + 2]) bad.set(i, [0, 0, 0]);
    if (bad.size) { for (let i = 0; i < I.length; i += 3) for (let q = 0; q < 3; q++) { const v = bad.get(I[i + q]); if (!v) continue; const e = [1, 2].map(k => [0, 1, 2].map(j => P[I[i + k] * 3 + j] - P[I[i] * 3 + j])); v[0] += e[0][1] * e[1][2] - e[0][2] * e[1][1]; v[1] += e[0][2] * e[1][0] - e[0][0] * e[1][2]; v[2] += e[0][0] * e[1][1] - e[0][1] * e[1][0]; } for (const [i, v] of bad) { const l = Math.hypot(...v); if (l > 1e-9) N.set(v.map(q => Math.round(q / l * 127)), i * 4); else N[i * 4 + 2] = 127; } }
  }
  if (turned) g.rotateX(-Math.PI / 2); g.computeBoundingSphere(); return g;
}

// ---- the ground: fine squares in the city, wider ones farther off, up to the hills
{
  const axis = (a, b, far) => { const o = []; for (let v = a; v <= b + 0.01; v += phone ? 2.4 : 1.9) o.push(v); let s = 2; for (let v = b; v < far;) { s *= 1.13; v += s; o.push(v); } s = 2; for (let v = a; v > -far;) { s *= 1.13; v -= s; o.unshift(v); } return o; };
  const with_ = (l, more) => { const o = l.concat(more).sort((a, b) => a - b); return o.filter((v, i) => !i || v - o[i - 1] > 0.0005); }, X = with_(axis(EDGE.x0 - 4, 118, 1900), LINES[0]), Y = with_(axis(EDGE.y0 - 2, 200, 1900), LINES[1]), n = X.length * Y.length, p = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), tint = new Uint8Array(n * 4), earth = new Uint8Array(n * 4), f = []; let k = 0;
  for (const y of Y) for (const x of X) {
    const h = height(x, y), e = 0.6 + Math.hypot(x, y) * 0.01, c = cover(x, y), N = [height(x - e, y) - height(x + e, y), height(x, y - e) - height(x, y + e), 2 * e], l = Math.hypot(...N);
    p.set([x, y, h], k * 3); nor.set(N.map(v => v / l), k * 3); uv.set([x, y], k * 2); tint.set(c.map(v => v * 255).concat(255), k * 4); earth.set(soil(x, y).map(v => v * 128), k * 4); k++;
  }
  for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < X.length - 1; i++) { const q = j * X.length + i; f.push(q, q + 1, q + X.length, q + 1, q + X.length + 1, q + X.length); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('tint', new THREE.BufferAttribute(tint, 4, true)); g.setAttribute('soil', new THREE.BufferAttribute(earth, 4, true)); 
  const grass = { value: pic('grass_col', { colour: true }) };
  M.ground = scan('earth', 3.6, { bump: 1.2, rough: 0.96 }, { pools: true, head: 'uniform sampler2D grass;', more: { grass }, body: `
      vec3 cov = vTint.rgb / ${T}; vec2 w = vW.xz; float far = smoothstep(18.0, 120.0, distance(vW, cameraPosition));
      vec3 e2 = texture2D(map, w.yx * 0.083 + 0.37).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, e2, 0.42);
      vec3 gr = texture2D(grass, w * 0.31).rgb; vec3 g2 = texture2D(grass, w.yx * 0.071 + 0.2).rgb; gr = mix(gr, g2, mix(0.4, 0.85, far)) * (1.0 + 0.24 * big.r) * mix(vec3(1.0), vec3(1.28, 1.08, 0.72), clamp(0.35 + 0.6 * big.g, 0.0, 1.0));
      vec4 mid = sp(w * 0.11); float gm = smoothstep(0.38, 0.62, cov.r + 0.13 * mid.g + 0.10 * small.b);
      diffuseColor.rgb *= 1.0 + 0.10 * big.b + 0.08 * mid.r;
      float r1 = abs(abs(w.x + 0.22 * mid.b * 0.4) - 1.05), rut = cov.b * (1.0 - smoothstep(0.10, 0.24, r1)); diffuseColor.rgb *= 1.0 - 0.30 * rut;
      diffuseColor.rgb *= mix(vec3(1.0), vSoil, clamp(0.72 + 0.5 * mid.g + 0.3 * small.r, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, gr, gm * (1.0 - 0.8 * rut));
      float hills = smoothstep(18.0, 90.0, vW.y); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.050, 0.085, 0.030), vec3(0.15, 0.17, 0.07), smoothstep(-0.7, 1.0, sp(w * 0.0035).r + 0.7 * sp(w * 0.014).g)) * (1.0 + 0.55 * sp(w * 0.045).r + 0.35 * mid.r), hills);
      diffuseColor.rgb *= mix(1.0, 0.46, clamp(cov.g * 1.1, 0.0, 1.0)); vTint_ = vec2(cov.g, gm);`, rough: 'roughnessFactor = mix(roughnessFactor, 0.42, clamp(vTint_.x * 0.9 - 0.15, 0.0, 1.0));' });
  const was = M.ground.onBeforeCompile; M.ground.onBeforeCompile = s => { was(s); s.fragmentShader = s.fragmentShader.replace('diffuseColor.rgb *= vTint.rgb;', '').replace('void main() {', 'vec2 vTint_; varying vec3 vSoil;\nvoid main() {'); s.vertexShader = s.vertexShader.replace('void main() {', 'attribute vec4 soil; varying vec3 vSoil;\nvoid main() {\nvSoil = soil.rgb * 1.9922;'); };
  // in pieces that share their points, so that only what is in view is drawn
  const S = 52; for (let b = 0; b < Y.length - 1; b += S) for (let a = 0; a < X.length - 1; a += S) { const I = []; for (let j = b; j < Math.min(b + S, Y.length - 1); j++) for (let i = a; i < Math.min(a + S, X.length - 1); i++) { const q = (j * (X.length - 1) + i) * 6; for (let k = 0; k < 6; k++) I.push(f[q + k]); }
    const t = new THREE.BufferGeometry(); for (const n in g.attributes) t.setAttribute(n, g.attributes[n]); t.setIndex(I); const B = new THREE.Box3(), v = new THREE.Vector3(); for (const i of I) B.expandByPoint(v.fromArray(p, i * 3)); t.boundingBox = B; t.boundingSphere = B.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(t, M.ground); o.receiveShadow = true; o.name = 'ground'; plan.add(o); }
}

// ---- the sky: photographs by day and in the evening, drawn stars and a moon at night
const skyU = { map: { value: null }, turn: { value: 0 }, gain: { value: 1 }, uNight: { value: 0 }, tone: { value: new THREE.Color(1, 1, 1) }, veil: { value: 0 }, veilTone: { value: new THREE.Color() }, ...all };
const SKYV = 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }';
const SKYF = `varying vec3 vD; uniform sampler2D map; uniform float turn, gain, uNight, uTime, veil; uniform vec3 veilTone; uniform vec3 tone, uSun, uHaze, uGlow; ${SP}
  float h3(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
  void main() { vec3 d = normalize(vD); vec3 c;
    if (uNight < 0.5) { float u = fract(atan(d.z, d.x) / 6.2831853 + turn), v = acos(clamp(d.y, -0.04, 1.0)) / 3.1415927 * (4096.0 / 2112.0); c = textureGrad(map, vec2(u, min(v, 0.995)), dFdx(d.xz) * 0.16, dFdy(d.xz) * 0.16).rgb; c *= gain * tone * (0.92 + 0.9 * c * c); c += uGlow * 0.9 * pow(max(dot(d, uSun), 0.0), 60.0); }
    else { c = mix(vec3(0.020, 0.032, 0.062), vec3(0.0040, 0.0075, 0.021), pow(clamp(d.y, 0.0, 1.0), 0.5));
      float band = exp(-pow(dot(d, normalize(vec3(0.72, 0.42, -0.40))) * 4.2, 2.0)); vec2 q = d.xz / (0.5 + abs(d.y)); c += band * vec3(0.020, 0.022, 0.032) * clamp(0.75 + 0.6 * sp(q * 0.45).r + 0.4 * sp(q * 1.3).g, 0.0, 2.2);
      for (int k = 0; k < 2; k++) { float s = k == 0 ? 130.0 : 260.0; vec3 g = floor(d * s), f = fract(d * s) - 0.5; float h = h3(g); if (h > (k == 0 ? 0.9955 : 0.990 - 0.02 * band)) { vec3 o = vec3(h3(g + 1.3), h3(g + 2.7), h3(g + 5.1)) - 0.5; float r = length(f - o * 0.55); float tw = 0.75 + 0.25 * sin(uTime * (1.5 + 3.0 * o.x) + h * 900.0); c += mix(vec3(1.0, 0.82, 0.62), vec3(0.72, 0.84, 1.0), h3(g + 9.0)) * smoothstep(0.22, 0.0, r) * (k == 0 ? 1.1 : 0.32) * tw * smoothstep(0.02, 0.22, d.y); } }
      float m = dot(d, uSun); vec3 X = normalize(cross(vec3(0.0, 1.0, 0.0), uSun)), Y = cross(uSun, X); vec2 mp = vec2(dot(d, X), dot(d, Y)) / 0.026; float disc = smoothstep(1.0, 0.93, length(mp)) * step(0.0, m); c += vec3(0.55, 0.68, 0.95) * (0.10 * pow(max(m, 0.0), 60.0) + 0.24 * pow(max(m, 0.0), 900.0)); if (disc > 0.0) c = mix(c, vec3(3.3, 3.15, 2.8) * (0.86 + 0.16 * sp(mp * 0.11 + 0.3).r) * sqrt(max(0.15, 1.0 - 0.5 * dot(mp, mp))), disc);
      float cl = smoothstep(0.3, 1.7, sp(q * 0.10 + uTime * 0.0006).r + 0.45 * sp(q * 0.31).g); c = mix(c, vec3(0.022, 0.030, 0.048) + vec3(0.20, 0.24, 0.32) * pow(max(m, 0.0), 14.0), cl * 0.72); }
    { vec2 q = d.xz / (0.35 + abs(d.y)); c = mix(c, veilTone * (1.0 + 0.16 * sp(q * 0.05 + uTime * 0.0012).r + 0.10 * sp(q * 0.17 + uTime * 0.002).g + 0.25 * smoothstep(0.0, 0.9, d.y)), veil); }
    float hz = exp(-max(d.y, 0.0) * 13.0); c = mix(c, mix(uHaze, uGlow, pow(max(dot(d, uSun), 0.0), 5.0)), hz * 0.92); gl_FragColor = vec4(min(c, vec3(18.0)), 1.0); }`;
const skyMat = new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKYV, fragmentShader: SKYF, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth });
const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), skyMat); dome.frustumCulled = false; dome.renderOrder = 5; scene.add(dome);
const envScene = new THREE.Scene(), envDome = new THREE.Mesh(dome.geometry, skyMat), envFloor = new THREE.Mesh(new THREE.CircleGeometry(90, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial()); envFloor.position.y = -6; envScene.add(envDome, envFloor);
const pmrem = new THREE.PMREMGenerator(three), envs = {}, skies = {};
async function skyPic(n) { if (!skies[n]) { const t = await loader.loadAsync(`tex/sky_${n}${rich && three.capabilities.maxTextureSize >= 8192 ? '' : '_small'}.webp`); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; skies[n] = t; } return skies[n]; }

// ---- light
export const sun = new SunLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1024 : 4096); sun.shadow.camera.near = 0.5; sun.shadow.camera.far = phone ? 90 : 170; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 1.6; sun.shadow.autoUpdate = false; scene.add(sun); sun.shadow.camera.layers.enable(SHADE);
// The far half of the shadow picture is kept for some pictures: it is drawn again when the eye has turned or moved, or after a while. Only the half that is drawn is wiped.
const half = { far: true, n: 0, look: new THREE.Vector3(), at: new THREE.Vector3() };
{ const S = sun.shadow, fit = S.updateMatrices.bind(S), keep = [new THREE.Matrix4(), new THREE.Vector4()]; S.updateMatrices = (l, c) => { const k = !half.far && S._cameras[1]; if (k) { keep[0].copy(S._matrices[1]); keep[1].copy(S._cascadeData[1]); } const was = k && S._frustums[1].clone(); fit(l, c); if (k) { S._matrices[1].copy(keep[0]); S._frustums[1].copy(was); } S.map.scissorTest = !!k; if (k) S.map.scissor.set(0, 0, S.mapSize.x, S.mapSize.y); }; S.getViewportCount = () => half.far ? 2 : 1; }
/** does the far half have to be drawn again? */
function renew() { const d = camera.getWorldDirection(new THREE.Vector3()); half.far = !sun.shadow.map || half.n++ >= 8 || d.dot(half.look) < 0.9985 || camera.position.distanceTo(half.at) > 0.9; if (half.far) { half.n = 0; half.look.copy(d); half.at.copy(camera.position); } }
const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.3); scene.add(hemi);
const LAMPS = [], pool = Array.from({ length: phone ? 3 : 10 }, () => { const l = new THREE.PointLight(0xff9340, 0, 16, 1.7); scene.add(l); return l; });
/** every fire of the city; only the nearest few really shine */
export function fires(list) { LAMPS.push(...list); }

const MOODS = {
  day: { sky: 'day', az: [0.62, -0.70], el: 41, u: 0.597, sun: 0xffe9c8, power: 4.3, hemiUp: 0xa8c4e4, hemiDown: 0xb08a58, hemi: 0.55, env: 0.75, gain: 1.45, tone: [1, 1, 1], haze: 0xa9bccb, glow: 0xffe9c4, thick: 0.0013, exp: 1.0, floor: 0x6b5a3e, lamp: 0.75, fire: 1.0, bloom: 0.05, deep: 0x26382a, con: 1.07, sat: 1.12, vig: 0.16, warm: [1.02, 1.0, 0.97] },
  evening: { sky: 'evening', az: [-0.80, -0.60], el: 11, u: 0.70, sun: 0xff9a4e, power: 3.9, hemiUp: 0x8a8fc0, hemiDown: 0x7a4e34, hemi: 0.55, env: 0.80, gain: 1.05, tone: [1.0, 0.95, 0.96], haze: 0xb08a86, glow: 0xffa860, thick: 0.0021, exp: 1.08, floor: 0x4a3828, lamp: 1.35, fire: 1.4, bloom: 0.16, deep: 0x1c2624, con: 1.06, sat: 1.10, vig: 0.24, warm: [1.03, 1.0, 0.98] },
  night: { sky: null, az: [0.52, -0.62], el: 38, u: 0, sun: 0x9fbdf0, power: 1.25, hemiUp: 0x4a6aa4, hemiDown: 0x2a2830, hemi: 0.62, env: 2.2, gain: 1, tone: [1, 1, 1], haze: 0x0c1524, glow: 0x223450, thick: 0.0024, exp: 1.55, floor: 0x05070b, lamp: 2.9, fire: 1.5, bloom: 0.30, deep: 0x060b10, con: 1.05, sat: 1.02, vig: 0.30, warm: [0.99, 1.0, 1.03] }
};
let now = MOODS.day; export let mood = 'day';
// ---- weather: clear, morning mist, rain
const WEATHER = { clear: { sun: 1, hemi: 1, env: 1, veil: 0, thick: 1, low: 0.012, wet: 0, exp: 1, haze: 0, glow: 1, sat: 1 }, mist: { sun: 0.62, hemi: 1.15, env: 0.95, veil: 0.55, thick: 0.017, low: 0.10, base: 0.0045, wet: 0.25, exp: 0.95, haze: 0.9, glow: 1.0, sat: 0.92 }, rain: { sun: 0.12, hemi: 1.75, env: 1.15, veil: 0.97, thick: 0.0055, low: 0.012, wet: 1, exp: 1.30, haze: 1, glow: 0, sat: 0.88 } }, VEIL = { day: [0xa9b3b8, 0xc3c8c6], evening: [0x7c7880, 0xb8a094], night: [0x18212e, 0x1b2736] };
export let weather = 'clear'; export const setWeather = w => { weather = WEATHER[w] ? w : 'clear'; return setMood(mood); };
export async function setMood(name) {
  const m = MOODS[name] || MOODS.day; now = m; mood = name; const e = m.el * Math.PI / 180, l = Math.hypot(...m.az), d = at(m.az[0] / l * Math.cos(e), m.az[1] / l * Math.cos(e), Math.sin(e));
  if (m.sky) { skyU.map.value = await skyPic(m.sky); skyU.turn.value = m.u - Math.atan2(d.z, d.x) / (2 * Math.PI); } skyU.uNight.value = m.sky ? 0 : 1; skyU.gain.value = m.gain; skyU.tone.value.setRGB(...m.tone);
  all.uSun.value.copy(d); all.uHaze.value.setHex(m.haze); all.uGlow.value.setHex(m.glow); if (name !== 'night') all.uGlow.value.multiplyScalar(1.15); all.uThick.value = m.thick;
  sun.position.copy(d); sun.color.setHex(m.sun); sun.intensity = m.power; hemi.color.setHex(m.hemiUp); hemi.groundColor.setHex(m.hemiDown); hemi.intensity = m.hemi;
  envFloor.material.color.setHex(m.floor); scene.environmentIntensity = m.env;
  waterU.uDeep.value.setHex(m.deep); waterU.uSunCol.value.setHex(m.sun).multiplyScalar(m.power * 0.4); M.ember.emissiveIntensity = 2.6 * m.fire; M.molten.emissiveIntensity = 6 * m.fire; fireU.power.value = m.fire;
  { const w = WEATHER[weather], v = VEIL[name][weather === 'rain' ? 0 : 1], c = new THREE.Color(v); skyU.veil.value = w.veil; skyU.veilTone.value.copy(c); all.uHaze.value.lerp(c, w.haze); if (!w.glow) all.uGlow.value.copy(all.uHaze.value); all.uThick.value = weather === 'clear' ? m.thick : w.thick * (name === 'night' ? 0.7 : 1); all.uLow.value = w.low; all.uBase.value = w.base || 0; if (name === 'night' && weather === 'rain') { hemi.intensity *= 1.6; } all.uWet.value = w.wet; sun.intensity *= w.sun; hemi.intensity *= w.hemi; scene.environmentIntensity = m.env * w.env; rainO.visible = splash.visible = weather === 'rain'; birds.visible = weather !== 'rain' && name !== 'night'; motes.visible = weather === 'clear' && name !== 'night'; rainU.tone.value.copy(c).multiplyScalar(name === 'night' ? 4 : 1.5); envs[name + weather] ||= pmrem.fromScene(envScene, 0.02, 0.1, 200).texture; scene.environment = envs[name + weather]; }
  smokeU.tone.value.setHex(m.haze).multiplyScalar(name === 'night' ? 1.3 : 1.15); bloom.strength = m.bloom; Object.assign(last.uniforms, {}); last.uniforms.uExp.value = m.exp * WEATHER[weather].exp * (name === 'night' && weather === 'rain' ? 1.2 : 1); last.uniforms.uCon.value = m.con; last.uniforms.uSat.value = m.sat * WEATHER[weather].sat; last.uniforms.uVig.value = m.vig; last.uniforms.uWarm.value.set(...m.warm); shadows = 0; half.n = 99;
}

// ---- the river: a mirror, ripples, mud that shines through where it is shallow
const mirror = new THREE.WebGLRenderTarget(phone ? 384 : 1600, phone ? 384 : 1000, { type: THREE.HalfFloatType, samples: rich ? 4 : 0 }), mirrorCam = new THREE.PerspectiveCamera(), mirrorM = new THREE.Matrix4();
const waterU = { tMirror: { value: mirror.texture }, uM: { value: mirrorM }, uDeep: { value: new THREE.Color() }, uSunCol: { value: new THREE.Color() }, ...all };
const waterMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: waterU, vertexShader: 'attribute float deep; varying float vDeep; varying vec3 vW; varying vec4 vR; uniform mat4 uM; void main() { vDeep = deep; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying float vDeep; varying vec3 vW; varying vec4 vR; uniform sampler2D tMirror; uniform float uTime, uWet; uniform vec3 uDeep, uSunCol; ${RINGS} ${SP}\n${HAZE}
    float hgt(vec2 p) { float t = uTime * 0.035; return sp(p * 0.055 + vec2(t * 0.9, 0.0)).r * 0.9 + sp(p * 0.16 * mat2(0.8, 0.6, -0.6, 0.8) + vec2(t * 1.7, t * 0.4)).g * 0.42 + sp(p * vec2(0.42, 0.55) + vec2(t * 3.2, -t)).b * 0.17; }
    void main() { vec2 p = vW.xz; float dist = distance(vW, cameraPosition), e = 0.10 + dist * 0.004, h = hgt(p); vec3 V = normalize(cameraPosition - vW); float calm = 1.0 / (1.0 + dist * 0.012);
      vec3 N = normalize(vec3((h - hgt(p + vec2(e, 0.0))) * 0.030 / e * calm, 1.0, (h - hgt(p + vec2(0.0, e))) * 0.030 / e * calm)); if (uWet > 0.5) N = normalize(N + vec3(1.0, 0.0, 1.0) * rings(p * 0.8, uTime).xxy * 0.07 * smoothstep(40.0, 6.0, dist)); vec2 uv = vR.xy / vR.w + N.xz * vec2(0.30, 0.42);
      vec3 refl = texture2D(tMirror, clamp(uv, 0.002, 0.998)).rgb; float F = 0.025 + 0.975 * pow(1.0 - max(dot(N, V), 0.0), 5.0); F = min(F * 1.35, 1.0);
      float d = max(vDeep, 0.0) / max(V.y, 0.22), body = 1.0 - exp(-d * 1.15); vec3 under = uDeep * (0.55 + 0.45 * max(uSun.y, 0.1)) * (1.0 + 0.10 * h) ;
      vec3 H = normalize(V + uSun); vec3 col = mix(under * body, refl, F) + uSunCol * pow(max(dot(normalize(vec3(N.x * 3.0, 1.0, N.z * 3.0)), H), 0.0), 420.0) * 3.0;
      float rim = smoothstep(0.13, 0.0, vDeep) * smoothstep(-0.3, 0.9, sp(p * 0.8 + uTime * 0.03).r); col += rim * 0.05 * uHaze; float a = max(body, F) * smoothstep(-0.01, 0.07, vDeep); gl_FragColor = vec4(hazed(col / max(a, 0.05) * a, vW), max(a, rim * 0.25)); }`
});
const water = (() => {
  const nx = 220, ny = 26, p = [], deep = [], f = []; for (let i = 0; i <= nx; i++) { const s = i / nx * 2 - 1, x = 900 * Math.sign(s) * Math.abs(s) ** 1.9, c = stream(x); for (let j = 0; j <= ny; j++) { const y = c + (j / ny * 2 - 1) * 27; p.push(x, WATER, -y); deep.push(WATER - height(x, y)); } }
  const sheet = (n, m, P) => { const o = p.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const [x, y] = P(i / n, j / m); p.push(x, WATER, -y); deep.push(WATER - height(x, y)); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = o + i * (m + 1) + j; f.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2); } };
  sheet(10, 90, (u, v) => { const y = -48 + v * (CANAL.to + 54); return [CANAL.x(Math.min(y, CANAL.to)) + (u * 2 - 1) * 6, y]; }); sheet(24, 28, (u, v) => [POND.x + (u * 2 - 1) * (POND.a + 3), POND.y + (v * 2 - 1) * (POND.b + 4)]);   // the canal of the western suburb and the pond of the palace
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const q = i * (ny + 1) + j; f.push(q, q + ny + 1, q + 1, q + 1, q + ny + 1, q + ny + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('deep', new THREE.Float32BufferAttribute(deep, 1)); g.setIndex(f); const o = new THREE.Mesh(g, waterMat); o.renderOrder = 6; o.frustumCulled = false; scene.add(o); return o;
})();
const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER + 0.03);
/** hidden in the mirror, because nobody misses them there */
export const unmirrored = [];
const WATERS = []; for (let x = -900; x < 900; x += 30) WATERS.push([x, x + 30, Math.min(stream(x), stream(x + 30)) - 13.5, Math.max(stream(x), stream(x + 30)) + 13.5, 0]); for (let y = -48; y < CANAL.to; y += 30) WATERS.push([Math.min(CANAL.x(y), CANAL.x(Math.min(y + 30, CANAL.to))) - 6, Math.max(CANAL.x(y), CANAL.x(Math.min(y + 30, CANAL.to))) + 6, y, y + 30, 1]); WATERS.push([POND.x - POND.a, POND.x + POND.a, POND.y - POND.b, POND.y + POND.b, 2]);
const waterBoxes = WATERS.map(([a, b, c, d]) => new THREE.Box3(new THREE.Vector3(a, WATER - 0.1, -d), new THREE.Vector3(b, WATER + 0.1, -c))), view = new THREE.Frustum(), viewM = new THREE.Matrix4();
function waterInView() { view.setFromProjectionMatrix(viewM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const ex = camera.position.x, ey = -camera.position.z, high = camera.position.y > 14, can = [high || ey < -24, high || ex < -100, high || toPond(ex, ey) < 22]; return waterBoxes.some((b, i) => can[WATERS[i][4]] && b.distanceToPoint(camera.position) < 260 && view.intersectsBox(b)); }
let wet = true; export const inMirror = { before: () => {}, after: () => {} };
function reflect() {
  const ex = camera.position.x, ey = -camera.position.z; wet = ey < -24 || camera.position.y > 14 || ex < -108 && toCanal(ex, ey) < 60 || toPond(ex, ey) < 22 && ey > 98; water.visible = wet; if (!wet || !waterInView()) return;            // from inside the walls nobody sees the river
  mirrorCam.copy(camera, false); mirrorCam.position.y = 2 * WATER - camera.position.y; const F = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion); F.y *= -1; const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion); up.y *= -1;
  mirrorCam.up.copy(up); mirrorCam.lookAt(mirrorCam.position.clone().add(F)); mirrorCam.updateMatrixWorld(); mirrorCam.projectionMatrix.copy(camera.projectionMatrix); mirrorCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  mirrorM.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
  inMirror.before(); const hid = [water, ...unmirrored].filter(o => o.visible); hid.forEach(o => { o.visible = false; }); three.clippingPlanes = [clip]; three.setRenderTarget(mirror); three.clear(); three.render(scene, mirrorCam); three.setRenderTarget(null); three.clippingPlanes = []; hid.forEach(o => { o.visible = true; }); inMirror.after();
}

// ---- flames and smoke: cards that turn to the eye
const card = (() => { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0); return g; })();
const FACE = 'attribute vec4 spot; attribute vec3 kind; varying vec2 vU; varying vec3 vK; varying vec3 vW; uniform float uTime;';
const fireU = { power: { value: 1 }, ...all }, smokeU = { tone: { value: new THREE.Color() }, ...all };
const flameMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: fireU, vertexShader: `${FACE} void main() { vU = uv; vK = kind; vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - spot.xyz)); vec3 w = spot.xyz + r * position.x * spot.w + vec3(0.0, position.y * spot.w * kind.x, 0.0); vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
  fragmentShader: `varying vec2 vU; varying vec3 vK; varying vec3 vW; uniform float uTime, power; ${SP} void main() { vec2 q = vec2(vU.x - 0.5, vU.y); float t = uTime * 0.55 + vK.y; q.x += (sp(vec2(vU.x * 0.35 + vK.y, vU.y * 0.30 - t)).r * 0.16 + sp(vec2(vU.x * 0.9, vU.y * 0.75 - t * 1.9)).g * 0.09) * vU.y; float w = 0.36 * sqrt(clamp(vU.y * 5.0, 0.0, 1.0)) * (1.0 - vU.y); float tongues = sp(vec2(vU.x * 1.1 + vK.y, vU.y * 0.5 - t * 1.5)).b * 0.10; float f = smoothstep(0.0, 0.17, w + tongues * vU.y * 2.0 - abs(q.x)); f *= smoothstep(1.0, 0.55, vU.y) * smoothstep(0.0, 0.07, vU.y); vec3 c = mix(vec3(1.0, 0.16, 0.015), vec3(1.0, 0.52, 0.10), smoothstep(0.1, 0.75, f)); c = mix(c, vec3(1.0, 0.86, 0.45), smoothstep(0.65, 1.0, f) * (1.0 - vU.y)); gl_FragColor = vec4(c * f * power * 3.2, 1.0); }` });
const smokeMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: smokeU, vertexShader: `${FACE} varying float vA; void main() { vU = uv - 0.5; vK = kind; float a = fract(kind.y + uTime * 0.045 / kind.x); float s = spot.w * (0.35 + 2.1 * a); vec3 c = spot.xyz + vec3(0.0, a * 7.5 * kind.x, 0.0) + vec3(1.0, 0.0, -0.35) * a * a * 3.4 * kind.x + vec3(sin(kind.y * 40.0 + a * 5.0), 0.0, cos(kind.y * 31.0 + a * 4.0)) * 0.3 * a; vA = smoothstep(0.0, 0.10, a) * pow(1.0 - a, 1.5); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec3 w = c + (r * position.x + u * (position.y - 0.5)) * s; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
  fragmentShader: `varying vec2 vU; varying vec3 vK; varying vec3 vW; varying float vA; uniform vec3 tone, uGlow, uSun; uniform float uTime; ${SP} void main() { float r = length(vU) * 2.0; float n = 0.62 + 0.42 * sp(vU * 0.32 + vK.y * 7.0 + uTime * 0.01).r + 0.22 * sp(vU * 0.9 + vK.y * 3.0).g; float a = smoothstep(1.0, 0.15, r) * clamp(n, 0.0, 1.0) * vA * 0.30 * vK.z; gl_FragColor = vec4(tone * (0.82 + 0.25 * vU.y), a); }` });
function cards(mat, list) { const g = new THREE.InstancedBufferGeometry(); g.index = card.index; g.setAttribute('position', card.attributes.position); g.setAttribute('uv', card.attributes.uv); g.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(v => [v[0], v[2], -v[1], v[3]])), 4)); g.setAttribute('kind', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(v => v[4])), 3)); g.instanceCount = list.length; const o = new THREE.Mesh(g, mat); o.frustumCulled = false; o.renderOrder = 8; scene.add(o); unmirrored.push(o); return o; }
/** flames: [x, y, z, wide, tall]; smokes: [x, y, z, size, tall, thick] */
export function burn(flames, smokes) {
  if (flames.length) cards(flameMat, flames.map(([x, y, z, w, t = 1.7], i) => [x, y, z, w, [t, i * 0.37 % 1 * 10, 1]]));
  if (smokes.length) cards(smokeMat, smokes.flatMap(([x, y, z, s, t = 1, k = 1]) => Array.from({ length: phone ? 7 : 12 }, (_, i, a) => [x, y, z, s, [t, i / (phone ? 7 : 12), k]])));
}

// ---- rain, its splashes, and dust that floats in the rooms
/** draws the height of everything from above; the things that stay where they are */
export function roofs(list) {
  const t = new THREE.WebGLRenderTarget(phone ? 1024 : 2048, phone ? 1024 : 2048, { type: THREE.HalfFloatType, format: THREE.RedFormat }), c = new THREE.OrthographicCamera(-YARD[2] / 2, YARD[2] / 2, YARD[3] / 2, -YARD[3] / 2, 1, 300), hid = []; c.up.set(0, 0, -1); c.position.set(YARD[0] + YARD[2] / 2, 150, YARD[1] + YARD[3] / 2); c.lookAt(c.position.x, 0, c.position.z);
  const keep = new Set(list); for (const o of [...scene.children, ...plan.children]) if (o !== plan && !keep.has(o) && o.name !== 'ground' && o.visible && !o.isLight) { o.visible = false; hid.push(o); } scene.updateMatrixWorld(); const was = scene.environment, auto = three.shadowMap.enabled; scene.environment = null; scene.overrideMaterial = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float h; void main() { vec4 w = modelMatrix * vec4(position, 1.0); h = w.y; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'varying float h; void main() { gl_FragColor = vec4(h); }' });
  three.shadowMap.enabled = false; three.setRenderTarget(t); const old = three.getClearColor(new THREE.Color()), oa = three.getClearAlpha(); three.setClearColor(0, 1); three.clear(); three.render(scene, c); three.setRenderTarget(null); three.setClearColor(old, oa); three.shadowMap.enabled = auto; scene.overrideMaterial = null; scene.environment = was; hid.forEach(o => { o.visible = true; }); all.tRoof.value = t.texture;
}
const rainU = { tone: { value: new THREE.Color(1, 1, 1) }, ...all }, dots = (n, w) => { const g = new THREE.InstancedBufferGeometry(); g.index = card.index; g.setAttribute('position', card.attributes.position); g.setAttribute('uv', card.attributes.uv); g.setAttribute('at', new THREE.InstancedBufferAttribute(Float32Array.from({ length: n * 4 }, (_, i) => (Math.sin(i * 78.233 + w) * 43758.5453 % 1 + 1) % 1), 4)); g.instanceCount = n; return g; };
const weatherly = (n, w, vs, fs, o = {}) => { const m = new THREE.Mesh(dots(n, w), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: rainU, vertexShader: `attribute vec4 at; uniform float uTime; ${ROOF} varying vec2 vU; varying float vA; void main() { vU = uv; vec3 e = cameraPosition; ${vs} }`, fragmentShader: `uniform vec3 tone; varying vec2 vU; varying float vA; void main() { ${fs} }`, ...o })); m.frustumCulled = false; m.visible = false; m.renderOrder = 9; scene.add(m); unmirrored.push(m); return m; };
const rainO = weatherly(phone ? 1500 : 9000, 1, `vec3 box = vec3(26.0, 15.0, 26.0), p = at.xyz * box; p.y -= uTime * (11.0 + 3.0 * at.w); p.x += uTime * 1.1; p = mod(p - e, box) - box * 0.5; float r = length(p.xz); vec3 w = p + e + vec3(0.0, 2.0, 0.0); vA = step(roofOver(w.xz), w.y) * smoothstep(13.0, 8.0, r) * smoothstep(0.5, 1.6, r); vec3 up = normalize(vec3(-0.09, 1.0, 0.0)), s = normalize(cross(up, e - w)); w += s * position.x * (0.0035 + 0.0009 * r) + up * position.y * (0.34 + 0.2 * at.w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);`, 'gl_FragColor = vec4(tone, vA * 0.30 * smoothstep(0.0, 0.3, vU.y) * smoothstep(1.0, 0.6, vU.y) * (1.0 - abs(vU.x - 0.5) * 1.6));');
const splash = weatherly(phone ? 400 : 2600, 2, `vec2 box = vec2(22.0); float t = uTime * 2.3 + at.z, n = floor(t); t = fract(t); vec2 q = fract(at.xy + n * vec2(0.7548, 0.5698)) * box; q = mod(q - e.xz, box) - box * 0.5 + e.xz; float y = roofOver(q); vec3 w = vec3(q.x, max(y, ${WATER.toFixed(2)}) + 0.005, q.y); vA = (1.0 - t) * smoothstep(11.0, 6.0, distance(q, e.xz)) * step(-40.0, y); vec3 s = normalize(cross(vec3(0.0, 1.0, 0.0), e - w)); float z = 0.012 + 0.030 * sqrt(t); w += s * position.x * z * 1.7 + vec3(0.0, position.y * z, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);`, 'vec2 q = vec2((vU.x - 0.5) * 2.0, vU.y); float a = smoothstep(0.28, 0.0, abs(length(q) - 0.75)) * step(0.3, fract(atan(q.y, q.x) * 2.3)); gl_FragColor = vec4(tone * 1.2, a * vA * 0.34);');
const motes = weatherly(phone ? 120 : 700, 3, `vec3 box = vec3(9.0, 4.0, 9.0), p = at.xyz * box + vec3(sin(uTime * 0.11 + at.w * 40.0), 0.6 * sin(uTime * 0.07 + at.w * 70.0), cos(uTime * 0.09 + at.w * 55.0)) * 0.7; p = mod(p - e, box) - box * 0.5; vec3 w = p + e; float r = length(p); vA = step(w.y, roofOver(w.xz) - 0.3) * smoothstep(4.5, 2.5, r) * smoothstep(0.4, 1.0, r) * (0.5 + 0.5 * sin(uTime * 0.8 + at.w * 90.0)); vec4 v = viewMatrix * vec4(w, 1.0); v.xy += (position.xy - vec2(0.0, 0.5)) * 0.009; gl_Position = projectionMatrix * v;`, 'gl_FragColor = vec4(vec3(1.0, 0.82, 0.58) * 0.9, vA * 0.45 * smoothstep(0.5, 0.1, distance(vU, vec2(0.5))));');

// ---- swallows: the dark bird from which the Shang said they came
const birds = (() => {
  const g = new THREE.BufferGeometry(), v = [[0, 0, .20], [.05, 0, 0], [-.05, 0, 0], [0, 0, -.12], [.05, 0, .05], [.30, 0, -.02], [.04, 0, -.05], [-.05, 0, .05], [-.30, 0, -.02], [-.04, 0, -.05], [0, 0, -.08], [.08, 0, -.27], [.02, 0, -.13], [-.08, 0, -.27], [-.02, 0, -.13]]; g.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3)); g.setIndex([0, 1, 2, 1, 3, 2, 4, 5, 6, 7, 9, 8, 10, 11, 12, 10, 14, 13]);
  const n = phone ? 26 : 54, ig = new THREE.InstancedBufferGeometry().copy(g); ig.instanceCount = n; ig.setAttribute('way', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => { const r = k => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453 % 1 + 1) % 1; return [r(1) * 6.28, 9 + r(2) * 34, 8 + r(3) * 17, r(4) < 0.5 ? -1 : 1]; }).flat()), 4)); ig.setAttribute('home', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => [[0, 40], [0, -88], [-30, -20], [40, 10]][i % 4]).flat()), 2));
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...all }, vertexShader: 'attribute vec4 way; attribute vec2 home; uniform float uTime; varying vec3 vW; void main() { float s = 7.0 / way.y, a = way.x + uTime * s * way.w; vec3 c = vec3(home.x + cos(a) * way.y * 1.25, way.z + 3.0 * sin(a * 2.3 + way.x * 5.0), -home.y + sin(a) * way.y); vec3 f = normalize(vec3(-sin(a) * 1.25, 0.35 * cos(a * 2.3 + way.x * 5.0), cos(a))) * way.w; vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); vec3 u = cross(f, r); float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.9 + way.x * 9.0)); float flap = sin(uTime * 17.0 + way.x * 30.0) * glide * 0.8 + 0.18; r = normalize(r + u * 0.45 * way.w); vec3 p = position * 1.25; vec3 w = c + r * p.x + f * p.z + u * abs(p.x) * flap; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }', fragmentShader: `varying vec3 vW; ${HAZE} void main() { gl_FragColor = vec4(hazed(vec3(0.012, 0.013, 0.018), vW), 1.0); }` });
  const o = new THREE.Mesh(ig, m); o.frustumCulled = false; scene.add(o); unmirrored.push(o); return o;
})();

// ---- from the drawn scene to the screen
const canvas = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); if (rich) canvas.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
const composer = new EffectComposer(three, canvas); composer.addPass(new RenderPass(scene, camera));
// The shade in corners: how far away everything is stands in the picture already drawn, so nothing is drawn a second time. It is worked out for every second point each way and laid on along the edges of things.
if (rich) {
  const g = new GTAOPass(scene, camera, 4, 4, { depthTexture: canvas.depthTexture }); g.updateGtaoMaterial({ radius: 0.7, distanceExponent: 1.4, thickness: 1.0, scale: 1.15, samples: 16 }); g.gtaoMaterial.fragmentShader = g.gtaoMaterial.fragmentShader.replace('ao = pow(ao, scale);', 'ao = mix(pow(ao, scale), 1.0, smoothstep(35.0, 110.0, -viewPos.z));');
  // smoothing it asks each neighbour how far it lies off the surface, not also which way it faces: that would be worked out from nine depths each time
  g.pdMaterial.fragmentShader = g.pdMaterial.fragmentShader.replace('vec3 sampleNormal = getViewNormal(sampleUv);', '').replace('float normalDiff = dot(viewNormal, sampleNormal);', '').replace('float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);', 'float normalSimilarity = 1.0;');
  const lay = new ShaderPass({ uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, tShade: { value: null }, uSmall: { value: new THREE.Vector2(1, 1) }, uEye: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse, tShade; uniform highp sampler2D tDepth; uniform vec2 uSmall, uEye;
    float away(vec2 u) { float d = texture2D(tDepth, u).r; return uEye.x * uEye.y / (uEye.y - d * (uEye.y - uEye.x)); }
    void main() { float z = away(vUv), s = 0.0, w = 0.0; vec2 q = vUv / uSmall - 0.5, f = fract(q), b = (floor(q) + 0.5) * uSmall; for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i & 1), float(i >> 1)), u = b + o * uSmall, m = mix(1.0 - f, f, o); float k = (m.x * m.y + 0.002) / (0.01 + abs(away(u) - z) / z); s += k * texture2D(tShade, u).r; w += k; } gl_FragColor = vec4(texture2D(tDiffuse, vUv).rgb * mix(1.0, s / w, 0.85), 1.0); }` });
  const size_ = g.setSize.bind(g), draw_ = lay.render.bind(lay); lay.setSize = (w, h) => { const a = Math.ceil(w / 2), b = Math.ceil(h / 2); size_(a, b); lay.uniforms.uSmall.value.set(1 / a, 1 / b); };
  lay.render = (r, to, from, ...more) => { const u = g.gtaoMaterial.uniforms, v = g.pdMaterial.uniforms; u.tDepth.value = v.tDepth.value = lay.uniforms.tDepth.value = from.depthTexture; lay.uniforms.tShade.value = g.pdRenderTarget.texture; lay.uniforms.uEye.value.set(camera.near, camera.far); u.cameraNear.value = camera.near; u.cameraFar.value = camera.far; u.cameraProjectionMatrix.value.copy(camera.projectionMatrix); u.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse); u.cameraWorldMatrix.value.copy(camera.matrixWorld); v.cameraProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);
    g._renderPass(r, g.gtaoMaterial, g.gtaoRenderTarget, 0xffffff, 1); g._renderPass(r, g.pdMaterial, g.pdRenderTarget, 0xffffff, 1); draw_(r, to, from, ...more); };
  composer.addPass(lay);
}
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.25); composer.addPass(bloom);
const last = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uExp: { value: 1 }, uCon: { value: 1 }, uSat: { value: 1 }, uVig: { value: 0.2 }, uWarm: { value: new THREE.Vector3(1, 1, 1) }, uTime: all.uTime }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uExp, uCon, uSat, uVig, uTime; uniform vec3 uWarm; varying vec2 vUv;
    vec3 film(vec3 x) { x *= uExp * 1.15; const mat3 I = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777), O = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602); x = I * x; vec3 a = x * (x + 0.0245786) - 0.000090537, b = x * (0.983729 * x + 0.4329510) + 0.238081; return clamp(O * (a / b), 0.0, 1.0); }
    void main() { vec3 c = film(max(texture2D(tDiffuse, vUv).rgb, 0.0)); c = pow(c, vec3(1.0 / 2.2)) * uWarm; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, uSat); c = mix(c, c * c * (3.0 - 2.0 * c), clamp((uCon - 1.0) * 2.0, 0.0, 1.0)); c *= 1.0 - uVig * smoothstep(0.35, 0.95, distance(vUv, vec2(0.5)) * 1.15); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453) - 0.5) / 160.0; gl_FragColor = vec4(c, 1.0); }` });
composer.addPass(last);
let W = 1, H = 1; export let sharp = 1;
export function size(w = W, h = H, k = sharp) { W = w; H = h; sharp = k; const d = Math.min(devicePixelRatio || 1, 2) * k; three.setPixelRatio(d); three.setSize(w, h, false); three.domElement.style.width = '100%'; three.domElement.style.height = '100%'; camera.aspect = w / h; camera.fov = w < h ? 74 : 58; camera.updateProjectionMatrix(); composer.setPixelRatio(d); composer.setSize(w, h); }

let shadows = 0; const seenFrom = new Float32Array(16); const eye = new THREE.Vector3();
/** the dark rooms and the fires nearest to the eye */
export function around(roomList) {
  const p = camera.position, near = (a, f) => a.map(v => [f(v), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  near(roomList, r => Math.hypot(Math.max(r[0] - p.x, 0, p.x - r[3]), Math.max(r[2] - p.z, 0, p.z - r[5]))).slice(0, ROOMS).forEach((r, i) => { all.roomA.value[i].set(r[0], r[1], r[2], r[6]); all.roomB.value[i].set(r[3], r[4], r[5]); });
  near(LAMPS, l => Math.hypot(l[0] - p.x, -l[1] - p.z)).slice(0, pool.length).forEach((l, i) => { pool[i].position.set(l[0], l[2], -l[1]); pool[i].userData = { power: l[3], beat: l[0] * 1.7 + l[1] }; pool[i].distance = l[4] || 17; });
}
const movers = []; export const onStep = f => movers.push(f);
export function step(dt) {
  const t = all.uTime.value += dt; for (const l of pool) l.intensity = (l.userData.power || 0) * now.lamp * (1 + 0.13 * Math.sin(t * 9 + l.userData.beat) + 0.09 * Math.sin(t * 23 + l.userData.beat * 3)); for (const f of movers) f(dt, t);
}
export function draw() { three.info.reset(); scene.updateMatrixWorld(); { const m = camera.matrixWorld.elements, moved = m.some((v, i) => Math.abs(v - seenFrom[i]) > (i > 11 ? 0.04 : 0.004)); if (shadows++ % (moved ? (phone ? 2 : 1) : phone ? 5 : 2) === 0) { sun.shadow.needsUpdate = true; m.forEach((v, i) => { seenFrom[i] = v; }); } } const s = sun.shadow.needsUpdate; sun.shadow.needsUpdate = false; reflect(); sun.shadow.needsUpdate = s; if (s) renew(); composer.render(); }
export const work = () => ({ calls: three.info.render.calls, tris: three.info.render.triangles });
