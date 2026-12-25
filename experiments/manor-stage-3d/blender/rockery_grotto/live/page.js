// The Rockery Grotto to walk round in, lantern in hand (the Ancestral Hall's page with this room's gates, hiding places and pond). Left thumb walks, right thumb looks, a tap touches a thing. Keyboard and mouse work too.
// ?still draws only when asked (for pictures), ?q=1..3 sets the sharpness, ?sky=none leaves the sky plain.
import * as THREE from 'three';
import { loadRoom } from 'live';
import { things } from './things.js';
import { signs, V } from './signs.js';
import { sound, ring } from './sound.js';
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

const view = { x: 0.05, y: 0.75, yaw: 0.05, pitch: 0.02, z: 0 }, room = await loadRoom({ renderer, base: D, tex: D, basis: D + 'basis/', light: 'moon', sky: Q.get('sky') === 'none' ? null : 'sky_moon.webp', shadow: TOUCH ? 512 : 1024 }), U = room.uniforms; scene.add(room.group);
const T = await things(room, D + 'objects.json'), W = await (await fetch(D + 'walk.json')).json(); T.start(); U.uSkyAt.value.set(3.4, 1.35, -10.4);      // where the picture of the far trees was taken from
const LOOK = { exposure: 6.5, moon: [0.030, 0.043, 0.068], lamp: 0.72, lampColor: [1, 0.56, 0.27], fog: 0.022, fogColor: [0.0013, 0.0020, 0.0034], sky: 0.29, gain: 0.13, glow: 0.0007, open: 0.012, baked: 4 };      // the night look of ROOMS.md, the same in every room
const look = () => { U.uExposure.value = LOOK.exposure; U.uMoonColor.value.setRGB(...LOOK.moon); U.uFog.value = LOOK.fog; U.uFogColor.value.setRGB(...LOOK.fogColor); U.uSkyScale.value = LOOK.sky; U.uSkyGain.value = LOOK.gain; U.uGlow.value = LOOK.glow; U.uOpen.value = LOOK.open; U.uBaked.value = LOOK.baked; U.uLampColor.value.setRGB(...LOOK.lampColor); }; look();

// the lantern in your hand
const hand = new THREE.Group(), silk = new THREE.ShaderMaterial({ uniforms: { on: { value: 1 } }, vertexShader: 'varying vec3 n, w; varying vec2 u; void main(){ n = mat3(modelMatrix) * normal; w = (modelMatrix * vec4(position, 1.0)).xyz; u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }',
  fragmentShader: 'varying vec3 n, w; varying vec2 u; uniform float on; void main(){ float f = abs(dot(normalize(n), normalize(cameraPosition - w))), h = u.y - 0.45, r = smoothstep(0.0, 0.22, abs(sin(u.x * 3.14159 * 16.0))); vec3 c = mix(vec3(0.42, 0.075, 0.012), vec3(1.0, 0.60, 0.22), pow(f, 1.8) * exp(-h * h * 7.0)) * (0.62 + 0.38 * r); gl_FragColor = vec4(c * on, 1.0); }' }), wood = new THREE.MeshBasicMaterial({ color: 0x050302 });
const bit = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); hand.add(k); return k; }; bit(new THREE.SphereGeometry(0.085, 32, 20), silk, 0, -0.17, 0).scale.set(1, 1.15, 1); bit(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.068, 0); bit(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.272, 0); bit(new THREE.CylinderGeometry(0.002, 0.002, 0.07, 5), wood, 0, -0.03, 0); bit(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 8), wood, -0.06, 0, 0.33).rotation.set(Math.PI / 2, 0, 0.18);
const S = signs(room, scene); await S.ready; const charms = T.list.filter(t => t.holds && !/lantern/.test(t.id)).map(t => S.charm(t)), MANY = charms.length;
scene.add(hand); room.moonShadow(); room.update(); room.mirror();      // update() first: the shadows are drawn from the rough version of the blocks, and the reflections must not be

