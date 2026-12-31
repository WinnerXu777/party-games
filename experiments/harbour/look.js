// Materials, procedural bamboo-matting / burlap-sack / fishing-net / willow textures,
// planar mirror reflection harbourWater, drifting low basinMist (#47), AgX + GTAO (alpha-hidden) + Air rays,
// and Day / Evening / Night moods for Quarter 7: Harbour Basin (河港码头).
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
import { WATER } from './harbour-kit.js';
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
export const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 280);
export const plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2;
scene.add(plan);

const time = { value: 0 }, TINT = (255 / 160).toFixed(4);

// ---- procedural 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 71;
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

function dilateAlphaRGB(ctx, N, passes = 14) {
  const img = ctx.getImageData(0, 0, N, N), d = img.data;
  const filled = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) if (d[i * 4 + 3] > 28) filled[i] = 1;
  for (let pass = 0; pass < passes; pass++) {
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

// ---- Fine Woven Herringbone Bamboo Matting Texture (boat arched cabins #48 & 2.4 m grain bins #49)
const mattingTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); let q = 709;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#978056'; ctx.fillRect(0, 0, N, N);
  const step = 8;
  for (let y = 0; y < N; y += step) {
    for (let x = 0; x < N; x += step) {
      const ix = (x / step) | 0, iy = (y / step) | 0;
      const twill = ((ix + iy) % 4) < 2;
      const jitter = ((r() - 0.5) * 14) | 0;
      ctx.fillStyle = twill
        ? `rgb(${164 + jitter},${140 + jitter},${96 + jitter})`
        : `rgb(${140 + jitter},${118 + jitter},${78 + jitter})`;
      ctx.fillRect(x, y, step, step);
      ctx.fillStyle = 'rgba(36,26,14,0.22)';
      if (twill) ctx.fillRect(x, y + step - 1, step, 1);
      else ctx.fillRect(x + step - 1, y, 1, step);
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Procedural Coarse Jute Burlap Texture (grain sacks #49)
const sackTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); let q = 711;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#9a835e'; ctx.fillRect(0, 0, N, N);
  for (let i = 0; i < N; i += 4) {
    ctx.fillStyle = `rgba(55,42,26,${0.12 + r() * 0.14})`; ctx.fillRect(0, i, N, 1.5);
    ctx.fillStyle = `rgba(185,165,125,${0.10 + r() * 0.12})`; ctx.fillRect(i, 0, 1.5, N);
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Procedural Alpha-Cutout Knotted Fishing Net Texture (#50)
const netTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, N, N);
  ctx.strokeStyle = '#3a342c'; ctx.lineWidth = 5;
  const step = 32;
  for (let i = -N; i < N * 2; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + N, N); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i + N, 0); ctx.lineTo(i, N); ctx.stroke();
  }
  ctx.fillStyle = '#2c2720';
  for (let y = 0; y <= N; y += step * 0.5) {
    for (let x = 0; x <= N; x += step * 0.5) {
      if ((((x / (step * 0.5)) | 0) + ((y / (step * 0.5)) | 0)) % 2 === 0) {
        ctx.beginPath(); ctx.arc(x, y, 3.8, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  dilateAlphaRGB(ctx, N, 10);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Weathered Timber Granary Signboard (官 仓) — ink-slate & off-white (ZERO red/gold!)
const warehousePlaqueTex = (() => {
  const w = 640, h = 256, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d'); let q = 747;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#212426'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(8,10,12,${0.08 + r() * 0.14})`;
    ctx.fillRect(0, r() * h, w, 1 + r() * 2.5);
  }
  ctx.strokeStyle = '#9b937f'; ctx.lineWidth = 7; ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.font = '700 132px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['倉', '官'].forEach((ch, i) => {
    const x = w * (i === 0 ? 0.34 : 0.66), y = h * 0.53;
    ctx.fillStyle = 'rgba(6,8,10,0.85)'; ctx.fillText(ch, x + 3, y + 3);
    ctx.fillStyle = '#ded6c0'; ctx.fillText(ch, x, y);
  });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

const aoTex = (() => {
  const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (x + 0.5) / N * 2 - 1, dy = (y + 0.5) / N * 2 - 1;
    const a = Math.pow(1 - Math.min(1, dx * dx + dy * dy), 2.2), i = (y * N + x) * 4;
    img.data[i] = 10; img.data[i + 1] = 8; img.data[i + 2] = 6; img.data[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.needsUpdate = true;
  return t;
})();

const sunDir = { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() };

const aoMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  uniforms: { tAO: { value: aoTex } },
  vertexShader: `attribute vec4 tint; varying vec2 vUv; varying float vStr;
    void main() { vUv = uv; vStr = tint.r * ${TINT}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform sampler2D tAO; varying vec2 vUv; varying float vStr;
    void main() { float a = texture2D(tAO, vUv).a * vStr; if (a < 0.005) discard; gl_FragColor = vec4(0.03, 0.025, 0.02, a); }`
});

export const M = {
  stone: scan('stone', { skin: 'stone', bump: 1.05, arm: true }),
  brick: brick(),
  lime: plaster({ bare: 0.90, dirty: 0.62, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.78, dirty: 0.80, skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.70 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  iron: plain({ color: 0x2b2d30, roughness: 0.54, metalness: 0.72 }),
  dark: plain({ color: 0x050504, roughness: 1 }),
  glow: plain({ color: 0xffe4b2, emissive: 0xff9434, emissiveIntensity: 0.6, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  matting: plain({ map: mattingTex, roughness: 0.94, ...both }),
  sack: plain({ map: sackTex, roughness: 0.95 }),
  sail: plain({ map: sackTex, roughness: 0.92, ...both }),
  rope: plain({ color: 0xc2ab76, roughness: 0.94 }),
  grain: plain({ color: 0xd9c27e, roughness: 0.92 }),
  pot: plain({ color: 0xffffff, roughness: 0.40 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.95;' }),
  net: plain({ map: netTex, alphaTest: 0.22, roughness: 0.92, ...both }, { wind: 0.022 }),
  leaf: plain({ color: 0xb8c896, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.042 }),
  willow: plain({ color: 0xb8c896, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.042 }),
  grass: plain({ color: 0x6f7c4c, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.055 }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.026 }),
  warehousePlaque: plain({ map: warehousePlaqueTex, roughness: 0.76 }),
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

// ---- Real-Time Planar Mirror Reflection Water covering the 28 x 38 m Harbour Basin & North Canal!
const mirrorRT = new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x0c1412) };
const waterSky = { value: new THREE.Color(0x526470) };
const sunColU = { value: new THREE.Color(0xfff0d4) };
const sunSpecU = { value: 1.0 };

export const harbourWater = (() => {
  // Covers basin x in -15..+15 (30 m), y in -20..+56 (76 m, centered at y = +18) at z = WATER = -1.20!
  const geom = new THREE.PlaneGeometry(30.4, 76.0, 1, 1);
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
        vec2 p = vW.xz * 0.22;
        float t = uTime * 0.12;
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.45)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.6 - vec2(t * 0.75, -t * 1.1)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.052;
        vec3 N = normalize(vec3(rip.x * 2.1, 1.0, rip.y * 2.1));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.07 + 0.87 * pow(1.0 - ndv, 3.5);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.40;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        float bankX = max(0.0, 14.0 - abs(vW.x));
        vec3 body = mix(uDeep * vec3(1.22, 1.32, 1.0), uDeep, smoothstep(0.0, 2.5, bankX));
        vec3 col = mix(body, refl * 0.92 + uSky * 0.06, fresnel);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 170.0) * 1.30 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const m = new THREE.Mesh(geom, mat);
  m.position.copy(world(0, 18.0, WATER));
  scene.add(m);
  return m;
})();

// ---- Drifting Low Basin Water Mist weaving between the moored boats & gangplanks (#47!)
const mistCol = { value: new THREE.Color(0x8899a8) };
const mistAlpha = { value: 0.04 };
export const basinMist = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: mistCol, uAlpha: mistAlpha },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol; varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x)
                   * smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
        vec2 t = vec2(uTime * 0.016, -uTime * 0.009);
        float n = texture2D(spots, vUv * 2.6 + t).r * 0.62 + texture2D(spots, vUv * 5.2 - t * 1.3).g * 0.38;
        float a = edge * smoothstep(0.32, 0.86, n) * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  for (const h of [0.18, 0.56]) {
    const geom = new THREE.PlaneGeometry(28.5, 40.0, 1, 1);
    geom.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geom, mat);
    m.position.copy(world(0, 0, WATER + h));
    g.add(m);
  }
  scene.add(g);
  return g;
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
  harbourWater.visible = false;
  basinMist.visible = false;
  three.setRenderTarget(mirrorRT);
  three.clear();
  three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT);
  three.toneMapping = prevTM;
  harbourWater.visible = true;
  basinMist.visible = true;
}

// ---- lighting, HDRI skies & moods (Day, Evening, Night)
const sun = new THREE.DirectionalLight(0xfff1dc, 2.5);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 2048);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 145;
sun.shadow.camera.left = -46; sun.shadow.camera.right = 46;
sun.shadow.camera.top = 46; sun.shadow.camera.bottom = -46;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
scene.add(sun);

const hemi = new THREE.HemisphereLight(0xb2c0ce, 0x3b352c, 0.35);
scene.add(hemi);

const lamps = [];
export function lampAt(x, y, z, far = 12, strength = 1, { color = 0xff983c, shadow = false, always = false } = {}) {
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
    hemiSky: 0xb6c6d8, hemiGround: 0x443d32, hemiInt: 0.34, envInt: 0.78, backInt: 0.86,
    fog: 0xb4c0cb, fogD: 0.0040, exp: 1.02, lamp: 0.0, glow: 0.45,
    deep: 0x0c1715, wSky: 0x627a8a, spec: 1.05, mistC: 0xb6c4ce, mistA: 0.03,
    rays: 0.0005, bloom: 0.07, grade: { con: 1.05, sat: 0.96, vig: 0.14 }
  },
  evening: {
    sky: 'evening', sun: [-0.62, 0.30, -0.58], sunCol: 0xffa85e, sunInt: 2.35,
    hemiSky: 0x867486, hemiGround: 0x2c221a, hemiInt: 0.24, envInt: 0.48, backInt: 0.48,
    fog: 0x4d3f44, fogD: 0.0085, exp: 1.00, lamp: 1.85, glow: 3.0,
    deep: 0x091012, wSky: 0x4a3d42, spec: 0.95, mistC: 0x7e6d6c, mistA: 0.14,
    rays: 0.0032, bloom: 0.18, grade: { con: 1.08, sat: 0.98, vig: 0.22 }
  },
  night: {
    sky: 'evening', sun: [-0.36, 0.56, -0.68], sunCol: 0x7ea0d4, sunInt: 0.78,
    hemiSky: 0x24334b, hemiGround: 0x0d1014, hemiInt: 0.18, envInt: 0.18, backInt: 0.035,
    fog: 0x0c131d, fogD: 0.0150, exp: 0.96, lamp: 3.45, glow: 4.8,
    deep: 0x04070a, wSky: 0x162230, spec: 0.55, mistC: 0x5c7288, mistA: 0.32,
    rays: 0.0022, bloom: 0.28, grade: { con: 1.12, sat: 0.86, vig: 0.30 }
  }
};

// ---- post-processing composer (RenderPass -> GTAO [alpha/water-hidden!] -> Air -> Bloom -> Output -> Grade)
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
    if (o.isMesh && o.visible && (o === harbourWater || o.parent === basinMist || o.material?.transparent || o.material?.alphaTest > 0)) {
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
  sun.position.set(...m.sun).multiplyScalar(68);
  sunDir.value.set(...m.sun).normalize();
  sunColU.value.setHex(m.sunCol); sunSpecU.value = m.spec;
  waterDeep.value.setHex(m.deep); waterSky.value.setHex(m.wSky);
  mistCol.value.setHex(m.mistC); mistAlpha.value = m.mistA;
  hemi.color.setHex(m.hemiSky); hemi.groundColor.setHex(m.hemiGround); hemi.intensity = m.hemiInt;
  three.toneMappingExposure = m.exp;
  M.glow.emissiveIntensity = m.glow;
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
export const work = { bake: () => { harbourWater.visible = basinMist.visible = false; const out = bake(three, scene, 1); harbourWater.visible = basinMist.visible = true; return out; }, sun, lamps };

/** what ../town-1910 needs to know of this quarter's materials and light */
export const inner = { time, spots, get, wide, bounced, sun, MOODS, ao: gtaoPass, hemi };
