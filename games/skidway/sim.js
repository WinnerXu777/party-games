/* Skidway: the deterministic run simulation, shared by the phone (to play), the engine (to verify a run) and the computer players.
   One module, browser (window.SkidSim) and Node (module.exports). Rules for this file, because two machines must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.round / Math.min / Math.max / Math.abs / Math.sqrt (a square root is exact on every machine).
       Never Math.sin, Math.cos, Math.atan2, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit.
       Headings come from the literal table below, and the loops are built from literal points;
     - every number that matters lives in the run state, which is plain JSON.
   A run is a fixed 60 steps per second ("frames"). The car accelerates by itself. The input is a list of [frame, code] pairs:
   20..40 = steering level -10..10 (negative is left), 2 = handbrake down, 3 = handbrake up. A steering level stays until the next one.
   While a "twist" is on, the steering is reversed (the level is multiplied by -1): the schedule comes from the seed, so every phone is reversed at the
   same moment. The same track (from the seed) + the same inputs always gives the same run. */
(function (root) {
"use strict";

const FPS = 60, N = 128;
const HX = [
  1, 0.998795, 0.995185, 0.989177, 0.980785, 0.970031, 0.95694, 0.941544,
  0.92388, 0.903989, 0.881921, 0.857729, 0.83147, 0.803208, 0.77301, 0.740951,
  0.707107, 0.671559, 0.634393, 0.595699, 0.55557, 0.514103, 0.471397, 0.427555,
  0.382683, 0.33689, 0.290285, 0.24298, 0.19509, 0.14673, 0.098017, 0.049068,
  0, -0.049068, -0.098017, -0.14673, -0.19509, -0.24298, -0.290285, -0.33689,
  -0.382683, -0.427555, -0.471397, -0.514103, -0.55557, -0.595699, -0.634393, -0.671559,
  -0.707107, -0.740951, -0.77301, -0.803208, -0.83147, -0.857729, -0.881921, -0.903989,
  -0.92388, -0.941544, -0.95694, -0.970031, -0.980785, -0.989177, -0.995185, -0.998795,
  -1, -0.998795, -0.995185, -0.989177, -0.980785, -0.970031, -0.95694, -0.941544,
  -0.92388, -0.903989, -0.881921, -0.857729, -0.83147, -0.803208, -0.77301, -0.740951,
  -0.707107, -0.671559, -0.634393, -0.595699, -0.55557, -0.514103, -0.471397, -0.427555,
  -0.382683, -0.33689, -0.290285, -0.24298, -0.19509, -0.14673, -0.098017, -0.049068,
  -0, 0.049068, 0.098017, 0.14673, 0.19509, 0.24298, 0.290285, 0.33689,
  0.382683, 0.427555, 0.471397, 0.514103, 0.55557, 0.595699, 0.634393, 0.671559,
  0.707107, 0.740951, 0.77301, 0.803208, 0.83147, 0.857729, 0.881921, 0.903989,
  0.92388, 0.941544, 0.95694, 0.970031, 0.980785, 0.989177, 0.995185, 0.998795
];
const HY = [
  0, 0.049068, 0.098017, 0.14673, 0.19509, 0.24298, 0.290285, 0.33689,
  0.382683, 0.427555, 0.471397, 0.514103, 0.55557, 0.595699, 0.634393, 0.671559,
  0.707107, 0.740951, 0.77301, 0.803208, 0.83147, 0.857729, 0.881921, 0.903989,
  0.92388, 0.941544, 0.95694, 0.970031, 0.980785, 0.989177, 0.995185, 0.998795,
  1, 0.998795, 0.995185, 0.989177, 0.980785, 0.970031, 0.95694, 0.941544,
  0.92388, 0.903989, 0.881921, 0.857729, 0.83147, 0.803208, 0.77301, 0.740951,
  0.707107, 0.671559, 0.634393, 0.595699, 0.55557, 0.514103, 0.471397, 0.427555,
  0.382683, 0.33689, 0.290285, 0.24298, 0.19509, 0.14673, 0.098017, 0.049068,
  0, -0.049068, -0.098017, -0.14673, -0.19509, -0.24298, -0.290285, -0.33689,
  -0.382683, -0.427555, -0.471397, -0.514103, -0.55557, -0.595699, -0.634393, -0.671559,
  -0.707107, -0.740951, -0.77301, -0.803208, -0.83147, -0.857729, -0.881921, -0.903989,
  -0.92388, -0.941544, -0.95694, -0.970031, -0.980785, -0.989177, -0.995185, -0.998795,
  -1, -0.998795, -0.995185, -0.989177, -0.980785, -0.970031, -0.95694, -0.941544,
  -0.92388, -0.903989, -0.881921, -0.857729, -0.83147, -0.803208, -0.77301, -0.740951,
  -0.707107, -0.671559, -0.634393, -0.595699, -0.55557, -0.514103, -0.471397, -0.427555,
  -0.382683, -0.33689, -0.290285, -0.24298, -0.19509, -0.14673, -0.098017, -0.049068
];
const ACC = 0.0125, DRAG = 0.016, OFFDRAG = 0.06;        // thrust and drag per frame: the top speed on the road is ACC / DRAG = 0.78 units a frame (47 units a second)
const GRIP = 0.06, TURN = 0.5, TURN_SPEED = 0.25;        // sideways grip kept per frame (0.5 is a normal car, 0.08 is on ice), heading units a frame at full lock, speed at which steering is fully effective
const HB_GRIP = 0.35, HB_ACC = 0.3, HB_TURN = 1.5;       // the handbrake multiplies the grip, the thrust and the turn rate
const HALF = 9, OUT = 28, STUN = 45;                     // half the road width; farther than OUT from the road puts you back on it; frames you sit still after that
const LAPS = 3, TRACK_LEN = 600, SLOTS = 8;
const CODE = { HB_DOWN: 2, HB_UP: 3, STEER: 20 };
const LEVEL_MIN = -10, LEVEL_MAX = 10;
const FIN_BONUS = 2000;

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------------- the tracks ---------------- */
const BASES = [
  [[0, 0], [100, 0], [170, 30], [195, 90], [160, 150], [90, 175], [20, 150], [-35, 170], [-95, 140], [-110, 75], [-70, 25]],
  [[0, 0], [90, -10], [160, 20], [175, 80], [130, 125], [70, 110], [30, 150], [-30, 175], [-90, 150], [-105, 90], [-70, 40], [-30, 15]],
  [[0, 0], [110, 10], [180, 50], [185, 115], [130, 150], [60, 140], [0, 100], [-60, 130], [-120, 110], [-135, 50], [-95, 0], [-45, -15]],
  [[0, 0], [130, -5], [205, 50], [200, 125], [130, 150], [70, 115], [10, 115], [-40, 170], [-120, 185], [-185, 135], [-175, 50], [-110, 5]]
];
const MODES = ["off", "backwards", "twist"];
const cache = new Map();
function smooth(p, it) { for (let k = 0; k < it; k++) { const o = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; o.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]); } p = o; } return p; }
/* course: pts (the centre line, a closed loop of about 600 units, y down), len[i] and cum[i] (arc lengths), grip, mode, and `flips`: the twist schedule [{a, b}] in frames. */
function makeCourse(seed, mode, grip) {
  mode = MODES.indexOf(mode) >= 0 ? mode : "twist"; grip = Math.max(0.03, Math.min(0.5, +grip || GRIP));
  const key = seed + "|" + mode + "|" + grip, hit = cache.get(key); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x5C1D0A7), id = Math.floor(rng() * BASES.length), mirror = rng() < 0.5;
  let p = smooth(BASES[id], 3), L = 0;
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; L += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); }
  const sc = TRACK_LEN / L;
  p = p.map(q => [Math.round(q[0] * sc * (mirror ? -1 : 1) * 100) / 100, Math.round(q[1] * sc * 100) / 100]);
  const len = [], cum = [0];
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); len.push(l); cum.push(cum[i] + l); }
  const flips = [];
  if (mode === "twist") { let t = 420 + Math.floor(rng() * 300); const n = 2 + (rng() < 0.5 ? 1 : 0); for (let i = 0; i < n; i++) { const d = 300 + Math.floor(rng() * 180); flips.push({ a: t, b: t + d }); t += d + 420 + Math.floor(rng() * 360); } }
  const course = { seed, mode, grip, id, mirror, pts: p, len, cum, total: cum[p.length], flips };
  if (cache.size > 30) cache.clear();
  cache.set(key, course); return course;
}
/* +1 normal, -1 reversed, at frame f. warnAt: frames until the next reversal starts (0 if none is within 2 seconds). */
function invAt(c, f) { if (c.mode === "backwards") return -1; for (let i = 0; i < c.flips.length; i++) if (f >= c.flips[i].a && f < c.flips[i].b) return -1; return 1; }
function warnAt(c, f) { for (let i = 0; i < c.flips.length; i++) { const a = c.flips[i].a; if (f < a && f >= a - 120) return a - f; } return 0; }

