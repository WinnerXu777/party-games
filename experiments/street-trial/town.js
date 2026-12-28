// The street with its two houses, light, wet stone and picture, as ../threejs-compare/page.js draws them, without the Blender version and without its buttons.
// The doors, pots, bucket and basket are shapes of their own here, so that they can be opened, carried, thrown and broken.
import '../threejs-compare/bin-text.js';
import { HOUSES } from '../city-pieces/kit/plan.js';
import { M as MADE, TILES as MADE_TILES, SOLIDS, shapes as tileShapes, reseed, openness } from '../threejs-compare/kit.js';
import { build, street as makeStreet, solids, things } from '../threejs-compare/pieces.js';
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

export const still = new URLSearchParams(location.search).has('still'), phone = matchMedia('(pointer: coarse)').matches;
export const world = (x, y, z) => new THREE.Vector3(x, z, -y);                 // plan (east, north, up) to three
export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false;
three.toneMapping = THREE.AgXToneMapping; document.body.prepend(three.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.08, 400);
const wide = three.capabilities.getMaxAnisotropy();

// ---- the look: how open a point lies (baked in the shape) holds back the light of the sky, never the sun or a lamp
const tMirror = { value: null }, mirrorAt = { value: new THREE.Matrix4() }, rain = { value: 0 };                                             // how wet the stone is, 0 to 1
function open(material, wet = false, own = false) {                              // own: made here, where a tint of 1 is stored as 200 of 255
  material.defines = { ...material.defines, TINT: own ? '1.275' : '1.0' };
  material.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint; varying vec4 vTint;\n#ifdef USE_INSTANCING\nattribute vec4 own;\n#endif')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = tint * vec4(vec3(TINT), 1.0);\n#ifdef USE_INSTANCING\nvTint.rgb *= own.rgb / 0.8; vTint.a = min(1.0, vTint.a * own.a * 2.0);\n#endif');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= clamp(vTint.rgb, 0.0, 1.0);')
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(5.0));\n#include <opaque_fragment>').replace('#include <aomap_fragment>', `float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, 0.04);
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        float dotNV = saturate(dot(geometryNormal, geometryViewDir));
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(dotNV, ambientOcclusion, material.roughness);
        #endif`);
    if (wet) { Object.assign(s.uniforms, { rain, tMirror, mirrorAt, wetPlane: { value: wet === 'water' ? 1 : 0 } }); s.vertexShader = s.vertexShader.replace('varying vec4 vTint;', 'varying vec4 vTint; varying vec3 vPlan; varying vec4 vMirror; uniform mat4 mirrorAt;').replace('vTint = tint * vec4(vec3(TINT), 1.0);', 'vTint = tint * vec4(vec3(TINT), 1.0); vPlan = position; vMirror = mirrorAt * modelMatrix * vec4(position, 1.0);'); s.fragmentShader = s.fragmentShader.replace('varying vec4 vTint;', 'varying vec4 vTint; varying vec3 vPlan; varying vec4 vMirror; uniform sampler2D tMirror; uniform float wetPlane; float gWet; uniform float rain;').replace('diffuseColor.rgb *= clamp(vTint.rgb, 0.0, 1.0);', 'diffuseColor.rgb *= clamp(vTint.rgb, 0.0, 1.0); gWet = smoothstep(0.012, -0.007, vPlan.z - rain * 0.022 + (diffuseColor.g - 0.2) * 0.03) * step(vPlan.z, 0.05); gWet = max(gWet, rain * 0.55 * step(vPlan.z, 0.3) * step(vPlan.y, 0.3)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.5, 0.49, 0.48), gWet);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.24, gWet);')
      .replace('outgoingLight = min(', `{ // what lies on the wet ground mirrors the street: sharp on water, drawn out on wet stone
        float up = saturate(dot(inverseTransformDirection(normal, viewMatrix), vec3(0.0, 1.0, 0.0))), k = mix(gWet, 1.0, wetPlane) * smoothstep(0.6, 0.95, up); vec2 at = vMirror.xy / vMirror.w; vec3 seen = vec3(0.0);
        if (k > 0.01) { vec2 off = inverseTransformDirection(normal, viewMatrix).xz * mix(0.10, 0.0, wetPlane); for (int i = -2; i <= 2; i++) seen += texture2D(tMirror, at + off + vec2(0.0, float(i) * mix(0.018, 0.0015, wetPlane)), mix(2.6, 0.6, wetPlane)).rgb * (i == 0 ? 0.3 : 0.175);
          float f = 0.035 + 0.965 * pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 4.0); outgoingLight = mix(outgoingLight, outgoingLight * 0.85 + min(seen, vec3(6.0)) * f * mix(1.5, 1.8, wetPlane), k); } }
        outgoingLight = min(`); }
  };
  return material;
}
const load = new THREE.TextureLoader();
const pic = (name, colour) => { const t = load.load(`${name}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false; if (colour) t.colorSpace = THREE.SRGBColorSpace; return t; };
function skins(base, own) {
  const skin = (name, more = {}, bump = 1, wet = false) => { const arm = pic(`${base}${name}_arm`); return open(new THREE.MeshStandardMaterial({ map: pic(`${base}${name}_col`, true), normalMap: pic(`${base}${name}_nor`), normalScale: new THREE.Vector2(bump, -bump), aoMap: arm, roughnessMap: arm, roughness: 1, metalness: 0, ...more }), wet ? 'stone' : false, own); }, plain = (o, wet) => open(new THREE.MeshStandardMaterial(o), wet, own);
  const M = { timber: skin('timber', {}, 1.2), board: skin('board', {}, 0.55), stone: skin('stone', {}, 1.3), brick: skin('brick', {}, 0.8), tile: skin('tile', {}, 1), mud: skin('mud', {}, 1.2, true), street: skin('stone', {}, 1.3, true), iron: plain({ color: 0x2a2320, roughness: 0.62, metalness: 0.65 }), dark: plain({ color: 0x050403, roughness: 1 }), paper: plain({ color: 0x7d6c52, roughness: 0.95, emissive: 0xff9a48, emissiveIntensity: 0 }), grass: plain({ color: 0xffffff, roughness: 0.75, side: THREE.DoubleSide }), clay: plain({ color: 0xffffff, roughness: 0.7 }), water: plain({ color: 0x14120e, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.5, depthWrite: false, envMapIntensity: 0 }, 'water') }; M.field = M.street;
  if (own) { M.clean = plaster(base, { bare: -1.1, dirty: 0.6, firm: 3, ground: 0.6, tone: [1, 0.975, 0.925], under: [1.95, 1.78, 1.5], core: [0.62, 0.59, 0.53] }); M.side = plaster(base, { bare: -2.6, dirty: 0.55, firm: 3, ground: 0, tone: [0.98, 0.955, 0.91], under: [1.95, 1.78, 1.5], core: [0.62, 0.59, 0.53] }); M.poor = plaster(base, { bare: 0.22, dirty: 1, firm: 0, ground: 0.66, high: 2.74, tone: [0.80, 0.66, 0.47], under: [1.4, 1.08, 0.75], core: [0.60, 0.46, 0.33] }); }
  else { M.clean = skin('clean', {}, 0.7); M.poor = skin('poor', {}, 0.8); M.side = M.clean; } return M;
}
// Old plaster, worked out by the graphics card for every point of the picture: where the coat has fallen off, where water ran, where damp climbs. The same rules
// as ../city-pieces/sample/walls.py, which paints them into large pictures beforehand. Here nothing has to be downloaded for it but two scans.
let spots; function plaster(base, o) {
  spots ||= (() => { const n = 512, d = new Uint8Array(n * n * 4); let q = 9; const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296); for (let c = 0; c < 4; c++) { const H = new Float32Array(n * n); [8, 16, 32, 64, 128].forEach((g, k) => { const L = Float32Array.from({ length: g * g }, r); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * g, v = y / n * g, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const at = (i, j) => L[(j % g) * g + i % g]; H[y * n + x] += ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b - 0.5) * 0.55 ** k; } }); let s = 0; for (const h of H) s += h * h; s = Math.sqrt(s / H.length); for (let i = 0; i < H.length; i++) d[i * 4 + c] = Math.max(0, Math.min(255, 127.5 + H[i] / s * 42)); } const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; })();
  const m = open(new THREE.MeshStandardMaterial({ map: pic(base + 'plaster_col', true), normalMap: pic(base + 'plaster_nor'), normalScale: new THREE.Vector2(0.5, -0.5), roughness: 0.93, metalness: 0 }), false, true), was = m.onBeforeCompile, v3 = a => `vec3(${a.map(x => x.toFixed(3)).join(',')})`, f = x => x.toFixed(3);
  m.onBeforeCompile = s => {
    was(s); Object.assign(s.uniforms, { spots: { value: spots }, tBrick: { value: pic(base + 'wall_col', true) } });
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D spots, tBrick; float gHigh; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }
      float coatAt(vec2 p, out float damp, out float mid) { float big = sp(p / 8.8 + 0.13).r; mid = sp(p / 2.56 + 0.4).g; float small = sp(p / 0.72).b, fine = sp(p / 0.18).a; damp = exp(-max(0.0, p.y + ${f(o.ground)}) / 0.7); return big * 0.55 + mid * 0.42 + small * 0.2 + fine * 0.07 + damp * 1.7${o.high ? ` + 1.35 * smoothstep(0.1, 1.3, sp(vec2(p.x / 6.0, 0.63)).b + 0.35 * mid) * exp(-max(0.0, ${f(o.high)} - p.y) / 0.9)` : ''} + ${f(o.bare)} - 1.42; }`)
      .replace('#include <map_fragment>', `vec2 pw = vMapUv; float damp, mid; float hole = coatAt(pw, damp, mid), px = max(fwidth(hole), 0.012), edge = smoothstep(-px, px + 0.02, hole), small = sp(pw / 0.72).b, big = sp(pw / 8.8 + 0.13).r;
        vec3 a = texture2D(map, pw / 1.9).rgb, b = texture2D(map, pw.yx / 2.31 + 0.37).rgb, scan = mix(a, b, smoothstep(-0.4, 0.4, sp(pw / 6.0 + 0.7).b)); float whole = 0.88 * smoothstep(-0.75, 0.35, ${f(o.firm)} + sp(pw / 7.2 + 0.31).r + 0.35 * small); vec3 mean = textureLod(map, pw, 9.0).rgb; scan = mix(scan, mean * 1.08 + clamp(scan - mean, -0.03, 0.03), whole);
        vec3 white = mix(scan, vec3(dot(scan, vec3(0.333))), 0.35) * ${v3(o.tone)} * 0.9; float g = 0.11 + 0.03 * small; vec3 gone = vec3(g) * ${v3(o.under)}; vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.5) * ${v3(o.core)};
        float coat = smoothstep(-0.26, -0.18, hole + 0.12 * small); vec3 col = mix(white, gone, coat); float dirt = clamp(0.12 * mid + 0.16 * big + 0.2, 0.0, 0.6) * ${f(o.dirty)}; col *= 1.0 - dirt * vec3(0.45, 0.55, 0.8);
        float streak = 0.6 * sp(vec2(pw.x / 0.4, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.13, pw.y / 3.8)).b, run = smoothstep(0.9, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2) ; col *= 1.0 - clamp(smoothstep(-0.1, 1.8, streak) * (0.24 + 0.8 * run), 0.0, 0.9) * ${f(o.dirty)} * vec3(0.62, 0.62, 0.66);
        float m = clamp(damp * (0.95 + 0.3 * mid), 0.0, 1.0) * ${f(o.dirty)}; col *= 1.0 - m * vec3(0.66, 0.6, 0.74); col = mix(col, bk * (1.0 - 0.45 * m), edge); col *= 1.0 - 0.3 * exp(-pow((hole - 0.05) / 0.06, 2.0)); gHigh = -0.0022 * coat - 0.012 * edge + edge * 0.02 * dot(bk, vec3(1.0)); diffuseColor.rgb = col * clamp(vTint.rgb, 0.0, 1.0);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), far = smoothstep(26.0, 6.0, length(vViewPosition)); vec3 grad = sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2); normal = normalize(normal - grad / max(abs(det), 1e-9) * 0.8 * far); }`);
  }; m.customProgramCacheKey = () => 'plaster' + JSON.stringify(o); return m;
}
// ---- the shapes
let M; export const plan = new THREE.Group(), facts = {}; plan.rotation.x = -Math.PI / 2; scene.add(plan); export let walls = [];      // walls: [x0, y0, z0, x1, y1, z1] of what nobody can go through
const inside = h => { const [a, b, c, d, e] = h.inside, m = new THREE.Mesh(new THREE.BoxGeometry(c - a, d - b, e), new THREE.MeshBasicMaterial({ color: 0x040302 })); m.position.set((a + c) / 2, (b + d) / 2, e / 2); m.castShadow = true; plan.add(m); };
const FAR = [[-16, 14, 9, 8, 5.4], [-5.5, 15.5, 8, 8, 5.8], [4.5, 14.5, 7, 8, 5.2], [13, 15, 9, 8, 6.2], [18, 2, 7, 8, 5.7], [-24, 1, 8, 8, 5.5]];
const geometry = (m, at = [0, 0, 0], keep = null) => {
  const o = new THREE.BufferGeometry(), p = m.p.slice(0, m.k * 3); for (let i = 0; i < p.length; i++) p[i] -= at[i % 3]; let f = m.f; if (keep) { f = []; for (let i = 0; i < m.f.length; i += 3) if (keep(p[m.f[i] * 3] + at[0])) f.push(m.f[i], m.f[i + 1], m.f[i + 2]); const now = new Map(), old = []; f = f.map(v => { if (!now.has(v)) { now.set(v, old.length); old.push(v); } return now.get(v); }); const cut = (a, w) => { const b = new a.constructor(old.length * w); old.forEach((v, i) => { for (let k = 0; k < w; k++) b[i * w + k] = a[v * w + k]; }); return b; }; m = { p: null, n: cut(m.n, 3), t: cut(m.t, 2), c: cut(m.c, 4), k: old.length }; o.setAttribute('position', new THREE.BufferAttribute(cut(p, 3), 3)); } else o.setAttribute('position', new THREE.BufferAttribute(p, 3));
  o.setAttribute('normal', new THREE.BufferAttribute(m.n.slice(0, m.k * 3), 3)); o.setAttribute('uv', new THREE.BufferAttribute(m.t.slice(0, m.k * 2), 2)); o.setAttribute('tint', new THREE.BufferAttribute(m.c.slice(0, m.k * 4), 4, true)); o.setIndex(f); return o;
};
const taken = () => { const out = Object.entries(MADE).filter(([, m]) => m.k); for (const k in MADE) delete MADE[k]; return out; };      // what has been made since the last time
const mesh = (g, k) => { const o = new THREE.Mesh(g, M[k]); o.name = k; o.castShadow = !['water', 'mud', 'field', 'street'].includes(k); o.receiveShadow = true; if (k === 'water') o.renderOrder = 2; facts.tri += g.index.count / 3; return o; };
export function make() {                                                           // gives the doors and the loose things
  const t0 = performance.now(); facts.tri = 0; M = skins('code/', true); reseed(11); solids(); walls = SOLIDS.filter(b => b[2] < 1 && b[5] > 1).map(b => [...b]); for (const [x, y, w, d, h] of FAR) walls.push([x, y, 0, x + w, y + d, h]);
  const kinds = tileShapes(), leaf = e => e[0].startsWith('door_'); build(HOUSES.map(h => ({ ...h, list: h.list.filter(e => !leaf(e)) }))); makeStreet(); for (const [k, m] of taken()) plan.add(mesh(geometry(m), k));
  for (const [k, list] of Object.entries(MADE_TILES)) if (list.length) { const s = geometry(kinds[k]), o = new THREE.InstancedMesh(s, M.tile, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4(); list.forEach((t, i) => { const m = t.m; x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); const moss = m[9] > 8.9 && m[9] < 13.6 && m[11] > 3 ? Math.max(0, Math.min(1, 0.5 + 0.5 * Math.sin(m[9] * 2.1 + Math.sin(m[10] * 1.7) * 1.4) * Math.cos(m[10] * 1.3) + (i * 37 % 11 - 5) * 0.05)) * 0.32 : 0; own.set([t.c[0] * (1 - 0.3 * moss) * 204, t.c[1] * (1 - 0.12 * moss) * 204, t.c[2] * (1 - 0.6 * moss) * 204, openness([m[9], m[10], m[11] + 0.02], t.n) * 128].map(v => Math.min(255, v)), i * 4); }); s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; plan.add(o); facts.tri += kinds[k].f.length / 3 * list.length; }
  const doors = HOUSES.flatMap(h => h.list.filter(leaf)).map(([name, x, y, z, quarter, mirrored, ajar]) => { build([{ list: [[name, x, y, z, 0, mirrored, 0]] }]); const g = new THREE.Group(); for (const [k, m] of taken()) g.add(mesh(geometry(m, [x, y, z]), k)); g.position.set(x, y, z); plan.add(g); return { g, name, side: mirrored ? 1 : -1, x: x + (mirrored ? -.45 : .45), y, now: 0, want: 0 }; });
  things(); const all = taken(), loose = [['pot', 2.2, -.45, 1.1, 3.3], ['pot', 4.4, -.45, 3.3, 6], ['bucket', 9.75, -.5, 9, 10.05], ['basket', 10.35, -.55, 10.05, 11], ['jar', 13, -.45, 12, 14]].map(([name, x, y, a, b]) => { const g = new THREE.Group(); for (const [k, m] of all) { const s = geometry(m, [x, y, 0], v => v > a && v < b); if (s.index.count) g.add(mesh(s, k)); } g.position.set(x, y, 0); plan.add(g); return { g, name, x, y }; });
  HOUSES.forEach(inside); facts.ms = performance.now() - t0; return { doors, loose };
}
export const clay = () => { const m = M.clay.clone(); m.onBeforeCompile = M.clay.onBeforeCompile; m.defines = { ...M.clay.defines }; m.side = THREE.DoubleSide; return m; };

