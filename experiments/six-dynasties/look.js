// Lighting, Pass 1+ procedural Six Dynasties materials, mineral-pigment canvas art,
// planar river & villa-pond reflections, animated plank barges, incense smoke, GTAO halo fix,
// and Day / Evening / Night moods for Six Dynasties River Town (六朝古城 · ~450 CE).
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
import { WATER, VILLA_WATER, ancientBarge } from './six-kit.js';
import { LAMPS, BOATS, SMOKES } from './landmarks.js';
import { rich, phone, bounced, gain, light, bake, Air } from './rich.js';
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
const sunDir = { value: new THREE.Vector3(0.55, 0.65, 0.52).normalize() };

// ---- 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 137;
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

// ---- Procedural Alpha-Cutout Foliage Textures (Cypress, Bamboo, Willow Leaf Fronds)
function makeCypressTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d');
  g.clearRect(0, 0, N, N);
  let s = 42; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  const branch = (x0, y0, len, ang, w, depth) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    g.strokeStyle = depth > 1 ? '#3b4a26' : '#2d3c1e';
    g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    const steps = depth === 0 ? 12 : 7;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t;
      for (const side of [-1, 1]) {
        const a = ang + side * (0.48 + rnd() * 0.25);
        if (depth > 0 && i > 1) branch(px, py, len * (0.58 - t * 0.26), a, w * 0.65, depth - 1);
        else {
          const nl = 15 + rnd() * 14;
          const r = 46 + Math.floor(rnd() * 34), gr = 74 + Math.floor(rnd() * 42), bl = 34 + Math.floor(rnd() * 20);
          g.strokeStyle = `rgb(${r},${gr},${bl})`;
          g.lineWidth = 4.2;
          g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * nl, py + Math.sin(a) * nl); g.stroke();
        }
      }
    }
  };
  branch(N / 2, N - 24, N * 0.82, -Math.PI / 2, 7.5, 2);
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

function makeBambooTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d');
  g.clearRect(0, 0, N, N);
  let s = 91; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  g.strokeStyle = '#3d5827'; g.lineWidth = 4; g.beginPath(); g.moveTo(N / 2, N - 16); g.lineTo(N / 2, 85); g.stroke();
  for (let i = 0; i < 24; i++) {
    const ty = 70 + rnd() * (N - 150), side = i % 2 ? 1 : -1;
    const x0 = N / 2 + side * (4 + rnd() * 24), a = -Math.PI / 2 + side * (0.45 + rnd() * 0.85);
    const L = 92 + rnd() * 78, W = 13 + rnd() * 8;
    g.save(); g.translate(x0, ty); g.rotate(a);
    const gr = g.createLinearGradient(0, 0, L, 0);
    gr.addColorStop(0, '#365624'); gr.addColorStop(0.55, '#527834'); gr.addColorStop(1, '#6f9446');
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(L * 0.35, -W, L, 0);
    g.quadraticCurveTo(L * 0.35, W, 0, 0);
    g.fill(); g.restore();
  }
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

