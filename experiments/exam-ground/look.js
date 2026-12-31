// Materials, procedural civic plaques (龙门 / 明远楼 / 至公堂 / 天-荒字号), brazier paper smoke,
// AgX + GTAO (alpha-hidden) + Air rays post-processing, and Day / Evening / Night moods for Quarter 5: Exam Ground.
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
  let q = 43;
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

const plaster = ({ bare = 0.72, dirty = 0.65, under = [2.2, 2.0, 1.7], core = [0.65, 0.45, 0.32], soft = 0.14, skinName = 'lime' } = {}) => withSpots(
  scan('plaster', {
    bump: 1.35, rough: 0.92, skin: skinName, bare,
    head: `${NOISE} uniform vec3 uUnder, uCore;`,
    colour: `{ vec4 a = sp(vAt * 0.14), b = sp(vAt * 0.5 + 3.1), d = sp(vAt * 0.045 + 7.2);
      float wet = exp(-max(0.0, vAt.y) / 0.80) * ${dirty.toFixed(2)}, hole = smoothstep(${bare.toFixed(2)}, ${(bare + 0.55).toFixed(2)}, a.r + 0.45 * b.g + wet * 0.45 - smoothstep(0.6, 4.2, vAt.y) * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb, uCore * (0.7 + 0.4 * b.b), hole * 0.85);
      diffuseColor.rgb *= mix(1.0, 0.58 + 0.15 * b.r, wet * (1.0 - 0.35 * hole));
      diffuseColor.rgb *= 1.0 - smoothstep(0.3, 1.5, a.g + b.r * 0.6) * ${soft.toFixed(2)} - smoothstep(0.5, 2.0, d.r) * 0.10; }`
  }), { uUnder: new THREE.Vector3(...under), uCore: new THREE.Vector3(...core) }
);

const brick = () => withSpots(scan('brick', {
  bump: 1.35, rough: 0.93, skin: 'brick', extra: { map: get('wall_col', true) },
  head: NOISE,
  colour: `{ vec4 a = sp(vAt * 0.11 + 1.3), b = sp(vAt * 0.42 + 4.7);
    diffuseColor.rgb *= 1.0 - exp(-max(0.0, vAt.y) / 0.80) * 0.34;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.74, 0.82, 0.62), smoothstep(0.45, 1.6, a.b + b.g * 0.5) * exp(-max(0.0, vAt.y) / 2.2) * 0.40);
    diffuseColor.rgb *= 0.90 + 0.22 * a.r; }`
}));

const weave = (k, d) => `{ float fw = max(fwidth(vAt.x), fwidth(vAt.y)) * ${k}.0; diffuseColor.rgb *= mix(1.0 - ${d} * (0.5 + 0.5 * sin(vAt.x * ${k}.0) * sin(vAt.y * ${k}.0)), 1.0, smoothstep(0.5, 1.5, fw)); }`;

function dilateAlphaRGB(ctx, W, H, passes = 5) {
  const img = ctx.getImageData(0, 0, W, H), d = img.data, copy = new Uint8ClampedArray(d);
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

// ---- Cypress & Bamboo Procedural Frond Cutout Textures (with RGB dilation)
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
  const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); let q = 733;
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
      for (let k = 0; k < 4; k++) { const f = 0.45 + 0.55 * (k / 3); drawLeaf(nx + (ex - nx) * f, ny + (ey - ny) * f, ba + (k - 1.5) * 0.34, 78 + r() * 44, 10 + r() * 4); }
    }
  }
  dilateAlphaRGB(ctx, N, N, 5);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Procedural Civic Plaques (ink-slate wood + aged ivory carved lettering, ZERO red lacquer or gold!)
function makeCivicPlaque(chars, { w = 768, h = 280, fs = 132, seed = 601 } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d'); let q = seed;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#22282d'); g.addColorStop(0.5, '#191e22'); g.addColorStop(1, '#121619');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(110,126,134,${0.03 + r() * 0.06})`;
    ctx.fillRect(0, r() * h, w, 1 + r() * 2);
  }
  ctx.strokeStyle = 'rgba(182,188,176,0.58)'; ctx.lineWidth = 6; ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.strokeStyle = 'rgba(104,126,132,0.50)'; ctx.lineWidth = 2; ctx.strokeRect(26, 26, w - 52, h - 52);
  ctx.font = `700 ${fs}px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  chars.forEach((ch, i) => {
    const x = chars.length === 2 ? w * (i === 0 ? 0.34 : 0.66) : w * (0.24 + i * 0.26);
    const y = h * 0.53;
    ctx.fillStyle = 'rgba(6,8,10,0.85)'; ctx.fillText(ch, x + 3, y + 3);
    ctx.fillStyle = '#e0d9c6'; ctx.fillText(ch, x, y);
  });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

