// 360° tour of the Opera Stage. Panoramas are Blender Cycles equirect renders (image centre = north).
import * as THREE from 'three';
import { createSound } from './audio.js';

// World axes: x east, y north (metres, same as the Blender scene). Three.js: x east, y up, -z north.
const NODES = [
  { id: 'gate',      zh: '门口',   en: 'Garden Gate', main: 1, snd: 'gate',   p: [0, -15.2],  z: 0,    yaw: 0,
    blurb: 'Lanterns sway over the gate. Somewhere ahead a stage waits in the dark.', links: ['path'] },
  { id: 'path',      zh: '花径',   en: 'Garden Path', snd: 'gate',   p: [0, -9.5],   z: 0,    yaw: 0,
    blurb: 'The path opens onto a courtyard strung with lanterns.', links: ['gate', 'courtyard'] },
  { id: 'courtyard', zh: '庭院',   en: 'Courtyard',   main: 1, snd: 'court',  p: [0, -3.0],   z: 0,    yaw: 0,
    blurb: 'Tea tables for the audience, bonsai by the stairs, a string of paper lanterns.', links: ['path', 'court_w', 'court_e', 'front'] },
  { id: 'court_w',   zh: '西庭',   en: 'West Court',  snd: 'court',  p: [-6.0, -3.0], z: 0,   yaw: 0,
    blurb: 'Empty stools where the audience sat, the pond just beyond the wall.', links: ['courtyard', 'front_w'] },
  { id: 'court_e',   zh: '东庭',   en: 'East Court',  snd: 'court',  p: [6.0, -3.0], z: 0,    yaw: 0,
    blurb: 'Cold tea, a forgotten fan, the stage glowing ahead.', links: ['courtyard', 'front_e'] },
  { id: 'front',     zh: '台阶',   en: 'Stage Steps', snd: 'court',  p: [0, 2.4],    z: 0,    yaw: 0,
    blurb: 'The stairs rise to the stage. Painted waves, gold trim, no one in sight.', links: ['courtyard', 'stage', 'front_w', 'front_e'] },
  { id: 'front_w',   zh: '西廊',   en: 'West Arcade', snd: 'court',  p: [-7.0, 2.4], z: 0,    yaw: 0,
    blurb: 'The arcade leads to the drum wing and, further west, a stone bridge.', links: ['front', 'court_w', 'wing_w', 'bridge_w'] },
  { id: 'front_e',   zh: '东廊',   en: 'East Arcade', snd: 'court',  p: [7.0, 2.4],  z: 0,    yaw: 0,
    blurb: 'The arcade leads to the string wing and, further east, a stone bridge.', links: ['front', 'court_e', 'wing_e', 'bridge'] },
  { id: 'stage',     zh: '戏台',   en: 'Opera Stage', main: 1, snd: 'stage',  p: [0, 7.0],    z: 1.02, yaw: Math.PI,
    blurb: 'Painted curtains and costumes left mid-scene.', links: ['front', 'wing_w', 'wing_e'] },
  { id: 'wing_w',    zh: '鼓乐厢', en: 'Drum Wing',   main: 1, snd: 'wingW',  p: [-5.9, 8.3], z: 0.5,  yaw: -Math.PI / 2,
    blurb: 'A great drum, a hanging gong, and a rack of costumes waiting for the next act.', links: ['front_w', 'stage'] },
  { id: 'wing_e',    zh: '弦乐厢', en: 'String Wing', main: 1, snd: 'wingE',  p: [5.9, 8.5],  z: 0.5,  yaw: Math.PI / 2,
    blurb: 'Stools for the players, a pipa laid across the table, and a chest of props.', links: ['front_e', 'stage'] },
  { id: 'bridge',    zh: '东桥',   en: 'East Bridge', main: 1, snd: 'bridge', p: [19.0, 1.8], z: 0,    yaw: -Math.PI / 2,
    blurb: 'The pond is black glass; the courtyard glows across the water.', links: ['front_e'] },
  { id: 'bridge_w',  zh: '西桥',   en: 'West Bridge', main: 1, snd: 'bridge', p: [-19.0, 1.8], z: 0,   yaw: Math.PI / 2,
    blurb: 'The same pond from the other side. Lantern light shivers on the water.', links: ['front_w'] },
];
const BYID = Object.fromEntries(NODES.map(n => [n.id, n]));
const EYE = 1.65;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

