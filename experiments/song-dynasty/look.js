// How the Song city looks: its surfaces, sky, sun, water, haze and the last touch on the picture.
import * as THREE from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { CELLS } from './kit.js';
import { phone, uniforms as soft, GLSL as SOFT } from './light.js';

const ask = new URLSearchParams(location.search);
export const still = ask.has('still'); export { phone };
export const WATER = -2.3;
export const world = (x, y, z) => new THREE.Vector3(x, z, -y);
export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false; three.info.autoReset = false; document.body.prepend(three.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.12, 900), plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; scene.add(plan); plan.updateMatrixWorld();

// ---- pictures
const base = document.querySelector('meta[name="art"]')?.content || 'art/', wide = Math.min(phone ? 4 : 16, three.capabilities.getMaxAnisotropy());
const image = async (u, o) => createImageBitmap(await (await fetch(base + u)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none', ...o });
const NAMES = 'wood lacquer planks plaster brick paving slab earth rock roof thatch linen turf bark clay mat'.split(' ');
const surf = (n, srgb) => { const t = new THREE.DataArrayTexture(new Uint8Array(n * n * 4 * 16), n, n, 16); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = wide; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
const size = phone ? [1024, 512] : [1536, 1536], cols = surf(size[0], true), nors = surf(size[1], false), signs = new THREE.Texture(), leaf = new THREE.Texture();
export async function pictures(tell) {
  let done = 0; const all = 35, tick = () => tell?.(++done / all), pad = (n, w) => { const c = new OffscreenCanvas(n, n); return c.getContext('2d', { willReadFrequently: true }); };
  Object.assign(CELLS, await (await fetch(base + 'signs.json')).json()); tick();
  const fill = async (t, n, end) => { const g = pad(n); for (let i = 0; i < 16; i++) { const p = await image(`surfaces${phone ? '' : '-fine'}/${String(i).padStart(2, '0')}_${NAMES[i]}_${end}.webp`); g.drawImage(p, 0, 0, n, n); p.close(); t.image.data.set(g.getImageData(0, 0, n, n).data, i * n * n * 4); tick(); } t.needsUpdate = true; };
  const flat = async (t, u) => { t.image = await image(u); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true; tick(); };
  await Promise.all([fill(cols, size[0], 'col'), fill(nors, size[1], 'nor'), flat(signs, 'signs.webp'), flat(leaf, 'leaves.webp')]);
}

// ---- haze, the same for everything
const time = { value: 0 }, sunWay = { value: new THREE.Vector3(0, 1, 0) }, sunTint = { value: new THREE.Color() }, haze = { value: new THREE.Color() }, hazeSun = { value: new THREE.Color() }, thick = { value: 0.002 };
const air = { uTime: time, sunWay, sunTint, haze, hazeSun, thick };
const HAZE = `float airy = 1.0; uniform vec3 haze, hazeSun, sunWay, sunTint; uniform float thick, uTime;
vec3 hazy(vec3 c, vec3 w) { vec3 d = w - cameraPosition; float l = length(d); vec3 v = d / l; float h = exp(-max(cameraPosition.y, 0.0) / 34.0) * (abs(v.y) > 0.002 ? (1.0 - exp(-l * v.y / 34.0)) / (v.y * l / 34.0) : 1.0);
  float f = airy - airy * exp(-l * thick * clamp(h, 0.0, 3.0)); float s = max(dot(v, sunWay), 0.0); return mix(c, mix(haze, hazeSun, 0.25 * pow(s, 3.0) + 0.6 * pow(s, 14.0)), f); }`;

// ---- how people move: legs, skirts, arms and head, from a step (gait.x) and how wide it is (gait.y)
const MOVE = `attribute vec4 trim, gait;
vec2 roll(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
void alive(inout vec3 p, inout vec3 n, float part, float odd) {
  if (part > 7.5) { float d = max(0.0, abs(p.x) - 0.08), a = gait.y * (0.62 * sin(gait.x) + 0.10) - 0.35 * gait.y * d * cos(gait.x); p.z += d * sin(a) + 0.05 * d; p.x = sign(p.x) * (0.08 + d * cos(a)); return; }
  float s = part > 4.5 ? sign(p.x) : clamp(p.x / 0.11, -1.0, 1.0), st = sin(gait.x) * s, amp = gait.y;
  if (part > 0.5 && part < 1.5 || part > 4.5) { float k = part > 4.5 ? 1.0 : 0.62, h = max(0.0, 0.88 - p.z), a = -0.38 * amp * st * k; vec2 q = roll(vec2(0.0, -h), -a); p.y += q.x; p.z += q.y + h; n.yz = roll(n.yz, -a * step(0.001, h));
    if (part > 4.5) { float l = max(0.0, 0.48 - p.z), b = 0.95 * amp * max(0.0, cos(gait.x) * s); q = roll(vec2(0.0, -l), b); p.y += q.x; p.z += q.y + l; } else p.y += amp * 0.05 * smoothstep(0.5, 0.0, p.z) * (0.6 + 0.4 * sin(gait.x * 2.0 + p.x * 9.0)); }
  if (part > 1.5 && part < 3.5) { float d = max(0.0, 1.36 - p.z), a = 0.40 * amp * st; vec2 q = roll(vec2(p.y, -d), -a); p.y = q.x; p.z = 1.36 + min(0.0, q.y) + max(0.0, p.z - 1.36); }
  if (part > 3.5 && part < 4.5) { float a = 0.42 * sin(uTime * 0.23 + odd * 40.0) * smoothstep(0.1, 0.8, abs(sin(uTime * 0.11 + odd * 17.0))) * (1.0 - 0.6 * amp); p.xy = roll(p.xy, a); n.xy = roll(n.xy, a); }
  float sway = 0.007 * sin(uTime * 0.8 + odd * 30.0) * (1.0 - amp); p.x += sway * p.z; if (part > 0.5) p.z += amp * 0.022 * cos(gait.x * 2.0) + 0.003 * sin(uTime * 1.5 + odd * 20.0) * smoothstep(0.7, 1.2, p.z); p.y -= gait.z * p.z; }`;
// ---- the one surface material. Every vertex says which picture it wears
const wet = { value: 0 }, glow = { value: 1 }, bounce = { value: new THREE.Color() }, damp = { value: 1 };
function wear(m, leafy, folk = false) {
  if (folk) m.defines = { ...m.defines, FOLK: '' };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, air, soft, { cols: { value: cols }, nors: { value: nors }, signs: { value: signs }, leaf: { value: leaf }, wet, glow, bounce });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 tint, info; attribute vec2 uv0; varying vec4 vTint; varying vec2 vAt; varying vec3 vW, vNw; flat varying vec4 vInfo; varying float vOdd; uniform float uTime;
      #ifdef USE_INSTANCING
      attribute vec4 own;
      #endif
      ${folk ? MOVE : ''}`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      #ifdef FOLK
      vec3 stance = position; float part = floor(info.y * 10.0 + 0.5), dye = floor(info.z * 10.0 + 0.5); alive(stance, objectNormal, part, own.a);
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef FOLK
      transformed = stance;
      #endif
      vTint = vec4(tint.rgb * tint.rgb, tint.a); vInfo = vec4(floor(info.x * 255.0 + 0.5), info.yzw); vAt = uv0; vOdd = 0.0;
      #ifdef USE_INSTANCING
      #ifdef FOLK
      vTint.rgb *= dye < 0.5 || dye > 3.5 ? vec3(1.0) : dye < 1.5 ? own.rgb : dye < 2.5 ? trim.rgb : mix(vec3(0.62, 0.36, 0.23), vec3(0.80, 0.55, 0.40), trim.a); vInfo.yz = vec2(dye > 3.5 ? 4.0 : dye > 2.5 ? 3.0 : 0.0, 0.0);
      #else
      vTint.rgb *= own.rgb;
      #endif
      vOdd = own.a; vec3 o = instanceMatrix[3].xyz + position;
      if (vInfo.x < 15.5) vAt += vec2(own.a * 7.31, own.a * 3.17);
      #else
      vec3 o = position;
      #endif
      #ifndef FOLK
      if (info.y > 0.0 && vInfo.x != 9.0) { float k = info.y * 0.3, a = uTime * 1.5 + o.x * 0.45 + o.y * 0.6; float gust = 0.6 + 0.4 * sin(uTime * 0.37 + o.x * 0.05); transformed.xy += gust * k * vec2(sin(a) + 0.4 * sin(a * 2.3 + o.z * 2.0), cos(a * 0.83) + 0.4 * sin(a * 1.9 + o.z * 1.6)); }
      #endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wq = vec4(transformed, 1.0); vec3 wn = objectNormal;
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq; wn = mat3(instanceMatrix) * wn;
      #endif
      vW = (modelMatrix * wq).xyz; vNw = mat3(modelMatrix) * wn;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray cols, nors; uniform sampler2D signs, leaf; uniform float wet, glow; uniform vec3 bounce; varying vec4 vTint; varying vec2 vAt; varying vec3 vW, vNw; flat varying vec4 vInfo; varying float vOdd; float rgh = 0.8, puddle = 0.0; vec3 bump = vec3(0.0, 0.0, 1.0);
      ${HAZE} ${SOFT}`)
      .replace('#include <map_fragment>', leafy ? `
        vec4 q = texture2D(leaf, vAt); float sharp = clamp((q.a - 0.42) / max(fwidth(q.a), 0.0001) + 0.5, 0.0, 1.0); if (sharp < 0.04) discard; diffuseColor = vec4(q.rgb * vTint.rgb * (0.86 + 0.3 * vOdd), sharp); rgh = 0.72;`
      : `vec3 plan = vec3(vW.x, -vW.z, vW.y), up = normalize(vNw); float lay = vInfo.x;
        if (lay > 15.5) { diffuseColor.rgb = texture2D(signs, vAt).rgb * vTint.rgb; rgh = 0.62; }
        else {
          vec3 c = texture(cols, vec3(vAt, lay)).rgb / 0.30, n = texture(nors, vec3(vAt, lay)).xyz;
          float big = texture(cols, vec3(plan.xy * 0.045 + plan.z * 0.03, 3.0)).g / 0.30, mid = texture(cols, vec3(plan.xy * 0.21 + plan.z * 0.17, 8.0)).g / 0.30;
          #ifdef FOLK
          big = mid = 1.0;
          #endif
          c *= mix(1.0, texture(cols, vec3(vAt * 0.31 + 0.37, lay)).g / 0.30, 0.3); rgh = n.z; bump = vec3(n.x * 2.0 - 1.0, 1.0 - n.y * 2.0, 0.0); bump.z = sqrt(max(0.05, 1.0 - dot(bump.xy, bump.xy)));
          c *= mix(1.0, big, 0.35) * mix(1.0, mid, 0.22);
          if (lay == 9.0) { float lane = abs(fract(vAt.x * 4.0) - 0.5) * 2.0, far = vInfo.y; float w = clamp(1.0 - fwidth(vAt.x * 4.0) * 1.2, 0.0, 1.0) * far; float g = fract(vAt.x * 4.0) * 6.2832; bump.x += sin(g) * -0.9 * w; c *= mix(1.0, 0.45 + 0.85 * smoothstep(0.15, 0.75, 1.0 - lane), w); c = mix(c, c * vec3(0.75, 0.95, 0.62), smoothstep(1.05, 1.6, mid) * 0.6); }
          #ifdef FOLK
          if (vInfo.y > 2.5) { c = vec3(1.0); bump = vec3(0.0, 0.0, 1.0); rgh = vInfo.y > 3.5 ? 0.8 : 0.52; if (vInfo.y > 3.5) c *= 0.86 + 0.28 * texture(cols, vec3(vAt * vec2(2.4, 0.5), 9.0)).g; }
          #else
          if (lay < 5.0 || lay == 6.0) { float foot = exp(-max(plan.z, 0.0) * 1.9) * (1.0 - abs(up.y)) * step(-0.4, plan.z); c *= mix(vec3(1.0), vec3(0.62, 0.60, 0.52), foot * (0.55 + 0.45 * mid)); }
          if (plan.z < -0.5 && up.y < 0.7) c *= mix(vec3(0.42, 0.47, 0.34), vec3(1.0), smoothstep(-2.0, -0.7, plan.z + 0.4 * mid));
          if ((lay == 5.0 || lay == 6.0 || lay == 7.0) && up.y > 0.8 && plan.z < 0.45) { puddle = wet * smoothstep(0.35, 0.0, abs(plan.z) - 0.1) * smoothstep(0.98, 0.66, big * 0.75 + mid * 0.25) * smoothstep(0.75, 0.35, n.z * 0.4 + dot(c, vec3(0.1))); c *= 1.0 - 0.5 * puddle; bump.xy *= 1.0 - 0.93 * puddle; }
          #endif
          diffuseColor.rgb = clamp(c * vTint.rgb, 0.0, 0.92); if (!(dot(vNw, vNw) > 1e-6)) discard;
        }
        rgh = mix(rgh, 0.24, vInfo.w); rgh = mix(clamp(rgh, 0.2, 1.0), 0.07, puddle);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rgh;')
      .replace('#include <normal_fragment_maps>', leafy ? '' : `if (lay < 15.5) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec2 tx = dFdx(vAt), ty = dFdy(vAt); vec3 px = cross(dy, normal), py = cross(normal, dx), tT = px * tx.x + py * ty.x, tB = px * tx.y + py * ty.y; float det = max(dot(tT, tT), dot(tB, tB)); if (det > 1e-14) { float k = inversesqrt(det); normal = normalize(tT * k * bump.x * 0.9 + tB * k * bump.y * 0.9 + normal * bump.z); } }`)
      .replace('#include <emissivemap_fragment>', leafy ? '' : 'totalEmissiveRadiance = diffuseColor.rgb * vInfo.z * glow * (0.55 + 0.6 * pow(max(dot(normalize(vViewPosition), normal), 0.0), 1.5)) * (1.0 + 0.06 * sin(uTime * 3.1 + vW.x * 2.0 + vW.z));')
      .replace('#include <lights_fragment_maps>', `
        vec3 Nw = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix), Np = vec3(Nw.x, -Nw.z, Nw.y), Vw = normalize(cameraPosition - vW), Nf = normalize(vNw);
        vec3 b = inBox(vec3(vW.x, -vW.z, vW.y) + vec3(Nf.x, -Nf.z, Nf.y) * ${leafy ? '0.0' : '0.75'}); float ins = within(b); vec4 S = texture(vSky, b), L = texture(vLit, b); vec3 W = texture(vWays, b).xyz;
        float seen = mix(1.0, clamp((S.a + 2.0 * dot(S.xyz, Np)) / max(1.0 + Np.z, 0.4), 0.0, 1.0), ins) * vTint.a; seen = mix(seen, seen * seen, 0.25);
        iblIrradiance += getIBLIrradiance(geometryNormal) * seen;
        irradiance += bounce * mix(0.8, L.a, ins) * (0.62 - 0.38 * Np.z) * (0.35 + 0.65 * vTint.a) * mix(1.0, 0.35 + 0.65 * S.a, ins) + bounce * 0.09 * ins * (1.0 - S.a) * vTint.a;
        float wl = length(W) + 1e-4; vec3 wd = W / wl; float lum = dot(L.rgb, vec3(0.3, 0.6, 0.1)) + 1e-4, sure = clamp(wl / lum, 0.0, 1.0);
        vec3 lampE = L.rgb * ins * mix(0.8, 1.7 * pow(max(dot(wd, Np) * 0.6 + 0.4, 0.0), 1.4), sure); irradiance += lampE * PI * mix(0.6, 1.0, vTint.a);
        vec3 H = normalize(vec3(wd.x, wd.z, -wd.y) + Vw); float al = max(roughnessFactor * roughnessFactor, 0.012), nh = max(dot(H, Nw), 0.0), dd = nh * nh * (al * al - 1.0) + 1.0; vec3 spark = L.rgb * ins * sure * min(al * al / (dd * dd), 60.0) * 0.045;
        float shut = clamp(seen * 1.25 + 0.05, 0.0, 1.0); radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * shut; reflectedLight.directSpecular += spark;`)
      .replace('#include <opaque_fragment>', `outgoingLight = min(outgoingLight, vec3(30.0));
        ${leafy ? 'outgoingLight += diffuseColor.rgb * sunTint * pow(max(dot(-Vw, sunWay), 0.0), 3.0) * 0.32 * seen;' : ''} airy = mix(1.0, mix(clamp(S.a * 3.0, 0.0, 1.0), 1.0, smoothstep(12.0, 45.0, length(cameraPosition - vW))), ins); outgoingLight = hazy(outgoingLight, vW);\n#include <opaque_fragment>`);
    if (leafy) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize(vNormal); normal = normalize(normal + 0.45 * normalize((viewMatrix * vec4(sunWay, 0.0)).xyz)); vec3 nonPerturbedNormal = normal;');
  };
  m.customProgramCacheKey = () => 'song' + leafy + folk; return m;
}
export const solid = wear(new THREE.MeshStandardMaterial({ metalness: 0, shadowSide: THREE.DoubleSide }), false);
export const leaves = wear(new THREE.MeshStandardMaterial({ metalness: 0, side: THREE.DoubleSide, alphaToCoverage: true }), true);
const folkWear = wear(new THREE.MeshStandardMaterial({ metalness: 0, shadowSide: THREE.DoubleSide }), false, true), folkShade = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); folkShade.onBeforeCompile = s => { s.uniforms.uTime = time; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime; attribute vec4 info, own; ${MOVE}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 nn = vec3(0.0, 0.0, 1.0); alive(transformed, nn, floor(info.y * 10.0 + 0.5), own.a);`); };
const leafShade = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide, map: leaf, alphaTest: 0.4 });

export function geometry(s) {
  const g = new THREE.BufferGeometry(), a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, s.k * w), w, norm)); a('position', s.p, 3); a('normal', s.n, 4, true); a('uv', s.t, 2); a('tint', s.c, 4, true); a('info', s.i, 4, true); g.setAttribute('uv0', g.attributes.uv);
  g.setIndex(new THREE.BufferAttribute(s.k > 65535 ? new Uint32Array(s.f) : new Uint16Array(s.f), 1)); g.computeBoundingSphere(); return g;
}
export function mesh(s, leafy, count = 0) {
  const g = geometry(s), m = leafy ? leaves : solid, o = count ? new THREE.InstancedMesh(g, m, count) : new THREE.Mesh(g, m); if (count) { g.setAttribute('own', new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage)); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; o.count = 0; }
  o.castShadow = o.receiveShadow = true; if (leafy) { o.customDepthMaterial = leafShade; o.userData.leafy = true; } return o;
}

/** figures: like a small part placed many times, with two dyes and a step of their own */
export function figures(s, count) { const o = mesh(s, false, count), g = o.geometry; for (const n of ['trim', 'gait']) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage)); o.material = folkWear; o.customDepthMaterial = folkShade; return o; }

// ---- sky
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...air, pic: { value: null }, turn: { value: 0 }, power: { value: 1 }, floorTint: { value: new THREE.Color() }, sunU: { value: 0.6 }, disc: { value: 0 }, forEnv: { value: 0 }, tone: { value: new THREE.Color(1, 1, 1) } },
  vertexShader: 'varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
  fragmentShader: `varying vec3 d; uniform sampler2D pic; uniform float turn, power, sunU, disc, forEnv; uniform vec3 floorTint, tone; ${HAZE}
    void main() { vec3 v = normalize(d); float el = acos(clamp(v.y, -1.0, 1.0)) / PI, az = atan(v.z, v.x); vec2 q = vec2(sunU + (az - turn) / (2.0 * PI), 1.0 - min(el, 0.505) / 0.546875);
      vec2 g1 = dFdx(q), g2 = dFdy(q); g1.x -= floor(g1.x + 0.5); g2.x -= floor(g2.x + 0.5); vec3 c = textureGrad(pic, q, g1, g2).rgb; c = c * c; c = c / (1.0 - min(c, 0.97)) * power * tone;
      float s = max(dot(v, sunWay), 0.0); vec3 hz = mix(haze, hazeSun, 0.25 * pow(s, 3.0) + 0.6 * pow(s, 14.0)); c = mix(c, hz, exp(-max(v.y, 0.0) * 15.0) * 0.92);
      if (forEnv > 0.5) c = mix(c, floorTint, smoothstep(0.02, -0.06, v.y)); else { c = mix(c, hz, smoothstep(0.005, -0.03, v.y)); c += sunTint * disc * smoothstep(0.99985, 0.99997, dot(v, sunWay)); }
      gl_FragColor = vec4(c, 1.0); }`.replaceAll('PI', '3.14159265') });
const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skyMat); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome);
const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(dome.geometry, skyMat)); const pmrem = new THREE.PMREMGenerator(three);

// ---- sun or moon
export const sun = new SunLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1536 : 4096); sun.shadow.camera.far = phone ? 95 : 170; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 1.6; scene.add(sun);

const C = h => new THREE.Color(h), MOODS = {
  day: { way: [0.60, -0.62, 0.66], sun: '#ffe9c8', power: 5.0, env: 0.92, floor: [0.30, 0.25, 0.18], bounce: [0.62, 0.50, 0.36], haze: [0.60, 0.69, 0.78], hazeSun: [1.05, 0.96, 0.80], thick: 0.0021, sky: 1.0, sunU: 0.595, tone: [1.0, 1.0, 0.98], lamp: 0.42, glow: 0.9, wet: 0.42, expose: 1.0, key: 0.24, disc: 0, deep: [0.030, 0.050, 0.036], bloom: 0.05, sat: 1.16, warm: [1.02, 1.0, 0.97] },
  evening: { way: [-0.86, -0.34, 0.26], sun: '#ffa257', power: 4.6, env: 0.80, floor: [0.20, 0.12, 0.07], bounce: [0.52, 0.27, 0.12], haze: [0.56, 0.42, 0.38], hazeSun: [1.5, 0.80, 0.36], thick: 0.0021, sky: 0.95, sunU: 0.612, tone: [1.08, 0.94, 0.86], lamp: 0.95, glow: 3.2, wet: 0.62, expose: 0.98, key: 0.16, disc: 0, deep: [0.030, 0.036, 0.030], bloom: 0.16, sat: 1.12, warm: [1.03, 1.0, 0.96] },
  night: { way: [0.44, 0.80, 0.40], sun: '#9dbcf0', power: 0.42, env: 0.75, floor: [0.012, 0.014, 0.02], bounce: [0.012, 0.016, 0.026], haze: [0.030, 0.046, 0.082], hazeSun: [0.10, 0.14, 0.22], thick: 0.0028, sky: 0.62, sunU: 0.601, tone: [0.62, 0.82, 1.25], lamp: 1.35, glow: 4.4, wet: 0.8, expose: 1.45, key: 0.035, disc: 0, deep: [0.004, 0.008, 0.012], bloom: 0.26, sat: 1.10, warm: [1.0, 1.0, 1.02] }
};
const skies = {}; export let now = MOODS.day; export let moodName = 'day';
export async function mood(name) {
  const m = MOODS[name]; if (!skies[name]) { const t = new THREE.Texture(await image(`sky/${name}.webp`, { imageOrientation: 'flipY' })); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; skies[name] = { t }; }
  now = m; moodName = name; const way = new THREE.Vector3(...m.way).normalize(); m.dir = way; sunWay.value.set(way.x, way.z, -way.y); sun.position.copy(sunWay.value); sun.color.set(m.sun); sun.intensity = m.power; sunTint.value.set(m.sun).multiplyScalar(m.power);
  haze.value.setRGB(...m.haze); hazeSun.value.setRGB(...m.hazeSun); thick.value = m.thick; bounce.value.setRGB(...m.bounce); wet.value = m.wet; glow.value = m.glow; deep.value.setRGB(...m.deep);
  const u = skyMat.uniforms, s = skies[name]; u.pic.value = s.t; u.turn.value = Math.atan2(sunWay.value.z, sunWay.value.x); u.power.value = m.sky; u.sunU.value = m.sunU; u.disc.value = m.disc; u.floorTint.value.setRGB(...m.floor); u.tone.value.setRGB(...m.tone);
  if (!s.env) { u.forEnv.value = 1; s.env = pmrem.fromScene(envScene, 0, 0.1, 10).texture; u.forEnv.value = 0; } scene.environment = s.env; scene.environmentIntensity = m.env; final.material.uniforms.expose.value = m.expose; final.material.uniforms.key.value = m.key; blink(); final.material.uniforms.sat.value = m.sat; final.material.uniforms.warm.value.setRGB(...m.warm); bloom.strength = m.bloom; smokeU.tint.value.copy(haze.value).multiplyScalar(name === 'night' ? 1.6 : 1.05); three.shadowMap.needsUpdate = true;
}

// ---- water: a true mirror of the banks, bent by ripples
const mirror = new THREE.WebGLRenderTarget(phone ? 512 : 1920, phone ? 512 : 1080, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), mirrorEye = new THREE.PerspectiveCamera(), mirrorMat = { value: new THREE.Matrix4() }, deep = { value: new THREE.Color() };
const waterMat = new THREE.ShaderMaterial({ uniforms: { ...air, ...soft, mirror: { value: mirror.texture }, mirrorMat, deep, nors: { value: nors } },
  vertexShader: 'varying vec3 vW; varying vec4 vR; uniform mat4 mirrorMat; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = mirrorMat * w; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `varying vec3 vW; varying vec4 vR; uniform sampler2D mirror; uniform vec3 deep; ${HAZE} ${SOFT}
    vec3 hash(vec2 p) { vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
    vec3 wave(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), du = 30.0 * f * f * (f * (f - 2.0) + 1.0); float a = hash(i).x, b = hash(i + vec2(1, 0)).x, c = hash(i + vec2(0, 1)).x, d = hash(i + vec2(1, 1)).x, k = a - b - c + d; return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * (vec2(b - a, c - a) + k * u.yx)); }
    void main() { vec3 V = normalize(cameraPosition - vW); float l = length(cameraPosition - vW); vec2 p = vec2(vW.x, -vW.z), n = vec2(0.0); float a = 0.055, f = 0.55; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
      for (int i = 0; i < 5; i++) { vec3 w = wave(p * f * vec2(0.6, 1.0) + vec2(uTime * (0.35 + 0.12 * float(i)), uTime * 0.18 * (mod(float(i), 2.0) * 2.0 - 1.0))); n += w.yz * a * f / (1.0 + l * f * 0.012); p = r * p; f *= 1.9; a *= 0.47; }
      vec3 N = normalize(vec3(-n.x, 1.0, n.y)); float fr = 0.025 + 0.975 * pow(1.0 - max(dot(N, V), 0.0), 5.0); vec2 q = vR.xy / vR.w; vec3 back = texture2D(mirror, clamp(q + N.xz * vec2(0.55, 0.38) / (1.0 + l * 0.03), 0.002, 0.998), clamp(l * 0.012, 0.0, 1.6)).rgb;
      vec3 b = inBox(vec3(vW.x, -vW.z, vW.y + 0.7)); vec4 S = texture(vSky, b), L = texture(vLit, b); vec3 body = deep * (0.35 + 0.95 * S.a) * (1.0 + 1.6 * L.a) + deep * L.rgb * 3.0;
      vec3 H = normalize(V + sunWay); float gl = pow(max(dot(N, H), 0.0), 900.0) * 55.0 * L.a; vec3 c = mix(body, back, clamp(fr * 1.08 + 0.02, 0.0, 1.0)) + sunTint * gl * fr; gl_FragColor = vec4(hazy(c, vW), 1.0); }` });
export const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 19.4).rotateX(-Math.PI / 2), waterMat); water.position.set(0, WATER, 35); scene.add(water);
export const pond = new THREE.Mesh(new THREE.BufferGeometry(), waterMat); pond.visible = false; scene.add(pond);
const hideInMirror = [], clip = new THREE.Vector4(), qv = new THREE.Vector4(); let mirrorLevel = WATER;
function reflect() {
  const inGarden = pond.visible && camera.position.distanceTo(pond.position) < 26; const near = inGarden || (camera.position.z > -14 || camera.position.y > 7); if (!near) return; mirrorLevel = inGarden ? pond.position.y : WATER;
  mirrorEye.copy(camera, false); mirrorEye.position.y = 2 * mirrorLevel - camera.position.y; const f = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion); f.y *= -1; up.y *= -1; mirrorEye.up.copy(up); mirrorEye.lookAt(f.add(mirrorEye.position)); mirrorEye.updateMatrixWorld(); mirrorEye.projectionMatrix.copy(camera.projectionMatrix);
  mirrorMat.value.set(-0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1); mirrorMat.value.elements[0] = 0.5; mirrorMat.value.multiply(mirrorEye.projectionMatrix).multiply(mirrorEye.matrixWorldInverse);
  const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -mirrorLevel - 0.02).applyMatrix4(mirrorEye.matrixWorldInverse); clip.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = mirrorEye.projectionMatrix, e = P.elements; qv.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(qv)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w; mirrorEye.projectionMatrixInverse.copy(P).invert();
  water.visible = false; const was = pond.visible; pond.visible = false; hideInMirror.forEach(o => { o.visible = false; }); three.setRenderTarget(mirror); three.clear(); three.render(scene, mirrorEye); three.setRenderTarget(null); water.visible = true; pond.visible = was; hideInMirror.forEach(o => { o.visible = true; });
}

// ---- smoke and steam
const smokeU = { ...air, tint: { value: new THREE.Color() } };
export function smoke(list) {
  const n = 14, g = new THREE.InstancedBufferGeometry(); g.index = new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); const a = [], b = [];
  for (const [x, y, z, s] of list) for (let i = 0; i < n; i++) { a.push(x, z, -y, s); b.push(i / n, Math.random() * 6.28); } g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(a), 4)); g.setAttribute('age', new THREE.InstancedBufferAttribute(new Float32Array(b), 2)); g.instanceCount = list.length * n;
  const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: smokeU, vertexShader: 'attribute vec4 at; attribute vec2 age; varying vec2 q; varying float a; varying vec3 vW; uniform float uTime; void main() { float t = fract(age.x + uTime * 0.07); q = position.xy; a = smoothstep(0.0, 0.12, t) * (1.0 - t) * (1.0 - t); float r = at.w * (0.12 + 0.62 * t); vec3 c = at.xyz + at.w * vec3(0.9 * t * t + 0.14 * sin(age.y + t * 5.0), 2.9 * t, 0.12 * cos(age.y + t * 4.0)); vec4 v = viewMatrix * vec4(c, 1.0); float w = age.y + t; v.xy += mat2(cos(w), sin(w), -sin(w), cos(w)) * position.xy * r; vW = c; gl_Position = projectionMatrix * v; }',
    fragmentShader: `varying vec2 q; varying float a; varying vec3 vW; uniform vec3 tint; ${HAZE} void main() { float d = 1.0 - dot(q, q); if (d <= 0.0) discard; gl_FragColor = vec4(hazy(tint, vW), a * d * d * 0.30); }` })); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); hideInMirror.push(o);
}

// ---- the last touch: shade in corners (computers only), bloom, film tone
let pic = null, W = 4, H = 4; const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.1); bloom.renderToScreen = false;
const FS = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', aoRT = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
const eyeU = { depth: { value: null }, inv: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() } };
const ao = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, uniforms: { ...eyeU, reach: { value: 1 } }, vertexShader: FS, fragmentShader: `varying vec2 vUv; uniform highp sampler2D depth; uniform mat4 inv; uniform vec2 px; uniform float reach;
  vec3 at(vec2 q) { vec4 p = inv * vec4(vec3(q, texture2D(depth, q).r) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
  void main() { vec3 p = at(vUv); if (-p.z > 120.0) { gl_FragColor = vec4(1.0); return; } vec3 a = at(vUv + vec2(px.x, 0.0)) - p, b = p - at(vUv - vec2(px.x, 0.0)), c = at(vUv + vec2(0.0, px.y)) - p, d = p - at(vUv - vec2(0.0, px.y)); vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d));
    float r0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832, sum = 0.0, R = 0.75, s = min(reach * R / -p.z, 0.14);
    for (int i = 0; i < 24; i++) { float f = (float(i) + 0.5) / 24.0, g = r0 + float(i) * 2.39996; vec3 v = at(vUv + vec2(cos(g) * px.x / px.y, sin(g)) * f * s) - p; float l = dot(v, v); sum += max(0.0, dot(v, n) - 0.012 * -p.z * 0.12 - 0.015) / (l + 0.004) * R * smoothstep(R * R * 1.6, 0.0, l); }
    gl_FragColor = vec4(vec3(pow(clamp(1.0 - sum * 0.0613, 0.0, 1.0), 1.25)), 1.0); }` }));
const soften = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, uniforms: { ...eyeU, t: { value: null }, nearFar: { value: new THREE.Vector2(0.12, 900) } }, vertexShader: FS, fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform highp sampler2D depth; uniform vec2 px, nearFar; float z(vec2 q) { float d = texture2D(depth, q).r; return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x)); }
  void main() { float c = z(vUv), s = 0.0, w = 0.0; for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { vec2 q = vUv + vec2(i, j) * px; float k = exp(-abs(z(q) - c) / (0.03 * c + 0.02)); s += texture2D(t, q).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.0); }` }));
