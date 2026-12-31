// Materials, procedural civic plaques (县衙 / 明镜高悬 / 监牢), rubbed grievance drumhead (#42),
// faded red-sun-over-waves courtroom screen (#43), curling riceSteam (#44), cypress foliage,
// AgX + GTAO (alpha/steam-hidden) + Air rays, and Day / Evening / Night moods for Quarter 6: County Courthouse & Jail.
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
import { RICE_BOWL_POS } from './landmarks.js';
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
  let q = 61;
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

// ---- Procedural Cypress Foliage Texture (for the ancient forecourt cypresses)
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

// ---- Procedural Civic Plaques (县 衙, 明 镜 高 悬, 监 牢) — weathered ink-slate & off-white ivory
function makeCivicPlaque(chars, { w = 640, h = 256, fs = 126, seed = 601 } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d'); let q = seed;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#1b1f23'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = `rgba(6,8,10,${0.08 + r() * 0.14})`;
    ctx.fillRect(0, r() * h, w, 1 + r() * 2.5);
  }
  ctx.strokeStyle = '#9e9682'; ctx.lineWidth = 7; ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.font = `700 ${fs}px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  chars.forEach((ch, i) => {
    const pad = chars.length === 2 ? 0.34 : chars.length === 4 ? 0.17 : 0.24;
    const step = chars.length === 2 ? 0.32 : chars.length === 4 ? 0.22 : 0.26;
    const x = w * (pad + i * step), y = h * 0.53;
    ctx.fillStyle = 'rgba(4,6,8,0.88)'; ctx.fillText(ch, x + 3, y + 3);
    ctx.fillStyle = '#e0d8c2'; ctx.fillText(ch, x, y);
  });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

// ---- Canon #42 Stretched Oxhide Grievance Drumhead with Rubbed Pale Center Spot!
const drumHeadTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); let q = 629;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.clearRect(0, 0, N, N);
  // Circular hide drumhead
  ctx.save();
  ctx.beginPath(); ctx.arc(128, 128, 122, 0, Math.PI * 2); ctx.clip();
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0.0, '#d8cfb8'); // rubbed pale worn center where hands & mallet struck!
  grad.addColorStop(0.32, '#c5b494');
  grad.addColorStop(0.74, '#9c8360');
  grad.addColorStop(1.0, '#684e34');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, N, N);
  // Scuffed rings & weathered hide grain
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = `rgba(74,56,38,${0.04 + r() * 0.10})`;
    ctx.beginPath(); ctx.arc(r() * N, r() * N, 2 + r() * 8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#3d281c'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(128, 128, 114, 0, Math.PI * 2); ctx.stroke();
  // Brass rivet studs around perimeter
  ctx.fillStyle = '#8b774c';
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    ctx.beginPath(); ctx.arc(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  dilateAlphaRGB(ctx, N, 8);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Canon #43 Faded Painting of a Red Sun Rising Over Layered Ink Waves (海水朝日屏风)!
const sunWaveScreenTex = (() => {
  const W = 768, H = 576, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'); let q = 643;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  // Aged yellowish-grey silk background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0.0, '#c2b9a2');
  bg.addColorStop(0.55, '#b6ac94');
  bg.addColorStop(1.0, '#8d8b84');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Subtle wispy mist clouds across upper sky
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = `rgba(218,212,196,${0.18 + r() * 0.16})`;
    ctx.beginPath(); ctx.ellipse(W * (0.1 + i * 0.11), H * (0.18 + (i % 3) * 0.10), 76 + r() * 48, 16 + r() * 10, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Faded dusty crimson sun disc rising above the sea horizon (#43!)
  const sunG = ctx.createRadialGradient(W * 0.5, H * 0.34, 18, W * 0.5, H * 0.34, 106);
  sunG.addColorStop(0.0, 'rgba(168,62,48,0.88)');
  sunG.addColorStop(0.75, 'rgba(154,56,44,0.80)');
  sunG.addColorStop(1.0, 'rgba(154,56,44,0.0)');
  ctx.fillStyle = sunG;
  ctx.beginPath(); ctx.arc(W * 0.5, H * 0.34, 96, 0, Math.PI * 2); ctx.fill();
  // Layered traditional Chinese ink-wash rolling sea waves (海水江崖) rising across lower half!
  const waveCols = ['#6f7d84', '#55656e', '#3e4e58', '#2d3b44'];
  waveCols.forEach((col, row) => {
    const baseY = H * (0.54 + row * 0.115);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = baseY - Math.abs(Math.sin(x * 0.022 + row * 1.4)) * (26 + row * 5) - Math.sin(x * 0.008) * 12;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    // Fine pale foam crest lines along wave ridges
    ctx.strokeStyle = 'rgba(214,208,194,0.42)'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const y = baseY - Math.abs(Math.sin(x * 0.022 + row * 1.4)) * (26 + row * 5) - Math.sin(x * 0.008) * 12;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  // Central dark rocky reef (江崖) emerging at bottom center
  ctx.fillStyle = '#2b2d2c';
  ctx.beginPath(); ctx.moveTo(W * 0.36, H); ctx.lineTo(W * 0.44, H * 0.72); ctx.lineTo(W * 0.50, H * 0.65); ctx.lineTo(W * 0.56, H * 0.73); ctx.lineTo(W * 0.64, H); ctx.closePath(); ctx.fill();
  // Century-old silk foxing, damp stains & hairline vertical screen fold lines
  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = `rgba(92,80,60,${0.03 + r() * 0.07})`;
    ctx.fillRect(r() * W, r() * H, 4 + r() * 24, 3 + r() * 18);
  }
  ctx.strokeStyle = 'rgba(34,28,22,0.32)'; ctx.lineWidth = 3;
  for (const fx of [W * 0.25, W * 0.5, W * 0.75]) { ctx.beginPath(); ctx.moveTo(fx, 0); ctx.lineTo(fx, H); ctx.stroke(); }
  ctx.strokeStyle = '#382f26'; ctx.lineWidth = 10; ctx.strokeRect(8, 8, W - 16, H - 16);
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
const foliageMat = (tex, { rough = 0.92, wind = 0.020, cut = 0.34, sss = 0.32 } = {}) => {
  const m = part(new THREE.MeshPhysicalMaterial({
    map: tex, alphaTest: cut, roughness: rough, metalness: 0, specularIntensity: 0.08, envMapIntensity: 0.14, ...both
  }), {
    wind, head: `${NOISE} uniform vec3 uSunDir;`,
    colour: `{
      vec3 Wf = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 vDir = normalize(-vViewPosition), sDir = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
      vec4 fv = sp(Wf.xz * 0.32 + vec2(Wf.y * 0.19, -Wf.y * 0.14));
      float trans = pow(clamp(dot(vDir, -sDir), 0.0, 1.0), 2.2) * ${sss.toFixed(2)};
      diffuseColor.rgb *= (0.84 + 0.26 * (1.0 - vAt.y));
      diffuseColor.rgb *= vec3(1.0 + 0.08 * fv.r, 1.0 + 0.06 * fv.g, 1.0 - 0.06 * fv.r);
      diffuseColor.rgb += diffuseColor.rgb * vec3(1.10, 1.16, 0.52) * trans;
    }`
  });
  const was = m.onBeforeCompile;
  m.onBeforeCompile = s => { was(s); s.uniforms.uSunDir = sunDir; s.uniforms.spots = { value: spots }; };
  return m;
};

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
  timber: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.68 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  bronze: scan('stone', { bump: 0.65, rough: 0.54, metal: 0.66 }),
  iron: plain({ color: 0x26282c, roughness: 0.52, metalness: 0.74 }),
  dark: plain({ color: 0x050504, roughness: 1 }),
  glow: plain({ color: 0xffe4b2, emissive: 0xff9434, emissiveIntensity: 0.6, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  oiledPaper: plain({ color: 0xcab892, emissive: 0xff9c44, emissiveIntensity: 0.06, roughness: 0.84 }),
  drumRed: scan('timber', { bump: 0.65, rough: 0.78 }),
  drumHead: plain({ map: drumHeadTex, alphaTest: 0.4, roughness: 0.88, ...both }),
  sunWaveScreen: plain({ map: sunWaveScreenTex, roughness: 0.90 }),
  gatePlaque: plain({ map: makeCivicPlaque(['衙', '縣'], { w: 640, h: 256, fs: 132, seed: 601 }), roughness: 0.74 }),
  courtPlaque: plain({ map: makeCivicPlaque(['懸', '高', '鏡', '明'], { w: 896, h: 256, fs: 118, seed: 602 }), roughness: 0.74 }),
  jailPlaque: plain({ map: makeCivicPlaque(['牢', '監'], { w: 512, h: 224, fs: 116, seed: 603 }), roughness: 0.76 }),
  straw: plain({ color: 0xcbb474, roughness: 0.96 }),
  rice: plain({ color: 0xf4f1e8, roughness: 0.88 }),
  pot: plain({ color: 0xffffff, roughness: 0.42 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.95;' }),
  cypress: foliageMat(cypressTex, { rough: 0.92, wind: 0.020, cut: 0.34, sss: 0.32 }),
  foliage: foliageMat(cypressTex, { rough: 0.92, wind: 0.020, cut: 0.34, sss: 0.32 }),
  grass: plain({ color: 0x737f4e, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.055 }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.022 }),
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

// ---- Thin Curling Steam rising from the Bowl of White Rice before the Open Last Jail Cell (#44!)
const steamCol = { value: new THREE.Color(0xe6e8ee) };
const steamAlpha = { value: 0.34 };
export const riceSteam = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: steamCol, uAlpha: steamAlpha },
    vertexShader: `uniform float uTime; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y; vec3 p = position; p.x *= 0.28 + 0.92 * pow(uv.y, 0.85);
        vec4 w = modelMatrix * vec4(p, 1.0); float bend = uv.y * uv.y;
        w.x += 0.06 * bend + sin(uTime * 1.1 + uv.y * 5.0) * 0.035 * bend;
        w.z += cos(uTime * 0.85 + uv.y * 4.2) * 0.025 * bend;
        vec4 mv = viewMatrix * w; vV = -mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * 0.22;
        float w = abs(vUv.x - 0.5) * 2.0;
        float mask = smoothstep(0.95, 0.35, w) * smoothstep(0.0, 0.14, vH) * smoothstep(0.98, 0.24, vH);
        if (mask < 0.005) discard;
        float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 0.72);
        float n1 = texture2D(spots, vec2(vUv.x * 1.8, vH * 2.2 - t * 2.0)).r;
        float n2 = texture2D(spots, vec2(vUv.x * 3.4, vH * 3.8 - t * 3.0)).g;
        float wisps = smoothstep(0.24, 0.82, n1 * 0.6 + n2 * 0.4);
        float a = mask * edge * wisps * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  for (let i = 0; i < 3; i++) {
    const p = new THREE.PlaneGeometry(0.24, 0.82, 4, 12);
    p.translate(0, 0.41, 0);
    const m = new THREE.Mesh(p, mat);
    m.position.copy(world(RICE_BOWL_POS[0], RICE_BOWL_POS[1], RICE_BOWL_POS[2] + 0.12));
    m.rotation.y = i * Math.PI / 3;
    g.add(m);
  }
  scene.add(g);
  return g;
})();