/* ---------------- the run ---------------- */
function headingIndex(dx, dy) { let best = 0, bd = -2; for (let i = 0; i < N; i++) { const d = HX[i] * dx + HY[i] * dy; if (d > bd) { bd = d; best = i; } } return best; }
/* slot 0..7 picks a lane across the road on the start line */
function startRun(frames, c, slot) {
  const a = c.pts[0], b = c.pts[1], dx = b[0] - a[0], dy = b[1] - a[1], l = c.len[0], nx = -dy / l, ny = dx / l, off = ((slot || 0) % SLOTS - 3.5) * 2;
  return { f: 0, x: a[0] + nx * off, y: a[1] + ny * off, vx: 0, vy: 0, h: headingIndex(dx / l, dy / l), lvl: 0, hb: 0, seg: 0, p: 0, s: 0, stun: 0, resets: 0, offFrames: 0, fin: 0, max: frames, end: 0 };   // end: 0 running, 1 finished or time is up
}
function press(r, code) {
  if (r.end) return;
  if (code === CODE.HB_DOWN) r.hb = 1; else if (code === CODE.HB_UP) r.hb = 0;
  else if (code >= CODE.STEER && code <= CODE.STEER + 20) r.lvl = code - CODE.STEER - 10;
}
const dirOf = (h, k) => { const i = Math.floor(h), fr = h - i, j = (i + 1) % N; return k ? HY[i] * (1 - fr) + HY[j] * fr : HX[i] * (1 - fr) + HX[j] * fr; };
function locate(r, c) {                                // which piece of the road is the car on, and how far along the loop is it
  const n = c.pts.length; let best = 1e18, bs = r.seg, bt = 0;
  for (let k = -1; k <= 2; k++) {
    const i = (r.seg + k + n) % n, a = c.pts[i], b = c.pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1];
    let t = ((r.x - a[0]) * dx + (r.y - a[1]) * dy) / (dx * dx + dy * dy); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = a[0] + dx * t - r.x, py = a[1] + dy * t - r.y, d2 = px * px + py * py;
    if (d2 < best) { best = d2; bs = i; bt = t; }
  }
  r.seg = bs; const p = c.cum[bs] + bt * c.len[bs]; let ds = p - r.p; if (ds < -c.total / 2) ds += c.total; else if (ds > c.total / 2) ds -= c.total;
  r.s += ds; r.p = p; return best;
}
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  r.f++;
  if (r.stun > 0) { r.stun--; }
  else {
    const spd = Math.sqrt(r.vx * r.vx + r.vy * r.vy), hb = r.hb;
    const eff = r.lvl * invAt(c, r.f) / 10;
    r.h += eff * TURN * (hb ? HB_TURN : 1) * (spd >= TURN_SPEED ? 1 : spd / TURN_SPEED);
    while (r.h < 0) r.h += N; while (r.h >= N) r.h -= N;
    const fx = dirOf(r.h, 0), fy = dirOf(r.h, 1), a = hb ? ACC * HB_ACC : ACC;
    r.vx += fx * a; r.vy += fy * a;
    const lat = r.vx * -fy + r.vy * fx, g = hb ? c.grip * HB_GRIP : c.grip;
    r.vx -= -fy * lat * g; r.vy -= fx * lat * g;
    const d2 = locate(r, c), off = d2 > HALF * HALF, drag = off ? OFFDRAG : DRAG;
    if (off) r.offFrames++;
    r.vx *= 1 - drag; r.vy *= 1 - drag; r.x += r.vx; r.y += r.vy;
    if (d2 > OUT * OUT) {                               // far off the road: back onto it, facing the way round, sitting still for a moment
      const n = c.pts.length, i = r.seg, a2 = c.pts[i], b2 = c.pts[(i + 1) % n], l = c.len[i];
      r.x = a2[0] + (b2[0] - a2[0]) * 0.5; r.y = a2[1] + (b2[1] - a2[1]) * 0.5; r.vx = 0; r.vy = 0; r.h = headingIndex((b2[0] - a2[0]) / l, (b2[1] - a2[1]) / l); r.stun = STUN; r.resets++; locate(r, c);
    }
  }
  if (!r.end && r.s >= LAPS * c.total) { r.fin = r.f; r.end = 1; }
  else if (!r.end && r.f >= r.max) r.end = 1;
  return r;
}
function step(r, c, code) { if (code) press(r, code); return tick(r, c); }
const score = (r, c) => Math.floor(Math.max(0, r.s)) + (r.fin ? FIN_BONUS + (r.max - r.fin) : 0);

