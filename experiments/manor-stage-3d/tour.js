// Free-walk tour of the Opera Stage.
// It comes in two looks. `live` (manor.js): the whole place as real 3D, drawn live. `pictures`: the older way below, for devices that cannot load or draw the 3D. ?look=live or ?look=pictures chooses one, and the page remembers it.
// Pictures: each viewpoint is a Blender Cycles 360° render plus a depth map of the same view (panos/v2/pano_<id>.webp, depth_<id>.webp).
// The depth map turns the picture into real geometry (small patches of surface, each at its own distance), so when you walk away
// from the spot where it was taken the picture parallaxes correctly. The nearest viewpoints are blended, and where one of them
// has nothing to show (stretched surfaces, things it could not see) another fills in.
import * as THREE from 'three';
import { createSound } from './audio.js';
import { createManor } from './manor.js';

// World axes: x east, y north (metres, same as the Blender scene). Three.js: x east, y up, -z north.
// cz = height of the camera that took the picture (absolute); main = shown as a chip; snd = which sound mix plays here.
const NODES = [
  { id: 'gate',      zh: '门口',   en: 'Garden Gate', main: 1, snd: 'gate',   p: [0, -15.2],   cz: 1.65, yaw: 0,
    blurb: 'Lanterns sway over the gate. Somewhere ahead a stage waits in the dark.' },
  { id: 'path',      zh: '花径',   en: 'Garden Path', snd: 'gate',   p: [0, -9.5],    cz: 1.65, yaw: 0,
    blurb: 'The path opens onto a courtyard strung with lanterns.' },
  { id: 'courtyard', zh: '庭院',   en: 'Courtyard',   main: 1, snd: 'court',  p: [0, -3.0],    cz: 1.65, yaw: 0,
    blurb: 'Tea tables for the audience, bonsai by the stairs, a string of paper lanterns.' },
  { id: 'court_w',   zh: '西庭',   en: 'West Court',  snd: 'court',  p: [-6.0, -3.0], cz: 1.65, yaw: 0,
    blurb: 'Empty stools where the audience sat, the pond just beyond the wall.' },
  { id: 'court_e',   zh: '东庭',   en: 'East Court',  snd: 'court',  p: [6.0, -3.0],  cz: 1.65, yaw: 0,
    blurb: 'Cold tea, a forgotten fan, the stage glowing ahead.' },
  { id: 'front',     zh: '台阶',   en: 'Stage Steps', snd: 'court',  p: [0, 2.4],     cz: 1.65, yaw: 0,
    blurb: 'The stairs rise to the stage. Painted waves, gold trim, no one in sight.' },
  { id: 'front_w',   zh: '西廊',   en: 'West Arcade', snd: 'court',  p: [-7.0, 2.4],  cz: 1.65, yaw: 0,
    blurb: 'The arcade leads to the drum wing and, further west, a stone bridge.' },
  { id: 'front_e',   zh: '东廊',   en: 'East Arcade', snd: 'court',  p: [7.0, 2.4],   cz: 1.65, yaw: 0,
    blurb: 'The arcade leads to the string wing and, further east, a stone bridge.' },
  { id: 'stage',     zh: '戏台',   en: 'Opera Stage', main: 1, snd: 'stage',  p: [0, 7.0],     cz: 2.64, yaw: Math.PI,
    blurb: 'Painted curtains and costumes left mid-scene.' },
  { id: 'wing_w',    zh: '鼓乐厢', en: 'Drum Wing',   main: 1, snd: 'wingW',  p: [-5.9, 8.3],  cz: 2.12, yaw: -Math.PI / 2,
    blurb: 'A great drum, a hanging gong, and a rack of costumes waiting for the next act.' },
  { id: 'wing_e',    zh: '弦乐厢', en: 'String Wing', main: 1, snd: 'wingE',  p: [5.9, 8.5],   cz: 2.12, yaw: Math.PI / 2,
    blurb: 'Stools for the players, a zither on its trestles, and a pipa resting on its stand.' },
  { id: 'bridge',    zh: '东桥',   en: 'East Bridge', main: 1, snd: 'bridge', p: [19.0, 1.8],  cz: 1.65, yaw: -Math.PI / 2,
    blurb: 'The pond is black glass; the courtyard glows across the water.' },
  { id: 'hall_gate', zh: '月门',   en: 'Moon Gate',   snd: 'bridge', p: [28.0, 1.8],  cz: 1.65, yaw: Math.PI / 2, far: 1,
    blurb: 'A round gate in the garden wall. Paper windows glow behind it.' },
  { id: 'hall',      zh: '祠堂',   en: 'Ancestral Hall', main: 1, snd: 'wingE', p: [39.3, 1.8], cz: 2.1, yaw: Math.PI / 2, far: 1,
    blurb: 'Rows of name tablets, white cloth, and two paper servants who keep the dead company.' },
  { id: 'bridge_w',  zh: '西桥',   en: 'West Bridge', main: 1, snd: 'bridge', p: [-19.0, 1.8], cz: 1.65, yaw: Math.PI / 2,
    blurb: 'The same pond from the other side. Lantern light shivers on the water.' },
  // intermediate viewpoints (no name of their own: `of` is the place they belong to). They are what keeps the picture good while you walk.
  { id: 'n01', of: 'bridge', p: [13.5, 1.8], cz: 1.65, yaw: -Math.PI / 2 },
  { id: 'n02', of: 'bridge_w', p: [-13.5, 1.8], cz: 1.65, yaw: Math.PI / 2 },
  { id: 'n03', of: 'court_w', p: [-9.0, -8.0], cz: 1.65, yaw: 0 },
  { id: 'n04', of: 'court_e', p: [9.0, -8.0], cz: 1.65, yaw: 0 },
  { id: 'n05', of: 'path', p: [-5.0, -10.0], cz: 1.65, yaw: 0 },
  { id: 'n06', of: 'path', p: [5.0, -10.0], cz: 1.65, yaw: 0 },
  { id: 'n07', of: 'court_w', p: [-9.0, -1.0], cz: 1.65, yaw: 0 },
  { id: 'n08', of: 'court_e', p: [9.0, -1.0], cz: 1.65, yaw: 0 },
  { id: 'n09', of: 'wing_e', p: [9.0, 6.0], cz: 2.12, yaw: 0 },
  { id: 'n10', of: 'courtyard', p: [-3.0, -6.0], cz: 1.65, yaw: 0 },
  { id: 'n11', of: 'courtyard', p: [3.0, -6.0], cz: 1.65, yaw: 0 },
  { id: 'n12', of: 'front', p: [-4.0, 4.0], cz: 1.65, yaw: 0 },
  { id: 'n13', of: 'front', p: [4.0, 4.0], cz: 1.65, yaw: 0 },
  { id: 'n14', of: 'stage', p: [-3.0, 10.0], cz: 2.64, yaw: 0 },
  { id: 'n15', of: 'stage', p: [2.0, 10.0], cz: 2.64, yaw: 0 },
  { id: 'n16', of: 'wing_w', p: [-9.0, 8.0], cz: 2.12, yaw: 0 },
  { id: 'n17', of: 'court_w', p: [-9.0, -5.0], cz: 1.65, yaw: 0 },
  { id: 'n18', of: 'wing_w', p: [-8.0, 5.0], cz: 1.93, yaw: 0 },
  { id: 'n19', of: 'court_e', p: [9.0, -5.0], cz: 1.65, yaw: 0 },
  { id: 'n20', of: 'gate', p: [0, -12.4], cz: 1.65, yaw: 0 },
];
const BEYOND = NODES.filter(n => n.far); for (const n of BEYOND) NODES.splice(NODES.indexOf(n), 1);      // places that exist in the real 3D only and open once they have arrived
const BYID = Object.fromEntries([...NODES, ...BEYOND].map(n => [n.id, n]));
const MAIN = NODES.filter(n => n.main);
const zoneOf = n => BYID[n.of] || n;
const EYE = 1.65, DW = 1024, DH = 512, TS = 64, RADIUS = 0.28, SPEED = 2.1;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const ease = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

