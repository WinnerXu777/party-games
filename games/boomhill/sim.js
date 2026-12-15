/* Boomhill: the deterministic artillery maths, shared by the phone (to animate), the engine (the truth) and the computer players.
   Browser (window.BoomSim) and Node (module.exports). No Math.random, no Date.now, no trig, no square roots, no Math.pow: only + - * / and
   Math.floor / Math.round / Math.min / Math.max / Math.abs, so every device gets the same answer. Angles come from a table of whole degrees.
   The hill is an array of W integer ground heights (y grows UP here: 0 is the bottom). Tanks are { x, hp, alive }; a tank always rests on the ground at its column.
   volley() flies any number of shells at the same time, step by step (a step goes in seat order, craters apply the moment a shell lands), and returns
   what happened without changing its inputs; a single shot is a volley of one. */
(function (root) {
"use strict";

const W = 160, G = 0.035, SPEED = 0.023, WIND_K = 0.0015, TANK_R = 5, TANK_H = 3, MUZZLE = 5, SELF_STEPS = 10, MAX_STEPS = 420, HP = 100;
const WEAPONS = { shell: { r: 9, dmg: 45, ammo: Infinity }, boulder: { r: 15, dmg: 70, ammo: 3 } };

/* [cos, sin] for 0..180 whole degrees */
const ANGLES = [
  [1,0],[0.999848,0.017452],[0.999391,0.034899],[0.99863,0.052336],[0.997564,0.069756],[0.996195,0.087156],[0.994522,0.104528],[0.992546,0.121869],[0.990268,0.139173],
  [0.987688,0.156434],[0.984808,0.173648],[0.981627,0.190809],[0.978148,0.207912],[0.97437,0.224951],[0.970296,0.241922],[0.965926,0.258819],[0.961262,0.275637],[0.956305,0.292372],
  [0.951057,0.309017],[0.945519,0.325568],[0.939693,0.34202],[0.93358,0.358368],[0.927184,0.374607],[0.920505,0.390731],[0.913545,0.406737],[0.906308,0.422618],[0.898794,0.438371],
  [0.891007,0.45399],[0.882948,0.469472],[0.87462,0.48481],[0.866025,0.5],[0.857167,0.515038],[0.848048,0.529919],[0.838671,0.544639],[0.829038,0.559193],[0.819152,0.573576],
  [0.809017,0.587785],[0.798636,0.601815],[0.788011,0.615661],[0.777146,0.62932],[0.766044,0.642788],[0.75471,0.656059],[0.743145,0.669131],[0.731354,0.681998],[0.71934,0.694658],
  [0.707107,0.707107],[0.694658,0.71934],[0.681998,0.731354],[0.669131,0.743145],[0.656059,0.75471],[0.642788,0.766044],[0.62932,0.777146],[0.615661,0.788011],[0.601815,0.798636],
  [0.587785,0.809017],[0.573576,0.819152],[0.559193,0.829038],[0.544639,0.838671],[0.529919,0.848048],[0.515038,0.857167],[0.5,0.866025],[0.48481,0.87462],[0.469472,0.882948],
  [0.45399,0.891007],[0.438371,0.898794],[0.422618,0.906308],[0.406737,0.913545],[0.390731,0.920505],[0.374607,0.927184],[0.358368,0.93358],[0.34202,0.939693],[0.325568,0.945519],
  [0.309017,0.951057],[0.292372,0.956305],[0.275637,0.961262],[0.258819,0.965926],[0.241922,0.970296],[0.224951,0.97437],[0.207912,0.978148],[0.190809,0.981627],[0.173648,0.984808],
  [0.156434,0.987688],[0.139173,0.990268],[0.121869,0.992546],[0.104528,0.994522],[0.087156,0.996195],[0.069756,0.997564],[0.052336,0.99863],[0.034899,0.999391],[0.017452,0.999848],
  [0,1],[-0.017452,0.999848],[-0.034899,0.999391],[-0.052336,0.99863],[-0.069756,0.997564],[-0.087156,0.996195],[-0.104528,0.994522],[-0.121869,0.992546],[-0.139173,0.990268],
  [-0.156434,0.987688],[-0.173648,0.984808],[-0.190809,0.981627],[-0.207912,0.978148],[-0.224951,0.97437],[-0.241922,0.970296],[-0.258819,0.965926],[-0.275637,0.961262],[-0.292372,0.956305],
  [-0.309017,0.951057],[-0.325568,0.945519],[-0.34202,0.939693],[-0.358368,0.93358],[-0.374607,0.927184],[-0.390731,0.920505],[-0.406737,0.913545],[-0.422618,0.906308],[-0.438371,0.898794],
  [-0.45399,0.891007],[-0.469472,0.882948],[-0.48481,0.87462],[-0.5,0.866025],[-0.515038,0.857167],[-0.529919,0.848048],[-0.544639,0.838671],[-0.559193,0.829038],[-0.573576,0.819152],
  [-0.587785,0.809017],[-0.601815,0.798636],[-0.615661,0.788011],[-0.62932,0.777146],[-0.642788,0.766044],[-0.656059,0.75471],[-0.669131,0.743145],[-0.681998,0.731354],[-0.694658,0.71934],
  [-0.707107,0.707107],[-0.71934,0.694658],[-0.731354,0.681998],[-0.743145,0.669131],[-0.75471,0.656059],[-0.766044,0.642788],[-0.777146,0.62932],[-0.788011,0.615661],[-0.798636,0.601815],
  [-0.809017,0.587785],[-0.819152,0.573576],[-0.829038,0.559193],[-0.838671,0.544639],[-0.848048,0.529919],[-0.857167,0.515038],[-0.866025,0.5],[-0.87462,0.48481],[-0.882948,0.469472],
  [-0.891007,0.45399],[-0.898794,0.438371],[-0.906308,0.422618],[-0.913545,0.406737],[-0.920505,0.390731],[-0.927184,0.374607],[-0.93358,0.358368],[-0.939693,0.34202],[-0.945519,0.325568],
  [-0.951057,0.309017],[-0.956305,0.292372],[-0.961262,0.275637],[-0.965926,0.258819],[-0.970296,0.241922],[-0.97437,0.224951],[-0.978148,0.207912],[-0.981627,0.190809],[-0.984808,0.173648],
  [-0.987688,0.156434],[-0.990268,0.139173],[-0.992546,0.121869],[-0.994522,0.104528],[-0.996195,0.087156],[-0.997564,0.069756],[-0.99863,0.052336],[-0.999391,0.034899],[-0.999848,0.017452],
  [-1,0]
];

const SQRT = []; { let s = 0; for (let n = 0; n <= 400; n++) { while ((s + 1) * (s + 1) <= n) s++; SQRT.push(s); } }      // floor(sqrt(n)) for the crater circle

const intIn = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
function makeTerrain(rng) {
  const pts = []; let h = intIn(rng, 30, 70);
  for (let i = 0; i <= W / 16; i++) { pts.push(h); h = Math.max(20, Math.min(80, h + intIn(rng, -18, 18))); }
  const raw = []; for (let x = 0; x < W; x++) { const seg = Math.floor(x / 16), k = x % 16, a = pts[seg], b = pts[seg + 1]; raw.push(a + Math.floor((b - a) * k / 16)); }
  return raw.map((v, x) => x === 0 || x === W - 1 ? v : Math.floor((raw[x - 1] + 2 * v + raw[x + 1]) / 4));
}
function slots(n, rng) {                                           // one starting column per seat, evenly spread, order shuffled by the seed
  const xs = []; for (let i = 0; i < n; i++) xs.push(Math.floor(W * (2 * i + 1) / (2 * n)));
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)), t = xs[i]; xs[i] = xs[j]; xs[j] = t; }
  return xs;
}
const tankY = (terrain, tank) => terrain[tank.x] + TANK_H;          // the middle of a tank

