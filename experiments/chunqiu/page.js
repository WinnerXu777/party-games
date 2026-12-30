// Viewer entry, walking/collision, viewpoints, interactive doors/chests, indoor lighting/audio
// & window.trial hooks for Spring & Autumn Wu-Yue River Town (春秋 · 吴越水城, ~500 BCE).
import { WAYS, THINGS, PLACES, deckZ } from './landmarks.js';
import { inWhichRoom } from './interiors.js';
import {
  nearestInteract, autoOpenDoorNear, toggleNearest,
  setDoorState, setAllDoors, setChestState
} from './interact.js';
import {
  three, scene, camera, world, still, ready, size, mood, step, draw,
  currentMood, work, bake, rich, pass, updateInteriorLights
} from './look.js';
import { make, choose, onlyFar, facts } from './quarter.js';
import { toggleSound, updateAudio, playSfx } from './audio.js';

const say = document.getElementById('say'), wait = document.getElementById('wait');
const hint = document.getElementById('hint'), count = document.getElementById('count'), why = document.getElementById('why');
const placesEl = document.getElementById('places'), passBtn = document.getElementById('pass'), soundBtn = document.getElementById('sound');
const actionBtn = document.getElementById('action'), roomEl = document.getElementById('room');
const stick = document.getElementById('stick'), knob = document.getElementById('knob');

let pos = [...PLACES[0].at], yaw = PLACES[0].yaw, pitch = PLACES[0].pitch;
let activePlace = 0, hintTimer = null, booted = false, lastRoomId = null;

const inWays = (x, y) => WAYS.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
const hitThings = (x, y, r = 0.36) => THINGS.some(([x0, y0, x1, y1]) => x >= x0 - r && x <= x1 + r && y >= y0 - r && y <= y1 + r);

function refreshPrompt() {
  const near = nearestInteract(pos[0], pos[1], pos[2]);
  if (!near || still) { actionBtn.hidden = true; return; }
  actionBtn.hidden = false;
  const verb = near.item.open ? 'Close' : 'Open';
  actionBtn.textContent = `${verb} ${near.item.cfg.label} [E]`;
}

function applyCam() {
  camera.position.copy(world(pos[0], pos[1], pos[2]));
  camera.rotation.order = 'YXZ'; camera.rotation.y = -yaw; camera.rotation.x = pitch; camera.rotation.z = 0;
  choose(pos[0], pos[1], pos[2]);
  updateInteriorLights(pos[0], pos[1], pos[2]);
  const room = inWhichRoom(pos[0], pos[1], pos[2]);
  updateAudio(pos[0], pos[1], pos[2], room);
  if ((room?.id || null) !== lastRoomId) {
    lastRoomId = room?.id || null;
    if (room) { roomEl.textContent = `Indoors · ${room.name}`; roomEl.hidden = false; }
    else { roomEl.hidden = true; }
  }
  refreshPrompt();
}

function showHint(text, dur = 6500) {
  hint.textContent = text || ''; hint.style.opacity = text ? '1' : '0';
  clearTimeout(hintTimer);
  if (text && !still) hintTimer = setTimeout(() => { hint.style.opacity = '0'; }, dur);
}

function doInteract() {
  const res = toggleNearest(pos[0], pos[1], pos[2]);
  if (!res) return null;
  playSfx(res.kind);
  showHint(res.text, res.kind === 'chest' ? 8000 : 4000);
  refreshPrompt();
  if (still) { step(0.5); draw(); }
  return res;
}

actionBtn.onclick = () => doInteract();

function go(idx) {
  const i = typeof idx === 'number' ? idx : PLACES.findIndex(p => p.name.toLowerCase().includes(String(idx).toLowerCase()));
  const p = PLACES[i >= 0 ? i : 0];
  activePlace = i >= 0 ? i : 0;
  pos = [...p.at]; yaw = p.yaw; pitch = p.pitch;
  applyCam(); showHint(p.hint);
  [...placesEl.children].forEach((b, k) => b.setAttribute('aria-pressed', k === activePlace ? 'true' : 'false'));
}

PLACES.forEach((p, i) => {
  const b = document.createElement('button');
  b.textContent = p.name; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
  b.onclick = () => go(i); placesEl.append(b);
});

const moodBtns = [...document.querySelectorAll('[data-mood]')];
async function setMood(name) {
  moodBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === name ? 'true' : 'false'));
  await mood(name); if (still) draw();
}
moodBtns.forEach(b => { b.onclick = () => setMood(b.dataset.mood); });

if (rich) {
  passBtn.hidden = false;
  passBtn.onclick = () => {
    pass.value = pass.value > 0.5 ? 0 : 1;
    passBtn.setAttribute('aria-pressed', pass.value > 0.5 ? 'true' : 'false');
    passBtn.textContent = `Pass 1+: ${pass.value > 0.5 ? 'on' : 'off'}`;
    if (still) draw();
  };
}
soundBtn.onclick = () => {
  const on = toggleSound();
  soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  soundBtn.textContent = `Sound: ${on ? 'on' : 'off'}`;
};

const keys = new Set();
window.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  keys.add(e.code);
  if (e.code === 'KeyE' || e.code === 'Space') { if (doInteract()) e.preventDefault(); }
  if (e.key >= '1' && e.key <= String(PLACES.length)) go(Number(e.key) - 1);
});
window.addEventListener('keyup', e => keys.delete(e.code));

