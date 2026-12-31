// Materials, procedural signage (Stone Archway plaque, Notice Wall proclamations, vertical shop banners,
// bamboo foliage), planar mirror reflection canalWater, AgX + GTAO (alpha/water-hidden) + Air sun-rays,
// and Day / Evening / Night moods for Old Town Streets (城中街巷).
import '../threejs-compare/bin-text.js';
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SHOW } from '../canal-street/kit.js';
import { WATER } from './town-kit.js';
import { CANAL_Y } from './landmarks.js';
import { rich, phone, bounced, gain, light, bake, Air } from './rich.js';
import { OPEN } from '../town-1910/materials.js';
import { dress, pass } from './surfaces.js';
export { phone, rich, pass };

export const still = new URLSearchParams(location.search).has('still');
export const world = (x, y, z) => new THREE.Vector3(x, z, -y);

export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true;
three.shadowMap.type = THREE.PCFShadowMap;
three.shadowMap.autoUpdate = false;
three.toneMapping = THREE.AgXToneMapping;
three.info.autoReset = false;
document.body.prepend(three.domElement);

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 300);
export const plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2;
scene.add(plan);

const time = { value: 0 }, TINT = (255 / 160).toFixed(4);
const sunDir = { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() };

// ---- 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 83;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let c = 0; c < 4; c++) {
    const H = new Float32Array(n * n);
    [8, 16, 32, 64, 128].forEach((g, k) => {
      const L = Float32Array.from({ length: g * g }, r);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const u = x / n * g, v = y / n * g, i = Math.floor(u), j = Math.floor(v);
        let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
        const at = (i, j) => L[(j % g) * g + i % g];
        H[y * n + x] += ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b - 0.5) * 0.55 ** k;
      }
    });
    let s = 0; for (const h of H) s += h * h; s = Math.sqrt(s / H.length);
    for (let i = 0; i < H.length; i++) d[i * 4 + c] = Math.max(0, Math.min(255, 127.5 + H[i] / s * 42));
  }
  const t = new THREE.DataTexture(d, n, n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true;
  return t;
})();

const NOISE = 'uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const withSpots = (m, more = {}) => {
  const was = m.onBeforeCompile;
  m.onBeforeCompile = s => { was(s); s.uniforms.spots = { value: spots }; for (const k in more) s.uniforms[k] = { value: more[k] }; };
  return m;
};

