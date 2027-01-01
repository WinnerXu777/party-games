// Tang city: the page. Walking, looking, places, moods, and a quality that follows the speed of the device.
import './bin-text.js';
import * as THREE from 'three';
import { PLACES, CHUNKS, BOATS, SMOKES, PETALS, RIVER, POOLS, LAKES } from './city.js';
import { three, scene, camera, plan, world, still, phone, ready, size, finer, fineness, mood, step, draw, currentMood, work, shape, M, WATER, pool2, hills, smoke, petals, chooseLamps, shadeRound, adapt, lighten, full } from './look.js';
import { make, choose, setReach, afloat, facts, parts } from './quarter.js';
import { WALK } from './kit.js';
import { boat } from './parts.js';
import { prepare, go as walk, floorAt, free, inside } from './walk.js';
import { settle, live, castShadows, lost, all as people } from './folk.js';
import { toggleSound, updateAudio, listen, step as tread } from './audio.js';

const el = id => document.getElementById(id), say = el('say'), hint = el('hint'), count = el('count'), stick = el('stick'), knob = el('knob');
let feet = [0, 0, 0], eyeZ = 1.7, yaw = 0, pitch = 0, flying = false, place = 0, booted = false, hintTimer = 0, bob = 0;
const EYE = 1.66;
function look() { const y = flying ? feet[2] : eyeZ + Math.sin(bob * 7.4) * 0.022; camera.position.copy(world(feet[0], feet[1], y)); camera.rotation.set(pitch, -yaw, 0, 'YXZ'); const c = [feet[0], feet[1], y]; choose(...c, still); chooseLamps(...c, yaw); shadeRound(...c, yaw); adapt(inside(...c)); updateAudio(...c, currentMood, yaw); }
const eyeNow = () => [feet[0], feet[1], flying ? feet[2] : eyeZ]; function crowd(dt) { const e = eyeNow(); live(dt, e, currentMood === 'night'); castShadows(three, e, yaw); }
function tell(t) { hint.textContent = t || ''; hint.style.opacity = t ? 1 : 0; clearTimeout(hintTimer); if (t) hintTimer = setTimeout(() => { hint.style.opacity = 0; }, 8000); }
function go(i) { const p = PLACES[i]; place = i; flying = !!p.fly; feet = [...p.at]; if (!flying) { feet[2] = floorAt(p.at[0], p.at[1], p.at[2]) ?? p.at[2]; eyeZ = feet[2] + EYE; } yaw = p.yaw; pitch = p.pitch; look(); tell(p.hint); [...el('places').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }
PLACES.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p.name; b.onclick = () => { go(i); if (still) draw(); }; el('places').append(b); });
const moods = [...document.querySelectorAll('[data-mood]')]; async function setMood(m) { await mood(m); moods.forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === m)); if (still && booted) { step(0.05); draw(); } } moods.forEach(b => { b.onclick = () => setMood(b.dataset.mood); });
el('sound').onclick = () => { const on = toggleSound(); el('sound').setAttribute('aria-pressed', on); el('sound').textContent = `Sound: ${on ? 'on' : 'off'}`; };

