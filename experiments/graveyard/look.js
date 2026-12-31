// Materials, procedural PBR textures, drifting volumetric hillside ground mist,
// curling incense smoke, AgX + GTAO post-processing, and Day / Evening / Night moods for Quarter 9: Graveyard.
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
import { hillZ } from './grave-kit.js';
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
export const camera = new THREE.PerspectiveCamera(62, 1, 0.08, 280);
export const plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2;
scene.add(plan);

const time = { value: 0 }, TINT = (255 / 160).toFixed(4);

// ---- procedural 4-channel seamless value-noise texture (spots)
const spots = (() => {
  const n = 256, d = new Uint8Array(n * n * 4);
  let q = 29;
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
    map: get(`${name}_col`, true), normalMap: get(`${name}_nor`), normalScale: new THREE.Vector2(bump, -bump),
    roughness: arm ? 1 : rough, metalness: metal,
    ...(arm ? { aoMap: get(`${name}_arm`), roughnessMap: get(`${name}_arm`) } : {}), ...extra
  }), o);
const plain = (o, more) => part(new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o }), more);

function plaster({ bare, dirty, under, core, soft = 0.1, skinName = 'clay' }) {
  const f = x => x.toFixed(3), v = a => `vec3(${a.map(f)})`;
  return withSpots(scan('plaster', {
    skin: skinName, bare, bump: 0.50, rough: 0.94,
    head: `${NOISE} uniform sampler2D tBrick; float gHole = 0.0;`,
    colour: `vec2 pw = vAt; vec4 s1 = sp(pw / 8.2 + 0.13), s2 = sp(pw / 2.4 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
      float damp = exp(-max(0.0, pw.y - 0.28) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${f(bare)} - 1.42, px = max(fwidth(hole), 0.015);
      vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.10 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.94;
      vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${v(core)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${v(under)};
      float coat = smoothstep(-0.34, -0.34 + ${f(soft)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
      col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${f(dirty)} * vec3(0.4, 0.48, 0.66);
      float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${f(dirty)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`,
    normal: 'gHole'
  }), { tBrick: get('wall_col', true) });
}

const brick = () => withSpots(scan('brick', {
  skin: 'brick', bump: 0.78, rough: 0.94,
  head: `${NOISE} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`,
  colour: `vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.48 + 0.42 * k, 0.72, far); col = mix(col, vec3(0.24, 0.24, 0.22), mix(joint * 0.65, 0.14, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.55); col *= 1.0 - 0.34 * damp * (0.8 + 0.3 * mid); col *= 0.95 + 0.08 * big; gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`,
  normal: 'gJoint'
}));

const fade = 'float fw = max(fwidth(vAt.x), fwidth(vAt.y));';
const weave = (n, dark) => `{ ${fade} vec2 q = vAt * ${n.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${dark.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(0.5 + dark / 2 + 0.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${n.toFixed(1)})); }`;
const both = { side: THREE.DoubleSide };

function dilateAlphaRGB(ctx, w, h, passes = 5) {
  const img = ctx.getImageData(0, 0, w, h);
  let cur = new Uint8ClampedArray(img.data), next = new Uint8ClampedArray(img.data);
  for (let p = 0; p < passes; p++) {
    next.set(cur);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = (y * w + x) * 4;
        if (cur[i + 3] > 20) continue;
        let r = 0, g = 0, b = 0, cnt = 0;
        for (const off of [-4, 4, -w * 4, w * 4, -w * 4 - 4, -w * 4 + 4, w * 4 - 4, w * 4 + 4]) {
          const j = i + off;
          if (cur[j + 3] > 20) { r += cur[j]; g += cur[j + 1]; b += cur[j + 2]; cnt++; }
        }
        if (cnt) { next[i] = r / cnt; next[i + 1] = g / cnt; next[i + 2] = b / cnt; }
      }
    }
    const tmp = cur; cur = next; next = tmp;
  }
  img.data.set(cur);
  ctx.putImageData(img, 0, 0);
}