// ---------------------------------------------------------------- renderer
const canvas = $('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch (e) { fail('This browser could not start WebGL, so the 3D tour cannot run.'); throw e; }
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } }, asked = new URLSearchParams(location.search).get('look');
if (/^(live|pictures)$/.test(asked || '')) store('manor3d.look', asked);
let LIVE = (asked || store('manor3d.look')) !== 'pictures', manor = null;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, LIVE ? 2 : 1.5)); renderer.autoClear = false;
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); camera.rotation.order = 'YXZ';
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, depthBuffer: true, samples: LIVE ? 4 : 0,
  generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });

// The geometry: every depth sample becomes its own small tile of surface (a "patch"). Neighbours that belong to the same surface share corners, neighbours across an
// object's outline do not, so an outline stays sharp when you step to the side instead of being joined to the background by a stretched skin. `sharedDepth` below
// works out which is which, once per viewpoint, and stores for each sample: [1 / distance, its slope across, its slope down, neighbour bits + 256 * hint]. The hint is
// a step away from a nearer object's outline, in quarter samples: colours are taken from there, because right beside an outline the picture still holds the object's own colour.
// Both meshes are drawn in blocks of 64 x 64 samples, and blocks outside the view are skipped.
const PX = DW / TS, PY = DH / TS;
const patchGeo = new THREE.BufferGeometry(), skinGeo = new THREE.BufferGeometry();
{
  const p = new Float32Array(TS * TS * 12), a = new Uint16Array(TS * TS * 6); let k = 0;
  for (let j = 0; j < TS; j++) for (let i = 0; i < TS; i++) {
    const o = j * TS + i, v = o * 4;
    for (let c = 0; c < 4; c++) p.set([i, j, c], (v + c) * 3);
    a.set([v, v + 1, v + 2, v + 1, v + 3, v + 2], k); k += 6;
  }
  patchGeo.setAttribute('position', new THREE.BufferAttribute(p, 3)); patchGeo.setIndex(new THREE.BufferAttribute(a, 1));
  const q = new Float32Array((TS + 1) * (TS + 1) * 3), b = new Uint16Array(TS * TS * 6); k = 0;
  for (let j = 0; j <= TS; j++) for (let i = 0; i <= TS; i++) q.set([i, j, 0], (j * (TS + 1) + i) * 3);
  for (let j = 0; j < TS; j++) for (let i = 0; i < TS; i++) { const v = j * (TS + 1) + i; b.set([v, v + 1, v + TS + 1, v + 1, v + TS + 2, v + TS + 1], k); k += 6; }
  skinGeo.setAttribute('position', new THREE.BufferAttribute(q, 3)); skinGeo.setIndex(new THREE.BufferAttribute(b, 1));
}
// pack_depth.py keeps the second of every two samples, so a sample's centre sits three quarters of the way across its texel
const common = `
  const float PI = 3.14159265359; const vec2 SIZE = vec2(${DW}.0, ${DH}.0); const float OFF = 0.75;
  uniform sampler2D tDepth; uniform vec3 uOrigin;
  vec4 at(ivec2 t){ return texelFetch(tDepth, ivec2((t.x + ${DW}) % ${DW}, clamp(t.y, 0, ${DH - 1})), 0); }
  vec2 hint(float w){ float h = floor(w / 256.0); return (vec2(mod(h, 64.0), floor(h / 64.0)) - 32.0) * 0.25; }
  vec3 dirOf(vec2 uv){ float lon = (uv.x - 0.5) * 2.0 * PI, lat = (0.5 - uv.y) * PI; return vec3(sin(lon) * cos(lat), sin(lat), -cos(lon) * cos(lat)); }`;
const patchVert = `${common}
  attribute vec2 aTile; uniform float uMoved; varying vec2 vUv; varying float vShow;
  void main(){
    ivec2 t = ivec2(position.xy + aTile), s = ivec2(int(position.z) % 2, int(position.z) / 2) * 2 - 1; vec2 fs = vec2(s);
    vec4 me = at(t); int bits = int(mod(me.w, 256.0));
    // which neighbour bit is which: 0 E, 1 SE, 2 S, 3 SW, 4 W, 5 NW, 6 N, 7 NE
    int bh = s.x > 0 ? 0 : 4, bv = s.y > 0 ? 2 : 6, bd = s.x > 0 ? (s.y > 0 ? 1 : 7) : (s.y > 0 ? 3 : 5);
    float D = me.x + ((bits >> bh & 1) == 1 ? at(t + ivec2(s.x, 0)).x : me.x + fs.x * me.y)
                   + ((bits >> bv & 1) == 1 ? at(t + ivec2(0, s.y)).x : me.x + fs.y * me.z)
                   + ((bits >> bd & 1) == 1 ? at(t + s).x : me.x + fs.x * me.y + fs.y * me.z);
    D *= 0.25; if (bits != 255) D = clamp(D, me.x * 0.94, me.x * 1.06);                  // a loose leaf or thread has no reliable slope
    vec2 mid = (vec2(t) + OFF) / SIZE, uv = mid + fs * 0.5 / SIZE; uv.y = t.y == 0 && s.y < 0 ? 0.0 : min(uv.y, 1.0);
    vec3 world = uOrigin + dirOf(uv) / D;
    // How the surface lies: seen edge-on in the picture but face-on from here means its few pixels are stretched, so it gives way to the next picture.
    float lon = (mid.x - 0.5) * 2.0 * PI, lat = (0.5 - mid.y) * PI; vec3 d = dirOf(mid);
    vec3 du = vec3(cos(lon), 0.0, sin(lon)) * max(cos(lat), 0.01) * (2.0 * PI / SIZE.x) - d * me.y / me.x;
    vec3 dv = vec3(-sin(lon) * sin(lat), cos(lat), cos(lon) * sin(lat)) * (-PI / SIZE.y) - d * me.z / me.x;
    vec3 n = normalize(cross(du, dv)); float cosC = abs(dot(n, d)), cosV = abs(dot(n, normalize(uOrigin + d / me.x - cameraPosition)));
    vShow = 1.0 - smoothstep(2.0, 3.2, cosV / max(cosC, 0.02));
    vUv = uv + hint(me.w) * uMoved / SIZE;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }`;
const patchFrag = `
  uniform sampler2D tColor; uniform float uAlpha; varying vec2 vUv; varying float vShow;
  void main(){ if (vShow < 0.02) discard; gl_FragColor = vec4(texture2D(tColor, vUv).rgb, uAlpha * vShow); }`;
