// Builds the city piece by piece and lets one walk through it.
import * as THREE from 'three';
import { answer } from './maker.js';
import { notes } from './kit.js';
import { height, WATER } from './ground.js';
import * as L from './look.js';
import { CHUNKS, PLACES, BOATS, TREES } from './city.js';
import { plant, growAround, shore, keepFree } from './plants.js';
import { toggleSound, hear, setNight } from './audio.js';
const $ = id => document.getElementById(id), { M, plan, camera, shape, phone, still } = L, parts = [], FLAT = new Set(['mat', 'dark', 'beam', 'mural']);

const FARSHADE = new Set(['thatch', 'rammed', 'lime']);
function group(shapes, near = true) { const g = new THREE.Group(); for (const [k, m] of Object.entries(shapes)) { if (!M[k]) { console.warn('no material', k); continue; } const o = new THREE.Mesh(shape(m), M[k]); o.castShadow = near || !phone ? !FLAT.has(k) : FARSHADE.has(k); o.receiveShadow = true; o.name = k; g.add(o); } return g; }
// ---- the maker works beside the picture; where that is not allowed, it works in between
const asked = new Map(); let maker = null, id = 0;
try { maker = new Worker('maker.bundle.js' + new URL(document.currentScript.src).search); maker.onmessage = e => { asked.get(e.data.id)?.[0](e.data.out); asked.delete(e.data.id); }; maker.onerror = () => { maker = null; for (const [yes, q] of asked.values()) yes(answer(q)); asked.clear(); }; } catch { maker = null; }
const ask = q => new Promise(yes => { if (!maker) return setTimeout(() => yes(answer(q)), 0); q.id = ++id; asked.set(id, [yes, q]); maker.postMessage(q); });
// ---- where one can go
const cells = new Map(), CELL = 6; const key = (i, j) => i * 4096 + j;
function index() { for (const kind of ['stops', 'floors']) for (const b of notes[kind]) { const rx = Math.abs(b.a[0]) + Math.abs(b.b[0]) + 0.6, ry = Math.abs(b.a[1]) + Math.abs(b.b[1]) + 0.6; b.la = Math.hypot(...b.a); b.lb = Math.hypot(...b.b); for (let i = Math.floor((b.x - rx) / CELL); i <= Math.floor((b.x + rx) / CELL); i++) for (let j = Math.floor((b.y - ry) / CELL); j <= Math.floor((b.y + ry) / CELL); j++) { const k = key(i, j); if (!cells.has(k)) cells.set(k, { stops: [], floors: [] }); cells.get(k)[kind].push(b); } } }
const cell = (x, y) => cells.get(key(Math.floor(x / CELL), Math.floor(y / CELL))), local = (b, x, y) => { const dx = x - b.x, dy = y - b.y; return [(dx * b.a[0] + dy * b.a[1]) / b.la, (dx * b.b[0] + dy * b.b[1]) / b.lb]; };
function ground(x, y, z) { let h = height(x, y); for (const b of cell(x, y)?.floors || []) { const [u, v] = local(b, x, y); if (Math.abs(u) > b.la || Math.abs(v) > b.lb) continue; const f = b.z0 + (b.z1 - b.z0) * (v / b.lb + 1) / 2; if (f <= z + 0.62 && f > h) h = f; } return h; }
const R = 0.32;
function free(x, y, z) { if (Math.abs(x) > 118 || y > 152 || y < -118) return false; const g = ground(x, y, z); if (g < WATER + 0.35 || g > z + 0.62 || g < z - 1.1) return false; for (const b of cell(x, y)?.floors || []) { const [u, v] = local(b, x, y); if (Math.abs(u) > b.la || Math.abs(v) > b.lb) continue; const f = b.z0 + (b.z1 - b.z0) * (v / b.lb + 1) / 2; if (f > z + 0.62 && f < z + 2.3) return false; } for (const b of cell(x, y)?.stops || []) { if (b.z > g + 1.5 || b.top < g + 0.35) continue; const [u, v] = local(b, x, y); if (Math.abs(u) < b.la + R && Math.abs(v) < b.lb + R) return false; } return true; }
function covered(x, y) { const c = cell(x, y); if (!c) return false; for (const b of c.floors) { const [u, v] = local(b, x, y); if (Math.abs(u) < b.la + 0.2 && Math.abs(v) < b.lb + 0.2) return true; } for (const b of c.stops) { const [u, v] = local(b, x, y); if (b.la > 0.5 && b.lb > 0.5 && Math.abs(u) < b.la && Math.abs(v) < b.lb) return true; } return false; }