function part(material, { wind = false, head = '', colour = '', glow = false, skin = null, bare = 0 } = {}) {
  material.onBeforeCompile = s => {
    s.uniforms.uTime = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;\n#ifdef USE_INSTANCING\nattribute vec4 own;\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvTint = vec4(tint.rgb * ${TINT}, tint.a); vAt = uv;\n#ifdef USE_INSTANCING\nvTint.rgb *= own.rgb * ${TINT}; vTint.a *= own.a;\n#endif${wind ? `
        { float k = min(uv.y, 2.5), a = uTime * 1.45 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.45 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${wind}; }` : ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec4 vTint; varying vec2 vAt;\n${head}`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n${colour}\ndiffuseColor.rgb *= vTint.rgb;`)
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(7.0));\n#include <opaque_fragment>')
      .replace('#include <aomap_fragment>', `float ambientOcclusion = ${OPEN(rich)};
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`);
    bounced(s);
    if (glow) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vTint.rgb * vTint.rgb;');
    if (rich && skin) dress(s, skin, { bare, wide, spots, has: head.includes('sampler2D spots') });
  };
  material.customProgramCacheKey = () => JSON.stringify([wind, head, colour, glow, skin, bare]);
  return material;
}

const ASSET = document.querySelector('meta[name="asset-base"]')?.content || '';
const load = new THREE.TextureLoader();
const wide = Math.min(phone ? 4 : rich ? 32 : 8, three.capabilities.getMaxAnisotropy());
const waiting = [];
const FINE = new Set(['plaster_col', 'plaster_nor', 'timber_col', 'timber_nor', 'board_col', 'board_nor', 'stone_col', 'stone_nor', 'mud_col', 'wall_col']);
const pic = (name, colour) => {
  const t = new THREE.Texture();
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false;
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  waiting.push(load.loadAsync(ASSET + (rich && FINE.has(name) ? `fine/${name}.webp` : `code/${name}.jpg`)).then(q => { t.image = q.image; t.needsUpdate = true; }));
  return t;
};
const pics = {}, get = (n, c) => pics[n] ||= pic(n, c);
const scan = (name, { bump = 1, rough = 0.9, metal = 0, arm = false, extra = {}, ...o } = {}) =>
  part(new THREE.MeshStandardMaterial({
    map: get(`${name}_col`, true), normalMap: get(`${name}_nor`), normalScale: new THREE.Vector2(bump, bump),
    roughnessMap: arm ? get(`${name}_arm`) : null, roughness: arm ? 1 : rough, metalness: metal, ...extra
  }), o);
const plain = (o, more) => part(new THREE.MeshStandardMaterial({ roughness: 0.9, ...o }), more);
const both = { side: THREE.DoubleSide };

const plaster = ({ bare = 0.90, dirty = 0.62, under = [1.08, 1.02, 0.92], core = [0.62, 0.52, 0.40], soft = 0.18, skinName = 'lime' } = {}) => withSpots(
  scan('plaster', {
    bump: 1.35, rough: 0.92, skin: skinName, bare,
    head: `${NOISE} uniform vec3 uUnder, uCore;`,
    colour: `{ vec4 a = sp(vAt * 0.14), b = sp(vAt * 0.5 + 3.1), d = sp(vAt * 0.045 + 7.2);
      float w = a.r * 0.6 + b.g * 0.4, h = smoothstep(0.0, 1.0, (w + 0.18 * d.b) - ${(bare - 0.1).toFixed(2)});
      diffuseColor.rgb *= mix(1.0, 0.85, smoothstep(-0.3, 0.5, d.r) * ${dirty.toFixed(2)});
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(uUnder, uCore, smoothstep(0.0, 0.85, h)), smoothstep(0.0, ${soft}, h)); }`
  }),
  { uUnder: new THREE.Vector3(...under), uCore: new THREE.Vector3(...core) }
);
const brick = () => withSpots(scan('brick', {
  bump: 1.25, rough: 0.92, skin: 'brick', extra: { map: get('wall_col', true) },
  head: NOISE,
  colour: `{ vec4 a = sp(vAt * 0.2), b = sp(vAt * 1.1 + 2.7);
    diffuseColor.rgb *= 0.85 + 0.25 * a.r + 0.09 * b.g;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.68, 0.76, 0.54), smoothstep(0.35, 1.0, a.b) * 0.30); }`
}));

function dilateAlphaRGB(ctx, N, passes = 12) {
  const img = ctx.getImageData(0, 0, N, N), d = img.data;
  const filled = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) if (d[i * 4 + 3] > 28) filled[i] = 1;
  for (let p = 0; p < passes; p++) {
    const next = filled.slice();
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const idx = y * N + x;
      if (filled[idx]) continue;
      let r = 0, g = 0, b = 0, c = 0;
      for (const nIdx of [idx - 1, idx + 1, idx - N, idx + N]) {
        if (filled[nIdx]) { r += d[nIdx * 4]; g += d[nIdx * 4 + 1]; b += d[nIdx * 4 + 2]; c++; }
      }
      if (c) { d[idx * 4] = r / c; d[idx * 4 + 1] = g / c; d[idx * 4 + 2] = b / c; next[idx] = 1; }
    }
    filled.set(next);
  }
  ctx.putImageData(img, 0, 0);
}

// ---- Procedural Stone Memorial Archway Plaque (清风流芳)
const archPlaqueTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 160;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#8b877d'; ctx.fillRect(0, 0, 512, 160);
  // Subtle carved stone grain & border
  ctx.strokeStyle = '#5f5c54'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, 492, 140);
  ctx.strokeStyle = '#a5a196'; ctx.lineWidth = 3; ctx.strokeRect(20, 20, 472, 120);
  ctx.fillStyle = '#2d2b26'; ctx.font = 'bold 74px "Town Kai","Songti SC", "Noto Serif CJK SC", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('芳 流 風 清', 256, 84);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- Procedural Public Notice Paper Proclamation (告示)
const noticeTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 360;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#d9cfb6'; ctx.fillRect(0, 0, 256, 360);
  ctx.strokeStyle = '#7e735c'; ctx.lineWidth = 4; ctx.strokeRect(12, 12, 232, 336);
  ctx.fillStyle = '#241f1a'; ctx.font = 'bold 34px "Town Kai","Songti SC", Georgia, serif';
  ctx.textAlign = 'center'; ctx.fillText('示 告 署 縣', 128, 56);
  // Vertical brushed ink columns
  ctx.fillStyle = '#2c2620';
  for (let col = 0; col < 6; col++) {
    const x = 212 - col * 32;
    for (let row = 0; row < 10; row++) {
      if (col === 5 && row > 4) continue;
      ctx.fillRect(x - 6, 88 + row * 22, 12, 12);
    }
  }
  // Small faded vermilion magistrate seal at bottom left
  ctx.fillStyle = '#8f3024'; ctx.fillRect(36, 268, 34, 34);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- Procedural Vertical Shop Banner Flag (茶 酒 药 丝)
const shopBannerTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 384;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#dfd5be'; ctx.fillRect(0, 0, 128, 384);
  ctx.strokeStyle = '#40362a'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, 112, 368);
  ctx.fillStyle = '#231e18'; ctx.font = 'bold 64px "Town Kai","Songti SC", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('茶', 64, 96);
  ctx.fillText('莊', 64, 210);
  ctx.fillStyle = '#7c2b20'; ctx.fillRect(46, 296, 36, 36);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- Bamboo Leaf Spray Texture (dilated RGB to prevent dark mip halos)
const bambooTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, N, N);
  const leaves = [
    [128, 224, -0.55, 118], [128, 220, -0.22, 134], [128, 218, 0.16, 132], [128, 222, 0.52, 116],
    [98, 168, -0.78, 92], [156, 166, 0.74, 94], [116, 120, -0.45, 86], [142, 118, 0.42, 88]
  ];
  for (const [x, y, ang, len] of leaves) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const grd = ctx.createLinearGradient(0, 0, 0, -len);
    grd.addColorStop(0, '#3a5426'); grd.addColorStop(0.65, '#597c38'); grd.addColorStop(1, '#799c4c');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-15, -len * 0.45, 0, -len);
    ctx.quadraticCurveTo(15, -len * 0.45, 0, 0); ctx.fill();
    ctx.restore();
  }
  dilateAlphaRGB(ctx, N, 10);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- Woven Bamboo Matting Texture (for moored boat arched roofs)
const matTex = (() => {
  const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#5e503b'; ctx.fillRect(0, 0, N, N);
  for (let y = 0; y < N; y += 8) for (let x = 0; x < N; x += 16) {
    const off = (y / 8) % 2 ? 8 : 0;
    ctx.fillStyle = ((x + y) % 16 === 0) ? '#726146' : '#4d402f';
    ctx.fillRect((x + off) % N, y, 14, 6);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide;
  return t;
})();

// ---- Soft Contact AO Decal Texture
const aoTex = (() => {
  const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(N / 2, N / 2, N * 0.14, N / 2, N / 2, N * 0.5);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,0.48)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(cv); t.flipY = false;
  return t;
})();
const aoMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  uniforms: { tAO: { value: aoTex } },
  vertexShader: `attribute vec4 tint; varying vec2 vUv; varying float vStr;
    void main() { vUv = uv; vStr = tint.r * ${TINT}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform sampler2D tAO; varying vec2 vUv; varying float vStr;
    void main() { float a = texture2D(tAO, vUv).a * vStr; if (a < 0.005) discard; gl_FragColor = vec4(0.03, 0.025, 0.02, a); }`
});

// ---- Complete Material Dictionary (every key emitted by canal-street/pieces.js, landmarks.js & town-kit.js!)
export const M = {
  stone: scan('stone', { skin: 'stone', bump: 1.05, arm: true }),
  brick: brick(),
  lime: plaster({ bare: 0.92, dirty: 0.58, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.78, dirty: 0.80, skinName: 'lime' }),
  clay: plaster({ bare: 0.70, dirty: 0.86, under: [0.84, 0.72, 0.54], core: [0.54, 0.42, 0.28], skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  board: scan('board', { skin: 'board', bump: 0.70 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  iron: plain({ color: 0x2b2d30, roughness: 0.54, metalness: 0.72 }),
  brass: plain({ color: 0xc29a48, roughness: 0.36, metalness: 0.84 }),
  dark: plain({ color: 0x050504, roughness: 1 }),
  glow: plain({ color: 0xffe4b2, emissive: 0xff9434, emissiveIntensity: 0.55, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  lamp: plain({ color: 0xf0e4ca, emissive: 0xffb262, emissiveIntensity: 0.08, roughness: 0.86 }, { glow: true }),
  paper: plain({ color: 0xe2d8c2, roughness: 0.92 }),
  ember: plain({ color: 0xff5a18, emissive: 0xff4208, emissiveIntensity: 2.2, roughness: 0.7 }),
  pot: plain({ color: 0xffffff, roughness: 0.42 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.95;' }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.024 }),
  straw: plain({ color: 0xd0be8c, roughness: 0.95 }),
  mat: plain({ map: matTex, roughness: 0.94, ...both }),
  dye: plain({ color: 0x0c1426, roughness: 0.22, metalness: 0.05 }),
  // Opaque willow foliage (canal-street willow() uses UV.x = 0 -> never set alphaTest on M.leaf!)
  leaf: plain({ color: 0xb8c896, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.042 }),
  grass: plain({ color: 0x6f7c4c, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.052 }),
  bambooCulm: plain({ color: 0x7c9648, roughness: 0.55 }),
  bamboo: plain({ map: bambooTex, alphaTest: 0.26, roughness: 0.84, envMapIntensity: 0.24, ...both }, { wind: 0.036 }),
  archPlaque: plain({ map: archPlaqueTex, roughness: 0.84 }),
  noticePaper: plain({ map: noticeTex, roughness: 0.92 }),
  shopBanner: plain({ map: shopBannerTex, roughness: 0.92, ...both }, { wind: 0.018 }),
  ao: aoMat
};

export const ready = () => Promise.all(waiting);

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// ---- Real-Time Planar Mirror Reflection Water along North Secondary Canal Reach (y = 31.0, width 6.4 m, length 180 m)!
const mirrorRT = new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x0d1a16) };
const waterSky = { value: new THREE.Color(0x526470) };
const sunColU = { value: new THREE.Color(0xfff0d4) };
const sunSpecU = { value: 1.0 };

export const canalWater = (() => {
  const geom = new THREE.PlaneGeometry(180.0, 6.6, 1, 1);
  geom.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      tMirror: { value: mirrorRT.texture }, uMirrorMat: { value: mirrorMat },
      spots: { value: spots }, uTime: time,
      uDeep: waterDeep, uSky: waterSky, uSunDir: sunDir, uSunCol: sunColU, uSunSpec: sunSpecU
    },
    vertexShader: `
      uniform mat4 uMirrorMat; varying vec4 vRefl; varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz; vRefl = uMirrorMat * w;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform sampler2D tMirror, spots; uniform float uTime, uSunSpec;
      uniform vec3 uDeep, uSky, uSunDir, uSunCol;
      varying vec4 vRefl; varying vec3 vW;
      void main() {
        vec2 p = vW.xz * 0.24;
        float t = uTime * 0.13;
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.45)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.6 - vec2(t * 0.75, -t * 1.1)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.048;
        vec3 N = normalize(vec3(rip.x * 2.1, 1.0, rip.y * 2.1));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.07 + 0.87 * pow(1.0 - ndv, 3.5);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.38;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        float bankZ = max(0.0, 3.0 - abs(vW.z + ${CANAL_Y.toFixed(1)}));
        vec3 body = mix(uDeep * vec3(1.22, 1.32, 1.0), uDeep, smoothstep(0.0, 1.4, bankZ));
        vec3 col = mix(body, refl * 0.92 + uSky * 0.06, fresnel);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 170.0) * 1.25 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const m = new THREE.Mesh(geom, mat);
  m.position.copy(world(0, CANAL_Y, WATER));
  scene.add(m);
  return m;
})();

