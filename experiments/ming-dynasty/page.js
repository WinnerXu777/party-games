// The visit: builds the city, walks through it, and answers the buttons.
import * as THREE from 'three';
import { collect, forget, folk } from './kit.js';
import routes from './routes.js';
import { PARTS, PLACES, CREW, HERD } from './places.js';
import * as look from './look.js';
import * as walk from './walk.js';
import { sound, hear } from './audio.js';
import * as people from './people.js';
const $ = id => document.getElementById(id), { camera, still, phone } = look, EYE = 1.62;
let feet = [0, 0, 0], yaw = 0, pitch = 0, height = 0, fly = false, place = 0, up = false, bob = 0, told = 0;
const wait0 = () => new Promise(r => setTimeout(r));
function aim() { camera.position.copy(look.world(feet[0], feet[1], height + (still ? 0 : 0.022 * Math.sin(bob)))); camera.rotation.set(pitch, -yaw, 0, 'YXZ'); look.choose(feet[0], feet[1], height); }
const hint = t => { $('hint').textContent = t; $('hint').style.opacity = 1; clearTimeout(told); if (!still) told = setTimeout(() => $('hint').style.opacity = 0, 7000); };
export function pose(x, y, z, tx, ty, tz) { const d = [tx - x, ty - y, tz - z]; yaw = Math.atan2(d[0], d[1]); pitch = Math.atan2(d[2], Math.hypot(d[0], d[1])); feet = [x, y, z - EYE]; height = z; }
function go(i) { if (typeof i === 'string') i = Math.max(0, PLACES.findIndex(p => p.name.toLowerCase().includes(i.toLowerCase()))); const p = PLACES[i]; place = i; pose(...p.at, ...p.look); fly = !!p.fly; if (!fly) { const g = walk.ground(feet[0], feet[1], feet[2] + 0.3); if (g !== null) { feet[2] = g; height = g + EYE; } } $('land').hidden = !fly; aim();[...$('places').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); hint(p.hint); if (still && up) look.draw(); }
PLACES.forEach((p, i) => { const b = document.createElement('button'); b.innerHTML = `${p.name} <i lang="zh-Hant">${p.cn}</i>`; b.onclick = () => { go(i); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }; $('places').append(b); });
const moods = [...document.querySelectorAll('[data-mood]')]; async function mood(m) { moods.forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === m)); await look.mood(m); if (still) look.draw(); } moods.forEach(b => b.onclick = () => mood(b.dataset.mood));
$('sound').onclick = () => { const on = sound(); $('sound').setAttribute('aria-pressed', on); $('sound').textContent = on ? 'Sound on' : 'Sound off'; };
$('land').onclick = () => { fly = false; $('land').hidden = true; let x = Math.max(-148, Math.min(148, feet[0])), y = Math.max(-134, Math.min(148, feet[1])), g = null; for (let r = 0; r < 90 && g === null; r += 0.5) for (let a = 0; a < 6.28; a += 0.4) { const X = x + r * Math.cos(a), Y = y + r * Math.sin(a), q = walk.ground(X, Y, 0.4); if (q !== null && q < 1 && !walk.blocked(X, Y, q, 0.5)) { g = q; x = X; y = Y; break; } } feet = [x, y, g ?? 0]; pitch = 0; };

