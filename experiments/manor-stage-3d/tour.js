// Free-walk tour of the Opera Stage.
// Each viewpoint is a Blender Cycles 360° render plus a depth map of the same view (panos/pano_<id>.webp, depth_<id>.webp).
// The depth map turns the picture into real geometry (a sphere whose radius is the distance to the surface), so when you walk away
// from the spot where it was taken the picture parallaxes correctly. The nearest viewpoints are blended, and where one of them
// has nothing to show (stretched surfaces, things it could not see) another fills in.
import * as THREE from 'three';
import { createSound } from './audio.js';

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
    blurb: 'Stools for the players, a pipa laid across the table, and a chest of props.' },
  { id: 'bridge',    zh: '东桥',   en: 'East Bridge', main: 1, snd: 'bridge', p: [19.0, 1.8],  cz: 1.65, yaw: -Math.PI / 2,
    blurb: 'The pond is black glass; the courtyard glows across the water.' },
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
];
const BYID = Object.fromEntries(NODES.map(n => [n.id, n]));
const MAIN = NODES.filter(n => n.main);
const zoneOf = n => BYID[n.of] || n;
const EYE = 1.65, DW = 1024, DH = 512, GW = 512, GH = 256, RADIUS = 0.28, SPEED = 2.1;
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
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.autoClear = false;
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); camera.rotation.order = 'YXZ';
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, depthBuffer: true,
  generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });

// One shared grid; the vertex shader turns each vertex into a point on the scene by reading the depth map.
const geo = new THREE.BufferGeometry();
{
  const pos = new Float32Array((GW + 1) * (GH + 1) * 3), idx = new Uint32Array(GW * GH * 6); let k = 0;
  for (let j = 0; j <= GH; j++) for (let i = 0; i <= GW; i++) { const o = (j * (GW + 1) + i) * 3; pos[o] = i / GW; pos[o + 1] = j / GH; }
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const a = j * (GW + 1) + i, b = a + 1, c = a + GW + 1, d = c + 1; idx.set([a, b, c, b, d, c], k); k += 6; }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
}
const layerVert = `
  uniform sampler2D tDepth; uniform vec3 uOrigin; uniform float uFlat; varying vec2 vUv; varying vec3 vLocal, vWorld;
  const float PI = 3.14159265359;
  void main(){
    vec2 q = position.xy; vUv = q; float lon = (q.x - 0.5) * 2.0 * PI, lat = (q.y - 0.5) * PI;
    vec3 d = vec3(sin(lon) * cos(lat), sin(lat), -cos(lon) * cos(lat));
    ivec2 tc = ivec2(min(int(q.x * ${DW}.0), ${DW - 1}), min(int((1.0 - q.y) * ${DH}.0), ${DH - 1}));
    float r = uFlat > 0.5 ? 500.0 : texelFetch(tDepth, tc, 0).r;
    vLocal = d * r; vWorld = uOrigin + vLocal; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }`;
const layerFrag = `
  uniform sampler2D tColor; uniform vec3 uOrigin; uniform float uAlpha, uStretch; varying vec2 vUv; varying vec3 vLocal, vWorld;
  void main(){
    // A surface that the picture saw edge-on is a stretched "rubber sheet". It is harmless while you stand where the picture was taken
    // (it still shows the right pixels) but it grows as you move, so drop it once you see it much more face-on than the camera did.
    vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float cosC = abs(dot(n, normalize(vLocal))), cosV = abs(dot(n, normalize(vWorld - cameraPosition)));
    if (uStretch > 0.0 && cosV > max(cosC, 0.02) * uStretch) discard;
    // A big jump in depth between neighbouring samples is an object edge, not a surface. The stretched skin joining them is what smears; cut it once you are off the capture spot
    // and let the next picture fill the gap.
    if (uStretch > 0.0) {
      float g = fwidth(log(length(vLocal))) / max(length(fwidth(vUv)), 1e-6);
      if (g > 110.0 && length(cameraPosition - uOrigin) > 0.25) discard;
    }
    gl_FragColor = vec4(texture2D(tColor, vUv).rgb, uAlpha);
  }`;