function reflect() {
  const waterY = WATER;
  mirrorCam.copy(camera);
  mirrorCam.position.y = 2 * waterY - camera.position.y;
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  fwd.y = -fwd.y;
  const target = mirrorCam.position.clone().add(fwd);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  up.y = -up.y;
  mirrorCam.up.copy(up);
  mirrorCam.lookAt(target);
  mirrorCam.updateMatrixWorld();
  mirrorCam.updateProjectionMatrix();
  mirrorMat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
    .multiply(mirrorCam.projectionMatrix)
    .multiply(mirrorCam.matrixWorldInverse);

  const prevRT = three.getRenderTarget();
  const prevTM = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  canalWater.visible = false;
  three.setRenderTarget(mirrorRT);
  three.clear();
  three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT);
  three.toneMapping = prevTM;
  canalWater.visible = true;
}

// ---- Lighting, HDRI skies & moods (Day, Evening, Night)
const sun = new THREE.DirectionalLight(0xfff1dc, 2.8);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 175;
sun.shadow.camera.left = -56; sun.shadow.camera.right = 56;
sun.shadow.camera.top = 56; sun.shadow.camera.bottom = -56;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
sun.target.position.copy(world(0, 8, 0));
scene.add(sun);
scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0xb2c0ce, 0x3b352c, 0.35);
scene.add(hemi);

