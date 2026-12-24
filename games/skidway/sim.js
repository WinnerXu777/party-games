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
const HALF = 9, OUT = 28, STUN = 45;                     // half the usual road width; farther than OUT from the road puts you back on it; frames you sit still after that
const AIR_DRAG = 0.003, AIR_K = 40, AIR_MIN = 0.3;       // off a ramp: you coast (no thrust, no tyres) for speed * AIR_K frames; slower than AIR_MIN the car just rolls over it
const BOOST = 36, BOOST_ACC = 2.1;                       // a boost pad multiplies the thrust for this many frames
const SNOW_GRIP = 0.24, SNOW_DRAG = 0.019;               // packed snow: the tyres bite, a little slower
const CUT_HALF = 3.4;                                    // half the width of a shortcut
const LAPS = 3, SLOTS = 8;
const CODE = { HB_DOWN: 2, HB_UP: 3, STEER: 20 };
const LEVEL_MIN = -10, LEVEL_MAX = 10;
const FIN_BONUS = 2000;

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------------- the tracks ---------------- */
/* Eight loops. pts: [x, y, half the road's width there], smoothed and scaled to `len` units. The rest are places along the loop, in units from the
   start line (`lap` is about how many frames an Easy driver needs for the first lap: the steering never flips before that): `boost` and `jump` spots (the seed picks which are there and on which side), `snow` patches [from, to], and `cut` [from, to]: a narrow
   shortcut that leaves the road at one and joins it again at the other. */
