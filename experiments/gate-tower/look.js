// Materials, procedural PBR textures, planar reflective city moat water, brazier smoke,
// AgX + GTAO (alpha-hidden) + Air rays post-processing, and Day / Evening / Night moods for City Gate & Gate Tower.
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
import { WATER, MOAT_Y0, MOAT_Y1, WALL_H } from './gate-kit.js';
import { rich, phone, bounced, gain, light, bake, Air } from './rich.js';
import { OPEN } from '../town-1910/materials.js';
import { dress, pass } from './surfaces.js';
export { phone, rich, pass };

export const still = new URLSearchParams(location.search).has('still');
export const world = (x, y, z) => new THREE.Vector3(x, z, -y); // plan (east, north, up) -> Three (x, y, -z)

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

// ---- procedural 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 37;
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
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
})();

const NOISE = 'uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const withSpots = (m, more = {}) => {
  const was = m.onBeforeCompile;
  m.onBeforeCompile = s => { was(s); s.uniforms.spots = { value: spots }; for (const k in more) s.uniforms[k] = { value: more[k] }; };
  return m;
};

function part(material, { wind = false, head = '', colour = '', normal = '', glow = false, skin = null, bare = 0 } = {}) {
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
    const relief = rich && skin ? dress(s, skin, { bare, wide, spots, has: head.includes('sampler2D spots') }) : '';
    if (normal || relief) {
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${relief ? `if (uPass > 0.5) { ${relief} }${normal ? ' else' : ''}` : ''} ${!normal ? '' : `{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), gHigh = ${normal}; normal = normalize(normal - sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2) / max(abs(det), 1e-9) * smoothstep(20.0, 5.0, length(vViewPosition))); }`}`);
    }
  };
  material.customProgramCacheKey = () => JSON.stringify([wind, head, colour, normal, glow, skin, bare]);
  return material;
}

const ASSET = document.querySelector('meta[name="asset-base"]')?.content || '';
const load = new THREE.TextureLoader();
const wide = Math.min(phone ? 4 : rich ? 32 : 8, three.capabilities.getMaxAnisotropy());
const waiting = [];
const FINE = new Set(['plaster_col', 'plaster_nor', 'timber_col', 'timber_nor', 'board_col', 'board_nor', 'stone_col', 'stone_nor', 'mud_col', 'wall_col']);
const pic = (name, colour) => {
  const t = new THREE.Texture();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = wide;
  t.flipY = false;
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  waiting.push(load.loadAsync(ASSET + (rich && FINE.has(name) ? `fine/${name}.webp` : `code/${name}.jpg`)).then(q => { t.image = q.image; t.needsUpdate = true; }));
  return t;
};
const pics = {}, get = (n, c) => pics[n] ||= pic(n, c);
const scan = (name, { bump = 1, rough = 0.9, metal = 0, arm = false, extra = {}, ...o } = {}) =>
  part(new THREE.MeshStandardMaterial({
    map: get(`${name}_col`, true),
    normalMap: get(`${name}_nor`),
    normalScale: new THREE.Vector2(bump, bump),
    roughnessMap: arm ? get(`${name}_arm`) : null,
    roughness: arm ? 1 : rough,
    metalness: metal,
    ...extra
  }), o);
const plain = (o, more) => part(new THREE.MeshStandardMaterial({ roughness: 0.9, ...o }), more);
const both = { side: THREE.DoubleSide };

const plaster = ({ bare = 0.25, dirty = 0.8, under = [2.4, 2.2, 1.8], core = [0.7, 0.45, 0.3], soft = 0.2, skinName = 'lime' } = {}) => withSpots(
  scan('plaster', {
    bump: 1.5, rough: 0.92, skin: skinName, bare,
    head: `${NOISE} uniform vec3 uUnder, uCore;`,
    colour: `{ vec4 a = sp(vAt * 0.14), b = sp(vAt * 0.5 + 3.1), d = sp(vAt * 0.045 + 7.2);
      float wet = exp(-max(0.0, vAt.y) / 0.85) * ${dirty.toFixed(2)}, hole = smoothstep(${bare.toFixed(2)}, ${(bare + 0.55).toFixed(2)}, a.r + 0.45 * b.g + wet * 0.55 - smoothstep(0.6, 4.2, vAt.y) * 0.4);
      vec3 back = uCore * (0.68 + 0.5 * b.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, back, hole * 0.9);
      diffuseColor.rgb *= mix(1.0, 0.52 + 0.15 * b.r, wet * (1.0 - 0.35 * hole));
      diffuseColor.rgb *= 1.0 - smoothstep(0.3, 1.5, a.g + b.r * 0.6) * ${soft.toFixed(2)} - smoothstep(0.5, 2.0, d.r) * 0.12;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uUnder, smoothstep(0.1, 0.6, hole) * (1.0 - smoothstep(0.5, 1.0, hole)) * 0.55); }`
  }), { uUnder: new THREE.Vector3(...under), uCore: new THREE.Vector3(...core) }
);

const brick = () => withSpots(scan('brick', {
  bump: 1.5, rough: 0.93, skin: 'brick', extra: { map: get('wall_col', true) },
  head: NOISE,
  colour: `{ vec4 a = sp(vAt * 0.11 + 1.3), b = sp(vAt * 0.42 + 4.7);
    diffuseColor.rgb *= 1.0 - exp(-max(0.0, vAt.y) / 0.85) * 0.34;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.74, 0.82, 0.62), smoothstep(0.45, 1.6, a.b + b.g * 0.5) * exp(-max(0.0, vAt.y) / 2.6) * 0.42);
    diffuseColor.rgb *= 0.90 + 0.22 * a.r; }`
}));

const weave = (k, d) => `{ float fw = max(fwidth(vAt.x), fwidth(vAt.y)) * ${k}.0; diffuseColor.rgb *= mix(1.0 - ${d} * (0.5 + 0.5 * sin(vAt.x * ${k}.0) * sin(vAt.y * ${k}.0)), 1.0, smoothstep(0.5, 1.5, fw)); }`;

// ---- RGB alpha-edge dilation (prevents dark GPU mipmap fringes on foliage cutouts!)
function dilateAlphaRGB(ctx, W, H, passes = 5) {
  const img = ctx.getImageData(0, 0, W, H), d = img.data;
  const copy = new Uint8ClampedArray(d);
  for (let p = 0; p < passes; p++) {
    copy.set(d);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const idx = (y * W + x) * 4;
      if (copy[idx + 3] > 20) continue;
      let r = 0, g = 0, b = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const j = ((y + dy) * W + (x + dx)) * 4;
        if (copy[j + 3] > 20) { r += copy[j]; g += copy[j + 1]; b += copy[j + 2]; n++; }
      }
      if (n > 0) { d[idx] = r / n; d[idx + 1] = g / n; d[idx + 2] = b / n; }
    }
  }
  ctx.putImageData(img, 0, 0);
}

// ---- Procedural Broadleaf Scholar-Tree Spray Texture (古槐叶簇)
const foliageTex = (() => {
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 619;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const drawLeaf = (x, y, ang, len, wid) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const sh = 0.72 + r() * 0.42;
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, `rgb(${Math.round(38 * sh)},${Math.round(62 * sh)},${Math.round(28 * sh)})`);
    g.addColorStop(1, `rgb(${Math.round(74 * sh)},${Math.round(104 * sh)},${Math.round(44 * sh)})`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.45, -wid, len, 0); ctx.quadraticCurveTo(len * 0.45, wid, 0, 0); ctx.fill();
    ctx.restore();
  };
  ctx.strokeStyle = '#3d3326'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(256, 492); ctx.quadraticCurveTo(250, 290, 256, 62); ctx.stroke();
  for (let s = 0; s < 14; s++) {
    const f = 0.14 + 0.80 * (s / 13);
    const sy = 480 - f * 410, sx = 256 + (r() - 0.5) * 18;
    const side = s % 2 ? 1 : -1;
    const ba = -Math.PI / 2 + side * (0.42 + r() * 0.55), bl = (95 + r() * 70) * (1 - 0.35 * f);
    const ex = sx + Math.cos(ba) * bl, ey = sy + Math.sin(ba) * bl;
    ctx.strokeStyle = '#483b2c'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      const kf = 0.25 + 0.75 * (k / 5);
      const lx = sx + (ex - sx) * kf, ly = sy + (ey - sy) * kf;
      drawLeaf(lx, ly, ba + (k % 2 ? 0.48 : -0.48) + (r() - 0.5) * 0.25, 42 + r() * 26, 15 + r() * 8);
    }
  }
  dilateAlphaRGB(ctx, N, N, 5);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Procedural Bamboo Frond Texture
const bambooTex = (() => {
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 733;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const drawLeaf = (x, y, ang, len, wid) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const sh = 0.72 + r() * 0.36;
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, `rgb(${Math.round(32 * sh)},${Math.round(56 * sh)},${Math.round(24 * sh)})`);
    g.addColorStop(1, `rgb(${Math.round(68 * sh)},${Math.round(98 * sh)},${Math.round(40 * sh)})`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.32, -wid, len, 0); ctx.quadraticCurveTo(len * 0.32, wid, 0, 0); ctx.fill();
    ctx.restore();
  };
  ctx.strokeStyle = '#3c4d26'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(256, 496); ctx.quadraticCurveTo(248, 280, 258, 70); ctx.stroke();
  for (const [nx, ny] of [[254, 415], [250, 330], [252, 245], [255, 165], [258, 92]]) {
    for (const s of [-1, 1]) {
      const ba = -Math.PI / 2 + s * (0.48 + r() * 0.35), bl = 95 + r() * 30;
      const ex = nx + Math.cos(ba) * bl, ey = ny + Math.sin(ba) * bl;
      ctx.strokeStyle = '#44582a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(ex, ey); ctx.stroke();
      for (let k = 0; k < 4; k++) {
        const f = 0.45 + 0.55 * (k / 3);
        drawLeaf(nx + (ex - nx) * f, ny + (ey - ny) * f, ba + (k - 1.5) * 0.34, 78 + r() * 44, 10 + r() * 4);
      }
    }
  }
  dilateAlphaRGB(ctx, N, N, 5);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Procedural Civic Signage: Stone Arch Plaque (望江门), Dark-Wood Tower Plaque (望江楼), Notice Board (禁夜告示)
const gateArchPlaqueTex = (() => {
  const W = 768, H = 300, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  let q = 409;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#b5b1a4'); g.addColorStop(1, '#938f82');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1400; i++) {
    const v = 96 + Math.floor(r() * 72);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},0.20)`;
    ctx.fillRect(r() * W, r() * H, 2 + r() * 6, 2 + r() * 5);
  }
  ctx.strokeStyle = 'rgba(28,26,22,0.78)'; ctx.lineWidth = 7;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = 'rgba(220,216,204,0.45)'; ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.font = '700 132px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['門', '江', '望'].forEach((ch, i) => {
    const x = W * (0.24 + i * 0.26), y = H * 0.53;
    ctx.fillStyle = 'rgba(18,18,16,0.92)'; ctx.fillText(ch, x, y);
    ctx.fillStyle = 'rgba(225,220,208,0.36)'; ctx.fillText(ch, x + 2, y + 2);
  });
  for (let i = 0; i < 28; i++) {
    ctx.fillStyle = `rgba(74,84,58,${0.06 + r() * 0.12})`;
    ctx.beginPath(); ctx.arc(r() * W, r() * H, 8 + r() * 26, 0, 6.283); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

const towerPlaqueTex = (() => {
  // Weathered dark ironwood/slate plaque with carved pale-ivory lettering (ZERO gold/red lacquer!)
  const W = 896, H = 300, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  let q = 521;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#23282c'); g.addColorStop(0.5, '#1b1f22'); g.addColorStop(1, '#14171a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = `rgba(92,108,116,${0.03 + r() * 0.06})`;
    ctx.fillRect(0, r() * H, W, 1 + r() * 2);
  }
  ctx.strokeStyle = 'rgba(176,184,176,0.58)'; ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = 'rgba(108,128,132,0.52)'; ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.font = '700 136px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['樓', '江', '望'].forEach((ch, i) => {
    const x = W * (0.24 + i * 0.26), y = H * 0.53;
    ctx.fillStyle = 'rgba(8,10,12,0.85)'; ctx.fillText(ch, x + 3, y + 3);
    ctx.fillStyle = '#ddd7c5'; ctx.fillText(ch, x, y);
  });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