// Under the patches lies the nearest picture once more as one closed skin, for the places no picture shows. Where the skin bridges an outline it takes the colour of the far side.
const skinVert = `${common}
  attribute vec2 aTile; varying vec2 vCell;
  void main(){
    ivec2 t = ivec2(position.xy + aTile); vCell = vec2(t); vec2 uv = (vec2(t) + OFF) / SIZE;
    if (t.y == 0) uv.y = 0.0; if (t.y >= ${DH}) uv.y = 1.0;
    gl_Position = projectionMatrix * viewMatrix * vec4(uOrigin + dirOf(uv) / at(t).x, 1.0);
  }`;
const skinFrag = `${common}
  uniform sampler2D tColor; varying vec2 vCell;
  void main(){
    ivec2 t = ivec2(floor(vCell)); vec4 a = at(t), b = at(t + ivec2(1, 0)), c = at(t + ivec2(0, 1)), d = at(t + ivec2(1, 1));
    vec2 uv = (vCell + OFF) / SIZE, gx = dFdx(uv), gy = dFdy(uv); int ab = int(mod(a.w, 256.0)), db = int(mod(d.w, 256.0));
    if ((ab & 5) != 5 || (db & 80) != 80) {
      vec4 f = a; vec2 k = vec2(0.0); if (b.x < f.x) { f = b; k = vec2(1.0, 0.0); } if (c.x < f.x) { f = c; k = vec2(0.0, 1.0); } if (d.x < f.x) { f = d; k = vec2(1.0); }
      vec2 h = hint(f.w), v = fract(vCell) - k; if (dot(h, h) > 0.0) { vec2 u = normalize(h); v -= u * min(dot(v, u), 0.0); uv = (floor(vCell) + k + v + h + OFF) / SIZE; }
    }
    gl_FragColor = vec4(textureGrad(tColor, vec2(uv.x, clamp(uv.y, 0.0, 1.0)), gx, gy).rgb, 1.0);
  }`;
const dummy = new THREE.DataTexture(new Uint8Array([20, 14, 16, 255]), 1, 1); dummy.needsUpdate = true; dummy.colorSpace = THREE.SRGBColorSpace;
const layers = [0, 1, 2, 3].map((_, li) => {
  const src = li ? patchGeo : skinGeo, g = new THREE.InstancedBufferGeometry(), tile = new THREE.InstancedBufferAttribute(new Float32Array(PX * PY * 2), 2); tile.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', src.getAttribute('position')); g.setIndex(src.getIndex()); g.setAttribute('aTile', tile);
  const m = new THREE.ShaderMaterial({ uniforms: { tColor: { value: dummy }, tDepth: { value: null }, uOrigin: { value: new THREE.Vector3() }, uAlpha: { value: 1 }, uMoved: { value: 0 } },
    vertexShader: li ? patchVert : skinVert, fragmentShader: li ? patchFrag : skinFrag, side: THREE.DoubleSide, transparent: li > 0, depthWrite: true, depthTest: true });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; const sc = new THREE.Scene(); sc.add(mesh); return { m, sc, g, tile };
});
const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4();
function aim(L, h, alpha) {                                                       // point one layer at a viewpoint and list the blocks that are in view
  const u = L.m.uniforms, o = u.uOrigin.value.set(h.n.p[0], h.n.cz, -h.n.p[1]), b = h.a.corners; let k = 0;
  u.tColor.value = h.a.color; u.tDepth.value = h.a.depth; u.uAlpha.value = alpha; u.uMoved.value = ease(clamp(o.distanceTo(camera.position) / 0.3, 0, 1));
  for (let t = 0; t < PX * PY; t++) {
    const seen = _fr.planes.every(({ normal: n, constant }) => {                  // out of view if all eight corners lie behind one side of it
      const w = n.x * o.x + n.y * o.y + n.z * o.z + constant; for (let q = t * 24; q < t * 24 + 24; q += 3) if (n.x * b[q] + n.y * b[q + 1] + n.z * b[q + 2] + w >= 0) return true; return false; });
    if (seen) { L.tile.array[k++] = (t % PX) * TS; L.tile.array[k++] = Math.floor(t / PX) * TS; }
  }
  L.tile.needsUpdate = true; L.g.instanceCount = k / 2;
}


// fireflies: world-fixed specks drifting over the courtyard
const FF = 70, ffSeed = new Float32Array(FF * 4), ffGeo = new THREE.BufferGeometry();
for (let i = 0; i < FF; i++) { ffSeed[i * 4] = Math.random() * 6.283; ffSeed[i * 4 + 1] = -10 + Math.random() * 20; ffSeed[i * 4 + 2] = 0.5 + Math.random() * 2.8; ffSeed[i * 4 + 3] = -12 + Math.random() * 17; }
ffGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FF * 3), 3)); ffGeo.setAttribute('seed', new THREE.BufferAttribute(ffSeed, 4));
const ffMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uH: { value: 800 }, uOn: { value: 1 } }, transparent: true, depthTest: LIVE, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `attribute vec4 seed; uniform float uTime, uH; varying float vB;
    void main(){
      vec3 p = vec3(seed.y + sin(uTime * 0.21 + seed.x * 5.0) * 1.6 + sin(uTime * 0.7 + seed.w) * 0.4, seed.z + sin(uTime * 0.33 + seed.x * 3.0) * 0.5, -seed.w + cos(uTime * 0.17 + seed.x * 7.0) * 1.6 + cos(uTime * 0.6 + seed.y) * 0.4);
      vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
      vB = pow(0.5 + 0.5 * sin(uTime * (0.7 + 0.5 * fract(seed.x)) + seed.x * 17.0), 3.0);
      gl_PointSize = clamp(0.09 * projectionMatrix[1][1] * uH * 0.5 / max(0.1, -mv.z), 2.0, 16.0); }`,
  fragmentShader: `uniform float uOn; varying float vB;
    void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a *= a; gl_FragColor = vec4(vec3(1.0, 0.82, 0.38) * a * vB * uOn * 0.9, 1.0); }` });
const ffScene = new THREE.Scene(); const ffPts = new THREE.Points(ffGeo, ffMat); ffPts.frustumCulled = false; if (!reduce) ffScene.add(ffPts);

