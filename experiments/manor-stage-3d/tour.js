// 360° tour of the Opera Stage. Panoramas are Blender Cycles equirect renders (image centre = north).
import * as THREE from 'three';

// World axes: x east, y north (metres, same as the Blender scene). Three.js: x east, y up, -z north.
const NODES = [
  { id: 'gate',      zh: '门口',   en: 'Garden Gate', p: [0, -15.2],  z: 0,    yaw: 0,
    blurb: 'Lanterns sway over the gate. Somewhere ahead a stage waits in the dark.', links: ['courtyard'] },
  { id: 'courtyard', zh: '庭院',   en: 'Courtyard',   p: [0, -3.0],   z: 0,    yaw: 0,
    blurb: 'Tea tables for the audience, bonsai by the stairs, a string of paper lanterns.', links: ['gate', 'stage', 'wing_w', 'wing_e', 'bridge'] },
  { id: 'stage',     zh: '戏台',   en: 'Opera Stage', p: [0, 7.0],    z: 1.02, yaw: Math.PI,
    blurb: 'Painted curtains and costumes left mid-scene.', links: ['courtyard'] },
  { id: 'wing_w',    zh: '鼓乐厢', en: 'Drum Wing',   p: [-5.9, 8.3], z: 0.5,  yaw: -Math.PI / 2,
    blurb: 'A great drum, a hanging gong, and a rack of costumes waiting for the next act.', links: ['courtyard'] },
  { id: 'wing_e',    zh: '弦乐厢', en: 'String Wing', p: [5.9, 8.5],  z: 0.5,  yaw: Math.PI / 2,
    blurb: 'Stools for the players, a pipa laid across the table, and a chest of props.', links: ['courtyard'] },
  { id: 'bridge',    zh: '石桥',   en: 'Stone Bridge',p: [19.0, 1.8], z: 0,    yaw: -Math.PI / 2,
    blurb: 'The pond is black glass; the courtyard glows across the water.', links: ['courtyard'] },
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
const frag = `
  uniform sampler2D tA; uniform sampler2D tB; uniform float mixAmt; varying vec3 vDir;
  const float PI = 3.14159265359;
  vec2 eq(vec3 d){ return vec2(0.5 + atan(d.x, -d.z) / (2.0*PI), 0.5 + asin(clamp(d.y,-1.0,1.0)) / PI); }
  void main(){
    vec2 uv = eq(normalize(vDir));
    vec4 a = texture2D(tA, uv), b = texture2D(tB, uv);
    gl_FragColor = mix(a, b, mixAmt);
    #include <colorspace_fragment>
  }`;
const dummy = new THREE.DataTexture(new Uint8Array([20, 14, 16, 255]), 1, 1); dummy.needsUpdate = true; dummy.colorSpace = THREE.SRGBColorSpace;
const mat = new THREE.ShaderMaterial({ uniforms: { tA: { value: dummy }, tB: { value: dummy }, mixAmt: { value: 0 } },
  vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, depthTest: false, depthWrite: false });
scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), mat));

function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---------------------------------------------------------------- textures
const loader = new THREE.TextureLoader(); const cache = new Map();
function pano(id, onProgress) {
  if (cache.has(id)) return cache.get(id);
  const pr = new Promise((res, rej) => loader.load(`panos/pano_${id}.webp`, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter;
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 1; res(t);
  }, onProgress, () => rej(new Error('missing pano ' + id))));
  cache.set(id, pr); pr.catch(() => cache.delete(id)); return pr;
}

