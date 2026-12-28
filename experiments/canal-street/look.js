// Materials, light, water and the picture of Canal Street. The materials began as those of ../street-trial/town.js; brick, roof lanes, weave and water are drawn by the graphics card.
import '../threejs-compare/bin-text.js';
import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SHOW } from './kit.js';
import { WATER } from './landmarks.js';
import { rich, phone, bounced, gain, dim, light, bake, Air } from './rich.js';
import { dress, pass, relief as deep } from './surfaces.js';
export { phone, rich, pass };

export const still = new URLSearchParams(location.search).has('still');
export const world = (x, y, z) => new THREE.Vector3(x, z, -y);                    // plan (east, north, up) to three
export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false; three.toneMapping = THREE.AgXToneMapping; three.info.autoReset = false; document.body.prepend(three.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.08, 260), plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; scene.add(plan);
const time = { value: 0 }, TINT = (255 / 160).toFixed(4);

// ---- materials. tint: a colour for the single part (rgb) and how open it lies to the sky (a); that holds back the light of the sky, never the sun or a lamp
function part(material, { wind = false, head = '', colour = '', normal = '', glow = false, skin = null, bare = 0 } = {}) {
  material.onBeforeCompile = s => {
    s.uniforms.uTime = time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;\n#ifdef USE_INSTANCING\nattribute vec4 own;\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvTint = vec4(tint.rgb * ${TINT}, tint.a); vAt = uv;\n#ifdef USE_INSTANCING\nvTint.rgb *= own.rgb * ${TINT}; vTint.a *= own.a;\n#endif${wind ? `
        { float k = min(uv.y, 3.0), a = uTime * 1.3 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0 + uv.y * 1.5)) * k * ${wind}; }` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vTint; varying vec2 vAt;\n${head}`).replace('#include <map_fragment>', `#include <map_fragment>\n${colour}\ndiffuseColor.rgb *= vTint.rgb;`).replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(6.0));\n#include <opaque_fragment>')
      .replace('#include <aomap_fragment>', `float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${rich ? 0.35 : 0.04});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`);
    bounced(s); if (glow) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vTint.rgb * vTint.rgb;');
    const relief = rich && skin ? dress(s, skin, { bare, wide, spots, has: head.includes('sampler2D spots') }) : '';
    if (normal || relief) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${relief ? `if (uPass > 0.5) { ${relief} }${normal ? ' else' : ''}` : ''} ${!normal ? '' : `{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), gHigh = ${normal}; normal = normalize(normal - sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2) / max(abs(det), 1e-9) * smoothstep(18.0, 5.0, length(vViewPosition))); }`}`);
  };
  material.customProgramCacheKey = () => JSON.stringify([wind, head, colour, normal, glow, skin, bare]); return material;
}
const load = new THREE.TextureLoader(), wide = Math.min(phone ? 4 : rich ? 32 : 8, three.capabilities.getMaxAnisotropy()), waiting = [];
const FINE = new Set(['plaster_col', 'plaster_nor', 'timber_col', 'timber_nor', 'board_col', 'board_nor', 'stone_col', 'stone_nor', 'mud_col', 'wall_col']); // twice as sharp, for computers
const pic = (name, colour) => { const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = wide; t.flipY = false; if (colour) t.colorSpace = THREE.SRGBColorSpace; waiting.push(load.loadAsync(rich && FINE.has(name) ? `fine/${name}.webp` : `code/${name}.jpg`).then(q => { t.image = q.image; t.needsUpdate = true; })); return t; };
const pics = {}, get = (n, c) => pics[n] ||= pic(n, c);
const scan = (name, { bump = 1, rough = 0.9, arm = false, extra = {}, ...o } = {}) => part(new THREE.MeshStandardMaterial({ map: get(`${name}_col`, true), normalMap: get(`${name}_nor`), normalScale: new THREE.Vector2(bump, -bump), roughness: arm ? 1 : rough, metalness: 0, ...(arm ? { aoMap: get(`${name}_arm`), roughnessMap: get(`${name}_arm`) } : {}), ...extra }), o);
const plain = (o, more) => part(new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o }), more);

// four kinds of cloudy noise in one small picture, made here
const spots = (() => { const n = 256, d = new Uint8Array(n * n * 4); let q = 9; const r = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296); for (let c = 0; c < 4; c++) { const H = new Float32Array(n * n); [8, 16, 32, 64, 128].forEach((g, k) => { const L = Float32Array.from({ length: g * g }, r); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * g, v = y / n * g, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const at = (i, j) => L[(j % g) * g + i % g]; H[y * n + x] += ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b - 0.5) * 0.55 ** k; } }); let s = 0; for (const h of H) s += h * h; s = Math.sqrt(s / H.length); for (let i = 0; i < H.length; i++) d[i * 4 + c] = Math.max(0, Math.min(255, 127.5 + H[i] / s * 42)); } const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; })();
const NOISE = 'uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }';
const withSpots = (m, more = {}) => { const was = m.onBeforeCompile; m.onBeforeCompile = s => { was(s); s.uniforms.spots = { value: spots }; for (const k in more) s.uniforms[k] = { value: more[k] }; }; return m; };

/** old plaster: where the coat has fallen off, where water ran, where damp climbs. uv: metres along the wall, metres over the ground */
function plaster({ bare, dirty, under, core, soft = 0.1 }) {
  const f = x => x.toFixed(3), v = a => `vec3(${a.map(f)})`;
  return withSpots(scan('plaster', { skin: 'plaster', bare, bump: 0.45, rough: 0.93, head: `${NOISE} uniform sampler2D tBrick; float gHole = 0.0;`, colour: `vec2 pw = vAt; vec4 s1 = sp(pw / 8.8 + 0.13), s2 = sp(pw / 2.56 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
    float damp = exp(-max(0.0, pw.y - 0.3) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${f(bare)} - 1.42, px = max(fwidth(hole), 0.015);
    vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.12 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.95;
    vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${v(core)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${v(under)};
    float coat = smoothstep(-0.34, -0.34 + ${f(soft)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
    col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${f(dirty)} * vec3(0.4, 0.48, 0.66);
    float streak = 0.6 * sp(vec2(pw.x / 0.5, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.15, pw.y / 3.8)).b, run = smoothstep(0.7, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2); col *= 1.0 - clamp(smoothstep(0.0, 1.8, streak) * (0.2 + 0.7 * run), 0.0, 0.8) * ${f(dirty)} * vec3(0.5, 0.5, 0.54);
    float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${f(dirty)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); col *= 1.0 - 0.22 * exp(-pow((hole - 0.03) / 0.05, 2.0)); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`, normal: 'gHole' }), { tBrick: get('wall_col', true) });
}
/** a wall of grey brick, drawn: rows of 1/15 m, each brick with a shade of its own, light joints. Far away it becomes even */
const brick = () => withSpots(scan('brick', { skin: 'brick', bump: 0.7, rough: 0.92, head: `${NOISE} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`, colour: `vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.5 + 0.45 * k, 0.74, far); col *= mix(vec3(1.0), vec3(1.05, 0.99, 0.9), step(0.8, h21(id + 9.0)) * (1.0 - far)); col = mix(col, vec3(0.25, 0.245, 0.23), mix(joint * 0.6, 0.12, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.5); col *= 1.0 - 0.3 * damp * (0.8 + 0.3 * mid); col *= 0.96 + 0.07 * big; float bloom = smoothstep(0.7, 1.9, mid + 0.5 * big) * 0.22; col = mix(col, vec3(0.5, 0.5, 0.48), bloom); gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`, normal: 'gJoint' }));
const fade = 'float fw = max(fwidth(vAt.x), fwidth(vAt.y));', weave = (n, dark) => `{ ${fade} vec2 q = vAt * ${n.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${dark.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(0.5 + dark / 2 + 0.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${n.toFixed(1)})); }`;
const both = { side: THREE.DoubleSide };
export const M = {
  lime: plaster({ bare: -0.95, dirty: 0.75, under: [1.5, 1.4, 1.2], core: [0.9, 0.86, 0.78] }), limeOld: plaster({ bare: -0.1, dirty: 1, under: [1.6, 1.45, 1.2], core: [0.85, 0.8, 0.72] }), clay: plaster({ bare: -0.05, dirty: 0.9, under: [1.9, 1.5, 1.05], core: [0.95, 0.78, 0.58], soft: 0.25 }), brick: brick(),
  timber: scan('timber', { skin: 'timber', bump: 1.1, arm: !phone }), board: scan('board', { skin: 'board', bump: 0.6 }), stone: scan('stone', { skin: 'stone', bump: 1.2, arm: true }), mud: scan('mud', { bump: 1.1 }), tile: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.86 }),
  lane: scan('tile', { skin: 'tile', bump: 0.9, rough: 0.86, colour: `{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${SHOW.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }` }),
  iron: plain({ color: 0x2f2925, roughness: 0.55, metalness: 0.6 }), dark: plain({ color: 0x070504, roughness: 1 }), paper: plain({ color: 0xa08c69, emissive: 0xff9a48, emissiveIntensity: 0 }), lamp: plain({ color: 0xc2a878, emissive: 0xff9440, emissiveIntensity: 0 }), glow: plain({ color: 0xd8c8a8, emissive: 0xff9a4a, emissiveIntensity: 0.25, roughness: 0.8 }, { glow: true, colour: '{ float r = fract(vAt.x * 11.0); diffuseColor.rgb *= 0.82 + 0.25 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }' }),
  grass: plain({ color: 0xffffff, roughness: 0.75, ...both }, { wind: 0.06 }), leaf: plain({ color: 0xffffff, roughness: 0.6, ...both }, { wind: 0.045 }), cloth: plain({ color: 0xffffff, roughness: 0.95, ...both }, { wind: 0.018, colour: weave(260, 0.8) }), pot: plain({ color: 0xffffff, roughness: 0.5 }, { colour: 'diffuseColor.rgb *= vTint.rgb * 0.9;' }), straw: plain({ color: 0x957f58, ...both }, { colour: weave(55, 0.45) }), mat: plain({ color: 0x6f624c, ...both }, { colour: weave(22, 0.4) }), dye: plain({ color: 0xffffff, roughness: 0.08 })
};
export const ready = () => Promise.all(waiting);
/** gives a finished shape to three */
export function shape(m) { const g = new THREE.BufferGeometry(), a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm)); a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true); g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1)); g.computeBoundingSphere(); return g; }

// ---- the light
const sun = new THREE.DirectionalLight(0xffffff, 1), MIDDLE = world(0, -2, 0); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 24, bottom: -24, near: 1, far: 120 }); sun.shadow.bias = -0.0003; sun.shadow.normalBias = phone ? 0.04 : 0.025; sun.target.position.copy(MIDDLE); scene.add(sun, sun.target);
const MOODS = {
  day: { sky: 'day', from: [-24, -30, 44], sun: 0xfff0dc, power: 4.2, air: 1.0, exposure: 1.12, fog: [0xb4c0c8, 0.0048], glow: 0.3, lamp: 0, paper: 0, lamps: 0.6, turn: 1.2, street: 1.5, back: 0.8, bloom: 0.05, murk: [0.05, 0.056, 0.03] },
  evening: { sky: 'evening', from: [-48, -14, 17], sun: 0xffa061, power: 2.2, air: 0.75, exposure: 1.02, fog: [0x8d7f7c, 0.009], glow: 3.2, lamp: 2.2, paper: 0.12, lamps: 7, turn: -0.9, street: 1.35, back: 0.8, bloom: 0.16, murk: [0.02, 0.024, 0.02] }
};
if (rich) { Object.assign(MOODS.day, { power: 6.4, exposure: 1.02, inside: 2.2, fog: [0xb4c0c8, 0.003], back: 0.95, air: 1, street: 1, gain: 1.7, rays: 0.0005, bloom: 0.06 }); Object.assign(MOODS.evening, { sun: 0xffb27a, power: 3.0, inside: 1.2, exposure: 1.02, back: 0.42, air: 0.42, street: 1, gain: 0.85, fog: [0x4f4c5a, 0.006], glow: 1.5, lamp: 1.7, lamps: 8, rays: 0.0042, bloom: 0.12 }); }
export const lamps = []; export function lampAt(x, y, z, far = 7, k = 1) { if (lamps.length >= (phone ? 3 : 7)) return; const l = new THREE.PointLight(rich ? 0xffad66 : 0xff9d4f, 0, far, 1.6); l.position.copy(world(x, y, z)); l.k = k; if (rich && [0, 2, 3].includes(lamps.length)) { l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.camera.near = 0.35; l.shadow.bias = -0.004; l.shadow.normalBias = 0.03; l.shadow.radius = 3; } scene.add(l); lamps.push(l); }
const skies = {}, pm = new THREE.PMREMGenerator(three), sky = name => skies[name] ||= new HDRLoader().loadAsync(`sky/${name}.bin`).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; return { t, env: pm.fromEquirectangular(t).texture }; });
const cube = new THREE.WebGLCubeRenderTarget(phone ? 128 : 256, { type: THREE.HalfFloatType }), eye = new THREE.CubeCamera(0.1, 200, cube); let mood, air;
export async function set(name) {
  mood = name; const m = MOODS[name], [s, put] = await Promise.all([sky(m.sky), light(name, scene)]); if (mood !== name) return; put?.(); if (rays) rays.amount = m.rays; gain.value = m.gain || 1;
  scene.background = s.t; scene.environment = s.env; scene.backgroundIntensity = m.back; scene.environmentIntensity = m.air; scene.backgroundRotation.y = scene.environmentRotation.y = m.turn; scene.fog = new THREE.FogExp2(...m.fog); sun.position.copy(MIDDLE).add(world(...m.from)); sun.color.set(m.sun); sun.intensity = m.power; three.toneMappingExposure = m.exposure; bloom.strength = m.bloom; M.glow.emissiveIntensity = m.glow; M.lamp.emissiveIntensity = m.lamp; M.paper.emissiveIntensity = m.paper; for (const l of lamps) l.intensity = m.lamps * l.k; water.material.uniforms.murk.value.set(...m.murk); shade();
  // the light that comes back from the street itself: the sky seen from the middle, with houses and ground in it
  eye.position.copy(world(2, 4.5, 2.6)); const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping; water.visible = false; eye.update(three, scene); water.visible = true; three.toneMapping = tm; air?.dispose(); air = pm.fromCubemap(cube.texture); scene.environment = air.texture; scene.environmentIntensity = m.street; scene.environmentRotation.y = 0;
}
export const shade = () => { three.shadowMap.needsUpdate = true; };

// ---- the water: mirrors the street, moves a little, green and murky where one looks down
const pond = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0 }), below = new THREE.PerspectiveCamera(), cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000); three.clippingPlanes = [cut];
export const water = new THREE.Mesh(new THREE.PlaneGeometry(128, 6.02), new THREE.ShaderMaterial({ uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), tMirror: { value: pond.texture }, at: { value: new THREE.Matrix4() }, uTime: time, spots: { value: spots }, murk: { value: new THREE.Color() } }, fog: true,
  vertexShader: 'uniform mat4 at; varying vec4 vM; varying vec3 vW; varying float vFogDepth; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = at * w; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }',
  fragmentShader: `uniform sampler2D tMirror, spots; uniform float uTime; uniform vec3 murk, fogColor; uniform float fogDensity; varying vec4 vM; varying vec3 vW; varying float vFogDepth;
    vec2 slope(vec2 p) { return (texture2D(spots, p / 3.1 + vec2(uTime * 0.012, uTime * 0.004)).rg + texture2D(spots, p / 1.3 - vec2(uTime * 0.021, -uTime * 0.009)).ba - 1.0) + 0.5 * (texture2D(spots, p / 0.45 + uTime * 0.03).rb - 0.5); }
    void main() { vec3 v = normalize(cameraPosition - vW); float d = length(cameraPosition - vW); vec2 n = slope(vW.xz) * mix(0.09, 0.035, smoothstep(4.0, 30.0, d)); vec3 N = normalize(vec3(n.x, 1.0, n.y)); float f = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(N, v)), 4.2); vec2 q = vM.xy / vM.w + n * vec2(0.35, 0.8) / (1.0 + d * 0.12); vec3 m = min(texture2D(tMirror, q).rgb, vec3(5.0)); float edge = smoothstep(3.0, 2.2, abs(vW.z)); vec3 c = mix(murk * (0.55 + 0.45 * edge) * (1.0 + 0.5 * (texture2D(spots, vW.xz / 7.0).r - 0.5)) * 1.6, m, clamp(f * 1.15 + 0.12, 0.0, 1.0)); gl_FragColor = vec4(mix(c, fogColor, 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth)), 1.0); }` }));
water.rotation.x = -Math.PI / 2; water.position.y = WATER; scene.add(water);
export const state = { mirror: 1, frame: 0 };
function reflect() {
  if (camera.position.y < WATER) return; camera.updateMatrixWorld(); const m = camera.matrixWorld.elements, h = 2 * WATER; below.position.set(m[12], h - m[13], m[14]); below.up.set(m[4], -m[5], m[6]); below.lookAt(m[12] - m[8], h - (m[13] - m[9]), m[14] - m[10]); below.projectionMatrix.copy(camera.projectionMatrix); below.projectionMatrixInverse.copy(camera.projectionMatrixInverse); below.updateMatrixWorld();
  water.material.uniforms.at.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
  const tm = three.toneMapping; water.visible = false; cut.constant = -WATER; three.toneMapping = THREE.NoToneMapping; three.setRenderTarget(pond); three.clear(); deep.value = 0; three.render(scene, below); deep.value = 1; three.setRenderTarget(null); three.toneMapping = tm; cut.constant = 1000; water.visible = true;
}
/** is the water in sight at all? */
const box = new THREE.Box3(new THREE.Vector3(-64, WATER - 0.05, -3), new THREE.Vector3(64, WATER + 0.05, 3)), cone = new THREE.Frustum(), pv = new THREE.Matrix4();

// ---- the picture
const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 })); composer.addPass(new RenderPass(scene, camera));
export const ao = new GTAOPass(scene, camera, 4, 4); ao.updateGtaoMaterial({ radius: 0.3, distanceExponent: 1.5, thickness: 0.6, scale: 1.0, samples: 10 }); ao.blendIntensity = 0.75; ao.enabled = !phone; composer.addPass(ao);
const rays = rich ? new Air(camera, sun, () => ao.normalRenderTarget.depthTexture) : null; if (rays) composer.addPass(rays); export const work = () => bake(three, scene, water);
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.5); composer.addPass(bloom); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec4 c = texture2D(tDiffuse, v); vec2 q = v - .5; c.rgb *= 1. - dot(q, q) * .3; float g = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(g), c.rgb, 1.14); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .42); c.rgb += (r(gl_FragCoord.xy) - .5) * .014; gl_FragColor = c; }' }));
let ratio = Math.min(devicePixelRatio, phone ? 1.5 : 2);
export function size() { const w = innerWidth, h = innerHeight, k = phone ? 0.4 : rich ? 0.85 : 0.6; three.setPixelRatio(ratio); three.setSize(w, h); composer.setPixelRatio(ratio); composer.setSize(w, h); pond.setSize(Math.round(w * ratio * k), Math.round(h * ratio * k)); camera.aspect = w / h; camera.fov = w > h ? 62 : 74; camera.updateProjectionMatrix(); } addEventListener('resize', size);
/** far(true) shows only the light versions while the mirror is drawn */
let used = 0; export function draw(t, far) { time.value = t; if (rich && mood) { used += (dim(camera.position) - used) * (still ? 1 : 0.035); three.toneMappingExposure = MOODS[mood].exposure * (1 + (MOODS[mood].inside - 1) * used); } three.info.reset(); camera.updateMatrixWorld(); cone.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); if (state.mirror && state.frame++ % state.mirror === 0 && cone.intersectsBox(box)) { far(true); reflect(); far(false); } composer.render(); }
/** a slow device gets a simpler picture, step by step. Gives back how far the full versions reach now */
let heavy = 0; export function lighter() { heavy++; if (rays?.enabled) rays.enabled = false; else if (ao.enabled) ao.enabled = false; else if (state.mirror < 2) state.mirror = 2; else if (ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.82); size(); } else state.mirror = Math.min(4, state.mirror + 1); return heavy; }
