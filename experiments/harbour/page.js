// Quarter 7: Harbour Basin (河港码头): multi-surface first-person exploration
// across all 4 stone quays, the north cut-granite canal bridge, the walkable 18 x 8 m Grain Warehouse (官仓),
// AND down the 0.5 m wooden gangplanks right onto the moored cargo boat decks (#47)!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { DECK_Z } from './harbour-kit.js';
import { northBridgeAt } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: 15.2, y: -13.5, z: 0, a: -0.52, look: 0.04, over: null };
const EYE = 1.62;
let time = 0;

// ---- Walkable zones [x0, y0, x1, y1]:
// All 4 stone quays, north stone bridge, walkable East Grain Warehouse interior (#49),
// AND walkable gangplanks + decks of moored cargo boats B0, B1, B2, B3, B5, B6 (#47)!
const WAYS = [
  [14.0, -26.0, 29.0, 26.0],     // East Warehouse Quay
  [-29.0, -26.0, -14.0, 26.0],   // West Crane & Sheds Quay
  [-26.0, -26.0, 26.0, -19.0],   // South Quay Promenade
  [-26.0, 19.0, -5.0, 26.0],     // North-West Quay
  [5.0, 19.0, 26.0, 26.0],       // North-East Quay
  [-6.2, 19.8, 6.2, 23.4],       // Walkable North Harbour Cut-Granite Bridge
  // East Grain Warehouse walkable interior & wide open doors (world x = 16.8..24.8, y = -9..+9)
  [16.0, -5.6, 24.4, -2.8],      // South water-side cargo doorway & cross aisle
  [16.0, 2.8, 24.4, 5.6],        // North water-side cargo doorway & cross aisle
  [19.7, -8.3, 22.0, 8.3],       // Central 1.4 m longitudinal grain-warehouse aisle (#49)
  [23.5, -0.65, 26.0, 0.65],     // Rear east warehouse doorway
  // Walkable gangplanks & moored cargo boat decks (B0, B1, B2, B5, B6 — canon #47!)
  [10.2, -7.2, 12.6, 3.2],       // Cargo Boat B0 deck
  [6.2, -6.6, 8.6, 3.8],         // Cargo Boat B1 deck
  [2.2, -7.4, 4.6, 3.0],         // Cargo Boat B2 deck
  [12.2, 1.0, 14.4, 1.8],        // Gangplank East Quay -> B0 (north)
  [12.2, -6.6, 14.4, -5.8],      // Gangplank East Quay -> B0 (south)
  [8.4, 1.2, 10.4, 2.0],         // Gangplank B0 -> B1 (north)
  [8.4, -6.2, 10.4, -5.4],       // Gangplank B0 -> B1 (south)
  [4.4, 1.4, 6.4, 2.2],          // Gangplank B1 -> B2 (north)
  [4.4, -6.0, 6.4, -5.2],        // Gangplank B1 -> B2 (south)
  [-12.0, -3.7, -9.6, 6.7],      // Cargo Boat B5 deck (west)
  [-14.4, 4.8, -11.8, 5.6],      // Gangplank West Quay -> B5
  [-8.0, -2.8, -5.6, 7.6],       // Cargo Boat B6 deck (west)
  [-9.8, 5.0, -7.8, 5.8]         // Gangplank B5 -> B6
];

const THINGS = [
  // Grain Warehouse exterior walls (keeping wide doorways & interior aisles open!)
  [16.5, -9.2, 17.2, -5.7], [16.5, -2.7, 17.2, 2.7], [16.5, 5.7, 17.2, 9.2],
  [24.4, -9.2, 25.2, -0.7], [24.4, 0.7, 25.2, 9.2],
  [16.5, -9.3, 25.2, -8.7], [16.5, 8.7, 25.2, 9.3],
  // West low dockside sheds
  [-24.8, -15.2, -19.5, -5.8], [-24.8, -4.4, -19.5, 5.4], [-24.8, 6.8, -19.5, 15.6],
  // Harbour crane base & jar stacks
  [-16.9, 0.5, -14.1, 2.7],
  [-17.9, -8.2, -15.9, -4.0],
  // Curved bamboo cabins midship on boats B0, B1, B2 (walk around fore/aft decks & gangplanks!)
  [10.2, -4.5, 12.6, -0.3],
  [6.2, -3.9, 8.6, 0.3],
  [2.2, -4.7, 4.6, -0.5]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));