// ---- Lighting, HDRI Skies & Moods (Day, Evening, Night)
const sun = new THREE.DirectionalLight(0xfff1dc, 3.4);
const MIDDLE = world(0, -1.0, 2.0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 145 });
sun.shadow.bias = -0.0003; sun.shadow.normalBias = phone ? 0.045 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [34, -28, 38], sun: 0xffe8c6, power: 4.8, air: 0.86, exposure: 1.02,
    fog: [0xb8c3cc, 0.0048], glow: 0.45, paper: 0.04, lamps: 0.7,
    turn: 1.25, street: 0.94, back: 0.86, rays: 0.0005, bloom: 0.06, steam: [0xe6eaef, 0.22], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-44, -20, 16], sun: 0xff9a58, power: 2.8, air: 0.50, exposure: 1.00,
    fog: [0x504754, 0.0100], glow: 3.6, paper: 1.4, lamps: 7.4,
    turn: -0.75, street: 0.88, back: 0.46, rays: 0.0032, bloom: 0.15, steam: [0xe0d2c4, 0.26], nightTint: 0.25
  },
  night: {
    sky: 'evening', from: [24, -30, 34], sun: 0x7ba6e0, power: 1.15, air: 0.18, exposure: 0.96,
    fog: [0x0b121e, 0.0165], glow: 5.4, paper: 2.0, lamps: 10.2,
    turn: -0.90, street: 0.30, back: 0.032, rays: 0.0022, bloom: 0.26, steam: [0xc8d4e6, 0.30], nightTint: 1.0
  }
};

