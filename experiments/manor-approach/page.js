// Midnight Manor Exterior & Approach (子夜深宅 · 宅门外):
// First-person exploration from the western end of Gentry Courtyard Lane across the dark moat bridge,
// into the lantern-lit granite forecourt, past the open Guest Book (名册) and ajar lacquer gate doors,
// into the Spirit Screen Entry Courtyard (影壁院) and through the circular Moon Gate (月亮门) to the inner pond!
import { three, camera, world, M, set, size, draw, lighter, ready, lampAt, still, phone, rich, pass, shade, work } from './look.js';
import { make, choose, onlyFar, parts, facts, setReach, getReach } from './quarter.js';
import { manorGround } from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const me = { x: 5.5, y: 0.0, z: 0, a: -1.57, look: 0.09, over: null };
const EYE = 1.62;
let time = 0;

// ---- Seamless walkable corridor: Gentry Approach -> Moat Bridge -> Forecourt -> Ajar Gate -> Inner Courtyard -> Moon Gate!
const WAYS = [
  [16.2, -3.0, 36.0, 3.0],        // East Gentry Courtyard Lane approach
  [9.0, -1.45, 18.2, 1.45],       // Outer Moat Stone Arch Bridge
  [-4.8, -11.6, 10.2, 11.6],      // Manor Forecourt Plaza
  [-11.8, -2.6, -4.4, 2.6],       // Manor Gate Terrace & East/West steps
  [-23.8, -10.8, -11.0, 11.2],    // Walkable Inner Spirit Screen Entry Courtyard (影壁院)
  [-19.5, 10.8, -17.3, 14.2]      // Circular Moon Gate (月亮门) opening to Inner Garden Pond quay!
];

const THINGS = [
  // Stone Guardian Lions & Tall Lantern Stands
  [-4.6, -4.3, -3.0, -2.8], [-4.6, 2.8, -3.0, 4.3],
  [-4.5, -6.5, -3.1, -5.2], [-4.5, 5.2, -3.1, 6.5],
  // Closed South Gate Door Leaf (North leaf y in [0.1..1.7] is ajar to walk right inside!)
  [-8.6, -2.2, -7.8, 0.05],
  // Guest Book Lectern Stand
  [-6.8, -2.05, -5.85, -1.05],
  // Inner Spirit Screen Wall (walk around North or South side!)
  [-16.0, -3.7, -14.8, 3.7],
  // Forecourt & Courtyard Cypresses
  [4.0, -10.8, 6.8, -8.0], [4.0, 8.0, 6.8, 10.8],
  [-22.5, -7.6, -19.8, -5.0]
];

const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3];
const free = (x, y) => WAYS.some(b => inside(b, x, y)) && !THINGS.some(b => inside(b, x, y));

export function walk(fx, fy, d) {
  const s = Math.sin(me.a), c = Math.cos(me.a);
  const dx = (s * fy + c * fx) * d, dy = (c * fy - s * fx) * d;
  if (free(me.x + dx, me.y + dy)) { me.x += dx; me.y += dy; }
  else if (free(me.x + dx, me.y)) me.x += dx;
  else if (free(me.x, me.y + dy)) me.y += dy;
  me.z = manorGround(me.x, me.y);
}

// ---- Curated viewpoints: [label, x, y, yaw(0=north, -1.57=west), pitch]
const PLACES = [
  ['Manor Gate (宅门)', 5.6, 0.0, -1.57, 0.09],
  ['Guest Book (名册)', -5.45, -1.52, -1.56, -0.46],
  ['Approach Bridge', 23.0, -0.35, -1.56, 0.07],
  ['Spirit Screen Courtyard', -11.4, 2.3, -2.02, 0.06],
  ['Moon Gate & Pond', -18.4, 7.6, -0.14, 0.06],
  ['From above', null, null, 0, 0]
];

function go(p) {
  const [name, x, y, a, look] = p;
  if (x === null) me.over = { a: 0.92, r: 58, h: 0.62 };
  else { Object.assign(me, { x, y, a, look, over: null }); me.z = manorGround(x, y); }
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
    else { me.a -= dx * 0.0042; me.look = clamp(me.look - dy * 0.0036, -0.78, 0.85); }
  }
});
const endPtr = e => {
  if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').hidden = true; $('knob').style.transform = ''; }
  if (e.pointerId === drag.id) drag.id = null;
};
canvas.addEventListener('pointerup', endPtr);
canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => {
  if (me.over) me.over.r = clamp(me.over.r * (1 + Math.sign(e.deltaY) * 0.1), 28, 105);
}, { passive: true });

// ---- Mood, Pass 1+, Sound toggles (default Night for iconic Midnight Manor atmosphere!)
let moodName = 'night';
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

