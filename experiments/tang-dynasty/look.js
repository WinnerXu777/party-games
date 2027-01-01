// Tang city: camera, sun, sky, haze, water, hills far away and the finish of the picture, for day, evening and night.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { depthFor, ownDepth } from '../daily-life/corners.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GAIT, M, phone, rich, spots, time, night, sunDir, haze, hazeSun, hazeAt, HAZE, hazeUniforms, part, ready as pictures, neutralise } from './surfaces.js';
import { wob, smooth, mix } from './kit.js';
const TINY = /^(stud|fruit|lamp|bolt|scroll|bowl|ewer|clump)/;
export { M, phone, rich, part };
const ask = new URLSearchParams(location.search);
export const still = ask.has('still'), full = ask.has('full'), WATER = -1.1;
export const world = (x, y, z) => new THREE.Vector3(x, z, -y);

export const three = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
three.shadowMap.enabled = true; three.shadowMap.type = THREE.PCFShadowMap; three.shadowMap.autoUpdate = false; three.toneMapping = THREE.AgXToneMapping; three.info.autoReset = false; document.body.prepend(three.domElement);
export const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(56, 1, 0.12, 1400), plan = new THREE.Group(); plan.rotation.x = -Math.PI / 2; scene.add(plan);

// ---- sky: a photographed sky on a dome, turned so that its sun stands where ours does
const SKIES = { puffy: 0.595, sunset: 0.6118, stars: 0.5989 }, skyPics = {}, loader = new THREE.TextureLoader();
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...hazeUniforms, uPic: { value: null }, uTurn: { value: 0 }, uGain: { value: 1 }, uTone: { value: new THREE.Color(1, 1, 1) }, uDisc: { value: new THREE.Color() }, uSize: { value: 0.9995 }, uGround: { value: new THREE.Color(0) }, uEnv: { value: 0 }, uBand: { value: 0.16 } },
  vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0); }',
  fragmentShader: `varying vec3 vD; uniform sampler2D uPic; uniform float uTurn, uGain, uSize, uEnv, uBand; uniform vec3 uTone, uDisc, uGround; ${HAZE}
    void main() { vec3 d = normalize(vD); float e = degrees(asin(clamp(d.y, -1.0, 1.0))); vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + 0.5 + uTurn, 1.0 - (90.0 - max(e, 0.0)) / 94.0); vec3 c = texture2D(uPic, uv).rgb; c = c * c * uGain * uTone;
      float s = max(dot(d, uSunDir), 0.0); vec3 h = mix(uHaze, uHazeSun, pow(s, 6.0)); c = mix(c, h, exp(-max(d.y, 0.0) / uBand) * 0.92); if (uEnv < 0.5) c += uDisc * (smoothstep(uSize, uSize + 0.00012, s) * 6.0 + 0.10 * pow(s, 900.0) + 0.02 * pow(s, 60.0)); else c = mix(c, uGround, smoothstep(0.02, -0.06, d.y)); gl_FragColor = vec4(c, 1.0); }` });
const dome = new THREE.Mesh(new THREE.SphereGeometry(5, 48, 32), skyMat); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome);
const envScene = new THREE.Scene(), envDome = new THREE.Mesh(dome.geometry, skyMat); envDome.frustumCulled = false; envScene.add(envDome); const pmrem = new THREE.PMREMGenerator(three); let env = null;