// The finishing pass on the whole picture: halation round the lamps, flickering flames, twinkling stars, drifting mist, vignette, grain.
const postMat = new THREE.ShaderMaterial({ uniforms: { tRT: { value: rt.texture }, uTime: { value: 0 }, uAnim: { value: reduce ? 0 : 1 }, uAspect: { value: 1 }, uTan: { value: 1 },
    uRot: { value: new THREE.Matrix3() }, uRes: { value: new THREE.Vector2(1, 1) }, uMist: { value: LIVE ? 0.3 : 1 } },      // the real 3D has mist of its own between things
  vertexShader: `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tRT; uniform float uTime, uAnim, uAspect, uTan; uniform mat3 uRot; uniform vec2 uRes; uniform float uMist; varying vec2 vUv;
    const float PI = 3.14159265359;
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    void main(){
      vec3 col = texture2D(tRT, vUv).rgb;
      vec3 glow = textureLod(tRT, vUv, 3.0).rgb * 0.6 + textureLod(tRT, vUv, 5.0).rgb * 0.4;
      vec2 nd = vUv * 2.0 - 1.0; vec3 d = normalize(uRot * normalize(vec3(nd.x * uAspect * uTan, nd.y * uTan, -1.0)));
      vec2 uv = vec2(0.5 + atan(d.x, -d.z) / (2.0 * PI), 0.5 + asin(clamp(d.y, -1.0, 1.0)) / PI); float lat = asin(clamp(d.y, -1.0, 1.0));
      col += max(glow - 0.42, 0.0) * vec3(0.17, 0.12, 0.08);                                   // halation
      float lum = dot(col, vec3(0.299, 0.587, 0.114)), warm = clamp((col.r - col.b) * 3.0, 0.0, 1.0);
      float ph = sin(uv.x * 90.0 + uv.y * 40.0) * 3.0;
      float fl = 0.5 * sin(uTime * 6.1 + ph) + 0.5 * sin(uTime * 10.7 + ph * 1.7);
      col *= 1.0 + uAnim * 0.10 * fl * warm * smoothstep(0.25, 0.8, lum);                       // flames flicker
      float tw = h21(floor(uv * vec2(300.0, 150.0)));
      float dark = 1.0 - smoothstep(0.04, 0.12, dot(glow, vec3(0.299, 0.587, 0.114)));       // only specks against a dark sky are stars
      col *= 1.0 + uAnim * dark * smoothstep(0.25, 0.6, lum) * (1.0 - warm) * smoothstep(0.12, 0.3, lat) * 0.6 * sin(uTime * (2.0 + tw * 4.0) + tw * 40.0);
      float band = exp(-pow((lat - 0.03) / 0.13, 2.0));
      float m = vn(vec2(uv.x * 14.0 + uTime * 0.012 * uAnim, uv.y * 40.0)) * 0.6 + vn(vec2(uv.x * 31.0 - uTime * 0.02 * uAnim, uv.y * 70.0)) * 0.4;
      col += vec3(0.020, 0.025, 0.038) * m * band * 0.8 * uMist;                                       // mist
      vec2 sc = gl_FragCoord.xy / uRes - 0.5; col *= 1.0 - 0.7 * dot(sc, sc);                  // vignette
      gl_FragColor = vec4(max(col, 0.0), 1.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h21(gl_FragCoord.xy + fract(uTime * uAnim) * 91.0) - 0.5) * 0.014;   // film grain, which also dithers away banding
    }`, depthTest: false, depthWrite: false });
const postScene = new THREE.Scene(); postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat)); postScene.children[0].frustumCulled = false;
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

function resize() {
  const w = innerWidth, h = innerHeight, pr = renderer.getPixelRatio(); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  rt.setSize(Math.round(w * pr), Math.round(h * pr)); postMat.uniforms.uRes.value.set(w * pr, h * pr); postMat.uniforms.uAspect.value = w / h; ffMat.uniforms.uH.value = h * pr;
}
let fovSet = false;
function resizeFov() {                                                          // on a tall phone screen show about 62 degrees across, not 40: the pictures stay sharper and it feels roomier
  if (fovSet) return; fovSet = true; const a = innerWidth / innerHeight;
  if (a < 1) view.fov = clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(31)) / a)), 75, 98);
}
addEventListener('resize', resize); resize();