const LOOPS = [
  { name: "Quayside", place: "harbour", len: 600, lap: 950, boost: [30, 262, 500], jump: [560], snow: [[125, 165], [420, 465]],
    pts: [[0, 0, 10], [100, 0, 10], [170, 30, 8], [195, 90, 7], [160, 150, 9], [90, 175, 11], [20, 150, 9], [-35, 170, 8], [-95, 140, 8], [-110, 75, 10], [-70, 25, 10]] },
  { name: "Pinewood", place: "forest", len: 600, lap: 1040, boost: [40, 285, 500], jump: [262], snow: [[130, 165], [375, 415]],
    pts: [[0, 0, 9], [90, -10, 9], [160, 20, 8], [175, 80, 7], [130, 125, 8], [70, 110, 10], [30, 150, 10], [-30, 175, 8], [-90, 150, 8], [-105, 90, 7], [-70, 40, 8], [-30, 15, 9]] },
  { name: "Ring Road", place: "city", len: 600, lap: 1015, boost: [35, 260, 565], jump: [545], snow: [[125, 160], [380, 420]],
    pts: [[0, 0, 11], [110, 10, 11], [180, 50, 9], [185, 115, 8], [130, 150, 8], [60, 140, 10], [0, 100, 8], [-60, 130, 8], [-120, 110, 10], [-135, 50, 11], [-95, 0, 10], [-45, -15, 10]] },
  { name: "Icefall", place: "glacier", len: 640, lap: 1085, boost: [25, 380, 560], jump: [595], snow: [[125, 160], [425, 470]], cut: [180, 338],
    pts: [[0, 0, 10], [130, -5, 10], [205, 50, 8], [200, 125, 8], [130, 150, 9], [70, 115, 8], [10, 115, 7], [-40, 170, 8], [-120, 185, 9], [-185, 135, 8], [-175, 50, 9], [-110, 5, 10]] },
  { name: "Breakwater Eight", place: "harbour", len: 680, lap: 1135, boost: [85, 445, 340], jump: [22], snow: [[165, 210], [520, 565]],            // a figure of eight: the jump clears the crossing
    pts: [[-70, -40, 9], [0, 0, 10], [70, 45, 9], [140, 90, 9], [200, 95, 8], [235, 45, 8], [205, -20, 8], [140, -30, 9], [70, 20, 9], [0, 60, 9], [-70, 95, 9], [-135, 85, 8], [-160, 30, 8], [-130, -30, 8]] },
  { name: "Hairpin Pass", place: "forest", len: 700, lap: 1420, boost: [25, 320, 440, 620], jump: [165], snow: [[95, 130], [228, 262], [358, 392]],
    pts: [[0, 0, 9], [100, 0, 9], [190, 0, 8], [225, 38, 7.5], [190, 75, 8], [110, 75, 9], [60, 75, 8], [25, 112, 7.5], [60, 150, 8], [140, 150, 9], [195, 150, 8], [225, 190, 7.5], [190, 228, 8], [90, 228, 10], [-20, 228, 9], [-70, 180, 8], [-75, 110, 9], [-55, 35, 9]] },
  { name: "Neon Mile", place: "city", len: 640, lap: 1095, boost: [10, 350, 585], jump: [55], snow: [[165, 205], [500, 540]],
    pts: [[0, 0, 12], [140, 0, 12], [230, 0, 10], [275, 50, 8], [235, 100, 8], [150, 95, 8], [95, 130, 8], [20, 130, 8], [-15, 90, 7.5], [-70, 95, 8], [-110, 50, 9], [-75, 5, 11]] },
  { name: "Glacier Tongue", place: "glacier", len: 660, lap: 1235, boost: [15, 160, 545], jump: [590], snow: [[60, 100], [455, 495]], cut: [280, 432],
    pts: [[0, 0, 9], [60, -50, 9], [130, -45, 8], [165, 10, 8], [150, 80, 9], [185, 140, 9], [160, 200, 8], [95, 210, 8], [55, 155, 7.5], [5, 150, 8], [-35, 205, 8], [-100, 200, 8], [-125, 140, 8], [-85, 80, 9], [-55, 30, 10]] }
];
const MODES = ["off", "backwards", "twist"];
const cache = new Map();
const round2 = v => Math.round(v * 100) / 100;
function smooth(p, it) { for (let k = 0; k < it; k++) { const o = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; o.push(a.map((v, j) => 0.75 * v + 0.25 * b[j]), a.map((v, j) => 0.25 * v + 0.75 * b[j])); } p = o; } return p; }
const distance = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1]; return Math.sqrt(x * x + y * y); };
/* the point `s` units along the loop: { x, y, tx, ty (which way the road runs), w (half its width) } */
function pointAt(c, s) {
  const n = c.pts.length; s = s % c.total; if (s < 0) s += c.total;
  let i = 0; while (i < n - 1 && c.cum[i + 1] <= s) i++;
  const a = c.pts[i], b = c.pts[(i + 1) % n], l = c.len[i], u = (s - c.cum[i]) / l;
  return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, tx: (b[0] - a[0]) / l, ty: (b[1] - a[1]) / l, w: c.w[i] + (c.w[(i + 1) % n] - c.w[i]) * u };
}
/* a shortcut: a curve that leaves the road along it at `from` and joins it again along it at `to` */
function makeCut(c, from, to) {
  const A = pointAt(c, from), B = pointAt(c, to), k = distance([A.x, A.y], [B.x, B.y]) * 0.9, pts = [], len = [], cum = [0], n = 12;
  for (let i = 0; i <= n; i++) {
    const t = i / n, t2 = t * t, t3 = t2 * t, a = 2 * t3 - 3 * t2 + 1, b = t3 - 2 * t2 + t, d = 3 * t2 - 2 * t3, e = t3 - t2;
    pts.push([round2(a * A.x + b * k * A.tx + d * B.x + e * k * B.tx), round2(a * A.y + b * k * A.ty + d * B.y + e * k * B.ty)]);
  }
  for (let i = 0; i < n; i++) { len.push(distance(pts[i], pts[i + 1])); cum.push(cum[i] + len[i]); }
  return { from, to, pts, len, cum, total: cum[n], w: CUT_HALF };
}
/* course: name and place, pts (the centre line, a closed loop, y down), w (half the road's width at each point), len[i] and cum[i] (arc lengths), grip, mode,
   `feats` (things on the road: { k: "boost" | "jump" | "snow", a, b: from and to along the loop, o: how far right of the centre line, h: half its width }),
   `cut` (a shortcut or null) and `flips`: the twist schedule [{a, b}] in frames. pick (0 to 7) chooses the loop instead of the seed. */