const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; keys.add(e.code); if (e.key >= '1' && e.key <= String(PLACES.length)) go(+e.key - 1); }); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const cv = look.three.domElement; let drag = null, stick = null, vec = [0, 0], from = [0, 0], last = [0, 0];
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.42 && stick === null) { stick = e.pointerId; from = [e.clientX, e.clientY]; vec = [0, 0]; Object.assign($('stick').style, { left: `${e.clientX - 48}px`, top: `${e.clientY - 48}px` }); $('knob').style.transform = ''; $('stick').hidden = false; } else { drag = e.pointerId; last = [e.clientX, e.clientY]; } });
cv.addEventListener('pointermove', e => { if (e.pointerId === stick) { const x = e.clientX - from[0], y = e.clientY - from[1], d = Math.hypot(x, y), k = d > 36 ? 36 / d : 1; vec = [x * k / 36, y * k / 36]; $('knob').style.transform = `translate(${x * k}px,${y * k}px)`; } else if (e.pointerId === drag) { const k = e.pointerType === 'touch' ? 0.0058 : 0.0040; yaw += (e.clientX - last[0]) * k; pitch = Math.max(-1.35, Math.min(1.35, pitch - (e.clientY - last[1]) * k)); last = [e.clientX, e.clientY]; } });
const end = e => { if (e.pointerId === stick) { stick = null; vec = [0, 0]; $('stick').hidden = true; } if (e.pointerId === drag) drag = null; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

function move(dt) {
  const on = (...k) => k.some(q => keys.has(q)) ? 1 : 0; if (on('KeyQ')) yaw -= dt * 1.7; if (on('KeyE')) yaw += dt * 1.7;
  let f = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - vec[1], s = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + vec[0]; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; }
  const v = (on('ShiftLeft', 'ShiftRight') ? 8.5 : 3.7) * (fly ? 5 : 1) * dt, dx = (Math.sin(yaw) * f + Math.cos(yaw) * s) * v, dy = (Math.cos(yaw) * f - Math.sin(yaw) * s) * v;
  if (fly) { feet[0] = Math.max(-190, Math.min(190, feet[0] + dx)); feet[1] = Math.max(-170, Math.min(220, feet[1] + dy)); feet[2] = Math.max(14, Math.min(90, feet[2] + Math.sin(pitch) * f * v)); height = feet[2] + EYE; }
  else { if (l > 0.02) { const w = walk.step(...feet, dx, dy); if (people.inTheWay(feet, w)) { const a = walk.step(...feet, dx * 0.5 - dy * 0.7, dy * 0.5 + dx * 0.7), b = walk.step(...feet, dx * 0.5 + dy * 0.7, dy * 0.5 - dx * 0.7), c = !people.inTheWay(feet, a) ? a : !people.inTheWay(feet, b) ? b : feet; w[0] = c[0]; w[1] = c[1]; w[2] = c[2]; } const d = Math.hypot(w[0] - feet[0], w[1] - feet[1]); feet = w; bob += d * 3.6; } height += (feet[2] + EYE - height) * Math.min(1, dt * 11); }
  aim();
}
addEventListener('resize', () => { look.size(); if (still && up) look.draw(); });
let ms = 16, slow = 0, k = 1;
// the picture gets a little coarser when the machine cannot keep up, and finer again when it can
function tune(dt) { ms += (dt * 1000 - ms) * 0.04; slow += dt; if (slow < 2.5) return; slow = 0; const n = ms > 27 && k > 0.55 ? k * 0.88 : ms < 17.8 && k < 1 ? Math.min(1, k * 1.07) : k; if (n !== k) { k = n; look.size(k); } }
window.trial = { THREE, people, look, walk, PLACES, live: dt => people.live(dt, feet, walk.ground, look.boats(), look.inside, open), ready: () => up, go, mood, pose: (...a) => { fly = false; pose(...a); aim(); look.draw(); }, eye: (...a) => { pose(...a); aim(); look.draw(); }, step: move, draw: () => look.draw(), info: () => ({ mood: look.current, place: PLACES[place].name, feet, yaw, pitch, ms, k, ...look.facts() }) };
const open = (x, y, z) => { const g = walk.ground(x, y, z + 0.1); return g !== null && Math.abs(g - z) < 0.3 && !walk.blocked(x, y, g, 0.12); };
async function start() {
  const say = t => { $('say').textContent = t; }; try {
    look.size(); await wait0(); forget(); const made = {}, only = new URLSearchParams(location.search).get('only')?.split(','), names = Object.keys(PARTS).filter(n => !only || only.includes(n)), said = { river: 'Digging the river', cityWall: 'Laying the brick city wall', avenue: 'Paving the avenue', westShops: 'Opening the shops', eastShops: 'Opening more shops', wallStreet: 'Building the homes', southBank: 'Building across the river', templeFront: 'Raising the Great Hall', pagoda: 'Stacking nine floors of porcelain', garden: 'Setting the garden stones', school: 'Sweeping the school', umbrella: 'Oiling the paper umbrellas', dyers: 'Hanging blue cloth by the canal', weavers: 'Setting up the brocade looms', mosque: 'Opening the mosque', drumhill: 'Laying the steps to the Drum Tower', granary: 'Filling the granary', archery: 'Setting up the targets', marquis: 'Sweeping the court of the marquis', smiths: 'Lighting the forges', sanshan: 'Opening the book market', gardens: 'Planting cabbages', shipyard: 'Planking a ship', riverside: 'Setting posts in the river', southmarket: 'Driving the cattle in', around: 'Roofs as far as one can see' };
    for (const [i, n] of names.entries()) { say(said[n] || n); await wait0(); made[n] = collect(100 + i, PARTS[n]); }
    look.live(); for (const [i, n] of names.entries()) { say('Letting the light in'); await wait0(); const far = n === 'around'; if (!far) look.show(made[n]); delete made[n]; look.show(collect(100 + i, PARTS[n], true), true, far); } look.finish();
    say('Planting trees'); await wait0(); look.plant(); say('Lighting lanterns'); await wait0(); look.lightLamps(); look.halos(); walk.lay(); say('Waking the townspeople'); await wait0(); people.settle([...folk, ...CREW.map(([who, b, x, y, z, turn, pose, seat = null]) => ({ who, at: [0, 0, 0], turn, pose, seat, ride: [b, x, y, z, turn] }))], routes); people.bring(HERD); look.dress(); await look.ready(f => say(`Painting the walls ${Math.round(f * 100)}%`)); go(0); await look.mood('day'); say('Almost there'); await wait0(); look.draw(); up = true; $('wait').hidden = true; if (still) return;
    let t0 = performance.now(); const loop = t => { requestAnimationFrame(loop); const dt = Math.min(0.06, (t - t0) / 1000); t0 = t; if (document.hidden) return; move(dt); people.live(dt, feet, walk.ground, look.boats(), look.inside, open); hear(feet, look.current, people.crowd, yaw, bob / 3.6); look.draw(dt); tune(dt); }; requestAnimationFrame(loop);
  } catch (e) { console.error(e); say('This device could not open the city.'); $('why').hidden = false; $('why').textContent = String(e?.message || e); }
}
start();
