// Quarter 8: Back Lanes (陋巷): first-person exploration through narrow 1.4–1.6 m wet looping lanes,
// overhead bamboo laundry sheets, the central 6 x 6 m Shared Well Square (#55), AND right inside the
// walkable Poor Family Room (#54) with 5 rolled quilts, clay stove, water jar & wooden hand-loom!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: -2.4, y: -2.8, z: 0, a: 0.62, look: 0.02, over: null };
const EYE = 1.62;
let time = 0;

// ---- Walkable looping alley corridors + Shared Well Square + Poor Family Room interior (#51, #54)
const WAYS = [
  [-3.8, -3.9, 3.5, 5.4],        // Central 6 x 6 m Shared Well Square (#55)
  [-8.3, -15.8, -6.8, -2.0],     // Hero #52 West Narrow Lane bending RIGHT into Well Square!
  [-8.3, -3.9, 3.5, -2.0],       // Bend connecting West Lane -> Well Square!
  [-1.9, -15.8, 0.9, -3.2],      // South Approach Lane
  [-15.6, -15.8, 15.6, -14.0],   // South Cross Loop Lane
  [-15.6, 3.4, 15.6, 5.4],       // North Cross Loop Lane
  [-15.6, 11.8, 15.6, 13.8],     // North Outer Loop Lane
  [-15.6, -15.8, -13.8, 13.8],   // West Outer Loop Lane
  [7.4, -15.8, 9.4, 13.8],       // East Loop Lane (behind Poor Room!)
  // Walkable Poor Family Room (#54) front open doorway, interior & rear doorway!
  [3.1, -1.45, 4.1, -0.62],      // Front open crooked door from Well Square
  [3.8, -2.2, 7.0, 2.2],         // Walkable 3.4 x 4.8 m Poor Family Room interior!
  [6.8, 0.62, 7.8, 1.48]         // Rear door into East Loop Lane
];

const THINGS = [
  // Shared Stone Well & Stone Washing Trough in Well Square
  [-0.7, -0.6, 0.9, 1.0],
  [-2.3, -0.9, -0.5, 0.2],
  // Poor Family Room interior bed, stove, table & loom (leaving center walkway clear!)
  [3.9, 0.55, 5.9, 2.25],        // Wide family bed with 5 rolled quilts
  [6.0, -2.25, 7.1, -1.25],      // Clay stove & water jar
  [5.35, -0.75, 6.35, 0.05],     // Low dining table
  [3.9, -2.35, 5.05, -1.45]      // Wooden hand-loom in SW corner
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));
const ground = (x, y) => (x > 3.6 && x < 7.2 && Math.abs(y) < 2.4 ? 0.06 : 0);

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
}

// ---- curated viewpoints: [label, x, y, yaw(0=north, +right), pitch]
const PLACES = [
  ['Well Square (#55)', -2.4, -2.8, 0.62, 0.02],
  ['Crooked Lane (#52)', -7.55, -13.2, 0.0, 0.03],
  ['Poor Room Inside (#54)', 6.65, 1.78, -2.52, -0.14],
  ['South Alley', -0.5, -13.8, 0.0, 0.04],
  ['East Loop Lane', 8.4, -9.8, 0.0, 0.03],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.44, r: 46, h: 0.66 };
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
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 16, 82); }, { passive: true });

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
    const v = (keys.ShiftLeft ? 4.8 : 2.7) * dt;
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
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 2.5 + r * Math.sin(h)));
    camera.lookAt(world(-1.5, -1.0, 1.5));
  } else {
    const inRoom = me.x > 3.6 && me.x < 7.2 && Math.abs(me.y) < 2.4;
    const eh = inRoom ? 1.48 : EYE;
    camera.position.copy(world(me.x, me.y, me.z + eh));
    camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + eh + Math.sin(me.look)));
  }
  const p = camera.position;
  choose(p.x, -p.z, p.y);
  updateAudio();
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
    make((i, all) => { $('say').textContent = `Building Back Lanes, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical Back Lanes lights:
  // 1) ICONIC #52 CORNER LANTERN tucked just around the right-hand bend of the narrow West Lane —
  //    casting warm golden amber light directly onto the wet brick end-wall & rain-slick alley cobbles!
  lampAt(-5.4, -3.1, 2.25, 13.0, 1.45, { color: 0xff8e2c, shadow: true });
  // 2) Walkable Poor Family Room (#54) table oil lamp + clay stove firebox ember glow (always softly lit!)
  lampAt(6.0, -0.2, 1.05, 8.0, 1.05, { color: 0xff9436, shadow: true, always: true });
  lampAt(6.05, -1.78, 0.35, 5.0, 0.55, { color: 0xff5212, always: true });
  // 3) Shared Well Square & outer looping alley lanterns
  lampAt(-3.2, -2.1, 2.65, 12.5, 1.05, { color: 0xff983e });
  lampAt(2.8, 2.6, 2.65, 12.5, 1.00, { color: 0xff983e });
  lampAt(-5.2, 5.4, 2.40, 11.5, 0.90, { color: 0xff963c });
  lampAt(11.4, -1.6, 2.35, 11.5, 0.90, { color: 0xff963c });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Wander the narrow looping alleys or step inside the Poor Family Room.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
