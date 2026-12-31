// Materials, lighting (Day / Evening / Night), ritual basin planar mirror,
// animated volumetric incense smoke, floating dust motes, and post-processing for Temple Quarter.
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
import { WATER, BASIN } from './landmarks.js';
import { rich, phone, bounced, gain, dim, light, bake, Air } from './rich.js';
import { OPEN } from '../town-1910/materials.js';
import { dress, pass, relief as deep } from './surfaces.js';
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
  let q = 13;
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

// ---- custom vertex-tint, sky-occlusion, wind, GI probe, and Pass 1+ surface injection
function part(material, { wind = false, head = '', colour = '', normal = '', glow = false, skin = null, bare = 0 } = {}) {
  material.onBeforeCompile = s => {
    s.uniforms.uTime = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;\n#ifdef USE_INSTANCING\nattribute vec4 own;\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvTint = vec4(tint.rgb * ${TINT}, tint.a); vAt = uv;\n#ifdef USE_INSTANCING\nvTint.rgb *= own.rgb * ${TINT}; vTint.a *= own.a;\n#endif${wind ? `
        { float k = min(uv.y, 2.5), a = uTime * 1.25 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${wind}; }` : ''}`);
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

function plaster({ bare, dirty, under, core, soft = 0.1, skinName = 'plaster' }) {
  const f = x => x.toFixed(3), v = a => `vec3(${a.map(f)})`;
  return withSpots(scan('plaster', {
    skin: skinName, bare, bump: 0.45, rough: 0.93,
    head: `${NOISE} uniform sampler2D tBrick; float gHole = 0.0;`,
    colour: `vec2 pw = vAt; vec4 s1 = sp(pw / 8.8 + 0.13), s2 = sp(pw / 2.56 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
      float damp = exp(-max(0.0, pw.y - 0.3) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${f(bare)} - 1.42, px = max(fwidth(hole), 0.015);
      vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.12 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.95;
      vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${v(core)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${v(under)};
      float coat = smoothstep(-0.34, -0.34 + ${f(soft)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
      col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${f(dirty)} * vec3(0.4, 0.48, 0.66);
      float streak = 0.6 * sp(vec2(pw.x / 0.5, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.15, pw.y / 3.8)).b, run = smoothstep(0.7, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2); col *= 1.0 - clamp(smoothstep(0.0, 1.8, streak) * (0.2 + 0.7 * run), 0.0, 0.8) * ${f(dirty)} * vec3(0.5, 0.5, 0.54);
      float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${f(dirty)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); col *= 1.0 - 0.22 * exp(-pow((hole - 0.03) / 0.05, 2.0)); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`,
    normal: 'gHole'
  }), { tBrick: get('wall_col', true) });
}

const brick = () => withSpots(scan('brick', {
  skin: 'brick', bump: 0.72, rough: 0.92,
  head: `${NOISE} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`,
  colour: `vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.5 + 0.45 * k, 0.74, far); col *= mix(vec3(1.0), vec3(1.05, 0.99, 0.9), step(0.8, h21(id + 9.0)) * (1.0 - far)); col = mix(col, vec3(0.25, 0.245, 0.23), mix(joint * 0.6, 0.12, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.5); col *= 1.0 - 0.3 * damp * (0.8 + 0.3 * mid); col *= 0.96 + 0.07 * big; float bloom = smoothstep(0.7, 1.9, mid + 0.5 * big) * 0.22; col = mix(col, vec3(0.5, 0.5, 0.48), bloom); gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`,
  normal: 'gJoint'
}));

const fade = 'float fw = max(fwidth(vAt.x), fwidth(vAt.y));';
const weave = (n, dark) => `{ ${fade} vec2 q = vAt * ${n.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${dark.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(0.5 + dark / 2 + 0.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${n.toFixed(1)})); }`;
const both = { side: THREE.DoubleSide };

// ---- Procedural high-resolution botanical alpha-cutout textures & contact AO decal
function dilateAlphaRGB(ctx, w, h, passes = 3) {
  // Propagate opaque foliage RGB into transparent pixels so GPU mipmaps never bleed dark borders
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

const cypressTex = (() => {
  const N = 512, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  let q = 307;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);

  // Fine feathered Chinese cypress scale-needle frond (古柏细鳞叶云片) with deep pine shadow core & sunlit olive tips
  const drawNeedleTuft = (x, y, ang, len, sun) => {
    const steps = 12;
    for (let i = 0; i < steps; i++) {
      const f = i / steps;
      const px = x + Math.cos(ang) * len * f, py = y + Math.sin(ang) * len * f;
      const nlBase = (1 - f * 0.58) * len * 0.38;
      for (const side of [-1, -0.52, 0.52, 1]) {
        const na = ang + side * (0.28 + r() * 0.24);
        const nl = nlBase * (0.64 + r() * 0.56);
        const core = 0.34 + 0.58 * sun + 0.44 * f;
        const jitter = 0.72 + r() * 0.52;
        const k = core * jitter;
        const warmTip = f * sun * (0.6 + 0.6 * r());
        const R = Math.min(118, Math.round(24 * k + 26 * warmTip));
        const G = Math.min(142, Math.round(48 * k + 34 * warmTip));
        const B = Math.min(58, Math.round(20 * k + 6 * warmTip));
        ctx.strokeStyle = `rgb(${R},${G},${B})`;
        ctx.lineWidth = Math.max(0.85, 1.55 - f * 0.65);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl);
        ctx.stroke();
      }
    }
  };

  const drawFanlet = (x, y, ang, len, depth, sun = 0.40) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    if (depth === 0) {
      drawNeedleTuft(x, y, ang, len, sun);
      return;
    }
    ctx.strokeStyle = depth === 2 ? '#3d2a1c' : '#263118';
    ctx.lineWidth = depth === 2 ? 3.8 : 1.7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const branches = depth === 2 ? 15 : 8;
    for (let i = 1; i <= branches; i++) {
      const f = i / (branches + 0.2);
      const bx = x + (x2 - x) * f, by = y + (y2 - y) * f;
      const env = Math.sin(Math.pow(f, 0.72) * Math.PI * 0.94);
      const subLen = len * (depth === 2 ? 0.31 : 0.42) * (0.44 + 0.64 * env) * (0.78 + r() * 0.38);
      for (const s of [-1, 1]) {
        const subA = ang + s * (0.40 + (1 - f) * 0.26 + (r() - 0.5) * 0.16);
        drawFanlet(bx, by, subA, subLen, depth - 1, Math.min(1, sun * 0.52 + f * 0.64));
      }
    }
    drawFanlet(x2, y2, ang + (r() - 0.5) * 0.14, len * 0.28, depth - 1, Math.min(1, sun + 0.40));
  };

  drawFanlet(N * 0.5, N * 0.97, -Math.PI / 2 + 0.02, N * 0.80, 2, 0.26);
  drawFanlet(N * 0.5, N * 0.82, -Math.PI / 2 - 0.55, N * 0.38, 1, 0.22);
  drawFanlet(N * 0.5, N * 0.80, -Math.PI / 2 + 0.54, N * 0.38, 1, 0.22);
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
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    const shade = 0.78 + r() * 0.38;
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, `rgb(${Math.round(34 * shade)},${Math.round(64 * shade)},${Math.round(24 * shade)})`);
    g.addColorStop(0.55, `rgb(${Math.round(52 * shade)},${Math.round(92 * shade)},${Math.round(32 * shade)})`);
    g.addColorStop(1, `rgb(${Math.round(74 * shade)},${Math.round(112 * shade)},${Math.round(42 * shade)})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.32, -wid, len, 0);
    ctx.quadraticCurveTo(len * 0.32, wid, 0, 0);
    ctx.fill();
    // Crisp central leaf midrib vein
    ctx.strokeStyle = `rgba(${Math.round(96 * shade)},${Math.round(134 * shade)},${Math.round(56 * shade)},0.55)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(len * 0.88, 0);
    ctx.stroke();
    ctx.restore();
  };

  // Graceful jointed bamboo twig with clustered lanceolate leaves
  ctx.strokeStyle = '#3f5226';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(256, 496);
  ctx.quadraticCurveTo(248, 280, 258, 70);
  ctx.stroke();

  const nodes = [[254, 415], [250, 330], [252, 245], [255, 165], [258, 92]];
  nodes.forEach(([nx, ny], idx) => {
    for (const s of [-1, 1]) {
      const ba = -Math.PI / 2 + s * (0.48 + r() * 0.35);
      const bl = 75 + (4 - idx) * 14 + r() * 25;
      const ex = nx + Math.cos(ba) * bl, ey = ny + Math.sin(ba) * bl;
      ctx.strokeStyle = '#475e2b';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      const nLeaves = 4 + Math.floor(r() * 2);
      for (let k = 0; k < nLeaves; k++) {
        const f = 0.45 + 0.55 * (k / Math.max(1, nLeaves - 1));
        const lx = nx + (ex - nx) * f, ly = ny + (ey - ny) * f;
        const la = ba + (k - (nLeaves - 1) / 2) * 0.34 + (r() - 0.5) * 0.16;
        drawLeaf(lx, ly, la, 78 + r() * 48, 10 + r() * 4.5);
      }
    }
  });
  for (let k = -2; k <= 2; k++) drawLeaf(258, 74, -Math.PI / 2 + k * 0.32, 86 + r() * 34, 11);
  dilateAlphaRGB(ctx, N, N, 5);

  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
})();

