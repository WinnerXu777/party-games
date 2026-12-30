// Lighting, Pass 1+ Bronze-Age Wu-Yue materials, archaic plaques & bird-totem banners,
// single-pass unified planar water reflections (river + canal inlet + stilt-village lagoon!),
// animated bird-prow war canoes, beacon/foundry smoke, GTAO halo fix & Day/Evening/Night moods
// for Spring & Autumn Wu-Yue River Town (春秋 · 吴越水城, ~500 BCE).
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
import { WATER, wuyueCanoe } from './chunqiu-kit.js';
import { LAMPS, BOATS, SMOKES } from './landmarks.js';
import { ROOMS } from './interiors.js';
import { initInteract, stepInteract, interactGroup } from './interact.js';
import { initLife, stepLife, lifeGroup } from './life.js';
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
const sunDir = { value: new THREE.Vector3(0.54, 0.60, 0.56).normalize() };

// 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 211;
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

function makeCypressTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.clearRect(0, 0, N, N);
  let s = 42; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  const branch = (x0, y0, len, ang, w, depth) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    g.strokeStyle = depth > 1 ? '#364a24' : '#283a1c'; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    const steps = depth === 0 ? 12 : 7;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t;
      for (const side of [-1, 1]) {
        const a = ang + side * (0.48 + rnd() * 0.25);
        if (depth > 0 && i > 1) branch(px, py, len * (0.58 - t * 0.26), a, w * 0.65, depth - 1);
        else {
          const nl = 15 + rnd() * 14;
          g.strokeStyle = `rgb(${44 + Math.floor(rnd() * 32)},${72 + Math.floor(rnd() * 40)},${32 + Math.floor(rnd() * 20)})`;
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

function makeBambooTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.clearRect(0, 0, N, N);
  let s = 91; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  g.strokeStyle = '#3b5625'; g.lineWidth = 4; g.beginPath(); g.moveTo(N / 2, N - 16); g.lineTo(N / 2, 85); g.stroke();
  for (let i = 0; i < 24; i++) {
    const ty = 70 + rnd() * (N - 150), side = i % 2 ? 1 : -1;
    const x0 = N / 2 + side * (4 + rnd() * 24), a = -Math.PI / 2 + side * (0.45 + rnd() * 0.85);
    const L = 92 + rnd() * 78, W = 13 + rnd() * 8;
    g.save(); g.translate(x0, ty); g.rotate(a);
    const gr = g.createLinearGradient(0, 0, L, 0);
    gr.addColorStop(0, '#365624'); gr.addColorStop(0.55, '#527834'); gr.addColorStop(1, '#6f9446');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(L * 0.35, -W, L, 0); g.quadraticCurveTo(L * 0.35, W, 0, 0); g.fill(); g.restore();
  }
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

function makeWillowTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.clearRect(0, 0, N, N);
  let s = 173; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  for (let strand = 0; strand < 11; strand++) {
    const sx = 46 + strand * 42 + (rnd() - 0.5) * 18, sy = 16 + rnd() * 48, len = 340 + rnd() * 120;
    g.strokeStyle = '#526832'; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + (rnd() - 0.5) * 32, sy + len * 0.5, sx + (rnd() - 0.5) * 26, sy + len); g.stroke();
    for (let k = 0; k < 22; k++) {
      const f = k / 22, px = sx + Math.sin(f * 3.1 + strand) * 12, py = sy + f * len, side = k % 2 ? 1 : -1;
      g.save(); g.translate(px, py); g.rotate(Math.PI * 0.5 + side * (0.45 + rnd() * 0.45));
      g.fillStyle = `rgb(${60 + Math.floor(rnd() * 34)},${92 + Math.floor(rnd() * 44)},${38 + Math.floor(rnd() * 20)})`;
      g.beginPath(); g.ellipse(16, 0, 18, 4.6, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
  }
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

// Archaic Wu-Yue Bronze-Script Plaque (dark lacquer + patinated bronze-gold border + cloud-thunder huiwen!)
function makeArchaicPlaque(title, { sub = '' } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200;
  const g = c.getContext('2d');
  g.fillStyle = '#181310'; g.fillRect(0, 0, 512, 200);
  g.strokeStyle = '#b48b3c'; g.lineWidth = 8; g.strokeRect(10, 10, 492, 180);
  g.strokeStyle = '#3b6a58'; g.lineWidth = 3; g.strokeRect(22, 22, 468, 156);
  g.fillStyle = '#e5c16a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const sz = title.length >= 4 ? 76 : 90;
  g.font = `700 ${sz}px "Songti SC","Noto Serif CJK SC","STSong",Georgia,serif`;
  g.fillText(title, 256, sub ? 90 : 104);
  if (sub) {
    g.font = '500 22px "Songti SC",Georgia,serif';
    g.fillStyle = 'rgba(130,192,164,0.85)';
    g.fillText(sub, 256, 152);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.42, metalness: 0.22 }));
}

// Wu-Yue Archaic Bird-Totem Feathered Silk Standard (春秋吴越玄鸟旌旗)
function makeWuYueBanner() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 768;
  const g = c.getContext('2d');
  g.fillStyle = '#8b241c'; g.fillRect(0, 0, 256, 768);
  g.fillStyle = '#1c1816'; g.fillRect(0, 0, 24, 768); g.fillRect(232, 0, 24, 768);
  g.fillStyle = '#d4a644'; g.fillRect(24, 0, 10, 768); g.fillRect(222, 0, 10, 768);
  // Bronze-Age geometric cloud-thunder bands & stylized bird/sun medallions
  for (const cy of [170, 390, 610]) {
    g.save(); g.translate(128, cy);
    g.strokeStyle = '#e5be62'; g.lineWidth = 6;
    g.beginPath(); g.arc(0, 0, 60, 0, Math.PI * 2); g.stroke();
    // Stylized soaring bird wings (吴越玄鸟)
    g.fillStyle = '#e5be62';
    g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(46, -12, 40, 20); g.quadraticCurveTo(10, 6, 0, 34);
    g.quadraticCurveTo(-10, 6, -40, 20); g.quadraticCurveTo(-46, -12, 0, -34); g.fill();
    g.fillStyle = '#2d5c4c'; g.beginPath(); g.arc(0, -4, 13, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.80, side: THREE.DoubleSide }), { wind: 0.048 });
}