export const lamps = [];
export function lampAt(x, y, z, far = 12, k = 1, { color = 0xff9840, shadow = false, always = false } = {}) {
  if (lamps.length >= (phone ? 4 : 11)) return;
  const l = new THREE.PointLight(color, 0, far, 1.6);
  l.position.copy(world(x, y, z));
  l.k = k; l.baseIntensity = 0; l.always = always; l.phase = lamps.length * 1.7;
  if (rich && shadow) {
    l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.camera.near = 0.15;
    l.shadow.bias = -0.003; l.shadow.normalBias = 0.025; l.shadow.radius = 3;
  }
  scene.add(l); lamps.push(l);
}

const skies = {}, pm = new THREE.PMREMGenerator(three);
const sky = name => skies[name] ||= new HDRLoader().loadAsync(`${ASSET}sky/${name}.bin`).then(t => {
  t.mapping = THREE.EquirectangularReflectionMapping;
  return { t, env: pm.fromEquirectangular(t).texture };
});
const cube = new THREE.WebGLCubeRenderTarget(phone ? 128 : 256, { type: THREE.HalfFloatType });
const eye = new THREE.CubeCamera(0.1, 220, cube);
let mood, air;

export async function set(name) {
  mood = name;
  const m = MOODS[name];
  const [s, put] = await Promise.all([sky(m.sky), light(name, scene)]);
  if (mood !== name) return;
  put?.();
  if (rays) rays.amount = m.rays || 0;
  gain.value = 1;
  scene.background = s.t; scene.environment = s.env;
  scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air;
  scene.backgroundRotation.y = scene.environmentRotation.y = m.turn;
  scene.fog = new THREE.FogExp2(...m.fog);
  sun.position.copy(MIDDLE).add(world(...m.from));
  sunDir.value.copy(sun.position).sub(MIDDLE).normalize();
  sun.color.set(m.sun); sun.intensity = m.power;
  three.toneMappingExposure = m.exposure; bloom.strength = m.bloom;
  M.glow.emissiveIntensity = m.glow; M.oiledPaper.emissiveIntensity = m.paper;
  steamCol.value.set(m.steam[0]); steamAlpha.value = m.steam[1];
  for (const l of lamps) {
    l.baseIntensity = (name === 'day' && !l.always) ? 0 : (l.always ? Math.max(4.8, m.lamps) : m.lamps) * l.k;
    l.intensity = l.baseIntensity;
  }
  gradePass.uniforms.uNight.value = m.nightTint;
  shade();
  eye.position.copy(world(0, -4.0, 4.5));
  const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping;
  riceSteam.visible = false;
  eye.update(three, scene);
  riceSteam.visible = true;
  three.toneMapping = tm;
  air?.dispose(); air = pm.fromCubemap(cube.texture);
  scene.environment = air.texture; scene.environmentIntensity = m.street; scene.environmentRotation.y = 0;
}
export const shade = () => { three.shadowMap.needsUpdate = true; };