const lotusTex = (() => {
  const N = 256, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  const cx = N / 2, cy = N / 2;
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, N * 0.5);
  g.addColorStop(0, '#a6ba66');
  g.addColorStop(0.12, '#648543');
  g.addColorStop(0.65, '#466a35');
  g.addColorStop(0.92, '#3a582b');
  g.addColorStop(1, '#594e2c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, N, N);
  // Radiating branching lotus leaf veins
  for (let i = 0; i < 22; i++) {
    const a = i / 22 * Math.PI * 2;
    ctx.strokeStyle = 'rgba(165,192,108,0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const mx = cx + Math.cos(a) * N * 0.33, my = cy + Math.sin(a) * N * 0.33;
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.lineWidth = 1.0;
    for (const s of [-0.14, 0.14]) {
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(cx + Math.cos(a + s) * N * 0.48, cy + Math.sin(a + s) * N * 0.48);
      ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = wide;
  t.needsUpdate = true;
  return t;
})();

const aoTex = (() => {
  const N = 128, cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (x + 0.5) / N * 2 - 1, dy = (y + 0.5) / N * 2 - 1;
    const r2 = Math.min(1, dx * dx + dy * dy);
    const a = Math.pow(1 - r2, 2.2);
    const i = (y * N + x) * 4;
    img.data[i] = 10; img.data[i + 1] = 8; img.data[i + 2] = 6; img.data[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.needsUpdate = true;
  return t;
})();

// ---- Procedural high-craft temple plaques (匾额), couplets (楹联), Qing beam painting (彩画), stele inscriptions & lotus petals
function makeCalligraphyMat(text, { w = 1024, h = 384, vertical = false, border = true } = {}) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  let q = text.charCodeAt(0) * 97 + w;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);

  // Aged dark lacquered timber base with subtle wood grain & weathering patina
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#120e0b');
  bg.addColorStop(0.5, '#1b1410');
  bg.addColorStop(1, '#140f0c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 180; i++) {
    ctx.strokeStyle = `rgba(${28 + Math.floor(r() * 20)},${20 + Math.floor(r() * 14)},${14 + Math.floor(r() * 10)},${0.10 + r() * 0.14})`;
    ctx.lineWidth = 1 + r() * 2.5;
    ctx.beginPath();
    if (vertical) { const x = r() * w; ctx.moveTo(x, 0); ctx.lineTo(x + (r() - 0.5) * 6, h); }
    else { const y = r() * h; ctx.moveTo(0, y); ctx.lineTo(w, y + (r() - 0.5) * 6); }
    ctx.stroke();
  }

  // Ornate antique-gold double border + corner key-fret (回纹)
  if (border) {
    const pad = Math.round(Math.min(w, h) * 0.075);
    ctx.strokeStyle = 'rgba(196,154,74,0.82)';
    ctx.lineWidth = Math.max(3, Math.round(Math.min(w, h) * 0.016));
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.strokeStyle = 'rgba(164,126,56,0.52)';
    ctx.lineWidth = Math.max(2, Math.round(Math.min(w, h) * 0.008));
    ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);
    const cs = Math.round(Math.min(w, h) * 0.085);
    for (const [cx, cy, sx, sy] of [[pad + 10, pad + 10, 1, 1], [w - pad - 10, pad + 10, -1, 1], [pad + 10, h - pad - 10, 1, -1], [w - pad - 10, h - pad - 10, -1, -1]]) {
      ctx.strokeStyle = 'rgba(196,154,74,0.72)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy + sy * cs); ctx.lineTo(cx + sx * cs, cy + sy * cs); ctx.lineTo(cx + sx * cs, cy);
      ctx.stroke();
    }
  }

  // Carved gilded traditional calligraphy with subtle bevel emboss & aged gold leaf variation
  const chars = [...text];
  const fontFam = '"Kaiti SC","STKaiti","Town Kai","Songti SC","Noto Serif CJK SC","AR PL UKai CN","SimSun",Georgia,serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (vertical) {
    const fs = Math.round(Math.min(w * 0.56, (h * 0.84) / chars.length));
    ctx.font = `600 ${fs}px ${fontFam}`;
    chars.forEach((ch, i) => {
      const y = h * (0.095 + (i + 0.5) * 0.81 / chars.length);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillText(ch, w * 0.5 + 2.5, y + 3.5);
      const gg = ctx.createLinearGradient(0, y - fs * 0.45, 0, y + fs * 0.45);
      gg.addColorStop(0, '#e2bf72'); gg.addColorStop(0.5, '#c89b44'); gg.addColorStop(1, '#9f7730');
      ctx.fillStyle = gg;
      ctx.fillText(ch, w * 0.5, y);
    });
  } else {
    const fs = Math.round(Math.min(h * 0.54, (w * 0.78) / chars.length));
    ctx.font = `700 ${fs}px ${fontFam}`;
    chars.forEach((ch, i) => {
      const x = w * (0.14 + (i + 0.5) * 0.72 / chars.length);
      ctx.fillStyle = 'rgba(0,0,0,0.72)';
      ctx.fillText(ch, x + 4, h * 0.53 + 5);
      const gg = ctx.createLinearGradient(x, h * 0.22, x, h * 0.80);
      gg.addColorStop(0, '#ebd08a'); gg.addColorStop(0.45, '#cfa24a'); gg.addColorStop(1, '#9c732c');
      ctx.fillStyle = gg;
      ctx.fillText(ch, x, h * 0.52);
    });
  }

  // Subtle weathered dust & age softening across the whole lacquer face
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = `rgba(38,32,26,${0.03 + r() * 0.06})`;
    ctx.beginPath();
    ctx.arc(r() * w, r() * h, 6 + r() * 26, 0, 6.283);
    ctx.fill();
  }

  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.needsUpdate = true;
  return plain({ map: t, roughness: 0.44, metalness: 0.28 });
}

