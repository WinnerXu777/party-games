// Materials, bespoke Midnight Manor artworks (子夜深宅 gilded plaque, vertical couplets, open Guest Book 名册
// with the 6 guests + smudged unreadable 7th line, carved pine-and-cloud Spirit Screen 照壁), planar mirror
// dark moat & inner garden pond water, drifting low night mist, AgX + GTAO (alpha/water/mist-hidden) + Air,
// and Night / Evening / Day moods for Midnight Manor Exterior & Approach (子夜深宅 · 宅门外).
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
import { WATER } from './manor-kit.js';
import { MOAT_X } from './landmarks.js';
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
const sunDir = { value: new THREE.Vector3(-0.36, 0.56, -0.68).normalize() };

// ---- 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 97;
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

const plaster = ({ bare = 0.92, dirty = 0.62, under = [1.06, 1.00, 0.90], core = [0.60, 0.50, 0.38], soft = 0.18, skinName = 'lime' } = {}) => withSpots(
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

// ---- 1. Gilded Black-Lacquer Manor Gate Plaque (`子夜深宅`)
const manorPlaqueTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#141110'; ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = '#c59d45'; ctx.lineWidth = 10; ctx.strokeRect(12, 12, 488, 168);
  ctx.strokeStyle = '#7e5f24'; ctx.lineWidth = 3; ctx.strokeRect(24, 24, 464, 144);
  ctx.fillStyle = '#e0b858'; ctx.font = 'bold 88px "Town Kai","Songti SC", "Noto Serif CJK SC", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宅 深 夜 子', 256, 98);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- 2. Flanking Vertical Black-Lacquer & Antique-Gold Couplets
function makeCouplet(chars) {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 512;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#171211'; ctx.fillRect(0, 0, 128, 512);
  ctx.strokeStyle = '#b48c3a'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, 112, 496);
  ctx.fillStyle = '#d8b052'; ctx.font = 'bold 52px "Town Kai","Songti SC", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  chars.split('').forEach((ch, i) => ctx.fillText(ch, 64, 58 + i * 66));
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
}
const coupletLTex = makeCouplet('深院燈殘人未散');
const coupletRTex = makeCouplet('子夜門開客自來');