// ---------------------------------------------------------------- renderer
const canvas = $('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch (e) { fail('This browser could not start WebGL, so the 3D tour cannot run.'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
camera.rotation.order = 'YXZ';

const vert = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
// The panorama is a still render; this pass adds what a still cannot have: halation round the lamps, flickering flames,
// twinkling stars, drifting ground mist, a lens vignette and a little film grain.
const frag = `
  uniform sampler2D tA; uniform sampler2D tB; uniform float mixAmt, uLod, uTime, uAnim; uniform vec2 uRes; varying vec3 vDir;
  const float PI = 3.14159265359;
  vec2 eq(vec3 d){ return vec2(0.5 + atan(d.x, -d.z) / (2.0*PI), 0.5 + asin(clamp(d.y,-1.0,1.0)) / PI); }
  float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  vec3 samp(vec2 uv, float l){ return mix(textureLod(tA, uv, l).rgb, textureLod(tB, uv, l).rgb, mixAmt); }
  void main(){
    vec3 d = normalize(vDir); vec2 uv = eq(d); float lat = asin(clamp(d.y,-1.0,1.0));
    vec3 col = samp(uv, uLod);
    vec3 glow = samp(uv, uLod + 3.5) * 0.6 + samp(uv, uLod + 5.5) * 0.4;
    col += max(glow - 0.32, 0.0) * vec3(0.26, 0.19, 0.13);                                   // halation
    float lum = dot(col, vec3(0.299, 0.587, 0.114)), warm = clamp((col.r - col.b) * 3.0, 0.0, 1.0);
    float ph = sin(uv.x * 90.0 + uv.y * 40.0) * 3.0;
    float fl = 0.5 * sin(uTime * 6.1 + ph) + 0.5 * sin(uTime * 10.7 + ph * 1.7);
    col *= 1.0 + uAnim * 0.10 * fl * warm * smoothstep(0.25, 0.8, lum);                       // flames flicker
    float tw = h21(floor(uv * vec2(300.0, 150.0)));
    float dark = 1.0 - smoothstep(0.04, 0.12, dot(glow, vec3(0.299, 0.587, 0.114)));       // only specks against a dark sky are stars
    col *= 1.0 + uAnim * dark * smoothstep(0.25, 0.6, lum) * (1.0 - warm) * smoothstep(0.12, 0.3, lat) * 0.6 * sin(uTime * (2.0 + tw * 4.0) + tw * 40.0);   // stars twinkle
    float band = exp(-pow((lat - 0.03) / 0.13, 2.0));
    float m = vn(vec2(uv.x * 14.0 + uTime * 0.012 * uAnim, uv.y * 40.0)) * 0.6 + vn(vec2(uv.x * 31.0 - uTime * 0.02 * uAnim, uv.y * 70.0)) * 0.4;
    col += vec3(0.020, 0.025, 0.038) * m * band;                                             // mist
    vec2 sc = gl_FragCoord.xy / uRes - 0.5; col *= 1.0 - 0.7 * dot(sc, sc);                  // vignette
    gl_FragColor = vec4(max(col, 0.0), 1.0);
    #include <colorspace_fragment>
    gl_FragColor.rgb += (h21(gl_FragCoord.xy + fract(uTime * uAnim) * 91.0) - 0.5) * 0.014;   // film grain, which also dithers away the compression blocks
  }`;
const dummy = new THREE.DataTexture(new Uint8Array([20, 14, 16, 255]), 1, 1); dummy.needsUpdate = true; dummy.colorSpace = THREE.SRGBColorSpace;
const mat = new THREE.ShaderMaterial({ uniforms: { tA: { value: dummy }, tB: { value: dummy }, mixAmt: { value: 0 }, uLod: { value: 0 }, uTime: { value: 0 },
    uAnim: { value: reduce ? 0 : 1 }, uRes: { value: new THREE.Vector2(1, 1) } },
  vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, depthTest: false, depthWrite: false });
const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), mat); sky.renderOrder = -1; scene.add(sky);