const noticeBoardTex = (() => {
  // Weathered dark timber bulletin board with posted aged paper curfew proclamation (禁夜告示)
  const W = 768, H = 448, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  let q = 881;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#2d2620'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(18,14,10,${0.08 + r() * 0.14})`;
    ctx.fillRect(0, r() * H, W, 1 + r() * 3);
  }
  // Two posted weathered proclamations pasted on the board
  const sheet = (sx, sy, sw, sh, title, cols) => {
    ctx.fillStyle = '#cfc3a6'; ctx.fillRect(sx, sy, sw, sh);
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = `rgba(110,94,68,${0.05 + r() * 0.10})`;
      ctx.fillRect(sx + r() * sw, sy + r() * sh, 4 + r() * 18, 3 + r() * 12);
    }
    ctx.strokeStyle = 'rgba(42,34,26,0.65)'; ctx.lineWidth = 3;
    ctx.strokeRect(sx + 10, sy + 10, sw - 20, sh - 20);
    ctx.fillStyle = '#1f1b18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 34px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",serif';
    ctx.fillText(title, sx + sw * 0.5, sy + 42);
    ctx.font = '600 20px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",serif';
    cols.forEach((line, ci) => {
      const cx = sx + sw - 40 - ci * 34;
      [...line].forEach((ch, ri) => ctx.fillText(ch, cx, sy + 88 + ri * 26));
    });
  };
  sheet(42, 34, 380, 380, '示告夜禁門城', [
    '奉縣衙諭凡城門',
    '日落鳴鼓即行閉',
    '鎖三更以後嚴禁',
    '夜行私渡城濠者',
    '拿究不貸切切',
    '宣統二年秋月示'
  ]);
  sheet(462, 54, 256, 336, '令更巡', [
    '東西城樓每夜',
    '按更擊鼓鳴鐘',
    '門房值宿火盆',
    '不得擅離職守'
  ]);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