// ---- 3. Open Guest Book (名册): aged parchment with 6 guests' names + smudged unreadable 7th line!
const guestBookTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 360;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#9e8e72'; ctx.fillRect(0, 0, 512, 360);
  // Subtle aged paper vignette & center binding shadow
  const vg = ctx.createRadialGradient(256, 180, 60, 256, 180, 290);
  vg.addColorStop(0, 'rgba(255,244,220,0.16)'); vg.addColorStop(1, 'rgba(30,22,14,0.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, 512, 360);
  ctx.fillStyle = 'rgba(20,14,10,0.45)'; ctx.fillRect(248, 0, 16, 360);
  ctx.strokeStyle = '#6c2e24'; ctx.lineWidth = 2.5;
  ctx.strokeRect(18, 18, 222, 324); ctx.strokeRect(272, 18, 222, 324);
  for (let x = 58; x < 240; x += 38) { ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, 342); ctx.stroke(); }
  for (let x = 310; x < 490; x += 38) { ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, 342); ctx.stroke(); }
  // Right page: Title 子夜名册 + first 4 guests in crisp dark charcoal ink
  ctx.fillStyle = '#110d0a'; ctx.font = 'bold 30px "Town Kai","Songti SC", Georgia, serif'; ctx.textAlign = 'center';
  const drawVert = (str, cx, y0) => str.split('').forEach((c, i) => ctx.fillText(c, cx, y0 + i * 40));
  drawVert('子夜名冊', 466, 62);
  ctx.font = 'bold 25px "Town Kai","Songti SC", Georgia, serif';
  drawVert('紅袖夫人', 416, 66);
  drawVert('金掌櫃', 376, 66);
  drawVert('白師爺', 336, 66);
  drawVert('青竹郎中', 296, 66);
  // Left page: guests 5 & 6 + THE UNREADABLE SMUDGED 7TH LINE!
  drawVert('藍鏢頭', 216, 66);
  drawVert('紫衫書生', 176, 66);
  // Smudged dark unreadable seventh name with eerie ink bleed & crimson smudge!
  ctx.fillStyle = 'rgba(12, 8, 8, 0.92)';
  ctx.beginPath(); ctx.ellipse(134, 132, 15, 76, 0.05, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(85, 12, 10, 0.72)';
  ctx.beginPath(); ctx.ellipse(130, 206, 20, 24, -0.2, 0, Math.PI * 2); ctx.fill();
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- 4. Carved Granite Pine, Mountain & Cloud Spirit Screen Relief (照壁) with fretwork border
const spiritScreenTex = (() => {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#7c7b74'; ctx.fillRect(0, 0, 512, 256);
  // Fine carved stone grain stipple
  let q = 521; const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let i = 0; i < 1600; i++) {
    const v = 104 + Math.floor(r() * 34);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},0.32)`;
    ctx.fillRect(r() * 512, r() * 256, 3, 2);
  }
  // Carved double border + corner key-fret motifs (回纹)
  ctx.strokeStyle = '#484842'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, 492, 236);
  ctx.strokeStyle = '#99978e'; ctx.lineWidth = 3; ctx.strokeRect(22, 22, 468, 212);
  ctx.strokeStyle = '#53534c'; ctx.lineWidth = 4;
  for (const [cx, cy] of [[32, 32], [452, 32], [32, 196], [452, 196]]) {
    ctx.strokeRect(cx, cy, 28, 28); ctx.strokeRect(cx + 8, cy + 8, 12, 12);
  }
  // Layered distant Jiangnan peaks & rising mist bands
  ctx.fillStyle = '#66665f';
  ctx.beginPath(); ctx.moveTo(26, 230); ctx.lineTo(100, 165); ctx.lineTo(175, 192); ctx.lineTo(275, 142); ctx.lineTo(368, 178); ctx.lineTo(445, 148); ctx.lineTo(486, 172); ctx.lineTo(486, 230); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#54554f';
  ctx.beginPath(); ctx.moveTo(26, 230); ctx.lineTo(84, 190); ctx.lineTo(160, 210); ctx.lineTo(240, 178); ctx.lineTo(340, 206); ctx.lineTo(486, 188); ctx.lineTo(486, 230); ctx.closePath(); ctx.fill();
  // Carved crescent-halo full moon & calligraphic seal
  ctx.fillStyle = '#a4a196'; ctx.beginPath(); ctx.arc(388, 78, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7c7b74'; ctx.beginPath(); ctx.arc(388, 78, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9b988e'; ctx.beginPath(); ctx.arc(388, 78, 17, 0, Math.PI * 2); ctx.fill();
  // Gnarled welcoming pine trunk & branches
  ctx.strokeStyle = '#3a3a35'; ctx.lineCap = 'round';
  ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(96, 228); ctx.quadraticCurveTo(116, 164, 174, 134); ctx.quadraticCurveTo(234, 102, 304, 114); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(154, 146); ctx.quadraticCurveTo(192, 116, 246, 92); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(212, 118); ctx.quadraticCurveTo(256, 130, 318, 140); ctx.stroke();
  // Carved layered pine-needle fans (松针扇)
  const fans = [[164, 108, 36], [220, 86, 40], [272, 92, 34], [312, 112, 32], [330, 136, 28], [130, 130, 30]];
  for (const [fx, fy, fr] of fans) {
    ctx.strokeStyle = '#3d3e38'; ctx.lineWidth = 2.2;
    for (let a = -2.6; a <= -0.5; a += 0.22) {
      ctx.beginPath(); ctx.moveTo(fx, fy + 8); ctx.lineTo(fx + Math.cos(a) * fr, fy + 8 + Math.sin(a) * fr * 0.65); ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

// ---- 5. Foliage Textures (Cypress, Bamboo, Lotus Flower — all with RGB alpha dilation!)
const cypressTex = (() => {
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 307;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);

  // A spray of Chinese cypress (柏): thin twigs that fork again and again, set with small scales, with air between them
  const twig = (x, y, ang, len, depth, sun) => {
    const n = Math.max(5, Math.round(len / (depth ? 13 : 4.2)));
    let px = x, py = y, a = ang;
    for (let i = 1; i <= n; i++) {
      a += (r() - 0.5) * 0.11; const f = i / n, nx = px + Math.cos(a) * len / n, ny = py + Math.sin(a) * len / n;
      const k = (0.55 + 0.6 * sun + 0.35 * f) * (0.75 + r() * 0.45); ctx.lineCap = 'round';
      ctx.strokeStyle = depth > 1 ? '#3b2c1e' : `rgb(${Math.min(120, 34 * k + 20 * sun * f) | 0},${Math.min(140, 56 * k + 22 * sun * f) | 0},${Math.min(70, 30 * k) | 0})`; ctx.lineWidth = depth > 1 ? 3.2 * (1 - f * 0.6) : depth ? 3.4 - f : 4.0 - 1.9 * f;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke(); px = nx; py = ny;
      if (depth) { const side = i % 2 ? 1 : -1, env = depth > 1 ? Math.sin(Math.min(1, f * 0.86 + 0.16) * Math.PI) ** 0.6 : 1 - 0.65 * f; twig(px, py, a + side * (0.52 + r() * 0.34), len * (depth > 1 ? 0.40 : 0.34) * env * (0.45 + r() * 0.75), depth - 1, Math.min(1, sun * 0.6 + f * 0.5)); }
    }
  };
  twig(N * 0.5, N * 0.985, -Math.PI / 2, N * 0.93, 2, 0.35);
  twig(N * 0.5, N * 0.80, -Math.PI / 2 - 0.62, N * 0.42, 2, 0.3); twig(N * 0.5, N * 0.72, -Math.PI / 2 + 0.6, N * 0.40, 2, 0.3);
  dilateAlphaRGB(ctx, N, N, 5);

  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
})();

const bambooTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, N, N);
  for (const [x, y, ang, len] of [[128, 224, -0.55, 118], [128, 220, -0.22, 134], [128, 218, 0.16, 132], [128, 222, 0.52, 116], [98, 168, -0.78, 92], [156, 166, 0.74, 94]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const grd = ctx.createLinearGradient(0, 0, 0, -len);
    grd.addColorStop(0, '#2e4620'); grd.addColorStop(1, '#688c42');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-14, -len * 0.45, 0, -len); ctx.quadraticCurveTo(14, -len * 0.45, 0, 0); ctx.fill();
    ctx.restore();
  }
  dilateAlphaRGB(ctx, N, 10);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide;
  return t;
})();

const lotusFlowerTex = (() => {
  const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, N, 0, 0);
  g.addColorStop(0, '#f2e8dc'); g.addColorStop(0.65, '#f2cfd4'); g.addColorStop(1, '#d88ea0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;
  return t;
})();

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
    void main() { float a = texture2D(tAO, vUv).a * vStr; if (a < 0.005) discard; gl_FragColor = vec4(0.02, 0.02, 0.02, a); }`
});

