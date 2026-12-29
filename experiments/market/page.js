// Quarter 3: Market Square & Tea House (集市 / 茶楼): first-person exploration across the paved 56 x 39 m square,
// four rows of market stalls (including the #27 three-coins stall & #28 butcher/masks/pole-kitchen),
// around the old bare tree & raised puppet stage, AND inside the walkable 12 x 9 m Tea House (#30)!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: -1.8, y: -15.2, z: 0, a: 0.10, look: 0.08, over: null };
const EYE = 1.62;
let time = 0;

// ---- Walkable zones [x0, y0, x1, y1]:
// Entire Market Square, stall aisles (1.6 m paths), outside south gate, AND walkable Tea House interior (#30)!
const WAYS = [
  [-16.8, -17.8, 16.8, 10.6],    // Main paved Market Square & stall aisles
  [-2.4, -24.0, 2.4, -17.0],     // Open south barred curfew street gate
  [-1.8, 10.0, 1.8, 12.2],       // Open Tea House central folding-door entrance
  [-5.6, 11.1, 5.6, 19.3]        // Walkable 12 x 9 m Tea House interior (#30!)
];

const THINGS = [
  // Old central bare market tree stone ring
  [-1.4, -2.6, 1.4, 0.2],
  // Four rows of market stalls (leaving 1.6 m aisles wide open!)
  [-12.7, -12.3, -4.1, -10.7], [-12.7, -9.3, -4.1, -7.7],
  [4.1, -12.3, 12.7, -10.7],   [4.1, -9.3, 12.7, -7.7],
  [-12.7, 2.0, -4.1, 3.6],     [-12.7, 5.0, -4.1, 6.6],
  [4.1, 2.0, 12.7, 3.6],       [4.1, 5.0, 12.7, 6.6],
  // Carrying-pole kitchen, well & puppet stage
  [1.4, -5.2, 3.8, -4.0],
  [-16.4, 8.3, -14.6, 10.1],
  [-21.2, -3.8, -17.2, 0.8],
  // Tea House clay stove & stair gate along east/west walls
  [4.4, 13.8, 5.9, 17.8],
  [-5.7, 16.0, -4.2, 19.4]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));
const ground = (x, y) => (Math.abs(x) < 6.4 && y > 10.5 && y < 20.0 ? 0.20 : 0);

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
}

// ---- curated viewpoints: [label, x, y, yaw(0=north, +right), pitch]
const PLACES = [
  ['Market Square', -1.6, -14.1, 0.09, 0.07],
  ['Three Coins Stall (#27)', 5.65, -10.1, -0.14, -0.34],
  ['Tea House Inside (#30)', -1.8, 12.6, 0.46, -0.02],
  ['Butcher & Masks (#28)', -4.2, -10.0, -0.95, -0.06],
  ['Puppet Stage', -12.6, -5.8, -0.92, 0.08],
  ['Tea House Front (#29)', 0.0, 4.2, 0.0, 0.12],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.44, r: 48, h: 0.64 };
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
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 18, 86); }, { passive: true });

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
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 2.8 + r * Math.sin(h)));
    camera.lookAt(world(0, -1.0, 2.0));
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
    make((i, all) => { $('say').textContent = `Building Market Square, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical Market Square & Tea House lights:
  // 1) Soft warm light catching the #27 Three Coins Stall (cloth folded back, row of bowls & 3 gleaming brass coins!)
  lampAt(4.8, -9.8, 1.85, 8.5, 0.85, { color: 0xff983c, shadow: true });
  // 2) Walkable Tea House interior lanterns & glowing clay stove embers (#30 — always softly lit!)
  lampAt(-2.4, 13.8, 2.55, 13.0, 1.25, { color: 0xff9c42, shadow: true, always: true });
  lampAt(2.4, 15.6, 2.55, 13.0, 1.25, { color: 0xff9c42, always: true });
  lampAt(4.4, 15.8, 0.85, 6.0, 0.65, { color: 0xff5a18, always: true });
  // 3) Tea House balcony, Puppet Stage & Market Square watch-lanterns
  lampAt(0.0, 9.2, 5.2, 15.0, 1.10, { color: 0xff9a42 });
  lampAt(-17.4, -1.5, 3.0, 12.0, 1.00, { color: 0xff983e });
  lampAt(-3.0, -14.2, 2.75, 12.5, 0.95, { color: 0xff983e });
  lampAt(3.0, -14.2, 2.75, 12.5, 0.95, { color: 0xff983e });
  lampAt(-3.0, 8.8, 2.75, 12.5, 0.95, { color: 0xff983e });
  lampAt(3.0, 8.8, 2.75, 12.5, 0.95, { color: 0xff983e });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Browse the market stalls or step inside the Tea House.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
