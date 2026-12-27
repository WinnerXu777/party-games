// The walk: out of the manor's gate, through the grey city, and back. What it is for and what it measures: README.md
// Left thumb walks, right thumb looks; W A S D and the arrows on a computer.
import * as THREE from 'three';
import { loadRoom } from './live.js'; import { wear, NIGHT as TOUR } from '../live/look.js'; import { city } from './city.js'; import { place } from './map.js';
import { CUT, GROUND, joinApothecary, joinCellar, joinCounting, joinGarden, joinGrotto, joinHall, joinHouse } from '../live/beyond.js';
const ROOT = window.DATA || 'data/', $ = id => document.getElementById(id), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), TOUCH = matchMedia('(pointer:coarse)').matches, sleep = ms => new Promise(k => setTimeout(k, ms)), one = x => (Math.round(x * 10) / 10).toFixed(1), START = performance.now(), clockNow = () => { const s = Math.round((performance.now() - START) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
/* the night of the game (games/toomany/src/yard.js), and a brighter one to look at the shapes */
const GAME = { ...TOUR, moon: [0.012, 0.018, 0.028], lamp: 1.2, lampColor: [1, 0.50, 0.22], fog: 0.055, fogColor: [0.0007, 0.0010, 0.0017], gain: 0.05, glow: 0.0006, open: 0.006, baked: 1.7 }, BRIGHT = { ...GAME, moon: [0.075, 0.105, 0.16], fog: 0.012, fogColor: [0.0013, 0.002, 0.0034], gain: 0.13, baked: 5 };
let bright = false, far = false;

/* Which rooms of the manor are on the graphics chip, by where you are (x east, y north), and whether any of it is worth memory. All four sides count. The two ways from the city to the manor are the alley and South Street: whoever goes into one of them gets the manor back. What Main Street needs (the courtyard and the garden) has to be wanted there already: the gate waits for it */
const WAY = (x, y) => y > -26 && y < 60 || Math.abs(x) < 1.3 && y > -37 || x < -37 && y > -36.5, NEAR = [['cellar/', (x, y) => y > 50 || Math.hypot(x, y - 7) < 9], ['house/v1/outside/', (x, y) => Math.abs(x) < 18 && y > -1], ['house/v1/upper/', (x, y) => Math.abs(x) < 18 && y > -1], ['house/', (x, y) => Math.abs(x) < 18 && y > 13],
  ['counting/', (x, y) => x > 34 && x < 60 && y > -14], ['grotto', (x, y) => x > 40 && y > -14], ['apothecary/', (x, y) => x > 41 && x < 62 && y > 0], ['hall/', (x, y) => x > 17 && x < 62 && y > -14], ['garden/', (x, y) => x < 44 && WAY(x, y)], ['stage/', WAY]];
const wants = (base, x, y) => { const n = NEAR.find(([k]) => base.includes(k)); return !n || n[1](x, y) && (y < 60 || base.includes('cellar')); };

/* a page that an iPhone closes for lack of memory starts again: then it says where it was */
const KEY = 'city-test.where', keepNote = v => { try { localStorage.setItem(KEY, v); } catch { /* private window */ } }; let died = ''; try { died = localStorage.getItem(KEY) || ''; } catch { /* private window */ } addEventListener('pagehide', () => keepNote(''));

const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' }); renderer.autoClear = false; renderer.info.autoReset = false; let lost = 0; $('c').addEventListener('webglcontextlost', () => { lost++; log('the graphics chip gave up'); });
const camera = new THREE.PerspectiveCamera(75, 1, 0.06, 200); camera.rotation.order = 'YXZ'; const scene = new THREE.Scene();
let ratio = Math.min(devicePixelRatio || 1, 2); const rt = new THREE.WebGLRenderTarget(4, 4, { samples: TOUCH ? 0 : 4, colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const post = new THREE.ShaderMaterial({ uniforms: { t: { value: rt.texture }, time: { value: 0 } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D t; uniform float time; varying vec2 u; float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main(){ vec3 c = texture2D(t, u).rgb, g = textureLod(t, u, 3.0).rgb * 0.45 + textureLod(t, u, 4.5).rgb * 0.35 + textureLod(t, u, 6.0).rgb * 0.2; c += max(g - 0.22, 0.0) * vec3(0.42, 0.27, 0.15); vec2 s = u - 0.5; c *= 1.0 - 0.75 * dot(s, s); gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (h(gl_FragCoord.xy + fract(time) * 91.0) - 0.5) * 0.022; }` }), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post), flat = new THREE.Scene(), ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; flat.add(quad);

/* the notes: what happened when, and how smoothly each place was drawn */
const notes = [], stats = {}; let trips = 0, freezes = 0; const log = t => { notes.push(`${clockNow()}  ${t}`); };
const view = { x: 0, y: -2.6, yaw: Math.PI, pitch: 0.04, z: 0 };
/* 8 col and 8 nrm layers more than the game: the places that are kept free for the two quarters of a night */
const files = { base: ROOT + 'stage/v1/', tex: ROOT + 'tex/v1/', basis: ROOT + 'basis/' }, near = () => WAY(view.x, view.y);
const room = await loadRoom({ renderer, ...files, light: 'moon', sky: 'sky_moon.webp', shadow: TOUCH ? 512 : 1024, keep: true, cut: CUT, progress: p => { $('bar').firstChild.style.width = `${Math.round(p * 100)}%`; }, lean: { col: 90, nrm: 33, art: 57, half: true, wants, keeps: (base, x, y) => WAY(x, y), worker: window.NOWORKER ? null : 'unpack.bundle.js' } }), U = room.uniforms;
const look = () => ({ ...(bright ? BRIGHT : GAME), sky: far ? 1 : GAME.sky }), dress = () => { wear(room, look()); town.uniforms.uSky.value = bright ? 3.2 : 1; };
const town = city(room); scene.add(room.group, town.seen); room.casters.push(town.throwers); dress(); room.prepare();
const W = await Promise.all(['walk.json', 'beyond.json'].map(f => fetch(ROOT + f).then(r => r.json()))), walkable = W.flatMap(w => w.walkable), colliders = W.flatMap(w => w.colliders), heights = W.flatMap(w => w.heights);

// the lantern in your hand
const hand = new THREE.Group(), silk = new THREE.ShaderMaterial({ uniforms: { on: { value: 1 } }, vertexShader: 'varying vec3 n, w; varying vec2 u; void main(){ n = mat3(modelMatrix) * normal; w = (modelMatrix * vec4(position, 1.0)).xyz; u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }',
  fragmentShader: 'varying vec3 n, w; varying vec2 u; uniform float on; void main(){ float f = abs(dot(normalize(n), normalize(cameraPosition - w))), h = u.y - 0.45, r = smoothstep(0.0, 0.22, abs(sin(u.x * 3.14159 * 16.0))); vec3 c = mix(vec3(0.42, 0.075, 0.012), vec3(1.0, 0.60, 0.22), pow(f, 1.8) * exp(-h * h * 7.0)) * vec3(0.95, 0.80, 0.62) * (0.62 + 0.38 * r); gl_FragColor = vec4(c * on, 1.0); }' }), wood = new THREE.MeshBasicMaterial({ color: 0x050302 });
const part = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); hand.add(k); return k; }; part(new THREE.SphereGeometry(0.085, 32, 20), silk, 0, -0.17, 0).scale.set(1, 1.15, 1); part(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.068, 0); part(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wood, 0, -0.272, 0); part(new THREE.CylinderGeometry(0.002, 0.002, 0.07, 5), wood, 0, -0.03, 0); part(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 8), wood, -0.06, 0, 0.33).rotation.set(Math.PI / 2, 0, 0.18); scene.add(hand);

const size = () => { const w = innerWidth, h = innerHeight, a = w / h; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); rt.setSize(Math.round(w * ratio), Math.round(h * ratio)); camera.aspect = a; camera.fov = a < 1 ? clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(31)) / a)), 75, 98) : 75; camera.updateProjectionMatrix(); }; addEventListener('resize', size); size();
const f = new THREE.Vector3(); let stride = 0, clock = 0, garden = null, pond = null;
function pose() {
  camera.rotation.set(view.pitch, -view.yaw, 0); camera.position.set(view.x, view.z + 1.65 + Math.abs(Math.sin(stride * Math.PI / 0.78)) * 0.02, -view.y); camera.updateMatrixWorld();
  const tall = clamp(1.25 - camera.aspect, 0, 0.7); f.set(-0.33 + 0.16 * tall, -0.30 + 0.01 * Math.sin(stride * 4), -0.78).applyMatrix4(camera.matrixWorld); hand.position.copy(f); hand.rotation.set(0, -view.yaw, 0.04 * Math.sin(clock * 1.6), 'YXZ'); const k = 0.95 + 0.035 * Math.sin(clock * 8.3) + 0.03 * Math.sin(clock * 14.9); U.uLamp.value.set(f.x, f.y - 0.17, f.z, look().lamp * k); silk.uniforms.on.value = k;
}
function draw(ms = 0) {
  const at = near(), t = clock; if (garden) { garden.time = pond.time = t; garden.mesh.visible = at; pond.meshes.forEach(m => { m.visible = at; }); pond.mirrors = view.y > -12; }      // trees and ponds are no blocks: they go out of the picture here
  town.sky.visible = view.y < -16.8; room.airy[0].visible = !town.sky.visible;      // the change is made under the roof of the gatehouse
  if (town.parts.canal) town.parts.canal.group.visible = view.y < -24; room.others(town.step(t, view.y < -24)); renderer.info.reset(); room.step(ms); room.update(camera, { sides: TOUCH && ms ? 2 : 6 }); renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(flat, ortho); post.uniforms.time.value = t;
}

/* walking: in the manor where its own files say so, in the city where map.js does */
let ground = null; const rebuild = () => { ground = { walks: town.walks, solids: town.solids, heights: town.heights }; }; rebuild();
const ok = (x, y) => (walkable.some(r => x >= r[0] + .1 && x <= r[2] - .1 && y >= r[1] + .1 && y <= r[3] - .1) || ground.walks.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3])) && !ground.solids.some(c => x > c[0] - .25 && x < c[2] + .25 && y > c[1] - .25 && y < c[3] + .25) && !(y > -16 && colliders.some(c => c.t === 'c' ? Math.hypot(x - c.x, y - c.y) < c.r + .28 : x > Math.min(c.x0, c.x1) - .28 && x < Math.max(c.x0, c.x1) + .28 && y > Math.min(c.y0, c.y1) - .28 && y < Math.max(c.y0, c.y1) + .28));
const floor = (x, y) => { let z = 0; for (const h of ground.heights) if (x >= h.rect[0] && x <= h.rect[2] && y >= h.rect[1] && y <= h.rect[3]) z = h.f(x, y); if (y > -16) for (const h of heights) { const r = h.rect; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) z = h.ramp ? h.z0 + (h.z1 - h.z0) * clamp((y - h.y0) / (h.y1 - h.y0), 0, 1) : h.z; } return z; };

/* What is there, and which gates may open. Main Street, South Street and the alley are always there; a gate towards the manor opens once the manor is back, a gate towards the canal once Canal Street is there */
let gone = 0, back = 0, wait = null, canalLeft = 0; const arrays = () => room.sets.reduce((n, q) => n + q.bytes(), 0) / 1e6, away = () => room.sets.filter(q => q.gone).length, chip = () => room.sets.filter(q => !q.away).length, manorReady = () => room.ready(0, -21);
function tend(ms) {
  const { x, y } = view, now = performance.now(), home = y > -13;
  if (!town.parts.canal && y < -14.5) { const p = town.put(); rebuild(); log(`Canal Street made in ${Math.round(p.took)} ms: ${Math.round(p.tri / 1000)},000 triangles, ${one(p.bytes / 1e6)} MB`); } if (home) { canalLeft = canalLeft || now; if (town.parts.canal && now - canalLeft > 3000) { town.drop(); rebuild(); log('Canal Street thrown out'); } } else canalLeft = 0;
  if (!near() && !gone && away() === room.sets.length) { gone = now; back = 0; log(`the manor is out: ${room.sets.length} parts, its shapes take ${one(arrays())} MB now`); } if (near() && gone && !back) back = now;
  if (back && gone && manorReady()) { const q = room.sets[0]; log(`the courtyard is back after ${one((now - back) / 1000)} s (read ${one(q.took.read / 1000)}, unpacked ${one(q.took.unpack / 1000)}${q.took.beside ? ' beside the drawing' : ''})`); gone = 0; trips++; allBack = back; back = 0; } if (allBack && !away()) { log(`the whole manor is back after ${one((now - allBack) / 1000)} s, ${one(arrays())} MB`); allBack = 0; }
  const ready = { manor: manorReady(), canal: !!town.parts.canal }; let moved = false, held = null;
  for (const g of Object.values(town.gates)) { const d = Math.hypot(x - g.at[0], y - g.at[1]), can = !g.side || ready[g.side]; if (!g.open && can && d < g.near) g.open = moved = true; else if (g.open && !can && d > 1.5) { g.open = false; moved = true; } if (!g.open && d < g.near) held = g; if (g.step(ms)) moved = true; } if (moved) rebuild();
  if (held && !wait) wait = { id: held.id, t: now }; if (!held && wait) { const s = (now - wait.t) / 1000; if (s > 0.2) log(`stood ${one(s)} s before a shut gate`); wait = null; } return held;
}
let allBack = 0;

const keys = new Set(), stick = { id: null, x: 0, y: 0 }, turn = { id: null, x: 0, y: 0 }; addEventListener('keydown', e => keys.add(e.key.toLowerCase())); addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
const cv = $('c'); cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && stick.id === null) { Object.assign(stick, { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 }); $('stick').style.cssText = `display:block;left:${e.clientX - 52}px;top:${e.clientY - 52}px`; } else Object.assign(turn, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
cv.addEventListener('pointermove', e => { if (e.pointerId === stick.id) { stick.x = clamp((e.clientX - stick.ox) / 42, -1, 1); stick.y = clamp((e.clientY - stick.oy) / 42, -1, 1); $('stick').firstChild.style.transform = `translate(${stick.x * 30}px,${stick.y * 30}px)`; } else if (e.pointerId === turn.id) { const k = camera.fov * Math.PI / 180 / innerHeight * 1.15; view.yaw -= (e.clientX - turn.x) * k; view.pitch = clamp(view.pitch + (e.clientY - turn.y) * k, -1.3, 1.3); turn.x = e.clientX; turn.y = e.clientY; } });
const up = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').style.display = 'none'; $('stick').firstChild.style.transform = ''; } if (e.pointerId === turn.id) turn.id = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

/* one line at a time tells where to go next */
let step = 0, loaded = false; const been = new Set(), HINTS = ['Left thumb: walk. Right thumb: look.\nGo through the red gate and out to the street.', 'Cross Main Street. The alley to the canal is straight ahead.', 'Look at Canal Street: both bridges, the inn, the dye house.\nThen go back through the alley.', 'Back to the manor. Then go out once more.', 'That is all. Tap Results and send them to me.'];
function guide(at, held) {
  been.add(at); if (step === 0 && at === 'Main Street') step = 1; if (step === 1 && at === 'Canal Street') step = 2; if (step === 2 && trips) step = 3; if (step === 3 && trips > 1) step = 4;
  const t = held ? (held.side === 'manor' ? 'The gate opens when the manor is back.' : 'The gate opens in a moment.') : HINTS[step]; if ($('hint').textContent !== t) $('hint').textContent = t; $('hint').style.whiteSpace = 'pre-line';
}
const report = () => [`${TOUCH ? 'Touch screen' : 'Computer'}, ${innerWidth} x ${innerHeight} at ${devicePixelRatio}, drawn at ${ratio}`, `This screen asks for ${Math.round(1000 / beat)} pictures a second${beat > 25 ? ' (saving power?)' : ''}`, `iOS or browser: ${(/(?:iPhone )?OS [\d_]+|Android [\d.]+|Mac OS X [\d_]+|Windows NT [\d.]+|Linux/.exec(navigator.userAgent) || ['?'])[0].replace(/_/g, '.')}`, died ? `The page was closed by itself last time, in ${died}` : 'The page has not closed by itself', `Out and back: ${trips} times. Graphics chip gave up: ${lost} times. Picture stood still: ${freezes} times`, '', 'Pictures a second (average, slowest second):', ...Object.entries(stats).filter(([, s]) => s.t > 2000).map(([k, s]) => `  ${k}: ${Math.round(s.n / s.t * 1000)}, ${s.low}`), '', ...notes].join('\n');
$('bright').onclick = () => { bright = !bright; $('bright').textContent = bright ? 'Darker' : 'Brighter'; dress(); }; $('results').onclick = () => { $('text').textContent = report(); $('sheet').hidden = false; }; $('close').onclick = () => { $('sheet').hidden = true; };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('text').textContent); $('copy').textContent = 'Copied'; } catch { const r = document.createRange(); r.selectNodeContents($('text')); getSelection().removeAllRanges(); getSelection().addRange(r); $('copy').textContent = 'Selected: copy it by hand'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 2500); };

function walk(dt) {
  let x = stick.x, y = stick.y; if (keys.has('w') || keys.has('arrowup')) y = -1; if (keys.has('s') || keys.has('arrowdown')) y = 1; if (keys.has('a')) x = -1; if (keys.has('d')) x = 1; if (keys.has('arrowleft')) view.yaw -= 1.6 * dt; if (keys.has('arrowright')) view.yaw += 1.6 * dt;
  const v = 2.1 * dt, nx = view.x + (Math.sin(view.yaw) * -y + Math.cos(view.yaw) * x) * v, ny = view.y + (Math.cos(view.yaw) * -y - Math.sin(view.yaw) * x) * v, ox = view.x, oy = view.y; if (ok(nx, ny)) { view.x = nx; view.y = ny; } else if (ok(nx, view.y)) view.x = nx; else if (ok(view.x, ny)) view.y = ny; stride += Math.hypot(view.x - ox, view.y - oy); view.z += (floor(view.x, view.y) - view.z) * Math.min(1, dt * 10);
}
/* how often this screen asks for a picture when there is nothing to draw: an iPhone that saves power asks only 30 times a second. Without this the page took that for slowness and made the picture less sharp for nothing */
const beat = await new Promise(done => { const all = []; let was = 0; const next = t => { if (was) all.push(t - was); was = t; if (all.length < 24) requestAnimationFrame(next); else done(all.sort((a, b) => a - b)[8]); }; requestAnimationFrame(next); setTimeout(() => done(16.7), 3000); }), SLOW = Math.max(24, beat * 1.35);
let last = 0, ms = beat, slow = 0, said = 0, second = { t: 0, n: 0, at: '' };
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000), real = now - last; last = now; clock += dt; walk(dt); const held = tend(real), at = place(view.x, view.y); pose(); draw(real);
  if (real < 2000 && !document.hidden) { ms += (real - ms) * (real > 100 ? 0.3 : 0.05); if (ms < SLOW) slow = now; if (real > 150) { freezes++; if (freezes < 13) log(`the picture stood still for ${one(real / 1000)} s in ${at}`); } if (now - slow > 2500 && ratio > 1) { ratio = ratio > 1.5 ? 1.5 : 1; slow = now; ms = beat; log(`too slow in ${at}: drawn less sharp from now on (${ratio})`); size(); }
    const s = stats[at] ||= { t: 0, n: 0, low: 999 }; s.t += real; s.n++; if (second.at !== at) second = { t: 0, n: 0, at }; second.t += real; second.n++; if (second.t >= 1000) { s.low = Math.min(s.low, Math.round(second.n / second.t * 1000)); second = { t: 0, n: 0, at }; } }
  if (now - said > 500) { said = now; keepNote(at); guide(at, held); $('info').textContent = `${(1000 / ms).toFixed(0)} pictures a second\n${at}\n${(renderer.info.render.triangles / 1e6).toFixed(2)} million triangles\nmanor: ${gone && !back ? 'out' : back || allBack ? 'coming back' : loaded ? 'there' : 'loading rooms'}, ${Math.round(arrays())} MB`; }
  requestAnimationFrame(frame);
}

/* the other rooms of the manor, as in the game, while one already walks. They wait while nobody is near the manor */
async function further() {
  const next = async () => { const t = performance.now(); while (room.waiting || !near() || performance.now() - t < 700) await sleep(100); }, L = { light: 'moon', picture: GAME.picture, sky: GAME.sky }, settle = () => room.prepare(far ? GROUND : undefined);
  await next(); const got = await joinGarden(room, { base: ROOT + 'garden/v1/', basis: files.basis, look: GAME, trees: 'trees_moon', far: [['far_c_moon', [0, 1.65, 3], 0.345], ['far_e_moon', [19, 1.65, -1.8], 0.34]], width: TOUCH ? 420 : 640, opens: true }); garden = got.garden; pond = got.pond; far = true; dress(); settle();
  await next(); await joinHall(room, { base: ROOT + 'hall/v1/', look: GAME }); settle(); await next(); await joinHouse(room, { base: ROOT + 'house/v1/', look: GAME }); await next(); await joinCounting(room, { base: ROOT + 'counting/v1/', look: GAME }); await next(); await joinGrotto(room, { base: ROOT + 'grotto-phone/v1/', look: GAME }); await next(); await joinApothecary(room, { base: ROOT + 'apothecary/v1/', look: GAME }); await next(); await joinCellar(room, { base: ROOT + 'cellar/v1/', look: GAME }); settle(); loaded = true; log(`all rooms of the manor are loaded: ${room.sets.length} parts, ${one(arrays())} MB of shapes`);
}
window.T = { room, U, view, town, renderer, stats, notes, report, away, chip, arrays, ok, place, pose, draw, tend, walk, floor, rebuild, stop: false, set bright(b) { bright = b; dress(); }, get trips() { return trips; }, get loaded() { return loaded; }, shot(v) { Object.assign(view, v); view.z = floor(view.x, view.y); pose(); draw(); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; } };
log(`the courtyard was there after ${one(performance.now() / 1000)} s`); if (died) log(`the page had closed by itself in ${died}`);
view.z = floor(view.x, view.y); pose(); draw(); $('say').style.opacity = 0; $('ui').hidden = false;
if (!window.STILL) { requestAnimationFrame(t => { last = t; slow = t; requestAnimationFrame(frame); }); }
if (!window.ALONE) further().catch(e => { log('a room could not be loaded: ' + e.message); console.error(e); });