const ROW_CHARS = ['天', '地', '玄', '黄', '宇', '宙', '洪', '荒'];
function makeRowSign(ch, seed) {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); let q = seed;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#d4ccb8'; ctx.fillRect(0, 0, N, N);
  for (let i = 0; i < 240; i++) { ctx.fillStyle = `rgba(90,82,66,${0.05 + r() * 0.12})`; ctx.fillRect(r() * N, r() * N, 4 + r() * 14, 3 + r() * 12); }
  ctx.strokeStyle = '#262420'; ctx.lineWidth = 8; ctx.strokeRect(12, 12, N - 24, N - 24);
  ctx.fillStyle = '#1b1a18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 132px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",serif';
  ctx.fillText(ch, N * 0.5, N * 0.44);
  ctx.font = '600 40px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",serif';
  ctx.fillText('字 號', N * 0.5, N * 0.80);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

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
const foliageMat = (tex, { rough = 0.92, wind = 0.022, cut = 0.34, sss = 0.34 } = {}) => {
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
  lime: plaster({ bare: 0.74, dirty: 0.65, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.54, dirty: 0.85, skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.65 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  bronze: scan('stone', { skin: 'bronze', bump: 0.65, rough: 0.52, metal: 0.68 }),
  iron: plain({ color: 0x2c2e32, roughness: 0.54, metalness: 0.72 }),
  dark: plain({ color: 0x060504, roughness: 1 }),
  ash: plain({ color: 0xb6b2a8, roughness: 0.98, metalness: 0 }),
  ember: plain({ color: 0x641206, emissive: 0xff3e0a, emissiveIntensity: 3.6, roughness: 0.6 }, { glow: true }),
  glow: plain({ color: 0xffe6b8, emissive: 0xff9a3c, emissiveIntensity: 0.6, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  oiledPaper: plain({ color: 0xcab892, emissive: 0xff9c44, emissiveIntensity: 0.05, roughness: 0.84 }),
  paper: plain({ color: 0xefe9da, roughness: 0.92, ...both }),
  dragonPlaque: plain({ map: makeCivicPlaque(['門', '龍'], { w: 640, h: 260, fs: 132, seed: 601 }), roughness: 0.72 }),
  mingyuanPlaque: plain({ map: makeCivicPlaque(['樓', '遠', '明'], { w: 768, h: 280, fs: 126, seed: 602 }), roughness: 0.72 }),
  hallPlaque: plain({ map: makeCivicPlaque(['堂', '公', '至'], { w: 840, h: 280, fs: 128, seed: 603 }), roughness: 0.72 }),
  cypress: foliageMat(cypressTex, { rough: 0.92, wind: 0.020, cut: 0.34, sss: 0.32 }),
  foliage: foliageMat(cypressTex, { rough: 0.92, wind: 0.020, cut: 0.34, sss: 0.32 }),
  bamboo: foliageMat(bambooTex, { rough: 0.88, wind: 0.030, cut: 0.34, sss: 0.36 }),
  bambooCulm: plain({ color: 0xffffff, roughness: 0.46 }),
  grass: plain({ color: 0x7b8652, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.055 }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.026, colour: weave(220, 0.86) }),
  pot: plain({ color: 0xffffff, roughness: 0.48 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.9;' }),
  ao: aoMat
};
ROW_CHARS.forEach((ch, i) => { M[`rowSign${i}`] = plain({ map: makeRowSign(ch, 700 + i * 17), roughness: 0.88 }); });

export const ready = () => Promise.all(waiting);

export function shape(m) {
  const g = new THREE.BufferGeometry();
  const a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm));
  a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true);
  g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1));
  g.computeBoundingSphere();
  return g;
}