const dummy = new THREE.DataTexture(new Uint8Array([20, 14, 16, 255]), 1, 1); dummy.needsUpdate = true; dummy.colorSpace = THREE.SRGBColorSpace;
const dummyD = new THREE.DataTexture(new Float32Array([500]), 1, 1, THREE.RedFormat, THREE.FloatType); dummyD.needsUpdate = true;
const geoFlat = new THREE.BufferGeometry();
{
  const FW = 64, FH = 32, pos = new Float32Array((FW + 1) * (FH + 1) * 3), idx = new Uint16Array(FW * FH * 6); let k = 0;
  for (let j = 0; j <= FH; j++) for (let i = 0; i <= FW; i++) { const o = (j * (FW + 1) + i) * 3; pos[o] = i / FW; pos[o + 1] = j / FH; }
  for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) { const a = j * (FW + 1) + i, b = a + 1, c = a + FW + 1, d = c + 1; idx.set([a, b, c, b, d, c], k); k += 6; }
  geoFlat.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geoFlat.setIndex(new THREE.BufferAttribute(idx, 1));
}
const layers = [0, 1, 2, 3].map((_, li) => {
  const m = new THREE.ShaderMaterial({ uniforms: { tColor: { value: dummy }, tDepth: { value: dummyD }, uOrigin: { value: new THREE.Vector3() }, uFlat: { value: 0 }, uAlpha: { value: 1 }, uStretch: { value: 3 } },
    vertexShader: layerVert, fragmentShader: layerFrag, side: THREE.DoubleSide, transparent: true, depthWrite: true, depthTest: true });
  const mesh = new THREE.Mesh(li === 0 ? geoFlat : geo, m); mesh.frustumCulled = false; const sc = new THREE.Scene(); sc.add(mesh); return { m, sc };
});