// ---- Procedural Chinese Mountain Pine Needle Spray (古松针叶云片, 512x512 + RGB dilation)
const pineTex = (() => {
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 409;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);

  const drawRosette = (cx, cy, rad, sun) => {
    const needles = 26;
    for (let i = 0; i < needles; i++) {
      const a = (i / needles) * 6.283 + (r() - 0.5) * 0.22;
      const len = rad * (0.68 + r() * 0.52);
      const k = (0.34 + 0.58 * sun) * (0.76 + r() * 0.48);
      const R = Math.min(96, Math.round(22 * k + 18 * sun));
      const G = Math.min(124, Math.round(48 * k + 24 * sun));
      const B = Math.min(64, Math.round(26 * k + 10 * sun));
      ctx.strokeStyle = `rgb(${R},${G},${B})`;
      ctx.lineWidth = 1.05 + r() * 0.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.stroke();
    }
  };

  const drawTwig = (x, y, ang, len, depth, sun = 0.35) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    ctx.strokeStyle = depth === 2 ? '#3a2b1e' : '#2d281c';
    ctx.lineWidth = depth === 2 ? 4.2 : 2.0;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
    if (depth === 0) {
      drawRosette(x2, y2, len * 0.68, sun);
      drawRosette((x + x2) * 0.5, (y + y2) * 0.5, len * 0.52, sun * 0.85);
      return;
    }
    const n = depth === 2 ? 10 : 6;
    for (let i = 1; i <= n; i++) {
      const f = i / (n + 0.2), bx = x + (x2 - x) * f, by = y + (y2 - y) * f;
      const env = Math.sin(Math.pow(f, 0.72) * Math.PI * 0.94);
      const subL = len * (depth === 2 ? 0.34 : 0.44) * (0.45 + 0.62 * env) * (0.8 + r() * 0.36);
      for (const s of [-1, 1]) {
        drawTwig(bx, by, ang + s * (0.44 + (1 - f) * 0.26 + (r() - 0.5) * 0.16), subL, depth - 1, Math.min(1, sun * 0.5 + f * 0.66));
      }
    }
    drawRosette(x2, y2, len * 0.22, Math.min(1, sun + 0.35));
  };

  drawTwig(N * 0.5, N * 0.96, -Math.PI / 2, N * 0.78, 2, 0.25);
  drawTwig(N * 0.5, N * 0.82, -Math.PI / 2 - 0.56, N * 0.40, 1, 0.22);
  drawTwig(N * 0.5, N * 0.80, -Math.PI / 2 + 0.56, N * 0.40, 1, 0.22);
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
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 521;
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

