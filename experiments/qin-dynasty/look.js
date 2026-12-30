// Lighting, Pass 1+ Imperial Qin materials (obsidian black 尚黑, oxblood crimson, bronze, rammed earth),
// obsidian-and-gold "秦" banners, Small-Seal Script edict steles, planar canal reflections,
// animated Qin grain barges, beacon smoke & Day/Evening/Night moods for Qin Dynasty Prefecture Town (~215 BCE).
import '../threejs-compare/bin-text.js';
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { collect } from '../canal-street/kit.js';
import { WATER, qinGrainBarge } from './qin-kit.js';
import { LAMPS, BOATS, SMOKES } from './landmarks.js';
import { rich, phone, bounced, light, bake, Air } from './rich.js';
import { dress, pass } from './surfaces.js';
export { phone, rich, pass, bake };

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
export const camera = new THREE.PerspectiveCamera(58, 1, 0.08, 340);
export const plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2;
scene.add(plan);

const time = { value: 0 }, TINT = (255 / 160).toFixed(4);
const sunDir = { value: new THREE.Vector3(0.56, 0.58, 0.58).normalize() };

const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 313;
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
      .replace('#include <aomap_fragment>', `float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${rich ? 0.30 : 0.05});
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

function dilateAlphaRGB(ctx, N, passes = 10) {
  const img = ctx.getImageData(0, 0, N, N), d = img.data;
  for (let p = 0; p < passes; p++) {
    const src = new Uint8ClampedArray(d);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4;
      if (src[i + 3] > 20) continue;
      let r = 0, g = 0, b = 0, c = 0;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;
        const j = (ny * N + nx) * 4;
        if (src[j + 3] > 20) { r += src[j]; g += src[j + 1]; b += src[j + 2]; c++; }
      }
      if (c) { d[i] = r / c; d[i + 1] = g / c; d[i + 2] = b / c; }
    }
  }
  ctx.putImageData(img, 0, 0);
}

function makePineTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.clearRect(0, 0, N, N);
  let s = 42; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  const branch = (x0, y0, len, ang, w, depth) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    g.strokeStyle = depth > 1 ? '#293920' : '#1e2c18'; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    const steps = depth === 0 ? 12 : 7;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t;
      for (const side of [-1, 1]) {
        const a = ang + side * (0.46 + rnd() * 0.24);
        if (depth > 0 && i > 1) branch(px, py, len * (0.58 - t * 0.26), a, w * 0.65, depth - 1);
        else {
          const nl = 15 + rnd() * 14;
          g.strokeStyle = `rgb(${32 + Math.floor(rnd() * 26)},${58 + Math.floor(rnd() * 34)},${30 + Math.floor(rnd() * 18)})`;
          g.lineWidth = 4.2; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * nl, py + Math.sin(a) * nl); g.stroke();
        }
      }
    }
  };
  branch(N / 2, N - 24, N * 0.82, -Math.PI / 2, 7.5, 2);
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

// Severe Imperial Qin Obsidian-and-Gold Plaque (尚黑金字!)
function makeQinPlaque(title, { sub = '' } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200;
  const g = c.getContext('2d');
  g.fillStyle = '#101012'; g.fillRect(0, 0, 512, 200);
  g.strokeStyle = '#c8a248'; g.lineWidth = 8; g.strokeRect(10, 10, 492, 180);
  g.strokeStyle = '#7e201a'; g.lineWidth = 4; g.strokeRect(22, 22, 468, 156);
  g.fillStyle = '#e8c76e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const sz = title.length >= 4 ? 76 : 92;
  g.font = `700 ${sz}px "Songti SC","Noto Serif CJK SC","STSong",Georgia,serif`;
  g.fillText(title, 256, sub ? 90 : 104);
  if (sub) {
    g.font = '600 22px "Songti SC",Georgia,serif';
    g.fillStyle = 'rgba(220,188,108,0.82)';
    g.fillText(sub, 256, 154);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.36, metalness: 0.25 }));
}

// Iconic Towering Obsidian-Black "秦" Imperial War Standard (玄黑秦字大旗!)
function makeQinBanner() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 768;
  const g = c.getContext('2d');
  g.fillStyle = '#111114'; g.fillRect(0, 0, 256, 768);
  // Severe oxblood crimson & bronze-gold imperial side borders
  g.fillStyle = '#6c1c18'; g.fillRect(0, 0, 22, 768); g.fillRect(234, 0, 22, 768);
  g.fillStyle = '#c8a248'; g.fillRect(22, 0, 8, 768); g.fillRect(226, 0, 8, 768);
  // Bold gold medallion framing the colossal character "秦"
  g.strokeStyle = '#d4ae54'; g.lineWidth = 8;
  g.beginPath(); g.arc(128, 300, 86, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3;
  g.beginPath(); g.arc(128, 300, 74, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#e8c76e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 120px "Songti SC","Noto Serif CJK SC","STSong",serif';
  g.fillText('秦', 128, 306);
  // Geometric Qin cloud-scroll chevrons down lower half
  g.strokeStyle = '#c8a248'; g.lineWidth = 5;
  for (const y of [470, 560, 650]) {
    g.strokeRect(56, y, 144, 48);
    g.fillStyle = '#6c1c18'; g.fillRect(72, y + 12, 112, 24);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.72, side: THREE.DoubleSide }), { wind: 0.044 });
}

// Carved Qin Small-Seal Script Imperial Edict Stele (秦小篆刻石 — 书同文 · 车同轨 · 统一度量衡!)
function makeQinStele() {
  const c = document.createElement('canvas'); c.width = 384; c.height = 768;
  const g = c.getContext('2d');
  g.fillStyle = '#8b8d8e'; g.fillRect(0, 0, 384, 768);
  for (let i = 0; i < 800; i++) {
    g.fillStyle = i % 2 ? 'rgba(40,42,46,0.08)' : 'rgba(215,218,220,0.08)';
    g.fillRect((i * 73) % 384, (i * 197) % 768, 12, 5);
  }
  g.strokeStyle = '#383a3e'; g.lineWidth = 8; g.strokeRect(16, 16, 352, 736);
  g.fillStyle = '#24262a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 44px "Songti SC","STSong",serif';
  g.fillText('皇帝东巡刻石', 192, 80);
  const cols = [
    '廿六年皇帝尽并兼天下',
    '诸侯黔首大安立号皇帝',
    '书同文字车同轨度统一',
    '修治驰道青松夹道百里',
    '明法度定律令权衡画一',
    '六合之内皇帝之土永宁'
  ];
  g.font = '600 25px "Songti SC","STSong",serif';
  cols.forEach((col, ci) => {
    const x = 318 - ci * 50;
    for (let j = 0; j < col.length; j++) g.fillText(col[j], x, 152 + j * 48);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.86 }));
}

const pineMat = withSpots(
  part(new THREE.MeshStandardMaterial({ map: makePineTex(), alphaTest: 0.36, roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide }), {
    wind: 0.014, head: `${NOISE} uniform vec3 uSunDir;`,
    colour: `{
      vec3 Wp = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      diffuseColor.rgb *= (0.86 + 0.18 * sp(Wp.xz * 0.25 + Wp.xy * 0.22).r);
      float backlit = pow(clamp(dot(-uSunDir, normalize(cameraPosition - Wp)), 0.0, 1.0), 3.0);
      diffuseColor.rgb += vec3(0.12, 0.20, 0.08) * backlit * 0.42;
    }`
  }), { uSunDir: sunDir.value }
);

export const M = {
  rammed: withSpots(scan('plaster', { bump: 1.5, rough: 0.94, skin: 'rammed', head: NOISE, colour: `{ diffuseColor.rgb *= 0.92 + 0.14 * sp(vAt * 0.22).r; }` })),
  highway: withSpots(scan('stone', { bump: 0.95, rough: 0.92, skin: 'highway', extra: { map: get('mud_col', true) }, head: NOISE, colour: `{ diffuseColor.rgb *= 0.96 + 0.14 * sp(vAt * 0.18).g; }` })),
  stone: scan('stone', { bump: 1.25, rough: 0.86, skin: 'stone' }),
  obsidian: scan('timber', { bump: 0.36, rough: 0.54, skin: 'obsidian' }),
  oxblood: scan('timber', { bump: 0.75, rough: 0.58, skin: 'oxblood' }),
  timber: scan('timber', { bump: 1.15, rough: 0.84, skin: 'timber' }),
  board: scan('board', { bump: 1.05, rough: 0.82, skin: 'board' }),
  burlap: scan('board', { bump: 1.20, rough: 0.96 }),
  tile: scan('tile', { bump: 1.25, rough: 0.82, skin: 'tile' }),
  lane: scan('tile', { bump: 1.25, rough: 0.82, skin: 'tile' }),
  mud: scan('mud', { bump: 1.1, rough: 0.95, skin: 'mud' }),
  bark: scan('timber', { bump: 1.45, rough: 0.96, skin: 'bark' }),
  bronze: scan('stone', { bump: 0.40, rough: 0.38, metal: 0.80, skin: 'bronze' }),
  cloth: plain({ color: 0x201d1b, roughness: 0.92, ...both }, { wind: 0.028 }),
  dark: plain({ color: 0x101012, roughness: 0.98 }),
  ember: plain({ color: 0xff6218, emissive: 0xff4c10, emissiveIntensity: 3.8, roughness: 0.9 }, { glow: true }),
  flame: plain({ color: 0xffc258, emissive: 0xff8820, emissiveIntensity: 4.6, roughness: 0.3 }, { glow: true, wind: 0.036 }),
  grass: plain({ color: 0x4b6232, roughness: 0.88, ...both }, { wind: 0.024 }),
  leaf: pineMat,
  cypress: pineMat,
  ao: part(new THREE.MeshBasicMaterial({ color: 0x070709, transparent: true, opacity: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })),
  bannerQin: makeQinBanner(),
  steleQin: makeQinStele(),
  plaqueGate: makeQinPlaque('大秦郡门', { sub: '会稽水驿' }),
  plaquePalace: makeQinPlaque('大秦郡署', { sub: '统一度量 · 车同轨' }),
  plaqueArmory: makeQinPlaque('秦军武库'),
  plaqueCourier: makeQinPlaque('大秦驿站')
};

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// Animated Qin Imperial Grain Barges
const boatGroups = BOATS.map((b, idx) => {
  const made = collect(true, 900 + idx * 17, () => qinGrainBarge(b.length, b.width));
  const g = new THREE.Group();
  for (const [k, m] of Object.entries(made.shapes)) {
    if (!m.f.length || !M[k]) continue;
    const o = new THREE.Mesh(shape(m), M[k]);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
  }
  g.position.set(b.x, b.y, WATER + 0.08);
  g.rotation.z = b.yaw;
  g.userData = b;
  plan.add(g);
  return g;
});

// Signal Beacon Tower Wolf-Dung Smoke & Gate Cauldron Smoke
const smokeMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { spots: { value: spots }, uTime: time, uColor: { value: new THREE.Color(0x888480) }, uAlpha: { value: 0.34 } },
  vertexShader: `
    varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
    void main() {
      vUv = uv; vec3 p = position; float h = uv.y;
      p.x += sin(uTime * 1.1 + h * 4.8) * 0.32 * h;
      p.z += cos(uTime * 0.9 + h * 4.0) * 0.24 * h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uColor;
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    void main() {
      float edgeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float edgeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.34, vUv.y);
      vec4 n1 = texture2D(spots, vec2(vUv.x * 1.5, vUv.y * 1.2 - uTime * 0.24));
      vec4 n2 = texture2D(spots, vec2(vUv.x * 2.8 + 0.3, vUv.y * 2.4 - uTime * 0.40));
      float wisp = smoothstep(0.26, 0.78, n1.r * 0.6 + n2.g * 0.4);
      vec3 V = normalize(cameraPosition - vW);
      float graze = smoothstep(0.06, 0.42, abs(dot(normalize(vN), V)));
      float a = edgeX * edgeY * wisp * graze * uAlpha;
      if (a < 0.01) discard;
      gl_FragColor = vec4(uColor, a);
    }`
});
const smokeMeshes = [];
for (const [sx, sy, sz, sc] of SMOKES) {
  for (let k = 0; k < 2; k++) {
    const g = new THREE.PlaneGeometry(1.05 * sc, 5.2 * sc, 4, 14);
    g.translate(0, 2.6 * sc, 0); g.rotateY(k * Math.PI * 0.5 + 0.4);
    const m = new THREE.Mesh(g, smokeMat);
    m.position.copy(world(sx, sy, sz));
    scene.add(m); smokeMeshes.push(m);
  }
}

// Planar Reflection Water along the South Qin Canal
const mirrorRT = new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x111a1e) };
const waterSky = { value: new THREE.Color(0x6e7b84) };
const sunColU = { value: new THREE.Color(0xffe6c4) };
const sunSpecU = { value: 1.0 };

const riverWater = (() => {
  const geom = new THREE.PlaneGeometry(230.0, 16.5, 1, 1); geom.rotateX(-Math.PI / 2);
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
        vec2 p = vW.xz * 0.20; float t = uTime * 0.14;
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.42)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.72, -t * 1.0)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.048;
        vec3 N = normalize(vec3(rip.x * 2.0, 1.0, rip.y * 2.0));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.08 + 0.86 * pow(1.0 - ndv, 3.3);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.36;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        vec3 col = mix(uDeep, refl * 0.92 + uSky * 0.07, fresnel);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 160.0) * 1.20 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const m = new THREE.Mesh(geom, mat); m.position.copy(world(0, -33.5, WATER)); scene.add(m); return m;
})();

function reflect() {
  mirrorCam.copy(camera);
  mirrorCam.position.y = 2 * WATER - camera.position.y;
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion); fwd.y = -fwd.y;
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion); up.y = -up.y;
  mirrorCam.up.copy(up); mirrorCam.lookAt(mirrorCam.position.clone().add(fwd));
  mirrorCam.updateMatrixWorld(); mirrorCam.updateProjectionMatrix();
  mirrorMat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
    .multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
  const prevRT = three.getRenderTarget(), prevTM = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  riverWater.visible = false; for (const s of smokeMeshes) s.visible = false;
  three.setRenderTarget(mirrorRT); three.clear(); three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT); three.toneMapping = prevTM;
  riverWater.visible = true; for (const s of smokeMeshes) s.visible = true;
}

const sun = new THREE.DirectionalLight(0xffe6c4, 3.3);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 215;
sun.shadow.camera.left = -66; sun.shadow.camera.right = 66;
sun.shadow.camera.top = 66; sun.shadow.camera.bottom = -66;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045;
sun.target.position.copy(world(0, 6, 0));
scene.add(sun); scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0xb6c2ce, 0x3f3830, 0.42);
scene.add(hemi);

const lamps = LAMPS.map(l => {
  const pl = new THREE.PointLight(l.color, 0, l.dist, 2);
  pl.position.copy(world(...l.at));
  pl.userData = { base: l.power, flicker: l.flicker, phase: (l.at[0] * 1.7 + l.at[1] * 2.1) % 6.28 };
  scene.add(pl); return pl;
});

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
    sky: 'day', sun: [0.56, 0.58, 0.58], sunCol: 0xffe6c4, sunInt: 3.4,
    hemiSky: 0xbac6d2, hemiGround: 0x453d34, hemiInt: 0.42, envInt: 0.78, backInt: 0.88,
    fog: 0xbcc4ca, fogD: 0.0042, exp: 1.02, lamp: 0.25, glow: 1.15,
    deep: 0x101c20, wSky: 0x6f7f8c, spec: 1.05, smokeAlpha: 0.30, smokeCol: 0x908c88,
    rays: 0.0008, bloom: 0.08, grade: { con: 1.07, sat: 0.94, vig: 0.16 }
  },
  evening: {
    sky: 'evening', sun: [-0.66, 0.28, -0.58], sunCol: 0xff9e4e, sunInt: 2.6,
    hemiSky: 0x86747d, hemiGround: 0x30241c, hemiInt: 0.28, envInt: 0.48, backInt: 0.52,
    fog: 0x564644, fogD: 0.0066, exp: 1.02, lamp: 1.85, glow: 3.0,
    deep: 0x0b1216, wSky: 0x524242, spec: 0.95, smokeAlpha: 0.34, smokeCol: 0x88746c,
    rays: 0.0034, bloom: 0.18, grade: { con: 1.09, sat: 0.98, vig: 0.22 }
  },
  night: {
    sky: 'evening', sun: [-0.36, 0.58, -0.66], sunCol: 0x88aadd, sunInt: 0.76,
    hemiSky: 0x24344e, hemiGround: 0x0e1015, hemiInt: 0.22, envInt: 0.19, backInt: 0.045,
    fog: 0x0c131e, fogD: 0.0110, exp: 0.98, lamp: 3.3, glow: 4.6,
    deep: 0x04080c, wSky: 0x182636, spec: 0.62, smokeAlpha: 0.30, smokeCol: 0x625a56,
    rays: 0.0022, bloom: 0.26, grade: { con: 1.12, sat: 0.90, vig: 0.30 }
  }
};

const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));

const gtaoPass = new GTAOPass(scene, camera, 4, 4);
gtaoPass.updateGtaoMaterial({ radius: 0.42, distanceExponent: 1.5, thickness: 0.72, scale: 1.0, samples: 10 });
gtaoPass.blendIntensity = 0.74;
gtaoPass.enabled = !phone;
const baseOverrideHide = gtaoPass._overrideVisibility.bind(gtaoPass);
gtaoPass._overrideVisibility = () => {
  baseOverrideHide();
  scene.traverse(o => {
    if (o.isMesh && o.visible && (o === riverWater || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false; gtaoPass._visibilityCache.push(o);
    }
  });
};
composer.addPass(gtaoPass);

const rays = rich ? new Air(camera, sun, () => gtaoPass.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);
const bloomPass = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.10, 0.55, 1.38);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uCon: { value: 1.07 }, uSat: { value: 0.94 }, uVig: { value: 0.16 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = (c.rgb - 0.5) * uCon + 0.5;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      col *= 1.0 - smoothstep(0.38, 0.92, distance(vUv, vec2(0.5))) * uVig;
      gl_FragColor = vec4(max(col, 0.0), c.a);
    }`
});
composer.addPass(gradePass);