// ---------------------------------------------------------------- assets: a colour picture and a depth map per viewpoint
const assets = new Map(), SMALL = matchMedia('(pointer:coarse)').matches;               // phones and tablets
const MAXW = Math.min(SMALL ? 3072 : 4096, renderer.capabilities.maxTextureSize), KEEP = SMALL ? 6 : 8;    // picture width on the GPU, viewpoints kept in memory
const PICS = 'panos/v2/';                                                        // the site keeps these pictures on the player's device for good, so a new set needs a new folder
async function decode(blob) {                                                     // decoded off the main thread where the browser can, so walking does not stutter
  if (window.createImageBitmap) { try { return await createImageBitmap(blob); } catch { /* fall through */ } }
  const im = new Image(), url = URL.createObjectURL(blob); im.src = url; try { await im.decode(); } finally { URL.revokeObjectURL(url); } return im;
}
async function loadColor(id) {
  const r = await fetch(`${PICS}pano_${id}.webp`); if (!r.ok) throw new Error('missing pano ' + id);
  let im = await decode(await r.blob());
  if (im.width > MAXW) {
    const cv = document.createElement('canvas'); cv.width = MAXW; cv.height = MAXW / 2; const cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(im, 0, 0, cv.width, cv.height);
    if (im.close) im.close(); im = cv;
  }
  const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; t.onUpdate = () => { if (im.close) im.close(); else if (im.getContext) im.width = im.height = 0; t.onUpdate = null; };          // the GPU has its own copy now
  return t;
}
let breath = 0;                                                                  // long jobs call this often; it lets a frame through after every 6 ms of work
const breathe = async () => { if (performance.now() - breath > 6) { await new Promise(res => setTimeout(res, 0)); breath = performance.now(); } };
async function sharedDepth(D) {                                                   // D: 1 / distance for every sample. Works in slices of a few milliseconds so that walking stays smooth.
  const N = DW * DH, out = new Float32Array(N * 4), bits = new Uint8Array(N), at = (i, j) => D[(j < 0 ? 0 : j >= DH ? DH - 1 : j) * DW + ((i + DW) & (DW - 1))];
  const DIR = [[1, 0], [1, 1], [0, 1], [-1, 1]];
  for (let j = 0; j < DH; j++) {
    for (let i = 0; i < DW; i++) {
      const o = j * DW + i, a = D[o];
      for (let k = 0; k < 4; k++) {
        const dx = DIR[k][0], dy = DIR[k][1]; if (j + dy >= DH) { bits[o] |= 1 << k; continue; }
        const b = at(i + dx, j + dy), gap = Math.abs(a - b);
        // same surface: nearly the same distance, or a steady slope (1 / distance changes evenly along a plane) such as the floor running away from you
        if (gap <= 0.05 * Math.max(a, b) || gap <= 2.5 * Math.min(Math.abs(at(i - dx, j - dy) - a), Math.abs(b - at(i + 2 * dx, j + 2 * dy)))) {
          bits[o] |= 1 << k; bits[(j + dy) * DW + ((i + dx + DW) & (DW - 1))] |= 16 << k;
        }
      }
      if (j === 0) bits[o] |= 224;
    }
    if (j % 16 === 15) await breathe();
  }
  const ALL = [...DIR, [-1, 0], [-1, -1], [0, -1], [1, -1]];
  for (let j = 0; j < DH; j++) {
    for (let i = 0; i < DW; i++) {
      const o = j * DW + i, a = D[o], w = bits[o], q = o * 4; let hx = 0, hy = 0, near = false;
      const slope = (f, b, x, y) => (w >> f & 1) && (w >> b & 1) ? (at(i + x, j + y) - at(i - x, j - y)) / 2 : w >> f & 1 ? at(i + x, j + y) - a : w >> b & 1 ? a - at(i - x, j - y) : 0;
      out[q] = a; out[q + 1] = slope(0, 4, 1, 0); out[q + 2] = j === 0 || j === DH - 1 ? 0 : slope(2, 6, 0, 1);
      if (w !== 255) {
        for (let k = 0; k < 8; k++) if (!(w >> k & 1) && at(i + ALL[k][0], j + ALL[k][1]) > a * 1.05) { hx -= ALL[k][0]; hy -= ALL[k][1]; near = true; }
        if (near) {                                                              // the closest clear spot of the same surface, straight away from the outline if possible, else any direction, else anything behind
          const clear = (x, y, s, same) => {
            const l = Math.hypot(x, y) || 1, u = Math.round(x / l * s), v = Math.round(y / l * s), jj = clamp(j + v, 0, DH - 1), d = at(i + u, jj);
            return (u || v) && d < a * 1.15 && (!same || d > a * 0.85) && bits[jj * DW + ((i + u + DW) & (DW - 1))] === 255 ? [u, v] : null;
          };
          let h = clear(hx, hy, 1.25, true) || clear(hx, hy, 2, true);
          for (const same of [true, false]) for (const s of [1, 2, 3, 4.5, 6, 7]) for (const [x, y] of ALL) h = h || clear(x, y, s, same);
          [hx, hy] = h ? [h[0] * 4, h[1] * 4] : [0, 0];
        }
      }
      out[q + 3] = w + 256 * (hx + 32 + 64 * (hy + 32));
    }
    if (j % 16 === 15) await breathe();
  }
  // the eight outer corners of the piece of space each block can fill (nearest and farthest sample, in the four corner directions), to skip the blocks that are out of view
  const corners = new Float32Array(PX * PY * 24);
  for (let t = 0; t < PX * PY; t++) {
    const i0 = (t % PX) * TS, j0 = Math.floor(t / PX) * TS; let lo = 1e9, hi = 0;
    for (let j = -1; j <= TS; j++) for (let i = -1; i <= TS; i++) { const d = at(i0 + i, j0 + j); if (d < lo) lo = d; if (d > hi) hi = d; }
    for (let k = 0; k < 8; k++) {
      const lon = ((i0 + (k & 1 ? TS + 1 : 0)) / DW - 0.5) * 2 * Math.PI, lat = (0.5 - clamp((j0 + (k & 2 ? TS + 1 : 0)) / DH, 0, 1)) * Math.PI, r = k & 4 ? 1.08 / lo : 0.95 / hi, c = Math.cos(lat) * r;
      corners.set([Math.sin(lon) * c, Math.sin(lat) * r, -Math.cos(lon) * c], t * 24 + k * 3);
    }
    if (t % 8 === 7) await breathe();
  }
  return { out, corners };
}
async function loadDepth(id) {
  const D = new Float32Array(DW * DH).fill(1 / 500);                            // no depth file: behave like a flat sphere
  try {
    const r = await fetch(`${PICS}depth_${id}.webp`); if (!r.ok) throw new Error('no depth');
    const blob = await r.blob();
    const bmp = window.createImageBitmap ? await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
      : await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(blob); });
    const cv = document.createElement('canvas'); cv.width = DW; cv.height = DH; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0);
    const px = cx.getImageData(0, 0, DW, DH).data, ln = Math.log(480);
    for (let i = 0; i < DW * DH; i++) { const t = (px[i * 4] * 256 + px[i * 4 + 1]) / 65535; D[i] = t > 0.9995 ? 1 / 500 : 4 * Math.exp(-ln * t); if ((i & 32767) === 32767) await breathe(); }
  } catch (e) { console.warn('depth ' + id, e); }
  const { out, corners } = await sharedDepth(D);
  const tex = new THREE.DataTexture(out, DW, DH, THREE.RGBAFormat, THREE.FloatType); tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
  return { tex, corners };
}
function want(id) {
  if (manor) return Promise.resolve(null);                                        // real 3D needs no pictures
  let a = assets.get(id);
  if (a) { if (!a.failed || performance.now() - a.failed < 30000) return a.p; assets.delete(id); }      // a failed load is retried after 30 s, not every frame
  a = { ready: false, failed: 0, color: null, depth: null }; assets.set(id, a);
  a.p = Promise.all([loadColor(id), loadDepth(id)]).then(([c, d]) => { a.color = c; a.depth = d.tex; a.corners = d.corners; a.ready = true; return a; }).catch(e => { a.failed = performance.now(); throw e; });
  a.p.catch(() => {});
  return a.p;
}
canvas.addEventListener('webglcontextrestored', () => assets.clear());            // a phone may drop the GPU copies in the background: load them again
function evict(keep) {
  if (assets.size <= KEEP) return;
  for (const [id, a] of assets) if ((a.ready || a.failed) && !keep.has(id) && assets.size > KEEP) { if (a.ready) { a.color.dispose(); a.depth.dispose(); } assets.delete(id); }
}

// ---------------------------------------------------------------- the world: where you can stand
let WALK = { walkable: [], heights: [], colliders: [] };
const inWalk = (x, y) => WALK.walkable.some(r => x >= r[0] + 0.1 && x <= r[2] - 0.1 && y >= r[1] + 0.1 && y <= r[3] - 0.1);
function blocked(x, y) {
  for (const c of WALK.colliders) {
    if (c.t === 'c') { if (Math.hypot(x - c.x, y - c.y) < c.r + RADIUS) return true; }
    else { const x0 = Math.min(c.x0, c.x1), x1 = Math.max(c.x0, c.x1), y0 = Math.min(c.y0, c.y1), y1 = Math.max(c.y0, c.y1); if (x > x0 - RADIUS && x < x1 + RADIUS && y > y0 - RADIUS && y < y1 + RADIUS) return true; }
  }
  return false;
}
const standable = (x, y) => inWalk(x, y) && !blocked(x, y);
function floorZ(x, y) {
  let z = 0;
  for (const h of WALK.heights) { const r = h.rect; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) z = h.ramp ? lerp(h.z0, h.z1, clamp((y - h.y0) / (h.y1 - h.y0), 0, 1)) : h.z; }
  return z;
}