const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; keys.add(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.key >= '1' && e.key <= String(PLACES.length)) go(+e.key - 1); }); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
let drag = null, last = [0, 0], thumb = null, from = [0, 0], push = [0, 0]; const cv = three.domElement;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && thumb === null && e.clientX < innerWidth * 0.45 && e.clientY > innerHeight * 0.35) { thumb = e.pointerId; from = [e.clientX, e.clientY]; push = [0, 0]; stick.style.transform = `translate(${from[0] - 48}px,${from[1] - 48}px)`; knob.style.transform = ''; stick.hidden = false; } else if (drag === null) { drag = e.pointerId; last = [e.clientX, e.clientY]; } });
cv.addEventListener('pointermove', e => { if (e.pointerId === thumb) { const dx = e.clientX - from[0], dy = e.clientY - from[1], d = Math.hypot(dx, dy), k = d > 38 ? 38 / d : 1; push = [dx * k / 38, dy * k / 38]; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; } else if (e.pointerId === drag) { const k = 0.0042 * (e.pointerType === 'touch' ? 1.25 : 1); yaw -= (e.clientX - last[0]) * k; pitch = Math.max(-1.35, Math.min(1.35, pitch + (e.clientY - last[1]) * k)); last = [e.clientX, e.clientY]; if (still) { look(); draw(); } } });
const up = e => { if (e.pointerId === thumb) { thumb = null; push = [0, 0]; stick.hidden = true; } if (e.pointerId === drag) drag = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

let gone = 0; listen(() => people.filter(p => p.x !== undefined && (p.x - feet[0]) ** 2 + (p.y - feet[1]) ** 2 < 170 && Math.abs(p.z - feet[2]) < 3).slice(0, 24).map(p => [p.x, p.y, p.role, p.go > 0.3]));
function move(dt) {
  const on = (...k) => k.some(c => keys.has(c)), f = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - push[1], s = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + push[0], n = Math.hypot(f, s); if (n > 0.05) {
    const v = (on('ShiftLeft', 'ShiftRight') ? 8.5 : 3.7) * Math.min(1, n) / n * (flying ? 4 : 1), dx = (Math.sin(yaw) * f + Math.cos(yaw) * s) * v * dt, dy = (Math.cos(yaw) * f - Math.sin(yaw) * s) * v * dt;
    if (flying) { feet[0] = Math.max(-160, Math.min(160, feet[0] + dx)); feet[1] = Math.max(-126, Math.min(160, feet[1] + dy)); } else { const parts = Math.ceil(Math.hypot(dx, dy) / 0.12); for (let i = 0; i < parts; i++) feet = walk(feet, dx / parts, dy / parts); bob += dt * Math.min(1, n); if (!flying) tread(gone += Math.min(0.3, Math.hypot(dx, dy)), inside(...feet)); } }
  if (!flying) eyeZ += (feet[2] + EYE - eyeZ) * Math.min(1, dt * 9);
}
const boats = []; function addBoats() { for (const [i, b] of BOATS.entries()) { const g = afloat(900 + i, () => boat(b.l, b.w, b)); g.position.set(b.x, b.y, WATER - 0.02); g.rotation.z = b.yaw; plan.add(g); boats.push([g, i]); } }
const float = t => { for (const [g, i] of boats) { g.userData.look(...eyeNow()); g.position.z = WATER - 0.02 + 0.025 * Math.sin(t * 0.9 + i * 2); g.rotation.x = 0.012 * Math.sin(t * 0.7 + i); g.rotation.y = 0.006 * Math.cos(t * 0.5 + i * 3); } };
addEventListener('resize', () => { size(innerWidth, innerHeight); if (still && booted) draw(); });
window.trial = { three, scene, camera, PLACES, parts, M, THREE, ready: () => booted, people, lost, liveOnly: dt => { step(0.0001); live(dt, eyeNow(), false); }, live: (dt, n = 1) => { for (let i = 0; i < n; i++) crowd(dt); }, go: i => { go(i); step(0.05); look(); step(0.05); crowd(0); if (still) draw(); }, pose: (x, y, z, w, p, m = null) => { flying = true; feet = [x, y, z]; yaw = w; pitch = p; look(); step(0.05); look(); step(0.05); float(0); crowd(0); if (still) draw(); }, mood: setMood, step, draw, walk, floorAt, free, WALK, feet: () => feet, finer, info: () => ({ mood: currentMood, place: PLACES[place].name, at: feet.map(v => +v.toFixed(2)), buildMs: Math.round(facts.ms), size: fineness(), ...work() }) };

async function boot() {
  size(innerWidth, innerHeight); const rest = () => new Promise(r => setTimeout(r, 0)); say.textContent = 'Building the Tang city…'; await rest();
  pool2(-430, RIVER[0], 430, RIVER[1], { ny: 16 }); for (const p of POOLS) pool2(...p, { nx: 12, ny: 10 }); for (const p of LAKES) pool2(...p, { nx: 24, ny: 16 }); hills((RIVER[0] + RIVER[1]) / 2);
  const pics = ready(); await make(CHUNKS, (i, n) => { say.textContent = `Building the Tang city… ${Math.round(i / n * 100)}%`; }, rest); prepare(); settle(); addBoats(); for (const s of SMOKES) smoke(...s); for (const p of PETALS) petals(...p);
  say.textContent = 'Loading surfaces and sky…'; await pics; await mood('day'); go(0); el('wait').hidden = true; booted = true; step(0.05); if (still) { draw(); return; }
  let then = performance.now(), n = 0, since = then, t = 0, slow = 0, quick = 0, cuts = 0; const loop = now => { requestAnimationFrame(loop); const dt = Math.min(0.05, (now - then) / 1000); then = now; t += dt; move(dt); look(); step(dt); float(t); crowd(dt); draw(); n++; if (now - since > 1000) { const fps = n * 1000 / (now - since); count.textContent = `${Math.round(fps)} fps`; n = 0; since = now; if (full) return; if (fps < 27) { slow++; quick = 0; } else if (fps > 52) { quick++; slow = 0; } else slow = quick = 0; if (slow >= 2 && fineness() <= 0.7 && cuts < 2) { if (cuts++) setReach(phone ? 11 : 16); else lighten(); slow = 0; } else if (slow >= 2 && fineness() > 0.55) { finer(Math.max(0.55, fineness() - 0.15)); slow = 0; } if (quick >= 8 && fineness() < 1) { finer(Math.min(1, fineness() + 0.1)); quick = 0; } } }; requestAnimationFrame(loop);
}
boot().catch(e => { console.error(e); window.trialFailed = true; say.textContent = 'This page could not start its 3D picture.'; });