const ground = (x, y) => {
  // North stone bridge arch elevation
  if (Math.abs(x) < 6.0 && y > 19.6 && y < 23.6) return northBridgeAt(x);
  // Raised Grain Warehouse floor
  if (x > 16.8 && x < 24.8 && Math.abs(y) < 9.0) return 0.18;
  // Gangplanks sloping between East/West quays (z = 0) and cargo boat decks (z = DECK_Z = -0.40)
  if (x > 12.5 && x < 14.1 && Math.abs(y) < 18.5) return clamp((x - 12.5) / 1.6, 0, 1) * (0 - DECK_Z) + DECK_Z;
  if (x < -12.0 && x > -14.1 && Math.abs(y) < 18.5) return clamp((-12.0 - x) / 2.1, 0, 1) * (0 - DECK_Z) + DECK_Z;
  // Moored cargo boat decks inside the stone basin
  if (Math.abs(x) < 13.8 && Math.abs(y) < 18.8) return DECK_Z;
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
  ['Harbour Quay', 15.3, -14.8, -0.44, 0.04],
  ['Boat Deck (#47)', 11.2, 2.85, -1.06, -0.10],
  ['Grain Warehouse (#49)', 20.6, -7.2, 0.06, 0.04],
  ['Harbour Crane (#50)', -15.0, -5.8, -0.10, 0.08],
  ['Cargo Boat Close', 14.5, -5.5, -1.12, -0.06],
  ['North Stone Bridge', 0.0, 21.6, Math.PI, -0.08],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.48, r: 52, h: 0.64 };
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
pad.addEventListener('wheel', e => { if (me.over) me.over.r = clamp(me.over.r + e.deltaY * 0.025, 18, 88); }, { passive: true });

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
    camera.position.copy(world(-r * Math.sin(a) * Math.cos(h), -r * Math.cos(a) * Math.cos(h), 2.5 + r * Math.sin(h)));
    camera.lookAt(world(0, 0.5, 1.0));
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
    make((i, all) => { $('say').textContent = `Building Harbour Basin, ${Math.round(i / all * 100)} %`; }, pause)
  ]);
  eye();

  // Practical Harbour Basin dockside, cargo-boat & Grain Warehouse lights:
  // 1) Moored cargo boat cabin lanterns shimmering across the black reflective basin water (#47!)
  lampAt(11.4, -0.1, DECK_Z + 1.35, 13, 1.25, { color: 0xff9438, shadow: true });
  lampAt(3.4, -0.3, DECK_Z + 1.35, 13, 1.25, { color: 0xff9438 });
  lampAt(-10.8, 3.4, DECK_Z + 1.35, 13, 1.15, { color: 0xff9438 });
  // 2) Walkable Grain Warehouse interior hanging lanterns (#49 — always softly lit so interior grain bins & scale glow!)
  lampAt(20.8, -5.2, 3.85, 14, 1.35, { color: 0xff9e44, shadow: true, always: true });
  lampAt(20.8, 0.0, 3.85, 14, 1.35, { color: 0xff9e44, always: true });
  lampAt(20.8, 5.2, 3.85, 14, 1.35, { color: 0xff9e44, always: true });
  // 3) Dockside watch-lantern posts along East, West, South quays & North Stone Bridge
  lampAt(14.0, -9.8, 2.75, 14, 1.10, { color: 0xff9840 });
  lampAt(14.0, 9.8, 2.75, 14, 1.10, { color: 0xff9840 });
  lampAt(-14.0, -5.8, 2.75, 14, 1.10, { color: 0xff9840 });
  lampAt(-14.0, 7.6, 2.75, 14, 1.10, { color: 0xff9840 });
  lampAt(-5.0, 19.5, 2.75, 14, 1.05, { color: 0xff9840 });
  lampAt(5.0, 19.5, 2.75, 14, 1.05, { color: 0xff9840 });

  onlyFar(true);
  await set('day');
  onlyFar(false);
  $('hint').textContent = phone ? 'Left side: walk. Right side: look around.' : 'W A S D to walk, drag to look around. Walk the gangplanks onto the moored cargo boats or step inside the Grain Warehouse.';
  window.trial = {
    ready: true, step, draw: show, go: name => go(PLACES.find(p => p[0] === name)),
    me, eye, mood, parts, facts, free,
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls, geo: three.info.memory }),
    three, camera, M, setReach, shade, walk, work, pass
  };
  $('wait').hidden = true;
  if (!still) requestAnimationFrame(t => { last = t; frame(t); });
})().catch(e => { $('say').textContent = `This did not load: ${e.message}`; console.error(e); });
