// Canal Street: walking, looking, places to jump to, day and evening, another street from the same pieces.
import * as THREE from 'three';
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, shade, work } from './look.js';
import { make, another, choose, onlyFar, parts, facts, setReach, getReach } from './street.js';
import { bridgeAt, TABLES } from './landmarks.js';
const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), me = { x: 0, y: 5.6, z: 0, a: 0, look: 0, over: null }, EYE = 1.62; let time = 0;

// ---- where one can walk: any of these boxes [x0, y0, x1, y1], and none of the things [x0, y0, x1, y1]. All already without the width of a person
const WAYS = [[-21.4, 3.45, 21.4, 6.65], [-21.4, -6.65, 21.4, -3.45], [-18.1, -4.8, -15.9, 4.8], [15.5, -3.6, 16.5, 3.6], [10.35, 6.5, 11.6, 15], [-1.9, -12.8, -0.5, -6.5], [16.3, -10.6, 19, -6.5], [-3.6, 6.5, 9.6, 11.6], [7.1, -7.7, 8.9, -6.5], [0.6, -20.3, 15.4, -7.6]];
const THINGS = [[-18.75, -4.8, -18.3, 4.8], [-15.7, -4.8, -15.25, 4.8], [-10.9, 3.5, -8.3, 5.2], [11.9, 3.5, 14.5, 5.1], [-3.3, 3.3, -1.9, 4.7], [10.9, -4.8, 12.3, -3.4], [-4.2, -5.7, -2.6, -4.1], [-7.9, 4.6, -5.9, 6.8], [8.3, 6.2, 10.5, 6.75], [5.5, 10.3, 9.3, 11.5], [-1.3, 10.7, 2.2, 11.7], ...TABLES.map(([x, y]) => [-4 + x - 0.8, 7 + y - 1.15, -4 + x + 0.8, 7 + y + 1.15]), ...[2, 4, 6, 8, 10, 12].map(x => [-4 + x - 0.28, 6.7, -4 + x + 0.28, 7.25]), ...[4, 8, 12].map(x => [-4 + x - 0.3, 9.3, -4 + x + 0.3, 9.9]), ...[3, 4.7, 6.4, 8.1].flatMap(y => [[1.7, 6.3], [9.9, 14.5]].map(([a, b]) => [16 - b - 0.3, -7 - y - 0.3, 16 - a + 0.3, -7 - y + 0.3])), ...[0, 1, 2, 3, 4].map(i => [16 - (2 + i * 2.9) - 1, -19.7, 16 - (2 + i * 2.9) + 1, -17.7]), [-12.4, 3.5, -12, 3.9], [6.2, 3.5, 6.6, 3.9], [18.4, 3.5, 18.8, 3.9], [-11, -3.9, -10.6, -3.5], [3, -3.9, 3.4, -3.5]];
const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3], free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));
const ground = (x, y) => (x > -18.5 && x < -15.5 && Math.abs(y) < 4.6 ? bridgeAt(y) : x > -4 && x < 10 && y > 7 && y < 12 ? 0.16 : 0);
export function walk(fx, fy, d) { const s = Math.sin(me.a), c = Math.cos(me.a), dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d; if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; } else if (free(me.x + dx, me.y)) me.x += dx; else if (free(me.x, me.y + dy)) me.y += dy; }

// ---- places. a: 0 looks north, turning right
const PLACES = [['Bridge', -17, -0.3, 1.52, -0.06], ['Inn', 2.9, 3.9, 0.02, 0.06], ['In the inn', 4.6, 8.9, -0.95, -0.02], ['Tea house', -7.4, 3.6, -0.35, 0.06], ['Pawnshop', -12.6, -4.2, -0.5, 0.12], ['Watchtower', 6, -4, 0.7, 0.2], ['Dye yard', 8, -9.0, 3.14, 0.04], ['South street', 2, -4, -1.72, 0.06], ['Quay', 9.5, -3.8, -0.95, -0.02], ['From above', null]];
function go(p) { const [name, x, y, a, look] = p; if (x === null) me.over = { a: 0.55, r: 34, h: 0.62 }; else { Object.assign(me, { x, y, a, look, over: null }); me.z = ground(x, y); } for (const b of $('places').children) b.setAttribute('aria-pressed', b.textContent === name); }
for (const p of PLACES) { const b = document.createElement('button'); b.textContent = p[0]; b.onclick = () => { go(p); hush(); }; $('places').append(b); }