// fireflies: world-fixed specks drifting over the courtyard
const FF = 70, ffSeed = new Float32Array(FF * 4), ffGeo = new THREE.BufferGeometry();
for (let i = 0; i < FF; i++) { ffSeed[i * 4] = Math.random() * 6.283; ffSeed[i * 4 + 1] = -10 + Math.random() * 20; ffSeed[i * 4 + 2] = 0.5 + Math.random() * 2.8; ffSeed[i * 4 + 3] = -12 + Math.random() * 17; }
ffGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FF * 3), 3)); ffGeo.setAttribute('seed', new THREE.BufferAttribute(ffSeed, 4));
const ffMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uH: { value: 800 }, uOn: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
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
    uRot: { value: new THREE.Matrix3() }, uRes: { value: new THREE.Vector2(1, 1) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tRT; uniform float uTime, uAnim, uAspect, uTan; uniform mat3 uRot; uniform vec2 uRes; varying vec2 vUv;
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
      col += vec3(0.020, 0.025, 0.038) * m * band * 0.8;                                       // mist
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
const loader = new THREE.TextureLoader(), assets = new Map();
function loadColor(id) {
  return new Promise((res, rej) => loader.load(`panos/pano_${id}.webp`, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 2; res(t);
  }, undefined, () => rej(new Error('missing pano ' + id))));
}
async function loadDepth(id) {
  const f = new Float32Array(DW * DH).fill(500);                                // no depth file: behave like a flat sphere
  try {
    const r = await fetch(`panos/depth_${id}.webp`); if (!r.ok) throw new Error('no depth');
    const blob = await r.blob();
    const bmp = window.createImageBitmap ? await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
      : await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(blob); });
    const cv = document.createElement('canvas'); cv.width = DW; cv.height = DH; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0);
    const px = cx.getImageData(0, 0, DW, DH).data;
    for (let i = 0; i < DW * DH; i++) { const t = (px[i * 4] * 256 + px[i * 4 + 1]) / 65535; f[i] = t > 0.9995 ? 500 : 0.25 * Math.pow(480, t); }
  } catch (e) { console.warn('depth ' + id, e); }
  const tex = new THREE.DataTexture(f, DW, DH, THREE.RedFormat, THREE.FloatType); tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
  return tex;
}
function want(id) {
  let a = assets.get(id);
  if (a) { if (!a.failed || performance.now() - a.failed < 30000) return a.p; assets.delete(id); }      // a failed load is retried after 30 s, not every frame
  a = { ready: false, failed: 0, color: null, depth: null }; assets.set(id, a);
  a.p = Promise.all([loadColor(id), loadDepth(id)]).then(([c, d]) => { a.color = c; a.depth = d; a.ready = true; return a; }).catch(e => { a.failed = performance.now(); throw e; });
  a.p.catch(() => {});
  return a.p;
}
function evict(keep) {
  if (assets.size <= 9) return;
  for (const [id, a] of assets) if ((a.ready || a.failed) && !keep.has(id) && assets.size > 9) { if (a.ready) { a.color.dispose(); a.depth.dispose(); } assets.delete(id); }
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
  camera.position.set(me.x, me.z + EYE + (reduce ? 0 : me.walk * Math.abs(Math.sin(me.stride * Math.PI / 0.78)) * 0.03), -me.y);
  camera.fov = clamp(view.fov, 30, 105); camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------- moving
const sound = createSound();
const dist2 = n => Math.hypot(n.p[0] - me.x, n.p[1] - me.y);
function glide(x, y, yaw) {
  if (me.glide) return; dismissHint();
  const d = Math.hypot(x - me.x, y - me.y);
  me.glide = { x0: me.x, y0: me.y, x1: x, y1: y, ya: view.yaw, yb: yaw == null ? null : view.yaw + wrap(yaw - view.yaw), t0: performance.now(), ms: reduce ? 1 : clamp(400 + d * 110, 500, 2200) };
}
function stepMove(dt) {
  if (me.glide) {                                                                // a glide (chips, map): fly along a straight line, no collision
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
  r.slice(0, 5).forEach(x => want(x.n.id).catch(() => {}));
  if (first !== nearest && r[0].d < dist2(nearest) - 0.6) { const prev = zoneOf(nearest); nearest = first; if (zoneOf(first) !== prev) { sound.setScene(zoneOf(first).snd); onZone(); } }
  evict(new Set(r.slice(0, 7).map(x => x.n.id)));
}
function onZone() {
  const z = zoneOf(nearest);
  $('where').textContent = `${z.zh} · ${z.en}`; $('live').textContent = `${z.en}. ${z.blurb}`;
  chips.querySelectorAll('.btn').forEach(b => b.setAttribute('aria-current', b.dataset.id === z.id ? 'true' : 'false'));
  if (!visited.has(z.id)) { visited.add(z.id); const card = $('card'); card.textContent = z.blurb; card.classList.remove('gone'); clearTimeout(card._t); card._t = setTimeout(() => card.classList.add('gone'), 6500); }
}

// ---------------------------------------------------------------- UI: chips, mini-map
const chips = $('chips');
MAIN.forEach((n, i) => {
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = n.id; b.title = `${n.en} (${i + 1})`;
  b.innerHTML = `<b>${n.zh}</b><small>${n.en}</small>`; b.onclick = () => glide(n.p[0], n.p[1], n.yaw); chips.appendChild(b);
});
const map = $('map'), mctx = map.getContext('2d'), MB = { x0: -27, x1: 27, y0: -19, y1: 15 };
const mx = x => (x - MB.x0) / (MB.x1 - MB.x0) * map.width, my = y => (1 - (y - MB.y0) / (MB.y1 - MB.y0)) * map.height;
const rect = (x0, y0, x1, y1, c) => { mctx.fillStyle = c; mctx.fillRect(mx(x0), my(y1), mx(x1) - mx(x0), my(y0) - my(y1)); };
function drawMap() {
  mctx.clearRect(0, 0, map.width, map.height); rect(-27, -19, 27, 15, '#150e10');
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
const _rot = new THREE.Matrix3();
function draw() {
  // up to three viewpoints near enough to have assets, blended by distance (nearest on top) over a plain backdrop
  const r = ranked(), have = []; for (const x of r) { const a = assets.get(x.n.id); if (a && a.ready) have.push({ n: x.n, a, w: 1 / Math.pow(0.4 + x.d, 12) }); if (have.length === 3) break; }
  if (!have.length) return;
  renderer.setRenderTarget(rt); renderer.setClearColor(0x080a12, 1); renderer.clear(true, true, true);
  let li = 0, sum = 0;
  const L0 = layers[li++], u0 = L0.m.uniforms; u0.tColor.value = have[0].a.color; u0.uFlat.value = 1; u0.uAlpha.value = 1; u0.uStretch.value = 0; u0.uOrigin.value.set(camera.position.x, camera.position.y, camera.position.z);
  renderer.clearDepth(); renderer.render(L0.sc, camera);
  for (const h of have.slice().reverse()) {                                     // lowest weight first
    sum += h.w; const L = layers[li++], u = L.m.uniforms;
    u.tColor.value = h.a.color; u.tDepth.value = h.a.depth; u.uFlat.value = 0; u.uAlpha.value = h.w / sum; u.uStretch.value = 2.2; u.uOrigin.value.set(h.n.p[0], h.n.cz, -h.n.p[1]);
    renderer.clearDepth(); renderer.render(L.sc, camera);
  }
  renderer.render(ffScene, camera);
  _rot.setFromMatrix4(camera.matrixWorld); postMat.uniforms.uRot.value.copy(_rot); postMat.uniforms.uTan.value = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true); renderer.render(postScene, postCam);
}

let lastT = performance.now(), zoneT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; clock += dt;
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

// ---------------------------------------------------------------- start
(async function start() {
  try { WALK = await (await fetch('walk.json')).json(); } catch (e) { console.warn('walk.json', e); }
  const hashId = (location.hash || '').slice(1), n0 = BYID[hashId] || BYID.gate;
  me.x = n0.p[0]; me.y = n0.p[1]; me.z = floorZ(me.x, me.y); view.yaw = n0.yaw; nearest = n0; applyView();
  try {
    const r = ranked().slice(0, 3); await want(r[0].n.id); $('meter').style.width = '60%'; await Promise.all(r.slice(1).map(x => want(x.n.id).catch(() => {})));
    sound.setScene(zoneOf(nearest).snd); onZone(); resizeFov(); resize(); $('load').classList.add('gone'); started = true; requestAnimationFrame(frame);
    if (matchMedia('(pointer:fine)').matches) canvas.focus({ preventScroll: true });   // so W A S D work straight away on a keyboard
  } catch (e) { fail('The panorama images are missing. Render them with blender/build_stage.py --pano (see README).'); console.error(e); }
})();
window.__tour = { me, view, NODES, stick, sound, assets, glide, standable, floorZ, get nearest() { return nearest; }, get started() { return started; } };
