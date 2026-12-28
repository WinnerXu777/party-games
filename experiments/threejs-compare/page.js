// The same two houses and three townspeople, twice in the same street: made by three.js code in the browser (pieces.js, people.js), or loaded as the
// finished Blender pieces. Light, sky, wet stone and picture are one and the same for both, taken from ../city-pieces/kit/page.js.
import "./bin-text.js";
import { HOUSES } from '../city-pieces/kit/plan.js';
import { M as MADE, TILES as MADE_TILES, shapes as tileShapes, reseed } from './kit.js';
import { build, street as makeStreet, solids, things } from './pieces.js';
import { crowd } from './people.js';
import { crowdOn } from '../city-people/crowd.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const $ = id => document.getElementById(id), say = t => { $('say').textContent = t; };
const ask = new URLSearchParams(location.search), still = ask.has('still'), phone = matchMedia('(pointer: coarse)').matches;
const world = (x, y, z) => new THREE.Vector3(x, z, -y);                 // plan (east, north, up) to three
const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false;
three.toneMapping = THREE.AgXToneMapping; document.body.prepend(three.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.08, 400);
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
const LIB = {}; let count = 0, M; const all = { code: new THREE.Group(), blender: new THREE.Group() }, ALL_M = {};
async function piece(name) {                                                      // one file for each piece, fetched once however often it stands there
  const [plan, buf] = await Promise.all([fetch(`blender/pieces/${name}.json`).then(r => r.json()), fetch(`blender/pieces/${name}.bin`).then(r => r.arrayBuffer()).then(b => new Uint8Array(b))]); await MeshoptDecoder.ready;
  const got = ([o, n], count, stride, T, index) => { const u = new Uint8Array(count * stride); MeshoptDecoder[index ? 'decodeIndexBuffer' : 'decodeVertexBuffer'](u, count, stride, buf.subarray(o, o + n)); return new T(u.buffer); };
  const geometry = d => {
    const g = new THREE.BufferGeometry(), n = d.points, q = got(d.p, n, 8, Uint16Array), u = got(d.t, n, 4, Uint16Array), p = new Float32Array(n * 3), v = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = d.lo[k] + q[i * 4 + k] / 65535 * d.span[k]; for (let k = 0; k < 2; k++) v[i * 2 + k] = d.tlo[k] + u[i * 2 + k] / 65535 * d.tspan[k]; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(got(d.n, n, 4, Int8Array), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(v, 2)); g.setAttribute('tint', new THREE.BufferAttribute(got(d.c, n, 4, Uint8Array), 4, true)); g.setIndex(new THREE.BufferAttribute(got(d.f, d.index, 4, Uint32Array, true), 1)); return g;
  };
  const house = new THREE.Group(), street = name === 'scene'; house.userData.triangles = plan.triangles;
  for (const [k, d] of Object.entries(plan.parts)) { const m = new THREE.Mesh(geometry(d), street && k === 'stone' ? M.street : M[k]); m.name = k; m.castShadow = !['water', 'mud', 'field'].includes(k); m.receiveShadow = true; if (k === 'water') m.renderOrder = 2; house.add(m); }
  for (const t of plan.tiles) {
    const g = geometry(t.shape), m = new THREE.InstancedMesh(g, M.tile, t.n), f = got(t.m, t.n, 48, Float32Array), x = new THREE.Matrix4();
    for (let i = 0; i < t.n; i++) { const a = f.subarray(i * 12, i * 12 + 12); x.set(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], 0, 0, 0, 1); m.setMatrixAt(i, x); }
    g.setAttribute('own', new THREE.InstancedBufferAttribute(got(t.c, t.n, 4, Uint8Array), 4, true)); m.castShadow = m.receiveShadow = true; house.add(m);
  }
  return house;
}
function put(group, [name, x, y, z = 0, quarter = 0, mirrored = false, angle = 0]) { const o = LIB[name].clone(); o.position.set(x, y, z); o.rotation.z = quarter * Math.PI / 2 + angle; o.scale.x = mirrored ? -1 : 1; group.add(o); count += o.userData.triangles; }
const plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; scene.add(plan); Object.values(all).forEach(g => plan.add(g));
const inside = (group, h) => { const [a, b, c, d, e] = h.inside, m = new THREE.Mesh(new THREE.BoxGeometry(c - a, d - b, e), new THREE.MeshBasicMaterial({ color: 0x040302 })); m.position.set((a + c) / 2, (b + d) / 2, e / 2); m.castShadow = true; group.add(m); };
const facts = {};
async function fromBlender() {
  const t0 = performance.now(); M = ALL_M.blender ||= skins('blender/', false); const names = new Set(['scene', ...HOUSES.flatMap(h => h.list.map(e => e[0]))]); await Promise.all([...names].map(async n => { LIB[n] = await piece(n); })); all.blender.add(LIB.scene); count = LIB.scene.userData.triangles; for (const h of HOUSES) { h.list.forEach(e => put(all.blender, e)); inside(all.blender, h); } await props();
  const { kinds, tri } = await crowdOn(all.blender, { n: 3, who: 'porter,clerk,woman', from: -2, to: 14, lanes: [-3.2, -4.6, -2.2], base: 'blender/' }).catch(e => { console.warn(e); return { kinds: [], tri: 0 }; }); walkers.blender = { kinds, step(dt) { this.t = (this.t || 0) + dt; for (const k of kinds) if (k.people?.length) k.place(this.t); } }; facts.blender = { ms: performance.now() - t0, tri: count + tri };
}
async function fromCode() {
  M = ALL_M.code ||= skins('code/', true); const t0 = performance.now(); reseed(11); solids(); const kinds = tileShapes(); build(HOUSES); makeStreet(); things(); let tri = 0; const g = all.code, geometry = m => { const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(m.p.slice(0, m.k * 3), 3)); o.setAttribute('normal', new THREE.BufferAttribute(m.n.slice(0, m.k * 3), 3)); o.setAttribute('uv', new THREE.BufferAttribute(m.t.slice(0, m.k * 2), 2)); o.setAttribute('tint', new THREE.BufferAttribute(m.c.slice(0, m.k * 4), 4, true)); o.setIndex(m.f); return o; };
  for (const [k, m] of Object.entries(MADE)) { const o = new THREE.Mesh(geometry(m), M[k]); o.name = k; o.castShadow = !['water', 'mud', 'field', 'street'].includes(k); o.receiveShadow = true; if (k === 'water') o.renderOrder = 2; g.add(o); tri += m.f.length / 3; }
  const { openness } = await import('./kit.js'); for (const [k, list] of Object.entries(MADE_TILES)) if (list.length) { const s = geometry(kinds[k]), o = new THREE.InstancedMesh(s, M.tile, list.length), own = new Uint8Array(list.length * 4), x = new THREE.Matrix4(); list.forEach((t, i) => { const m = t.m; x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1); o.setMatrixAt(i, x); const moss = m[9] > 8.9 && m[9] < 13.6 && m[11] > 3 ? Math.max(0, Math.min(1, 0.5 + 0.5 * Math.sin(m[9] * 2.1 + Math.sin(m[10] * 1.7) * 1.4) * Math.cos(m[10] * 1.3) + (i * 37 % 11 - 5) * 0.05)) * 0.32 : 0; own.set([t.c[0] * (1 - 0.3 * moss) * 204, t.c[1] * (1 - 0.12 * moss) * 204, t.c[2] * (1 - 0.6 * moss) * 204, openness([m[9], m[10], m[11] + 0.02], t.n) * 128].map(v => Math.min(255, v)), i * 4); }); s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); tri += kinds[k].f.length / 3 * list.length; }
  HOUSES.forEach(h => inside(g, h)); const t1 = performance.now(), c = crowd('code/'); g.add(c.group); c.step(0); walkers.code = c; c.group.traverse(o => { if (o.isMesh) tri += o.geometry.index ? o.geometry.index.count / 3 : 0; }); facts.code = { ms: performance.now() - t0, people: performance.now() - t1, tri };
}
const walkers = {}; let version = 'code';
// free models (Poly Haven, CC0), as they are
const PROPS = [['planter_pot_clay', 2.2, -0.45, 0, 1, 1.5, 0x6c6a66], ['planter_pot_clay', 4.4, -0.45, 0, 2.2, 1.5, 0x6c6a66], ['wooden_bucket_01', 9.75, -0.5, 0, 2.1, 1, 0x86807a], ['wicker_basket_01', 10.35, -0.55, 0, 0.5, 1.15, 0xb0a698], ['ceramic_pot', 13.0, -0.45, 0, 0.4, 0.95, 0x8d8a80], ...[[6.9, 0.4], [7.0, 2.2], [8.9, 0.8], [8.8, 3.1], [13.5, 0.5]].map(([x, y], i) => ['weed_plant_02', x, y, -0.02, i * 1.9, 1.3 + (i * 7 % 5) * 0.25, 0x9ba583])];
async function props() {
  const seen = {}, get = new GLTFLoader(); await Promise.all(PROPS.map(async ([name, x, y, z, turn, size, tone]) => {
    const g = await (seen[name] ||= get.loadAsync(`blender/props/${name}.bin`)); const o = g.scene.clone(); o.position.copy(world(x, y, z)); o.rotation.y = turn; o.scale.setScalar(size); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (m.material.map) m.material.map.anisotropy = wide; m.material.color.set(tone); } }); o.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2)); all.blender.add(o);
  }));
}