// ---- hands: drag to look, a stick appears on the left half; keys on a computer
const keys = {}, stick = { id: null, x: 0, y: 0 }, drag = { id: null }; let hinted = false; const hush = () => { if (!hinted) { hinted = true; $('hint').style.opacity = 0; } };
addEventListener('keydown', e => { if (e.target.tagName !== 'BUTTON' || !['Space', 'Enter'].includes(e.code)) keys[e.code] = true; if (e.code.startsWith('Arrow')) e.preventDefault(); }); addEventListener('keyup', e => { keys[e.code] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const pad = three.domElement; pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && stick.id === null && !me.over) { Object.assign(stick, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }); $('stick').hidden = false; $('stick').style.transform = `translate(${e.clientX - 48}px,${e.clientY - 48}px)`; } else if (drag.id === null) Object.assign(drag, { id: e.pointerId, x: e.clientX, y: e.clientY }); });
pad.addEventListener('pointermove', e => { if (e.pointerId === stick.id) { let x = (e.clientX - stick.x0) / 44, y = (e.clientY - stick.y0) / 44; const l = Math.max(1, Math.hypot(x, y)); stick.x = x / l; stick.y = y / l; $('knob').style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`; hush(); } else if (e.pointerId === drag.id) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 2.6 / Math.min(innerWidth, 900); if (me.over) { me.over.a -= dx * k; me.over.h = clamp(me.over.h + dy * k, 0.18, 1.4); } else { me.a -= dx * k; me.look = clamp(me.look + dy * k, -1.2, 1.2); } drag.x = e.clientX; drag.y = e.clientY; } });
for (const n of ['pointerup', 'pointercancel']) pad.addEventListener(n, e => { if (e.pointerId === stick.id) { Object.assign(stick, { id: null, x: 0, y: 0 }); $('stick').hidden = true; $('knob').style.transform = ''; } if (e.pointerId === drag.id) drag.id = null; }); pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.02, 14, 60); }, { passive: true });

export function step(dt) {
  time += dt; const k = (a, b) => (keys[a] || keys[b] ? 1 : 0); let fx = k('KeyD', 'KeyE') - k('KeyA', 'KeyQ') + stick.x, fy = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - stick.y; me.a += (k('ArrowRight') - k('ArrowLeft')) * dt * 1.6; const l = Math.hypot(fx, fy); if (l > 1) { fx /= l; fy /= l; }
  if (l > 0.05) { if (me.over) go(PLACES[0]); const v = (keys.ShiftLeft ? 4.6 : 2.6) * dt; for (let i = 0; i < 4; i++) walk(fx, fy, v / 4); for (const b of $('places').children) b.setAttribute('aria-pressed', false); hush(); } me.z += (ground(me.x, me.y) - me.z) * Math.min(1, dt * 9); eye();
}
function eye() { if (me.over) { const { a, r, h } = me.over; camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 1 + r * Math.sin(h))); camera.lookAt(world(0, 0, 1)); } else { camera.position.copy(world(me.x, me.y, me.z + EYE)); camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + EYE + Math.sin(me.look))); } const p = camera.position; choose(p.x, -p.z, p.y, time); }
const show = () => draw(time, onlyFar);

// ---- the clock, and a simpler picture where it is slow
let last = 0, sum = 0, n = 0, warm = 0, slow = 0; function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000); last = now; if (document.hidden) return; step(dt); show(); sum += dt; n++;
  if (sum > 1.5) { const f = n / sum; $('count').textContent = `${Math.round(f)} pictures a second`; sum = n = 0; if (warm++ > 1) { slow = f < 27 ? slow + 1 : 0; if (slow > 1) { slow = 0; if (lighter() % 2 === 0) setReach(Math.max(7, getReach() * 0.75)); } } }
}
const pause = () => new Promise(r => (still ? r() : setTimeout(r))), mood = async name => { for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name); onlyFar(true); await set(name); onlyFar(false); };
for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => mood(b.dataset.mood); let drawn = 0; $('another').onclick = async () => { const b = $('another'); b.disabled = true; b.textContent = 'Building'; await new Promise(r => setTimeout(r, 30)); await another(++drawn, pause); b.disabled = false; b.textContent = 'Another street'; };
(async () => {
  size(); go(PLACES[0]); await Promise.all([ready(), make((i, all) => { $('say').textContent = `Building the street, ${Math.round(i / all * 100)} %`; }, pause)]); eye();
  lampAt(3, 9.4, 2.5, 9, 1.4); lampAt(-8.2, 6.2, 2.6, 7); lampAt(6.4, 4.2, 2.4, 7); lampAt(-12.2, 4.2, 2.4, 7); lampAt(-10.8, -4.2, 2.4, 7); lampAt(3.2, -4.2, 2.4, 7); lampAt(-16.6, -6, 2.4, 7);
  onlyFar(true); await set('day'); onlyFar(false); $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around.'; window.trial = { ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)), me, eye, mood, another: k => another(k), parts, facts, free, info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }), three, camera, M, setReach, shade, walk, work }; $('wait').hidden = true; if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