// ---- the three moods
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const box = sun.shadow.camera; box.left = -13; box.right = 13; box.top = 11; box.bottom = -10; box.near = 1; box.far = 60; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; scene.add(sun, sun.target); sun.target.position.copy(world(6, 2, 2));
const MOODS = {
  day: { sky: 'day', from: [-7.5, -9.5, 13.5], sun: 0xfff0dc, power: 4.4, air: 0.85, exposure: 1.2, fog: [0xa9b4bd, 0.0035], lamp: 0, paper: 0, turn: 1.2, back: 0.8, rain: 0, bloom: 0.05 },
  evening: { sky: 'evening', from: [-15, -9, 5.2], sun: 0xffa562, power: 2.6, air: 0.75, exposure: 1.25, fog: [0x8d7f7c, 0.004], lamp: 6, paper: 0.55, turn: -0.9, back: 0.8, rain: 0.35, bloom: 0.1 },
};
const skies = {}, pm = new THREE.PMREMGenerator(three); let mood;
async function sky(name) { return skies[name] ||= new HDRLoader().loadAsync(`sky/${name}.bin`).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; return { t, env: pm.fromEquirectangular(t).texture }; }); }
export async function set(name) {
  mood = name; for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name); const m = MOODS[name], s = await sky(m.sky); if (mood !== name) return;
  scene.background = s.t; scene.environment = s.env; scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air; scene.backgroundRotation.y = scene.environmentRotation.y = m.turn; scene.fog = new THREE.FogExp2(...m.fog); sun.position.copy(world(m.from[0] * 1.6 + 6, m.from[1] * 1.6 + 2, m.from[2] * 1.6)); sun.color.set(m.sun); sun.intensity = m.power; three.toneMappingExposure = m.exposure; rain.value = m.rain; bloom.strength = m.bloom; plan.getObjectByName('water').position.z = m.rain * 0.006; M.paper.emissiveIntensity = m.paper; three.shadowMap.needsUpdate = true;
  if (state.ready) mirror();
}
// what the wet street mirrors: the house itself, seen from the street
const cube = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), eye = new THREE.CubeCamera(0.1, 200, cube); let air;
function probe(x, y, z, water) { eye.position.copy(world(x, y, z)); const w = plan.getObjectByName('water'); w.visible = water; const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping; eye.update(three, scene); three.toneMapping = tm; w.visible = true; return pm.fromCubemap(cube.texture); }
export function mirror() { air?.dispose(); air = probe(6, -5, 2.2, true); scene.environment = air.texture; scene.environmentIntensity = 1.12; scene.environmentRotation.y = 0; }
// the same street seen from under the ground, drawn first; everything below the paving is cut away
const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000), nothing = new THREE.DataTexture(new Uint8Array(4), 1, 1); nothing.needsUpdate = true; tMirror.value = nothing; three.clippingPlanes = [cut];
const pond = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }), below = new THREE.PerspectiveCamera(); let mirrors = true;
function reflect() {
  tMirror.value = nothing; if (!mirrors) return; camera.updateMatrixWorld(); const m = camera.matrixWorld.elements, flip = v => { v.y *= -1; return v; };
  below.position.set(m[12], -m[13], m[14]); below.up.copy(flip(new THREE.Vector3(m[4], m[5], m[6]))); below.lookAt(new THREE.Vector3(m[12] - m[8], -(m[13] - m[9]), m[14] - m[10])); below.projectionMatrix.copy(camera.projectionMatrix); below.projectionMatrixInverse.copy(camera.projectionMatrixInverse); below.updateMatrixWorld();
  mirrorAt.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
  const w = plan.getObjectByName('water'), tm = three.toneMapping; w.visible = false; cut.constant = -0.02; three.toneMapping = THREE.NoToneMapping; three.setRenderTarget(pond); three.clear(); three.render(scene, below); three.setRenderTarget(null); three.toneMapping = tm; cut.constant = 1000; w.visible = true; tMirror.value = pond.texture;
}