// ---- Procedural Graveyard Stone Plaques, Epitaphs, Torn Window Paper & Thatch Roof
const gatePlaqueTex = (() => {
  const W = 768, H = 256, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  let q = 701;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#aba79a'); g.addColorStop(1, '#8c887c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1200; i++) {
    const v = 96 + Math.floor(r() * 68);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},0.20)`;
    ctx.fillRect(r() * W, r() * H, 2 + r() * 6, 2 + r() * 5);
  }
  ctx.strokeStyle = 'rgba(28,26,22,0.78)'; ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = 'rgba(210,206,194,0.42)'; ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.font = '700 132px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['冢', '義'].forEach((ch, i) => {
    const x = W * (i === 0 ? 0.34 : 0.66), y = H * 0.53;
    ctx.fillStyle = 'rgba(20,19,16,0.92)'; ctx.fillText(ch, x, y);
    ctx.fillStyle = 'rgba(220,215,204,0.38)'; ctx.fillText(ch, x + 2, y + 2);
  });
  for (let i = 0; i < 36; i++) {
    ctx.fillStyle = `rgba(74,84,58,${0.08 + r() * 0.14})`;
    ctx.beginPath(); ctx.arc(r() * W, r() * H, 8 + r() * 28, 0, 6.283); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

function makeTombstoneTex(cols, { w = 512, h = 1024, seed = 809, cracked = true } = {}) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  let q = seed;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#969286'); g.addColorStop(0.65, '#868276'); g.addColorStop(1, '#666359');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) {
    const v = 76 + Math.floor(r() * 82);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},0.20)`;
    ctx.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5);
  }
  ctx.strokeStyle = 'rgba(42,40,36,0.58)'; ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  cols.forEach(([text, xFrac, fs, alpha]) => {
    ctx.font = `600 ${fs}px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif`;
    const chars = [...text];
    chars.forEach((ch, i) => {
      const y = h * (0.14 + (i + 0.5) * 0.72 / Math.max(1, chars.length));
      const wA = alpha * (0.65 + 0.35 * r());
      ctx.fillStyle = `rgba(34,32,28,${wA.toFixed(2)})`;
      ctx.fillText(ch, w * xFrac, y);
      ctx.fillStyle = `rgba(195,190,178,${(wA * 0.30).toFixed(2)})`;
      ctx.fillText(ch, w * xFrac + 1.5, y + 1.5);
    });
  });
  if (cracked) {
    ctx.strokeStyle = 'rgba(30,28,24,0.55)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    let cx = w * 0.78, cy = h * 0.14;
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 10; s++) { cx -= 14 + r() * 24; cy += 22 + r() * 34; ctx.lineTo(cx, cy); }
    ctx.stroke();
  }
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(${72 + Math.floor(r() * 24)},${84 + Math.floor(r() * 22)},${56 + Math.floor(r() * 18)},${0.10 + r() * 0.16})`;
    ctx.beginPath(); ctx.arc(r() * w, h * 0.35 + r() * h * 0.65, 10 + r() * 34, 0, 6.283); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
}

const richTombFaceTex = makeTombstoneTex([
  ['光緒二十四年立', 0.80, 28, 0.62],
  ['清故顯考沈公諱仁德府君之墓', 0.50, 48, 0.82],
  ['孝男承業敬立', 0.20, 28, 0.62]
], { w: 512, h: 1024, seed: 809, cracked: true });

const poorTombFaceTex = makeTombstoneTex([
  ['先祖之墓', 0.50, 44, 0.42]
], { w: 256, h: 512, seed: 823, cracked: true });

const tornPaperTex = (() => {
  // Yellowed aged mulberry window paper with ragged torn dark rips (#60 keeper_hut!)
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 919;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#c4b692';
  ctx.fillRect(0, 0, N, N);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(120,104,76,${0.05 + r() * 0.12})`;
    ctx.fillRect(r() * N, r() * N, 4 + r() * 24, 2 + r() * 14);
  }
  // Cut out 3 jagged torn holes so the dark unlit room behind shows straight through!
  ctx.globalCompositeOperation = 'destination-out';
  const holes = [[165, 295, 58, 72], [358, 175, 44, 56], [330, 380, 36, 48]];
  for (const [hx, hy, rx, ry] of holes) {
    ctx.beginPath();
    for (let i = 0; i <= 16; i++) {
      const a = i / 16 * 6.283, rad = 0.72 + r() * 0.55;
      const px = hx + Math.cos(a) * rx * rad, py = hy + Math.sin(a) * ry * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

const thatchTex = (() => {
  // Dense layered weathered straw thatch roof with horizontal shadow tiers & muted moss
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 337;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#5c4e38';
  ctx.fillRect(0, 0, N, N);
  // Horizontal overlapping thatch bundle courses
  for (let row = 0; row < 8; row++) {
    const y0 = row * (N / 8);
    ctx.fillStyle = 'rgba(22,18,12,0.45)';
    ctx.fillRect(0, y0, N, 10);
    for (let i = 0; i < 420; i++) {
      const sx = r() * N, sh = 0.65 + r() * 0.65;
      ctx.strokeStyle = `rgb(${Math.round(115 * sh)},${Math.round(96 * sh)},${Math.round(64 * sh)})`;
      ctx.lineWidth = 1.2 + r() * 2.0;
      ctx.beginPath();
      ctx.moveTo(sx, y0 + r() * 14);
      ctx.lineTo(sx + (r() - 0.5) * 14, y0 + N / 8 + r() * 16);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(68,82,46,${0.08 + r() * 0.14})`;
    ctx.beginPath(); ctx.arc(r() * N, r() * N, 12 + r() * 34, 0, 6.283); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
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

const sunDir = { value: new THREE.Vector3(-0.4, 0.7, 0.5).normalize() };
const foliage = (tex, { rough = 0.94, env = 0.14, spec = 0.08, wind = 0.018, cut = 0.32, sss = 0.34 } = {}) => {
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
      diffuseColor.rgb *= (0.82 + 0.28 * (1.0 - vAt.y));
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
  earthGround: scan('mud', { skin: 'earthGround', bump: 1.2, rough: 0.94 }),
  clay: plaster({ bare: -0.05, dirty: 0.95, under: [1.85, 1.48, 1.02], core: [0.90, 0.74, 0.54], soft: 0.24, skinName: 'clay' }),
  brick: brick(),
  timber: scan('timber', { skin: 'timber', bump: 1.15, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.55, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.65 }),
  stone: scan('stone', { skin: 'stone', bump: 1.30, arm: true }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  bronze: scan('stone', { skin: 'bronze', bump: 0.65, rough: 0.52, metal: 0.68 }),
  iron: plain({ color: 0x2c2723, roughness: 0.56, metalness: 0.65 }),
  dark: plain({ color: 0x060504, roughness: 1 }),
  ash: plain({ color: 0xc0bbb0, roughness: 0.98, metalness: 0 }),
  thatch: plain({ map: thatchTex, roughness: 0.96, metalness: 0, ...both }),
  tornPaper: plain({ map: tornPaperTex, alphaTest: 0.35, roughness: 0.92, ...both }),
  gatePlaque: plain({ map: gatePlaqueTex, roughness: 0.90, metalness: 0 }),
  richTombFace: plain({ map: richTombFaceTex, roughness: 0.90, metalness: 0 }),
  poorTombFace: plain({ map: poorTombFaceTex, roughness: 0.92, metalness: 0 }),
  whitePaper: plain({ color: 0xffffff, roughness: 0.92, ...both }, { wind: 0.012 }),
  whiteLamp: plain({ color: 0xe8e4d8, emissive: 0xdce4ee, emissiveIntensity: 0.15, roughness: 0.82 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  glow: plain({ color: 0xffe4b0, emissive: 0xff9838, emissiveIntensity: 0.8, roughness: 0.72 }, { glow: true }),
  ember: plain({ color: 0x601208, emissive: 0xff3608, emissiveIntensity: 3.8, roughness: 0.6 }, { glow: true }),
  grass: plain({ color: 0x9b8e68, roughness: 0.88, envMapIntensity: 0.22, ...both }, { wind: 0.068 }),
  pine: foliage(pineTex, { rough: 0.96, env: 0.12, spec: 0.06, wind: 0.020, cut: 0.32, sss: 0.30 }),
  bamboo: foliage(bambooTex, { rough: 0.88, env: 0.16, spec: 0.12, wind: 0.030, cut: 0.34, sss: 0.36 }),
  bambooCulm: plain({ color: 0xffffff, roughness: 0.46 }),
  ao: aoMat,
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.032, colour: weave(220, 0.86) }),
  pot: plain({ color: 0xffffff, roughness: 0.52 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.9;' }),
  straw: plain({ color: 0x907b54, ...both }, { colour: weave(55, 0.48) })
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

// ---- Drifting low-lying volumetric hillside ground mist (#56 grave_night!)
const mistColor = { value: new THREE.Color(0xc8d4df) };
const mistAlpha = { value: 0.045 };
export const mistGroup = (() => {
  const g = new THREE.Group();
  const layers = [
    { h: 0.20, scale: 1.0, speed: 0.012, dir: [1.0, 0.35], mul: 1.0 },
    { h: 0.46, scale: 0.80, speed: 0.009, dir: [0.85, -0.45], mul: 0.68 },
    { h: 0.78, scale: 0.64, speed: 0.007, dir: [0.65, 0.60], mul: 0.42 }
  ];
  for (const ly of layers) {
    const geom = new THREE.PlaneGeometry(36, 38, 28, 28);
    geom.rotateX(-Math.PI / 2);
    const p = geom.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const wx = p.getX(i), wz = p.getZ(i); // Three.js z = -planY
      const py = -wz;
      p.setY(i, hillZ(wx, py) + ly.h);
    }
    p.needsUpdate = true;
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: {
        uTime: time, spots: { value: spots }, uCol: mistColor, uAlpha: mistAlpha,
        uMul: { value: ly.mul }, uScale: { value: ly.scale }, uSpeed: { value: ly.speed },
        uDir: { value: new THREE.Vector2(...ly.dir) }
      },
      vertexShader: `
        varying vec2 vUv; varying vec3 vW, vV;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          vec4 mv = viewMatrix * w;
          vV = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D spots; uniform float uTime, uAlpha, uMul, uScale, uSpeed; uniform vec3 uCol; uniform vec2 uDir;
        varying vec2 vUv; varying vec3 vW, vV;
        void main() {
          // Strict zero-border radial fade so mist sheets NEVER show rectangular edges
          vec2 q = (vUv - 0.5) * 2.0;
          float edge = smoothstep(1.0, 0.34, length(q));
          if (edge < 0.004) discard;
          // Fade out smoothly very close to camera so walking through mist never clips harshly
          float nearFade = smoothstep(1.8, 5.8, length(vV));
          vec2 p = vW.xz * 0.055 * uScale;
          vec2 t1 = uDir * (uTime * uSpeed);
          vec2 warp = (texture2D(spots, p * 0.8 + t1).rg - 0.5) * 0.32;
          float n1 = texture2D(spots, p * 1.1 - t1 * 0.7 + warp).r;
          float n2 = texture2D(spots, p * 2.3 + t1 * 1.2 - warp * 0.6).g;
          float cloud = smoothstep(0.34, 0.82, n1 * 0.62 + n2 * 0.38);
          float a = edge * nearFade * cloud * uAlpha * uMul;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uCol * (0.90 + 0.18 * cloud), a);
        }`
    });
    const m = new THREE.Mesh(geom, mat);
    m.renderOrder = 3;
    g.add(m);
  }
  scene.add(g);
  return g;
})();

// ---- Thin curling incense smoke rising from the Swept Nameless Grave
const smokeColor = { value: new THREE.Color(0xdcd8d0) };
const smokeAlpha = { value: 0.24 };
export const graveSmoke = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: smokeColor, uAlpha: smokeAlpha },
    vertexShader: `
      uniform float uTime; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y;
        vec3 p = position;
        p.x *= 0.28 + 0.85 * pow(uv.y, 0.82);
        vec4 w = modelMatrix * vec4(p, 1.0);
        float bend = uv.y * uv.y;
        w.x += 0.22 * bend + sin(uTime * 0.9 + uv.y * 4.2) * 0.10 * bend;
        w.z += -0.10 * bend + cos(uTime * 0.7 + uv.y * 3.5) * 0.08 * bend;
        vec4 mv = viewMatrix * w;
        vV = -mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * 0.13;
        float w = abs(vUv.x - 0.5) * 2.0;
        float hardMask = smoothstep(0.95, 0.38, w) * smoothstep(0.0, 0.12, vH) * smoothstep(0.98, 0.28, vH);
        if (hardMask < 0.002) discard;
        float fres = pow(abs(dot(normalize(vN), normalize(vV))), 0.65);
        vec2 p = vec2((vUv.x - 0.5) * 1.4, vUv.y * 2.1 - t);
        vec2 warp = (texture2D(spots, p * 0.35 + vec2(0.11, -t * 0.25)).rg - 0.5) * 0.42;
        float billow = texture2D(spots, p * 0.45 + warp).r * 0.62 + texture2D(spots, p * 0.95 - warp * 0.7).g * 0.38;
        float core = smoothstep(0.86, 0.05, w + (billow - 0.5) * 0.36);
        float a = hardMask * core * core * fres * smoothstep(0.36, 0.78, billow) * uAlpha;
        if (a < 0.005) discard;
        gl_FragColor = vec4(uCol * (0.88 + 0.24 * billow), a);
      }`
  });
  for (let i = 0; i < 3; i++) {
    const geom = new THREE.PlaneGeometry(0.46, 2.2, 6, 18);
    geom.translate(0, 1.1, 0);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.y = i * Math.PI / 3;
    g.add(mesh);
  }
  g.position.copy(world(0.30, -2.12, hillZ(0, -1.2) + 0.72));
  scene.add(g);
  return g;
})();

// ---- Drifting ash & mist specks across the graveyard
const dustColor = { value: new THREE.Color(0xe6e4da) };
const dustAlpha = { value: 0.22 };
export const dust = (() => {
  const count = phone ? 80 : 220;
  const pos = new Float32Array(count * 3), phase = new Float32Array(count);
  let q = 113;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    const x = (r() - 0.5) * 30, y = (r() - 0.5) * 34;
    const z = hillZ(x, y) + 0.35 + r() * 4.5;
    const w = world(x, y, z);
    pos.set([w.x, w.y, w.z], i * 3);
    phase[i] = r() * 6.283;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, uCol: dustColor, uAlpha: dustAlpha },
    vertexShader: `
      attribute float aPhase; uniform float uTime; varying float vTwinkle;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.38 + aPhase) * 0.45;
        p.y += mod(uTime * 0.14 + aPhase, 3.0) * 0.22 - 0.30;
        p.z += cos(uTime * 0.30 + aPhase * 1.3) * 0.45;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(22.0 / max(-mv.z, 1.0), 1.4, 5.0);
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.3 + aPhase * 3.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uCol; uniform float uAlpha; varying float vTwinkle;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.15, d) * uAlpha * vTwinkle;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  const pts = new THREE.Points(g, m);
  scene.add(pts);
  return pts;
})();