const foliageMat = (tex, { sss = [0.22, 0.34, 0.10], wind = 0.022 } = {}) => withSpots(
  part(new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.36, roughness: 0.78, side: THREE.DoubleSide }), {
    wind, head: `${NOISE} uniform vec3 uSunDir, uSSS;`,
    colour: `{
      vec3 Wp = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec4 spf = sp(Wp.xz * 0.25 + Wp.xy * 0.22);
      diffuseColor.rgb *= (0.88 + 0.20 * spf.r);
      vec3 Vd = normalize(cameraPosition - Wp);
      float backlit = pow(clamp(dot(-uSunDir, Vd), 0.0, 1.0), 3.0);
      diffuseColor.rgb += uSSS * backlit * 0.65;
    }`
  }), { uSunDir: sunDir.value, uSSS: new THREE.Vector3(...sss) }
);

export const M = {
  rammed: withSpots(scan('plaster', { bump: 1.5, rough: 0.94, skin: 'rammed', head: NOISE, colour: `{ diffuseColor.rgb *= 0.92 + 0.16 * sp(vAt * 0.22).r; }` })),
  earthRoad: withSpots(scan('stone', { bump: 0.95, rough: 0.93, skin: 'earthRoad', extra: { map: get('mud_col', true) }, head: NOISE, colour: `{ diffuseColor.rgb *= 0.96 + 0.14 * sp(vAt * 0.18).g; }` })),
  stone: scan('stone', { bump: 1.3, rough: 0.88, skin: 'stone' }),
  timber: scan('timber', { bump: 1.25, rough: 0.86, skin: 'timber' }),
  board: scan('board', { bump: 1.1, rough: 0.84, skin: 'board' }),
  lacquer: scan('timber', { bump: 0.38, rough: 0.38, skin: 'lacquer' }),
  thatch: scan('timber', { bump: 1.75, rough: 0.96, skin: 'thatch', extra: both }),
  tile: scan('tile', { bump: 1.25, rough: 0.85, skin: 'tile' }),
  lane: scan('tile', { bump: 1.25, rough: 0.85, skin: 'tile' }),
  mud: scan('mud', { bump: 1.1, rough: 0.95, skin: 'mud' }),
  bark: scan('timber', { bump: 1.45, rough: 0.96, skin: 'bark' }),
  bronze: scan('stone', { bump: 0.42, rough: 0.40, metal: 0.78, skin: 'bronze' }),
  pottery: scan('plaster', { bump: 0.85, rough: 0.86 }),
  cloth: plain({ roughness: 0.92, ...both }, { wind: 0.030 }),
  dark: plain({ color: 0x16120f, roughness: 0.98 }),
  ember: plain({ color: 0xff6a1a, emissive: 0xff5212, emissiveIntensity: 3.6, roughness: 0.9 }, { glow: true }),
  flame: plain({ color: 0xffc660, emissive: 0xff8e24, emissiveIntensity: 4.4, roughness: 0.3 }, { glow: true, wind: 0.035 }),
  grass: plain({ color: 0x567034, roughness: 0.88, ...both }, { wind: 0.026 }),
  leaf: foliageMat(makeWillowTex(), { sss: [0.24, 0.36, 0.10], wind: 0.026 }),
  cypress: foliageMat(makeCypressTex(), { sss: [0.16, 0.28, 0.09], wind: 0.015 }),
  bamboo: foliageMat(makeBambooTex(), { sss: [0.22, 0.38, 0.11], wind: 0.030 }),
  bambooCulm: scan('timber', { bump: 0.45, rough: 0.58 }),
  lotus: plain({ color: 0x436937, roughness: 0.72, ...both }),
  lotusFlower: plain({ color: 0xf2c8ce, roughness: 0.62, ...both }),
  ao: part(new THREE.MeshBasicMaterial({ color: 0x090806, transparent: true, opacity: 0.42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })),
  banner: makeWuYueBanner(),
  plaqueGate: makeArchaicPlaque('姑苏水邑', { sub: '吴越春秋' }),
  plaqueTerrace: makeArchaicPlaque('姑苏高台'),
  plaqueFoundry: makeArchaicPlaque('吴越铸剑坊')
};

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// Animated Wu-Yue Bird-Prow War & Ferry Canoes
const boatGroups = BOATS.map((b, idx) => {
  const made = collect(true, 900 + idx * 17, () => wuyueCanoe(b.length, b.width, { warProw: b.warProw }));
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

// Signal-Beacon & Bronze Foundry Smoke Plumes
const smokeMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { spots: { value: spots }, uTime: time, uColor: { value: new THREE.Color(0xd2cac0) }, uAlpha: { value: 0.28 } },
  vertexShader: `
    varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
    void main() {
      vUv = uv; vec3 p = position; float h = uv.y;
      p.x += sin(uTime * 1.15 + h * 5.0) * 0.26 * h;
      p.z += cos(uTime * 0.92 + h * 4.2) * 0.20 * h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uColor;
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    void main() {
      float edgeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.36, vUv.y);
      vec4 n1 = texture2D(spots, vec2(vUv.x * 1.5, vUv.y * 1.2 - uTime * 0.22));
      vec4 n2 = texture2D(spots, vec2(vUv.x * 2.8 + 0.3, vUv.y * 2.4 - uTime * 0.38));
      float wisp = smoothstep(0.28, 0.78, n1.r * 0.6 + n2.g * 0.4);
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
    const g = new THREE.PlaneGeometry(0.95 * sc, 4.2 * sc, 4, 14);
    g.translate(0, 2.1 * sc, 0); g.rotateY(k * Math.PI * 0.5 + 0.4);
    const m = new THREE.Mesh(g, smokeMat);
    m.position.copy(world(sx, sy, sz));
    scene.add(m); smokeMeshes.push(m);
  }
}

// Unified Single-Pass Planar Reflection Water covering South River + East Water-Gate Harbor + West Stilt Lagoon!
const mirrorRT = new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x132823) };
const waterSky = { value: new THREE.Color(0x78928e) };
const sunColU = { value: new THREE.Color(0xffe6bc) };
const sunSpecU = { value: 1.0 };

const waterMat = new THREE.ShaderMaterial({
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
      vec2 p = vW.xz * 0.22; float t = uTime * 0.12;
      vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.42)).rg - 0.5);
      vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.72, -t * 1.0)).rg - 0.5);
      vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.044;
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
const makeWater = (w, d, x, y) => {
  const g = new THREE.PlaneGeometry(w, d, 1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, waterMat); m.position.copy(world(x, y, WATER)); scene.add(m); return m;
};
const waterMeshes = [
  makeWater(230.0, 19.0, 0, -33.0),   // South Marsh River
  makeWater(9.6, 40.0, 12.0, -5.0),   // East Water-Gate Harbor Canal
  makeWater(32.0, 31.0, -30.5, 3.0)   // West Ganlan Stilt-Village Marsh Lagoon
];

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
  for (const w of waterMeshes) w.visible = false;
  for (const s of smokeMeshes) s.visible = false;
  interactGroup.visible = false;
  if (phone) lifeGroup.visible = false;
  three.setRenderTarget(mirrorRT); three.clear(); three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT); three.toneMapping = prevTM;
  for (const w of waterMeshes) w.visible = true;
  for (const s of smokeMeshes) s.visible = true;
  interactGroup.visible = true;
  lifeGroup.visible = true;
}

const sun = new THREE.DirectionalLight(0xffe6bc, 3.25);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 210;
sun.shadow.camera.left = -64; sun.shadow.camera.right = 64;
sun.shadow.camera.top = 64; sun.shadow.camera.bottom = -64;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045;
sun.target.position.copy(world(0, 4, 0));
scene.add(sun); scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0xbed0cc, 0x4b402e, 0.44);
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
    sky: 'day', sun: [0.54, 0.60, 0.56], sunCol: 0xffe6bc, sunInt: 3.35,
    hemiSky: 0xbfd0cc, hemiGround: 0x524532, hemiInt: 0.44, envInt: 0.78, backInt: 0.88,
    fog: 0xbfd0c6, fogD: 0.0046, exp: 1.02, lamp: 0.28, glow: 1.15,
    deep: 0x132a24, wSky: 0x76928c, spec: 1.05, smokeAlpha: 0.24, smokeCol: 0xd8d2c6,
    rays: 0.0008, bloom: 0.08, grade: { con: 1.05, sat: 1.00, vig: 0.14 }
  },
  evening: {
    sky: 'evening', sun: [-0.66, 0.28, -0.58], sunCol: 0xffa452, sunInt: 2.55,
    hemiSky: 0x8e797e, hemiGround: 0x35281c, hemiInt: 0.28, envInt: 0.48, backInt: 0.52,
    fog: 0x5e4c46, fogD: 0.0068, exp: 1.02, lamp: 1.75, glow: 2.9,
    deep: 0x0c1715, wSky: 0x5c4a44, spec: 0.95, smokeAlpha: 0.28, smokeCol: 0xb69e8c,
    rays: 0.0032, bloom: 0.17, grade: { con: 1.07, sat: 1.03, vig: 0.20 }
  },
  night: {
    sky: 'evening', sun: [-0.36, 0.58, -0.66], sunCol: 0x8cb0e0, sunInt: 0.76,
    hemiSky: 0x283a54, hemiGround: 0x101318, hemiInt: 0.22, envInt: 0.19, backInt: 0.045,
    fog: 0x0d1620, fogD: 0.0112, exp: 0.98, lamp: 3.2, glow: 4.5,
    deep: 0x050c0f, wSky: 0x1a2c3b, spec: 0.62, smokeAlpha: 0.26, smokeCol: 0x766c66,
    rays: 0.0022, bloom: 0.25, grade: { con: 1.10, sat: 0.94, vig: 0.28 }
  }
};

const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));

const gtaoPass = new GTAOPass(scene, camera, 4, 4);
gtaoPass.updateGtaoMaterial({ radius: 0.42, distanceExponent: 1.5, thickness: 0.72, scale: 1.0, samples: 10 });
gtaoPass.blendIntensity = 0.72;
gtaoPass.enabled = !phone;
const baseOverrideHide = gtaoPass._overrideVisibility.bind(gtaoPass);
gtaoPass._overrideVisibility = () => {
  baseOverrideHide();
  scene.traverse(o => {
    if (o.isMesh && o.visible && (waterMeshes.includes(o) || o.material?.transparent || o.material?.alphaTest > 0)) {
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
  uniforms: { tDiffuse: { value: null }, uCon: { value: 1.05 }, uSat: { value: 1.0 }, uVig: { value: 0.14 } },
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
  sun.position.copy(world(0, 4, 0)).addScaledVector(sunDir.value, 95);
  sun.color.setHex(m.sunCol); sun.intensity = m.sunInt;
  hemi.color.setHex(m.hemiSky); hemi.groundColor.setHex(m.hemiGround); hemi.intensity = m.hemiInt;
  three.toneMappingExposure = m.exp;
  waterDeep.value.setHex(m.deep); waterSky.value.setHex(m.wSky);
  sunColU.value.setHex(m.sunCol); sunSpecU.value = m.spec;
  M.ember.emissiveIntensity = m.glow * 1.15;
  M.flame.emissiveIntensity = m.glow * 1.35;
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

// Interactive doors, discovery chests & living Wu-Yue people + wetland wildlife!
initInteract(plan);
initLife(plan, phone);

// 3 pooled dynamic indoor hearth/lamp PointLights (zero shader light explosion, warm indoor glow!)
const indoorLamps = Array.from({ length: 3 }, () => {
  const pl = new THREE.PointLight(0xff9438, 0, 11.5, 2);
  pl.userData = { base: 0, phase: Math.random() * 6.28 };
  scene.add(pl);
  return pl;
});

export function updateInteriorLights(x, y, z) {
  const ranked = ROOMS
    .map(r => ({ r, d: Math.hypot(x - r.lamp[0], y - r.lamp[1], (z - r.lamp[2]) * 0.7) }))
    .filter(e => e.d < 18)
    .sort((a, b) => a.d - b.d);
  for (let i = 0; i < indoorLamps.length; i++) {
    const pl = indoorLamps[i], hit = ranked[i];
    if (hit) {
      const [lx, ly, lz, col, pow] = hit.r.lamp;
      pl.position.copy(world(lx, ly, lz + 0.45));
      pl.color.setHex(col);
      pl.userData.base = pow * 0.72;
    } else {
      pl.userData.base = 0;
    }
  }
}

export function step(dt) {
  time.value += dt;
  const baseMul = activeMood.lamp;
  const inMul = Math.max(0.45, Math.min(1.6, baseMul * 0.92));
  for (const l of lamps) {
    const f = 1.0 + Math.sin(time.value * 5.2 + l.userData.phase) * l.userData.flicker
      + Math.sin(time.value * 11.7 + l.userData.phase * 1.7) * l.userData.flicker * 0.4;
    l.intensity = l.userData.base * baseMul * f;
  }
  for (const pl of indoorLamps) {
    const f = 1.0 + Math.sin(time.value * 6.1 + pl.userData.phase) * 0.16;
    pl.intensity = pl.userData.base * inMul * f;
  }
  for (const g of boatGroups) {
    const b = g.userData, t = time.value * 0.92 + b.phase;
    g.position.z = WATER + 0.08 + Math.sin(t) * 0.045;
    g.rotation.x = Math.sin(t * 0.8 + 1.0) * 0.022;
    g.rotation.y = Math.cos(t * 0.6) * 0.015;
  }
  stepInteract(dt);
  stepLife(time.value);
}

export function draw() {
  three.info.reset();
  reflect();
  composer.render();
}
export function ready() { return Promise.all(waiting); }
export const work = () => ({ calls: three.info.render.calls, tris: three.info.render.triangles });