function makeCourse(seed, mode, grip, pick) {
  mode = MODES.indexOf(mode) >= 0 ? mode : "twist"; grip = Math.max(0.03, Math.min(0.5, +grip || GRIP));
  const key = seed + "|" + mode + "|" + grip + "|" + pick, hit = cache.get(key); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x5C1D0A7), id0 = Math.floor(rng() * LOOPS.length), mirror = rng() < 0.5, id = pick >= 0 && pick < LOOPS.length ? pick : id0, loop = LOOPS[id];
  let p = smooth(loop.pts, 3), L = 0;
  for (let i = 0; i < p.length; i++) L += distance(p[i], p[(i + 1) % p.length]);
  const sc = loop.len / L, w = p.map(q => round2(q[2]));
  p = p.map(q => [round2(q[0] * sc * (mirror ? -1 : 1)), round2(q[1] * sc)]);
  const len = [], cum = [0];
  for (let i = 0; i < p.length; i++) { const l = distance(p[i], p[(i + 1) % p.length]); len.push(l); cum.push(cum[i] + l); }
  const flips = [];
  if (mode === "twist") { let t = loop.lap + 60 + Math.floor(rng() * 200); const n = 2 + (rng() < 0.5 ? 1 : 0); for (let i = 0; i < n; i++) { const d = 300 + Math.floor(rng() * 180); if (i > 1 && t + d >= 3600) break; flips.push({ a: t, b: t + d }); t += d + 330 + Math.floor(rng() * 300); } }
  const course = { seed, mode, grip, id, mirror, name: loop.name, place: loop.place, pts: p, w, len, cum, total: cum[p.length], flips, feats: [], cut: null };
  /* what is on the road today: one boost spot at most stays empty, the jumps are always there, one snow patch at most has melted */
  const skipB = Math.floor(rng() * (loop.boost.length + 1)), skipS = Math.floor(rng() * (loop.snow.length + 1));
  loop.boost.forEach((a, i) => { const side = Math.floor(rng() * 3) - 1; if (i !== skipB) course.feats.push({ k: "boost", a, b: a + 9, o: side * (pointAt(course, a).w - 4), h: 2.6 }); });
  loop.jump.forEach(a => course.feats.push({ k: "jump", a, b: a + 5, o: 0, h: pointAt(course, a).w - 1 }));
  loop.snow.forEach((q, i) => { const side = rng() < 0.5 ? -1 : 1, hw = pointAt(course, (q[0] + q[1]) / 2).w / 2; if (i !== skipS) course.feats.push({ k: "snow", a: q[0], b: q[1], o: side * hw, h: hw }); });
  if (loop.cut) course.cut = makeCut(course, loop.cut[0], loop.cut[1]);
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
  const a = c.pts[0], b = c.pts[1], dx = b[0] - a[0], dy = b[1] - a[1], l = c.len[0], nx = -dy / l, ny = dx / l, off = ((slot || 0) % SLOTS - 3.5) * 2 * Math.min(1, c.w[0] / 9);
  return { f: 0, x: a[0] + nx * off, y: a[1] + ny * off, vx: 0, vy: 0, h: headingIndex(dx / l, dy / l), lvl: 0, hb: 0, seg: 0, p: 0, s: 0, stun: 0, air: 0, boost: 0, jumps: 0, pads: 0, cuts: 0, inCut: 0, resets: 0, offFrames: 0, fin: 0, max: frames, end: 0 };   // end: 0 running, 1 finished or time is up
}
function press(r, code) {
  if (r.end) return;
  if (code === CODE.HB_DOWN) r.hb = 1; else if (code === CODE.HB_UP) r.hb = 0;
  else if (code >= CODE.STEER && code <= CODE.STEER + 20) r.lvl = code - CODE.STEER - 10;
}
const dirOf = (h, k) => { const i = Math.floor(h), fr = h - i, j = (i + 1) % N; return k ? HY[i] * (1 - fr) + HY[j] * fr : HX[i] * (1 - fr) + HX[j] * fr; };
/* Which piece of the road is the car on, and how far along the loop is it. Returns how far it is from the middle of the road, squared, and leaves half the
   road's width there in `half` and how far right of the middle the car is in `side`. A car on the shortcut counts as part-way between its two ends. */
