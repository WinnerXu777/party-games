// Old Town Streets (城中街巷): seamless 150 x 112 m multi-block city expansion uniting all 6 street archetypes
// (Main Commercial Avenue, Central Archway Crossroad, North Secondary Canal Reach, West Gentry Courtyard Lane,
// East Bridge-House Alley, and South Craftsman Row) + live "New street" procedural seed regenerator!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, another, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { oldTownGround } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: 0.0, y: -8.5, z: 0, a: 0.0, look: 0.10, over: null };
const EYE = 1.62;
let time = 0;

// ---- Seamless looping walkable street network across all 6 archetypes
const WAYS = [
  [-44.5, -3.7, 44.5, 3.7],       // 1. Main Commercial Avenue (East–West)
  [-3.7, -26.8, 3.7, 27.6],       // 2. North–South Cross Axis (South Gate -> Crossroad -> Archway -> Canal South Quay)
  [-1.4, 26.2, 1.4, 35.8],        // 3a. North Stone Arch Bridge
  [24.3, 27.4, 25.7, 34.6],       // 3b. East Timber Plank Footbridge
  [-44.5, 24.7, 44.5, 27.6],      // 3c. Canal South Quay
  [-44.5, 34.4, 44.5, 37.4],      // 3d. Canal North Quay
  [-42.5, 12.2, -3.4, 15.8],      // 4. West Gentry Courtyard Lane
  [3.4, 12.4, 42.0, 15.6],        // 5a. East Mid-Block Alley
  [-26.0, -18.0, -24.0, 25.0],    // 5b. West N-S Side Alley
  [24.0, -18.0, 26.0, 28.0],      // 5c. East N-S Bridge-House Alley
  [-42.0, -17.7, 42.0, -12.8]     // 6. South Craftsman & Workshop Row
];

const THINGS = [
  // Central Archway granite columns (center bay & side bays clear to walk through!)
  [-3.9, 5.7, -3.3, 6.7], [-1.95, 5.7, -1.35, 6.7], [1.35, 5.7, 1.95, 6.7], [3.3, 5.7, 3.9, 6.7],
  // Crossroad stone well
  [-3.9, -6.3, -2.5, -4.9],
  // Shop Arcade colonnade posts (keep center avenue smooth)
  [-23.8, 2.5, -11.6, 4.2], [11.6, 2.5, 23.8, 4.2]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
  me.z = oldTownGround(me.x, me.y);
}

// ---- Curated viewpoints across all 6 street archetypes: [label, x, y, yaw(0=north, +right), pitch]
const PLACES = [
  ['Crossroad & Archway', 0.0, -8.5, 0.0, 0.10],
  ['West High Street', -31.5, -0.6, 1.54, 0.05],
  ['North Canal Bridge', -12.6, 26.5, 1.34, 0.04],
  ['Gentry Courtyard Lane', -9.4, 13.8, -1.52, 0.06],
  ['Bridge-House Alley', 25.0, 3.2, 0.0, 0.06],
  ['Craftsman Row', -20.0, -15.2, 1.52, 0.04],
  ['East Canal Footbridge', 25.0, 25.8, -0.25, 0.02],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.42, r: 78, h: 0.62 };
  else { Object.assign(me, { x, y, a, look, over: null }); me.z = oldTownGround(x, y); }
  for (const b of $('places').children) b.setAttribute('aria-pressed', b.textContent === name);
}

for (const p of PLACES) {
  const b = document.createElement('button');
  b.textContent = p[0];
  b.onclick = () => { go(p); hush(); };
  $('places').append(b);
}

// ---- Controls (WASD / arrows / drag-look / mobile virtual stick)
const keys = {}, stick = { id: null, x: 0, y: 0 }, drag = { id: null };
let hinted = false;
const hush = () => { if (!hinted) { hinted = true; $('hint').style.opacity = 0; } };
addEventListener('keydown', e => { keys[e.code] = true; if (/Arrow|Key[WASD]/.test(e.code)) hush(); });
addEventListener('keyup', e => { keys[e.code] = false; });