// the eye gets used to the light: a slow measure of how bright the picture is
const seenRT = [0, 1].map(() => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })); let turnRT = 0, jump = 1;
const measure = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, uniforms: { t: { value: null }, was: { value: null }, k: { value: 1 } }, vertexShader: FS, fragmentShader: `uniform sampler2D t, was; uniform float k; void main() { float s = 0.0, w = 0.0; for (int i = 0; i < 12; i++) for (int j = 0; j < 8; j++) { vec2 q = (vec2(i, j) + 0.5) / vec2(12.0, 8.0); float e = 1.0 - 0.7 * length(q - 0.5); s += e * log(0.004 + min(dot(textureLod(t, q, 0.0).rgb, vec3(0.3, 0.6, 0.1)), 4.0)); w += e; } float v = s / w, p = texture2D(was, vec2(0.5)).r; gl_FragColor = vec4(mix(p, v, k), 0.0, 0.0, 1.0); }` }));
export const blink = () => { jump = 1; };
const final = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, uniforms: { t: { value: null }, used: { value: null }, key: { value: 1 }, ao: { value: null }, aoOn: { value: phone ? 0 : 1 }, expose: { value: 1 }, sat: { value: 1 }, warm: { value: new THREE.Color(1, 1, 1) }, px: eyeU.px, uTime: time }, vertexShader: FS, fragmentShader: `varying vec2 vUv; uniform sampler2D t, ao, used; uniform float key, aoOn, expose, sat, uTime; uniform vec3 warm; uniform vec2 px;
  vec3 tone(vec3 c) { c *= expose * clamp(pow(key / exp(texture2D(used, vec2(0.5)).r), 0.62), 0.92, 3.6); const mat3 A = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104), B = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
    c = clamp((log2(max(A * c, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(vec3(0.0), l + (c - l) * sat * 1.16); c = pow(c, vec3(1.18)) * 1.045; return clamp(B * c, 0.0, 1.0); }
  void main() { vec3 c = texture2D(t, vUv).rgb; vec3 m = (texture2D(t, vUv + vec2(px.x, 0.0)).rgb + texture2D(t, vUv - vec2(px.x, 0.0)).rgb + texture2D(t, vUv + vec2(0.0, px.y)).rgb + texture2D(t, vUv - vec2(0.0, px.y)).rgb) * 0.25; vec3 hi = c / (1.0 + c), lo = m / (1.0 + m); c = max(c + (hi - lo) * 0.35 * (1.0 + c), 0.0);
    if (aoOn > 0.5) { float a = texture2D(ao, vUv).r, b = dot(c, vec3(0.33)); c *= mix(a, 1.0, clamp(b * 0.45, 0.0, 0.75)); }
    c = tone(c * warm); vec2 v = vUv - 0.5; c *= 1.0 - 0.30 * smoothstep(0.32, 0.95, length(v)); float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy + mod(uTime * 60.0, 64.0), vec2(0.06711056, 0.00583715)))) - 0.5; gl_FragColor = vec4(c + g / 200.0, 1.0); }` }));

