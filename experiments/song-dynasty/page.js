// The page: walking, looking, jumping to places, the time of day, and sound.
import { PLACES } from './city.js';
import { three, scene, camera, world, still, phone, pictures, blink, mood, resize, tick, draw, work, now, moodName } from './look.js';
import { build, choose, ease, lightCity, float, groundAt, free, facts, walls, floors } from './stage.js';
import { walk as stroll, met, everyone } from './crowd.js';
import { rooms } from './kit.js';
import { sound, listen } from './sound.js';

const $ = s => document.querySelector(s), ask = new URLSearchParams(location.search), stick = $('#stick'), knob = $('#knob'), say = $('#say'), shade = $('#shade'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EYE = 1.62; let x = 0, y = 0, z = 0, foot = 0, yaw = 0, pitch = 0, fly = false, ready = false, scale = 1, dirty = true;
const aim = () => { camera.position.copy(world(x, y, foot + EYE)); camera.rotation.set(pitch, -yaw, 0, 'YXZ'); dirty = true; };

async function go(i) {
  const p = PLACES[i]; document.querySelectorAll('#places button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (ready && !still && !calm) { shade.classList.add('on'); await new Promise(r => setTimeout(r, 260)); }
  [x, y] = p.at; fly = (p.z || 0) > 5; z = foot = fly ? p.z : groundAt(x, y, 0.5); const dx = p.look[0] - x, dy = p.look[1] - y; yaw = Math.atan2(dx, dy); pitch = Math.atan2(p.look[2] - z - EYE, Math.hypot(dx, dy)); aim(); choose(true); blink();
  say.innerHTML = `<b>${p.name}</b> <span lang="zh-Hant">${p.han}</span><br>${p.say}`; say.classList.add('on'); clearTimeout(go.t); go.t = setTimeout(() => say.classList.remove('on'), 7000); if (ready && !still) setTimeout(() => shade.classList.remove('on'), 90);
}
async function time(name) { document.querySelectorAll('[data-mood]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === name)); await mood(name); lightCity(now); choose(true); dirty = true; }
PLACES.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p.name; b.onclick = () => go(i); $('#places').append(b); });
document.querySelectorAll('[data-mood]').forEach(b => { b.onclick = () => ready && time(b.dataset.mood); }); $('#sound').onclick = () => $('#sound').setAttribute('aria-pressed', sound());

const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; keys.add(e.code); if (ready && /^Digit[1-8]$/.test(e.code)) go(+e.code[5] - 1); }); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const cv = three.domElement; let look = null, move = null, vec = [0, 0];
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.42 && !move) { move = { id: e.pointerId, x: e.clientX, y: e.clientY }; stick.hidden = false; stick.style.transform = `translate(${e.clientX - 52}px,${e.clientY - 52}px)`; knob.style.transform = ''; } else look = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
cv.addEventListener('pointermove', e => {
  if (move?.id === e.pointerId) { const dx = e.clientX - move.x, dy = e.clientY - move.y, l = Math.hypot(dx, dy) || 1, k = Math.min(1, l / 44); vec = [dx / l * k, -dy / l * k]; knob.style.transform = `translate(${vec[0] * 40}px,${-vec[1] * 40}px)`; }
  else if (look?.id === e.pointerId) { const s = 0.0042 * (e.pointerType === 'touch' ? 1.2 : 1); yaw -= (e.clientX - look.x) * s; pitch = Math.max(-1.35, Math.min(1.35, pitch + (e.clientY - look.y) * s)); look.x = e.clientX; look.y = e.clientY; aim(); }
});
const up = e => { if (move?.id === e.pointerId) { move = null; vec = [0, 0]; stick.hidden = true; } if (look?.id === e.pointerId) look = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

/** walks a little way, sliding along walls and climbing stairs */
function walk(dx, dy) { const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.12)), ok = (p, q) => { const g = groundAt(p, q, z); if (!free(p, q, g) || g <= z - 1.4) return false; const m = met(p, q, g); return !m || (m.x - p) ** 2 + (m.y - q) ** 2 > (m.x - x) ** 2 + (m.y - y) ** 2; }; for (let i = 0; i < n; i++) { const a = x + dx / n, b = y + dy / n; if (ok(a, b)) { x = a; y = b; } else if (ok(a, y)) x = a; else if (ok(x, b)) y = b; z = groundAt(x, y, z); } }
function step(dt) {
  const on = (...k) => k.some(c => keys.has(c)) ? 1 : 0; let f = vec[1] + on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown'), s = vec[0] + on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft'); const l = Math.hypot(f, s);
  if (l > 0.02) { const v = (on('ShiftLeft', 'ShiftRight') ? 8 : 3.7) * dt * (fly ? 4 : 1) / Math.max(1, l), dx = (Math.sin(yaw) * f + Math.cos(yaw) * s) * v, dy = (Math.cos(yaw) * f - Math.sin(yaw) * s) * v; if (fly) { x += dx; y += dy; z = foot = Math.max(12, z + Math.sin(pitch) * f * v); } else walk(dx, dy); aim(); }
  if (Math.abs(foot - z) > 0.002) { foot = Math.abs(foot - z) > 3 ? z : foot + (z - foot) * Math.min(1, dt * 11); aim(); }
}
let last = 0, slow = 0, seen = 0, count = 0;
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(0.06, (t - last) / 1000); last = t; if (document.hidden) return; step(dt); tick(calm ? dt * 0.25 : dt); float(); if (choose()) dirty = true; stroll(calm ? dt * 0.5 : dt, fly ? null : { x, y, z }); count++; const shade = phone ? count % 2 === 0 && (dirty || count % 6 === 0) : dirty || count % 3 === 0; draw(shade); if (shade) dirty = false; listen(x, y, z);
  slow += dt; if (++seen < 45) return; const fps = seen / slow, was = scale; seen = slow = 0; if (fps < (phone ? 36 : 40) && scale < 0.75 && ease()) dirty = true; else if (fps < (phone ? 36 : 40)) scale = Math.max(phone ? 0.55 : 0.6, scale * 0.9); else if (fps > 57) scale = Math.min(1, scale * 1.05); if (was !== scale) resize(innerWidth, innerHeight, scale); if (ask.has('fps')) $('#count').textContent = `${fps.toFixed(0)} fps, ${(work().triangles / 1e6).toFixed(2)} M, ${work().calls} calls, ${scale.toFixed(2)}`;
}
addEventListener('resize', () => { resize(innerWidth, innerHeight, scale); choose(true); dirty = true; });