// ---------------------------------------------------------------- view state
const view = { yaw: 0, pitch: 0, fov: 75, fovPunch: 0, vy: 0, vp: 0 };
let cur = null, busy = false;
function applyView() {
  camera.rotation.set(view.pitch, -view.yaw, 0);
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

async function go(id, opts = {}) {
  const n = BYID[id]; if (!n || busy || (cur && cur.id === id && !opts.force)) return;
  busy = true; hideHots();
  try {
    const tex = await pano(id);
    if (!cur) {                                   // first image: no transition
      mat.uniforms.tA.value = tex; mat.uniforms.tB.value = tex; view.yaw = opts.yaw ?? n.yaw; view.pitch = opts.pitch ?? 0;
    } else {
      const from = cur, face = bearing(from, n), startYaw = view.yaw, dy = wrap(face - startYaw);
      mat.uniforms.tB.value = tex;
      await tween(380, t => { view.yaw = startYaw + dy * ease(t); view.pitch *= 1 - 0.1 * t; applyView(); });
      await tween(650, t => { mat.uniforms.mixAmt.value = ease(t); view.fovPunch = 22 * ease(t); applyView(); });
      mat.uniforms.tA.value = tex; mat.uniforms.mixAmt.value = 0;
      const y0 = view.yaw, dd = wrap((opts.yaw ?? n.yaw) - y0);                 // settle into this viewpoint's curated heading
      tween(750, t => { view.fovPunch = 22 * (1 - ease(t)); view.yaw = y0 + dd * ease(t); applyView(); });
    }
    cur = n; location.hash = n.id; renderUI(); preloadNeighbours();
    $('live').textContent = `${n.en}. ${n.blurb}`;
  } catch (e) { toast('That viewpoint has not been rendered yet.'); console.warn(e); }
  busy = false; showHots();
}
function preloadNeighbours() { const run = () => cur.links.forEach(l => pano(l).catch(() => {})); window.requestIdleCallback ? requestIdleCallback(run, { timeout: 2000 }) : setTimeout(run, 300); }

// ---------------------------------------------------------------- UI: chips, card, hotspots, map
const chips = $('chips'), hots = $('hots');
NODES.forEach((n, i) => {
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = n.id; b.title = `${n.en} (${i + 1})`;
  b.innerHTML = `<b>${n.zh}</b><small>${n.en}</small>`; b.onclick = () => go(n.id); chips.appendChild(b);
});
let hotEls = [];
function renderUI() {
  chips.querySelectorAll('.btn').forEach(b => b.setAttribute('aria-current', b.dataset.id === cur.id ? 'true' : 'false'));
  $('where').textContent = `${cur.zh} · ${cur.en}`;
  const card = $('card'); card.textContent = cur.blurb; card.classList.remove('gone'); clearTimeout(card._t); card._t = setTimeout(() => card.classList.add('gone'), 6500);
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
  for (const n of NODES) { const on = cur && cur.id === n.id; mctx.beginPath(); mctx.arc(mx(n.p[0]), my(n.p[1]), on ? 8 : 6, 0, 7); mctx.fillStyle = on ? '#D9A441' : '#F4EBD9'; mctx.fill(); mctx.lineWidth = 2; mctx.strokeStyle = '#1B1215'; mctx.stroke(); }
}
map.addEventListener('pointerdown', e => {
  e.stopPropagation(); const r = map.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * map.width, py = (e.clientY - r.top) / r.height * map.height;
  let best = null, bd = 1e9; for (const n of NODES) { const d = Math.hypot(mx(n.p[0]) - px, my(n.p[1]) - py); if (d < bd) { bd = d; best = n; } }
  if (best && bd < 28) go(best.id);
});

// ---------------------------------------------------------------- input: drag, pinch, wheel, keys, gyro
const ptrs = new Map(); let pinch0 = 0, fov0 = 75, lastMove = 0, moved = 0;
document.addEventListener('pointerdown', e => {
  if (e.target.closest('#top, #bottom, #map')) return; moved = 0;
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
const keys = new Set();
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (/^[1-9]$/.test(e.key) && NODES[+e.key - 1]) { go(NODES[+e.key - 1].id); return; }
  if (e.key === '+' || e.key === '=') view.fov = clamp(view.fov - 6, 35, 100);
  else if (e.key === '-' || e.key === '_') view.fov = clamp(view.fov + 6, 35, 100);
  else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd', 'w', 's'].includes(e.key) && document.activeElement === canvas) { keys.add(e.key); e.preventDefault(); dismissHint(); }
});
addEventListener('keyup', e => keys.delete(e.key));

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
  const kk = (keys.has('ArrowLeft') || keys.has('a') ? -1 : 0) + (keys.has('ArrowRight') || keys.has('d') ? 1 : 0);
  const kp = (keys.has('ArrowUp') || keys.has('w') ? 1 : 0) + (keys.has('ArrowDown') || keys.has('s') ? -1 : 0);
  if (kk || kp) { view.yaw = wrap(view.yaw + kk * 1.1 * dt); view.pitch = clamp(view.pitch + kp * 0.9 * dt, -1.45, 1.45); }
  applyView(); renderer.render(scene, camera); placeHots(); drawMap(); requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- start
(async function start() {
  const want = (location.hash || '').slice(1), first = BYID[want] ? want : 'gate';
  try {
    await pano(first, e => { if (e.total) $('meter').style.width = (e.loaded / e.total * 100) + '%'; });
    await go(first, { force: true });
    $('load').classList.add('gone'); requestAnimationFrame(frame);
  } catch (e) { fail('The panorama images are missing. Render them with blender/build_stage.py --pano (see README).'); console.error(e); }
})();
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (BYID[id]) go(id); });
window.__tour = { go, view, NODES, get cur() { return cur; } };