// ---- the three moods
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const box = sun.shadow.camera; box.left = -13; box.right = 13; box.top = 11; box.bottom = -10; box.near = 1; box.far = 60; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; scene.add(sun, sun.target); sun.target.position.copy(world(6, 2, 2));
const MOODS = {
  day: { sky: 'day', from: [-7.5, -9.5, 13.5], sun: 0xfff0dc, power: 4.4, air: 0.85, exposure: 1.2, fog: [0xa9b4bd, 0.0035], lamp: 0, paper: 0, turn: 1.2, back: 0.8, rain: 0, bloom: 0.05 },
  evening: { sky: 'evening', from: [-15, -9, 5.2], sun: 0xffa562, power: 2.6, air: 0.75, exposure: 1.25, fog: [0x8d7f7c, 0.004], lamp: 6, paper: 0.55, turn: -0.9, back: 0.8, rain: 0.35, bloom: 0.1 },
};
const skies = {}, pm = new THREE.PMREMGenerator(three); let mood;
async function sky(name) { return skies[name] ||= new HDRLoader().loadAsync(`sky/${name}.bin`).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; return { t, env: pm.fromEquirectangular(t).texture }; }); }
async function set(name) {
  mood = name; for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name); const m = MOODS[name], s = await sky(m.sky); if (mood !== name) return;
  scene.background = s.t; scene.environment = s.env; scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air; scene.backgroundRotation.y = scene.environmentRotation.y = m.turn; scene.fog = new THREE.FogExp2(...m.fog); sun.position.copy(world(m.from[0] * 1.6 + 6, m.from[1] * 1.6 + 2, m.from[2] * 1.6)); sun.color.set(m.sun); sun.intensity = m.power; three.toneMappingExposure = m.exposure; rain.value = m.rain; bloom.strength = m.bloom; for (const g of Object.values(all)) { const w = g.getObjectByName('water'); if (w) w.position.z = m.rain * 0.006; } for (const q of Object.values(ALL_M)) q.paper.emissiveIntensity = m.paper; three.shadowMap.needsUpdate = true;
  if (ready) mirror(); dirty = 3;
}
// what the wet street mirrors: the house itself, seen from the street
const cube = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), eye = new THREE.CubeCamera(0.1, 200, cube); let air;
function probe(x, y, z, water) { eye.position.copy(world(x, y, z)); const w = all[version].getObjectByName('water'); w.visible = water; const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping; eye.update(three, scene); three.toneMapping = tm; w.visible = true; return pm.fromCubemap(cube.texture); }
function mirror() { air?.dispose(); air = probe(6, -5, 2.2, true); scene.environment = air.texture; scene.environmentIntensity = 1.12; scene.environmentRotation.y = 0; }
// the same street seen from under the ground, drawn first; everything below the paving is cut away
const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000), nothing = new THREE.DataTexture(new Uint8Array(4), 1, 1); nothing.needsUpdate = true; tMirror.value = nothing; three.clippingPlanes = [cut];
const pond = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }), below = new THREE.PerspectiveCamera(); let mirrors = true;
function reflect() {
  tMirror.value = nothing; if (!mirrors) return; camera.updateMatrixWorld(); const m = camera.matrixWorld.elements, flip = v => { v.y *= -1; return v; };
  below.position.set(m[12], -m[13], m[14]); below.up.copy(flip(new THREE.Vector3(m[4], m[5], m[6]))); below.lookAt(new THREE.Vector3(m[12] - m[8], -(m[13] - m[9]), m[14] - m[10])); below.projectionMatrix.copy(camera.projectionMatrix); below.projectionMatrixInverse.copy(camera.projectionMatrixInverse); below.updateMatrixWorld();
  mirrorAt.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
  const w = all[version].getObjectByName('water'), tm = three.toneMapping; w.visible = false; cut.constant = -0.02; three.toneMapping = THREE.NoToneMapping; three.setRenderTarget(pond); three.clear(); three.render(scene, below); three.setRenderTarget(null); three.toneMapping = tm; cut.constant = 1000; w.visible = true; tMirror.value = pond.texture;
}