export let currentMood = 'day';
let activeMood = MOODS.day;

export async function mood(name) {
  const m = MOODS[name] || MOODS.day;
  currentMood = name; activeMood = m;
  const s = await sky(m.sky);
  scene.background = s.back; scene.environment = s.env;
  scene.environmentIntensity = m.envInt; scene.backgroundIntensity = m.backInt;
  scene.fog = new THREE.FogExp2(m.fog, m.fogD);
  sunDir.value.set(...m.sun).normalize();
  sun.position.copy(world(0, 6, 0)).addScaledVector(sunDir.value, 95);
  sun.color.setHex(m.sunCol); sun.intensity = m.sunInt;
  hemi.color.setHex(m.hemiSky); hemi.groundColor.setHex(m.hemiGround); hemi.intensity = m.hemiInt;
  three.toneMappingExposure = m.exp;
  waterDeep.value.setHex(m.deep); waterSky.value.setHex(m.wSky);
  sunColU.value.setHex(m.sunCol); sunSpecU.value = m.spec;
  M.ember.emissiveIntensity = m.glow * 1.15;
  M.flame.emissiveIntensity = m.glow * 1.40;
  smokeMat.uniforms.uAlpha.value = m.smokeAlpha;
  smokeMat.uniforms.uColor.value.setHex(m.smokeCol);
  if (rays) rays.amount = m.rays || 0;
  bloomPass.strength = m.bloom;
  gradePass.uniforms.uCon.value = m.grade.con;
  gradePass.uniforms.uSat.value = m.grade.sat;
  gradePass.uniforms.uVig.value = m.grade.vig;
  const applyLight = await light(name, scene);
  if (applyLight) applyLight();
  shade();
}