// ---- the eye
const EYE = 1.66; let pos = [0, -84, 0], foot = 0, yaw = 0, pitch = 0, fly = false, was = [1e9, 0, 0], aim = 0, seen = -1;
function look() { camera.position.set(pos[0], pos[2], -pos[1]); camera.rotation.set(pitch, -yaw, 0, 'YXZ'); if (Math.hypot(pos[0] - was[0], pos[1] - was[1], pos[2] - was[2]) > 0.8) { was = [...pos]; choose(); } }
const reach = phone ? 16 : 62, small = phone ? 45 : 1e9, SMALL = new Set(['pot', 'cloth', 'mat', 'bronze', 'bronzeL', 'bronzeP', 'skin', 'smooth', 'beam', 'mural', 'ember', 'molten', 'dark', 'stone', 'plank', 'trod', 'flag']), SHORE = new Set(['bridge', 'landing', 'gate', 'wall west', 'wall east', 'wall far', 'fields']);
{ let was = []; if (phone) { L.inMirror.before = () => { was = parts.filter(p => p.near?.visible && !['bridge', 'landing'].includes(p.name)); for (const p of was) { p.near.visible = false; p.far.visible = true; } for (const p of parts) if (!SHORE.has(p.name)) p.far.visible = false; }; L.inMirror.after = () => { for (const p of parts) p.far.visible = !(p.near?.made && p.close); for (const p of was) { p.near.visible = true; p.far.visible = false; } }; } }
function choose() { for (const p of parts) if (p.near) { const [a, b, c, d] = p.box, e = Math.hypot(Math.max(a - pos[0], 0, pos[0] - c), Math.max(b - pos[1], 0, pos[1] - d), Math.max(0, pos[2] - 14)); p.e = e; p.close = e < reach + (p.close ? 3 : 0); if (p.near.made) { p.near.visible = p.close; p.far.visible = !p.close; } if (p.near.made && e > reach + 45) { p.near.traverse(o => o.geometry?.dispose()); p.near.clear(); p.near.made = false; p.near.visible = false; p.far.visible = true; } } for (const p of parts) if (p.e !== undefined) for (const o of p.far.children) if (SMALL.has(o.name)) o.visible = p.e < small; L.around(notes.rooms); growAround(pos[0], pos[1]); }
/** the fine version of a place is made when one comes near, and given up when one is far away again */
let busy = null;
function finish() { if (busy) return busy; let best = null; for (const p of parts) if (p.near && !p.near.made && p.e < reach + 14 && (!best || p.e < best.e)) best = p; if (!best) return null;
  return busy = ask({ what: 'piece', i: best.i, near: true }).then(q => { best.near.add(...group(q).children); best.near.made = true; best.near.visible = best.close; best.far.visible = !best.close; busy = null; }); }
const finished = async () => { while (finish()) await busy; };
let hintAt = 0; function hint(t) { $('hint').textContent = t || ''; $('hint').style.opacity = t ? 1 : 0; clearTimeout(hintAt); if (t && !still) hintAt = setTimeout(() => { $('hint').style.opacity = 0; }, 8000); }
function go(i) { const p = PLACES[i]; fly = p.at.length > 2; pos = [p.at[0], p.at[1], 0]; foot = fly ? 0 : ground(p.at[0], p.at[1], i === 6 ? 2.6 : i === 0 ? 1 : 0.6); pos[2] = fly ? p.at[2] : foot + EYE; yaw = p.yaw; pitch = p.pitch; was = [1e9, 0, 0]; look(); hint(p.hint); [...$('places').children].forEach((b, k) => { b.setAttribute('aria-pressed', k === i); if (k === i) b.scrollIntoView?.({ block: 'nearest', inline: 'center' }); }); }
PLACES.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p.name; b.onclick = () => { go(i); if (still) L.draw(); }; $('places').append(b); });
const moods = [...document.querySelectorAll('[data-mood]')]; async function mood(n) { moods.forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === n)); setNight(n === 'night'); await L.setMood(n); if (still) L.draw(); } moods.forEach(b => { b.onclick = () => mood(b.dataset.mood); });
$('sound').onclick = () => { const on = toggleSound(); $('sound').setAttribute('aria-pressed', on); $('sound').textContent = on ? 'Sound on' : 'Sound off'; };