function makeWillowTex() {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d');
  g.clearRect(0, 0, N, N);
  let s = 173; const rnd = () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  for (let strand = 0; strand < 11; strand++) {
    const sx = 46 + strand * 42 + (rnd() - 0.5) * 18;
    const sy = 16 + rnd() * 48;
    const len = 340 + rnd() * 120;
    g.strokeStyle = '#576833'; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + (rnd() - 0.5) * 32, sy + len * 0.5, sx + (rnd() - 0.5) * 26, sy + len); g.stroke();
    for (let k = 0; k < 22; k++) {
      const f = k / 22, px = sx + Math.sin(f * 3.1 + strand) * 12, py = sy + f * len;
      const side = k % 2 ? 1 : -1;
      g.save(); g.translate(px, py); g.rotate(Math.PI * 0.5 + side * (0.45 + rnd() * 0.45));
      const r = 64 + Math.floor(rnd() * 34), gr = 94 + Math.floor(rnd() * 44), bl = 40 + Math.floor(rnd() * 20);
      g.fillStyle = `rgb(${r},${gr},${bl})`;
      g.beginPath(); g.ellipse(16, 0, 18, 4.6, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
  }
  dilateAlphaRGB(g, N, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

// ---- Procedural Six Dynasties Signage Plaques (flipY = false matches quad() top-to-bottom UVs!)
function makePlaque(title, { bg = '#1b1410', border = '#c89b44', fg = '#e8c770', sub = '' } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 512, 200);
  // Subtle wood grain streaks
  g.fillStyle = 'rgba(255,230,180,0.035)';
  for (let y = 0; y < 200; y += 6) g.fillRect(0, y, 512, 2);
  // Archaic Six Dynasties cloud-scroll border
  g.strokeStyle = border; g.lineWidth = 7; g.strokeRect(12, 12, 488, 176);
  g.lineWidth = 2.5; g.strokeRect(23, 23, 466, 154);
  // Corner fret accents
  for (const [cx, cy] of [[24, 24], [488, 24], [24, 176], [488, 176]]) {
    g.fillStyle = border; g.fillRect(cx - 8, cy - 8, 16, 16);
  }
  g.fillStyle = fg;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const sz = title.length >= 4 ? 76 : title.length === 3 ? 90 : 106;
  g.font = `700 ${sz}px "Songti SC","Noto Serif CJK SC","STSong",Georgia,serif`;
  g.fillText(title, 256, sub ? 90 : 104);
  if (sub) {
    g.font = '500 22px "Songti SC",Georgia,serif';
    g.fillStyle = 'rgba(232,199,112,0.75)';
    g.fillText(sub, 256, 152);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.44, metalness: 0.18 }));
}

// ---- Six Dynasties Carved Stone Stele Tablet Texture (龟趺碑文)
function makeSteleMat() {
  const c = document.createElement('canvas'); c.width = 384; c.height = 768;
  const g = c.getContext('2d');
  g.fillStyle = '#9e998d'; g.fillRect(0, 0, 384, 768);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = i % 2 ? 'rgba(60,55,48,0.08)' : 'rgba(220,214,200,0.08)';
    g.fillRect((i * 73) % 384, (i * 197) % 768, 12, 5);
  }
  g.strokeStyle = '#5e5a50'; g.lineWidth = 6; g.strokeRect(18, 18, 348, 732);
  g.lineWidth = 2; g.strokeRect(30, 30, 324, 708);
  g.fillStyle = '#3f3c35';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 42px "Songti SC","STSong",serif';
  g.fillText('景明古寺碑', 192, 82);
  const cols = [
    '南朝四百八十寺烟雨楼台',
    '建康水驿双阙临江夯土成',
    '木塔三层人字承梁风铎鸣',
    '青龙白虎乌头启闭里坊宁',
    '竹林曲水羽觞流咏清风生',
    '元嘉岁次立石以纪江南邑'
  ];
  g.font = '600 24px "Songti SC","STSong",serif';
  cols.forEach((col, ci) => {
    const x = 318 - ci * 50;
    for (let j = 0; j < col.length; j++) {
      g.fillText(col[j], x, 155 + j * 44);
    }
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.88 }));
}

// ---- Six Dynasties Mineral-Pigment Silk Temple Banner (南朝长幡)
function makeBannerMat() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 768;
  const g = c.getContext('2d');
  // Warm ochre-gold silk ground with deep cinnabar & lapis mineral borders
  const gr = g.createLinearGradient(0, 0, 0, 768);
  gr.addColorStop(0, '#c69240'); gr.addColorStop(0.5, '#b67d34'); gr.addColorStop(1, '#8c5a24');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 768);
  g.fillStyle = '#8b2d22'; g.fillRect(0, 0, 26, 768); g.fillRect(230, 0, 26, 768);
  g.fillStyle = '#2d445c'; g.fillRect(26, 0, 12, 768); g.fillRect(218, 0, 12, 768);
  // Three sacred Six Dynasties lotus medallions down the banner
  for (const cy of [155, 384, 610]) {
    g.save(); g.translate(128, cy);
    g.fillStyle = '#8b2d22'; g.beginPath(); g.arc(0, 0, 62, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ebd08a'; g.lineWidth = 4; g.stroke();
    for (let p = 0; p < 8; p++) {
      g.save(); g.rotate((p * Math.PI) / 4);
      g.fillStyle = p % 2 ? '#e6c57a' : '#4a7066';
      g.beginPath(); g.ellipse(0, -34, 14, 24, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    g.fillStyle = '#e8cc7c'; g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.78, side: THREE.DoubleSide }), { wind: 0.048 });
}

