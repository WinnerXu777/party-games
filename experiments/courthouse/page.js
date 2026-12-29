// Quarter 6: County Courthouse & Jail (县衙 / 大堂 / 监牢): first-person exploration through the South Three-Door Gate
// & Grievance Drum, bare paved forecourt, walkable 16 x 10 m Grand Open-Front Courtroom (#43), East Clerks' Offices,
// and West Walled Jail Yard into the dark timber-barred Jailhouse with the open last cell & steaming rice bowl (#44–#45)!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: -1.6, y: -12.8, z: 0, a: 0.09, look: 0.08, over: null };
const EYE = 1.62;
let time = 0;

// ---- Walkable zones [x0, y0, x1, y1]:
// South plaza & drum, open 3-door gate, bare forecourt, walkable 16 x 10 m Grand Courtroom,
// open jail-yard gate, jail yard, AND the dark 1.6 m wide walkable jailhouse corridor (plus open last cell)!
const WAYS = [
  [-15.0, -31.0, 15.0, -24.5],   // Outer south plaza before Courthouse Gate & Grievance Drum
  [-1.4, -25.0, 1.4, -18.0],     // Central open 3 m wide Courthouse Gate passage
  [-16.4, -18.2, 18.2, 11.4],    // Bare paved Courthouse Forecourt
  [-7.5, 11.0, 7.5, 21.0],       // Walkable Grand Open-Front Courtroom interior (#43)
  [-18.0, -6.6, -16.0, -4.4],    // Open Jail Yard gateway (监牢门)
  [-26.5, -14.4, -17.4, 8.4],    // West Walled Jail Yard (16 x 20 m)
  [-27.6, -7.2, -26.0, -5.6],    // Open Jailhouse corridor doorway
  [-28.45, -7.5, -27.05, 5.0],   // Walkable 1.6 m dark timber-barred Jail Corridor (#44!)
  [-30.6, 2.8, -28.0, 4.8]       // Step inside the OPEN last jail cell (#44/#45)!
];

const THINGS = [
  // Grievance Drum stand outside gate
  [-6.9, -27.0, -4.3, -24.6],
  // Gatehouse brick piers
  [-6.4, -24.6, -1.5, -18.4],
  [1.5, -24.6, 6.4, -18.4],
  // Forecourt ancient cypress planters
  [-13.5, 1.8, -10.1, 5.2],
  [10.1, 1.8, 13.5, 5.2],
  // Courtroom magistrate dais & desk + side warning-board racks
  [-2.1, 16.5, 2.1, 20.6],
  [-6.2, 15.0, -3.2, 17.5],
  [3.2, 15.0, 6.2, 17.5]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));
const ground = (x, y) => {
  if (Math.abs(x) < 8.4 && y > 10.6 && y < 22.0) return 0.36; // Grand Courtroom platform
  if (Math.abs(x) < 1.8 && y > -18.0 && y < 10.6) return 0.09; // Raised ceremonial stone path
  if (x < -26.5 && y > -8.0 && y < 5.4) return 0.04;           // Jailhouse stone floor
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
  ['Forecourt & Hall', -1.6, -12.8, 0.09, 0.08],
  ['Courthouse Gate (#42)', -2.2, -30.2, -0.06, 0.08],
  ['Courtroom Inside (#43)', 0.0, 11.4, 0.0, 0.03],
  ['Jail Corridor (#44)', -27.72, -5.6, 0.0, -0.05],
  ['Open Jail Cell (#45)', -27.45, 2.15, -0.34, -0.14],
  ['Jail Yard', -13.2, -5.5, -Math.PI * 0.5, 0.04],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.42, r: 58, h: 0.66 };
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
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 18, 92); }, { passive: true });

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
    const v = (keys.ShiftLeft ? 5.2 : 3.0) * dt;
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
    camera.lookAt(world(0, -1.0, 2.0));
  } else {
    // Slightly lower camera eye inside the low 2.34 m dark jail corridor for natural headroom
    const inJail = me.x < -26.4 && me.y > -8.2 && me.y < 5.6;
    const eh = inJail ? 1.48 : EYE;
    camera.position.copy(world(me.x, me.y, me.z + eh));
    camera.lookAt(world(me.x + Math.sin(me.a) * Math.cos(me.look), me.y + Math.cos(me.a) * Math.cos(me.look), me.z + eh + Math.sin(me.look)));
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
    make((i, all) => { $('say').textContent = `Building Courthouse, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical Courthouse, Grand Hall & Dark Jail Corridor lights:
  // 1) Dark Jail Corridor (#44) — two always-lit dim flickering oil-lamps (one casting crisp timber-bar shadows over the open last cell & steaming rice bowl!)
  lampAt(-27.25, 3.3, 1.82, 9.5, 1.15, { color: 0xff8e32, shadow: true, always: true });
  lampAt(-27.25, -4.6, 1.82, 8.5, 0.78, { color: 0xff8e32, always: true });
  // 2) Grand Open-Front Courtroom interior lanterns (#43 — illuminating magistrate dais, gavel, tally sticks & red-sun wave screen!)
  lampAt(0.0, 14.8, 3.85, 15.0, 1.35, { color: 0xff9c42, shadow: true, always: true });
  lampAt(-3.6, 14.8, 3.85, 13.0, 0.95, { color: 0xff9c42 });
  lampAt(3.6, 14.8, 3.85, 13.0, 0.95, { color: 0xff9c42 });
  // 3) Courthouse Gate, Grievance Drum & Forecourt lanterns
  lampAt(0.0, -24.5, 3.4, 14.0, 1.15, { color: 0xff9a40 });
  lampAt(-5.4, -25.4, 2.3, 10.0, 0.90, { color: 0xff9a40 });
  lampAt(-3.8, -13.0, 2.75, 13.0, 0.95, { color: 0xff9a40 });
  lampAt(3.8, -4.0, 2.75, 13.0, 0.95, { color: 0xff9a40 });
  lampAt(-24.8, -6.4, 2.75, 12.0, 0.90, { color: 0xff9a40 });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Step into the Grand Courtroom or enter the West Jailhouse.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