const keys = new Set(); addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; keys.add(e.code); if (/^[1-9]$/.test(e.key) && PLACES[e.key - 1]) go(e.key - 1); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); }); addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
let drag = null, last = [0, 0], stick = null, from = [0, 0], push = [0, 0]; const cv = L.three.domElement;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.45 && stick === null) { stick = e.pointerId; from = [e.clientX, e.clientY]; push = [0, 0]; Object.assign($('stick').style, { left: `${e.clientX - 48}px`, top: `${e.clientY - 48}px` }); $('knob').style.transform = ''; $('stick').hidden = false; } else if (drag === null) { drag = e.pointerId; last = [e.clientX, e.clientY]; } });
cv.addEventListener('pointermove', e => { if (e.pointerId === stick) { const d = [e.clientX - from[0], e.clientY - from[1]], l = Math.hypot(...d), k = Math.min(1, 40 / (l || 1)); push = d.map(v => v * k / 40); $('knob').style.transform = `translate(${d[0] * k}px,${d[1] * k}px)`; } else if (e.pointerId === drag) { const k = e.pointerType === 'touch' ? 0.0052 : 0.0034; yaw += (e.clientX - last[0]) * -k; pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.clientY - last[1]) * k)); last = [e.clientX, e.clientY]; look(); if (still) L.draw(); } });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (e.pointerId === stick) { stick = null; push = [0, 0]; $('stick').hidden = true; } if (e.pointerId === drag) drag = null; });
let speed = [0, 0], walked = 0;
function move(dt) {
  const k = (...c) => c.some(q => keys.has(q)) ? 1 : 0; let f = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - push[1], s = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + push[0]; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; }
  const v = (fly ? 16 : 3.4) * (k('ShiftLeft', 'ShiftRight') || l > 0.97 && stick !== null ? 2.1 : 1), e = 1 - Math.exp(-dt * 9), goal = [(Math.sin(yaw) * f + Math.cos(yaw) * s) * v, (Math.cos(yaw) * f - Math.sin(yaw) * s) * v]; speed = speed.map((q, i) => q + (goal[i] - q) * e); if (Math.hypot(...speed) < 0.02 && (fly || Math.abs(aim) < 0.002)) return;
  if (fly) { pos[0] = Math.max(-260, Math.min(260, pos[0] + speed[0] * dt)); pos[1] = Math.max(-260, Math.min(260, pos[1] + speed[1] * dt)); pos[2] = Math.max(16, Math.min(90, pos[2] + Math.sin(pitch) * f * v * dt)); return look(); }
  const n = Math.max(1, Math.ceil(Math.hypot(...speed) * dt / 0.15)); for (let i = 0; i < n; i++) { const x = pos[0] + speed[0] * dt / n, y = pos[1] + speed[1] * dt / n; if (free(x, y, foot)) { pos[0] = x; pos[1] = y; } else if (free(x, pos[1], foot)) pos[0] = x; else if (free(pos[0], y, foot)) pos[1] = y; else break; foot = ground(pos[0], pos[1], foot); }
  walked += Math.hypot(...speed) * dt; const h = foot + EYE + 0.018 * Math.sin(walked * 4.4); aim = h - pos[2]; pos[2] += aim * (1 - Math.exp(-dt * 11)); look();
}