let dragId = null, lastX = 0, lastY = 0, stickId = null, stickOrigin = [0, 0], stickVec = [0, 0];
const canvas = three.domElement;
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch' && e.clientX < window.innerWidth * 0.42 && stickId === null) {
    stickId = e.pointerId; stickOrigin = [e.clientX, e.clientY]; stickVec = [0, 0];
    stick.style.left = `${e.clientX - 48}px`; stick.style.top = `${e.clientY - 48}px`;
    knob.style.transform = 'translate(0,0)'; stick.hidden = false; canvas.setPointerCapture(e.pointerId); return;
  }
  dragId = e.pointerId; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  if (e.pointerId === stickId) {
    const dx = e.clientX - stickOrigin[0], dy = e.clientY - stickOrigin[1];
    const d = Math.hypot(dx, dy), max = 36, k = d > max ? max / d : 1;
    stickVec = [(dx * k) / max, (dy * k) / max]; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
  } else if (e.pointerId === dragId) {
    yaw += (e.clientX - lastX) * 0.0042;
    pitch = Math.max(-1.25, Math.min(1.25, pitch - (e.clientY - lastY) * 0.0038));
    lastX = e.clientX; lastY = e.clientY; applyCam(); if (still) draw();
  }
});
const endPtr = e => {
  if (e.pointerId === stickId) { stickId = null; stickVec = [0, 0]; stick.hidden = true; }
  if (e.pointerId === dragId) dragId = null;
};
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);

function move(dt) {
  let f = 0, s = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) s += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) s -= 1;
  f -= stickVec[1]; s += stickVec[0];
  if (Math.abs(f) < 0.01 && Math.abs(s) < 0.01) return;
  const speed = (keys.has('ShiftLeft') || keys.has('ShiftRight')) ? 9.2 : 4.6;
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const dx = (sin * f + cos * s) * speed * dt, dy = (cos * f - sin * s) * speed * dt;
  if (pos[2] > 11.5) { pos[0] += dx * 2.2; pos[1] += dy * 2.2; applyCam(); return; }
  const nx = pos[0] + dx, ny = pos[1] + dy;
  // Auto-open doors smoothly when walking right up to them!
  const opened = autoOpenDoorNear(nx, ny, pos[2]);
  if (opened) { playSfx('door'); showHint(`Entered ${opened}`, 3200); }
  if (inWays(nx, ny) && !hitThings(nx, ny)) { pos[0] = nx; pos[1] = ny; }
  else if (inWays(nx, pos[1]) && !hitThings(nx, pos[1])) pos[0] = nx;
  else if (inWays(pos[0], ny) && !hitThings(pos[0], ny)) pos[1] = ny;
  const targetZ = deckZ(pos[0], pos[1], pos[2] - 1.72) + 1.72;
  pos[2] += (targetZ - pos[2]) * Math.min(1, dt * 10);
  applyCam();
}

window.addEventListener('resize', () => { size(window.innerWidth, window.innerHeight); if (still && booted) draw(); });

window.trial = {
  three, scene, camera, PLACES,
  ready: () => booted,
  go: i => { go(i); if (still) draw(); },
  pose: (x, y, z, yw, pt) => { pos = [x, y, z]; yaw = yw; pitch = pt; applyCam(); if (still) draw(); },
  mood: m => setMood(m),
  step: dt => step(dt),
  draw: () => draw(),
  onlyFar: on => { onlyFar(on); if (still) draw(); },
  openDoor: (id, open = true) => { setDoorState(id, open, true); if (still) draw(); },
  openAllDoors: (open = true) => { setAllDoors(open, true); if (still) draw(); },
  openChest: (id, open = true) => { setChestState(id, open, true); if (still) draw(); },
  inRoom: () => inWhichRoom(pos[0], pos[1], pos[2])?.name || null,
  bake: (b = 1) => bake(three, scene, b),
  info: () => ({ mood: currentMood, place: PLACES[activePlace]?.name, room: inWhichRoom(pos[0], pos[1], pos[2])?.id || null, interiorsBuilt: facts.interiorsBuilt, pos, yaw, pitch, buildMs: Math.round(facts.ms), ...work() }),
  work
};

async function boot() {
  try {
    size(window.innerWidth, window.innerHeight);
    say.textContent = 'Building ~500 BCE Spring & Autumn Wu-Yue Town…';
    await make((i, n) => { say.textContent = `Building Wu-Yue zones (${i}/${n})…`; }, () => new Promise(r => setTimeout(r, 0)));
    say.textContent = 'Loading textures & Jiangnan marsh sky…';
    await ready();
    await mood('day');
    go(0); booted = true; wait.hidden = true;
    if (still) { step(0.05); draw(); return; }
    let last = performance.now(), frames = 0, fpsAt = last;
    const loop = now => {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      move(dt); step(dt); draw(); frames++;
      if (now - fpsAt > 750) {
        const w = work();
        count.textContent = `${Math.round(frames * 1000 / (now - fpsAt))} fps · ${w.calls} draws · ${(w.tris / 1000).toFixed(0)}k tris`;
        frames = 0; fpsAt = now;
      }
    };
    requestAnimationFrame(loop);
  } catch (err) {
    console.error(err); say.textContent = 'Failed to start WebGL scene'; why.textContent = String(err?.message || err); why.hidden = false;
  }
}
boot();