let half = HALF, side = 0;
function locate(r, c) {
  const n = c.pts.length; let best = 1e18, bs = r.seg, bt = 0;
  for (let k = -1; k <= 2; k++) {
    const i = (r.seg + k + n) % n, a = c.pts[i], b = c.pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1];
    let t = ((r.x - a[0]) * dx + (r.y - a[1]) * dy) / (dx * dx + dy * dy); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = a[0] + dx * t - r.x, py = a[1] + dy * t - r.y, d2 = px * px + py * py;
    if (d2 < best) { best = d2; bs = i; bt = t; }
  }
  const A = c.pts[bs], B = c.pts[(bs + 1) % n], l = c.len[bs];
  half = c.w[bs] + (c.w[(bs + 1) % n] - c.w[bs]) * bt; side = ((r.y - A[1]) * (B[0] - A[0]) - (r.x - A[0]) * (B[1] - A[1])) / l;
  let p = c.cum[bs] + bt * l; const q = c.cut; let on = 0;
  if (q && best > half * half && (r.inCut || (p > q.from - 5 && p < q.to + 5))) {
    let cb = 1e18, cp = 0;
    for (let i = 0; i < q.len.length; i++) {
      const a = q.pts[i], b = q.pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1];
      let t = ((r.x - a[0]) * dx + (r.y - a[1]) * dy) / (dx * dx + dy * dy); t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = a[0] + dx * t - r.x, py = a[1] + dy * t - r.y, d2 = px * px + py * py;
      if (d2 < cb) { cb = d2; cp = (q.cum[i] + t * q.len[i]) / q.total; }
    }
    if (cb <= q.w * q.w || (r.inCut && cb < best)) { on = 1; best = cb; half = q.w; side = 99; p = q.from + cp * (q.to - q.from); bs = 0; while (bs < n - 1 && c.cum[bs + 1] <= p) bs++; }
  }
  if (on && !r.inCut) r.cuts++; r.inCut = on;
  r.seg = bs; let ds = p - r.p; if (ds < -c.total / 2) ds += c.total; else if (ds > c.total / 2) ds -= c.total;
  r.s += ds; r.p = p; return best;
}
function featAt(r, c, k) { for (let i = 0; i < c.feats.length; i++) { const e = c.feats[i]; if (e.k === k && r.p >= e.a && r.p <= e.b && Math.abs(side - e.o) <= e.h) return e; } return null; }
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  r.f++;
  if (r.stun > 0) { r.stun--; }
  else if (r.air > 0) {                                  // in the air: the nose still turns a little, the car flies on the way it was going
    r.air--; r.h += r.lvl * invAt(c, r.f) / 10 * TURN * 0.5; while (r.h < 0) r.h += N; while (r.h >= N) r.h -= N;
    r.vx *= 1 - AIR_DRAG; r.vy *= 1 - AIR_DRAG; r.x += r.vx; r.y += r.vy; locate(r, c);
  } else {
    const spd = Math.sqrt(r.vx * r.vx + r.vy * r.vy), hb = r.hb;
    const eff = r.lvl * invAt(c, r.f) / 10;
    r.h += eff * TURN * (hb ? HB_TURN : 1) * (spd >= TURN_SPEED ? 1 : spd / TURN_SPEED);
    while (r.h < 0) r.h += N; while (r.h >= N) r.h -= N;
    const d2 = locate(r, c), off = d2 > half * half, snow = !off && featAt(r, c, "snow") !== null;
    const fx = dirOf(r.h, 0), fy = dirOf(r.h, 1), a = (hb ? ACC * HB_ACC : ACC) * (r.boost > 0 ? BOOST_ACC : 1);
    r.vx += fx * a; r.vy += fy * a; if (r.boost > 0) r.boost--;
    const grip = snow ? Math.max(c.grip, SNOW_GRIP) : c.grip, lat = r.vx * -fy + r.vy * fx, g = hb ? grip * HB_GRIP : grip;
    r.vx -= -fy * lat * g; r.vy -= fx * lat * g;
    const drag = off ? OFFDRAG : snow ? SNOW_DRAG : DRAG;
    if (off) r.offFrames++;
    r.vx *= 1 - drag; r.vy *= 1 - drag; r.x += r.vx; r.y += r.vy;
    if (!off) {
      if (featAt(r, c, "boost")) { if (r.boost < BOOST - 12) r.pads++; r.boost = BOOST; }
      if (spd >= AIR_MIN && featAt(r, c, "jump")) { r.air = Math.floor(spd * AIR_K); r.jumps++; }
    }
    if (d2 > OUT * OUT) {                               // far off the road: back onto it, facing the way round, sitting still for a moment
      const n = c.pts.length, i = r.seg, a2 = c.pts[i], b2 = c.pts[(i + 1) % n], l = c.len[i];
      r.x = a2[0] + (b2[0] - a2[0]) * 0.5; r.y = a2[1] + (b2[1] - a2[1]) * 0.5; r.vx = 0; r.vy = 0; r.h = headingIndex((b2[0] - a2[0]) / l, (b2[1] - a2[1]) / l); r.stun = STUN; r.boost = 0; r.inCut = 0; r.resets++; locate(r, c);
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
  easy:   { every: 8, la0: 12, la1: 18, kh: 1.1, kv: 0.6, noise: 5, hb: 0, lag: 32, pads: 0 },
  medium: { every: 4, la0: 16, la1: 26, kh: 1.6, kv: 0.9, noise: 2, hb: 1, lag: 14, pads: 0 },
  hard:   { every: 2, la0: 18, la1: 30, kh: 2.0, kv: 1.3, noise: 0, hb: 1, lag: 3, pads: 0.8 }
};
function target(r, c, dist, pads) {                          // the point `dist` units ahead of the car along the centre line
  const n = c.pts.length; let i = r.seg, rem = dist, left = c.len[i] - Math.max(0, r.p - c.cum[i]), k = 0;
  if (left < 0) left = 0;
  while (rem > left && k < 40) { rem -= left; i = (i + 1) % n; left = c.len[i]; k++; }
  const a = c.pts[i], b = c.pts[(i + 1) % n], u = (c.len[i] - left + rem) / c.len[i];
  let o = 0; if (pads) { const s = c.cum[i] + u * c.len[i]; for (const e of c.feats) if (e.k === "boost" && s > e.a - 8 && s < e.b + 4) o = e.o * pads; }          // a hard computer lines up with the boost pads
  return [a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) / c.len[i] * o, a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) / c.len[i] * o];
}
function decide(r, c, level, mem, rng) {
  const L = LEVELS[level] || LEVELS.medium;
  if (r.end || r.stun > 0 || r.air > 0) { mem.lvl = 0; return 0; }
  if (mem.wait > 0) { mem.wait--; return 0; }
  mem.wait = L.every - 1;
  const spd = Math.sqrt(r.vx * r.vx + r.vy * r.vy), tp = target(r, c, L.la0 + L.la1 * spd, L.pads);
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

const api = { FPS, N, HX, HY, GRIP, HALF, OUT, STUN, LAPS, LOOPS, SLOTS, CUT_HALF, BOOST, AIR_MIN, CODE, LEVEL_MIN, LEVEL_MAX, FIN_BONUS, MODES, ACC, DRAG, makeCourse, pointAt, featAt, locate, invAt, warnAt, startRun, press, tick, step, advance, score, decide, botRun, headingIndex, dirOf, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.SkidSim = api;
})(typeof window !== "undefined" ? window : globalThis);
