// City Gate & Gate Tower (望江门 / 城门楼): multi-level first-person exploration
// (Inner Gate Plaza, Barrel-Vaulted Gate Tunnel, Outer Stone Moat Bridge, AND up the 7 m Rampart Staircase!),
// curated viewpoints, Day / Evening / Night moods, Pass 1+ toggle, ambient audio, and ?still hooks.
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { WALL_H, RAMP, rampAt, moatBridgeAt } from './gate-kit.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: -3.2, y: -20.5, z: 0, a: 0.14, look: 0.16, over: null, onWall: false };
const EYE = 1.62;
let time = 0;

// ---- Multi-level walkable zones [x0, y0, x1, y1]
// Ground-level zones (inner city plaza, barrel-vaulted gate tunnel, outer apron, three-arch moat bridge, north road, rampart stair)
const WAYS_GROUND = [
  [-14.5, -34.0, 14.5, -3.2],   // Inner gate plaza & main street
  [-24.2, -9.8, -14.0, -3.2],   // Foot of west rampart staircase
  [-24.0, -5.7, -6.0, -3.05],   // Walkable west rampart stone staircase (0 -> 7 m)
  [-1.75, -3.4, 1.75, 7.6],     // Through the 4 m wide vaulted gate tunnel & outer apron
  [-11.5, 3.2, 11.5, 7.6],      // Outer city-gate stone apron along south moat bank
  [-2.0, 6.2, 2.0, 24.0],       // Across the three-arch cut-granite moat bridge
  [-14.0, 22.4, 14.0, 38.0]     // North country road & willow embankment
];

// Rampart-level zones (7.0 m high city wall deck, stair landing & Gate Tower outer walkway!)
const WAYS_WALL = [
  [-28.0, -2.5, 28.0, 2.3],     // 7 m high walkable city wall rampart deck
  [-8.6, -5.6, -6.0, -2.2],     // Top of west rampart staircase turning onto wall
  [-24.0, -5.7, -6.0, -3.05]    // Descending back down the rampart staircase
];

const THINGS_GROUND = [
  // East guardhouse & weapon rack
  [7.0, -7.2, 14.2, -2.8],
  // West notice pavilion
  [-10.4, -14.2, -8.2, -11.0],
  // East scholar tree planter
  [8.4, -15.2, 12.0, -11.6],
  // Left closed iron gate door leaf inside tunnel (right leaf ajar at x=+0.3..+1.75 is walkable!)
  [-2.0, -1.65, 0.10, -0.85]
];

const THINGS_WALL = [
  // Gate Tower core chamber (walkable around its colonnade & steps!)
  [-4.4, -1.55, 4.4, 1.55],
  // Signal braziers & sentry box on the rampart
  [-11.1, 0.7, -9.7, 2.1],
  [9.7, 0.7, 11.1, 2.1],
  [-17.2, -0.3, -15.2, 1.6]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];

function onStairZone(x, y) {
  return x >= RAMP.x0 && x <= -5.9 && y >= RAMP.y0 - 0.1 && y <= RAMP.y1 + 0.1;
}

const free = (x, y) => {
  if (me.onWall) {
    return WAYS_WALL.some(b => inside(b, x, y)) && !THINGS_WALL.some(b => inside(b, x, y));
  }
  return WAYS_GROUND.some(b => inside(b, x, y)) && !THINGS_GROUND.some(b => inside(b, x, y));
};

const ground = (x, y) => {
  if (me.onWall) {
    if (y < -2.95 && x < -7.9) return rampAt(x, y);
    if (Math.abs(x) < 6.2 && Math.abs(y) < 2.6) return WALL_H + 0.36;
    return WALL_H;
  }
  if (onStairZone(x, y) && x > RAMP.x0) return rampAt(x, y);
  if (Math.abs(x) < 2.4 && y > 6.3 && y < 23.7) return moatBridgeAt(y);
  return 0;
};

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
  // Seamless transition between ground level & 7 m city wall via the west rampart staircase
  if (!me.onWall && onStairZone(me.x, me.y) && me.x > -10.5) me.onWall = true;
  else if (me.onWall && onStairZone(me.x, me.y) && me.x < -14.5) me.onWall = false;
}

// ---- curated viewpoints: [label, x, y, yaw(0=north, +right), pitch, onWall]
const PLACES = [
  ['Inner Gate Plaza', -3.2, -20.5, 0.14, 0.16, false],
  ['Moat Bridge', 6.4, 24.4, Math.PI + 0.28, 0.14, false],
  ['Gate Arch & Doors', 0.4, -7.8, -0.04, 0.08, false],
  ['Rampart & Tower', -12.8, -0.4, 1.48, 0.06, true],
  ['Tower Overlook', 5.4, 2.0, -0.32, -0.14, true],
  ['Guardhouse', 2.8, -14.2, 0.62, 0.08, false],
  ['Rampart Stairs', -18.5, -13.5, 0.32, 0.14, false],
  ['From above', null, null, 0, 0, false]
];

function go(p) {
  const [name, x, y, a, look, onWall = false] = p;
  if (x === null) me.over = { a: 0.48, r: 52, h: 0.62 };
  else { Object.assign(me, { x, y, a, look, over: null, onWall }); me.z = ground(x, y); }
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
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 4.0 + r * Math.sin(h)));
    camera.lookAt(world(0, 1.0, 5.5));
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
    make((i, all) => { $('say').textContent = `Building Gate Tower, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical City Gate & Gate Tower lights (warm lanterns + glowing rampart fire braziers!)
  // 1) Barrel-vaulted gate tunnel hanging lantern (casts golden light through the ajar iron doors!)
  lampAt(0, 0.1, 3.85, 14, 1.35, { color: 0xff9438, shadow: true });
  // 2) Twin rampart cast-iron signal braziers flanking the Gate Tower (fiery amber glow on the battlements!)
  lampAt(-10.4, 1.45, WALL_H + 1.25, 16, 1.45, { color: 0xff6e24, shadow: true });
  lampAt(10.4, 1.45, WALL_H + 1.25, 16, 1.45, { color: 0xff6e24 });
  // 3) Gate Tower lower & upper colonnade watch-lanterns (illuminating 望江楼 over both plaza & moat!)
  lampAt(0, -3.1, WALL_H + 3.0, 15, 1.25, { color: 0xff9d44 });
  lampAt(0, 3.1, WALL_H + 3.0, 15, 1.25, { color: 0xff9d44 });
  lampAt(0, -2.5, WALL_H + 5.6, 14, 1.05, { color: 0xff9d44 });
  // 4) Inner Guardhouse porch lantern & outer north bridgehead watch-lantern
  lampAt(9.0, -7.6, 2.55, 12, 1.05, { color: 0xff9840 });
  lampAt(-6.4, -10.5, 2.6, 11, 0.85, { color: 0xff9840 });
  lampAt(0, 24.0, 2.6, 13, 0.95, { color: 0xff9840 });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Climb the west stairs to the 7 m ramparts.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