const rest = () => new Promise(r => setTimeout(r)), bar = (v, t) => { $('#bar i').style.width = `${v * 100}%`; $('#load').textContent = t; };
(async () => {
  try {
    resize(innerWidth, innerHeight, scale); await pictures(v => bar(v * 0.4, 'Fetching the paints and signs')); await build(v => bar(0.4 + v * 0.55, 'Raising the city'), rest); await time(ask.get('mood') || 'day'); await go(+(ask.get('place') || 1) - 1); ready = true; draw(); $('#wait').classList.add('gone'); setTimeout(() => { $('#wait').hidden = true; }, 700); if (!still) requestAnimationFrame(frame);
  } catch (e) { console.error(e.stack || e); $('#load').textContent = 'The city could not be drawn here. ' + (e.message || e); }
})();

// for the checks in make/
window.song = { ready: () => ready, go, time, tick, stroll, everyone, draw: () => { float(); stroll(0); draw(); }, look: (a, b, c, d, e, f) => { x = a; y = b; z = foot = c - EYE; yaw = Math.atan2(d - a, e - b); pitch = Math.atan2(f - c, Math.hypot(d - a, e - b)); aim(); choose(true); }, stand: (a, b, c = 0.5) => { x = a; y = b; z = foot = groundAt(a, b, c); return z; }, walk: (a, b) => { walk(a, b); return [x, y, z]; }, info: () => ({ x, y, z, moodName, ...facts, ...work() }), free, groundAt, rooms, walls, floors, three, scene, camera };