/* terrain: [W ints]; tanks: [{ x, hp, alive }]; shots: [{ seat, angle 0..180, power 10..100, weapon }]; wind: -5..5.
   Returns { terrain (new), damage: [per tank], shots: [{ seat, weapon, angle, power, path: [[x, y]] every 2 steps, impact: [x, y] | null, radius, hits: [{ seat, dmg }] }] } */
function volley(terrain, tanks, shots, wind) {
  const T = terrain.slice(), damage = tanks.map(() => 0), fl = [], out = [];
  for (const s of shots) {
    const a = ANGLES[s.angle], t = tanks[s.seat], x = t.x, y = T[t.x] + MUZZLE;
    fl.push({ x, y, vx: a[0] * s.power * SPEED, vy: a[1] * s.power * SPEED, on: true });
    out.push({ seat: s.seat, weapon: s.weapon, angle: s.angle, power: s.power, path: [[x, y]], impact: null, radius: 0, hits: [] });
  }
  function explode(i, px, py) {
    const w = WEAPONS[shots[i].weapon], r = w.r, cx = Math.round(px), cy = Math.round(py), R2 = (r + 4) * (r + 4);
    tanks.forEach((t, j) => {
      if (!t.alive) return; const dx = t.x - cx, dy = T[t.x] + TANK_H - cy, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const d = Math.max(1, Math.floor(w.dmg * (R2 - d2) / R2)); out[i].hits.push({ seat: j, dmg: d }); damage[j] += d; }
    });
    for (let x = Math.max(0, cx - r); x <= Math.min(W - 1, cx + r); x++) { const d = SQRT[r * r - (x - cx) * (x - cx)], lo = Math.max(0, cy - d), hi = Math.min(T[x], cy + d); if (hi > lo) T[x] -= hi - lo; }
    out[i].impact = [cx, cy]; out[i].radius = r;
  }
  const r2 = v => Math.round(v * 100) / 100;
  for (let step = 1; step <= MAX_STEPS; step++) {
    let live = false;
    for (let i = 0; i < fl.length; i++) {
      const f = fl[i]; if (!f.on) continue; live = true;
      f.vx += wind * WIND_K; f.vy -= G; f.x += f.vx; f.y += f.vy;
      if (step % 2 === 0) out[i].path.push([r2(f.x), r2(f.y)]);
      if (f.x < 0 || f.x >= W || f.y < -20) { f.on = false; out[i].path.push([r2(f.x), r2(f.y)]); continue; }
      const col = Math.floor(f.x); let hit = f.y <= T[col];
      if (!hit) for (let j = 0; j < tanks.length && !hit; j++) {
        const t = tanks[j]; if (!t.alive || (j === shots[i].seat && step <= SELF_STEPS)) continue;
        const dx = f.x - t.x, dy = f.y - (T[t.x] + TANK_H); if (dx * dx + dy * dy <= TANK_R * TANK_R) hit = true;
      }
      if (hit) { f.on = false; out[i].path.push([r2(f.x), r2(f.y)]); explode(i, f.x, Math.max(f.y, T[col])); }
    }
    if (!live) break;
  }
  return { terrain: T, damage, shots: out };
}

const api = { W, G, SPEED, WIND_K, TANK_R, TANK_H, MUZZLE, SELF_STEPS, MAX_STEPS, HP, WEAPONS, ANGLES, makeTerrain, slots, tankY, volley };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BoomSim = api;
})(typeof window !== "undefined" ? window : this);