// fireflies: a few dozen drifting, blinking points around the viewer (outdoors only)
const FF = 56, ffSeed = new Float32Array(FF * 4), ffGeo = new THREE.BufferGeometry();
for (let i = 0; i < FF; i++) { ffSeed[i * 4] = Math.random() * 6.283; ffSeed[i * 4 + 1] = 3 + Math.random() * 10; ffSeed[i * 4 + 2] = -1.0 + Math.random() * 3.4; ffSeed[i * 4 + 3] = 0.3 + Math.random() * 0.9; }
ffGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FF * 3), 3)); ffGeo.setAttribute('seed', new THREE.BufferAttribute(ffSeed, 4));
const ffMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uH: { value: 800 }, uOn: { value: 0 } }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `attribute vec4 seed; uniform float uTime, uH; varying float vB;
    void main(){ float a = seed.x + uTime * seed.w * 0.08;
      vec3 p = vec3(cos(a) * seed.y, seed.z + sin(uTime * 0.3 + seed.x * 5.0) * 0.45, sin(a) * seed.y) + vec3(sin(uTime * 0.5 + seed.x * 9.0), 0.0, cos(uTime * 0.4 + seed.y * 3.0)) * 0.7;
      vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
      vB = pow(0.5 + 0.5 * sin(uTime * (0.7 + seed.w) + seed.x * 17.0), 3.0);
      gl_PointSize = clamp(0.09 * projectionMatrix[1][1] * uH * 0.5 / max(0.1, -mv.z), 2.0, 16.0); }`,
  fragmentShader: `uniform float uOn; varying float vB;
    void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a *= a;
      gl_FragColor = vec4(vec3(1.0, 0.82, 0.38) * a * vB * uOn * 0.9, 1.0);
      #include <colorspace_fragment>
    }` });
const fireflies = new THREE.Points(ffGeo, ffMat); fireflies.frustumCulled = false; fireflies.renderOrder = 1; if (!reduce) scene.add(fireflies);

function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  mat.uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio()); ffMat.uniforms.uH.value = h * renderer.getPixelRatio();
}
addEventListener('resize', resize); resize();

// ---------------------------------------------------------------- textures
const loader = new THREE.TextureLoader(); const cache = new Map();
function pano(id, onProgress) {
  if (cache.has(id)) return cache.get(id);
  const pr = new Promise((res, rej) => loader.load(`panos/pano_${id}.webp`, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 1; res(t);
  }, onProgress, () => rej(new Error('missing pano ' + id))));
  cache.set(id, pr); pr.catch(() => cache.delete(id)); return pr;
}