// ---- 4-Panel Gu Kaizhi / Six Dynasties Mineral-Pigment Landscape Folding Screen (竹林清叙屏风)
function makeVillaScreenMat() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d');
  // Aged warm silk scroll ground
  const bg = g.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#c8b48c'); bg.addColorStop(0.65, '#baa47b'); bg.addColorStop(1, '#9e8962');
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
  // Distant misty azure-malachite Jiangnan mountain peaks (青绿山水)
  const drawRange = (pts, fill, stroke) => {
    g.fillStyle = fill; g.beginPath(); g.moveTo(0, 512);
    for (const [x, y] of pts) g.lineTo(x, y);
    g.lineTo(1024, 512); g.closePath(); g.fill();
    g.strokeStyle = stroke; g.lineWidth = 3; g.stroke();
  };
  drawRange([[0, 290], [160, 150], [320, 240], [500, 118], [690, 225], [860, 145], [1024, 250]], 'rgba(62,102,94,0.52)', 'rgba(42,68,64,0.65)');
  drawRange([[0, 355], [220, 245], [410, 325], [610, 215], [810, 310], [1024, 260]], 'rgba(72,112,78,0.68)', 'rgba(38,58,42,0.75)');
  // Winding pale river ribbon across lower third
  g.fillStyle = 'rgba(210,204,178,0.55)';
  g.beginPath(); g.moveTo(0, 390); g.bezierCurveTo(280, 330, 620, 440, 1024, 370);
  g.lineTo(1024, 445); g.bezierCurveTo(620, 495, 280, 405, 0, 455); g.closePath(); g.fill();
  // Slender ink-and-jade bamboo stalks across the four panels
  g.strokeStyle = '#2d4728'; g.lineWidth = 5;
  for (const bx of [82, 118, 286, 745, 782, 932]) {
    g.beginPath(); g.moveTo(bx, 500); g.quadraticCurveTo(bx + 18, 260, bx - 10, 42); g.stroke();
    for (let k = 0; k < 6; k++) {
      const ly = 90 + k * 56;
      g.fillStyle = '#33522b';
      g.beginPath(); g.ellipse(bx + (k % 2 ? 22 : -22), ly, 24, 6, k % 2 ? -0.4 : 0.4, 0, Math.PI * 2); g.fill();
    }
  }
  // Seated Seven-Sages scholar silhouettes in flowing pale & cinnabar robes by the stream
  for (const [sx, sy, col] of [[395, 388, '#8a392b'], [520, 376, '#39526a'], [635, 392, '#d4c39a']]) {
    g.fillStyle = col;
    g.beginPath(); g.moveTo(sx - 28, sy + 28); g.quadraticCurveTo(sx, sy - 38, sx + 28, sy + 28); g.closePath(); g.fill();
    g.fillStyle = '#2b241d'; g.beginPath(); g.arc(sx, sy - 24, 11, 0, Math.PI * 2); g.fill();
  }
  // Archaic seal-script title & cinnabar collector seal in upper corner
  g.fillStyle = '#342920'; g.font = '700 32px "Songti SC",serif';
  g.fillText('竹林清叙', 860, 74);
  g.fillStyle = '#9c2c22'; g.fillRect(894, 90, 26, 26);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return part(new THREE.MeshStandardMaterial({ map: t, roughness: 0.72 }));
}

const cypressTex = makeCypressTex();
const bambooTex = makeBambooTex();
const willowTex = makeWillowTex();