// ---------------------------------------------------------------- state
const view = { yaw: 0, pitch: 0, fov: 75, vy: 0, vp: 0 };
const me = { x: 0, y: -15.2, z: 0, vx: 0, vy: 0, glide: null, stride: 0, walk: 0 };
let nearest = NODES[0], clock = 0, started = false;
const visited = new Set();
function applyView() {
  const bob = reduce ? 0 : Math.sin(clock * 0.7) * 0.0012 + me.walk * Math.sin(me.stride * Math.PI * 2 / 0.78) * 0.012, roll = reduce ? 0 : me.walk * Math.sin(me.stride * Math.PI / 0.78) * 0.004;
  camera.rotation.set(view.pitch + bob, -view.yaw, roll);
  camera.position.set(me.x, me.z + EYE - 0.03 * clamp(me.z / 0.4, 0, 1) + (reduce ? 0 : me.walk * Math.abs(Math.sin(me.stride * Math.PI / 0.78)) * 0.03), -me.y);      // the pictures on the stage and in the wings were taken 3 cm lower
  camera.fov = clamp(view.fov, 30, 105); camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------- moving
const sound = createSound();
const dist2 = n => Math.hypot(n.p[0] - me.x, n.p[1] - me.y);
function glide(x, y, yaw) {
  if (me.glide && me.glide.t0 != null) return; dismissHint();
  const d = Math.hypot(x - me.x, y - me.y), to = NODES.reduce((a, b) => Math.hypot(b.p[0] - x, b.p[1] - y) < Math.hypot(a.p[0] - x, a.p[1] - y) ? b : a);
  want(to.id).catch(() => {}); busy(to);                                         // fetch the picture of the place first and set off once it is here, so you never arrive in a half-drawn view
  me.glide = { to, asked: performance.now(),  x0: me.x, y0: me.y, x1: x, y1: y, ya: view.yaw, yb: yaw == null ? null : view.yaw + wrap(yaw - view.yaw), t0: null, ms: reduce || (x > 30.2) !== (me.x > 30.2) ? 1 : clamp(400 + d * 110, 500, 2200) };
}
function busy(to) {                                                               // the chip (or the map) pulses while its picture is on the way
  chips.querySelectorAll('.btn').forEach(b => b.classList.toggle('busy', !!to && b.dataset.id === to.id)); map.classList.toggle('busy', !!to && !to.main);
}
function stepMove(dt) {
  if (me.glide && me.glide.t0 == null) {
    const g = me.glide, a = assets.get(g.to.id);
    if (keyWalk.size || Math.hypot(stick.x, stick.y) > 0.12) { me.glide = null; busy(null); }                        // you would rather walk
    else if (manor || (a && (a.ready || a.failed)) || performance.now() - g.asked > 15000) { g.t0 = performance.now(); g.x0 = me.x; g.y0 = me.y; g.ya = view.yaw; if (g.yb != null) g.yb = g.ya + wrap(g.yb - g.ya); busy(null); }
  }
  if (me.glide && me.glide.t0 != null) {                                                                // a glide (chips, map): fly along a straight line, no collision
    const g = me.glide, t = clamp((performance.now() - g.t0) / g.ms, 0, 1), e = ease(t), px = me.x, py = me.y;
    me.x = lerp(g.x0, g.x1, e); me.y = lerp(g.y0, g.y1, e); if (g.yb != null) view.yaw = wrap(lerp(g.ya, g.yb, e));
    me.stride += Math.hypot(me.x - px, me.y - py); me.walk += (1 - me.walk) * Math.min(1, dt * 6); me.vx = me.vy = 0;
    if (t >= 1) me.glide = null; return;
  }
  let sx = stick.x, sy = stick.y;
  if (keyWalk.size) { sx = (keyWalk.has('d') ? 1 : 0) - (keyWalk.has('a') ? 1 : 0); sy = (keyWalk.has('s') ? 1 : 0) - (keyWalk.has('w') ? 1 : 0); }
  let m = Math.hypot(sx, sy); if (m < 0.12) { sx = sy = m = 0; } else if (m > 1) { sx /= m; sy /= m; m = 1; }
  const fx = Math.sin(view.yaw), fy = Math.cos(view.yaw), rx = Math.cos(view.yaw), ry = -Math.sin(view.yaw);   // facing and right, in world east/north
  const tvx = (fx * -sy + rx * sx) * SPEED, tvy = (fy * -sy + ry * sx) * SPEED, k = Math.min(1, dt * 9);
  me.vx += (tvx - me.vx) * k; me.vy += (tvy - me.vy) * k;
  const nx = me.x + me.vx * dt, ny = me.y + me.vy * dt, px = me.x, py = me.y;
  if (standable(nx, ny)) { me.x = nx; me.y = ny; } else if (standable(nx, me.y)) { me.x = nx; me.vy *= 0.3; } else if (standable(me.x, ny)) { me.y = ny; me.vx *= 0.3; } else { me.vx = me.vy = 0; }
  const d = Math.hypot(me.x - px, me.y - py), sp = d / Math.max(dt, 1e-4);
  me.stride += d; me.walk += (clamp(sp / SPEED, 0, 1) - me.walk) * Math.min(1, dt * 8);
}
let lastStep = 0;
function stepSounds() { if (me.stride - lastStep > 0.78) { lastStep = me.stride; sound.step(me.z > 0.3 ? 'wood' : 'stone'); } }

function ranked() { return NODES.map(n => ({ n, d: dist2(n) })).sort((a, b) => a.d - b.d); }
function updateZone() {
  const r = ranked(), first = r[0].n;
  const to = me.glide && me.glide.to, keep = r.slice(0, KEEP - 1).map(x => x.n.id);
  if (!to) r.slice(0, 5).forEach(x => want(x.n.id).catch(() => {}));              // on the way somewhere, nothing you only fly past gets in the way of the picture you need
  else { want(to.id).catch(() => {}); keep.splice(3, keep.length, to.id); }
  if (first !== nearest && r[0].d < dist2(nearest) - 0.6) { const prev = zoneOf(nearest); nearest = first; if (zoneOf(first) !== prev) { sound.setScene(zoneOf(first).snd); onZone(); } }
  evict(new Set(keep));
}
function onZone() {
  const z = zoneOf(nearest);
  $('where').textContent = `${z.zh} · ${z.en}`; $('live').textContent = `${z.en}. ${z.blurb}`;
  chips.querySelectorAll('.btn').forEach(b => b.setAttribute('aria-current', b.dataset.id === z.id ? 'true' : 'false'));
  if (!visited.has(z.id)) { visited.add(z.id); const card = $('card'); card.textContent = z.blurb; card.classList.remove('gone'); clearTimeout(card._t); card._t = setTimeout(() => card.classList.add('gone'), 6500); }
}

// ---------------------------------------------------------------- UI: chips, mini-map
const chips = $('chips');
const chip = (n, i) => {
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = n.id; b.title = `${n.en} (${i + 1})`;
  b.innerHTML = `<b>${n.zh}</b><small>${n.en}</small>`; b.onclick = e => { glide(n.p[0], n.p[1], n.yaw); if (e.detail) canvas.focus({ preventScroll: true }); }; chips.appendChild(b);        // after a click or tap (not the Enter key) W A S D keep working
}; MAIN.forEach(chip);
const map = $('map'), mctx = map.getContext('2d'), MB = { x0: -27, x1: 27, y0: -19, y1: 15 }; let hallHere = false;
const mx = x => (x - MB.x0) / (MB.x1 - MB.x0) * map.width, my = y => (1 - (y - MB.y0) / (MB.y1 - MB.y0)) * map.height;
const rect = (x0, y0, x1, y1, c) => { mctx.fillStyle = c; mctx.fillRect(mx(x0), my(y1), mx(x1) - mx(x0), my(y0) - my(y1)); };
function drawMap() {
  mctx.clearRect(0, 0, map.width, map.height); rect(MB.x0, MB.y0, MB.x1, MB.y1, '#150e10');
  if (hallHere) { rect(24, 0.6, 30.2, 3, '#6b665b'); rect(30.4, -4, 34.6, 7.4, '#4b463e'); rect(34.6, -3.9, 46.2, 7.5, '#5a3a22'); rect(43.2, 7.7, 48, 9.3, '#4b463e'); mctx.fillStyle = 'rgba(244,235,217,.55)'; mctx.font = '600 16px "Noto Serif SC",serif'; mctx.textAlign = 'center'; mctx.fillText('祠堂', mx(40.4), my(4.5)); }
  rect(-22, -13, -11, 4, '#16303a'); rect(11, -13, 22, 4, '#16303a');
  rect(-11, -11.5, 11, 12, '#4b463e'); rect(-4.4, 4.8, 4.4, 10.7, '#7a1d17');
  rect(-10.3, 5, -4.6, 11, '#5a3a22'); rect(4.6, 5, 10.3, 11, '#5a3a22');
  rect(-11, 1, -24, 2.6, '#6b665b'); rect(11, 1, 24, 2.6, '#6b665b'); rect(-1.9, -16, 1.9, -11.5, '#4b463e');
  mctx.fillStyle = 'rgba(244,235,217,.55)'; mctx.font = '600 16px "Noto Serif SC",serif'; mctx.textAlign = 'center'; mctx.fillText('戏台', mx(0), my(8.3));
  for (const n of NODES) { if (n.of) continue; mctx.beginPath(); mctx.arc(mx(n.p[0]), my(n.p[1]), n.main ? 3.5 : 2.2, 0, 7); mctx.fillStyle = 'rgba(244,235,217,.55)'; mctx.fill(); }
  const x = mx(me.x), y = my(me.y), hf = THREE.MathUtils.degToRad(camera.fov * camera.aspect) / 2, a = view.yaw - Math.PI / 2;
  mctx.fillStyle = 'rgba(217,164,65,.34)'; mctx.beginPath(); mctx.moveTo(x, y); mctx.arc(x, y, 46, a - Math.min(hf, 1.5), a + Math.min(hf, 1.5)); mctx.closePath(); mctx.fill();
  mctx.beginPath(); mctx.arc(x, y, 7, 0, 7); mctx.fillStyle = '#D9A441'; mctx.fill(); mctx.lineWidth = 2; mctx.strokeStyle = '#1B1215'; mctx.stroke();
}
map.addEventListener('pointerdown', e => {                                       // tap the map to go there
  e.stopPropagation(); const r = map.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * map.width, py = (e.clientY - r.top) / r.height * map.height;
  const wx = MB.x0 + px / map.width * (MB.x1 - MB.x0), wy = MB.y0 + (1 - py / map.height) * (MB.y1 - MB.y0);
  if (standable(wx, wy)) glide(wx, wy, null);
  else { let best = null, bd = 1e9; for (const n of NODES) { if (n.of) continue; const d = Math.hypot(n.p[0] - wx, n.p[1] - wy); if (d < bd) { bd = d; best = n; } } if (best && bd < 5) glide(best.p[0], best.p[1], null); }
});

// ---------------------------------------------------------------- input: drag, pinch, wheel, keys, stick, gyro
const ptrs = new Map(); let pinch0 = 0, fov0 = 75, lastMove = 0;
document.addEventListener('pointerdown', e => {
  if (e.target.closest('#top, #bottom, #map, #stick')) return;
  canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.classList.add('drag'); view.vy = view.vp = 0;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); fov0 = view.fov; }
  dismissHint();
});
canvas.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; view.fov = clamp(fov0 * pinch0 / Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), 35, 100); return; }
  if (gyro.on) return;
  const k = THREE.MathUtils.degToRad(view.fov) / innerHeight;                  // radians per pixel: the world sticks to the finger
  view.yaw = wrap(view.yaw - dx * k); view.pitch = clamp(view.pitch + dy * k, -1.45, 1.45); view.vy = -dx * k * 30; view.vp = dy * k * 30; lastMove = performance.now();
});
const up = e => { if (performance.now() - lastMove > 90) view.vy = view.vp = 0; ptrs.delete(e.pointerId); if (!ptrs.size) canvas.classList.remove('drag'); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); view.fov = clamp(view.fov + e.deltaY * 0.04, 35, 100); dismissHint(); }, { passive: false });
const keys = new Set(), keyWalk = new Set();
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (/^[1-9]$/.test(e.key) && MAIN[+e.key - 1]) { const n = MAIN[+e.key - 1]; glide(n.p[0], n.p[1], n.yaw); return; }
  if (e.key === '+' || e.key === '=') view.fov = clamp(view.fov - 6, 35, 100);
  else if (e.key === '-' || e.key === '_') view.fov = clamp(view.fov + 6, 35, 100);
  else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && document.activeElement === canvas) { keys.add(e.key); e.preventDefault(); dismissHint(); }
  else if (['w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key) && document.activeElement === canvas) { keyWalk.add(e.key.toLowerCase()); e.preventDefault(); dismissHint(); }
});
addEventListener('keyup', e => { keys.delete(e.key); keyWalk.delete(e.key.toLowerCase()); });