// ---- the picture
const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), composer = new EffectComposer(three, target); composer.addPass(new RenderPass(scene, camera));
const ao = new GTAOPass(scene, camera, 4, 4); ao.updateGtaoMaterial({ radius: 0.22, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 12 }); ao.blendIntensity = 0.75; composer.addPass(ao);
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.16, 0.6, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec4 c = texture2D(tDiffuse, v); vec2 q = v - .5; c.rgb *= 1. - dot(q, q) * .36; float g = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(g), c.rgb, 1.12); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .45); c.rgb += (r(gl_FragCoord.xy) - .5) * .018; gl_FragColor = c; }' }));
const orbit = new OrbitControls(camera, three.domElement); orbit.enableDamping = true; orbit.maxPolarAngle = Math.PI * 0.515; orbit.minDistance = 0.5; orbit.maxDistance = 20; orbit.zoomSpeed = 0.6;
const VIEWS = {   // from, to, angle
  both: [[4.2, -12.2, 1.75], [6.9, 0.3, 3.3], 56], street: [[4.6, -9.0, 1.7], [6.6, -1.5, 1.75], 50], rich: [[-3.6, -7.6, 1.7], [2.9, 0.4, 3.7], 58], poor: [[14.9, -6.4, 1.65], [11.0, 0.6, 2.4], 52], richdoor: [[2.5, -3.0, 1.6], [3.4, 0, 1.55], 50], roof: [[14.6, -3.6, 5.4], [11.4, 2.2, 4.4], 48],
};
let follow = -1;
function look(name) { follow = -1; const [a, b, f] = VIEWS[name], tall = Math.max(1, Math.min(1.5, 1.15 / Math.max(0.45, innerWidth / innerHeight))); camera.position.copy(world(...a)); orbit.target.copy(world(...b)); camera.fov = Math.min(78, f * tall); camera.updateProjectionMatrix(); orbit.update(); dirty = 3; for (const e of document.querySelectorAll('[data-view]')) e.setAttribute('aria-pressed', e.dataset.view === name); if (ready) mirror(); }
function near() { const c = walkers.code; if (!c) return; follow = (follow + 1) % 3; const p = c.people[follow], a = p.a + 0.55; camera.position.copy(world(p.at[0] + Math.cos(a) * 2.3, p.at[1] + Math.sin(a) * 2.3, 1.55)); orbit.target.copy(world(p.at[0], p.at[1], 1.05)); camera.fov = 48; camera.updateProjectionMatrix(); for (const e of document.querySelectorAll('[data-view]')) e.setAttribute('aria-pressed', false); }
let dirty = 3, ready = false, ratio = Math.min(devicePixelRatio, phone ? 1.5 : 2);
function size() { const w = innerWidth, h = innerHeight; three.setPixelRatio(ratio); three.setSize(w, h); composer.setPixelRatio(ratio); composer.setSize(w, h); pond.setSize(Math.round(w * ratio / 2), Math.round(h * ratio / 2)); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = 3; }
addEventListener('resize', size);
const draw = () => { orbit.update(); const d = camera.position; d.y = Math.max(0.12, d.y); three.shadowMap.needsUpdate = true; reflect(); composer.render(); };
let last = 0, beats = [], heavy = 0, turnNo = 0; const NAME = { code: 'three.js code', blender: 'Blender pieces' };
const tell = fps => { const f = facts[version]; $('count').textContent = `${NAME[version]}: ${(f.tri / 1e6).toFixed(1)} million triangles${fps ? `, ${fps} pictures a second` : ''}${version === 'code' ? `, made in ${(f.ms / 1000).toFixed(1)} s on this device` : ''}`; };
function loop(t) {
  requestAnimationFrame(loop); if (!ready) return; const ms = t - last; last = t; const dt = Math.min(0.1, ms / 1000); const w = walkers[version]; let old; if (follow >= 0 && version === 'code') old = [...w.people[follow].at]; w?.step(dt); if (old) { const p = w.people[follow].at, d = world(p[0] - old[0], p[1] - old[1], 0); camera.position.add(d); orbit.target.add(d); }
  draw(); if (ms < 900) beats.push(ms); if (beats.length === 45) { const m = beats.sort((a, b) => a - b)[22]; beats = []; tell(Math.round(1000 / m)); if (m > 40 && ++heavy) { if (heavy === 1) ao.enabled = false; else if (heavy === 2) mirrors = false; else if (ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.8); size(); } } }
}
async function show(which) {
  if (which === 'blender' && phone && !facts.blender) { $('ask').hidden = false; const yes = await new Promise(r => { $('yes').onclick = () => r(true); $('no').onclick = () => r(false); }); $('ask').hidden = true; if (!yes) return; }
  if (!facts[which]) { $('wait').hidden = false; say(which === 'code' ? 'Building the street' : 'Loading the Blender version, about 60 MB'); await new Promise(r => setTimeout(r, 60)); if (which === 'blender') THREE.DefaultLoadingManager.onProgress = (u, n, a) => say(`Loading the Blender version: part ${n} of ${a}`); try { await (which === 'code' ? fromCode() : fromBlender()); await new Promise(r => { THREE.DefaultLoadingManager.onLoad = r; setTimeout(r, still ? 1500 : 300); }); } catch (e) { say('The Blender version could not load: ' + e.message); await new Promise(r => setTimeout(r, 2500)); $('wait').hidden = true; return; } $('wait').hidden = true; }
  version = which; for (const k in all) all[k].visible = k === which; if (which === 'blender') follow = -1; $('near').hidden = which !== 'code'; for (const b of document.querySelectorAll('[data-made]')) b.setAttribute('aria-pressed', b.dataset.made === which); if (ready) mirror(); beats = []; heavy = Math.max(0, heavy - 1); tell();
}
(async () => {
  try {
    if (phone) sun.shadow.mapSize.set(2048, 2048); await Promise.all([show('code'), sky('day')]); look(ask.get('view') || 'both'); size(); ready = true; await set(ask.get('mood') || 'day'); if (ask.has('blender')) await show('blender'); $('wait').hidden = true;
    if (!still) requestAnimationFrame(loop); window.sample = { set, look, near, draw, size, show, facts, three, scene, camera, orbit, world, ao, VIEWS, walkers, all, ready: true };
  } catch (e) { say('It could not load: ' + e.message); console.error(e); }
})();
for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => set(b.dataset.mood); for (const b of document.querySelectorAll('[data-view]')) b.onclick = () => look(b.dataset.view); for (const b of document.querySelectorAll('[data-made]')) b.onclick = () => show(b.dataset.made); $('near').onclick = near;