// ---------------------------------------------------------------- view state
const view = { yaw: 0, pitch: 0, fov: 75, fovPunch: 0, vy: 0, vp: 0 };
let cur = null, busy = false;
let walkAmt = 0, walkTarget = 0, clock = 0;
function applyView() {
  const bob = reduce ? 0 : Math.sin(clock * 0.7) * 0.0012 + walkAmt * Math.sin(clock * 9.5) * 0.011, roll = reduce ? 0 : walkAmt * Math.sin(clock * 4.75) * 0.0045;
  camera.rotation.set(view.pitch + bob, -view.yaw, roll);
  camera.fov = clamp(view.fov - view.fovPunch, 30, 105); camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------- navigation
const ease = t => t * t * (3 - 2 * t);
function tween(ms, fn) {
  return new Promise(res => {
    if (reduce || ms <= 0) { fn(1); res(); return; }
    const t0 = performance.now();
    (function step(now) { const t = clamp((now - t0) / ms, 0, 1); fn(t); t < 1 ? requestAnimationFrame(step) : res(); })(t0);
  });
}
const bearing = (a, b) => Math.atan2(b.p[0] - a.p[0], b.p[1] - a.p[1]); // clockwise from north

const visited = new Set(); let holdUntil = 0;
const surface = n => (n.z > 0.3 ? 'wood' : 'stone');
function footsteps(from, to, walk) {
  const n = walk ? 2 : 4, gap = walk ? 210 : 190, surf = surface(to.z > from.z ? to : from);
  for (let i = 0; i < n; i++) setTimeout(() => sound.step(surf), 60 + i * gap);
}
async function go(id, opts = {}) {
  const n = BYID[id]; if (!n || busy || (cur && cur.id === id && !opts.force)) return;
  busy = true; hideHots(); const walk = !!opts.walk;
  try {
    const tex = await pano(id);
    if (!cur) {                                   // first image: no transition
      mat.uniforms.tA.value = tex; mat.uniforms.tB.value = tex; view.yaw = opts.yaw ?? n.yaw; view.pitch = opts.pitch ?? 0;
    } else {
      const from = cur, face = bearing(from, n), startYaw = view.yaw, dy = wrap(face - startYaw);
      mat.uniforms.tB.value = tex; sound.setScene(n.snd); footsteps(from, n, walk); walkTarget = 1;
      await tween(walk ? 240 : 380, t => { view.yaw = startYaw + dy * ease(t); view.pitch *= 1 - 0.1 * t; applyView(); });
      const punch = walk ? 15 : 22;
      await tween(walk ? 520 : 650, t => { mat.uniforms.mixAmt.value = ease(t); view.fovPunch = punch * ease(t); applyView(); });
      mat.uniforms.tA.value = tex; mat.uniforms.mixAmt.value = 0; walkTarget = 0;
      if (walk) { tween(240, t => { view.fovPunch = punch * (1 - ease(t)); applyView(); }); }   // keep facing the way you walked
      else {
        const y0 = view.yaw, dd = wrap((opts.yaw ?? n.yaw) - y0);                 // settle into this viewpoint's curated heading
        tween(750, t => { view.fovPunch = punch * (1 - ease(t)); view.yaw = y0 + dd * ease(t); applyView(); });
      }
    }
    cur = n; location.replace('#' + n.id); renderUI(walk && visited.has(n.id)); visited.add(n.id); preloadNeighbours(); sound.setScene(n.snd);
    ffMat.uniforms.uOn.value = ['gate', 'court', 'bridge'].includes(n.snd) ? 1 : 0.0;
    $('live').textContent = `${n.en}. ${n.blurb}`;
  } catch (e) { toast('That viewpoint has not been rendered yet.'); console.warn(e); }
  busy = false; showHots(); if (walk) holdUntil = performance.now() + 300;      // a beat between steps, so it reads as walking
}
function preloadNeighbours() { const run = () => cur.links.forEach(l => pano(l).catch(() => {})); window.requestIdleCallback ? requestIdleCallback(run, { timeout: 2000 }) : setTimeout(run, 300); }

// ---------------------------------------------------------------- UI: chips, card, hotspots, map
const chips = $('chips'), hots = $('hots');
const MAIN = NODES.filter(n => n.main);
MAIN.forEach((n, i) => {
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = n.id; b.title = `${n.en} (${i + 1})`;
  b.innerHTML = `<b>${n.zh}</b><small>${n.en}</small>`; b.onclick = () => go(n.id); chips.appendChild(b);
});
let hotEls = [];
function renderUI(quiet) {
  chips.querySelectorAll('.btn').forEach(b => b.setAttribute('aria-current', b.dataset.id === cur.id ? 'true' : 'false'));
  $('where').textContent = `${cur.zh} · ${cur.en}`;
  const card = $('card'); if (!quiet) { card.textContent = cur.blurb; card.classList.remove('gone'); clearTimeout(card._t); card._t = setTimeout(() => card.classList.add('gone'), 6500); }
  hots.textContent = ''; hotEls = cur.links.map(id => {
    const t = BYID[id], d = Math.hypot(t.p[0] - cur.p[0], t.p[1] - cur.p[1]);
    const b = document.createElement('button'); b.className = 'hot'; b.setAttribute('aria-label', `Go to ${t.en}, ${Math.round(d)} metres`);
    b.innerHTML = `<i></i><span><b>${t.zh}</b>${t.en}</span>`; b.onclick = e => { e.stopPropagation(); if (moved > 10) return; go(id); };
    // unit direction from the eye to the floor spot at the destination (east, north, up)
    const e = t.p[0] - cur.p[0], nn = t.p[1] - cur.p[1], u = (t.z - cur.z) - EYE;
    const L = Math.hypot(e, nn, u); b._dir = new THREE.Vector3(e / L, u / L, -nn / L); hots.appendChild(b); return b;
  });
}
let hotsOn = false; const hideHots = () => { hotsOn = false; hotEls.forEach(b => b.style.display = 'none'); };
const showHots = () => { hotsOn = true; };
const _v = new THREE.Vector3();
function placeHots() {
  if (!hotsOn) return; const w = innerWidth, h = innerHeight;
  for (const b of hotEls) {
    _v.copy(b._dir).multiplyScalar(10).project(camera);
    const front = _v.z < 1 && b._dir.dot(camera.getWorldDirection(new THREE.Vector3())) > 0.05;
    if (!front || Math.abs(_v.x) > 1.15 || Math.abs(_v.y) > 1.15) { b.style.display = 'none'; continue; }
    b.style.display = 'block'; b.style.transform = `translate(${(_v.x * 0.5 + 0.5) * w}px,${(-_v.y * 0.5 + 0.5) * h}px) translate(-50%,-50%)`;
  }
}

// mini-map (top-down plan; north up)
const map = $('map'), mctx = map.getContext('2d');
const MB = { x0: -27, x1: 27, y0: -19, y1: 15 };
const mx = x => (x - MB.x0) / (MB.x1 - MB.x0) * map.width, my = y => (1 - (y - MB.y0) / (MB.y1 - MB.y0)) * map.height;
const rect = (x0, y0, x1, y1, c) => { mctx.fillStyle = c; mctx.fillRect(mx(x0), my(y1), mx(x1) - mx(x0), my(y0) - my(y1)); };
function drawMap() {
  mctx.clearRect(0, 0, map.width, map.height); rect(-27, -19, 27, 15, '#150e10');
  rect(-22, -13, -11, 4, '#16303a'); rect(11, -13, 22, 4, '#16303a');          // ponds
  rect(-11, -11.5, 11, 12, '#4b463e'); rect(-4.4, 4.8, 4.4, 10.7, '#7a1d17');   // plaza, stage
  rect(-10.3, 5, -4.6, 11, '#5a3a22'); rect(4.6, 5, 10.3, 11, '#5a3a22');      // wings
  rect(-11, 1, -24, 2.6, '#6b665b'); rect(11, 1, 24, 2.6, '#6b665b'); rect(-1.9, -16, 1.9, -11.5, '#4b463e'); // bridges, path
  mctx.fillStyle = 'rgba(244,235,217,.55)'; mctx.font = '600 16px "Noto Serif SC",serif'; mctx.textAlign = 'center'; mctx.fillText('戏台', mx(0), my(8.3));
  if (cur) {                                                                    // view cone
    const x = mx(cur.p[0]), y = my(cur.p[1]), hf = THREE.MathUtils.degToRad(camera.fov * camera.aspect) / 2, r = 46, a = view.yaw - Math.PI / 2;
    mctx.fillStyle = 'rgba(217,164,65,.28)'; mctx.beginPath(); mctx.moveTo(x, y); mctx.arc(x, y, r, a - Math.min(hf, 1.5), a + Math.min(hf, 1.5)); mctx.closePath(); mctx.fill();
  }
  for (const n of NODES) { const on = cur && cur.id === n.id; mctx.beginPath(); mctx.arc(mx(n.p[0]), my(n.p[1]), on ? 8 : n.main ? 6 : 4, 0, 7); mctx.fillStyle = on ? '#D9A441' : '#F4EBD9'; mctx.fill(); mctx.lineWidth = 2; mctx.strokeStyle = '#1B1215'; mctx.stroke(); }
}
map.addEventListener('pointerdown', e => {
  e.stopPropagation(); const r = map.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * map.width, py = (e.clientY - r.top) / r.height * map.height;
  let best = null, bd = 1e9; for (const n of NODES) { const d = Math.hypot(mx(n.p[0]) - px, my(n.p[1]) - py); if (d < bd) { bd = d; best = n; } }
  if (best && bd < 28) go(best.id);
});

// ---------------------------------------------------------------- input: drag, pinch, wheel, keys, gyro
const ptrs = new Map(); let pinch0 = 0, fov0 = 75, lastMove = 0, moved = 0;
document.addEventListener('pointerdown', e => {
  if (e.target.closest('#top, #bottom, #map, #stick')) return; moved = 0;
  canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.classList.add('drag'); view.vy = view.vp = 0;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); fov0 = view.fov; }
  dismissHint();
});
canvas.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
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
  if (/^[1-9]$/.test(e.key) && MAIN[+e.key - 1]) { go(MAIN[+e.key - 1].id); return; }
  if (e.key === '+' || e.key === '=') view.fov = clamp(view.fov - 6, 35, 100);
  else if (e.key === '-' || e.key === '_') view.fov = clamp(view.fov + 6, 35, 100);
  else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && document.activeElement === canvas) { keys.add(e.key); e.preventDefault(); dismissHint(); }
  else if (['w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key) && document.activeElement === canvas) { keyWalk.add(e.key.toLowerCase()); e.preventDefault(); dismissHint(); }
});
addEventListener('keyup', e => { keys.delete(e.key); keyWalk.delete(e.key.toLowerCase()); });