// ---- Warm Lantern-Gold Point Lights illuminating the Manor Gate, Guest Book, Spirit Screen, Veranda & Star Tower
function placeLamps() {
  // Twin tall Forecourt Gate Lantern Stands
  lampAt(-3.1, -5.85, 3.1, 16, 1.35, { color: 0xff8c2e });
  lampAt(-3.1, 5.85, 3.1, 16, 1.35, { color: 0xff8c2e });
  // Twin Grand Palace Lanterns under the Manor Gate porch (casting warm gold over the plaque & ajar doors!)
  lampAt(-6.2, -1.4, 3.3, 15, 0.92, { color: 0xff9434, shadow: true });
  lampAt(-6.2, 1.4, 3.3, 15, 0.92, { color: 0xff9434 });
  // Gentle soft candle-lamp illuminating the Open Guest Book (名册) without blowing out the calligraphy!
  lampAt(-5.95, -1.25, 2.25, 4.5, 0.032, { color: 0xffa644, always: true });
  // Inner gate porch & Spirit Screen stone lanterns
  lampAt(-9.6, 0.0, 3.2, 14, 1.15, { color: 0xff8a2c });
  lampAt(-14.4, -3.9, 1.8, 12, 0.95, { color: 0xff8a2c });
  lampAt(-14.4, 3.9, 1.8, 12, 0.95, { color: 0xff8a2c });
  // South Covered Veranda gold silk lanterns
  lampAt(-18.5, -10.3, 2.5, 13, 0.95, { color: 0xff8c2e });
  lampAt(-11.0, -10.3, 2.5, 13, 0.85, { color: 0xff8c2e });
  // Moon Gate & Star Tower faint eerie top lantern
  lampAt(-18.4, 12.6, 2.4, 14, 0.95, { color: 0xff8a2c });
  lampAt(-31.6, 13.3, 11.4, 20, 1.25, { color: 0xff9238 });
  // East Gentry Lane Approach lanterns
  lampAt(21.5, 2.4, 2.7, 13, 0.85, { color: 0xff9438 });
  lampAt(30.5, -2.4, 2.7, 13, 0.80, { color: 0xff9438 });
}

function lookNow() {
  if (me.over) {
    const { a, r, h } = me.over;
    const cx = -8, cy = 2;
    const px = cx + Math.sin(a) * r * Math.cos(h);
    const py = cy - Math.cos(a) * r * Math.cos(h);
    const pz = r * Math.sin(h) + 2;
    camera.position.copy(world(px, py, pz));
    camera.lookAt(world(cx, cy, 2.0));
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
    if (Math.hypot(fx, fy) > 0.05) walk(fx, fy, dt * 4.2);
  }
  const cx = me.over ? -8 : me.x, cy = me.over ? 2 : me.y, cz = me.over ? 38 : me.z + EYE;
  choose(cx, cy, cz);
  lookNow();
  draw(time);
  updateAudio(me.x, me.y, moodName, time);
  if (dt > 0.045) { if (++slow > 35) { lighter(); slow = 0; } } else slow = Math.max(0, slow - 1);
  const info = three.info.render;
  $('count').textContent = `${Math.round(info.triangles / 1000)}k tri · ${info.calls} calls`;
  if (!still) requestAnimationFrame(frame);
}

// ---- Boot (defaults to Night mood!)
async function start() {
  size();
  placeLamps();
  $('say').textContent = 'Building Midnight Manor exterior…';
  await Promise.all([
    ready(),
    make((done, all) => { $('say').textContent = `Building Midnight Manor (${done}/${all})…`; }, still ? null : () => new Promise(r => requestAnimationFrame(r)))
  ]);
  await mood('night');
  go(PLACES[0]);
  choose(me.x, me.y, me.z + EYE);
  lookNow();
  draw(0);
  $('wait').hidden = true;
  $('hint').textContent = phone
    ? 'Drag left to walk, right to look · Step through the ajar gate past the Guest Book'
    : 'WASD / arrows to walk, drag to look · Walk through the ajar gate past the Guest Book (名册)';

  window.trial = {
    ready: true,
    three,
    go: name => {
      const p = PLACES.find(q => q[0] === name) || PLACES[0];
      go(p);
      const cx = me.over ? -8 : me.x, cy = me.over ? 2 : me.y, cz = me.over ? 38 : me.z + EYE;
      choose(cx, cy, cz);
      lookNow();
    },
    mood: async name => { await mood(name); },
    step: dt => { time += dt; const cx = me.over ? -8 : me.x, cy = me.over ? 2 : me.y, cz = me.over ? 38 : me.z + EYE; choose(cx, cy, cz); lookNow(); },
    draw: () => { lookNow(); draw(time); },
    info: () => ({ tri: three.info.render.triangles, calls: three.info.render.calls }),
    work
  };

  if (!still) requestAnimationFrame(frame);
}

start().catch(err => {
  console.error(err);
  $('say').textContent = `Error: ${err.message}`;
});