const aoTex = (() => {
  const N = 128, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (x + 0.5) / N * 2 - 1, dy = (y + 0.5) / N * 2 - 1;
    const a = Math.pow(1 - Math.min(1, dx * dx + dy * dy), 2.2);
    const i = (y * N + x) * 4;
    img.data[i] = 10; img.data[i + 1] = 8; img.data[i + 2] = 6; img.data[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.needsUpdate = true;
  return t;
})();

const sunDir = { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() };
const foliageMat = (tex, { rough = 0.92, env = 0.16, spec = 0.08, wind = 0.022, cut = 0.34, sss = 0.36 } = {}) => {
  const m = part(new THREE.MeshPhysicalMaterial({
    map: tex, alphaTest: cut, roughness: rough, metalness: 0, specularIntensity: spec, envMapIntensity: env, ...both
  }), {
    wind,
    head: `${NOISE} uniform vec3 uSunDir;`,
    colour: `{
      vec3 Wf = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 vDir = normalize(-vViewPosition);
      vec3 sDir = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
      vec4 fv = sp(Wf.xz * 0.32 + vec2(Wf.y * 0.19, -Wf.y * 0.14));
      float trans = pow(clamp(dot(vDir, -sDir), 0.0, 1.0), 2.2) * ${sss.toFixed(2)};
      diffuseColor.rgb *= (0.84 + 0.26 * (1.0 - vAt.y));
      diffuseColor.rgb *= vec3(1.0 + 0.08 * fv.r, 1.0 + 0.06 * fv.g, 1.0 - 0.06 * fv.r);
      diffuseColor.rgb += diffuseColor.rgb * vec3(1.12, 1.18, 0.52) * trans;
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
  lime: plaster({ bare: 0.78, dirty: 0.65, soft: 0.14, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.52, dirty: 0.85, soft: 0.18, skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.65 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  bronze: scan('stone', { skin: 'bronze', bump: 0.65, rough: 0.52, metal: 0.68 }),
  iron: plain({ color: 0x2c2e32, roughness: 0.54, metalness: 0.72 }),
  dark: plain({ color: 0x060504, roughness: 1 }),
  ash: plain({ color: 0xb0aba0, roughness: 0.98, metalness: 0 }),
  ember: plain({ color: 0x661206, emissive: 0xff420a, emissiveIntensity: 3.8, roughness: 0.6 }, { glow: true }),
  glow: plain({ color: 0xffe6b8, emissive: 0xff9a3c, emissiveIntensity: 0.6, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  oiledPaper: plain({ color: 0xcab892, emissive: 0xff9c44, emissiveIntensity: 0.05, roughness: 0.84 }),
  gateArchPlaque: plain({ map: gateArchPlaqueTex, roughness: 0.90, metalness: 0 }),
  towerPlaque: plain({ map: towerPlaqueTex, roughness: 0.72, metalness: 0.08 }),
  noticeBoard: plain({ map: noticeBoardTex, roughness: 0.90, metalness: 0 }),
  foliage: foliageMat(foliageTex, { rough: 0.90, wind: 0.022, cut: 0.34, sss: 0.36 }),
  bamboo: foliageMat(bambooTex, { rough: 0.88, wind: 0.030, cut: 0.34, sss: 0.36 }),
  bambooCulm: plain({ color: 0xffffff, roughness: 0.46 }),
  leaf: plain({ color: 0x6f8442, roughness: 0.86, envMapIntensity: 0.22, ...both }, { wind: 0.045 }),
  grass: plain({ color: 0x7b8652, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.058 }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.030, colour: weave(220, 0.86) }),
  mat: plain({ color: 0x5c5244, roughness: 0.94, ...both }, { colour: weave(110, 0.52) }),
  straw: plain({ color: 0x9b865c, roughness: 0.92, ...both }, { colour: weave(55, 0.48) }),
  pot: plain({ color: 0xffffff, roughness: 0.48 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.9;' }),
  ao: aoMat
};

export const ready = () => Promise.all(waiting);

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3);
  a('normal', m.n, 4, true);
  a('uv', m.t, 2);
  a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// ---- Planar Reflective City Moat Water (护城河, y in 8..22, Three.js z in -22..-8, height WATER = -1.05)
const mirrorSize = phone ? 256 : 512;
const mirrorRT = new THREE.WebGLRenderTarget(mirrorSize, mirrorSize, { type: THREE.HalfFloatType });
const mirrorCam = new THREE.PerspectiveCamera();
const mirrorMat = new THREE.Matrix4();
const moatColor = { value: new THREE.Color(0x1b2b27) };
const moatSkyTint = { value: new THREE.Color(0x9cb4c8) };
const sunColU = { value: new THREE.Color(0xffe8c2) };
const sunSpecU = { value: 1.0 };

export const moatWater = (() => {
  const geom = new THREE.PlaneGeometry(248, MOAT_Y1 - MOAT_Y0 + 0.6, 1, 1);
  geom.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      tMirror: { value: mirrorRT.texture }, uMirrorMat: { value: mirrorMat },
      spots: { value: spots }, uTime: time,
      uDeep: moatColor, uSky: moatSkyTint, uSunDir: sunDir, uSunCol: sunColU, uSunSpec: sunSpecU
    },
    vertexShader: `
      uniform mat4 uMirrorMat;
      varying vec4 vRefl; varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vRefl = uMirrorMat * w;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform sampler2D tMirror, spots;
      uniform float uTime, uSunSpec;
      uniform vec3 uDeep, uSky, uSunDir, uSunCol;
      varying vec4 vRefl; varying vec3 vW;
      void main() {
        vec2 p = vW.xz * 0.24;
        float t = uTime * 0.14;
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.5)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.7 - vec2(t * 0.8, -t * 1.2)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.055;
        vec3 N = normalize(vec3(rip.x * 2.2, 1.0, rip.y * 2.2));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.06 + 0.88 * pow(1.0 - ndv, 3.6);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.42;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        // Shallow bank tint along moat edges (z = -8 and z = -22)
        float bank = min(abs(vW.z + ${(MOAT_Y0).toFixed(1)}), abs(vW.z + ${(MOAT_Y1).toFixed(1)}));
        vec3 body = mix(uDeep * vec3(1.25, 1.35, 1.0), uDeep, smoothstep(0.0, 2.8, bank));
        vec3 col = mix(body, refl * 0.92 + uSky * 0.06, fresnel);
        // Subtle sun / moon glints on ripples
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 180.0) * 1.35 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const m = new THREE.Mesh(geom, mat);
  m.position.copy(world(0, (MOAT_Y0 + MOAT_Y1) * 0.5, WATER));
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
  moatWater.visible = false;
  brazierSmoke.visible = false;
  moatMist.visible = false;
  three.setRenderTarget(mirrorRT);
  three.clear();
  three.render(scene, mirrorCam);
  three.setRenderTarget(prevRT);
  three.toneMapping = prevTM;
  moatWater.visible = true;
  brazierSmoke.visible = true;
  moatMist.visible = true;
}

// ---- Unified World-Space Wind Curling Smoke Plumes rising from the two Rampart Signal Braziers
const smokeColor = { value: new THREE.Color(0xc8c2b8) };
const smokeAlpha = { value: 0.22 };
export const brazierSmoke = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: smokeColor, uAlpha: smokeAlpha },
    vertexShader: `
      uniform float uTime; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y;
        vec3 p = position;
        p.x *= 0.36 + 1.05 * pow(uv.y, 0.85);
        vec4 w = modelMatrix * vec4(p, 1.0);
        float bend = uv.y * uv.y;
        w.x += 0.35 * bend + sin(uTime * 0.9 + uv.y * 4.0) * 0.14 * bend;
        w.z += -0.18 * bend + cos(uTime * 0.7 + uv.y * 3.4) * 0.11 * bend;
        vec4 mv = viewMatrix * w;
        vV = -mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * 0.14;
        float w = abs(vUv.x - 0.5) * 2.0;
        float hardMask = smoothstep(0.95, 0.38, w) * smoothstep(0.0, 0.12, vH) * smoothstep(0.98, 0.28, vH);
        if (hardMask < 0.005) discard;
        float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 0.75);
        vec2 warp = (texture2D(spots, vec2(vUv.x * 1.4, vH * 1.2 - t * 1.4)).rg - 0.5) * 0.32;
        float n1 = texture2D(spots, vec2(vUv.x * 1.9 + warp.x, vH * 2.0 - t * 2.2 + warp.y)).r;
        float n2 = texture2D(spots, vec2(vUv.x * 3.4 - warp.y * 0.7, vH * 3.6 - t * 3.2)).g;
        float wisps = smoothstep(0.28, 0.84, n1 * 0.62 + n2 * 0.38);
        float a = hardMask * edge * wisps * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol * (0.90 + 0.14 * n1), a);
      }`
  });
  for (const bx of [-10.4, 10.4]) {
    for (let i = 0; i < 3; i++) {
      const plane = new THREE.PlaneGeometry(0.68, 3.6, 4, 16);
      plane.translate(0, 1.8, 0);
      const m = new THREE.Mesh(plane, mat);
      m.position.copy(world(bx, 1.45, WALL_H + 1.08));
      m.rotation.y = i * Math.PI / 3;
      m.renderOrder = 4;
      g.add(m);
    }
  }
  scene.add(g);
  return g;
})();