// walk joystick: hold and push in a direction (relative to where you are looking) to step to the neighbouring viewpoint that way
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
function walkInput(dt) {
  let sx = stick.x, sy = stick.y;
  if (keyWalk.size) { sx = (keyWalk.has('d') ? 1 : 0) - (keyWalk.has('a') ? 1 : 0); sy = (keyWalk.has('s') ? 1 : 0) - (keyWalk.has('w') ? 1 : 0); }
  const m = Math.hypot(sx, sy); if (m < 0.3 || !cur) return;
  if (busy || performance.now() < holdUntil) return;
  const want = view.yaw + Math.atan2(sx, -sy);                                  // world bearing the stick points at
  let best = null, bd = 0.95;                                                   // within about 55 degrees
  for (const id of cur.links) { const n = BYID[id], d = Math.abs(wrap(bearing(cur, n) - want)); if (d < bd) { bd = d; best = n; } }
  if (best) go(best.id, { walk: true });
  else if (Math.abs(sx) > 0.3) view.yaw = wrap(view.yaw + sx * 1.6 * dt);       // nowhere to go that way: steer instead
}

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
const sound = createSound(), sbtn = $('snd'); let wantSound = true; try { wantSound = localStorage.getItem('manor3d.sound') !== 'off'; } catch { /* private mode */ }
const showSnd = () => { sbtn.setAttribute('aria-pressed', String(sound.on)); sbtn.title = sound.on ? 'Sound on (tap to mute)' : 'Sound off (tap to turn on)'; sbtn.classList.toggle('off', !sound.on); };
async function wake() {                                                         // browsers only allow audio after a tap or key press
  if (!wantSound || (sound.started && sound.on)) return true;
  const ok = await sound.start(); if (ok) { sound.setOn(true); if (cur) sound.setScene(cur.snd); } showSnd(); return ok;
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
function toast(msg) { const c = $('card'); c.textContent = msg; c.classList.remove('gone'); clearTimeout(c._t); c._t = setTimeout(() => c.classList.add('gone'), 3500); }
function fail(msg) { $('err').style.display = 'block'; $('err').textContent = msg; }

// ---------------------------------------------------------------- loop
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (!ptrs.size && !reduce && !gyro.on) {                                      // inertia
    view.yaw = wrap(view.yaw + view.vy * dt); view.pitch = clamp(view.pitch + view.vp * dt, -1.45, 1.45);
    const f = Math.pow(0.02, dt); view.vy *= f; view.vp *= f;
  }
  const kk = (keys.has('ArrowLeft') ? -1 : 0) + (keys.has('ArrowRight') ? 1 : 0);
  const kp = (keys.has('ArrowUp') ? 1 : 0) + (keys.has('ArrowDown') ? -1 : 0);
  if (kk || kp) { view.yaw = wrap(view.yaw + kk * 1.1 * dt); view.pitch = clamp(view.pitch + kp * 0.9 * dt, -1.45, 1.45); }
  clock += dt; walkAmt += (walkTarget - walkAmt) * Math.min(1, dt * 6); walkInput(dt);
  mat.uniforms.uTime.value = ffMat.uniforms.uTime.value = clock;
  mat.uniforms.uLod.value = Math.max(0, Math.log2((THREE.MathUtils.degToRad(camera.fov) / (innerHeight * renderer.getPixelRatio())) / (2 * Math.PI / 2048)));   // sample the mip that matches the screen
  applyView(); renderer.render(scene, camera); placeHots(); drawMap(); requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- start
(async function start() {
  const want = (location.hash || '').slice(1), first = BYID[want] ? want : 'gate';
  try {
    await pano(first, e => { if (e.total) $('meter').style.width = (e.loaded / e.total * 100) + '%'; });
    await go(first, { force: true });
    $('load').classList.add('gone'); requestAnimationFrame(frame); if (matchMedia('(pointer:fine)').matches) canvas.focus({ preventScroll: true });   // so W A S D work straight away on a keyboard
  } catch (e) { fail('The panorama images are missing. Render them with blender/build_stage.py --pano (see README).'); console.error(e); }
})();
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (BYID[id]) go(id); });
window.__tour = { go, view, NODES, stick, sound, get cur() { return cur; } };