const canvas = three.domElement;
canvas.addEventListener('pointerdown', e => {
  if (e.target !== canvas) return;
  hush();
  canvas.setPointerCapture(e.pointerId);
  if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.45 && stick.id === null) {
    stick.id = e.pointerId; stick.x0 = e.clientX; stick.y0 = e.clientY; stick.x = stick.y = 0;
    const s = $('stick'); s.hidden = false; s.style.left = `${e.clientX - 48}px`; s.style.top = `${e.clientY - 48}px`;
  } else if (drag.id === null) {
    drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY;
  }
});
canvas.addEventListener('pointermove', e => {
  if (e.pointerId === stick.id) {
    const dx = e.clientX - stick.x0, dy = e.clientY - stick.y0, m = Math.hypot(dx, dy), r = 44;
    const k = m > r ? r / m : 1;
    stick.x = dx * k / r; stick.y = -dy * k / r;
    $('knob').style.transform = `translate(${dx * k}px, ${dy * k}px)`;
  } else if (e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    if (me.over) { me.over.a += dx * 0.005; me.over.h = clamp(me.over.h + dy * 0.004, 0.25, 1.35); }
    else { me.a -= dx * 0.0042; me.look = clamp(me.look - dy * 0.0036, -0.75, 0.85); }
  }
});
const endPtr = e => {
  if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').hidden = true; $('knob').style.transform = ''; }
  if (e.pointerId === drag.id) drag.id = null;
};
canvas.addEventListener('pointerup', endPtr);
canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => {
  if (me.over) me.over.r = clamp(me.over.r * (1 + Math.sign(e.deltaY) * 0.1), 36, 130);
}, { passive: true });

// ---- Mood, Pass 1+, Sound & live "New street" seed buttons
let moodName = 'day';
async function mood(name) {
  moodName = name;
  for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name);
  await set(name);
}
for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => mood(b.dataset.mood);

if (rich) {
  const pb = $('pass'); pb.hidden = false;
  pb.onclick = () => {
    pass.value = pass.value > 0.5 ? 0 : 1;
    pb.setAttribute('aria-pressed', pass.value > 0.5 ? 'true' : 'false');
    pb.textContent = pass.value > 0.5 ? 'Pass 1+: on' : 'Pass 1+: off';
  };
}
$('sound').onclick = () => {
  const on = toggleAudio();
  $('sound').setAttribute('aria-pressed', on ? 'true' : 'false');
  $('sound').textContent = on ? 'Sound: on' : 'Sound: off';
};

let seedCounter = 0, busySeed = false;
async function regenStreet(nextSeed) {
  if (busySeed) return;
  busySeed = true;
  const rb = $('regen');
  if (rb) { rb.disabled = true; rb.textContent = 'Building…'; }
  seedCounter = typeof nextSeed === 'number' ? nextSeed : seedCounter + 1;
  await another(seedCounter, still ? null : () => new Promise(r => requestAnimationFrame(r)));
  if (rb) { rb.disabled = false; rb.textContent = `New street #${seedCounter + 1}`; }
  busySeed = false;
}
$('regen').onclick = () => { regenStreet(); hush(); };

// ---- Warm Lantern Point Lights across all 6 street archetypes
function placeLamps() {
  // Central Crossroad & Stone Archway
  lampAt(0, 4.8, 3.0, 16, 1.35, { shadow: true });
  lampAt(-3.6, 3.2, 2.7, 13, 0.9);
  lampAt(3.6, -3.2, 2.7, 13, 0.9);
  // Main Commercial Avenue
  lampAt(-18.0, 2.6, 2.8, 15, 1.05);
  lampAt(-33.0, 0.0, 3.0, 15, 0.95);
  lampAt(18.0, 2.6, 2.8, 15, 1.05);
  lampAt(33.0, 0.0, 3.0, 15, 0.95);
  // North Canal Reach & Bridges
  lampAt(0.0, 31.0, 3.4, 17, 1.25);
  lampAt(-17.0, 27.0, 2.8, 15, 1.05);
  lampAt(14.0, 34.8, 2.8, 15, 1.05);
  lampAt(25.0, 28.5, 2.8, 14, 0.95);
  // West Gentry Courtyard Lane
  lampAt(-16.8, 15.6, 3.1, 14, 1.0);
  lampAt(-33.5, 15.6, 3.1, 14, 0.95);
  // East Bridge-House Alley & Earth God Shrine
  lampAt(25.0, 7.6, 2.7, 13, 1.05);
  lampAt(23.5, 15.6, 2.2, 12, 0.95);
  // South Craftsman Row
  lampAt(-15.0, -13.0, 2.8, 14, 0.95);
  lampAt(13.0, -13.0, 2.8, 14, 0.95);
}

