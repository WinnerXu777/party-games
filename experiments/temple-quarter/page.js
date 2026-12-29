// Temple of the City God (城隍庙): first-person exploration, curated viewpoints,
// Day / Evening / Night moods, Pass 1+ toggle, and deterministic ?still screenshot/bake hooks.
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { courtyardBridgeAt, hallStairAt, BASIN, TERRACE_Z } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: 0, y: -15.5, z: 0.78, a: 0, look: 0.08, over: null };
const EYE = 1.62;
let time = 0;

// ---- walkable areas [x0, y0, x1, y1] & solid obstacles
const WAYS = [
  [-24, -35.5, 24, -29.2],    // South street plaza
  [-1.7, -29.6, 1.7, -22.5],  // Mountain Gate central archway
  [-19.8, -23.0, 19.8, 3.2],  // Grand paved forecourt
  [-23.2, -20.6, -19.8, 5.2], // West side gallery
  [19.8, -20.6, 23.2, 5.2],   // East side gallery
  [-2.35, 3.0, -0.72, 6.4],   // Main Hall center-left stair
  [0.72, 3.0, 2.35, 6.4],     // Main Hall center-right stair
  [-8.7, 3.0, -6.7, 6.4],     // Main Hall west stair
  [6.7, 3.0, 8.7, 6.4],       // Main Hall east stair
  [-11.4, 6.3, 11.4, 8.2],    // Main Hall front terrace
  [-1.95, 7.8, 1.95, 9.0],    // Main Hall central doorway
  [-8.6, 8.8, 8.6, 19.6]      // Main Hall walkable interior
];

const THINGS = [
  // Ritual basin water (except the central stone bridge -1.45..1.45)
  [BASIN.x0 - 0.35, BASIN.y0 - 0.35, -1.48, BASIN.y1 + 0.35],
  [1.48, BASIN.y0 - 0.35, BASIN.x1 + 0.35, BASIN.y1 + 0.35],
  // Incense burner, cypress planters, cauldrons & Bell/Drum pavilions
  [-1.55, -8.05, 1.55, -4.95],
  [-10.1, -2.9, -6.7, 0.5],
  [6.7, -2.9, 10.1, 0.5],
  [-6.0, 3.5, -4.4, 5.1],
  [4.4, 3.5, 6.0, 5.1],
  [-16.8, -11.5, -10.8, -5.5],
  [10.8, -11.5, 16.8, -5.5],
  // Offering table & High Altar inside Main Hall
  [-2.1, 15.1, 2.1, 16.5],
  [-2.6, 17.0, 2.6, 19.6]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));

const ground = (x, y) => {
  if (Math.abs(x) < 1.6 && y > BASIN.y0 - 1.2 && y < BASIN.y1 + 1.2) return courtyardBridgeAt(y);
  if (y > 3.1 && y < 21.6) return hallStairAt(x, y);
  if (Math.abs(x) > 20.1 && y > -21.5 && y < 6) return 0.22;
  return 0;
};

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
}

// ---- curated viewpoints: [label, x, y, yaw(0=north, +right), pitch]
const PLACES = [
  ['Forecourt', -4.2, -19.0, 0.20, 0.08],
  ['Bridge', 0, -15.0, 0.0, 0.09],
  ['Incense Burner', -3.6, -11.0, 0.36, 0.08],
  ['Cypress Close-up', -4.5, -4.5, -0.62, 0.06],
  ['Main Hall', 0, 1.0, 0.0, 0.14],
  ['Inside Hall', 0, 9.6, 0.0, 0.02],
  ['Altar & Judges', -4.2, 11.4, 0.56, 0.03],
  ['Spirit Ramp', -2.6, 2.6, 0.58, -0.08],
  ['Bell Pavilion', -6.2, -13.2, -0.72, 0.18],
  ['Drum & Gate', 6.2, -13.2, 0.72, 0.18],
  ['Mountain Gate', 0, -33.5, 0.0, 0.12],
  ['West Gallery', -21.9, -13.8, -0.14, 0.04],
  ['East Gallery', 21.9, -13.8, 0.14, 0.04],
  ['From above', null]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.56, r: 44, h: 0.64 };
  else { Object.assign(me, { x, y, a, look, over: null }); me.z = ground(x, y); }
  for (const b of $('places').children) b.setAttribute('aria-pressed', b.textContent === name);
}

for (const p of PLACES) {
  const b = document.createElement('button');
  b.textContent = p[0];
  b.onclick = () => { go(p); hush(); };
  $('places').append(b);
}

// ---- controls (WASD / arrows / drag-look / mobile virtual stick)
const keys = {}, stick = { id: null, x: 0, y: 0 }, drag = { id: null };
let hinted = false;
const hush = () => { if (!hinted) { hinted = true; $('hint').style.opacity = 0; } };

