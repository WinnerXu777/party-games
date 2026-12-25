// The Counting House to walk round in, lantern in hand. Left thumb walks, right thumb looks, a tap touches a thing. Keyboard and mouse work too.
// ?still draws only when asked (for pictures), ?q=1..3 sets the sharpness, ?sky=none leaves the sky plain.
import * as THREE from 'three';
import { loadRoom } from 'live';
import { things } from './things.js';
const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), D = 'data/', clamp = (v, a, b) => Math.min(b, Math.max(a, v)), TOUCH = matchMedia('(pointer:coarse)').matches;
// how much of the room has arrived; SIZE is filled in by the build (bytes of the data folder)
let got = 0; const all = typeof SIZE === 'number' ? SIZE : 2e7, net = self.fetch.bind(self), sorry = e => { console.error(e); if (!window.T) { $('say').textContent = 'The room could not be drawn on this device. Reloading the page sometimes helps.'; $('say').style.opacity = 1; } };
self.fetch = async (...a) => { const r = await net(...a); return r.ok && r.body && self.TransformStream ? new Response(r.body.pipeThrough(new TransformStream({ transform(c, k) { got += c.length; if (!window.T) $('say').textContent = `Lighting the lantern ${Math.min(99, Math.round(got / all * 100))}%`; k.enqueue(c); } })), { status: r.status, headers: r.headers }) : r; };
addEventListener('unhandledrejection', e => sorry(e.reason)); addEventListener('error', e => sorry(e.error || e.message));
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' }); renderer.autoClear = false; renderer.info.autoReset = false;
const camera = new THREE.PerspectiveCamera(75, 1, 0.06, 200), scene = new THREE.Scene(); camera.rotation.order = 'YXZ';
let ratio = Math.min(devicePixelRatio || 1, +Q.get('q') || 2); const rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const post = new THREE.ShaderMaterial({ uniforms: { t: { value: rt.texture }, time: { value: 0 } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D t; uniform float time; varying vec2 u; float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main(){ vec3 c = texture2D(t, u).rgb, g = textureLod(t, u, 3.0).rgb * 0.45 + textureLod(t, u, 4.5).rgb * 0.35 + textureLod(t, u, 6.0).rgb * 0.2; c += max(g - 0.22, 0.0) * vec3(0.42, 0.27, 0.15); vec2 s = u - 0.5; c *= 1.0 - 0.75 * dot(s, s); gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (h(gl_FragCoord.xy + fract(time) * 91.0) - 0.5) * 0.022; }` }), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post), flat = new THREE.Scene(), ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; flat.add(quad);

const view = { x: 3.75, y: 1.25, yaw: -1.15, pitch: 0.02, z: 0 }, room = await loadRoom({ renderer, base: D, tex: D, basis: D + 'basis/', light: 'moon', sky: Q.get('sky') === 'none' ? null : 'sky_moon.webp', shadow: TOUCH ? 512 : 1024 }), U = room.uniforms; scene.add(room.group);
const T = await things(room, D + 'objects.json'), W = await (await fetch(D + 'walk.json')).json(); T.start();
const LOOK = { exposure: 6.5, moon: [0.030, 0.043, 0.068], lamp: 0.72, lampColor: [1, 0.56, 0.27], fog: 0.022, fogColor: [0.0013, 0.0020, 0.0034], sky: 0.29, gain: 0.13, glow: 0.0007, open: 0.012, baked: 4 };      // the night look of ROOMS.md, the same in every room
const look = () => { U.uExposure.value = LOOK.exposure; U.uMoonColor.value.setRGB(...LOOK.moon); U.uFog.value = LOOK.fog; U.uFogColor.value.setRGB(...LOOK.fogColor); U.uSkyScale.value = LOOK.sky; U.uSkyGain.value = LOOK.gain; U.uGlow.value = LOOK.glow; U.uOpen.value = LOOK.open; U.uBaked.value = LOOK.baked; U.uLampColor.value.setRGB(...LOOK.lampColor); }; look();

// the lantern in your hand
const hand = new THREE.Group(), silk = new THREE.ShaderMaterial({ uniforms: { on: { value: 1 } }, vertexShader: 'varying vec3 n, w; varying vec2 u; void main(){ n = mat3(modelMatrix) * normal; w = (modelMatrix * vec4(position, 1.0)).xyz; u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }',
  fragmentShader: 'varying vec3 n, w; varying vec2 u; uniform float on; void main(){ float f = abs(dot(normalize(n), normalize(cameraPosition - w))), h = u.y - 0.45, r = smoothstep(0.0, 0.22, abs(sin(u.x * 3.14159 * 16.0))); vec3 c = mix(vec3(0.42, 0.075, 0.012), vec3(1.0, 0.60, 0.22), pow(f, 1.8) * exp(-h * h * 7.0)) * (0.62 + 0.38 * r); gl_FragColor = vec4(c * on, 1.0); }' }), wood = new THREE.MeshBasicMaterial({ color: 0x050302 });
const bit = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); hand.add(k); return k; }; bit(new THREE.SphereGeometry(0.085, 32, 20), silk, 0, -0.17, 0).scale.set(1, 1.15, 1); bit(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.068, 0); bit(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.272, 0); bit(new THREE.CylinderGeometry(0.002, 0.002, 0.07, 5), wood, 0, -0.03, 0); bit(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 8), wood, -0.06, 0, 0.33).rotation.set(Math.PI / 2, 0, 0.18);
room.pane({ at: [-0.6, 1.69, -7.74], w: 7.1, h: 1.46, color: [0.0124, 0.016, 0.023] });      // the row of paper windows lets a little of the moonlit sky in
scene.add(hand); room.moonShadow(); room.update(); room.mirror();      // update() first: the shadows are drawn from the rough version of the blocks, and the reflections must not be

// where the lantern may hang: not inside furniture (over it if it is low, nearer to you if it is high) and not in a wall
const bulky = [...room.parts.values()].filter(p => { const { lo, hi } = p.spec; return !p.spec.hidden && Math.min(hi[0] - lo[0], hi[2] - lo[2]) > 0.16 && Math.max(hi[0] - lo[0], hi[2] - lo[2]) > 0.3 && hi[1] - lo[1] > 0.02; }), R = 0.13, spot = new THREE.Vector3(), goal = new THREE.Vector3(), eye = new THREE.Vector3(); let lit = 1, first = true;
const inWalls = (x, y) => W.walkable.some(r => x >= r[0] - .12 && x <= r[2] + .12 && y >= r[1] - .12 && y <= r[3] + .12);
function hang(dt) {
  const tall = clamp(1.25 - camera.aspect, 0, 0.7), a = view.pitch * 0.25, fx = -0.33 + 0.16 * tall, reach = 0.72, c = Math.cos(view.yaw), s = Math.sin(view.yaw); eye.set(view.x, view.z + 1.65, -view.y);
  for (let k = 1; k > 0.15; k -= 0.12) {
    goal.set(eye.x + (c * fx + s * reach) * k, eye.y - 0.47 + a * 0.7 - 0.05 * (1 - k), eye.z + (s * fx - c * reach) * k); let bad = !inWalls(goal.x, -goal.z);
    for (const p of bulky) { if (p.state.show <= 0 || p.state.slide || p.state.turn) continue; const { lo, hi } = p.spec; if (goal.x > lo[0] - R && goal.x < hi[0] + R && goal.z > lo[2] - R && goal.z < hi[2] + R && goal.y - R < hi[1] && goal.y + R > lo[1]) { if (hi[1] + R < eye.y - 0.12) goal.y = hi[1] + R + 0.03; else { bad = true; break; } } }
    if (!bad) break;
  }
  spot.lerp(goal, first ? 1 : 1 - Math.exp(-dt * 11)); first = false;
}
const size = () => { const w = innerWidth, h = innerHeight, a = w / h; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); rt.setSize(Math.round(w * ratio), Math.round(h * ratio)); camera.aspect = a; camera.fov = a < 1 ? clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(31)) / a)), 75, 98) : 72; camera.updateProjectionMatrix(); }; addEventListener('resize', size); size();
let stride = 0, clock = 0;
function pose(dt = 0) {
  camera.rotation.set(view.pitch, -view.yaw, 0); camera.position.set(view.x, view.z + 1.65 + Math.abs(Math.sin(stride * Math.PI / 0.78)) * 0.02, -view.y); camera.updateMatrixWorld(); hang(dt);
  hand.position.set(spot.x, spot.y + 0.17 + 0.006 * Math.sin(stride * 4), spot.z); hand.rotation.set(0, -view.yaw, 0.04 * Math.sin(clock * 1.6), 'YXZ'); const k = (0.95 + 0.035 * Math.sin(clock * 8.3) + 0.03 * Math.sin(clock * 14.9)) * lit; U.uLamp.value.set(spot.x, spot.y, spot.z, LOOK.lamp * k); silk.uniforms.on.value = Math.max(k, 0.02);
}
let dark = 0; const adapt = dt => {      // without the lantern your eyes get used to the dark, less so near a candle that burns
  const L = T.lights(camera.position).slice(0, 4); L.forEach((l, i) => { l.w *= 0.94 + 0.04 * Math.sin(clock * (7.1 + i * 1.3) + i * 2) + 0.03 * Math.sin(clock * (13.7 + i * 2.1)); }); room.others(L);
  const goal = lit ? 0 : 1 - Math.min(1, L.reduce((s, l) => s + 6 * l.w / (0.5 + l.far * l.far), 0)); dark += (goal - dark) * (1 - Math.exp(-dt * (goal < dark ? 5 : 0.8))); U.uExposure.value = LOOK.exposure * (1 + 3.2 * dark);
};
function draw(ms = 0) { adapt(ms / 1000);  renderer.info.reset(); room.step(ms); room.update(camera, { sides: TOUCH && !Q.has('still') ? 2 : 6 }); renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(flat, ortho); post.uniforms.time.value = clock; }

// walking: inside the marked ground, round the furniture, and not through a shut door
const doors = T.list.filter(t => typeof t.blocks === 'object').map(t => ({ t, a: [t.at[0] - t.size[0] / 2, t.at[1] - t.size[1] / 2], b: [t.at[0] + t.size[0] / 2, t.at[1] + t.size[1] / 2] })).filter(d => d.t.at[2] < 2);
const GAPS = { 'counting.front_door': [3.6, 0.1, 4.6, 0.3], 'counting.back_door': [3.4, 7.65, 4.4, 7.85], 'counting.counter_gate': [-3.2, 2.62, -2.3, 2.78] };     // where the doorway is, not where the leaves stand
const GROW = 0.24, ok = (x, y) => W.walkable.some(r => x >= r[0] + .1 && x <= r[2] - .1 && y >= r[1] + .1 && y <= r[3] - .1) && !W.colliders.some(c => x > c.x0 - GROW && x < c.x1 + GROW && y > c.y0 - GROW && y < c.y1 + GROW) && !doors.some(d => { const g = GAPS[d.t.id]; return g && T.blocked(d.t) && x > g[0] && x < g[2] && y > g[1] - .2 && y < g[3] + .2; });
const keys = new Set(), stick = { id: null, x: 0, y: 0 }, turn = { id: null, x: 0, y: 0 }; addEventListener('keydown', e => keys.add(e.key.toLowerCase())); addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

// touching: name the thing and offer what can be done with it
let held = null, gone = []; const box = $('thing');
const say = () => {
  if (!held) { box.className = ''; return; } const { t, part, far } = held, near = far < 2.3; box.className = 'on'; $('name').textContent = t.name[0]; $('zh').textContent = t.name[1]; const h = t.holds; $('note').textContent = near ? (h ? `Something ${Math.round(Math.max(...h[0].size) * 100)} cm long could be hidden here.` : '') : 'Too far away to reach.';
  const b = $('acts'); b.replaceChildren(...(near ? T.actions(t, part) : []).map(a => { const k = document.createElement('button'); k.textContent = a[0].toUpperCase() + a.slice(1); k.onclick = () => { T.act(t, a, part); if (a === 'take') { gone.push(t); held = null; $('back').hidden = false; } say(); }; return k; }));
};
function touch(px, py) { const hit = room.pick(camera, px / innerWidth * 2 - 1, 1 - py / innerHeight * 2), t = T.of(hit.part); held = t ? { t, part: hit.part, far: hit.far } : null; say(); return held; }
$('back').onclick = () => { const t = gone.pop(); if (t) T.act(t, 'put'); $('back').hidden = !gone.length; }; $('lamp').onclick = () => { lit = lit ? 0 : 1; $('lamp').textContent = lit ? 'Put out lantern' : 'Light lantern'; };

const cv = $('c'), down = new Map(); cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); down.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now(), far: 0 }); $('hint').className = 'off'; if (TOUCH && e.clientX < innerWidth * 0.45 && stick.id === null) { Object.assign(stick, { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 }); $('stick').style.cssText = `display:block;left:${e.clientX - 52}px;top:${e.clientY - 52}px`; } else Object.assign(turn, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
cv.addEventListener('pointermove', e => { const d = down.get(e.pointerId); if (d) d.far = Math.max(d.far, Math.hypot(e.clientX - d.x, e.clientY - d.y)); if (e.pointerId === stick.id) { stick.x = clamp((e.clientX - stick.ox) / 42, -1, 1); stick.y = clamp((e.clientY - stick.oy) / 42, -1, 1); $('stick').firstChild.style.transform = `translate(${stick.x * 30}px,${stick.y * 30}px)`; } else if (e.pointerId === turn.id) { const k = camera.fov * Math.PI / 180 / innerHeight * 1.15; view.yaw -= (e.clientX - turn.x) * k; view.pitch = clamp(view.pitch + (e.clientY - turn.y) * k, -1.3, 1.3); turn.x = e.clientX; turn.y = e.clientY; } });
const end = e => { const d = down.get(e.pointerId); down.delete(e.pointerId); if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').style.display = 'none'; $('stick').firstChild.style.transform = ''; } if (e.pointerId === turn.id) turn.id = null; if (d && e.type === 'pointerup' && d.far < 9 && performance.now() - d.t < 450) touch(e.clientX, e.clientY); }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
let last = 0, ms = 16, slow = 0, said = 0;
function frame(now) {
  const real = now - last, dt = Math.min(0.05, real / 1000); last = now; clock += dt; let x = stick.x, y = stick.y; if (keys.has('w') || keys.has('arrowup')) y = -1; if (keys.has('s') || keys.has('arrowdown')) y = 1; if (keys.has('a')) x = -1; if (keys.has('d')) x = 1; if (keys.has('arrowleft')) view.yaw -= 1.6 * dt; if (keys.has('arrowright')) view.yaw += 1.6 * dt;
  const v = 1.7 * dt, nx = view.x + (Math.sin(view.yaw) * -y + Math.cos(view.yaw) * x) * v, ny = view.y + (Math.cos(view.yaw) * -y - Math.sin(view.yaw) * x) * v, ox = view.x, oy = view.y; if (ok(nx, ny)) { view.x = nx; view.y = ny; } else if (ok(nx, view.y)) view.x = nx; else if (ok(view.x, ny)) view.y = ny; const went = Math.hypot(view.x - ox, view.y - oy); stride += went; if (went && held) { held = null; say(); } pose(dt); draw(real);
  if (real < 250) { ms += (real - ms) * 0.05; if (ms < 24) slow = now; if (now - slow > 2500 && ratio > 1 && !Q.get('q')) { ratio = ratio > 1.5 ? 1.5 : 1; slow = now; ms = 16; size(); } }
  if (now - said > 500) { said = now; $('info').textContent = `${(1000 / ms).toFixed(0)} pictures a second, sharpness ${ratio}`; } requestAnimationFrame(frame);
}
window.T = { ok, room, U, view, LOOK, look, things: T, camera, touch, act: (id, what, node) => T.act(T.get(id), what, node && room.part(node)), lantern(v) { lit = v; }, shot(v) { Object.assign(view, v); first = true; pose(); draw(1e5); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; } };
pose(); draw(); $('say').style.opacity = 0; $('ui').hidden = false; if (!Q.has('still')) requestAnimationFrame(t => { last = t; slow = t; requestAnimationFrame(frame); });