const lamps = [];
export function lampAt(x, y, z, far = 13, strength = 1, { color = 0xff983c, shadow = false, always = false } = {}) {
  const l = new THREE.PointLight(color, 0, far, 2);
  l.position.copy(world(x, y, z));
  if (shadow && !phone) { l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.bias = -0.002; }
  l.userData = { base: strength, phase: (x * 1.7 + y * 2.3) % 6.28, always };
  scene.add(l);
  lamps.push(l);
  return l;
}

const skies = {}, hdr = new HDRLoader(), pmrem = new THREE.PMREMGenerator(three);
pmrem.compileEquirectangularShader();
async function sky(file) {
  if (!skies[file]) {
    const tex = await hdr.loadAsync(ASSET + `sky/${file}.bin`);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    skies[file] = { back: tex, env: pmrem.fromEquirectangular(tex).texture };
  }
  return skies[file];
}

const MOODS = {
  day: {
    sky: 'day', sun: [0.55, 0.72, 0.42], sunCol: 0xfff1dc, sunInt: 3.4,
    hemiSky: 0xb6c6d8, hemiGround: 0x443d32, hemiInt: 0.35, envInt: 0.78, backInt: 0.86,
    fog: 0xb6c2cc, fogD: 0.0038, exp: 1.02, lamp: 0.0, glow: 0.45, paperGlow: 0.04,
    deep: 0x0d1b17, wSky: 0x627a8a, spec: 1.05,
    rays: 0.0005, bloom: 0.07, grade: { con: 1.05, sat: 0.96, vig: 0.14 }
  },
  evening: {
    sky: 'evening', sun: [-0.62, 0.30, -0.58], sunCol: 0xffa85e, sunInt: 2.35,
    hemiSky: 0x867486, hemiGround: 0x2c221a, hemiInt: 0.24, envInt: 0.48, backInt: 0.48,
    fog: 0x4d3f44, fogD: 0.0075, exp: 1.00, lamp: 1.9, glow: 3.2, paperGlow: 1.1,
    deep: 0x091112, wSky: 0x4a3d42, spec: 0.95,
    rays: 0.0030, bloom: 0.18, grade: { con: 1.08, sat: 0.98, vig: 0.22 }
  },
  night: {
    sky: 'evening', sun: [-0.36, 0.56, -0.68], sunCol: 0x7ea0d4, sunInt: 0.72,
    hemiSky: 0x24334b, hemiGround: 0x0d1014, hemiInt: 0.18, envInt: 0.17, backInt: 0.035,
    fog: 0x0c131d, fogD: 0.0135, exp: 0.96, lamp: 3.6, glow: 4.8, paperGlow: 1.85,
    deep: 0x04080b, wSky: 0x162230, spec: 0.55,
    rays: 0.0020, bloom: 0.28, grade: { con: 1.12, sat: 0.88, vig: 0.30 }
  }
};