// where the lantern may hang: not inside furniture (over it if it is low, nearer to you if it is high) and not in a wall
const bulky = [...room.parts.values()].filter(p => { const { lo, hi } = p.spec; return !p.spec.hidden && Math.min(hi[0] - lo[0], hi[2] - lo[2]) > 0.16 && Math.max(hi[0] - lo[0], hi[2] - lo[2]) > 0.3 && hi[1] - lo[1] > 0.02; }), R = 0.13, spot = new THREE.Vector3(), goal = new THREE.Vector3(), eye = new THREE.Vector3(); let lit = 1, first = true;
const inWalls = (x, y) => (x > 3.1 && x < 8 && y > 8.8 && y < 13.4) || W.walkable.some(r => x >= r[0] - .02 && x <= r[2] + .02 && y >= r[1] - .02 && y <= r[3] + .02);      // over the pond, or where somebody could stand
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
let stride = 0, clock = 0, lean = null; const floorZ = (x, y) => (W.heights.find(h => x >= h.rect[0] && x <= h.rect[2] && y >= h.rect[1] && y <= h.rect[3]) || { z: 0 }).z, ease = t => t * t * (3 - 2 * t);
function pose(dt = 0) {
  const z = floorZ(view.x, view.y); view.z = first ? z : view.z + (z - view.z) * (1 - Math.exp(-dt * 9)); camera.position.set(view.x, view.z + 1.65 + Math.abs(Math.sin(stride * Math.PI / 0.78)) * 0.02, -view.y);
  if (lean) { const was = lean.k; lean.k = clamp(lean.k + dt * 1000 / (lean.back ? -450 : 700), 0, 1); const k = ease(lean.k); camera.position.lerp(lean.to, k); if (was < 1) { view.yaw = lean.yaw[0] + (lean.yaw[1] - lean.yaw[0]) * k; view.pitch = lean.pitch[0] + (lean.pitch[1] - lean.pitch[0]) * k; } if (lean.back && !lean.k) lean = null; }
  camera.rotation.set(view.pitch, -view.yaw, 0); camera.updateMatrixWorld(); hang(dt); const near = lean ? ease(lean.k) : 0; if (near) { eye.set(0.16, 0.10, -0.12).applyMatrix4(camera.matrixWorld); spot.lerp(eye, near); }      // bending over a hollow you hold the light beside your head
  hand.visible = near < 0.4; hand.position.set(spot.x, spot.y + 0.17 + 0.006 * Math.sin(stride * 4), spot.z); hand.rotation.set(0, -view.yaw, 0.04 * Math.sin(clock * 1.6), 'YXZ'); const k = (0.95 + 0.035 * Math.sin(clock * 8.3) + 0.03 * Math.sin(clock * 14.9)) * lit * (1 - 0.5 * near); U.uLamp.value.set(spot.x, spot.y, spot.z, LOOK.lamp * k); silk.uniforms.on.value = Math.max(k, 0.02);
}
let dark = 0; const adapt = dt => {      // flames flicker; without the lantern your eyes get used to the dark, less so near a candle that burns
  const L = T.lights(spot.x, spot.y, spot.z); L.forEach((l, i) => { l.w *= 0.94 + 0.04 * Math.sin(clock * (7.1 + i * 1.3) + i * 2) + 0.03 * Math.sin(clock * (13.7 + i * 2.1)); }); room.others(L);
  const goal = lit ? 0 : 1 - Math.min(1, L.reduce((q, l) => q + 6 * l.w / (0.5 + (l.x - spot.x) ** 2 + (l.y - spot.y) ** 2 + (l.z - spot.z) ** 2), 0)); dark += (goal - dark) * (1 - Math.exp(-dt * (goal < dark ? 5 : 0.8))); U.uExposure.value = LOOK.exposure * (1 + 3.2 * dark);
};
function draw(ms = 0) { adapt(ms / 1000); renderer.info.reset(); room.step(ms); alive(ms / 1000); room.update(camera, { sides: TOUCH && !Q.has('still') ? 2 : 6 }); renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(flat, ortho); post.uniforms.time.value = clock; }