// ---- Subtle Low Mist Drifting Over the City Moat at Evening & Night
const mistColor = { value: new THREE.Color(0x9ab0c4) };
const mistAlpha = { value: 0.02 };
export const moatMist = (() => {
  const g = new THREE.Group();
  for (const [h, mul] of [[0.28, 1.0], [0.68, 0.58]]) {
    const geom = new THREE.PlaneGeometry(66, 15, 16, 6);
    geom.rotateX(-Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: time, spots: { value: spots }, uCol: mistColor, uAlpha: mistAlpha, uMul: { value: mul } },
      vertexShader: `varying vec2 vUv; varying vec3 vW, vV;
        void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D spots; uniform float uTime, uAlpha, uMul; uniform vec3 uCol; varying vec2 vUv; varying vec3 vW, vV;
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float edge = smoothstep(1.0, 0.35, max(abs(q.x), abs(q.y)));
          if (edge < 0.004) discard;
          float nearF = smoothstep(1.8, 5.5, length(vV));
          vec2 p = vW.xz * 0.06;
          vec2 t1 = vec2(uTime * 0.011, uTime * 0.004);
          float n1 = texture2D(spots, p + t1).r, n2 = texture2D(spots, p * 2.2 - t1 * 1.4).g;
          float cl = smoothstep(0.36, 0.84, n1 * 0.62 + n2 * 0.38);
          float a = edge * nearF * cl * uAlpha * uMul;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uCol, a);
        }`
    });
    const m = new THREE.Mesh(geom, mat);
    m.position.copy(world(0, (MOAT_Y0 + MOAT_Y1) * 0.5, WATER + h));
    m.renderOrder = 3;
    g.add(m);
  }
  scene.add(g);
  return g;
})();