// ---- Thin curling burned-paper smoke rising from the Clerks' Hall brazier (#40)
const smokeColor = { value: new THREE.Color(0xd8d4cc) };
const smokeAlpha = { value: 0.24 };
export const paperSmoke = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: smokeColor, uAlpha: smokeAlpha },
    vertexShader: `uniform float uTime; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y; vec3 p = position; p.x *= 0.30 + 0.85 * pow(uv.y, 0.82);
        vec4 w = modelMatrix * vec4(p, 1.0); float bend = uv.y * uv.y;
        w.x += 0.14 * bend + sin(uTime * 0.9 + uv.y * 4.2) * 0.08 * bend;
        vec4 mv = viewMatrix * w; vV = -mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * 0.13, w = abs(vUv.x - 0.5) * 2.0;
        float hm = smoothstep(0.95, 0.38, w) * smoothstep(0.0, 0.12, vH) * smoothstep(0.98, 0.28, vH);
        if (hm < 0.005) discard;
        float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 0.75);
        vec2 warp = (texture2D(spots, vec2(vUv.x * 1.4, vH * 1.2 - t * 1.4)).rg - 0.5) * 0.32;
        float n1 = texture2D(spots, vec2(vUv.x * 1.9 + warp.x, vH * 2.0 - t * 2.2 + warp.y)).r;
        float a = hm * edge * smoothstep(0.28, 0.84, n1) * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  for (let i = 0; i < 3; i++) {
    const plane = new THREE.PlaneGeometry(0.42, 2.2, 4, 14); plane.translate(0, 1.1, 0);
    const m = new THREE.Mesh(plane, mat);
    m.position.copy(world(2.35, 20.50, 0.80)); m.rotation.y = i * Math.PI / 3; m.renderOrder = 4;
    g.add(m);
  }
  scene.add(g);
  return g;
})();

// ---- Lighting & Three Moods: Crisp Autumn Day, Golden Evening, Haunting Moonlit Night (#37 exam_row!)
const sun = new THREE.DirectionalLight(0xffffff, 1);
const MIDDLE = world(0, -1.0, 2.0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 140 });
sun.shadow.bias = -0.0003; sun.shadow.normalBias = phone ? 0.045 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [32, -26, 38], sun: 0xffe8c6, power: 4.2, air: 0.92, exposure: 1.04,
    fog: [0xb8c3cc, 0.0065], glow: 0.45, paper: 0.04, ember: 2.2, lamps: 0.6,
    turn: 1.30, street: 1.18, back: 0.82, bloom: 0.055, smoke: [0xdcd8d0, 0.18], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-44, -20, 16], sun: 0xff9a58, power: 2.4, air: 0.60, exposure: 1.02,
    fog: [0x58505e, 0.0125], glow: 3.8, paper: 1.5, ember: 5.5, lamps: 7.2,
    turn: -0.75, street: 1.00, back: 0.50, bloom: 0.15, smoke: [0xdcc6b4, 0.24], nightTint: 0.25
  },
  night: {
    sky: 'evening', from: [24, -30, 34], sun: 0x7ba6e0, power: 1.10, air: 0.20, exposure: 0.98,
    fog: [0x0b121e, 0.0185], glow: 5.8, paper: 2.2, ember: 8.5, lamps: 10.5,
    turn: -0.90, street: 0.34, back: 0.032, bloom: 0.26, smoke: [0x9eb6d2, 0.28], nightTint: 1.0
  }
};
if (rich) {
  Object.assign(MOODS.day, { power: 5.4, exposure: 1.00, fog: [0xb8c4ce, 0.0056], back: 0.86, air: 0.92, street: 0.96, gain: 1.45, rays: 0.0005, bloom: 0.06 });
  Object.assign(MOODS.evening, { power: 3.0, exposure: 1.02, fog: [0x4c4654, 0.0110], back: 0.42, air: 0.42, street: 0.90, gain: 0.9, rays: 0.0034, bloom: 0.14 });
  Object.assign(MOODS.night, { power: 1.30, exposure: 0.98, fog: [0x0a101c, 0.0175], back: 0.030, air: 0.18, street: 0.32, gain: 0.55, rays: 0.0024, bloom: 0.28 });
}

export const lamps = [];
export function lampAt(x, y, z, far = 12, k = 1, { color = 0xff9840, shadow = false, always = false } = {}) {
  if (lamps.length >= (phone ? 4 : 9)) return;
  const l = new THREE.PointLight(color, 0, far, 1.6);
  l.position.copy(world(x, y, z));
  l.k = k; l.baseIntensity = 0; l.always = always; l.phase = lamps.length * 1.8;
  if (rich && shadow) {
    l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.camera.near = 0.2;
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
  gain.value = m.gain || 1;
  scene.background = s.t; scene.environment = s.env;
  scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air;
  scene.backgroundRotation.y = scene.environmentRotation.y = m.turn;
  scene.fog = new THREE.FogExp2(...m.fog);
  sun.position.copy(MIDDLE).add(world(...m.from));
  sunDir.value.copy(sun.position).sub(MIDDLE).normalize();
  sun.color.set(m.sun); sun.intensity = m.power;
  three.toneMappingExposure = m.exposure; bloom.strength = m.bloom;
  M.glow.emissiveIntensity = m.glow; M.oiledPaper.emissiveIntensity = m.paper; M.ember.emissiveIntensity = m.ember;
  smokeColor.value.set(m.smoke[0]); smokeAlpha.value = m.smoke[1];
  for (const l of lamps) {
    l.baseIntensity = (name === 'day' && !l.always) ? 0 : m.lamps * l.k;
    l.intensity = l.baseIntensity;
  }
  gradePass.uniforms.uNight.value = m.nightTint;
  shade();
  eye.position.copy(world(0, -8.0, 4.5));
  const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping;
  paperSmoke.visible = false;
  eye.update(three, scene);
  paperSmoke.visible = true;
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
    if (o.isMesh && o.visible && (o.material?.transparent || o.material?.alphaTest > 0)) { o.visible = false; ao._visibilityCache.push(o); }
  });
};
composer.addPass(ao);

const rays = rich ? new Air(camera, sun, () => ao.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);
export const work = () => { paperSmoke.visible = false; const out = bake(three, scene); paperSmoke.visible = true; return out; };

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
