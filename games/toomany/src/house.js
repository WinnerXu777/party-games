// The house by lantern light: walk through a place made of 360-degree pictures with depth, lit only by the lanterns people carry.
// The method (pictures turned into geometry, nearest viewpoints blended) is the one of experiments/manor-stage-3d/tour.js; what is new here:
//   - the pictures are lit evenly (art/even_light.py) and every lantern is a light in the shader, so carrying it about really lights the place;
//   - live figures and objects (cast.js) are drawn into the same scene, and the furniture in the pictures hides them correctly;
//   - for a few seconds the place can look as it did on the night of the murder (`murder`), with the lamp-lit pictures of the tour.
// With scene.room the place is real 3D instead (yard.js) and only the walking, the lanterns, the figures and the finishing pass of this file are used. ?look=pictures or ?look=live
// chooses, and the phone remembers it; a phone that cannot load the 3D starts again with the pictures.
import * as THREE from 'three';
import { createYard } from './yard.js';
import { light } from './trail.js';
import { dreadUniforms, DREAD_GLSL } from './dread.js';

export const EYE = 1.65, LAMPS = window.TooManyOutfits.most() + 1;      // a lantern for everybody and one for the ghost
const DW = 1024, DH = 512, TS = 64, RADIUS = 0.28, SPEED = 2.1;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
export const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

// Shared by the pictures and by everything live: where the lanterns are (xyz, strength), how much of the murder night shows, and how dark it is otherwise.
// Whatever stands in the place asks LIGHT.glsl how much light falls on it, lampLight(place, facing, wrap), and what that looks like, seen(color, light, place); LIGHT.uniforms goes with it.
export const LIGHT = { lamp: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) }, murder: { value: 0 }, dim: { value: 1 }, glsl: '', uniforms: {} };
LIGHT.uniforms = { uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim };
const lampGlsl = LIGHT.glsl = `
  uniform vec4 uLamp[${LAMPS}]; uniform float uMurder, uDim;
  vec3 lampLight(vec3 w, vec3 n, float wrapAround){
    vec3 L = vec3(0.0135, 0.0195, 0.0345) * uDim * (0.75 + 0.25 * n.y);                          // what the clouds let through
    for (int i = 0; i < ${LAMPS}; i++) { if (uLamp[i].w <= 0.0) continue; vec3 v = uLamp[i].xyz - w; float d2 = dot(v, v), c = dot(n, v) / sqrt(d2);
      L += vec3(1.0, 0.55, 0.235) * uLamp[i].w * (wrapAround + (1.0 - wrapAround) * max(c, 0.0)) / (0.55 + d2 * (1.0 + 0.035 * d2)); }
    return L / (1.0 + 0.42 * max(L.r, L.g));                                                   // close to a lantern the light levels off instead of burning out
  }
  vec3 seen(vec3 a, vec3 L, vec3 w){ return a * min(L, vec3(1.6)); }`;

const KEY = 'party-games.toomany.look.v1';
function chosen() { const q = new URLSearchParams(location.search).get('look'); try { if (q) localStorage.setItem(KEY, q); return q || sessionStorage.getItem(KEY) || localStorage.getItem(KEY); } catch { return q; } }
/* scene = { nodes: [{ id, p: [x, y], cz }], pics: id => url, depths: id => url, lit: id => url | null, walk: url, start: id, room: { base, tex, basis } | null } */
export function createHouse({ canvas, scene }) {
const NODES = scene.nodes;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.autoClear = false;
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); camera.rotation.order = 'YXZ';
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, depthBuffer: true, samples: 0,
  generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