// ---- Complete Material Dictionary
export const M = {
  stone: scan('stone', { skin: 'stone', bump: 1.05, arm: true }),
  brick: brick(),
  lime: plaster({ bare: 0.92, dirty: 0.60, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.78, dirty: 0.80, skinName: 'lime' }),
  clay: plaster({ bare: 0.72, dirty: 0.85, under: [0.84, 0.72, 0.54], core: [0.54, 0.42, 0.28], skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }),
  redwood: scan('timber', { skin: 'vermilion', bump: 0.95, rough: 0.46 }),
  lacquer: scan('timber', { skin: 'lacquer', bump: 0.45, rough: 0.34 }),
  vermilion: scan('timber', { skin: 'vermilion', bump: 0.68, rough: 0.44 }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.70 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.86 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  iron: plain({ color: 0x26282b, roughness: 0.50, metalness: 0.76 }),
  brass: plain({ color: 0xd0a64c, roughness: 0.32, metalness: 0.86 }),
  bronze: plain({ color: 0x5c5b48, roughness: 0.44, metalness: 0.74 }),
  dark: plain({ color: 0x050504, roughness: 1 }),
  glow: plain({ color: 0xffe4b2, emissive: 0xff9434, emissiveIntensity: 3.6, roughness: 0.70 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  lamp: plain({ color: 0xf2e4c8, emissive: 0xffab52, emissiveIntensity: 1.35, roughness: 0.84 }, { glow: true }),
  paper: plain({ color: 0xe6dac4, roughness: 0.90 }),
  ember: plain({ color: 0xff5a18, emissive: 0xff4208, emissiveIntensity: 2.2, roughness: 0.7 }),
  pot: plain({ color: 0xffffff, roughness: 0.40 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.95;' }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.024 }),
  straw: plain({ color: 0xd0be8c, roughness: 0.95 }),
  mat: plain({ color: 0x5c4f3b, roughness: 0.94, ...both }),
  leaf: plain({ color: 0x98ac7e, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.040 }),
  grass: plain({ color: 0x5e6d42, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.050 }),
  cypress: plain({ map: cypressTex, alphaTest: 0.28, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.020 }),
  bambooCulm: plain({ color: 0x6c863e, roughness: 0.55 }),
  bamboo: plain({ map: bambooTex, alphaTest: 0.26, roughness: 0.84, envMapIntensity: 0.22, ...both }, { wind: 0.036 }),
  lotusLeaf: plain({ color: 0x3b5834, roughness: 0.68, ...both }),
  lotus: plain({ color: 0x3b5834, roughness: 0.68, ...both }),
  lotusFlower: plain({ map: lotusFlowerTex, roughness: 0.66, ...both }),
  manorPlaque: plain({ map: manorPlaqueTex, roughness: 0.34, metalness: 0.25 }),
  coupletL: plain({ map: coupletLTex, roughness: 0.38, metalness: 0.22 }),
  coupletR: plain({ map: coupletRTex, roughness: 0.38, metalness: 0.22 }),
  guestBook: plain({ map: guestBookTex, roughness: 0.88 }),
  spiritScreen: plain({ map: spiritScreenTex, roughness: 0.86 }),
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

// ---- Planar Mirror Reflection Dark Water covering BOTH Outer Manor Moat (x=13.6) & Inner Garden Pond (-23, 19.5)!
const mirrorRT = new THREE.WebGLRenderTarget(phone ? 256 : 512, phone ? 256 : 512, {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const waterDeep = { value: new THREE.Color(0x04070a) };
const waterSky = { value: new THREE.Color(0x162230) };
const sunColU = { value: new THREE.Color(0x7ea0d4) };
const sunSpecU = { value: 0.60 };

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
      vec2 p = vW.xz * 0.25;
      float t = uTime * 0.10;
      vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.45)).rg - 0.5);
      vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.7, -t * 1.0)).rg - 0.5);
      vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.036;
      vec3 N = normalize(vec3(rip.x * 2.0, 1.0, rip.y * 2.0));
      vec3 V = normalize(cameraPosition - vW);
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fresnel = 0.08 + 0.88 * pow(1.0 - ndv, 3.2);
      vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.34;
      vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
      vec3 col = mix(uDeep, refl * 0.94 + uSky * 0.05, fresnel);
      vec3 H = normalize(uSunDir + V);
      float spec = pow(clamp(dot(N, H), 0.0, 1.0), 170.0) * 1.25 * uSunSpec;
      col += uSunCol * spec;
      gl_FragColor = vec4(col, 1.0);
    }`
});

export const manorWater = (() => {
  const g = new THREE.Group();
  const gMoat = new THREE.PlaneGeometry(6.6, 82.0, 1, 1); gMoat.rotateX(-Math.PI / 2);
  const mMoat = new THREE.Mesh(gMoat, waterMat); mMoat.position.copy(world(MOAT_X, 0, WATER));
  const gPond = new THREE.PlaneGeometry(18.0, 13.5, 1, 1); gPond.rotateX(-Math.PI / 2);
  const mPond = new THREE.Mesh(gPond, waterMat); mPond.position.copy(world(-23.0, 19.5, WATER));
  g.add(mMoat, mPond);
  scene.add(g);
  return g;
})();

// ---- Drifting Low Midnight Pond & Moat Mist
const mistCol = { value: new THREE.Color(0x586e86) };
const mistAlpha = { value: 0.28 };
export const manorMist = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: mistCol, uAlpha: mistAlpha },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol; varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, 0.26, vUv.x) * smoothstep(1.0, 0.74, vUv.x)
                   * smoothstep(0.0, 0.26, vUv.y) * smoothstep(1.0, 0.74, vUv.y);
        vec2 t = vec2(uTime * 0.015, -uTime * 0.010);
        float n = texture2D(spots, vUv * 2.5 + t).r * 0.62 + texture2D(spots, vUv * 5.0 - t * 1.3).g * 0.38;
        float a = edge * smoothstep(0.32, 0.86, n) * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  for (const h of [0.24, 0.62]) {
    const gm = new THREE.PlaneGeometry(10.0, 44.0, 1, 1); gm.rotateX(-Math.PI / 2);
    const mm = new THREE.Mesh(gm, mat); mm.position.copy(world(MOAT_X, 0, WATER + h));
    const gp = new THREE.PlaneGeometry(18.0, 14.0, 1, 1); gp.rotateX(-Math.PI / 2);
    const mp = new THREE.Mesh(gp, mat); mp.position.copy(world(-23.0, 19.5, WATER + h));
    g.add(mm, mp);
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
  manorWater.visible = false; manorMist.visible = false;
  three.setRenderTarget(mirrorRT);
  three.clear();
  three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT);
  three.toneMapping = prevTM;
  manorWater.visible = true; manorMist.visible = true;
}

// ---- Lighting, HDRI skies & moods (Night hero mood + Evening + Day)
const sun = new THREE.DirectionalLight(0x7ea0d4, 0.85);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1024 : 4096);
sun.shadow.camera.near = 2; sun.shadow.camera.far = 165;
sun.shadow.camera.left = -48; sun.shadow.camera.right = 48;
sun.shadow.camera.top = 48; sun.shadow.camera.bottom = -48;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
sun.target.position.copy(world(-6, 0, 0));
scene.add(sun);
scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0x283a54, 0x0e1014, 0.22);
scene.add(hemi);

const lamps = [];
export function lampAt(x, y, z, far = 14, strength = 1, { color = 0xff9234, shadow = false, always = false } = {}) {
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
  night: {
    sky: 'evening', sun: [0.42, 0.56, 0.62], sunCol: 0x7ea4dc, sunInt: 0.92,
    hemiSky: 0x263852, hemiGround: 0x0d1015, hemiInt: 0.24, envInt: 0.22, backInt: 0.045,
    fog: 0x0b121c, fogD: 0.0130, exp: 1.02, lamp: 3.8, glow: 4.8, paperGlow: 1.65,
    deep: 0x04070a, wSky: 0x162230, spec: 0.65, mistC: 0x566c84, mistA: 0.28,
    rays: 0.0022, bloom: 0.26, grade: { con: 1.12, sat: 0.92, vig: 0.28 }
  },
  evening: {
    sky: 'evening', sun: [0.62, 0.28, 0.55], sunCol: 0xffa65a, sunInt: 2.35,
    hemiSky: 0x867486, hemiGround: 0x2c221a, hemiInt: 0.25, envInt: 0.48, backInt: 0.48,
    fog: 0x483b42, fogD: 0.0080, exp: 1.00, lamp: 2.1, glow: 3.2, paperGlow: 1.15,
    deep: 0x080f12, wSky: 0x4a3d42, spec: 0.95, mistC: 0x7e6d6c, mistA: 0.14,
    rays: 0.0030, bloom: 0.18, grade: { con: 1.08, sat: 0.98, vig: 0.22 }
  },
  day: {
    sky: 'day', sun: [0.58, 0.68, 0.44], sunCol: 0xfff1dc, sunInt: 3.4,
    hemiSky: 0xb6c6d8, hemiGround: 0x443d32, hemiInt: 0.36, envInt: 0.78, backInt: 0.86,
    fog: 0xb4c0cb, fogD: 0.0040, exp: 1.02, lamp: 0.15, glow: 0.55, paperGlow: 0.06,
    deep: 0x0c1715, wSky: 0x627a8a, spec: 1.05, mistC: 0xb6c4ce, mistA: 0.03,
    rays: 0.0005, bloom: 0.07, grade: { con: 1.05, sat: 0.96, vig: 0.14 }
  }
};

// ---- Post-processing composer (RenderPass -> GTAO [alpha/water/mist-hidden!] -> Air -> Bloom -> Output -> Grade)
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
    if (o.isMesh && o.visible && (o.parent === manorWater || o.parent === manorMist || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false;
      gtaoPass._visibilityCache.push(o);
    }
  });
};
composer.addPass(gtaoPass);

const rays = rich ? new Air(camera, sun, () => gtaoPass.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);

const bloomPass = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.22, 0.55, 1.35);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uCon: { value: 1.12 }, uSat: { value: 0.92 }, uVig: { value: 0.28 } },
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

let curMood = MOODS.night;
export function shade() { three.shadowMap.needsUpdate = true; }

export async function set(name) {
  const m = MOODS[name] || MOODS.night;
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
  sun.position.copy(world(-6, 0, 0)).add(new THREE.Vector3(...m.sun).multiplyScalar(72));
  sunDir.value.set(...m.sun).normalize();
  sunColU.value.setHex(m.sunCol); sunSpecU.value = m.spec;
  waterDeep.value.setHex(m.deep); waterSky.value.setHex(m.wSky);
  mistCol.value.setHex(m.mistC); mistAlpha.value = m.mistA;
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
export const work = { bake: () => { manorWater.visible = manorMist.visible = false; const out = bake(three, scene, 1); manorWater.visible = manorMist.visible = true; return out; }, sun, lamps };

/** what ../town-1910 needs to know of this quarter's materials and light */
export const inner = { time, spots, get, wide, bounced, sun, MOODS, ao: gtaoPass, hemi };