// walking: inside the marked ground, round the furniture, and not through a shut door
const doors = T.list.filter(t => /gate/.test(t.id)).map(t => { const s = T.parts(t).filter(p => p.spec.hinge).map(p => p.spec); return { t, x0: Math.min(...s.map(q => q.lo[0])), x1: Math.max(...s.map(q => q.hi[0])), y0: Math.min(...s.map(q => -q.hi[2])), y1: Math.max(...s.map(q => -q.lo[2])) }; });      // where the leaves stand when they are shut
const GROW = 0.24, ok = (x, y) => W.walkable.some(r => x >= r[0] + .1 && x <= r[2] - .1 && y >= r[1] + .1 && y <= r[3] - .1) && !W.colliders.some(c => x > c.x0 - GROW && x < c.x1 + GROW && y > c.y0 - GROW && y < c.y1 + GROW) && !doors.some(d => T.blocked(d.t) && x > d.x0 - .16 && x < d.x1 + .16 && y > d.y0 - .22 && y < d.y1 + .22);
const keys = new Set(), stick = { id: null, x: 0, y: 0 }, turn = { id: null, x: 0, y: 0 }; addEventListener('keydown', e => keys.add(e.key.toLowerCase())); addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

// looking into a hiding place: bend down to it, from the side it is open to
function bend(t) {
  const p = V(...t.holds.at), e = camera.position.clone(), d = e.clone().sub(p); d.y = Math.max(d.y, .35); const flat = Math.abs(t.holds.at[2]) < .5, f = V(...t.at).sub(p).setY(0), g = t.parts.find(q => q.state === 'leaf' && q.hinge), hinge = g ? p.clone().sub(V(...g.hinge)).setY(0).normalize() : t.side && t.side.clone();
  if (flat || ((g || t.side) && f.length() < .12)) hinge ? d.copy(hinge.multiplyScalar(.45)).setY(1) : d.set(d.x * .45, 1, d.z * .45); else if (f.length() > .12) d.copy(f.normalize()).setY(t.holds.size[2] < .15 ? .1 : .28);
  if (g && Math.abs(g.axis[2]) > .9 && !flat && f.length() < .12) { const { lo, hi } = room.part(g.node).spec; d.set((lo[0] + hi[0]) / 2 - p.x, 0, (lo[2] + hi[2]) / 2 - p.z).normalize().setY(.12); }      // behind a little door
  const to = p.clone().add(V(0, 0, t.holds.size[2] / 2)).addScaledVector(d.normalize(), flat ? 1.0 : .95), n = p.clone().sub(to).normalize(), a = view.yaw, b = Math.atan2(n.x, -n.z); lean = { t, to, k: 0, yaw: [a, a + Math.atan2(Math.sin(b - a), Math.cos(b - a))], pitch: [view.pitch, Math.asin(n.y)] };
}
const upright = () => { if (lean && !lean.back) { lean.back = true; lean.k = Math.min(lean.k, 0.999); lean.yaw = [view.yaw, view.yaw]; lean.pitch = [clamp(view.pitch, -0.3, 0.3), view.pitch]; } };

