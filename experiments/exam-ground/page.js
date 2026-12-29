// Quarter 5: Exam Ground (贡院 / 考棚): first-person exploration through Dragon Gate,
// central stone lane, open Mingyuan Tower ground arch, all 8 narrow east/west cell passages,
// and walkable Clerks' Hall & Paper Store (至公堂 / 卷房), plus Day / Evening / Night moods & ?still hooks.
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { ROW_YS } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: -1.4, y: -18.8, z: 0, a: 0.08, look: 0.14, over: null };
const EYE = 1.62;
let time = 0;

// ---- Walkable zones [x0, y0, x1, y1]:
// Central ceremonial lane, outside Dragon Gate, north forecourt, Clerks' Hall interior, AND all 8 east/west cell passages!
const WAYS = [
  [-12.0, -31.0, 12.0, -24.8],   // Outside Dragon Gate south street
  [-1.65, -26.0, 1.65, -21.0],   // Open Dragon Gate passage
  [-3.85, -22.2, 3.85, 18.4],    // Central stone lane (passes right under Mingyuan Tower!)
  [-14.0, 13.5, 14.0, 18.4],     // North forecourt before Clerks' Hall
  [-1.10, 17.6, 1.10, 19.2],     // Clerks' Hall open double doorway
  [-5.20, 18.5, 5.20, 23.2],     // Walkable Clerks' Hall & Paper Store interior (#40)
  [-22.5, -21.5, 22.5, -18.8],   // Southmost passage along compound wall
  [-22.5, -4.4, 22.5, 2.8],      // Open cross-yard around Mingyuan Tower
  ...ROW_YS.map(ry => [-21.8, ry - 1.50, 21.8, ry - 0.18]) // All 8 narrow 1.4 m examination cell passages (both west & east!)
];

const THINGS = [
  // Four ground-floor stone/brick corner piers of Mingyuan Tower (central arch stays walkable!)
  [-2.55, -4.05, -1.10, -2.60],
  [1.10, -4.05, 2.55, -2.60],
  [-2.55, -0.40, -1.10, 1.05],
  [1.10, -0.40, 2.55, 1.05],
  // Dragon Gate brick side wings
  [-5.0, -25.6, -1.85, -21.4],
  [1.85, -25.6, 5.0, -21.4],
  // Clerks' Hall interior long table, brazier & rear pigeonhole wall
  [-2.75, 20.1, 1.95, 21.5],
  [1.85, 20.0, 2.85, 21.0],
  [-5.1, 22.9, 5.1, 23.8],
  // Flanking forecourt cypress planters
  [-12.2, 14.8, -8.8, 18.2],
  [8.8, 14.8, 12.2, 18.2]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));
const ground = (x, y) => (y > 17.5 && Math.abs(x) < 6.0 ? 0.24 : 0);

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
}

// ---- curated viewpoints: [label, x, y, yaw(0=north, +right), pitch]
const PLACES = [
  ['Central Lane', -1.4, -18.8, 0.08, 0.14],
  ['Exam Passage (#37)', -4.5, -13.12, -Math.PI / 2, -0.02],
  ['Lit Exam Cell', -8.8, -13.38, -0.42, -0.14],
  ['Mingyuan Tower', -3.3, -10.8, 0.30, 0.24],
  ['Clerks\' Hall', 0.0, 12.2, 0.0, 0.08],
  ['Paper Store Inside', -2.55, 19.55, 0.86, -0.04],
  ['Dragon Gate', 0.0, -29.2, 0.0, 0.09],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.44, r: 46, h: 0.68 };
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
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 16, 84); }, { passive: true });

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
    const v = (keys.ShiftLeft ? 5.0 : 2.9) * dt;
    for (let i = 0; i < 4; i++) walk(fx, fy, v / 4);
    for (const b of $('places').children) b.setAttribute('aria-pressed', false);
    hush();
  }
  me.z += (ground(me.x, me.y) - me.z) * Math.min(1, dt * 10);
  eye();
}

function eye() {
  if (me.over) {
    const { a, r, h } = me.over;
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 3.0 + r * Math.sin(h)));
    camera.lookAt(world(0, -1.5, 3.0));
  } else {
    camera.position.copy(world(me.x, me.y, me.z + EYE));
    camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + EYE + Math.sin(me.look)));
  }
  const p = camera.position;
  choose(p.x, -p.z, p.y);
  updateAudio(p.x, -p.z, p.y);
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
        if (lighter() % 2 === 0) setReach(Math.max(12, getReach() * 0.78));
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
    make((i, all) => { $('say').textContent = `Building Exam Ground, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical Exam Ground lights:
  // 1) Iconic #37 lone flickering oil lamp inside Row 3 West (cell 4, x=-9.20, y=-11.74) — always softly aglow!
  lampAt(-9.20, -11.74, 1.04, 10.5, 1.45, { color: 0xff9234, shadow: true, always: true });
  // 2) Subtle distant lit cell on East Row 6 (x=12.16, y=3.76)
  lampAt(12.16, 3.76, 1.04, 7.5, 0.90, { color: 0xff9234, always: true });
  // 3) Mingyuan Lookout Tower (明远楼) ground arch & 2nd-floor watch gallery lanterns
  lampAt(0.0, -1.5, 2.95, 13.5, 1.15, { color: 0xff9c42 });
  lampAt(0.0, -3.5, 5.55, 14.0, 1.10, { color: 0xff9c42 });
  // 4) Walkable Clerks' Hall & Paper Store (#40) interior lantern + smouldering paper-ash brazier!
  lampAt(-0.2, 20.6, 2.45, 11.0, 1.25, { color: 0xff9a40, shadow: true, always: true });
  lampAt(2.35, 20.50, 1.02, 7.5, 0.95, { color: 0xff5c18, always: true });
  // 5) Central lane & Dragon Gate watch-lanterns
  lampAt(0.0, -23.5, 3.3, 12.0, 1.00, { color: 0xff9a42 });
  lampAt(-3.7, -17.0, 2.75, 11.5, 0.90, { color: 0xff9a42 });
  lampAt(3.7, -8.0, 2.75, 11.5, 0.90, { color: 0xff9a42 });
  lampAt(0.0, 17.0, 2.75, 12.5, 1.05, { color: 0xff9a42 });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Explore the 224 cell rows and step inside the Clerks\' Hall.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