addEventListener('keydown', e => {
  if (e.target.tagName !== 'BUTTON' || !['Space', 'Enter'].includes(e.code)) keys[e.code] = true;
  if (e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

const pad = three.domElement;
pad.addEventListener('pointerdown', e => {
  pad.setPointerCapture(e.pointerId);
  if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && stick.id === null && !me.over) {
    Object.assign(stick, { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 });
    $('stick').hidden = false;
    $('stick').style.transform = `translate(${e.clientX - 48}px,${e.clientY - 48}px)`;
  } else if (drag.id === null) {
    Object.assign(drag, { id: e.pointerId, x: e.clientX, y: e.clientY });
  }
});
pad.addEventListener('pointermove', e => {
  if (e.pointerId === stick.id) {
    let x = (e.clientX - stick.x0) / 44, y = (e.clientY - stick.y0) / 44;
    const l = Math.max(1, Math.hypot(x, y));
    stick.x = x / l; stick.y = y / l;
    $('knob').style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`;
    hush();
  } else if (e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 2.6 / Math.min(innerWidth, 900);
    if (me.over) { me.over.a -= dx * k; me.over.h = clamp(me.over.h + dy * k, 0.18, 1.42); }
    else { me.a -= dx * k; me.look = clamp(me.look + dy * k, -1.2, 1.2); }
    drag.x = e.clientX; drag.y = e.clientY;
  }
});
for (const n of ['pointerup', 'pointercancel']) {
  pad.addEventListener(n, e => {
    if (e.pointerId === stick.id) { Object.assign(stick, { id: null, x: 0, y: 0 }); $('stick').hidden = true; $('knob').style.transform = ''; }
    if (e.pointerId === drag.id) drag.id = null;
  });
}
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 16, 75); }, { passive: true });

export function step(dt) {
  time += dt;
  const k = (a, b) => (keys[a] || keys[b] ? 1 : 0);
  let fx = k('KeyD', 'KeyE') - k('KeyA', 'KeyQ') + stick.x;
  let fy = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - stick.y;
  me.a += (k('ArrowRight') - k('ArrowLeft')) * dt * 1.6;
  const l = Math.hypot(fx, fy);
  if (l > 1) { fx /= l; fy /= l; }
  if (l > 0.05) {
    if (me.over) go(PLACES[0]);
    const v = (keys.ShiftLeft ? 5.0 : 2.8) * dt;
    for (let i = 0; i < 4; i++) walk(fx, fy, v / 4);
    for (const b of $('places').children) b.setAttribute('aria-pressed', false);
    hush();
  }
  me.z += (ground(me.x, me.y) - me.z) * Math.min(1, dt * 9);
  eye();
}

function eye() {
  if (me.over) {
    const { a, r, h } = me.over;
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -4 - r * Math.cos(a) * Math.cos(h), 2 + r * Math.sin(h)));
    camera.lookAt(world(0, -2, 2.5));
  } else {
    camera.position.copy(world(me.x, me.y, me.z + EYE));
    camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + EYE + Math.sin(me.look)));
  }
  const p = camera.position;
  choose(p.x, -p.z, p.y);
  updateAudio(p.x, -p.z);
}
const show = () => draw(time, onlyFar);

// ---- loop & adaptive quality scaler
let last = 0, sum = 0, n = 0, warm = 0, slow = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (document.hidden) return;
  step(dt);
  show();
  sum += dt; n++;
  if (sum > 1.5) {
    const f = n / sum;
    $('count').textContent = `${Math.round(f)} pictures a second`;
    sum = n = 0;
    if (warm++ > 1) {
      slow = f < 27 ? slow + 1 : 0;
      if (slow > 1) {
        slow = 0;
        if (lighter() % 2 === 0) setReach(Math.max(10, getReach() * 0.78));
      }
    }
  }
}

const pause = () => new Promise(r => (still ? r() : setTimeout(r)));
const mood = async name => {
  for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === name);
  onlyFar(true);
  await set(name);
  onlyFar(false);
};
for (const b of document.querySelectorAll('[data-mood]')) b.onclick = () => mood(b.dataset.mood);

$('why').hidden = rich;
$('why').textContent = phone ? 'Pass 1+ surfaces are for computers; phones show the lighter build.' : 'Ended with ?plain, so Pass 1+ surfaces are off.';
if (rich) {
  const b = $('pass');
  b.hidden = false;
  b.onclick = () => {
    pass.value = 1 - pass.value;
    b.textContent = `Pass 1+: ${pass.value ? 'on' : 'off'}`;
    b.setAttribute('aria-pressed', !!pass.value);
  };
}
if ($('sound')) {
  $('sound').onclick = () => {
    const on = toggleAudio();
    $('sound').textContent = `Sound: ${on ? 'on' : 'off'}`;
    $('sound').setAttribute('aria-pressed', on);
  };
}

(async () => {
  size();
  go(PLACES[0]);
  await Promise.all([
    ready(),
    make((i, all) => { $('say').textContent = `Building Temple of the City God, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();
  // Warm practical temple lanterns & altar candles
  // 1) Main Hall portico & interior lanterns
  lampAt(-4.2, 6.8, TERRACE_Z + 4.0, 12, 1.35, { shadow: true });
  lampAt(4.2, 6.8, TERRACE_Z + 4.0, 12, 1.35, { shadow: true });
  lampAt(0, 15.6, TERRACE_Z + 2.4, 11, 1.25, { color: 0xff8a3c, hall: true });
  // 2) Forecourt incense burner warm ember glow & stone lanterns
  lampAt(0, -6.5, 1.85, 8.5, 0.95, { color: 0xff6b2c, shadow: true });
  lampAt(-17.8, -8.5, 2.9, 10, 0.95);
  lampAt(17.8, -8.5, 2.9, 10, 0.95);
  // 3) Mountain Gate stage lanterns & street plaza
  lampAt(0, -21.2, 3.9, 11, 1.15);
  lampAt(-3.2, -9.8, 1.6, 7.5, 0.55);
  lampAt(3.2, -9.8, 1.6, 7.5, 0.55);

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