// ---- Lighting & three distinct moods: Pale Autumn Day, Haunting Evening, Moonlit Ground-Mist Night (#56!)
const sun = new THREE.DirectionalLight(0xffffff, 1);
const MIDDLE = world(0, 0, 1.0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 });
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = phone ? 0.04 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [32, -26, 36], sun: 0xf4e3c8, power: 4.0, air: 0.92, exposure: 1.06,
    fog: [0xb4bec6, 0.0080], glow: 1.2, whiteLamp: 0.08, ember: 2.8, lamps: 1.8,
    turn: 1.35, street: 1.22, back: 0.78, bloom: 0.055,
    mist: [0xc8d2da, 0.045], smoke: [0xe2ded4, 0.24], dust: [0xf2ece0, 0.16], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-46, -18, 15], sun: 0xff9d64, power: 2.3, air: 0.62, exposure: 1.02,
    fog: [0x58505c, 0.0140], glow: 4.2, whiteLamp: 1.35, ember: 5.2, lamps: 6.8,
    turn: -0.75, street: 1.02, back: 0.52, bloom: 0.15,
    mist: [0x928a94, 0.13], smoke: [0xdcc6b2, 0.28], dust: [0xffd8b2, 0.22], nightTint: 0.25
  },
  night: {
    sky: 'evening', from: [24, -30, 34], sun: 0x7ba6e0, power: 1.15, air: 0.20, exposure: 0.98,
    fog: [0x0c1320, 0.0225], glow: 6.2, whiteLamp: 1.75, ember: 8.5, lamps: 10.5,
    turn: -0.85, street: 0.34, back: 0.032, bloom: 0.26,
    mist: [0x6e88a6, 0.24], smoke: [0x9eb6d2, 0.34], dust: [0x98b6d8, 0.16], nightTint: 1.0
  }
};
if (rich) {
  Object.assign(MOODS.day, { power: 5.4, exposure: 1.02, fog: [0xb4c0ca, 0.0068], back: 0.86, air: 0.92, street: 0.98, gain: 1.5, rays: 0.00055, bloom: 0.06 });
  Object.assign(MOODS.evening, { power: 3.0, exposure: 1.02, fog: [0x4c4654, 0.0125], back: 0.42, air: 0.42, street: 0.92, gain: 0.9, rays: 0.0038, bloom: 0.14 });
  Object.assign(MOODS.night, { power: 1.35, exposure: 0.98, fog: [0x0b121e, 0.021], back: 0.030, air: 0.18, street: 0.32, gain: 0.55, rays: 0.0028, bloom: 0.28 });
}