const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));
export const ao = new GTAOPass(scene, camera, 4, 4);
ao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.5, thickness: 0.65, scale: 1.0, samples: 10 });
ao.blendIntensity = 0.76; ao.enabled = !phone;
const baseOverrideHide = ao._overrideVisibility.bind(ao);
ao._overrideVisibility = () => {
  baseOverrideHide();
  scene.traverse(o => {
    if (o.isMesh && o.visible && (o.parent === riceSteam || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false; ao._visibilityCache.push(o);
    }
  });
};
composer.addPass(ao);

const rays = rich ? new Air(camera, sun, () => ao.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);
export const work = () => { riceSteam.visible = false; const out = bake(three, scene); riceSteam.visible = true; return out; };

const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.4);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uNight: { value: 0 } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uNight; varying vec2 v;
    float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, v); vec2 q = v - .5;
      c.rgb *= 1. - dot(q, q) * mix(.28, .50, uNight);
      float g = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(g), c.rgb, mix(1.0, 0.88, uNight));
      c.rgb = mix(c.rgb, c.rgb * vec3(0.86, 0.95, 1.12), uNight * 0.26 * (1.0 - smoothstep(0.32, 0.82, g)));
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .36);
      c.rgb += (r(gl_FragCoord.xy) - .5) * .014;
      gl_FragColor = c;
    }`
});
composer.addPass(gradePass);

let ratio = Math.min(devicePixelRatio, phone ? 1.5 : 2);
export function size() {
  const w = innerWidth, h = innerHeight;
  three.setPixelRatio(ratio); three.setSize(w, h);
  composer.setPixelRatio(ratio); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = w > h ? 60 : 72; camera.updateProjectionMatrix();
}
addEventListener('resize', size);

export function draw(t) {
  time.value = t;
  for (const l of lamps) {
    if (l.baseIntensity > 0) {
      const fl = 1 + 0.08 * Math.sin(t * 6.1 + l.phase) + 0.05 * Math.sin(t * 13.4 + l.phase * 2.2);
      l.intensity = l.baseIntensity * fl;
    }
  }
  three.info.reset(); camera.updateMatrixWorld(); composer.render();
}

let heavy = 0;
export function lighter() {
  heavy++;
  if (rays?.enabled) rays.enabled = false;
  else if (ao.enabled) ao.enabled = false;
  else if (ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.82); size(); }
  return heavy;
}

/** what ../town-1910 needs to know of this quarter's materials and light */
export const inner = { time, spots, get, wide, bounced, sun, MOODS, ao };