const caihuaTex = (() => {
  // Weathered Ming/Qing Suzhou temple beam frieze (彩画: aged indigo-blue, malachite-green, muted vermilion & antique gold)
  const W = 512, H = 128, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#243448';
  ctx.fillRect(0, 0, W, H);
  // Top & bottom vermilion/gold framing bands
  ctx.fillStyle = '#5e241c'; ctx.fillRect(0, 0, W, 14); ctx.fillRect(0, H - 14, W, 14);
  ctx.fillStyle = '#b48d46'; ctx.fillRect(0, 14, W, 4); ctx.fillRect(0, H - 18, W, 4);
  // Alternating malachite-green & mineral-indigo Suzhou cartouche panels (苏式彩画包袱)
  for (let i = 0; i < 2; i++) {
    const x0 = i * 256;
    ctx.fillStyle = '#274d3f';
    ctx.fillRect(x0 + 18, 22, 220, H - 44);
    ctx.strokeStyle = '#c59d4e'; ctx.lineWidth = 3;
    ctx.strokeRect(x0 + 22, 26, 212, H - 52);
    // Central oval cloud medallion
    ctx.fillStyle = '#1f2e42';
    ctx.beginPath(); ctx.ellipse(x0 + 128, H / 2, 64, 30, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#caa252'; ctx.lineWidth = 2.4; ctx.stroke();
    // Subtle gold cloud-scroll motifs inside medallion
    ctx.strokeStyle = 'rgba(210,174,98,0.72)'; ctx.lineWidth = 2.0;
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(x0 + 128 + sx * 24, H / 2, 13, 0.3, Math.PI * 1.45);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x0 + 128, H / 2, 9, 0, 6.283); ctx.stroke();
    // Corner lotus scrolls
    for (const sx of [x0 + 44, x0 + 212]) {
      ctx.fillStyle = 'rgba(150,52,38,0.75)';
      ctx.beginPath(); ctx.arc(sx, H / 2, 11, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(202,162,82,0.72)'; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }
  // Age & smoke patina darkening so beams harmonize naturally with the 1910 weathered wood
  let q = 811;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(26,22,18,${0.06 + r() * 0.14})`;
    ctx.fillRect(r() * W, r() * H, 4 + r() * 24, 2 + r() * 14);
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.needsUpdate = true;
  return t;
})();

const steleFaceTex = (() => {
  // Weathered granite stele inscription tablet with engraved classical columns & subtle moss/lichen
  const W = 512, H = 1024, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  let q = 613;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#a39c8e'); g.addColorStop(0.6, '#968f82'); g.addColorStop(1, '#7a7569');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Subtle stone grain speckle
  for (let i = 0; i < 1400; i++) {
    const v = 90 + Math.floor(r() * 85);
    ctx.fillStyle = `rgba(${v},${v - 3},${v - 8},0.18)`;
    ctx.fillRect(r() * W, r() * H, 2 + r() * 6, 2 + r() * 6);
  }
  // Carved recessed inner border line
  ctx.strokeStyle = 'rgba(48,44,38,0.62)'; ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.strokeStyle = 'rgba(210,202,188,0.35)'; ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, W - 60, H - 60);

  // Engraved vertical classical stele calligraphy columns
  const cols = [
    '重修城隍廟碑記',
    '蓋聞城隍之神司一邑之陰騭',
    '護民生於未萌察善惡於無形',
    '本邑古廟建自前明歷歲既久',
    '棟宇傾頹丹青剝落鄉紳父老',
    '咸思鼎新乃鳩工庀材重修大殿',
    '並建鐘鼓二樓放生石池以昭誠敬',
    '工竣勒石用垂久遠是為記'
  ];
  ctx.font = '500 26px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  cols.forEach((line, ci) => {
    const x = W - 68 - ci * 52;
    const isTitle = ci === 0;
    const chars = [...line];
    chars.forEach((ch, ri) => {
      const y = (isTitle ? 95 : 88) + ri * (isTitle ? 54 : 50);
      if (y > H - 70) return;
      const wear = 0.35 + 0.55 * r();
      ctx.fillStyle = `rgba(38,35,30,${wear.toFixed(2)})`;
      ctx.fillText(ch, x, y);
      ctx.fillStyle = `rgba(212,205,192,${(wear * 0.35).toFixed(2)})`;
      ctx.fillText(ch, x + 1.2, y + 1.2);
    });
  });
  // Weathering rain streaks & subtle olive-grey lichen patches near base & edges
  for (let i = 0; i < 48; i++) {
    const lx = r() * W, ly = H * 0.45 + r() * H * 0.55;
    ctx.fillStyle = `rgba(${78 + Math.floor(r() * 25)},${88 + Math.floor(r() * 25)},${62 + Math.floor(r() * 18)},${0.08 + r() * 0.14})`;
    ctx.beginPath(); ctx.arc(lx, ly, 10 + r() * 34, 0, 6.283); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.needsUpdate = true;
  return t;
})();

const lotusFlowerTex = (() => {
  const W = 128, H = 256, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#d86684');
  g.addColorStop(0.28, '#ec9ab0');
  g.addColorStop(0.68, '#f7d8df');
  g.addColorStop(1, '#f4ebd4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(205,98,128,0.22)';
  ctx.lineWidth = 1.4;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(W / 2, H);
    ctx.quadraticCurveTo(W / 2 + i * 16, H * 0.45, W / 2 + i * 9, 8);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = false;
  t.anisotropy = wide;
  t.needsUpdate = true;
  return t;
})();

const sunDir = { value: new THREE.Vector3(-0.4, 0.7, 0.5).normalize() };
const foliage = (tex, { rough = 0.94, env = 0.14, spec = 0.10, wind = 0.016, cut = 0.34, sss = 0.34 } = {}) => {
  const m = part(new THREE.MeshPhysicalMaterial({
    map: tex, alphaTest: cut, roughness: rough, metalness: 0, specularIntensity: spec, envMapIntensity: env, ...both
  }), {
    wind,
    head: `${NOISE} uniform vec3 uSunDir;`,
    colour: `{
      vec3 Wf = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 vDir = normalize(-vViewPosition);
      vec3 sDir = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
      // Subtle 3D world-space botanical hue/value variation so canopies never look uniform green
      vec4 fv = sp(Wf.xz * 0.32 + vec2(Wf.y * 0.19, -Wf.y * 0.14));
      float trans = pow(clamp(dot(vDir, -sDir), 0.0, 1.0), 2.2) * ${sss.toFixed(2)};
      float sunTop = clamp(dot(normalize(vNormal), sDir) * 0.5 + 0.5, 0.0, 1.0);
      diffuseColor.rgb *= (0.82 + 0.28 * (1.0 - vAt.y));
      diffuseColor.rgb *= vec3(1.0 + 0.09 * fv.r, 1.0 + 0.06 * fv.g, 1.0 - 0.08 * fv.r);
      diffuseColor.rgb += diffuseColor.rgb * vec3(1.22, 1.28, 0.42) * (trans + 0.10 * sunTop * (1.0 - vAt.y));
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
  lime: plaster({ bare: -0.95, dirty: 0.75, under: [1.5, 1.4, 1.2], core: [0.9, 0.86, 0.78] }),
  limeOld: plaster({ bare: -0.1, dirty: 1, under: [1.6, 1.45, 1.2], core: [0.85, 0.8, 0.72] }),
  clay: plaster({ bare: -0.05, dirty: 0.9, under: [1.9, 1.5, 1.05], core: [0.95, 0.78, 0.58], soft: 0.25 }),
  templeWall: plaster({ bare: -0.35, dirty: 0.95, under: [1.45, 1.32, 1.15], core: [0.82, 0.76, 0.70], soft: 0.16, skinName: 'templeWall' }),
  brick: brick(),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.5, rough: 0.95 }),
  redwood: scan('timber', { skin: 'redwood', bump: 0.95, rough: 0.68, arm: !phone }),
  board: scan('board', { skin: 'board', bump: 0.6 }),
  stone: scan('stone', { skin: 'stone', bump: 1.25, arm: true }),
  mud: scan('mud', { bump: 1.1 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.85 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.86, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  bronze: scan('stone', { skin: 'bronze', bump: 0.65, rough: 0.46, metal: 0.72 }),
  iron: plain({ color: 0x2c2723, roughness: 0.52, metalness: 0.65 }),
  dark: plain({ color: 0x070504, roughness: 1 }),
  ash: plain({ color: 0xc2bdb2, roughness: 0.98, metalness: 0 }),
  paper: plain({ color: 0xa28e6c, emissive: 0xff9a48, emissiveIntensity: 0 }),
  lamp: plain({ color: 0xc4aa7a, emissive: 0xff9440, emissiveIntensity: 0 }),
  glow: plain({ color: 0xd8c8a8, emissive: 0xff9442, emissiveIntensity: 0.25, roughness: 0.78 }, { glow: true, colour: '{ float r = fract(vAt.x * 11.0); diffuseColor.rgb *= 0.82 + 0.25 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  ember: plain({ color: 0x601208, emissive: 0xff2a06, emissiveIntensity: 3.5, roughness: 0.6 }, { glow: true }),
  grass: plain({ color: 0xffffff, roughness: 0.84, envMapIntensity: 0.28, ...both }, { wind: 0.055 }),
  leaf: plain({ color: 0xffffff, roughness: 0.78, envMapIntensity: 0.28, ...both }, { wind: 0.04 }),
  cypress: foliage(cypressTex, { rough: 0.96, env: 0.12, spec: 0.08, wind: 0.016, cut: 0.32, sss: 0.36 }),
  bamboo: foliage(bambooTex, { rough: 0.86, env: 0.18, spec: 0.14, wind: 0.028, cut: 0.34, sss: 0.42 }),
  bambooCulm: plain({ color: 0xffffff, roughness: 0.42 }),
  lotus: plain({ map: lotusTex, roughness: 0.62, envMapIntensity: 0.35, ...both }),
  lotusFlower: plain({ map: lotusFlowerTex, roughness: 0.56, envMapIntensity: 0.25, ...both }, { wind: 0.012 }),
  plaqueHall: makeCalligraphyMat('殿大隍城', { w: 1024, h: 384 }),
  plaqueGate: makeCalligraphyMat('廟隍城', { w: 768, h: 320 }),
  coupletR: makeCalligraphyMat('做個好人心正身安魂夢穩', { w: 256, h: 1024, vertical: true }),
  coupletL: makeCalligraphyMat('行些善事天知地鑒鬼神欽', { w: 256, h: 1024, vertical: true }),
  caihua: plain({ map: caihuaTex, roughness: 0.78, metalness: 0.06 }),
  steleFace: plain({ map: steleFaceTex, roughness: 0.90, metalness: 0 }),
  ao: aoMat,
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.024, colour: weave(260, 0.8) }),
  pot: plain({ color: 0xffffff, roughness: 0.5 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.9;' }),
  straw: plain({ color: 0x957f58, ...both }, { colour: weave(55, 0.45) }),
  mat: plain({ color: 0x6f624c, ...both }, { colour: weave(22, 0.4) }),
  dye: plain({ color: 0xffffff, roughness: 0.08 })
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

// ---- volumetric animated incense smoke ribbons (strict zero-border radial fade + grazing fade, zero dark box edge!)
const smokeColor = { value: new THREE.Color(0xdcd8d0) };
const smokeAlpha = { value: 0.24 };

function makeSmokePlume(x, y, z, width, height, { alpha = 1.0, speed = 0.14, lean = 0.65 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: smokeColor, uAlpha: smokeAlpha, uMul: { value: alpha }, uSpeed: { value: speed }, uLean: { value: lean } },
    vertexShader: `
      uniform float uTime, uSpeed, uLean;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y;
        vec3 p = position;
        float spread = 0.34 + 1.12 * pow(uv.y, 0.85);
        p.x *= spread;
        float bend = uv.y * uv.y;
        p.x += uLean * bend + sin(uTime * 0.85 + uv.y * 4.2) * 0.18 * bend;
        p.z += cos(uTime * 0.72 + uv.y * 3.6) * 0.14 * bend;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vV = -mv.xyz;
        vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D spots; uniform float uTime, uAlpha, uMul, uSpeed; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * uSpeed;
        float w = abs(vUv.x - 0.5) * 2.0;
        // Strict geometric border & top/bottom fade to EXACT zero before any noise distortion
        float hardMask = smoothstep(0.95, 0.38, w) * smoothstep(0.0, 0.12, vH) * smoothstep(0.98, 0.28, vH);
        if (hardMask < 0.002) discard;
        // Fade grazing-angle cards seamlessly so crossed planes never draw a vertical line
        float fres = pow(abs(dot(normalize(vN), normalize(vV))), 0.65);
        vec2 p = vec2((vUv.x - 0.5) * 1.4, vUv.y * 2.1 - t);
        vec2 warp = (texture2D(spots, p * 0.35 + vec2(0.11, -t * 0.25)).rg - 0.5) * 0.42;
        float n1 = texture2D(spots, p * 0.45 + warp).r;
        float n2 = texture2D(spots, p * 0.95 - warp * 0.7 + vec2(0.37, 0.2)).g;
        float billow = n1 * 0.62 + n2 * 0.38;
        float core = smoothstep(0.86, 0.05, w + (billow - 0.5) * 0.36);
        float wisp = smoothstep(0.36, 0.78, billow);
        float a = hardMask * core * core * fres * wisp * uAlpha * uMul;
        if (a < 0.005) discard;
        gl_FragColor = vec4(uCol * (0.88 + 0.24 * billow), a);
      }`
  });
  for (let i = 0; i < 3; i++) {
    const geom = new THREE.PlaneGeometry(width, height, 8, 22);
    geom.translate(0, height / 2, 0);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.y = i * Math.PI / 3;
    g.add(mesh);
  }
  g.position.copy(world(x, y, z));
  scene.add(g);
  return g;
}

// Plume 1: Soft curling incense smoke rising from the courtyard burner at (0, -6.5, 2.02)
export const burnerSmoke = makeSmokePlume(0, -6.5, 2.02, 1.35, 3.8, { alpha: 0.95, speed: 0.14, lean: 0.55 });
// Plume 2: Ultra-delicate thin curl from the single lit incense stick inside the Main Hall at (0.02, 15.79, 2.90)
export const altarSmoke = makeSmokePlume(0.02, 15.79, 2.90, 0.32, 1.65, { alpha: 0.62, speed: 0.12, lean: 0.18 });

// ---- drifting atmospheric courtyard dust motes & warm ash specks
const dustColor = { value: new THREE.Color(0xfff1d6) };
const dustAlpha = { value: 0.28 };
export const dust = (() => {
  const count = phone ? 80 : 240;
  const pos = new Float32Array(count * 3), phase = new Float32Array(count);
  let q = 77;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    const inHall = i < count * 0.35;
    const x = inHall ? (r() - 0.5) * 16 : (r() - 0.5) * 32;
    const y = inHall ? 9.5 + r() * 9.5 : -20 + r() * 26;
    const z = inHall ? 1.5 + r() * 4.2 : 0.4 + r() * 6.5;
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
        p.x += sin(uTime * 0.35 + aPhase) * 0.35;
        p.y += mod(uTime * 0.12 + aPhase, 3.0) * 0.25 - 0.35;
        p.z += cos(uTime * 0.28 + aPhase * 1.3) * 0.35;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(24.0 / max(-mv.z, 1.0), 1.5, 5.5);
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.4 + aPhase * 3.0);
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

// ---- lighting & three full moods: Day, Evening, Night (32_temple_night!)
const sun = new THREE.DirectionalLight(0xffffff, 1);
const MIDDLE = world(0, -2, 0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 34, bottom: -34, near: 1, far: 140 });
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = phone ? 0.04 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [-28, -32, 42], sun: 0xffe8c4, power: 4.5, air: 0.96, exposure: 1.10,
    fog: [0xb9c7d2, 0.0046], glow: 0.35, ember: 2.6, lamp: 0, paper: 0, lamps: 0.5,
    turn: 1.15, street: 1.40, back: 0.88, bloom: 0.055, murk: [0.032, 0.056, 0.044],
    smoke: [0xe6e0d4, 0.22], dust: [0xfff2d8, 0.22], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-48, -16, 16], sun: 0xff9f60, power: 2.4, air: 0.72, exposure: 1.04,
    fog: [0x7e7072, 0.0085], glow: 3.4, ember: 4.8, lamp: 2.0, paper: 0.14, lamps: 7.2,
    turn: -0.9, street: 1.3, back: 0.72, bloom: 0.15, murk: [0.020, 0.028, 0.026],
    smoke: [0xdcc2aa, 0.26], dust: [0xffcfa0, 0.26], nightTint: 0
  },
  night: {
    sky: 'evening', from: [26, -34, 34], sun: 0x7ba4dc, power: 1.15, air: 0.24, exposure: 0.94,
    fog: [0x121926, 0.0155], glow: 4.2, ember: 7.8, lamp: 1.8, paper: 0.08, lamps: 8.5,
    turn: 2.2, street: 0.42, back: 0.10, bloom: 0.24, murk: [0.008, 0.014, 0.020],
    smoke: [0x8aa4c2, 0.30], dust: [0x90b2d6, 0.15], nightTint: 1
  }
};
if (rich) {
  Object.assign(MOODS.day, { sun: 0xffe8c2, power: 6.4, exposure: 1.05, inside: 2.1, fog: [0xb9c7d2, 0.0036], back: 0.96, air: 0.96, street: 1.02, gain: 1.65, rays: 0.00062, bloom: 0.062 });
  Object.assign(MOODS.evening, { sun: 0xffb278, power: 3.2, inside: 1.35, exposure: 1.04, back: 0.42, air: 0.42, street: 1.0, gain: 0.9, fog: [0x4c4856, 0.0064], glow: 1.8, lamp: 1.6, lamps: 8.5, rays: 0.0040, bloom: 0.13 });
  Object.assign(MOODS.night, { sun: 0x82ace4, power: 1.35, inside: 1.35, exposure: 0.96, back: 0.07, air: 0.18, street: 0.36, gain: 0.55, fog: [0x0f1622, 0.0135], glow: 2.8, ember: 8.5, lamps: 9.0, rays: 0.0032, bloom: 0.24 });
}

export const lamps = [];
export function lampAt(x, y, z, far = 9, k = 1, { color = 0xffa458, shadow = false, nightOnly = false, hall = false } = {}) {
  if (lamps.length >= (phone ? 4 : 9)) return;
  const l = new THREE.PointLight(color, 0, far, 1.55);
  l.position.copy(world(x, y, z));
  l.k = k;
  l.baseIntensity = 0;
  l.nightOnly = nightOnly;
  l.hall = hall;
  l.phase = lamps.length * 1.9;
  if (rich && shadow) {
    l.castShadow = true;
    l.shadow.mapSize.setScalar(512);
    l.shadow.camera.near = 0.35;
    l.shadow.bias = -0.004;
    l.shadow.normalBias = 0.03;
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
  M.ember.emissiveIntensity = m.ember;
  M.lamp.emissiveIntensity = m.lamp;
  M.paper.emissiveIntensity = m.paper;
  smokeColor.value.set(m.smoke[0]);
  smokeAlpha.value = m.smoke[1];
  dustColor.value.set(m.dust[0]);
  dustAlpha.value = m.dust[1];
  for (const l of lamps) {
    // At night, keep the Main Hall deeply dark except for the eerie tiny red incense ember (32_temple_night!)
    const hallScale = (name === 'night' && l.hall) ? 0.14 : 1.0;
    l.baseIntensity = (l.nightOnly && name === 'day') ? 0 : m.lamps * l.k * hallScale;
    l.intensity = l.baseIntensity;
  }
  water.material.uniforms.murk.value.set(...m.murk);
  water.material.uniforms.uSunCol.value.set(m.sun);
  water.material.uniforms.uSunPow.value = name === 'night' ? 0.25 : name === 'evening' ? 0.65 : 1.0;
  koiGroup.children.forEach(k => { k.material.uniforms.uDim.value = name === 'night' ? 0.28 : name === 'evening' ? 0.68 : 1.0; });
  gradePass.uniforms.uNight.value = m.nightTint;
  shade();
  // Capture street-level IBL bounce from center of the courtyard
  eye.position.copy(world(0, -10.0, 2.8));
  const tm = three.toneMapping;
  three.toneMapping = THREE.NoToneMapping;
  water.visible = false;
  koiGroup.visible = false;
  burnerSmoke.visible = false;
  altarSmoke.visible = false;
  eye.update(three, scene);
  water.visible = true;
  koiGroup.visible = true;
  burnerSmoke.visible = true;
  altarSmoke.visible = true;
  three.toneMapping = tm;
  air?.dispose();
  air = pm.fromCubemap(cube.texture);
  scene.environment = air.texture;
  scene.environmentIntensity = m.street;
  scene.environmentRotation.y = 0;
}
export const shade = () => { three.shadowMap.needsUpdate = true; };

// ---- planar reflection water in the courtyard ritual basin (放生池) with shallow-to-deep absorption & sun sparkles
const pond = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0 });
const below = new THREE.PerspectiveCamera();
const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000);
three.clippingPlanes = [cut];

const bw = BASIN.x1 - BASIN.x0 + 0.2, bd = BASIN.y1 - BASIN.y0 + 0.2;
const bcy = (BASIN.y0 + BASIN.y1) / 2;
export const water = new THREE.Mesh(
  new THREE.PlaneGeometry(bw, bd),
  new THREE.ShaderMaterial({
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      tMirror: { value: pond.texture }, at: { value: new THREE.Matrix4() },
      uTime: time, spots: { value: spots }, murk: { value: new THREE.Color() },
      uSunDir: sunDir, uSunCol: { value: new THREE.Color(0xffe8c4) }, uSunPow: { value: 1.0 },
      uBasin: { value: new THREE.Vector4(BASIN.x0, BASIN.x1, -BASIN.y1, -BASIN.y0) }
    },
    fog: true,
    vertexShader: 'uniform mat4 at; varying vec4 vM; varying vec3 vW; varying float vFogDepth; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = at * w; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `uniform sampler2D tMirror, spots; uniform float uTime, uSunPow; uniform vec3 murk, uSunDir, uSunCol, fogColor; uniform float fogDensity; uniform vec4 uBasin; varying vec4 vM; varying vec3 vW; varying float vFogDepth;
      vec2 slope(vec2 p) {
        return (texture2D(spots, p / 2.4 + vec2(uTime * 0.011, uTime * 0.004)).rg
          + texture2D(spots, p / 1.0 - vec2(uTime * 0.018, -uTime * 0.009)).ba - 1.0)
          + 0.48 * (texture2D(spots, p / 0.36 + vec2(uTime * 0.026, -uTime * 0.014)).rb - 0.5);
      }
      void main() {
        vec3 v = normalize(cameraPosition - vW); float d = length(cameraPosition - vW);
        vec2 n = slope(vW.xz) * mix(0.062, 0.024, smoothstep(3.0, 26.0, d));
        vec3 N = normalize(vec3(n.x, 1.0, n.y));
        float f = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(N, v)), 4.2);
        vec2 q = vM.xy / vM.w + n * vec2(0.30, 0.65) / (1.0 + d * 0.12);
        vec3 m = min(texture2D(tMirror, q).rgb, vec3(5.5));
        // Shallow-to-deep basin color absorption: warmer mossy stone undertone near basin walls -> deeper jade-teal center
        float edgeD = min(min(vW.x - uBasin.x, uBasin.y - vW.x), min(vW.z - uBasin.z, uBasin.w - vW.z));
        float shallow = 1.0 - smoothstep(0.05, 0.95, edgeD);
        float texVar = 1.0 + 0.42 * (texture2D(spots, vW.xz / 3.8).r - 0.5);
        vec3 deepCol = murk * vec3(0.85, 1.15, 1.08) * texVar * 1.45;
        vec3 shallowCol = murk * vec3(1.55, 1.65, 1.05) * texVar * 1.55;
        vec3 bodyCol = mix(deepCol, shallowCol, shallow * 0.72);
        // Subtle sun specular sparkle on animated micro-ripples
        vec3 h = normalize(uSunDir + v);
        float spec = pow(max(0.0, dot(N, h)), 140.0) * 1.35 * uSunPow;
        vec3 c = mix(bodyCol, m, clamp(f * 1.24 + 0.18, 0.0, 1.0)) + uSunCol * spec;
        gl_FragColor = vec4(mix(c, fogColor, 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth)), 1.0);
      }`
  })
);
water.rotation.x = -Math.PI / 2;
water.position.copy(world(0, bcy, WATER));
scene.add(water);

// ---- Animated Koi Fish (锦鲤) gliding calmly beneath the ritual basin surface
const koiGroup = new THREE.Group();
const koiSpecs = [
  { cx: -3.55, cy: bcy - 0.15, rx: 1.35, ry: 1.15, speed: 0.24, ph: 0.4, len: 0.34, colA: 0xe64a1c, colB: 0xf4ece0 },
  { cx: -3.85, cy: bcy + 0.25, rx: 1.15, ry: 0.92, speed: -0.20, ph: 2.6, len: 0.29, colA: 0xf08c1e, colB: 0xd93814 },
  { cx: -3.15, cy: bcy + 0.05, rx: 0.95, ry: 1.05, speed: 0.18, ph: 4.4, len: 0.26, colA: 0xf2e8da, colB: 0xd83214 },
  { cx: 3.55, cy: bcy + 0.10, rx: 1.32, ry: 1.12, speed: -0.22, ph: 1.1, len: 0.33, colA: 0xe8501c, colB: 0xf4e8d8 },
  { cx: 3.90, cy: bcy - 0.22, rx: 1.05, ry: 0.96, speed: 0.19, ph: 3.7, len: 0.28, colA: 0xf2a024, colB: 0xe04a18 },
  { cx: 3.18, cy: bcy + 0.30, rx: 0.92, ry: 0.88, speed: 0.25, ph: 5.2, len: 0.25, colA: 0xf5efe2, colB: 0xd43818 }
];
const koiGeom = (() => {
  // Sculpted streamlined fish body + forked tail silhouette along local -Z (head at +0.5, tail at -0.5)
  const g = new THREE.PlaneGeometry(0.11, 1.0, 4, 14);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i); // -0.5 (tail) to +0.5 (nose)
    const u = z + 0.5;   // 0 at tail, 1 at nose
    let w = 0.08;
    if (u < 0.24) w = 0.18 + 0.72 * (1 - u / 0.24);        // flared tail fin
    else if (u < 0.78) w = 0.22 + 0.92 * Math.sin((u - 0.24) / 0.54 * Math.PI * 0.85); // rounded body
    else w = 0.86 * Math.sqrt(Math.max(0.01, 1 - Math.pow((u - 0.78) / 0.22, 2)));     // tapered nose
    p.setX(i, p.getX(i) * w);
  }
  p.needsUpdate = true;
  return g;
})();
for (const sp of koiSpecs) {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uTime: time, uPhase: { value: sp.ph * 2.1 }, uDim: { value: 1.0 },
      uColA: { value: new THREE.Color(sp.colA) }, uColB: { value: new THREE.Color(sp.colB) }
    },
    vertexShader: `
      uniform float uTime, uPhase; varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float tail = smoothstep(0.35, -0.5, p.z);
        p.x += sin(uTime * 6.2 + uPhase - p.z * 7.5) * 0.048 * tail;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uColA, uColB; uniform float uDim, uPhase; varying vec2 vUv;
      void main() {
        float u = vUv.y;
        float patchMask = smoothstep(0.42, 0.58, sin(u * 14.0 + uPhase) * 0.5 + 0.5);
        vec3 col = mix(uColA, uColB, patchMask * 0.65);
        // Subtle water depth attenuation + soft translucent edges so koi read naturally submerged
        float body = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.92, u);
        float edge = 1.0 - pow(abs(vUv.x - 0.5) * 2.0, 2.2);
        float a = clamp(body * edge * 0.66, 0.0, 0.68);
        if (a < 0.02) discard;
        gl_FragColor = vec4(col * uDim * 0.82, a);
      }`
  });
  const m = new THREE.Mesh(koiGeom, mat);
  m.scale.set(sp.len * 1.15, 1, sp.len);
  m.userData = sp;
  m.renderOrder = 3;
  koiGroup.add(m);
}
scene.add(koiGroup);

export const state = { mirror: 1, frame: 0 };
function reflect() {
  if (camera.position.y < WATER) return;
  camera.updateMatrixWorld();
  const m = camera.matrixWorld.elements, h = 2 * WATER;
  below.position.set(m[12], h - m[13], m[14]);
  below.up.set(m[4], -m[5], m[6]);
  below.lookAt(m[12] - m[8], h - (m[13] - m[9]), m[14] - m[10]);
  below.projectionMatrix.copy(camera.projectionMatrix);
  below.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  below.updateMatrixWorld();
  water.material.uniforms.at.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
  const tm = three.toneMapping;
  water.visible = false;
  koiGroup.visible = false;
  cut.constant = -WATER;
  three.toneMapping = THREE.NoToneMapping;
  three.setRenderTarget(pond);
  three.clear();
  deep.value = 0;
  three.render(scene, below);
  deep.value = 1;
  three.setRenderTarget(null);
  three.toneMapping = tm;
  cut.constant = 1000;
  water.visible = true;
  koiGroup.visible = true;
}

const box = new THREE.Box3(
  world(BASIN.x0 - 0.5, BASIN.y1 + 0.5, WATER - 0.1),
  world(BASIN.x1 + 0.5, BASIN.y0 - 0.5, WATER + 0.1)
);
const cone = new THREE.Frustum(), pv = new THREE.Matrix4();

// ---- post-processing pipeline
const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
composer.addPass(new RenderPass(scene, camera));
export const ao = new GTAOPass(scene, camera, 4, 4);
ao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.5, thickness: 0.65, scale: 1.0, samples: 10 });
ao.blendIntensity = 0.78;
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
  koiGroup.visible = false;
  const out = bake(three, scene, water);
  koiGroup.visible = true;
  return out;
};

const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.45);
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
      c.rgb *= 1. - dot(q, q) * mix(.30, .48, uNight);
      float g = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(g), c.rgb, mix(1.13, 0.96, uNight));
      c.rgb = mix(c.rgb, c.rgb * vec3(0.86, 0.94, 1.12), uNight * 0.25 * (1.0 - smoothstep(0.35, 0.85, g)));
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .40);
      c.rgb += (r(gl_FragCoord.xy) - .5) * .014;
      gl_FragColor = c;
    }`
});
composer.addPass(gradePass);