// ---- Post-processing composer (RenderPass -> GTAO [alpha/water-hidden!] -> Air -> Bloom -> Output -> Grade)
const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));

const gtaoPass = new GTAOPass(scene, camera, 4, 4);
gtaoPass.updateGtaoMaterial({ radius: 0.38, distanceExponent: 1.5, thickness: 0.70, scale: 1.0, samples: 10 });
gtaoPass.blendIntensity = 0.76;
gtaoPass.enabled = !phone;
const baseOverrideHide = gtaoPass._overrideVisibility.bind(gtaoPass);
gtaoPass._overrideVisibility = () => {
  baseOverrideHide();
  scene.traverse(o => {
    if (o.isMesh && o.visible && (o === canalWater || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false;
      gtaoPass._visibilityCache.push(o);
    }
  });
};
composer.addPass(gtaoPass);

const rays = rich ? new Air(camera, sun, () => gtaoPass.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);

const bloomPass = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.12, 0.55, 1.35);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uCon: { value: 1.05 }, uSat: { value: 0.96 }, uVig: { value: 0.14 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat);
      c = (c - 0.5) * uCon + 0.5;
      float d = length(vUv - 0.5) * 1.414;
      c *= 1.0 - smoothstep(0.55, 1.25, d) * uVig;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`
});
composer.addPass(gradePass);

let curMood = MOODS.day;
export function shade() { three.shadowMap.needsUpdate = true; }

export async function set(name) {
  const m = MOODS[name] || MOODS.day;
  curMood = m;
  const [s, put] = await Promise.all([sky(m.sky), light(name, scene)]);
  put?.();
  if (rays) rays.amount = m.rays || 0;
  scene.background = s.back;
  scene.environment = s.env;
  scene.environmentIntensity = m.envInt;
  scene.backgroundIntensity = m.backInt;
  scene.fog = new THREE.FogExp2(m.fog, m.fogD);
  sun.color.setHex(m.sunCol); sun.intensity = m.sunInt;
  sun.position.copy(world(0, 8, 0)).add(new THREE.Vector3(...m.sun).multiplyScalar(78));
  sunDir.value.set(...m.sun).normalize();
  sunColU.value.setHex(m.sunCol); sunSpecU.value = m.spec;
  waterDeep.value.setHex(m.deep); waterSky.value.setHex(m.wSky);
  hemi.color.setHex(m.hemiSky); hemi.groundColor.setHex(m.hemiGround); hemi.intensity = m.hemiInt;
  three.toneMappingExposure = m.exp;
  M.glow.emissiveIntensity = m.glow;
  M.lamp.emissiveIntensity = m.paperGlow;
  bloomPass.strength = m.bloom;
  gradePass.uniforms.uCon.value = m.grade.con;
  gradePass.uniforms.uSat.value = m.grade.sat;
  gradePass.uniforms.uVig.value = m.grade.vig;
  for (const l of lamps) {
    const k = l.userData.always ? Math.max(0.85, m.lamp) : m.lamp;
    l.intensity = l.userData.base * k * 9.5;
  }
  shade();
}

let dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2);
export function size() {
  const w = innerWidth, h = innerHeight;
  camera.aspect = w / h; camera.fov = w > h ? 60 : 72; camera.updateProjectionMatrix();
  three.setPixelRatio(dpr); three.setSize(w, h);
  composer.setPixelRatio(dpr); composer.setSize(w, h);
}
addEventListener('resize', size);

let steps = 0;
export function lighter() {
  steps++;
  if (rays?.enabled) rays.enabled = false;
  else if (gtaoPass.enabled) gtaoPass.enabled = false;
  else if (dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.82); size(); }
  return steps;
}

export function draw(t) {
  time.value = t;
  for (const l of lamps) {
    if (l.intensity > 0.01) {
      const k = l.userData.always ? Math.max(0.85, curMood.lamp) : curMood.lamp;
      const fl = 0.94 + 0.06 * Math.sin(t * 7.2 + l.userData.phase) + 0.03 * Math.sin(t * 17.5 + l.userData.phase * 2.1);
      l.intensity = l.userData.base * k * 9.5 * fl;
    }
  }
  camera.updateMatrixWorld();
  reflect();
  three.info.reset();
  composer.render();
}
export const work = { bake: () => { canalWater.visible = false; const out = bake(three, scene, 1); canalWater.visible = true; return out; }, sun, lamps };

/** what ../town-1910 needs to know of this quarter's materials and light */
export const inner = { time, spots, get, wide, bounced, sun, MOODS, ao: gtaoPass, hemi };