// walk joystick: hold and push; up is where you are looking
const stickEl = $('stick'), knob = stickEl.querySelector('i'), stick = { id: null, x: 0, y: 0, cx: 0, cy: 0 }, STICK_R = 42;
function moveStick(e) {
  let dx = e.clientX - stick.cx, dy = e.clientY - stick.cy; const m = Math.hypot(dx, dy); if (m > STICK_R) { dx *= STICK_R / m; dy *= STICK_R / m; }
  stick.x = dx / STICK_R; stick.y = dy / STICK_R; knob.style.transform = `translate(${dx}px,${dy}px)`;
}
stickEl.addEventListener('pointerdown', e => {
  e.preventDefault(); e.stopPropagation(); try { stickEl.setPointerCapture(e.pointerId); } catch { /* synthetic events */ } stick.id = e.pointerId;
  const r = stickEl.getBoundingClientRect(); stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; moveStick(e); stickEl.classList.add('on'); dismissHint();
});
stickEl.addEventListener('pointermove', e => { if (e.pointerId === stick.id) moveStick(e); });
const endStick = e => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; stickEl.classList.remove('on'); };
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => stickEl.addEventListener(t, endStick));

// gyroscope ("Tilt"): relative device rotation drives the view; untested on hardware
const gyro = { on: false, y0: null, base: 0, e: new THREE.Euler(), q: new THREE.Quaternion(), z: new THREE.Vector3(0, 0, 1), q1: new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)) };
function onOrient(ev) {
  if (ev.alpha == null) return; const d = THREE.MathUtils.degToRad, so = d((screen.orientation && screen.orientation.angle) || 0);
  gyro.e.set(d(ev.beta), d(ev.alpha), -d(ev.gamma), 'YXZ'); gyro.q.setFromEuler(gyro.e).multiply(gyro.q1).multiply(new THREE.Quaternion().setFromAxisAngle(gyro.z, -so));
  const eu = new THREE.Euler().setFromQuaternion(gyro.q, 'YXZ');
  if (gyro.y0 === null) { gyro.y0 = eu.y; gyro.base = view.yaw; }
  view.yaw = wrap(gyro.base - (eu.y - gyro.y0)); view.pitch = clamp(eu.x, -1.45, 1.45);
}
const gbtn = $('gyro');
if ('DeviceOrientationEvent' in window && matchMedia('(pointer:coarse)').matches) gbtn.hidden = false;
gbtn.onclick = async () => {
  if (gyro.on) { gyro.on = false; removeEventListener('deviceorientation', onOrient); gbtn.setAttribute('aria-pressed', 'false'); return; }
  try { if (DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') return; } catch { return; }
  gyro.on = true; gyro.y0 = null; addEventListener('deviceorientation', onOrient); gbtn.setAttribute('aria-pressed', 'true'); dismissHint();
};

// ---------------------------------------------------------------- sound
const sbtn = $('snd'); let wantSound = true; try { wantSound = localStorage.getItem('manor3d.sound') !== 'off'; } catch { /* private mode */ }
const showSnd = () => { sbtn.setAttribute('aria-pressed', String(sound.on)); sbtn.title = sound.on ? 'Sound on (tap to mute)' : 'Sound off (tap to turn on)'; sbtn.classList.toggle('off', !sound.on); };
async function wake() {                                                         // browsers only allow audio after a tap or key press
  if (!wantSound || (sound.started && sound.on)) return true;
  const ok = await sound.start(); if (ok) { sound.setOn(true); sound.setScene(zoneOf(nearest).snd); } showSnd(); return ok;
}
const arm = () => wake().then(ok => { if (ok) ['touchend', 'click', 'keydown'].forEach(t => removeEventListener(t, arm, true)); });
['touchend', 'click', 'keydown'].forEach(t => addEventListener(t, arm, true));
sbtn.onclick = async e => {
  e.stopPropagation();
  if (sound.on) { wantSound = false; sound.setOn(false); } else { wantSound = true; await wake(); sound.setOn(true); }
  try { localStorage.setItem('manor3d.sound', wantSound ? 'on' : 'off'); } catch { /* ignore */ } showSnd();
};
document.addEventListener('visibilitychange', () => document.hidden ? sound.pause() : sound.resume());
showSnd();

let hintGone = false; function dismissHint() { if (hintGone) return; hintGone = true; $('hint').classList.add('gone'); }
setTimeout(dismissHint, 9000);
function fail(msg) { $('err').style.display = 'block'; $('err').textContent = msg; }

// ---------------------------------------------------------------- draw
// An older phone that cannot keep up first gets a coarser canvas, then two blended viewpoints instead of three.
const quality = { layers: 3, auto: true, ms: 16, since: 0 };
function pace(ms, now) {
  if (!quality.auto || ms > 250) { quality.since = now; return; }                 // a pause (tab hidden, picture arriving) is not slowness
  quality.ms += (ms - quality.ms) * 0.05;
  if (quality.ms < 36) { quality.since = now; return; }
  if (now - quality.since < 3000) return;
  quality.since = now; quality.ms = 16;
  if (manor) { const r = renderer.getPixelRatio(); if (r > 1.5) renderer.setPixelRatio(1.5); else if (manor.slower()) return; else if (r > 1) renderer.setPixelRatio(1); else if (r > 0.8) renderer.setPixelRatio(0.8); else return; resize(); }
  else if (renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); resize(); } else if (quality.layers > 2) quality.layers = 2;
}
const _rot = new THREE.Matrix3();
function draw() {
  if (manor) { manor.draw(rt, clock, ffScene); return finish(); }
  // up to three viewpoints near enough to have assets, blended by distance (nearest on top) over the nearest one drawn as a closed skin
  const r = ranked(), have = []; for (const x of r) { const a = assets.get(x.n.id); if (a && a.ready) have.push({ n: x.n, a, w: 1 / Math.pow(0.4 + x.d, 12) }); if (have.length === quality.layers) break; }
  if (!have.length) return;
  const h0 = have[0]; if (Math.hypot(camera.position.x - h0.n.p[0], camera.position.y - h0.n.cz, camera.position.z + h0.n.p[1]) < 0.03) have.length = 1;   // standing exactly where a picture was taken: it has no gaps to fill
  renderer.setRenderTarget(rt); renderer.setClearColor(0x080a12, 1); renderer.clear(true, true, true);
  camera.updateMatrixWorld(); _fr.setFromProjectionMatrix(_pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  aim(layers[0], have[0], 1); renderer.render(layers[0].sc, camera);
  let li = 1, sum = 0;
  for (const h of have.slice().reverse()) {                                     // lowest weight first
    const L = layers[li++]; sum += h.w; aim(L, h, h.w / sum); renderer.clearDepth(); renderer.render(L.sc, camera);
  }
  renderer.render(ffScene, camera); finish();
}
function finish() {
  _rot.setFromMatrix4(camera.matrixWorld); postMat.uniforms.uRot.value.copy(_rot); postMat.uniforms.uTan.value = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true); renderer.render(postScene, postCam);
}

let lastT = performance.now(), zoneT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); pace(now - lastT, now); lastT = now; clock += dt;
  if (!ptrs.size && !reduce && !gyro.on) {                                      // look inertia
    view.yaw = wrap(view.yaw + view.vy * dt); view.pitch = clamp(view.pitch + view.vp * dt, -1.45, 1.45);
    const f = Math.pow(0.02, dt); view.vy *= f; view.vp *= f;
  }
  const kk = (keys.has('ArrowLeft') ? -1 : 0) + (keys.has('ArrowRight') ? 1 : 0), kp = (keys.has('ArrowUp') ? 1 : 0) + (keys.has('ArrowDown') ? -1 : 0);
  if (kk || kp) { view.yaw = wrap(view.yaw + kk * 1.1 * dt); view.pitch = clamp(view.pitch + kp * 0.9 * dt, -1.45, 1.45); }
  stepMove(dt); me.z += (floorZ(me.x, me.y) - me.z) * Math.min(1, dt * 10); stepSounds();
  if ((zoneT -= dt) < 0) { zoneT = 0.25; updateZone(); }
  postMat.uniforms.uTime.value = ffMat.uniforms.uTime.value = clock;
  applyView(); draw(); drawMap(); requestAnimationFrame(frame);
}