export function shade() { three.shadowMap.needsUpdate = true; }
export function size(w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
  three.setPixelRatio(dpr); three.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  composer.setPixelRatio(dpr); composer.setSize(w, h);
  gtaoPass.setSize(Math.round(w * dpr), Math.round(h * dpr));
  bloomPass.setSize(Math.round(w * dpr), Math.round(h * dpr));
}

export function step(dt) {
  time.value += dt;
  const baseMul = activeMood.lamp;
  for (const l of lamps) {
    const f = 1.0 + Math.sin(time.value * 5.2 + l.userData.phase) * l.userData.flicker
      + Math.sin(time.value * 11.7 + l.userData.phase * 1.7) * l.userData.flicker * 0.4;
    l.intensity = l.userData.base * baseMul * f;
  }
  for (const g of boatGroups) {
    const b = g.userData, t = time.value * 0.88 + b.phase;
    g.position.z = WATER + 0.08 + Math.sin(t) * 0.04;
    g.rotation.x = Math.sin(t * 0.8 + 1.0) * 0.02;
    g.rotation.y = Math.cos(t * 0.6) * 0.015;
  }
}

export function draw() {
  three.info.reset();
  reflect();
  composer.render();
}
export function ready() { return Promise.all(waiting); }
export const work = () => ({ calls: three.info.render.calls, tris: three.info.render.triangles });
