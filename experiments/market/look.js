// Materials, procedural plain white folk masks (#28), Tea House plaque (茶楼), copper tea kettles & kettleSteam (#30),
// AgX + GTAO (alpha/steam-hidden) + Air rays, and Day / Evening / Night moods for Quarter 3: Market Square & Tea House.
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
import { KETTLE_STEAM_POS } from './landmarks.js';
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
export const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 260);
export const plan = new THREE.Group();
plan.rotation.x = -Math.PI / 2;
scene.add(plan);

const time = { value: 0 }, TINT = (255 / 160).toFixed(4);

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

function dilateAlphaRGB(ctx, N, passes = 10) {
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

// ---- Canon #28 Plain Blank White Children's Folk Mask Texture (hollow dark eye slits, sculpted nose shadow!)
const maskWhiteTex = (() => {
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, N, N);
  ctx.save();
  ctx.beginPath(); ctx.ellipse(128, 128, 92, 114, 0, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createRadialGradient(116, 108, 16, 128, 128, 116);
  g.addColorStop(0.0, '#f3efe5');
  g.addColorStop(0.70, '#ded7c8');
  g.addColorStop(1.0, '#aca496');
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  // Subtle hollow eye & mouth slits (plain & blank white per #28!)
  ctx.fillStyle = '#181614';
  ctx.beginPath(); ctx.ellipse(90, 108, 16, 8, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(166, 108, 16, 8, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(120,112,98,0.42)';
  ctx.beginPath(); ctx.moveTo(128, 112); ctx.lineTo(118, 148); ctx.lineTo(138, 148); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#24201c';
  ctx.beginPath(); ctx.ellipse(128, 178, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  dilateAlphaRGB(ctx, N, 8);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = wide; t.needsUpdate = true;
  return t;
})();

// ---- Tea House Signboard (茶 楼) — weathered dark timber & ivory
const teaPlaqueTex = (() => {
  const w = 640, h = 256, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d'); let q = 307;
  const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296);
  ctx.fillStyle = '#201e1c'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(8,8,8,${0.08 + r() * 0.14})`;
    ctx.fillRect(0, r() * h, w, 1 + r() * 2.5);
  }
  ctx.strokeStyle = '#9c927d'; ctx.lineWidth = 7; ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.font = '700 132px "Town Kai","Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['樓', '茶'].forEach((ch, i) => {
    const x = w * (i === 0 ? 0.34 : 0.66), y = h * 0.53;
    ctx.fillStyle = 'rgba(4,4,4,0.88)'; ctx.fillText(ch, x + 3, y + 3);
    ctx.fillStyle = '#e0d6be'; ctx.fillText(ch, x, y);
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

const weave = (f, d) => `{ float w = sin(vAt.x * ${f}.0) * sin(vAt.y * ${f}.0); diffuseColor.rgb *= ${d} + ${(1 - d).toFixed(2)} * (0.5 + 0.5 * w); }`;

export const M = {
  stone: scan('stone', { skin: 'stone', bump: 1.05, arm: true }),
  brick: brick(),
  lime: plaster({ bare: 0.90, dirty: 0.62, skinName: 'lime' }),
  limeOld: plaster({ bare: 0.78, dirty: 0.80, skinName: 'lime' }),
  mud: scan('mud', { skin: 'mud', bump: 1.0, rough: 0.94 }),
  timber: scan('timber', { skin: 'timber', bump: 1.08, arm: !phone }),
  redwood: scan('timber', { skin: 'timber', bump: 1.05, arm: !phone }),
  bark: scan('timber', { skin: 'bark', bump: 1.45, rough: 0.96 }),
  board: scan('board', { skin: 'board', bump: 0.68 }),
  tile: scan('tile', { skin: 'tile', bump: 0.92, rough: 0.88 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.88, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  iron: plain({ color: 0x2a2c30, roughness: 0.46, metalness: 0.76 }),
  copper: plain({ color: 0xd07c44, roughness: 0.34, metalness: 0.82 }),
  brass: plain({ color: 0xcba652, roughness: 0.38, metalness: 0.80 }),
  dark: plain({ color: 0x050504, roughness: 1 }),
  ember: plain({ color: 0x5c1005, emissive: 0xff3b08, emissiveIntensity: 3.4, roughness: 0.6 }, { glow: true }),
  glow: plain({ color: 0xffe4b2, emissive: 0xff9434, emissiveIntensity: 0.6, roughness: 0.72 }, { glow: true, colour: '{ float r = fract(vAt.x * 10.0); diffuseColor.rgb *= 0.86 + 0.22 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  oiledPaper: plain({ color: 0xcab892, emissive: 0xff9c44, emissiveIntensity: 0.05, roughness: 0.84 }),
  pot: plain({ color: 0xffffff, roughness: 0.38 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.96;' }),
  maskWhite: plain({ map: maskWhiteTex, alphaTest: 0.35, roughness: 0.72, ...both }),
  teaPlaque: plain({ map: teaPlaqueTex, roughness: 0.76 }),
  grass: plain({ color: 0x707d4c, roughness: 0.88, envMapIntensity: 0.20, ...both }, { wind: 0.055 }),
  cloth: plain({ color: 0xffffff, roughness: 0.94, ...both }, { wind: 0.022, colour: weave(190, 0.88) }),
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

// ---- Subtle Tea Kettle Steam curling above the Tea House clay stove (#30!)
const steamCol = { value: new THREE.Color(0xe6e8ee) };
const steamAlpha = { value: 0.22 };
export const kettleSteam = (() => {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uTime: time, spots: { value: spots }, uCol: steamCol, uAlpha: steamAlpha },
    vertexShader: `uniform float uTime; varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y; vec3 p = position; p.x *= 0.35 + 0.95 * pow(uv.y, 0.82);
        vec4 w = modelMatrix * vec4(p, 1.0); float bend = uv.y * uv.y;
        w.x += sin(uTime * 1.0 + uv.y * 4.5) * 0.05 * bend;
        vec4 mv = viewMatrix * w; vV = -mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * 0.20;
        float w = abs(vUv.x - 0.5) * 2.0;
        float mask = smoothstep(0.95, 0.35, w) * smoothstep(0.0, 0.14, vH) * smoothstep(0.98, 0.24, vH);
        if (mask < 0.005) discard;
        float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 0.72);
        float n1 = texture2D(spots, vec2(vUv.x * 1.8, vH * 2.2 - t * 2.0)).r;
        float n2 = texture2D(spots, vec2(vUv.x * 3.2, vH * 3.6 - t * 2.8)).g;
        float a = mask * edge * smoothstep(0.24, 0.84, n1 * 0.6 + n2 * 0.4) * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`
  });
  for (const dy of [-0.6, 0.0, 0.6]) {
    for (let i = 0; i < 2; i++) {
      const p = new THREE.PlaneGeometry(0.42, 1.35, 4, 12);
      p.translate(0, 0.675, 0);
      const m = new THREE.Mesh(p, mat);
      m.position.copy(world(KETTLE_STEAM_POS[0], KETTLE_STEAM_POS[1] + dy, KETTLE_STEAM_POS[2]));
      m.rotation.y = i * Math.PI * 0.5;
      g.add(m);
    }
  }
  scene.add(g);
  return g;
})();

// ---- Lighting, HDRI Skies & Moods (Day, Evening, Deserted Market Night #27!)
const sun = new THREE.DirectionalLight(0xfff1dc, 3.4);
const MIDDLE = world(0, -1.0, 2.0);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 130 });
sun.shadow.bias = -0.0003; sun.shadow.normalBias = phone ? 0.045 : 0.025;
sun.target.position.copy(MIDDLE);
scene.add(sun, sun.target);

const MOODS = {
  day: {
    sky: 'day', from: [32, -26, 38], sun: 0xffe8c6, power: 4.6, air: 0.86, exposure: 1.02,
    fog: [0xb8c3cc, 0.0052], glow: 0.45, paper: 0.04, ember: 2.2, lamps: 0.6,
    turn: 1.25, street: 0.94, back: 0.86, rays: 0.0005, bloom: 0.06, steam: [0xe6eaef, 0.22], nightTint: 0
  },
  evening: {
    sky: 'evening', from: [-42, -20, 16], sun: 0xff9a58, power: 2.8, air: 0.50, exposure: 1.00,
    fog: [0x504652, 0.0110], glow: 3.6, paper: 1.4, ember: 5.5, lamps: 7.2,
    turn: -0.75, street: 0.88, back: 0.46, rays: 0.0032, bloom: 0.16, steam: [0xe0d2c4, 0.26], nightTint: 0.25
  },
  night: {
    sky: 'evening', from: [24, -28, 34], sun: 0x7ba6e0, power: 1.15, air: 0.18, exposure: 0.96,
    fog: [0x0b121e, 0.0175], glow: 5.4, paper: 2.0, ember: 7.5, lamps: 10.5,
    turn: -0.90, street: 0.30, back: 0.032, rays: 0.0020, bloom: 0.26, steam: [0xc8d4e6, 0.28], nightTint: 1.0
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
const eye = new THREE.CubeCamera(0.1, 200, cube);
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
  M.glow.emissiveIntensity = m.glow; M.oiledPaper.emissiveIntensity = m.paper; M.ember.emissiveIntensity = m.ember;
  steamCol.value.set(m.steam[0]); steamAlpha.value = m.steam[1];
  for (const l of lamps) {
    l.baseIntensity = (name === 'day' && !l.always) ? 0 : (l.always ? Math.max(4.6, m.lamps) : m.lamps) * l.k;
    l.intensity = l.baseIntensity;
  }
  gradePass.uniforms.uNight.value = m.nightTint;
  shade();
  eye.position.copy(world(0, -3.0, 4.2));
  const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping;
  kettleSteam.visible = false;
  eye.update(three, scene);
  kettleSteam.visible = true;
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
    if (o.isMesh && o.visible && (o.parent === kettleSteam || o.material?.transparent || o.material?.alphaTest > 0)) {
      o.visible = false; ao._visibilityCache.push(o);
    }
  });
};
composer.addPass(ao);

const rays = rich ? new Air(camera, sun, () => ao.normalRenderTarget.depthTexture) : null;
if (rays) composer.addPass(rays);
export const work = () => { kettleSteam.visible = false; const out = bake(three, scene); kettleSteam.visible = true; return out; };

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
      const fl = 1 + 0.08 * Math.sin(t * 6.2 + l.phase) + 0.05 * Math.sin(t * 13.8 + l.phase * 2.1);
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