/* Replay a list of [frame, code] pairs from the run's current frame up to frame `upTo` (or until the run ends). log is sorted by frame;
   pairs before r.f are ignored (already applied). Mutates r. Returns r. */
function advance(r, c, log, upTo) {
  let i = 0; while (i < log.length && log[i][0] < r.f) i++;
  while (!r.end && r.f < upTo) {
    while (i < log.length && log[i][0] === r.f) { press(r, log[i][1]); i++; }
    tick(r, c);
  }
  return r;
}

/* ---------------- computer players ---------------- */
/* A bot sees its own run and the road ahead (what a human sees). It aims at a point on the centre line a little way ahead (further the faster it goes),
   steers by how far that point is from where the car points and from where it is actually sliding, and (hard and medium) pulls the handbrake in a sharp
   corner. When the steering is reversed it needs `lag` frames to notice. Levels differ in all of that and in how often they look. */
const LEVELS = {
  easy:   { every: 8, la0: 12, la1: 18, kh: 1.1, kv: 0.6, noise: 5, hb: 0, lag: 32 },
  medium: { every: 4, la0: 16, la1: 26, kh: 1.6, kv: 0.9, noise: 2, hb: 1, lag: 14 },
  hard:   { every: 2, la0: 18, la1: 30, kh: 2.0, kv: 1.3, noise: 0, hb: 1, lag: 3 }
};
function target(r, c, dist) {                          // the point `dist` units ahead of the car along the centre line
  const n = c.pts.length; let i = r.seg, rem = dist, left = c.len[i] - Math.max(0, r.p - c.cum[i]), k = 0;
  if (left < 0) left = 0;
  while (rem > left && k < 40) { rem -= left; i = (i + 1) % n; left = c.len[i]; k++; }
  const a = c.pts[i], b = c.pts[(i + 1) % n], u = (c.len[i] - left + rem) / c.len[i];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
}
function decide(r, c, level, mem, rng) {
  const L = LEVELS[level] || LEVELS.medium;
  if (r.end || r.stun > 0) { mem.lvl = 0; return 0; }
  if (mem.wait > 0) { mem.wait--; return 0; }
  mem.wait = L.every - 1;
  const spd = Math.sqrt(r.vx * r.vx + r.vy * r.vy), tp = target(r, c, L.la0 + L.la1 * spd);
  const tx = tp[0] - r.x, ty = tp[1] - r.y, tl = Math.sqrt(tx * tx + ty * ty) || 1, hx = dirOf(r.h, 0), hy = dirOf(r.h, 1);
  const eh = (hx * ty - hy * tx) / tl, ev = spd > 0.15 ? (r.vx * ty - r.vy * tx) / (spd * tl) : eh;
  const inv = invAt(c, Math.max(0, r.f - L.lag));
  let lvl = Math.round(10 * (L.kh * eh + L.kv * ev) * inv + (L.noise ? (rng() - 0.5) * 2 * L.noise : 0));
  lvl = lvl < LEVEL_MIN ? LEVEL_MIN : lvl > LEVEL_MAX ? LEVEL_MAX : lvl;
  const wantHb = L.hb && spd > 0.45 && Math.abs(ev) > 0.55 ? 1 : 0;
  if (wantHb !== r.hb) return wantHb ? CODE.HB_DOWN : CODE.HB_UP;
  if (lvl !== r.lvl) return CODE.STEER + 10 + lvl;
  return 0;
}
/* Play a whole run headlessly from run state r (default: a fresh run of `frames` in lane `slot`). Returns { log, run } where log is the input list. */
function botRun(c, level, rng, frames, from, slot) {
  const r = from ? JSON.parse(JSON.stringify(from)) : startRun(frames, c, slot), log = [], mem = { wait: 0 };
  while (!r.end && r.f < r.max) { const code = decide(r, c, level, mem, rng); if (code) log.push([r.f, code]); step(r, c, code); }
  return { log, run: r };
}

const api = { FPS, N, HX, HY, GRIP, HALF, OUT, STUN, LAPS, TRACK_LEN, SLOTS, CODE, LEVEL_MIN, LEVEL_MAX, FIN_BONUS, MODES, ACC, DRAG, makeCourse, invAt, warnAt, startRun, press, tick, step, advance, score, decide, botRun, headingIndex, dirOf, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.SkidSim = api;
})(typeof window !== "undefined" ? window : globalThis);