let ratio = Math.min(devicePixelRatio, phone ? 1.5 : 2);
export function size() {
  const w = innerWidth, h = innerHeight, k = phone ? 0.4 : rich ? 0.85 : 0.6;
  three.setPixelRatio(ratio);
  three.setSize(w, h);
  composer.setPixelRatio(ratio);
  composer.setSize(w, h);
  pond.setSize(Math.round(w * ratio * k), Math.round(h * ratio * k));
  camera.aspect = w / h;
  camera.fov = w > h ? 62 : 74;
  camera.updateProjectionMatrix();
}
addEventListener('resize', size);

let used = 0;
export function draw(t, far) {
  time.value = t;
  // Animate swimming koi along calm figure-8 / elliptical pond loops
  for (const m of koiGroup.children) {
    const s = m.userData;
    const a = t * s.speed + s.ph;
    const px = s.cx + Math.cos(a) * s.rx;
    const py = s.cy + Math.sin(a) * s.ry + 0.16 * Math.sin(a * 2.0);
    const vx = -Math.sin(a) * s.rx * s.speed;
    const vy = (Math.cos(a) * s.ry + 0.32 * Math.cos(a * 2.0)) * s.speed;
    const wPos = world(px, py, WATER + 0.008);
    m.position.copy(wPos);
    m.rotation.y = Math.atan2(vx, -vy);
  }
  // Subtle organic flicker on warm lanterns/candles in evening & night
  if (mood && mood !== 'day') {
    for (const l of lamps) {
      if (l.baseIntensity > 0) {
        const fl = 1 + 0.06 * Math.sin(t * 5.7 + l.phase) + 0.04 * Math.sin(t * 11.3 + l.phase * 2.1);
        l.intensity = l.baseIntensity * fl;
      }
    }
  }
  if (rich && mood) {
    used += (dim(camera.position) - used) * (still ? 1 : 0.04);
    three.toneMappingExposure = MOODS[mood].exposure * (1 + ((MOODS[mood].inside || 1) - 1) * used);
  }
  three.info.reset();
  camera.updateMatrixWorld();
  cone.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  if (state.mirror && state.frame++ % state.mirror === 0 && cone.intersectsBox(box)) {
    far(true); reflect(); far(false);
  }
  composer.render();
}

let heavy = 0;
export function lighter() {
  heavy++;
  if (rays?.enabled) rays.enabled = false;
  else if (ao.enabled) ao.enabled = false;
  else if (state.mirror < 2) state.mirror = 2;
  else if (ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.82); size(); }
  else state.mirror = Math.min(4, state.mirror + 1);
  return heavy;
}

/** what ../town-1910 needs to know of this quarter's materials and light */
export const inner = { time, spots, get, wide, bounced, sun, MOODS, ao };