// touching: name the thing and offer what can be done with it
let held = null, gone = [], found = 0; const box = $('thing'), marks = new Map(), swings = new Map(), flying = [], ray = new THREE.Raycaster(), WORD = { ivy: { open: 'push aside', shut: 'let it hang' }, robe: { open: 'push aside', shut: 'pull back' } };
const word = (t, a) => (WORD[Object.keys(WORD).find(k => t.id.includes('.' + k))] || {})[a] || a, bare = t => { const n = T.now(t); return n.leaf ? n.leaf === 'open' : n.pose !== undefined ? String(n.pose) === '1' : true; };
const point = (px, py) => { const x = px / innerWidth * 2 - 1, y = 1 - py / innerHeight * 2, hit = room.pick(camera, x, y); ray.setFromCamera({ x, y }, camera); hit.at = ray.ray.at(hit.far, new THREE.Vector3()); return hit; };
function shove(t) {      // push it away from yourself, to a place where it can stand
  const p = T.parts(t)[0].at, a = Math.atan2(p.x - camera.position.x, p.z - camera.position.z), wet = /river/.test(t.id), far = wet ? 0.5 : 0.35; for (const q of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.4, -2.4]) { const dx = Math.sin(a + q) * far, dz = Math.cos(a + q) * far, x = p.x + dx * (wet ? 1 : 1.75), y = -p.z - dz * (wet ? 1 : 1.75); if (wet ? x > 3.4 && x < 7.5 && y > 8.9 && y < 13.2 : ok(x, y)) { T.shove(t, dx, dz); return true; } } return false;
}
const does = {
  'look inside': t => bend(t), 'step back': upright,
  strike(t) { ring(t); if (/chime\d/.test(t.id)) swings.set(T.parts(t)[0], clock); },
  'rake aside'(t) { if (!shove(t)) T.shove(t, 0.22, 0.22); }, 'push together'(t) { T.shove(t, 0, 0); },
  'write in blood'(t, part) { const f = Object.values(T.now(t)).every(v => ['shut', '0', 'whole', 'out', 'lit'].includes(String(v))) && t.faces_for_marks && t.faces_for_marks[0]; let m; if (f) m = S.write(T.parts(t).find(p => p.spec.hinge || p.spec.slide) || part, V(...f.at), V(...f.normal), ...f.size, camera.position); else { const c = held.xy, a = point(...c).at, b = point(c[0] + 5, c[1]).at.sub(a), d = point(c[0], c[1] - 5).at.sub(a), n = b.cross(d).normalize(), q = Math.min(.4, Math.max(...t.size) * .8); m = S.write(part, a, n, q, q * .6, camera.position); } marks.set(t, m); sound('cloth'); },
  'wash it off'(t) { S.remove(marks.get(t)); marks.delete(t); sound('cloth'); },
};
const offers = t => { const can = T.actions(t), n = T.now(t); if (lean && lean.t === t && !lean.back) return ['step back']; if (!can.length && !t.strike && !(t.can || []).length) return []; return [...can.filter(a => !['take', 'break', 'mend'].includes(a)), ...(/leaves/.test(t.id) ? [T.shoved(t) ? 'push together' : 'rake aside'] : []), ...(t.holds && bare(t) && n.whole !== 'broken' ? ['look inside'] : []), ...(t.strike && n.whole !== 'broken' ? ['strike'] : []), ...can.filter(a => ['take', 'break', 'mend'].includes(a)), ...(t.can.includes('mark') && n.whole !== 'broken' ? [marks.has(t) ? 'wash it off' : 'write in blood'] : [])]; };
function doIt(t, a, part) {
  if (does[a]) { does[a](t, part); if (/leaves/.test(t.id)) sound('leaves'); return ''; } const no = T.missing(t, T.next(t, a)); if (no.length) return `First ${no.join(' and ')}.`; if (T.loose(t) && a === 'move' && !shove(t)) return 'There is no room to push it.'; else if (!T.loose(t) || a !== 'move') T.act(t, a);
  sound(a === 'break' ? 'break' : a === 'light' || a === 'put out' ? 'flame' : t.sound); if (a === 'take') { gone.push(t); held = null; $('back').hidden = false; } return '';
}
const say = (note = '') => {
  if (!held) { box.className = ''; return; } const { t, part, far } = held, near = far < Math.max(2.3, t.reach || 0) || (lean && lean.t === t); box.className = 'on'; $('name').textContent = t.name[0]; $('zh').textContent = t.name[1]; $('note').textContent = note || (near ? (t.holds ? `Something ${Math.round(Math.max(...t.holds.size) * 100)} cm long could be hidden here.` : '') : 'Too far away to reach.');
  $('acts').replaceChildren(...(near ? offers(t) : []).map(a => { const k = document.createElement('button'), w = word(t, a); k.textContent = w[0].toUpperCase() + w.slice(1); k.onclick = () => say(doIt(t, a, part)); return k; }));
};
function find(m) {      // a charm comes to your eyes and is put away
  const i = charms.indexOf(m); if (i < 0) return; charms.splice(i, 1); found++; sound('paper'); flying.push({ m, t: 0, from: m.matrix.clone() }); held = null; box.className = 'on'; $('name').textContent = 'paper charm'; $('zh').textContent = '符纸'; $('note').textContent = found < MANY ? `${found} of ${MANY} found. The others are in the room's other hiding places.` : 'That was the last one.'; $('acts').replaceChildren();
}
function touch(px, py) { const hit = point(px, py), paper = ray.intersectObjects(charms, false)[0]; if (paper && paper.distance < hit.far + 0.01 && paper.distance < 2.4) { find(paper.object); return { charm: true }; } const t = T.of(hit.part); held = t ? { t, part: hit.part, far: hit.far, xy: [px, py] } : null; say(); return held; }
const A = new THREE.Vector3(), B = new THREE.Vector3(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion(), SA = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
function alive(dt) {      // what moves by itself: chimes that swing, charms on their way to you, writing that goes along with a door
  for (const [p, t0] of swings) { const k = (clock - t0) / 2.6, a = k < 1 ? .30 * Math.exp(-3.2 * k) * Math.sin(k * 34) * (1 - k) : 0; p.spec.poses = { swing: { quat: [Math.sin(a / 2), 0, 0, Math.cos(a / 2)], move: [0, 0, 0] } }; p.pose('swing', 0); if (k >= 1) swings.delete(p); }
  S.step(); for (const f of [...flying]) { f.t += dt; const k = ease(Math.min(1, f.t / .5)), out = ease(clamp((f.t - 2) / .35, 0, 1)); f.from.decompose(A, QA, SA); B.set(0, -.02 - .5 * out, -.36).applyMatrix4(camera.matrixWorld); camera.getWorldQuaternion(QB); f.m.matrix.compose(A.lerp(B, k), QA.slerp(QB, k), one); f.m.userData.at.copy(f.m.matrix); f.m.matrixWorldNeedsUpdate = true; if (out >= 1) { S.remove(f.m); flying.splice(flying.indexOf(f), 1); } }
}
$('back').onclick = () => { const t = gone.pop(); if (t) { T.act(t, 'put'); sound(t.sound); } $('back').hidden = !gone.length; }; $('lamp').onclick = () => { lit = lit ? 0 : 1; sound('flame'); $('lamp').textContent = lit ? 'Put out lantern' : 'Light lantern'; };

const cv = $('c'), down = new Map(); cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); down.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now(), far: 0 }); $('hint').className = 'off'; if (TOUCH && e.clientX < innerWidth * 0.45 && stick.id === null) { Object.assign(stick, { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 }); $('stick').style.cssText = `display:block;left:${e.clientX - 52}px;top:${e.clientY - 52}px`; } else Object.assign(turn, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
cv.addEventListener('pointermove', e => { const d = down.get(e.pointerId); if (d) d.far = Math.max(d.far, Math.hypot(e.clientX - d.x, e.clientY - d.y)); if (e.pointerId === stick.id) { stick.x = clamp((e.clientX - stick.ox) / 42, -1, 1); stick.y = clamp((e.clientY - stick.oy) / 42, -1, 1); $('stick').firstChild.style.transform = `translate(${stick.x * 30}px,${stick.y * 30}px)`; } else if (e.pointerId === turn.id) { const k = camera.fov * Math.PI / 180 / innerHeight * 1.15; view.yaw -= (e.clientX - turn.x) * k; view.pitch = clamp(view.pitch + (e.clientY - turn.y) * k, -1.3, 1.3); turn.x = e.clientX; turn.y = e.clientY; } });
const end = e => { const d = down.get(e.pointerId); down.delete(e.pointerId); if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').style.display = 'none'; $('stick').firstChild.style.transform = ''; } if (e.pointerId === turn.id) turn.id = null; if (d && e.type === 'pointerup' && d.far < 9 && performance.now() - d.t < 450) touch(e.clientX, e.clientY); }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
let last = 0, ms = 16, slow = 0, said = 0;
function frame(now) {
  const real = now - last, dt = Math.min(0.05, real / 1000); last = now; clock += dt; let x = stick.x, y = stick.y; if (keys.has('w') || keys.has('arrowup')) y = -1; if (keys.has('s') || keys.has('arrowdown')) y = 1; if (keys.has('a')) x = -1; if (keys.has('d')) x = 1; if (keys.has('arrowleft')) view.yaw -= 1.6 * dt; if (keys.has('arrowright')) view.yaw += 1.6 * dt;
  const v = 1.7 * dt, nx = view.x + (Math.sin(view.yaw) * -y + Math.cos(view.yaw) * x) * v, ny = view.y + (Math.cos(view.yaw) * -y - Math.sin(view.yaw) * x) * v, ox = view.x, oy = view.y; if (ok(nx, ny)) { view.x = nx; view.y = ny; } else if (ok(nx, view.y)) view.x = nx; else if (ok(view.x, ny)) view.y = ny; const went = Math.hypot(view.x - ox, view.y - oy), foot = Math.floor(stride / 0.78); stride += went; if (Math.floor(stride / 0.78) !== foot && navigator.userActivation?.hasBeenActive) sound('step'); if (went && (held || box.className)) { held = null; say(); } if (x || y) upright(); pose(dt); draw(real);
  if (real < 2000 && !document.hidden) { ms += (real - ms) * (real > 100 ? 0.3 : 0.05); if (ms < 24) slow = now; if (now - slow > 2500 && ratio > 1 && !Q.get('q')) { ratio = ratio > 1.5 ? 1.5 : 1; slow = now; ms = 16; size(); } }
  if (now - said > 500) { said = now; $('info').textContent = `${(1000 / ms).toFixed(0)} pictures a second, sharpness ${ratio}`; } requestAnimationFrame(frame);
}
// for tests: go and stand before a thing, looking at it, and do something with it
const stand = t => { const [x, y, z] = t.holds ? t.holds.at : t.at, open = t.holds ? [t.at[0] - x, t.at[1] - y] : [0, 0]; let best = null; for (const r of W.walkable) for (let i = 0; i < 40; i++) { const px = r[0] + .1 + (r[2] - r[0] - .2) * ((i % 5) / 4), py = r[1] + .1 + (r[3] - r[1] - .2) * ((i >> 3) / 4); if (!ok(px, py)) continue; const d = Math.hypot(px - x, py - y), s = Math.abs(d - 1.15) - ((px - x) * open[0] + (py - y) * open[1]) / Math.max(d, .1) * 3; if (!best || s < best.s) best = { s, x: px, y: py, d }; } view.x = best.x; view.y = best.y; first = true; lean = null; pose(); const dx = x - view.x, dy = y - view.y; view.yaw = Math.atan2(dx, dy); view.pitch = Math.atan2(z - camera.position.y, Math.hypot(dx, dy)); };
const settle = () => { pose(1); pose(1); draw(1e5); clock += 5; pose(1); draw(1e5); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; };
window.T = { ok, room, U, view, LOOK, look, things: T, S, charms, marks, camera, touch, point, offers, stand, settle, scene, go(id, what) { const t = T.get(id), part = T.parts(t)[0]; if (what === 'see') { stand(t); settle(); return ''; } if (!offers(t).includes(what)) return `${id}: ${what} is not offered (${offers(t)})`; held = { t, part, far: 1, xy: [innerWidth / 2, innerHeight / 2] }; return doIt(t, what, part); }, lantern(v) { lit = v; }, shot(v) { Object.assign(view, v); first = !lean; pose(); draw(1e5); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; } };
pose(); draw(); $('say').style.opacity = 0; $('ui').hidden = false; if (!Q.has('still')) requestAnimationFrame(t => { last = t; slow = t; requestAnimationFrame(frame); });