const foliageMat = (tex, { sss = [0.22, 0.34, 0.10], wind = 0.022 } = {}) => withSpots(
  part(new THREE.MeshStandardMaterial({
    map: tex, alphaTest: 0.36, roughness: 0.78, side: THREE.DoubleSide
  }), {
    wind,
    head: `${NOISE} uniform vec3 uSunDir, uSSS;`,
    colour: `{
      vec3 Wp = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec4 spf = sp(Wp.xz * 0.25 + Wp.xy * 0.22);
      diffuseColor.rgb *= (0.88 + 0.20 * spf.r);
      vec3 Vd = normalize(cameraPosition - Wp);
      float backlit = pow(clamp(dot(-uSunDir, Vd), 0.0, 1.0), 3.0);
      diffuseColor.rgb += uSSS * backlit * 0.65;
    }`
  }),
  { uSunDir: sunDir.value, uSSS: new THREE.Vector3(...sss) }
);

// ---- Full Material Library (every single key emitted by six-kit, landmarks & temple-kit!)
export const M = {
  rammed: withSpots(scan('plaster', {
    bump: 1.45, rough: 0.94, skin: 'rammed',
    head: NOISE,
    colour: `{ vec4 a = sp(vAt * 0.22); diffuseColor.rgb *= 0.92 + 0.16 * a.r; }`
  })),
  earthRoad: withSpots(scan('stone', {
    bump: 0.95, rough: 0.92, skin: 'earthRoad', extra: { map: get('mud_col', true) },
    head: NOISE,
    colour: `{ vec4 a = sp(vAt * 0.18); diffuseColor.rgb *= 0.96 + 0.14 * a.g; }`
  })),
  stone: scan('stone', { bump: 1.25, rough: 0.88, skin: 'stone' }),
  cinnabar: scan('timber', { bump: 0.92, rough: 0.66, skin: 'cinnabar' }),
  timber: scan('timber', { bump: 1.15, rough: 0.84, skin: 'timber' }),
  board: scan('board', { bump: 1.05, rough: 0.82, skin: 'board' }),
  lacquer: scan('timber', { bump: 0.35, rough: 0.36 }),
  thatch: scan('timber', { bump: 1.65, rough: 0.96, skin: 'thatch', extra: both }),
  tile: scan('tile', { bump: 1.25, rough: 0.84, skin: 'tile' }),
  lane: scan('tile', { bump: 1.25, rough: 0.84, skin: 'tile' }),
  mud: scan('mud', { bump: 1.1, rough: 0.95, skin: 'mud' }),
  bark: scan('timber', { bump: 1.45, rough: 0.96, skin: 'bark' }),
  iron: plain({ color: 0x383c40, roughness: 0.56, metalness: 0.72 }),
  bronze: scan('stone', { bump: 0.45, rough: 0.44, metal: 0.74, skin: 'bronze' }),
  celadon: plain({ color: 0x9ab8a4, roughness: 0.24, metalness: 0.06 }),
  cloth: plain({ roughness: 0.92, ...both }, { wind: 0.028 }),
  dark: plain({ color: 0x16120f, roughness: 0.98 }),
  ember: plain({ color: 0xff7020, emissive: 0xff5a18, emissiveIntensity: 3.4, roughness: 0.9 }, { glow: true }),
  flame: plain({ color: 0xffc664, emissive: 0xff922a, emissiveIntensity: 4.2, roughness: 0.3 }, { glow: true, wind: 0.032 }),
  paperLit: plain({ color: 0xf4dfb4, emissive: 0xffad4c, emissiveIntensity: 1.4, roughness: 0.85, ...both }, { glow: true }),
  grass: plain({ color: 0x5c7238, roughness: 0.88, ...both }, { wind: 0.026 }),
  leaf: foliageMat(willowTex, { sss: [0.24, 0.36, 0.10], wind: 0.026 }),
  cypress: foliageMat(cypressTex, { sss: [0.16, 0.28, 0.09], wind: 0.015 }),
  bamboo: foliageMat(bambooTex, { sss: [0.22, 0.38, 0.11], wind: 0.030 }),
  bambooCulm: scan('timber', { bump: 0.45, rough: 0.58 }),
  lotus: plain({ color: 0x436937, roughness: 0.72, ...both }),
  lotusFlower: plain({ color: 0xf2c8ce, roughness: 0.62, ...both }),
  ao: part(new THREE.MeshBasicMaterial({ color: 0x090806, transparent: true, opacity: 0.42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })),
  banner: makeBannerMat(),
  stele: makeSteleMat(),
  screen: makeVillaScreenMat(),
  plaqueGate: makePlaque('朱雀门', { sub: '建康水驿' }),
  plaqueEast: makePlaque('青龙坊'),
  plaqueWest: makePlaque('白虎坊'),
  plaquePagoda: makePlaque('景明塔'),
  plaqueMarket: makePlaque('建康古市'),
  plaqueTower: makePlaque('市楼')
};

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// ---- Animated Six Dynasties Flat-Bottomed Plank River Barges (BOATS)
const boatGroups = BOATS.map((b, idx) => {
  const made = collect(true, 900 + idx * 17, () => {
    ancientBarge(b.length, b.width, { covered: b.covered, cargo: true });
  });
  const g = new THREE.Group();
  for (const [k, m] of Object.entries(made.shapes)) {
    if (!m.f.length || !M[k]) continue;
    const o = new THREE.Mesh(shape(m), M[k]);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
  }
  g.position.set(b.x, b.y, WATER + 0.06);
  g.rotation.z = b.yaw;
  g.userData = b;
  plan.add(g);
  return g;
});