// ---- making it all
async function make(tell) {
  Object.assign(notes, await ask({ what: 'notes' })); index(); tell(0.12);
  await Promise.all(CHUNKS.map(async (c, i) => { const p = { ...c, i, far: group(await ask({ what: 'piece', i, near: false }), false), near: c.back ? null : new THREE.Group() }; plan.add(p.far); if (p.near) { plan.add(p.near); p.near.visible = false; } parts.push(p); tell(0.12 + 0.8 * parts.length / CHUNKS.length); }));
  for (const [i, b] of BOATS.entries()) { const g = group(await ask({ what: 'boat', i })); plan.add(g); const x0 = b.x, y0 = b.y; L.onStep((dt, t) => { const d = b.drift ? ((x0 + b.drift * t * 0.45 + 90) % 180 + 180) % 180 - 90 : x0; g.position.set(d, y0 + (b.drift ? Math.sin(d * 0.05) : 0), WATER + 0.06 + 0.03 * Math.sin(t * 0.9 + i)); g.rotation.set(0.02 * Math.sin(t * 0.8 + i), 0.012 * Math.cos(t * 0.7 + i * 2), b.drift ? (b.drift > 0 ? 0 : Math.PI) : b.yaw + 0.03 * Math.sin(t * 0.2 + i)); }); }
  L.burn(notes.flames, notes.smokes); L.fires(notes.lamps); keepFree(covered); plant(TREES); shore();
}
addEventListener('resize', () => { L.size(innerWidth, innerHeight); if (still) L.draw(); });
window.trial = { get rooms() { return notes.rooms; }, tally: () => { const o = {}; L.scene.traverseVisible(m => { if (m.isMesh) { const n = (m.geometry.index?.count || m.geometry.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : m.geometry.instanceCount || 1), p = parts.find(p => p.near === m.parent || p.far === m.parent), k = p ? `${p.name}${p.near === m.parent ? '' : ' far'}` : m.material === M.blade ? 'blade' : m.material === M.leaf ? 'leaf' : m.name || 'rest'; o[k] = (o[k] || 0) + n; const q = 'mat ' + m.name; if (p) o[q] = (o[q] || 0) + n; } }); return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 32).map(([k, v]) => `${k} ${(v / 1000).toFixed(0)}`).join(', '); },  ready: () => seen >= 0, go: i => { go(i); return finished().then(() => { if (still) L.draw(); }); }, mood, pose: (x, y, z, a, b) => { fly = true; pos = [x, y, z]; yaw = a; pitch = b; was = [1e9, 0, 0]; look(); return finished().then(() => { if (still) L.draw(); }); }, step: L.step, draw: L.draw, work: L.work, info: () => ({ pos, yaw, pitch, foot, ...L.work(), notes: Object.fromEntries(Object.entries(notes).map(([k, v]) => [k, v.length])) }), walk: (f, s, n = 60) => { fly = false; push = [s, -f]; for (let i = 0; i < n; i++) move(1 / 60); push = [0, 0]; speed = [0, 0]; return [...pos]; }, scene: L.scene, ground, free };
async function start() {
  try {
    const t0 = performance.now(); L.size(innerWidth, innerHeight); await make(q => { $('say').textContent = `Building the city ${Math.round(q * 100)}%`; }); $('say').textContent = 'Painting the walls'; await L.ready(); await mood('day'); go(0); await finished(); seen = 0; $('wait').hidden = true; window.trial.ms = Math.round(performance.now() - t0); if (still) { L.step(20); L.draw(); return; }
    L.step(20); let t = performance.now(), n = 0, at = t, slow = 0; const loop = now => { requestAnimationFrame(loop); const dt = Math.min(0.05, (now - t) / 1000); t = now; move(dt); finish(); L.step(dt); L.draw(); n++; if (now - at > 1000) { const fps = n * 1000 / (now - at); hear(pos[0], pos[1], pos[2], 0.5); if (location.search.includes('fps')) $('count').textContent = `${fps.toFixed(0)} fps, ${L.work().calls} draws, ${(L.work().tris / 1e6).toFixed(2)} million triangles, sharpness ${L.sharp.toFixed(2)}`; slow = fps < 27 ? slow + 1 : fps > 55 && L.sharp < 1 ? slow - 0.34 : 0; if (slow >= 2 && L.sharp > 0.5) { L.size(innerWidth, innerHeight, Math.max(0.5, L.sharp - 0.125)); slow = 0; } if (slow <= -3) { L.size(innerWidth, innerHeight, Math.min(1, L.sharp + 0.125)); slow = 0; } n = 0; at = now; } }; requestAnimationFrame(loop);
  } catch (e) { console.error(e); $('wait').hidden = false; $('say').textContent = `The city could not be drawn here: ${e.message}`; }
}
start();