const yard = scene.room && chosen() !== 'pictures' ? createYard({ renderer, camera, room: scene.room, beyond: scene.beyond, LIGHT }) : null; if (yard) { const touch = matchMedia('(pointer:coarse)').matches; rt.samples = touch ? 0 : 4; camera.near = 0.06; camera.far = 220; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touch ? (light ? 1.2 : 1.5) : 2)); }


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
  attribute vec2 aTile; uniform float uMoved; varying vec2 vUv; varying float vShow; varying vec3 vW; varying vec3 vN;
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
    vUv = uv + hint(me.w) * uMoved / SIZE; vW = world; vN = dot(n, d) > 0.0 ? -n : n;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }`;
const shade = `${lampGlsl}
  uniform sampler2D tColor, tLit; uniform float uHasLit;
  vec3 shade(vec3 c, vec3 lit, vec3 w, vec3 n, float away){
    if (away > 110.0) return mix(c * 0.30 * uDim, lit * uHasLit + c * (1.0 - uHasLit), uMurder);        // the sky is not lit by anybody
    vec3 dark = c * lampLight(w, n, 0.22);
    return uMurder <= 0.0 ? dark : mix(dark, uHasLit > 0.5 ? lit : c * vec3(0.95, 0.62, 0.36) * 0.8, uMurder);
  }`;
const patchFrag = `${shade}
  uniform float uAlpha; uniform vec3 uOrigin; varying vec2 vUv; varying float vShow; varying vec3 vW; varying vec3 vN;
  void main(){ if (vShow < 0.02) discard; vec3 lit = uMurder > 0.0 && uHasLit > 0.5 ? texture2D(tLit, vUv).rgb : vec3(0.0);
    gl_FragColor = vec4(shade(texture2D(tColor, vUv).rgb, lit, vW, normalize(vN), distance(vW, uOrigin)), uAlpha * vShow); }`;
// Under the patches lies the nearest picture once more as one closed skin, for the places no picture shows. Where the skin bridges an outline it takes the colour of the far side.
const skinVert = `${common}
  attribute vec2 aTile; varying vec2 vCell; varying vec3 vW;
  void main(){
    ivec2 t = ivec2(position.xy + aTile); vCell = vec2(t); vec2 uv = (vec2(t) + OFF) / SIZE;
    if (t.y == 0) uv.y = 0.0; if (t.y >= ${DH}) uv.y = 1.0;
    vW = uOrigin + dirOf(uv) / at(t).x; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
  }`;
const skinFrag = `${common}
  ${shade}
  varying vec2 vCell; varying vec3 vW;
  void main(){
    ivec2 t = ivec2(floor(vCell)); vec4 a = at(t), b = at(t + ivec2(1, 0)), c = at(t + ivec2(0, 1)), d = at(t + ivec2(1, 1));
    vec2 uv = (vCell + OFF) / SIZE, gx = dFdx(uv), gy = dFdy(uv); int ab = int(mod(a.w, 256.0)), db = int(mod(d.w, 256.0));
    if ((ab & 5) != 5 || (db & 80) != 80) {
      vec4 f = a; vec2 k = vec2(0.0); if (b.x < f.x) { f = b; k = vec2(1.0, 0.0); } if (c.x < f.x) { f = c; k = vec2(0.0, 1.0); } if (d.x < f.x) { f = d; k = vec2(1.0); }
      vec2 h = hint(f.w), v = fract(vCell) - k; if (dot(h, h) > 0.0) { vec2 u = normalize(h); v -= u * min(dot(v, u), 0.0); uv = (floor(vCell) + k + v + h + OFF) / SIZE; }
    }
    uv.y = clamp(uv.y, 0.0, 1.0); vec3 lit = uMurder > 0.0 && uHasLit > 0.5 ? textureGrad(tLit, uv, gx, gy).rgb : vec3(0.0);
    vec3 n = cross(dFdx(vW), dFdy(vW)); n = length(n) > 0.0 ? normalize(n) : vec3(0.0, 1.0, 0.0); if (dot(n, cameraPosition - vW) < 0.0) n = -n;
    gl_FragColor = vec4(shade(textureGrad(tColor, uv, gx, gy).rgb, lit, vW, n, distance(vW, uOrigin)), 1.0);
  }`;
const dummy = new THREE.DataTexture(new Uint8Array([20, 14, 16, 255]), 1, 1); dummy.needsUpdate = true; dummy.colorSpace = THREE.SRGBColorSpace;
const layers = [0, 1, 2, 3].map((_, li) => {
  const src = li ? patchGeo : skinGeo, g = new THREE.InstancedBufferGeometry(), tile = new THREE.InstancedBufferAttribute(new Float32Array(PX * PY * 2), 2); tile.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', src.getAttribute('position')); g.setIndex(src.getIndex()); g.setAttribute('aTile', tile);
  const m = new THREE.ShaderMaterial({ uniforms: { tColor: { value: dummy }, tDepth: { value: null }, uOrigin: { value: new THREE.Vector3() }, uAlpha: { value: 1 }, uMoved: { value: 0 }, tLit: { value: dummy }, uHasLit: { value: 0 }, uLamp: LIGHT.lamp, uMurder: LIGHT.murder, uDim: LIGHT.dim },
    vertexShader: li ? patchVert : skinVert, fragmentShader: li ? patchFrag : skinFrag, side: THREE.DoubleSide, transparent: li > 0, depthWrite: true, depthTest: true });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; const sc = new THREE.Scene(); sc.add(mesh); return { m, sc, g, tile };
});
const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4();
function aim(L, h, alpha) {                                                       // point one layer at a viewpoint and list the blocks that are in view
  const u = L.m.uniforms, o = u.uOrigin.value.set(h.n.p[0], h.n.cz, -h.n.p[1]), b = h.a.corners; let k = 0;
  u.tColor.value = h.a.color; u.tLit.value = h.a.lit || dummy; u.uHasLit.value = h.a.lit ? 1 : 0; u.tDepth.value = h.a.depth; u.uAlpha.value = alpha; u.uMoved.value = ease(clamp(o.distanceTo(camera.position) / 0.3, 0, 1));
  for (let t = 0; t < PX * PY; t++) {
    const seen = _fr.planes.every(({ normal: n, constant }) => {                  // out of view if all eight corners lie behind one side of it
      const w = n.x * o.x + n.y * o.y + n.z * o.z + constant; for (let q = t * 24; q < t * 24 + 24; q += 3) if (n.x * b[q] + n.y * b[q + 1] + n.z * b[q + 2] + w >= 0) return true; return false; });
    if (seen) { L.tile.array[k++] = (t % PX) * TS; L.tile.array[k++] = Math.floor(t / PX) * TS; }
  }
  L.tile.needsUpdate = true; L.g.instanceCount = k / 2;
}


// The finishing pass on the whole picture: halation, mist, vignette, grain, and what fear does to the eyes (uFear), the blackouts (uBlack) and the white of a shock (uFlash).
const postMat = new THREE.ShaderMaterial({ uniforms: { tRT: { value: rt.texture }, uTime: { value: 0 }, uAnim: { value: reduce ? 0 : 1 }, uAspect: { value: 1 }, uTan: { value: 1 },
    uRot: { value: new THREE.Matrix3() }, uRes: { value: new THREE.Vector2(1, 1) }, uFear: { value: 0 }, uBlack: { value: 0 }, uBright: { value: 1 }, uMist: { value: yard ? 0 : 1 }, uEyes: { value: yard ? 1 : 0 }, uMurder: LIGHT.murder, ...dreadUniforms() },
  vertexShader: `varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tRT; uniform float uTime, uAnim, uAspect, uTan; uniform mat3 uRot; uniform vec2 uRes; uniform float uFear, uBlack, uBright, uMist, uEyes, uMurder; varying vec2 vUv;
    ${DREAD_GLSL}
    const float PI = 3.14159265359;
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    void main(){
      vec2 at = dreadUv(vUv, uTime), off = (vUv - 0.5) * (uFear * 0.012 * (1.0 + 0.4 * sin(uTime * 3.0)) + uDread * uBeat * uShake * 0.02);                  // colours part a little at the edges
      vec3 col = vec3(texture2D(tRT, at + off).r, texture2D(tRT, at).g, texture2D(tRT, at - off).b);
      vec3 glow = textureLod(tRT, at, 3.0).rgb * 0.6 + textureLod(tRT, at, 5.0).rgb * 0.4;
      col *= pow(min(1.0, 0.15 / dot(textureLod(tRT, vec2(0.5), 12.0).rgb, vec3(0.3, 0.59, 0.11))), 0.6 * uEyes);      // eyes in a bright corner shut a little: a pale wall close to a lantern stays a wall
      vec2 nd = vUv * 2.0 - 1.0; vec3 d = normalize(uRot * normalize(vec3(nd.x * uAspect * uTan, nd.y * uTan, -1.0)));
      vec2 uv = vec2(0.5 + atan(d.x, -d.z) / (2.0 * PI), 0.5 + asin(clamp(d.y, -1.0, 1.0)) / PI); float lat = asin(clamp(d.y, -1.0, 1.0));
      col += max(glow - 0.30, 0.0) * vec3(0.40, 0.24, 0.12);                                   // halation round the flames
      float band = exp(-pow((lat - 0.03) / 0.13, 2.0));
      float m = vn(vec2(uv.x * 14.0 + uTime * 0.012 * uAnim, uv.y * 40.0)) * 0.6 + vn(vec2(uv.x * 31.0 - uTime * 0.02 * uAnim, uv.y * 70.0)) * 0.4;
      col += (vec3(0.0035, 0.0045, 0.008) + glow * 0.10) * m * band * uMist * (1.0 - uMurder);     // mist, seen where a lantern is; the live yard has its own
      vec2 sc = gl_FragCoord.xy / uRes - 0.5; col *= 1.0 - (0.8 + 1.1 * uFear) * dot(sc, sc);   // vignette
      col = mix(col, vec3(dot(col, vec3(0.3, 0.59, 0.11))), uFear * 0.45); col = dreadColor(col, vUv) * (1.0 - uBlack);
      gl_FragColor = vec4(max(col, 0.0), 1.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(uBright));      // the player's own setting: below 1 it lifts the dark, black stays black
      gl_FragColor.rgb += (h21(gl_FragCoord.xy + fract(uTime * uAnim) * 91.0) - 0.5) * (0.018 + 0.03 * uFear) * (1.0 - 0.7 * uBlack);   // film grain, which also dithers away banding
    }`, depthTest: false, depthWrite: false });
const postScene = new THREE.Scene(); postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat)); postScene.children[0].frustumCulled = false;
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

function resize() {
  const w = innerWidth, h = innerHeight, pr = renderer.getPixelRatio(); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  rt.setSize(Math.round(w * pr), Math.round(h * pr)); postMat.uniforms.uRes.value.set(w * pr, h * pr); postMat.uniforms.uAspect.value = w / h;
}
let base = 75, due = 75, first = 0;      // base: the view of the way the phone is held; due: what it becomes once no scene has the camera; first: the upright one, which stays the same for the whole night
function resizeFov() {                                                          // on a tall phone screen show about 62 degrees across, not 40: the pictures stay sharper and it feels roomier
  const a = innerWidth / innerHeight; if (a < 1 && !first) first = clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(31)) / a)), 75, 98);
  due = a < 1 ? first : 75;      // held sideways, 75 degrees from top to bottom show plenty to both sides
}
addEventListener('resize', () => { resize(); if (running) resizeFov(); }); resize();

// ---------------------------------------------------------------- assets: a colour picture and a depth map per viewpoint
const assets = new Map(), SMALL = matchMedia('(pointer:coarse)').matches;               // phones and tablets
const MAXW = Math.min(SMALL ? 3072 : 4096, renderer.capabilities.maxTextureSize), KEEP = SMALL ? 6 : 8;    // picture width on the GPU, viewpoints kept in memory
async function decode(blob) {                                                     // decoded off the main thread where the browser can, so walking does not stutter
  if (window.createImageBitmap) { try { return await createImageBitmap(blob); } catch { /* fall through */ } }
  const im = new Image(), url = URL.createObjectURL(blob); im.src = url; try { await im.decode(); } finally { URL.revokeObjectURL(url); } return im;
}
async function loadColor(url) {
  const r = await fetch(url); if (!r.ok) throw new Error('missing picture ' + url);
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
    const r = await fetch(scene.depths(id)); if (!r.ok) throw new Error('no depth');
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
  let a = assets.get(id);
  if (a) { if (!a.failed || performance.now() - a.failed < 30000) return a.p; assets.delete(id); }      // a failed load is retried after 30 s, not every frame
  a = { ready: false, failed: 0, color: null, depth: null, lit: null }; assets.set(id, a);
  a.p = Promise.all([loadColor(scene.pics(id)), loadDepth(id)]).then(([c, d]) => { a.color = c; a.depth = d.tex; a.corners = d.corners; a.ready = true; return a; }).catch(e => { a.failed = performance.now(); throw e; });
  a.p.catch(() => {});
  return a.p;
}
canvas.addEventListener('webglcontextrestored', () => { if (!yard) assets.clear(); });            // a phone may drop the GPU copies in the background: load them again
function evict(keep) {
  if (assets.size <= KEEP) return;
  for (const [id, a] of assets) if ((a.ready || a.failed) && !keep.has(id) && assets.size > KEEP) { if (a.ready) { a.color.dispose(); a.depth.dispose(); if (a.lit) a.lit.dispose(); } assets.delete(id); }
}
async function wantLit(n = 2) {                                                  // the lamp-lit pictures of the nearest spots, for the night of the murder
  for (const { n: node } of ranked().slice(0, n)) { const url = scene.lit && scene.lit(node.id); if (!url) continue; try { const a = await want(node.id); if (!a.lit) a.lit = await loadColor(url); } catch (e) { console.warn('lit ' + node.id, e); } }
}
function dropLit() { for (const a of assets.values()) if (a.lit) { a.lit.dispose(); a.lit = null; } }

// ---------------------------------------------------------------- the world: where you can stand
let busy = false, WALK = { walkable: [], heights: [], colliders: [] };
const inWalk = (x, y) => WALK.walkable.some(r => x >= r[0] + 0.1 && x <= r[2] - 0.1 && y >= r[1] + 0.1 && y <= r[3] - 0.1);
const gates = [];                                                                // things that can be shut: { shut, x0, y0, x1, y1 }
function blocked(x, y) {
  if (gates.some(g => g.shut && x > g.x0 - RADIUS && x < g.x1 + RADIUS && y > g.y0 - RADIUS && y < g.y1 + RADIUS)) return true;
  for (const c of WALK.colliders) {
    if (c.t === 'c') { if (Math.hypot(x - c.x, y - c.y) < c.r + RADIUS) return true; }
    else { const x0 = Math.min(c.x0, c.x1), x1 = Math.max(c.x0, c.x1), y0 = Math.min(c.y0, c.y1), y1 = Math.max(c.y0, c.y1); if (x > x0 - RADIUS && x < x1 + RADIUS && y > y0 - RADIUS && y < y1 + RADIUS) return true; }
  }
  return false;
}
const solid = (x, y) => !WALK.walkable.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) || WALK.colliders.some(c => (c.t === 'c' ? Math.hypot(x - c.x, y - c.y) < c.r : x > Math.min(c.x0, c.x1) && x < Math.max(c.x0, c.x1) && y > Math.min(c.y0, c.y1) && y < Math.max(c.y0, c.y1))) || gates.some(g => g.shut && x > g.x0 && x < g.x1 && y > g.y0 && y < g.y1);      // inside a wall or a piece of furniture, not only close to it
const standable = (x, y) => inWalk(x, y) && !blocked(x, y);
function floorZ(x, y) {
  let z = 0;
  for (const h of WALK.heights) { const r = h.rect; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) z = h.ramp ? lerp(h.z0, h.z1, clamp((y - h.y0) / (h.y1 - h.y0), 0, 1)) : h.z; }
  return z;
}
// ---------------------------------------------------------------- where you are, and moving
const start = NODES.find(n => n.id === scene.start) || NODES[0];
const view = { yaw: 0, pitch: 0, fov: 75, vy: 0, vp: 0 };
const me = { x: start.p[0], y: start.p[1], z: 0, vx: 0, vy: 0, glide: null, stride: 0, walk: 0, low: 0, still: false };     // low: how far down the eyes are (sitting); still: feet and head are held
let nearest = start, clock = 0;
const input = { x: 0, y: 0 };                                                    // the joystick or the keys: right and back, -1 to 1
function applyView() {
  const bob = reduce ? 0 : Math.sin(clock * 0.7) * 0.0012 + me.walk * Math.sin(me.stride * Math.PI * 2 / 0.78) * 0.012, roll = reduce ? 0 : me.walk * Math.sin(me.stride * Math.PI / 0.78) * 0.004;
  camera.rotation.set(view.pitch + bob, -view.yaw, roll);
  camera.position.set(me.x, me.z + EYE - me.low - 0.03 * clamp(me.z / 0.4, 0, 1) + (reduce ? 0 : me.walk * Math.abs(Math.sin(me.stride * Math.PI / 0.78)) * 0.03), -me.y);
  if (due !== base && Math.abs(view.fov - base) < 0.01) view.fov = base = due;      // the phone was turned. A scene that has the camera gives it back first
  camera.fov = clamp(view.fov, 30, 105); camera.updateProjectionMatrix();
}
const dist2 = n => Math.hypot(n.p[0] - me.x, n.p[1] - me.y);
function glide(x, y, yaw, ms) { me.glide = { x0: me.x, y0: me.y, x1: x, y1: y, ya: view.yaw, yb: yaw == null ? null : view.yaw + wrap(yaw - view.yaw), t0: performance.now(), ms: ms || clamp(400 + Math.hypot(x - me.x, y - me.y) * 300, 500, 2200) }; }
function stepMove(dt) {
  if (me.glide) {
    const g = me.glide, t = clamp((performance.now() - g.t0) / g.ms, 0, 1), e = ease(t), px = me.x, py = me.y;
    me.x = lerp(g.x0, g.x1, e); me.y = lerp(g.y0, g.y1, e); if (g.yb != null) view.yaw = wrap(lerp(g.ya, g.yb, e));
    me.stride += Math.hypot(me.x - px, me.y - py); me.walk += (0 - me.walk) * Math.min(1, dt * 6); me.vx = me.vy = 0; if (t >= 1) me.glide = null; return;
  }
  let sx = me.still ? 0 : input.x, sy = me.still ? 0 : input.y, m = Math.hypot(sx, sy); if (m < 0.12) { sx = sy = m = 0; } else if (m > 1) { sx /= m; sy /= m; m = 1; }
  const fx = Math.sin(view.yaw), fy = Math.cos(view.yaw), rx = Math.cos(view.yaw), ry = -Math.sin(view.yaw);   // facing and right, in world east/north
  const tvx = (fx * -sy + rx * sx) * SPEED, tvy = (fy * -sy + ry * sx) * SPEED, k = Math.min(1, dt * 9);
  me.vx += (tvx - me.vx) * k; me.vy += (tvy - me.vy) * k;
  const nx = me.x + me.vx * dt, ny = me.y + me.vy * dt, px = me.x, py = me.y;
  if (standable(nx, ny) || !standable(me.x, me.y) && inWalk(nx, ny)) { me.x = nx; me.y = ny; } else if (standable(nx, me.y)) { me.x = nx; me.vy *= 0.3; } else if (standable(me.x, ny)) { me.y = ny; me.vx *= 0.3; } else { me.vx = me.vy = 0; }
  const d = Math.hypot(me.x - px, me.y - py), sp = d / Math.max(dt, 1e-4);
  me.stride += d; me.walk += (clamp(sp / SPEED, 0, 1) - me.walk) * Math.min(1, dt * 8);
}
const WHOLE = { id: 'yard', p: [0, 0] };                                         // real 3D is one piece: there or not
function ranked() { if (yard) return [{ n: WHOLE, d: 0 }]; return NODES.map(n => ({ n, d: dist2(n) })).sort((a, b) => a.d - b.d); }
function updateZone() {
  if (yard) return;
  const r = ranked(), to = hooks.ahead, soon = to ? NODES.map(n => ({ n, d: Math.hypot(n.p[0] - to.x, n.p[1] - to.y) })).sort((a, b) => a.d - b.d).slice(0, 2) : [];
  const l = [...new Set([...r.slice(0, 2), ...soon, ...r.slice(2)].map(x => x.n.id))]; l.slice(0, 5).forEach(id => want(id).catch(() => {})); if (r[0].d < dist2(nearest) - 0.6) nearest = r[0].n;
  evict(new Set(l.slice(0, KEEP - 1)));
}

// ---------------------------------------------------------------- draw
// An older phone that cannot keep up first gets a coarser canvas, then two blended viewpoints instead of three.
const quality = { layers: 3, auto: true, ms: 16, since: 0 }; let pictureMs = 16;
function pace(ms, now) {
  if (ms < 1000) pictureMs += (ms - pictureMs) * 0.05;
  if (!quality.auto || busy || ms > 250) { quality.since = now; return; }                 // a pause (tab hidden, picture arriving) is not slowness
  quality.ms += (ms - quality.ms) * 0.05;
  if (quality.ms < 36) { quality.since = now; return; }
  if (now - quality.since < 3000) return;
  quality.since = now; quality.ms = 16;
  const sharp = renderer.getPixelRatio();
  if (yard) { const next = [1.5, 1.2, 1, 0.8].find(x => x < sharp - 0.01); if (sharp > 1.5 || !yard.slower()) { if (next) { renderer.setPixelRatio(next); resize(); } } }
  else if (sharp > 1) { renderer.setPixelRatio(1); resize(); } else if (quality.layers > 2) quality.layers = 2;
}
const _rot = new THREE.Matrix3();
function pictures() {
  // up to three viewpoints near enough to have assets, blended by distance (nearest on top) over the nearest one drawn as a closed skin
  const r = ranked(), have = []; for (const x of r) { const a = assets.get(x.n.id); if (a && a.ready) have.push({ n: x.n, a, w: 1 / Math.pow(0.4 + x.d, 12) }); if (have.length === quality.layers) break; }
  if (!have.length) return false;
  const h0 = have[0]; if (Math.hypot(camera.position.x - h0.n.p[0], camera.position.y - h0.n.cz, camera.position.z + h0.n.p[1]) < 0.03) have.length = 1;   // standing exactly where a picture was taken: it has no gaps to fill
  renderer.setRenderTarget(rt); renderer.setClearColor(0x080a12, 1); renderer.clear(true, true, true);
  camera.updateMatrixWorld(); _fr.setFromProjectionMatrix(_pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  aim(layers[0], have[0], 1); renderer.render(layers[0].sc, camera);
  let li = 1, sum = 0;
  for (const h of have.slice().reverse()) {                                     // lowest weight first
    const L = layers[li++]; sum += h.w; aim(L, h, h.w / sum); renderer.clearDepth(); renderer.render(L.sc, camera);
  }
  for (const s of live) renderer.render(s, camera);                              // figures and objects, against the depth of the nearest picture
  return true;
}
function draw() {
  if (yard) { camera.updateMatrixWorld(); yard.draw(rt, live); } else if (!pictures()) return;
  _rot.setFromMatrix4(camera.matrixWorld); postMat.uniforms.uRot.value.copy(_rot); postMat.uniforms.uTan.value = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true); renderer.render(postScene, postCam); if (hooks.over) hooks.over(renderer, camera);
}
const live = [];                                                                 // THREE.Scenes drawn into the place, in this order
const hooks = { frame: null, step: null, over: null, ahead: null };                             // over: paints on top of the finished picture (theatre.js)
let lastT = 0, zoneT = 0, lastStep = 0, running = false;
function advance(dt) {
  clock += dt; stepMove(dt); me.z += (floorZ(me.x, me.y) - me.z) * Math.min(1, dt * 10);
  if (me.stride - lastStep > 0.78) { lastStep = me.stride; if (hooks.step) hooks.step(me.z > 0.3 ? 'wood' : 'stone'); }
  if ((zoneT -= dt) < 0) { zoneT = 0.25; updateZone(); }
  postMat.uniforms.uTime.value = clock; applyView(); if (hooks.frame) hooks.frame(dt, clock);
}
function frame(now) { if (!running) return; const dt = Math.min(0.05, (now - lastT) / 1000); pace(now - lastT, now); lastT = now; advance(dt); draw(); requestAnimationFrame(frame); }
const ahead = place => { hooks.ahead = place; updateZone(); };                     // { x, y }: a place that will be shown soon, or null
async function begin(progress) {
  WALK = await (await fetch(scene.walk)).json(); me.z = floorZ(me.x, me.y); applyView();
  if (yard) {
    const a = { ready: false, failed: 0 }; assets.set(WHOLE.id, a);
    try { await yard.load(x => progress && progress(0.96 * x)); a.ready = true; } catch (e) { console.warn('no live 3D, pictures instead', e); if (new URLSearchParams(location.search).get('look') === 'live') throw e; sessionStorage.setItem(KEY, 'pictures'); location.reload(); await new Promise(() => {}); }
  } else { const r = ranked().slice(0, 3); await want(r[0].n.id); if (progress) progress(0.6); await Promise.all(r.slice(1).map(x => want(x.n.id).catch(() => {}))); }
  if (progress) progress(1);
  resizeFov(); resize(); if (yard) draw(); running = true; lastT = performance.now();      // the first picture is slow (the phone prepares its shaders), so it is drawn behind the curtain
}
/* the rest of the manor, while the night is already on: false where there are only pictures of the courtyard. The heights of its floors count at once (the check page stands in rooms before all are there), what can be walked on only at the end */
async function further(gate) {
  if (!yard || !scene.beyond) return false; const more = await Promise.all([scene.beyond.walk, scene.beyond.houseWalk, scene.beyond.grottoWalk, scene.beyond.roomsWalk].map(f => fetch(f).then(r => { if (!r.ok) throw new Error('no ' + f); return r.json(); }))); for (const m of more) WALK.heights.push(...m.heights); busy = true; try { await yard.further(gate); } finally { busy = false; lastT = performance.now(); } for (const k of ['walkable', 'colliders']) for (const m of more) WALK[k].push(...m[k]); return true;
}
return { THREE, renderer, camera, view, me, input, gates, live, hooks, quality, assets, post: postMat.uniforms, begin, further, ahead, run: () => { running = true; lastT = performance.now(); requestAnimationFrame(frame); }, stop: () => { running = false; }, advance, draw, glide, standable, solid, ground: inWalk, floorZ, want, wantLit, dropLit, ranked, get clock() { return clock; }, get nearest() { return nearest; }, get room() { return yard && yard.room; }, get family() { return yard && yard.house; }, get cave() { return yard && yard.cave; }, get desk() { return yard && yard.desk; }, get cure() { return yard && yard.cure; }, speed: () => ({ look: yard ? 'live' : 'pictures', perSecond: Math.round(1000 / pictureMs), sharpness: renderer.getPixelRatio() }) };
}