// ---- light
const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 2048 : 4096); Object.assign(sun.shadow.camera, { near: 10, far: 300, left: -78, right: 78, top: 70, bottom: -70 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.2; sun.shadow.autoUpdate = false; sun.target.position.copy(world(0, 8, 0)); scene.add(sun, sun.target);
/** shadows that wait to be drawn again. One in a picture, or the visitor feels a jerk: first the sun, then the lanterns one by one. A lantern that lights up is still dark then */
const due = { sun: false, lamps: new Set() }; export const LAMPLIT = 5;
function renew() { if (still) { sun.shadow.needsUpdate ||= due.sun; for (const l of due.lamps) l.shadow.needsUpdate = true; due.lamps.clear(); } else if (due.sun) sun.shadow.needsUpdate = true; else for (const l of due.lamps) { l.shadow.needsUpdate = true; due.lamps.delete(l); break; } due.sun = false; three.shadowMap.needsUpdate = sun.shadow.needsUpdate || pool.some(l => l.castShadow && l.shadow.needsUpdate); }
/** the picture of the shadows goes along with the visitor: fine round somebody in a street, wide for somebody in the air */
let shadeAt = [0, 8, 78]; export function shadeRound(x, y, z, yaw) {
  const r = z > 14 ? 128 : 70, far = z > 14 ? Math.min(90, z * 1.6) : 22, a = x + Math.sin(yaw) * far, b = y + Math.cos(yaw) * far; if (r === shadeAt[2] && Math.hypot(a - shadeAt[0], b - shadeAt[1]) < (z > 14 ? 24 : 14)) return; shadeAt = [a, b, r]; const c = sun.shadow.camera;
  if (c.right !== r) { Object.assign(c, { left: -r, right: r, top: r * 0.9, bottom: -r * 0.9 }); c.updateProjectionMatrix(); } sun.target.position.copy(world(a, b, 0)); sun.target.updateMatrixWorld(); sun.position.copy(sun.target.position).addScaledVector(sunDir.value, 150); due.sun = true;
}
const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.3); scene.add(hemi);
/** every lantern of the city could shine; only the nearest few are lit as real lights */
const POOL = phone ? 4 : rich ? 12 : 8, CAST = rich ? 3 : 0, pool = Array.from({ length: POOL }, (_, i) => { const l = new THREE.PointLight(0xffa050, 0, 15, 1.7); if (i < CAST) { l.castShadow = true; l.shadow.mapSize.setScalar(1024); l.shadow.bias = -0.002; l.shadow.normalBias = 0.03; l.shadow.radius = 3; l.shadow.autoUpdate = false; Object.assign(l.shadow.camera, { near: 0.42, far: 30 }); l.shadow.camera.layers.set(LAMPLIT); } l.userData = { want: 0, have: 0, key: -1 }; scene.add(l); return l; }), KINDS = { 'lamp-red': [0xff7f42, 11], 'lamp-warm': [0xffa858, 7], 'lamp-big': [0xff8246, 22], 'lamp-small': [0xffa050, 3.4], 'lamp-oil': [0xffa050, 8], stonelamp: [0xffa050, 9] }; let lamps = [];
export function setLamps(stamps) { lamps = []; for (const s of stamps) { const k = KINDS[s.name]; if (!k) continue; const p = [s.p[0], s.p[1], s.p[2] + (s.name === 'stonelamp' ? 2 : -0.1)], near = lamps.find(l => Math.hypot(l.p[0] - p[0], l.p[1] - p[1], l.p[2] - p[2]) < 3.2); if (near) near.w = Math.min(near.w + k[1] * 0.45, 44); else lamps.push({ p, c: k[0], w: k[1] }); }
  // a tree of lamps or a hung stage has dozens close together: they share what light is pleasant there
  const all = lamps.map(l => lamps.reduce((n, q) => n + (Math.hypot(l.p[0] - q.p[0], l.p[1] - q.p[1], l.p[2] - q.p[2]) < 7 ? q.w : 0), 0)); lamps.forEach((l, i) => { l.w *= Math.min(1, 34 / all[i]); }); }
export function chooseLamps(x, y, z, yaw) { const fx = Math.sin(yaw), fy = Math.cos(yaw), best = lamps.map((l, i) => { const dx = l.p[0] - x, dy = l.p[1] - y, d = Math.hypot(dx, dy, l.p[2] - z), ahead = (dx * fx + dy * fy) / Math.max(d, 0.1); return [d * (ahead > 0 ? 1 : 2.2) / Math.sqrt(l.w), i]; }).sort((a, b) => a[0] - b[0]).slice(0, POOL).map(v => v[1]); share(pool.slice(0, CAST), best.slice(0, CAST)); share(pool.slice(CAST), best.slice(CAST)); }
/** gives lamps to lights: a light keeps its lamp while that is wanted; a free one fades in at a new place. The first lights throw shadows, so they get the nearest lamps */
function share(lights, best) { for (const l of lights) if (!best.includes(l.userData.key)) l.userData.want = 0; else best.splice(best.indexOf(l.userData.key), 1); for (const l of lights) if (l.userData.want === 0 && best.length && l.userData.have < 0.02) { const i = best.shift(), q = lamps[i]; l.userData.key = i; l.userData.want = q.w; l.position.copy(world(...q.p)); l.color.setHex(q.c); l.distance = 9 + q.w * 0.5; if (l.castShadow) due.lamps.add(l); } }

// ---- moods
const MOODS = {
  day: { sky: 'puffy', sun: [-0.52, 0.60, 0.62], col: 0xffdcaa, int: 5.2, gain: 2.5, tone: [1.0, 1.0, 1.02], ground: [0.30, 0.25, 0.18], env: 0.7, hemi: [0xbfd4ee, 0xb8946a, 0.34], haze: 0xb9c9d8, hazeSun: 0xf4e2c4, at: [0.0013, 0.02], band: 0.13, disc: [1, 0.92, 0.75], exp: 1.12, lamp: 0.13, night: 0.0, deep: 0x15302b, bloom: [0.1, 1.5], grade: [1.24, 1.26, 0.2], warm: [1.02, 1.0, 0.97] },
  evening: { sky: 'sunset', sun: [-0.60, 0.27, 0.66], col: 0xffa058, int: 5.4, gain: 1.9, tone: [1.06, 0.93, 0.92], ground: [0.26, 0.17, 0.11], env: 0.62, hemi: [0x9a93b8, 0x80583a, 0.3], haze: 0xb48f86, hazeSun: 0xffb070, at: [0.0022, 0.022], band: 0.11, disc: [1, 0.55, 0.25], exp: 1.0, lamp: 0.75, night: 0.5, deep: 0x142422, bloom: [0.24, 1.2], grade: [1.2, 1.2, 0.26], warm: [1.03, 0.99, 0.97] },
  night: { sky: 'stars', sun: [-0.42, 0.62, 0.50], col: 0x86a8e6, int: 1.15, gain: 0.1, tone: [0.62, 0.85, 1.35], ground: [0.012, 0.012, 0.016], env: 1.4, hemi: [0x5a74a6, 0x3a3038, 0.36], haze: 0x101a2c, hazeSun: 0x2a3a58, at: [0.0040, 0.03], band: 0.1, disc: [0.55, 0.65, 0.85], exp: 1.18, lamp: 1.05, night: 1.0, deep: 0x05090c, bloom: [0.3, 1.0], grade: [1.08, 1.0, 0.3], warm: [1.0, 1.0, 1.02] }
};
export let currentMood = 'day'; let now = MOODS.day;
export async function mood(name) {
  const m = MOODS[name] || MOODS.day; if (!skyPics[m.sky]) { const t = await loader.loadAsync(`assets/sky/${m.sky}.webp`); t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; skyPics[m.sky] = t; }
  now = m; currentMood = name; const u = skyMat.uniforms; sunDir.value.set(m.sun[0], m.sun[1], m.sun[2]).normalize(); u.uPic.value = skyPics[m.sky]; u.uTurn.value = SKIES[m.sky] - (Math.atan2(sunDir.value.z, sunDir.value.x) / (2 * Math.PI) + 0.5); u.uGain.value = m.gain; u.uTone.value.setRGB(...m.tone); u.uDisc.value.setRGB(...m.disc).multiplyScalar(name === 'night' ? 0.8 : 4); u.uSize.value = name === 'night' ? 0.99975 : 0.99985; u.uGround.value.setRGB(...m.ground); u.uBand.value = m.band;
  haze.value.setHex(m.haze); hazeSun.value.setHex(m.hazeSun); hazeAt.value.set(m.at[0], m.at[1], 0, 0); night.value = m.night;
  u.uEnv.value = 1; const old = env; env = pmrem.fromScene(envScene, 0, 0.1, 20); old?.dispose(); u.uEnv.value = 0; scene.environment = env.texture; scene.environmentIntensity = m.env;
  sun.position.copy(sun.target.position).addScaledVector(sunDir.value, 150); sun.color.setHex(m.col); sun.intensity = m.int; hemi.color.setHex(m.hemi[0]); hemi.groundColor.setHex(m.hemi[1]); hemi.intensity = m.hemi[2]; three.toneMappingExposure = m.exp; water.uniforms.uDeep.value.setHex(m.deep); water.uniforms.uSun.value.setHex(m.col).multiplyScalar(m.int);
  bloom.strength = m.bloom[0]; bloom.threshold = m.bloom[1]; grade.uniforms.uCon.value = m.grade[0]; grade.uniforms.uSat.value = m.grade[1]; grade.uniforms.uVig.value = m.grade[2]; grade.uniforms.uWarm.value.set(...m.warm); shade();
}
export const shade = () => { due.sun = true; for (const l of pool) if (l.castShadow) due.lamps.add(l); };

// ---- water: the river and the pond lie at one height, so one mirror picture serves both
const mirror = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 0 : 2 }), eye = new THREE.PerspectiveCamera(), toMirror = new THREE.Matrix4();
const water = new THREE.ShaderMaterial({ uniforms: { ...hazeUniforms, uMirror: { value: mirror.texture }, uTo: { value: toMirror }, spots: { value: spots }, uTime: time, uDeep: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uNight: night },
  vertexShader: 'uniform mat4 uTo; varying vec4 vM; varying vec3 vWp; varying vec2 vE; attribute vec2 edge; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWp = w.xyz; vE = edge; vM = uTo * w; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform sampler2D uMirror, spots; uniform float uTime, uNight; uniform vec3 uDeep, uSun; varying vec4 vM; varying vec3 vWp; varying vec2 vE; ${HAZE}
    vec2 wave(vec2 p, float t) { return (texture2D(spots, p + vec2(t, t * 0.6)).rg - 0.5) + (texture2D(spots, p * 1.9 - vec2(t * 0.8, -t)).gb - 0.5); }
    void main() { vec3 V = cameraPosition - vWp; float l = length(V); V /= l; vec2 p = vWp.xz * vec2(0.045, 0.09); float t = uTime * 0.008; vec2 g = wave(p, t) * 0.9 + wave(p * 4.3, t * 2.4) * 0.75 * smoothstep(90.0, 8.0, l); g *= 0.30 * mix(1.0, 0.35, smoothstep(10.0, 120.0, l)); vec3 N = normalize(vec3(g.x * 0.42, 1.0, g.y * 0.42));
      vec2 uv = vM.xy / vM.w + g * vec2(0.035, 0.075); vec3 r = min(texture2D(uMirror, clamp(uv, 0.002, 0.998)).rgb, vec3(12.0)); float fres = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 4.2); float d = 1.0 - smoothstep(0.0, 1.7, vE.x); vec3 body = mix(uDeep, uDeep * vec3(2.6, 2.1, 1.35), d * 0.8) * (0.75 + 0.5 * texture2D(spots, vWp.xz * 0.02).r) * (0.35 + dot(uSun, vec3(0.16)) * max(uSunDir.y, 0.1));
      vec3 c = mix(body, r * vec3(0.90, 0.94, 0.93), clamp(fres * 0.92 + 0.06, 0.0, 1.0)); vec3 H = normalize(uSunDir + V); c += uSun * (pow(max(dot(normalize(vec3(g.x * 0.9, 1.0, g.y * 0.9)), H), 0.0), 420.0) * 1.6); gl_FragColor = vec4(hazed(c, vWp, cameraPosition), 1.0); }` });
const waters = [];
/** water over a box; edge says how far each corner lies from the bank */
export function pool2(x0, y0, x1, y1, { nx = 1, ny = 12 } = {}) { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, nx, ny), p = g.attributes.position, e = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) e[i * 2] = Math.min((y1 - y0) / 2 - Math.abs(p.getY(i)), nx > 1 ? (x1 - x0) / 2 - Math.abs(p.getX(i)) : 99); g.setAttribute('edge', new THREE.BufferAttribute(e, 2)); const m = new THREE.Mesh(g, water); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, WATER); plan.add(m); waters.push(m); watch(m); return m; }
/** what quarter.js changes for the mirror picture */ export const mirrored = { before() {}, after() {} };
const hidden = []; export const hide = o => hidden.push(o); let turnNo = 0;
const cut = new THREE.Vector4(), clip = new THREE.Vector4(), flat = new THREE.Plane();
// The mirror picture is drawn only while water is really in view: the graphics card tells whether any point of it was painted in the last pictures, so that water behind a wall costs nothing
const gl = three.getContext(); let turn = 0;
function watch(w) {
  w.renderOrder = 50; if (!gl.createQuery) return; const g = w.userData.glance = { q: gl.createQuery(), open: false, asked: false, seen: true, turn: 0 };
  w.onBeforeRender = (r, s, c) => { if (c !== camera) return; g.turn = turn; if (!g.asked) { gl.beginQuery(gl.ANY_SAMPLES_PASSED, g.q); g.open = true; } }; w.onAfterRender = () => { if (g.open) { gl.endQuery(gl.ANY_SAMPLES_PASSED); g.open = false; g.asked = true; } };
}
function waterSeen() {
  turn++; if (camera.position.y <= WATER) return false; let any = false;
  for (const w of waters) { const g = w.userData.glance; if (!g) return true; if (g.asked && gl.getQueryParameter(g.q, gl.QUERY_RESULT_AVAILABLE)) { g.seen = !!gl.getQueryParameter(g.q, gl.QUERY_RESULT); g.asked = false; } if (g.turn < turn - 2) g.seen = false; any ||= g.seen; }
  return any || still && !ask.has('desk');
}
function reflect() {
  if (phone && !still && turnNo++ % 2) return; if (!waterSeen()) return;
  eye.copy(camera); eye.position.y = 2 * WATER - camera.position.y; const f = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion); f.y *= -1; up.y *= -1; eye.up.copy(up); eye.lookAt(eye.position.clone().add(f)); eye.updateMatrixWorld(); eye.projectionMatrix.copy(camera.projectionMatrix);
  toMirror.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
  flat.set(new THREE.Vector3(0, 1, 0), -WATER + 0.02).applyMatrix4(eye.matrixWorldInverse); clip.set(flat.normal.x, flat.normal.y, flat.normal.z, flat.constant); const P = eye.projectionMatrix, e = P.elements; cut.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(cut)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w; eye.projectionMatrixInverse.copy(P).invert();
  const tm = three.toneMapping; three.toneMapping = THREE.NoToneMapping; for (const o of [...waters, ...hidden]) o.visible = false; mirrored.before(); const due = three.shadowMap.needsUpdate; three.shadowMap.needsUpdate = false; three.setRenderTarget(mirror); three.clear(); three.render(scene, eye); three.setRenderTarget(null); three.shadowMap.needsUpdate = due; mirrored.after(); for (const o of [...waters, ...hidden]) o.visible = true; three.toneMapping = tm;
}

// ---- hills around the town: a ring of ground that rises, cut open where the river runs
export function hills(riverY) {
  const A = phone ? 180 : 300, B = 34, pos = [], tint = [], idx = [], c = new THREE.Color(); for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = i / A * 2 * Math.PI, r = 215 + 780 * (j / B) ** 1.7, x = Math.cos(a) * r, y = Math.sin(a) * r, k = smooth(255, 620, r), n = 0.5 + 0.5 * wob(x, y, 0, 95), m = Math.abs(wob(x, y, 40, 55)), open = smooth(24, 150, Math.abs(y - riverY)), h = -0.3 + k * open * (22 + 105 * n * n * k + 34 * (1 - m) * k) + open * smooth(225, 290, r) * 3 * n; pos.push(x, y, h); const f = 0.75 + 0.35 * wob(x, y, h, 16), g = smooth(0.2, 0.9, wob(x, y, 9, 40)); tint.push(...[mix(0.045, 0.10, g) * f, mix(0.072, 0.115, g) * f, mix(0.03, 0.045, g) * f].map(v => Math.sqrt(v) * 200), 255); }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const q = j * (A + 1) + i; idx.push(q, q + A + 1, q + 1, q + 1, q + A + 1, q + A + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('tint', new THREE.BufferAttribute(new Uint8Array(tint), 4, true)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, part(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }), { colour: '{ float n = sp(vWp.xz * 0.012 + vWp.y * 0.02).r + sp(vWp.xz * 0.05 + vWp.y * 0.06).g * 0.8; diffuseColor.rgb *= 1.0 + 0.28 * n; }' })); m.name = 'hills'; plan.add(m);
}

// ---- smoke from incense and stoves
export function smoke(x, y, z, size = 1) { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...hazeUniforms, spots: { value: spots }, uTime: time, uNight: night }, vertexShader: 'varying vec2 vU; uniform float uTime; void main() { vU = uv; vec4 c = modelMatrix * vec4(0.0, position.y, 0.0, 1.0); c.x += sin(uTime * 0.7 + uv.y * 4.0) * 0.35 * uv.y * uv.y + uv.y * uv.y * 0.9; vec3 s = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0])); c.xyz += s * position.x * (0.25 + uv.y); gl_Position = projectionMatrix * viewMatrix * c; }', fragmentShader: 'uniform sampler2D spots; uniform float uTime, uNight; uniform vec3 uHaze; varying vec2 vU; void main() { float a = smoothstep(0.0, 0.5, vU.x) * smoothstep(1.0, 0.5, vU.x) * smoothstep(0.0, 0.06, vU.y) * pow(1.0 - vU.y, 1.3); float n = texture2D(spots, vec2(vU.x * 0.35, vU.y * 0.45 - uTime * 0.05)).r * texture2D(spots, vec2(vU.x * 0.8 + 0.3, vU.y * 0.9 - uTime * 0.085)).g; gl_FragColor = vec4(mix(uHaze * 1.15, vec3(0.05, 0.045, 0.05), uNight * 0.7), clamp(a * smoothstep(0.12, 0.42, n) * 0.75, 0.0, 1.0)); }' }); const g = new THREE.PlaneGeometry(1.3 * size, 5 * size, 1, 14); g.translate(0, 2.5 * size, 0); const o = new THREE.Mesh(g, m); o.position.copy(world(x, y, z)); o.frustumCulled = false; scene.add(o); hidden.push(o); }
/** petals in the wind around a place */
export function petals(x, y, z, r, n) { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() * 2 - 1) * r; p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = (Math.random() * 2 - 1) * r; s[i] = Math.random(); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 1)); const o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: time, uNight: night, uPx: { value: 1 } }, vertexShader: 'attribute float seed; uniform float uTime; varying float vS; void main() { vS = seed; float t = fract(position.y + uTime * (0.03 + 0.03 * seed)); vec3 q = vec3(position.x + sin(uTime * 0.8 + seed * 40.0) * 0.8 + t * 3.0, (1.0 - t) * 4.2, position.z + cos(uTime * 0.6 + seed * 70.0) * 0.7); vec4 v = modelViewMatrix * vec4(q, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = clamp(46.0 / -v.z, 1.5, 9.0); }', fragmentShader: 'uniform float uNight; varying float vS; void main() { vec2 d = gl_PointCoord - 0.5; if (dot(d, d) * (1.0 + 3.0 * vS) > 0.2) discard; gl_FragColor = vec4(vec3(1.0, 0.62, 0.70) * mix(1.0, 0.12, uNight), 0.9); }' })); o.position.copy(world(x, y, z)); o.frustumCulled = false; scene.add(o); hidden.push(o); }

// ---- the finish
const composer = new EffectComposer(three, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: depthFor(THREE) })); composer.addPass(new RenderPass(scene, camera)); let ao = null;
// The shade in corners takes the depth of the picture just drawn and works the normals out of it, so that the city is not drawn a second time for it (daily-life/corners.js)
if (rich) { ao = new GTAOPass(scene, camera, 4, 4); ao.updateGtaoMaterial({ radius: 0.55, distanceExponent: 1.4, thickness: 0.8, scale: 1.1, samples: 12 }); ao.blendIntensity = 0.85; ownDepth(THREE, composer, ao); composer.addPass(ao); }
// one broken pixel would be smeared over the whole picture by the bloom: drop it here
if (rich || still) composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = dot(c.rgb, vec3(1.0)) < 200.0 && min(c.r, min(c.g, c.b)) >= 0.0 ? c : vec4(0.0, 0.0, 0.0, 1.0); }' }));
export const lighten = () => { if (ao) ao.enabled = false; };
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.1, 0.6, 1.4); composer.addPass(bloom); composer.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uCon: { value: 1 }, uSat: { value: 1 }, uVig: { value: 0.2 }, uWarm: { value: new THREE.Vector3(1, 1, 1) }, uPx: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; uniform vec3 uWarm; uniform vec2 uPx; varying vec2 vUv; void main() { vec3 c = texture2D(tDiffuse, vUv).rgb, n = (texture2D(tDiffuse, vUv + vec2(uPx.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(uPx.x, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, uPx.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, uPx.y)).rgb) * 0.25; c += clamp(c - n, -0.08, 0.08) * 0.35; c *= uWarm; c = (c - 0.46) * uCon + 0.46; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, uSat); c *= 1.0 - smoothstep(0.35, 0.95, distance(vUv, vec2(0.5))) * uVig; gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }' }); composer.addPass(grade);

let scaleNow = 1, wide = 1, high = 1; export const fineness = () => scaleNow;
export function size(w, h, k = scaleNow) { wide = w; high = h; scaleNow = k; const d = Math.min(window.devicePixelRatio || 1, 2) * k; three.setPixelRatio(d); three.setSize(w, h, false); three.domElement.style.width = `${w}px`; three.domElement.style.height = `${h}px`; camera.aspect = w / h; camera.fov = w < h ? 68 : 56; camera.updateProjectionMatrix(); composer.setPixelRatio(d); composer.setSize(w, h); mirror.setSize(Math.round(w * d * (phone ? 0.4 : 0.6)), Math.round(h * d * (phone ? 0.4 : 0.6))); grade.uniforms.uPx.value.set(1 / (w * d), 1 / (h * d)); }
export const finer = k => size(wide, high, k);
let eyeOpen = 1, eyeWant = 1; export const adapt = dark => { eyeWant = dark ? (now === MOODS.day ? 2.0 : now === MOODS.night ? 0.72 : 1.0) : 1; };
export function step(dt) { time.value += dt; eyeOpen += (eyeWant - eyeOpen) * (still ? 1 : Math.min(1, dt * 2.2)); three.toneMappingExposure = now.exp * eyeOpen; for (const l of pool) { const u = l.userData; u.have += (u.want - u.have) * Math.min(1, still ? 1 : dt * 5); l.intensity = u.have * now.lamp * 2.4 * (1 + 0.05 * Math.sin(time.value * 9 + l.id) + 0.04 * Math.sin(time.value * 23 + l.id * 2)); } }
export function draw() { three.info.reset(); reflect(); renew(); composer.render(); }
export const ready = () => pictures().then(neutralise);
export const work = () => ({ calls: three.info.render.calls, tris: three.info.render.triangles });
export function shape(m) { const g = new THREE.BufferGeometry(), a = (n, d, w, norm) => g.setAttribute(n, new THREE.BufferAttribute(d.slice(0, m.k * w), w, norm)); a('position', m.p, 3); a('normal', m.n, 4, true); a('uv', m.t, 2); a('tint', m.c, 4, true); g.setIndex(new THREE.BufferAttribute(m.k > 65535 ? new Uint32Array(m.f) : new Uint16Array(m.f), 1)); g.computeBoundingSphere(); return g; }