function lookNow() {
  if (me.over) {
    const { a, r, h } = me.over;
    const cx = 0, cy = 8;
    const px = cx + Math.sin(a) * r * Math.cos(h);
    const py = cy - Math.cos(a) * r * Math.cos(h);
    const pz = r * Math.sin(h) + 2;
    camera.position.copy(world(px, py, pz));
    camera.lookAt(world(cx, cy, 1.5));
  } else {
    camera.position.copy(world(me.x, me.y, me.z + EYE));
    const tx = me.x + Math.sin(me.a) * Math.cos(me.look) * 10;
    const ty = me.y + Math.cos(me.a) * Math.cos(me.look) * 10;
    const tz = me.z + EYE + Math.sin(me.look) * 10;
    camera.lookAt(world(tx, ty, tz));
  }
}

let lastT = performance.now(), slow = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; time += dt;
  if (!me.over) {
    const fx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x;
    const fy = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick.y;
    if (Math.hypot(fx, fy) > 0.05) walk(fx, fy, dt * 4.4);
  }
  const cx = me.over ? 0 : me.x, cy = me.over ? 8 : me.y, cz = me.over ? 46 : me.z + EYE;
  choose(cx, cy, cz, time);
  lookNow();
  draw(time);
  updateAudio(me.x, me.y, moodName, time);
  if (dt > 0.045) { if (++slow > 35) { lighter(); slow = 0; } } else slow = Math.max(0, slow - 1);
  const info = three.info.render;
  $('count').textContent = `${Math.round(info.triangles / 1000)}k tri · ${info.calls} calls · seed #${facts.seed + 1}`;
  if (!still) requestAnimationFrame(frame);
}

// ---- Boot
async function start() {
  size();
  placeLamps();
  $('say').textContent = 'Building Old Town streets…';
  await Promise.all([
    ready(),
    make((done, all) => { $('say').textContent = `Building Old Town streets (${done}/${all})…`; }, still ? null : () => new Promise(r => requestAnimationFrame(r)))
  ]);
  await mood('day');
  go(PLACES[0]);
  choose(me.x, me.y, me.z + EYE, 0);
  lookNow();
  draw(0);
  $('wait').hidden = true;
  $('hint').textContent = phone
    ? 'Drag left to walk, right to look · Tap "New street" to regenerate blocks'
    : 'WASD / arrows to walk, drag to look · Click "New street" to regenerate ordinary streets';

  window.trial = {
    ready: true,
    three,
    go: name => {
      const p = PLACES.find(q => q[0] === name) || PLACES[0];
      go(p);
      const cx = me.over ? 0 : me.x, cy = me.over ? 8 : me.y, cz = me.over ? 46 : me.z + EYE;
      choose(cx, cy, cz, time);
      lookNow();
    },
    mood: async name => { await mood(name); },
    regen: async seed => { await regenStreet(seed); const cx = me.over ? 0 : me.x, cy = me.over ? 8 : me.y, cz = me.over ? 46 : me.z + EYE; choose(cx, cy, cz, time); },
    step: dt => { time += dt; const cx = me.over ? 0 : me.x, cy = me.over ? 8 : me.y, cz = me.over ? 46 : me.z + EYE; choose(cx, cy, cz, time); lookNow(); },
    draw: () => { lookNow(); draw(time); },
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, seed: facts.seed }),
    work
  };

  if (!still) requestAnimationFrame(frame);
}

start().catch(err => {
  console.error(err);
  $('say').textContent = `Error: ${err.message}`;
});