export function resize(w, h, scale = 1) {
  const d = Math.min(devicePixelRatio || 1, phone ? 1.6 : 2) * scale; W = Math.round(w * d); H = Math.round(h * d); three.setPixelRatio(1); three.setSize(W, H, false); three.domElement.style.width = w + 'px'; three.domElement.style.height = h + 'px'; camera.aspect = w / h; camera.fov = w < h ? 68 : 55; camera.updateProjectionMatrix();
  pic?.dispose(); pic = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4, depthTexture: phone ? null : new THREE.DepthTexture(W, H, THREE.UnsignedIntType) }); aoRT.forEach(r => r.setSize(W, H)); bloom.setSize(Math.round(W / 2), Math.round(H / 2)); eyeU.px.value.set(1 / W, 1 / H); eyeU.depth.value = pic.depthTexture; ao.material.uniforms.reach.value = 0.5 / Math.tan(camera.fov * Math.PI / 360);
}
export const tick = dt => { time.value += dt; }; export const clock = time;
let frames = 0;
export function draw(shadows = true) {
  three.info.reset(); frames++; three.autoClear = true; three.setClearColor(0, 1); if (!phone || still || frames % 2) reflect(); if (shadows) three.shadowMap.needsUpdate = true; three.setRenderTarget(pic); three.clear(); three.render(scene, camera);
  if (!phone) { eyeU.inv.value.copy(camera.projectionMatrixInverse); three.setRenderTarget(aoRT[0]); ao.render(three); soften.material.uniforms.t.value = aoRT[0].texture; three.setRenderTarget(aoRT[1]); soften.render(three); final.material.uniforms.ao.value = aoRT[1].texture; }
  measure.material.uniforms.t.value = pic.texture; measure.material.uniforms.was.value = seenRT[turnRT].texture; measure.material.uniforms.k.value = still || jump ? 1 : 0.045; jump = 0; turnRT = 1 - turnRT; three.setRenderTarget(seenRT[turnRT]); measure.render(three); final.material.uniforms.used.value = seenRT[turnRT].texture;
  bloom.render(three, null, pic, 0, false); final.material.uniforms.t.value = pic.texture; three.setRenderTarget(null); final.render(three);
}
export const work = () => ({ calls: three.info.render.calls, triangles: three.info.render.triangles });
export const waterSmoke = hideInMirror;