// ---- the picture
const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), composer = new EffectComposer(three, target); composer.addPass(new RenderPass(scene, camera));
export const ao = new GTAOPass(scene, camera, 4, 4); ao.updateGtaoMaterial({ radius: 0.22, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 12 }); ao.blendIntensity = 0.75; composer.addPass(ao);
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.16, 0.6, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec4 c = texture2D(tDiffuse, v); vec2 q = v - .5; c.rgb *= 1. - dot(q, q) * .36; float g = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(g), c.rgb, 1.12); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .45); c.rgb += (r(gl_FragCoord.xy) - .5) * .018; gl_FragColor = c; }' }));
export const state = { ready: false, heavy: 0 }; let ratio = Math.min(devicePixelRatio, phone ? 1.5 : 2);
export function size() { const w = innerWidth, h = innerHeight; three.setPixelRatio(ratio); three.setSize(w, h); composer.setPixelRatio(ratio); composer.setSize(w, h); pond.setSize(Math.round(w * ratio / 2), Math.round(h * ratio / 2)); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', size);
export function draw() { three.shadowMap.needsUpdate = true; reflect(); composer.render(); }
export function lighter() { if (++state.heavy === 1) ao.enabled = false; else if (state.heavy === 2) mirrors = false; else if (ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.8); size(); } }      // a slow device gets a simpler picture, step by step