async function openHall() {
  const w = await manor.hall(); for (const k of ['walkable', 'heights', 'colliders']) WALK[k].push(...w[k]);
  hallHere = true; MB.x1 = 49; MB.y0 = -24.6; MB.y1 = 23.3; NODES.push(...BEYOND); for (const n of BEYOND) if (n.main) { MAIN.push(n); chip(n, MAIN.length - 1); }
}

// ---------------------------------------------------------------- start
(async function start() {
  try { WALK = await (await fetch('walk.json')).json(); } catch (e) { console.warn('walk.json', e); }
  const hashId = (location.hash || '').slice(1), n0 = NODES.find(n => n.id === hashId) || BYID.gate;
  me.x = n0.p[0]; me.y = n0.p[1]; me.z = floorZ(me.x, me.y); view.yaw = n0.yaw; nearest = n0; applyView();
  if (LIVE) {
    try { manor = await createManor({ renderer, camera, progress: k => { $('meter').style.width = `${Math.round(k * 95)}%`; } }); }
    catch (e) { console.warn('the 3D could not be loaded, showing the pictures instead', e); LIVE = false; ffMat.depthTest = false; postMat.uniforms.uMist.value = 1; }
  }
  try {
    const r = ranked().slice(0, 3); await want(r[0].n.id); $('meter').style.width = '60%'; await Promise.all(r.slice(1).map(x => want(x.n.id).catch(() => {})));
    sound.setScene(zoneOf(nearest).snd); onZone(); resizeFov(); resize(); $('load').classList.add('gone'); started = true; requestAnimationFrame(frame);
    if (manor) openHall().catch(e => console.warn('the Ancestral Hall could not be loaded, its gate stays shut', e));
    if (matchMedia('(pointer:fine)').matches) canvas.focus({ preventScroll: true });   // so W A S D work straight away on a keyboard
  } catch (e) { fail('The panorama images are missing. Render them with blender/opera_stage/build.py --pano (see README).'); console.error(e); }
})();
window.__tour = { get manor() { return manor; }, renderer, camera, draw, applyView, set clock(v) { clock = v; }, me, view, NODES, quality, get drawn() { return layers.map(L => L.g.instanceCount); }, stick, sound, assets, glide, standable, floorZ, get nearest() { return nearest; }, get started() { return started; }, get hall() { return hallHere; } };