// ---- Subtle floating dusk/night motes & brazier sparks
const dustColor = { value: new THREE.Color(0xf4e8d2) };
const dustAlpha = { value: 0.14 };
export const dust = (() => {
  const N = phone ? 80 : 180;
  const pos = new Float32Array(N * 3), phase = new Float32Array(N), sizeAttr = new Float32Array(N);
  let q = 719;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let i = 0; i < N; i++) {
    const px = (r() - 0.5) * 36, py = (r() - 0.5) * 44, pz = 0.5 + r() * 12.0;
    const v = world(px, py, pz);
    pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
    phase[i] = r() * 6.283;
    sizeAttr[i] = 1.6 + r() * 2.4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  g.setAttribute('aSize', new THREE.BufferAttribute(sizeAttr, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: time, uCol: dustColor, uAlpha: dustAlpha },
    vertexShader: `attribute float aPhase, aSize; uniform float uTime; varying float vTw;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.30 + aPhase) * 0.45;
        p.y += mod(uTime * 0.09 + aPhase * 0.5, 4.2) - 1.5;
        p.z += cos(uTime * 0.25 + aPhase * 1.3) * 0.38;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(aSize * (16.0 / max(1.5, -mv.z)), 1.5, 5.2);
        vTw = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase * 2.5);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uCol; uniform float uAlpha; varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.15, d) * uAlpha * vTw;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  const pts = new THREE.Points(g, m);
  scene.add(pts);
  return pts;
})();

// ---- Lighting & Three Moods: Crisp Jiangnan Day, Golden-Amber Evening, Moonlit Watch-Night
const sun = new THREE.DirectionalLight(0xffffff, 1);
const MIDDLE = world(0, 0, 5.0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 160 });
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = phone ? 0.045 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [34, -28, 38], sun: 0xffe9c8, power: 4.3, air: 0.94, exposure: 1.04,
    fog: [0xb9c5ce, 0.0056], glow: 0.25, paper: 0.04, ember: 2.2, lamps: 0.0,
    turn: 1.25, street: 1.20, back: 0.84, bloom: 0.055,
    water: [0x1c2f2a, 0x9cb6cc, 1.0], mist: [0xcad4dc, 0.015], smoke: [0xdad6ce, 0.16], dust: [0xf5efe2, 0.12], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-48, -22, 16], sun: 0xff9a58, power: 2.5, air: 0.62, exposure: 1.02,
    fog: [0x58505e, 0.0110], glow: 3.6, paper: 1.6, ember: 5.5, lamps: 7.2,
    turn: -0.75, street: 1.02, back: 0.52, bloom: 0.15,
    water: [0x172124, 0x987464, 0.85], mist: [0x9c8e94, 0.09], smoke: [0xdcc6b4, 0.24], dust: [0xffd8b0, 0.20], nightTint: 0.22
  },
  night: {
    sky: 'evening', from: [26, -32, 34], sun: 0x7aa4df, power: 1.15, air: 0.22, exposure: 0.98,
    fog: [0x0c1320, 0.0155], glow: 5.4, paper: 2.4, ember: 8.8, lamps: 11.0,
    turn: -0.90, street: 0.36, back: 0.036, bloom: 0.26,
    water: [0x091118, 0x2a3c54, 0.45], mist: [0x6e88a6, 0.20], smoke: [0x9eb6d2, 0.26], dust: [0x9bb8da, 0.14], nightTint: 1.0
  }
};
if (rich) {
  Object.assign(MOODS.day, { power: 5.6, exposure: 1.00, fog: [0xb8c4ce, 0.0048], back: 0.88, air: 0.94, street: 0.96, gain: 1.45, rays: 0.0005, bloom: 0.06 });
  Object.assign(MOODS.evening, { power: 3.1, exposure: 1.02, fog: [0x4c4654, 0.0096], back: 0.44, air: 0.44, street: 0.90, gain: 0.9, rays: 0.0036, bloom: 0.14 });
  Object.assign(MOODS.night, { power: 1.35, exposure: 0.98, fog: [0x0b121e, 0.0145], back: 0.032, air: 0.18, street: 0.34, gain: 0.55, rays: 0.0026, bloom: 0.27 });
}

export const lamps = [];
export function lampAt(x, y, z, far = 12, k = 1, { color = 0xff9a42, shadow = false, always = false } = {}) {
  if (lamps.length >= (phone ? 4 : 9)) return;
  const l = new THREE.PointLight(color, 0, far, 1.6);
  l.position.copy(world(x, y, z));
  l.k = k; l.baseIntensity = 0; l.always = always; l.phase = lamps.length * 1.9;
  if (rich && shadow) {
    l.castShadow = true;
    l.shadow.mapSize.setScalar(512);
    l.shadow.camera.near = 0.25;
    l.shadow.bias = -0.003;
    l.shadow.normalBias = 0.025;
    l.shadow.radius = 3;
  }
  scene.add(l);
  lamps.push(l);
}

const skies = {}, pm = new THREE.PMREMGenerator(three);
const sky = name => skies[name] ||= new HDRLoader().loadAsync(`${ASSET}sky/${name}.bin`).then(t => {
  t.mapping = THREE.EquirectangularReflectionMapping;
  return { t, env: pm.fromEquirectangular(t).texture };
});
const cube = new THREE.WebGLCubeRenderTarget(phone ? 128 : 256, { type: THREE.HalfFloatType });
const eye = new THREE.CubeCamera(0.1, 240, cube);
let mood, air;

export async function set(name) {
  mood = name;
  const m = MOODS[name];
  const [s, put] = await Promise.all([sky(m.sky), light(name, scene)]);
  if (mood !== name) return;
  put?.();
  if (rays) rays.amount = m.rays || 0;
  gain.value = m.gain || 1;
  scene.background = s.t;
  scene.environment = s.env;
  scene.backgroundIntensity = m.back;
  scene.environmentIntensity = m.air;
  scene.backgroundRotation.y = scene.environmentRotation.y = m.turn;
  scene.fog = new THREE.FogExp2(...m.fog);
  sun.position.copy(MIDDLE).add(world(...m.from));
  sunDir.value.copy(sun.position).sub(MIDDLE).normalize();
  sun.color.set(m.sun);
  sunColU.value.set(m.sun);
  sunSpecU.value = m.water[2];
  sun.intensity = m.power;
  three.toneMappingExposure = m.exposure;
  bloom.strength = m.bloom;
  M.glow.emissiveIntensity = m.glow;
  M.oiledPaper.emissiveIntensity = m.paper;
  M.ember.emissiveIntensity = m.ember;
  moatColor.value.set(m.water[0]);
  moatSkyTint.value.set(m.water[1]);
  mistColor.value.set(m.mist[0]);
  mistAlpha.value = m.mist[1];
  smokeColor.value.set(m.smoke[0]);
  smokeAlpha.value = m.smoke[1];
  dustColor.value.set(m.dust[0]);
  dustAlpha.value = m.dust[1];
  for (const l of lamps) {
    l.baseIntensity = (name === 'day' && !l.always) ? 0 : m.lamps * l.k;
    l.intensity = l.baseIntensity;
  }
  gradePass.uniforms.uNight.value = m.nightTint;
  shade();
  // Capture gate-plaza IBL bounce
  eye.position.copy(world(0, -10.0, 5.5));
  const tm = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  moatWater.visible = false;
  brazierSmoke.visible = false;
  moatMist.visible = false;
  eye.update(three, scene);
  moatWater.visible = true;
  brazierSmoke.visible = true;
  moatMist.visible = true;
  three.toneMapping = tm;
  air?.dispose();
  air = pm.fromCubemap(cube.texture);
  scene.environment = air.texture;
  scene.environmentIntensity = m.street;
  scene.environmentRotation.y = 0;
}
export const shade = () => { three.shadowMap.needsUpdate = true; };

// ---- post-processing pipeline (GTAO alpha-hidden + Air rays + Bloom + Filmic Grade)
const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));
export const ao = new GTAOPass(scene, camera, 4, 4);
ao.updateGtaoMaterial({ radius: 0.36, distanceExponent: 1.5, thickness: 0.68, scale: 1.0, samples: 10 });
ao.blendIntensity = 0.76;
ao.enabled = !phone;
const baseOverrideHide = ao._overrideVisibility.bind(ao);
ao._overrideVisibility = () => {
  baseOverrideHide();
  scene.traverse(o => {
    if (o.isMesh && o.visible && (o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false;
      ao._visibilityCache.push(o);
    }
  });
};
composer.addPass(ao);

const rays = rich ? new Air(camera, sun, () => ao.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);
export const work = () => {
  moatWater.visible = false;
  brazierSmoke.visible = false;
  moatMist.visible = false;
  const out = bake(three, scene);
  moatWater.visible = true;
  brazierSmoke.visible = true;
  moatMist.visible = true;
  return out;
};

const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.4);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uNight: { value: 0 } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uNight; varying vec2 v;
    float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, v);
      vec2 q = v - .5;
      c.rgb *= 1. - dot(q, q) * mix(.28, .48, uNight);
      float g = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(g), c.rgb, mix(1.0, 0.90, uNight));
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
  three.setPixelRatio(ratio);
  three.setSize(w, h);
  composer.setPixelRatio(ratio);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = w > h ? 60 : 72;
  camera.updateProjectionMatrix();
}
addEventListener('resize', size);

export function draw(t) {
  time.value = t;
  for (const l of lamps) {
    if (l.baseIntensity > 0) {
      const fl = 1 + 0.07 * Math.sin(t * 5.8 + l.phase) + 0.04 * Math.sin(t * 12.9 + l.phase * 2.1);
      l.intensity = l.baseIntensity * fl;
    }
  }
  reflect();
  three.info.reset();
  camera.updateMatrixWorld();
  composer.render();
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