// ---- Curling Incense & Gate Brazier Smoke Plumes (strict zero-border + grazing fade!)
const smokeMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { spots: { value: spots }, uTime: time, uColor: { value: new THREE.Color(0xd8d2c6) }, uAlpha: { value: 0.40 } },
  vertexShader: `
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    uniform float uTime;
    void main() {
      vUv = uv;
      vec3 p = position;
      float h = uv.y;
      p.x += sin(uTime * 1.1 + h * 5.2) * 0.24 * h;
      p.z += cos(uTime * 0.9 + h * 4.4) * 0.18 * h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uColor;
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    void main() {
      float edgeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float edgeY = smoothstep(0.0, 0.20, vUv.y) * smoothstep(1.0, 0.38, vUv.y);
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
    const g = new THREE.PlaneGeometry(0.82 * sc, 3.8 * sc, 4, 14);
    g.translate(0, 1.9 * sc, 0);
    g.rotateY(k * Math.PI * 0.5 + 0.4);
    const m = new THREE.Mesh(g, smokeMat);
    m.position.copy(world(sx, sy, sz));
    scene.add(m);
    smokeMeshes.push(m);
  }
}

// ---- Real-Time Planar Reflections for Main South River & Villa Winding Lotus Pond
const makeMirrorRT = () => new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const riverRT = makeMirrorRT();
const villaRT = makeMirrorRT();
const mirrorCam = new THREE.PerspectiveCamera();
const riverMirrorMat = new THREE.Matrix4();
const villaMirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x16241f) };
const waterSky = { value: new THREE.Color(0x7c8d94) };
const sunColU = { value: new THREE.Color(0xffe7c2) };
const sunSpecU = { value: 1.0 };

function makeWaterMesh(w, d, pos, rt, mat4, isPond = false) {
  const geom = new THREE.PlaneGeometry(w, d, 1, 1);
  geom.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      tMirror: { value: rt.texture }, uMirrorMat: { value: mat4 },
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
        vec2 p = vW.xz * ${isPond ? '0.32' : '0.20'};
        float t = uTime * ${isPond ? '0.07' : '0.14'};
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.42)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.72, -t * 1.0)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * ${isPond ? '0.026' : '0.052'};
        vec3 N = normalize(vec3(rip.x * 2.0, 1.0, rip.y * 2.0));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.08 + 0.86 * pow(1.0 - ndv, 3.3);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.36;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        vec3 body = uDeep * ${isPond ? 'vec3(0.88, 1.12, 0.90)' : 'vec3(1.04, 1.02, 0.92)'};
        vec3 col = mix(body, refl * 0.92 + uSky * 0.07, fresnel);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 160.0) * 1.20 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const m = new THREE.Mesh(geom, mat);
  m.position.copy(pos);
  scene.add(m);
  return m;
}

const riverWater = makeWaterMesh(230.0, 15.6, world(0, -34.0, WATER), riverRT, riverMirrorMat, false);
const villaWater = makeWaterMesh(19.5, 22.5, world(-36.0, 4.8, VILLA_WATER), villaRT, villaMirrorMat, true);

function reflectPlane(waterY, rt, mat4) {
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
  mat4.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
    .multiply(mirrorCam.projectionMatrix)
    .multiply(mirrorCam.matrixWorldInverse);

  const prevRT = three.getRenderTarget();
  const prevTM = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  riverWater.visible = false;
  villaWater.visible = false;
  for (const s of smokeMeshes) s.visible = false;
  three.setRenderTarget(rt);
  three.clear();
  three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT);
  three.toneMapping = prevTM;
  riverWater.visible = true;
  villaWater.visible = true;
  for (const s of smokeMeshes) s.visible = true;
}

// ---- Lighting, HDRI Skies & Six Dynasties Moods (Day / Evening / Night)
const sun = new THREE.DirectionalLight(0xffe8c2, 3.2);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 210;
sun.shadow.camera.left = -64; sun.shadow.camera.right = 64;
sun.shadow.camera.top = 64; sun.shadow.camera.bottom = -64;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045;
sun.target.position.copy(world(0, 4, 0));
scene.add(sun);
scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0xbcc9d2, 0x4b4032, 0.42);
scene.add(hemi);

const lamps = [];
for (const l of LAMPS) {
  const pl = new THREE.PointLight(l.color, 0, l.dist, 2);
  pl.position.copy(world(...l.at));
  pl.userData = { base: l.power, flicker: l.flicker, phase: (l.at[0] * 1.7 + l.at[1] * 2.1) % 6.28 };
  scene.add(pl);
  lamps.push(pl);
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
    sky: 'day', sun: [0.56, 0.62, 0.54], sunCol: 0xffe8c2, sunInt: 3.35,
    hemiSky: 0xc2d0d4, hemiGround: 0x524534, hemiInt: 0.42, envInt: 0.78, backInt: 0.88,
    fog: 0xc3cec8, fogD: 0.0044, exp: 1.02, lamp: 0.24, glow: 0.95, paperGlow: 0.72,
    deep: 0x162822, wSky: 0x7a9292, spec: 1.05, smokeAlpha: 0.22, smokeCol: 0xdcd6ca,
    rays: 0.0008, bloom: 0.07, grade: { con: 1.05, sat: 0.98, vig: 0.14 }
  },
  evening: {
    sky: 'evening', sun: [-0.66, 0.28, -0.58], sunCol: 0xffa658, sunInt: 2.55,
    hemiSky: 0x907b82, hemiGround: 0x35281c, hemiInt: 0.28, envInt: 0.48, backInt: 0.52,
    fog: 0x62504c, fogD: 0.0068, exp: 1.02, lamp: 1.65, glow: 2.8, paperGlow: 1.45,
    deep: 0x0e1716, wSky: 0x5c4a46, spec: 0.95, smokeAlpha: 0.26, smokeCol: 0xb8a290,
    rays: 0.0032, bloom: 0.16, grade: { con: 1.07, sat: 1.02, vig: 0.20 }
  },
  night: {
    sky: 'evening', sun: [-0.36, 0.58, -0.66], sunCol: 0x8eb0e0, sunInt: 0.76,
    hemiSky: 0x2a3b56, hemiGround: 0x101318, hemiInt: 0.22, envInt: 0.19, backInt: 0.045,
    fog: 0x0e1622, fogD: 0.0115, exp: 0.98, lamp: 3.1, glow: 4.4, paperGlow: 1.95,
    deep: 0x060c10, wSky: 0x1c2c3d, spec: 0.62, smokeAlpha: 0.24, smokeCol: 0x726c68,
    rays: 0.0022, bloom: 0.24, grade: { con: 1.10, sat: 0.92, vig: 0.28 }
  }
};

// ---- Post-Processing Composer (Render -> GTAO [alpha/water/smoke-hidden] -> Air -> Bloom -> Output -> Grade)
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
    if (o.isMesh && o.visible && (o === riverWater || o === villaWater || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false;
      gtaoPass._visibilityCache.push(o);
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
  uniforms: { tDiffuse: { value: null }, uCon: { value: 1.05 }, uSat: { value: 0.98 }, uVig: { value: 0.14 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = (c.rgb - 0.5) * uCon + 0.5;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      float d = distance(vUv, vec2(0.5));
      col *= 1.0 - smoothstep(0.38, 0.92, d) * uVig;
      gl_FragColor = vec4(max(col, 0.0), c.a);
    }`
});
composer.addPass(gradePass);