export const lamps = [];
export function lampAt(x, y, z, far = 9, k = 1, { color = 0xff9a42, shadow = false, always = false } = {}) {
  if (lamps.length >= (phone ? 3 : 6)) return;
  const l = new THREE.PointLight(color, 0, far, 1.65);
  l.position.copy(world(x, y, z));
  l.k = k; l.baseIntensity = 0; l.always = always; l.phase = lamps.length * 2.1;
  if (rich && shadow) {
    l.castShadow = true;
    l.shadow.mapSize.setScalar(512);
    l.shadow.camera.near = 0.2;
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
  scene.background = s.t;
  scene.environment = s.env;
  scene.backgroundIntensity = m.back;
  scene.environmentIntensity = m.air;
  scene.backgroundRotation.y = scene.environmentRotation.y = m.turn;
  scene.fog = new THREE.FogExp2(...m.fog);
  sun.position.copy(MIDDLE).add(world(...m.from));
  sunDir.value.copy(sun.position).sub(MIDDLE).normalize();
  sun.color.set(m.sun);
  sun.intensity = m.power;
  three.toneMappingExposure = m.exposure;
  bloom.strength = m.bloom;
  M.glow.emissiveIntensity = m.glow;
  M.whiteLamp.emissiveIntensity = m.whiteLamp;
  M.ember.emissiveIntensity = m.ember;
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
  // Capture hillside IBL bounce from center of graveyard
  eye.position.copy(world(0, -4.0, 3.2));
  const tm = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  mistGroup.visible = false;
  graveSmoke.visible = false;
  eye.update(three, scene);
  mistGroup.visible = true;
  graveSmoke.visible = true;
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
ao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.5, thickness: 0.65, scale: 1.0, samples: 10 });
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
  mistGroup.visible = false;
  graveSmoke.visible = false;
  const out = bake(three, scene);
  mistGroup.visible = true;
  graveSmoke.visible = true;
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
      c.rgb *= 1. - dot(q, q) * mix(.30, .52, uNight);
      float g = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(g), c.rgb, mix(0.98, 0.88, uNight));
      c.rgb = mix(c.rgb, c.rgb * vec3(0.84, 0.94, 1.14), uNight * 0.28 * (1.0 - smoothstep(0.32, 0.82, g)));
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .38);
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
  camera.fov = w > h ? 62 : 74;
  camera.updateProjectionMatrix();
}
addEventListener('resize', size);

export function draw(t) {
  time.value = t;
  for (const l of lamps) {
    if (l.baseIntensity > 0) {
      const fl = 1 + 0.08 * Math.sin(t * 6.3 + l.phase) + 0.05 * Math.sin(t * 13.7 + l.phase * 2.3);
      l.intensity = l.baseIntensity * fl;
    }
  }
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