export let currentMood = 'day';
let activeMood = MOODS.day;

export async function mood(name) {
  const m = MOODS[name] || MOODS.day;
  currentMood = name;
  activeMood = m;
  const s = await sky(m.sky);
  scene.background = s.back;
  scene.environment = s.env;
  scene.environmentIntensity = m.envInt;
  scene.backgroundIntensity = m.backInt;
  scene.fog = new THREE.FogExp2(m.fog, m.fogD);
  sunDir.value.set(...m.sun).normalize();
  sun.position.copy(world(0, 4, 0)).addScaledVector(sunDir.value, 95);
  sun.color.setHex(m.sunCol);
  sun.intensity = m.sunInt;
  hemi.color.setHex(m.hemiSky);
  hemi.groundColor.setHex(m.hemiGround);
  hemi.intensity = m.hemiInt;
  three.toneMappingExposure = m.exp;
  waterDeep.value.setHex(m.deep);
  waterSky.value.setHex(m.wSky);
  sunColU.value.setHex(m.sunCol);
  sunSpecU.value = m.spec;
  M.ember.emissiveIntensity = m.glow * 1.1;
  M.flame.emissiveIntensity = m.glow * 1.35;
  M.paperLit.emissiveIntensity = m.paperGlow;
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

export function shade() {
  three.shadowMap.needsUpdate = true;
}

export function size(w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
  three.setPixelRatio(dpr);
  three.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  gtaoPass.setSize(Math.round(w * dpr), Math.round(h * dpr));
  bloomPass.setSize(Math.round(w * dpr), Math.round(h * dpr));
}

export function step(dt) {
  time.value += dt;
  // Flicker warm gate braziers, pagoda sanctum, and oil lamps
  const baseMul = activeMood.lamp;
  for (const l of lamps) {
    const f = 1.0 + Math.sin(time.value * 5.2 + l.userData.phase) * l.userData.flicker
      + Math.sin(time.value * 11.7 + l.userData.phase * 1.7) * l.userData.flicker * 0.4;
    l.intensity = l.userData.base * baseMul * f;
  }
  // Gently rock moored Six Dynasties river barges
  for (const g of boatGroups) {
    const b = g.userData;
    const t = time.value * 0.9 + b.phase;
    g.position.z = WATER + 0.06 + Math.sin(t) * 0.045;
    g.rotation.x = Math.sin(t * 0.8 + 1.0) * 0.022;
    g.rotation.y = Math.cos(t * 0.6) * 0.015;
  }
}

export function draw() {
  three.info.reset();
  if (!still || camera.position.z > -15) {
    reflectPlane(WATER, riverRT, riverMirrorMat);
  }
  // Only render secondary Villa Lotus Pond reflection when near or viewing West Ward / Aerial
  if (camera.position.x < -12 || camera.position.y > 16) {
    reflectPlane(VILLA_WATER, villaRT, villaMirrorMat);
  }
  composer.render();
}

export function ready() {
  return Promise.all(waiting);
}

export const work = () => ({
  calls: three.info.render.calls,
  tris: three.info.render.triangles
});
