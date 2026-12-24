/* Glowpath: the deterministic run simulation, shared by the phone (to play), the engine (to verify a run) and the computer players.
   One module, browser (window.GlowSim) and Node (module.exports). Rules for this file, because two machines must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.min / Math.max / Math.abs (these give identical results everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit;
     - every number that matters lives in the run state, which is plain JSON.
   A run is a fixed 60 steps per second ("frames"). The player's only input is a list of [frame, code] pairs
   (1 = one lane left, 2 = one lane right, 3 = jump, 4 = slide). The same course (from the seed) + the same inputs always gives the same run. */
(function (root) {
"use strict";

const FPS = 60, DT = 1 / 60, LANES = 3;
const V0 = 7.5, ACC = 0.1, VMAX = 14;                 // metres per second at the start, gained per second, and the cap
const GRAV = 26, JUMP_V = 9.2;                        // jump: 0.71 s in the air, 1.6 m high at the top
const ROCK_H = 0.7;                                   // a low stone: any jump clears it
const HIT_SLOW = 40, INV = 80, GAP_SLOW = 30;         // frames
const COURSE_LEN = 1500;                              // longer than anyone can run in 90 s (14 m/s * 90 s = 1260 m)
const SLIDE = 34, DIVE = -13;                         // frames a slide lasts; pressed in the air it drops you to the ground first
const SIDE_IN = 7;                                    // metres after the mouth of a side path in which you can step into it (or back out)
const LIVES = 3, EMBER_POINTS = 4, LIFE_BONUS = 60;
const CODE = { LEFT: 1, RIGHT: 2, JUMP: 3, SLIDE: 4 };

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------------- the course ---------------- */
/* items: stones ("rock", jump over it or change lane), pillars ("pillar", change lane), chasms ("gap", jump across it or change lane).
   low beams
   ("beam", slide under or change lane). Each is { k, lane, a, b } with a < b in metres. zones: the places the path runs through, [{ z, k }] sorted by z; each place
   has its own favourite obstacles. sides: side paths { a, b, lane } (lane -1 is left of the path, 3 is right of it): a single lane full of embers with something to jump
   or slide under every few metres; it joins the outer lane again at b. picks: embers (+10 points) and oil flasks (+1 light), { k, lane, z, h }, h = height in metres.
   Both lists are sorted by z. Every row can be passed by a lane change or a jump, and rows are at least ~0.95 s apart at the speed you will have there. */
const ZONES = [0, 125, 270, 440, 620, 820, 1030, 1250], PLACES = ["crystal", "river", "temple"];      // about every 15 seconds
const cache = new Map();
function makeCourse(seed) {
  seed = seed >>> 0;
  const hit = cache.get(seed); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x9E3779B9), pick = n => Math.floor(rng() * n);
  const items = [], picks = [], sides = [], order = PLACES.slice();
  for (let i = 2; i > 0; i--) { const j = pick(i + 1), t = order[i]; order[i] = order[j]; order[j] = t; }
  const zones = ZONES.map((q, i) => ({ z: q, k: i % 4 ? order[i % 4 - 1] : "cave" })), placeAt = q => { let k = "cave"; for (const o of zones) if (q >= o.z) k = o.k; return k; };
  let sideFrom = -1, sideLane = 3, sideRows = 0, nextSide = 5 + pick(3);
  let z = 24, row = 0;
  const PATTERNS = [   // [name, minRow, weight(d)]  d = 0..1 grows over the first ~40 rows
    ["rest", 0, d => 1.6 - d], ["rock1", 0, d => 3], ["rock2", 2, d => 1.5 + 2 * d], ["pillar1", 3, d => 2], ["pillarRock", 6, d => 0.5 + 2 * d],
    ["pillar2", 12, d => 2.5 * d], ["gap1", 2, d => 2], ["gap2", 8, d => 2 * d], ["gap3", 14, d => 1.6 * d], ["rock3", 12, d => 1.2 * d], ["pillarGap", 18, d => 1.6 * d],
    ["beam1", 1, d => 2.2], ["beam2", 5, d => 1 + d], ["beam3", 9, d => 0.6 + d], ["beamRock", 7, d => 0.8 + d], ["pillarBeam", 10, d => 0.5 + 1.5 * d]
  ];
  while (z < COURSE_LEN) {
    const d = Math.min(1, row / 40), usable = PATTERNS.filter(p => row >= p[1]);
    const like = { cave: "rock", crystal: "pillar", river: "gap", temple: "beam" }[placeAt(z)], weight = p => Math.max(0.05, p[2](d)) * (p[0].indexOf(like) >= 0 ? 2 : 1);
    let total = 0; usable.forEach(p => { total += weight(p); });
    let r = rng() * total, name = usable[0][0];
    for (const p of usable) { r -= weight(p); if (r <= 0) { name = p[0]; break; } }
    const L = pick(3), M = (L + 1 + pick(2)) % 3;                                         // two different lanes
    const gapLen = 3.2 + rng() * 1.4;
    const add = (k, lane, len) => { items.push({ k, lane, a: z, b: z + len }); return z + len; };
    let end = z;
    switch (name) {
      case "rock1": end = add("rock", L, 0.9); break;
      case "rock2": add("rock", L, 0.9); end = add("rock", M, 0.9); break;
      case "rock3": add("rock", 0, 0.9); add("rock", 1, 0.9); end = add("rock", 2, 0.9); break;
      case "pillar1": end = add("pillar", L, 1); break;
      case "pillar2": add("pillar", L, 1); end = add("pillar", M, 1); break;
      case "pillarRock": add("pillar", L, 1); end = add("rock", M, 0.9); break;
      case "gap1": end = add("gap", L, gapLen); break;
      case "gap2": add("gap", L, gapLen); end = add("gap", M, gapLen); break;
      case "gap3": add("gap", 0, gapLen); add("gap", 1, gapLen); end = add("gap", 2, gapLen); break;
      case "pillarGap": add("pillar", L, 1); end = add("gap", M, gapLen); break;
      case "beam1": end = add("beam", L, 0.8); break;
      case "beam2": add("beam", L, 0.8); end = add("beam", M, 0.8); break;
      case "beam3": add("beam", 0, 0.8); add("beam", 1, 0.8); end = add("beam", 2, 0.8); break;
      case "beamRock": add("beam", L, 0.8); end = add("rock", M, 0.9); break;
      case "pillarBeam": add("pillar", L, 1); end = add("beam", M, 0.8); break;
      default: end = z + 1;
    }
    /* embers: a floating arc over every chasm and stone you have to jump, and a trail in a lane that is free after the row */
    items.filter(it => it.a === z && (it.k === "gap" || it.k === "rock")).forEach(it => {
      const n = it.k === "gap" ? 3 : 2;
      for (let i = 0; i < n; i++) picks.push({ k: "ember", lane: it.lane, z: it.a + (it.b - it.a) * (i + 1) / (n + 1) + (it.k === "rock" ? -0.1 : 0), h: 1.3 });
    });
    const v = Math.min(VMAX, V0 + ACC * (z / 10)), spacing = Math.max(7, v * 0.95);
    const hazardLanes = items.filter(it => it.a === z).map(it => it.lane);
    const free = [0, 1, 2].filter(x => hazardLanes.indexOf(x) < 0), trail = free.length ? free[pick(free.length)] : pick(3);
    if (name === "rest" || rng() < 0.6) for (let zz = end + 1.2; zz < end + spacing - 1; zz += 2.2) picks.push({ k: "ember", lane: trail, z: zz, h: 0 });
    if (row % 11 === 7) picks.push({ k: "oil", lane: (trail + 1 + pick(2)) % 3, z: end + spacing / 2, h: 0 });
    /* a side path opens just after one row and joins again just after a later one, so both ends are clear of obstacles */
    if (sideFrom < 0 && row >= nextSide) { sideFrom = end + 1; sideLane = rng() < 0.5 ? -1 : 3; sideRows = row + 3 + pick(2); }
    else if (sideFrom >= 0 && row === sideRows) {
      const to = end + 1.5; sides.push({ a: sideFrom, b: to, lane: sideLane });
      let q = sideFrom + 9; const gapTo = () => Math.max(6.5, v * 0.85);
      for (let zz = sideFrom + 2; zz < sideFrom + 8; zz += 1.8) picks.push({ k: "ember", lane: sideLane, z: zz, h: 0 });
      while (q < to - 5) {
        const k = ["rock", "beam", "gap"][pick(3)], len = k === "rock" ? 0.9 : k === "beam" ? 0.8 : 3 + rng(), stop = q + len; if (stop > to - 2.5) break; items.push({ k, lane: sideLane, a: q, b: stop });
        for (let i = 0; i < 3; i++) if (k !== "beam") picks.push({ k: "ember", lane: sideLane, z: q + len * (i + 0.5) / 3, h: 1.3 }); else picks.push({ k: "ember", lane: sideLane, z: q + (i - 1) * 0.9, h: 0 });
        for (let zz = stop + 1.4; zz < stop + gapTo() - 1.2; zz += 1.7) picks.push({ k: "ember", lane: sideLane, z: zz, h: 0 });
        q = stop + gapTo();
      }
      if (rng() < 0.5) picks.push({ k: "oil", lane: sideLane, z: to - 1.5, h: 0 });
      sideFrom = -1; nextSide = row + 4 + pick(4);
    }
    z = end + spacing; row++;
  }
  picks.sort((p, q) => p.z - q.z); items.sort((p, q) => p.a - q.a || p.lane - q.lane);
  const course = { seed, len: COURSE_LEN, items, picks, zones, sides };
  if (cache.size > 8) cache.delete(cache.keys().next().value);
  cache.set(seed, course);
  return course;
}

/* ---------------- the run ---------------- */
function startRun(frames) {
  return { f: 0, z: 0, lane: 1, y: 0, vy: 0, lives: LIVES, embers: 0, slow: 0, inv: 0, hits: 0, ci: 0, pi: 0, tk: [], slide: 0, dive: 0, si: 0, max: frames, end: 0 };   // end: 0 running, 1 time is up, 2 the light went out
}
const speed = r => { const base = Math.min(VMAX, V0 + ACC * (r.f / FPS)); return r.slow > 0 ? base * 0.45 : base; };
const sideAt = (r, c) => { const l = c && c.sides; if (!l) return null; for (let i = 0; i < l.length; i++) if (r.z >= l[i].a && r.z < l[i].b) return l[i]; return null; };
function press(r, code, c) {
  if (r.end) return;
  if (code === CODE.LEFT || code === CODE.RIGHT) {
    const to = r.lane + (code === CODE.LEFT ? -1 : 1), p = to < 0 || to >= LANES || r.lane < 0 || r.lane >= LANES ? sideAt(r, c) : null;
    if (to >= 0 && to < LANES && r.lane >= 0 && r.lane < LANES) r.lane = to;
    else if (p && r.z < p.a + SIDE_IN && (to === p.lane || r.lane === p.lane) && to >= -1 && to <= LANES) r.lane = to;          // into a side path, or back out before its wall begins
  }
  else if (code === CODE.JUMP && r.y === 0) { r.vy = JUMP_V; r.slide = 0; }
  else if (code === CODE.SLIDE) { if (r.y === 0 && r.vy <= 0) r.slide = SLIDE; else { r.vy = DIVE; r.dive = 1; } }
}
function hurt(r) { if (r.inv > 0) return false; r.lives--; r.hits++; r.slow = HIT_SLOW; r.inv = INV; if (r.lives <= 0) r.end = 2; return true; }
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  const zp = r.z, v = speed(r);
  r.z += v * DT;
  if (r.y > 0 || r.vy > 0) { r.y += r.vy * DT; r.vy -= GRAV * DT; if (r.y <= 0) { r.y = 0; r.vy = 0; if (r.dive) { r.dive = 0; r.slide = SLIDE; } } }
  r.f++; if (r.slow > 0) r.slow--; if (r.inv > 0) r.inv--; if (r.slide > 0) r.slide--;
  if (r.lane < 0 || r.lane >= LANES) { const p = sideAt(r, c); if (!p) { r.lane = r.lane < 0 ? 0 : LANES - 1; r.si++; } }                    // the side path joins the outer lane again
  const items = c.items;
  while (r.ci < items.length && items[r.ci].b < zp - 0.01) r.ci++;
  for (let i = r.ci; i < items.length && items[i].a <= r.z; i++) {
    const it = items[i]; if (it.lane !== r.lane || it.b < zp) continue;
    if (it.k === "gap") { if (r.y <= 0 && r.z > it.a && r.z < it.b) { hurtGap(r, it); } }
    else if (r.z > it.a && zp < it.b && (it.k === "beam" ? r.slide <= 0 : r.y < (it.k === "rock" ? ROCK_H : 99))) hurt(r);
  }
  const picks = c.picks;
  while (r.pi < picks.length && picks[r.pi].z < zp - 0.7) r.pi++;
  if (r.tk.length) r.tk = r.tk.filter(i => i >= r.pi);
  for (let i = r.pi; i < picks.length && picks[i].z <= r.z + 0.6; i++) {
    const p = picks[i]; if (p.lane !== r.lane || r.tk.indexOf(i) >= 0) continue;
    if (p.h > 0.8 ? r.y > 0.45 : r.y < 1.1) { r.tk.push(i); if (p.k === "ember") r.embers++; else if (r.lives < LIVES) r.lives++; else r.embers += 3; }
  }
  if (!r.end && r.f >= r.max) r.end = 1;
  return r;
}
function hurtGap(r, it) {           // falling into a chasm costs a light (unless you are still shielded) and puts you on the far side
  hurt(r); r.z = it.b + 0.4; r.y = 0; r.vy = 0; r.slow = GAP_SLOW; r.inv = INV;
}
function step(r, c, code) { if (code) press(r, code, c); return tick(r, c); }
const score = r => Math.floor(r.z) + r.embers * EMBER_POINTS + (r.end === 1 ? r.lives * LIFE_BONUS : 0);

/* Replay a list of [frame, code] pairs from the run's current frame up to frame `upTo` (or until the run ends). log is sorted by frame;
   pairs before r.f are ignored (already applied). Mutates r. Returns r. */
function advance(r, c, log, upTo) {
  let i = 0; while (i < log.length && log[i][0] < r.f) i++;
  while (!r.end && r.f < upTo) {
    while (i < log.length && log[i][0] === r.f) { press(r, log[i][1], c); i++; }
    tick(r, c);
  }
  return r;
}

/* ---------------- computer players ---------------- */
/* Each level sees only its own run and the course ahead (the same thing a human sees on screen), looks a little way ahead, and makes
   mistakes at its own rate. rng is passed in so the whole run is reproducible from a seed in tests. */
const LEVELS = {
  easy:   { look: 0.80, blind: 0.19, jitter: 0.22, wait: 14, greed: 0.0, side: 0 },
  medium: { look: 1.10, blind: 0.09, jitter: 0.10, wait: 9,  greed: 0.6, side: 0.25 },
  hard:   { look: 1.50, blind: 0.01, jitter: 0.03, wait: 5,  greed: 1.0, side: 1 }
};
function laneCost(c, r, lane, ahead, greed, emberAhead) {
  let cost = 0; const lo = r.z + 0.4, hi = r.z + ahead;
  for (let i = r.ci; i < c.items.length && c.items[i].a <= hi; i++) { const it = c.items[i]; if (it.lane === lane && it.b >= lo) cost += it.k === "pillar" ? 1000 : it.k === "gap" ? 9 : 6; }
  if (greed > 0) for (let i = r.pi; i < c.picks.length && c.picks[i].z <= r.z + emberAhead; i++) { const p = c.picks[i]; if (p.lane === lane && p.z >= lo && p.h <= 0.8) cost -= 4 * greed; }
  return cost;
}
function unsafe(c, r, lane, v) {            // would stepping into this lane right now hurt? (looks a few frames ahead)
  const lo = r.z - 0.15, hi = r.z + v * 0.07;
  for (let i = r.ci; i < c.items.length && c.items[i].a <= hi; i++) {
    const it = c.items[i]; if (it.lane !== lane || it.b < lo) continue;
    if (it.k === "pillar" || (it.k === "rock" && r.y < 0.9) || (it.k === "gap" && r.y < 0.05) || (it.k === "beam" && r.slide < 5)) return true;
  }
  return false;
}
function decide(r, c, level, mem, rng) {
  const L = LEVELS[level] || LEVELS.medium; if (mem.wait > 0) mem.wait--;
  const v = speed(r), look = v * L.look;
  // 1) jump when the next stone or chasm in my lane is at the right distance
  if (r.y === 0 && r.slide < 8) {
    let it = null; for (let i = r.ci; i < c.items.length && c.items[i].a <= r.z + look; i++) { const x = c.items[i]; if (x.lane === r.lane && x.k !== "pillar" && x.b > r.z) { it = x; break; } }
    if (it) {
      if (mem.key !== it.a + ":" + it.lane) { mem.key = it.a + ":" + it.lane; mem.jit = (rng() * 2 - 1) * L.jitter * v; mem.blind = rng() < L.blind; }
      const len = it.b - it.a, air = v * 0.71, ideal = it.k === "gap" ? Math.max(0.15, (air - len) / 2 - 0.2) : v * 0.34;
      const dist = it.a - r.z, when = ideal + (mem.blind ? -v * 0.45 : mem.jit);
      if (it.k === "beam") { if (dist <= v * 0.28 + (mem.blind ? -v * 0.35 : mem.jit) && dist > -len) return CODE.SLIDE; }
      else if (dist <= when && dist > -len) return CODE.JUMP;
    }
  }
  // 2) in a side path there is nowhere to go; at the mouth of one, a greedy runner in the lane beside it steps in
  if (r.lane < 0 || r.lane >= LANES) return 0;
  const sp = sideAt(r, c);
  if (sp && L.side && r.z > sp.a + 0.8 && r.z < sp.a + 4 && Math.abs(sp.lane - r.lane) === 1 && r.lives > 1) { if (mem.side !== sp.a) { mem.side = sp.a; mem.go = rng() < L.side; } if (mem.go) return sp.lane < 0 ? CODE.LEFT : CODE.RIGHT; }
  // 3) move away from a pillar (or towards embers) when another lane looks better. Weaker levels notice a pillar late.
  if (mem.wait === 0) {
    let pk = -1; for (let i = r.ci; i < c.items.length && c.items[i].a <= r.z + look; i++) { const x = c.items[i]; if (x.lane === r.lane && x.k === "pillar" && x.b > r.z) { pk = i; break; } }
    if (pk !== mem.pk) { mem.pk = pk; mem.blindP = pk >= 0 && rng() < L.blind; }
    const ahead = mem.blindP ? v * 0.16 : look * 1.05;
    const costs = [0, 1, 2].map(x => laneCost(c, r, x, ahead, L.greed, v * 0.8) + (x === r.lane ? 0 : 0.5));
    let best = r.lane; for (let x = 0; x < 3; x++) if (costs[x] < costs[best] - 0.01) best = x;
    if (best !== r.lane) { const step1 = r.lane + (best > r.lane ? 1 : -1); if (unsafe(c, r, step1, v)) best = r.lane; }
    if (best !== r.lane && (costs[r.lane] >= 1000 || costs[r.lane] - costs[best] >= 3 + (1 - L.greed) * 4)) { mem.wait = L.wait; return best < r.lane ? CODE.LEFT : CODE.RIGHT; }
  }
  return 0;
}
/* Play a whole run headlessly from run state r (default: a fresh run of `frames`). Returns { log, run } where log is the input list. */
function botRun(c, level, rng, frames, from) {
  const r = from ? JSON.parse(JSON.stringify(from)) : startRun(frames), log = [], mem = { wait: 0 };
  while (!r.end && r.f < r.max) { const code = decide(r, c, level, mem, rng); if (code) log.push([r.f, code]); step(r, c, code); }
  return { log, run: r };
}

const api = { FPS, DT, LANES, CODE, VMAX, V0, ROCK_H, LIVES, EMBER_POINTS, LIFE_BONUS, COURSE_LEN, JUMP_V, GRAV, SLIDE, SIDE_IN, makeCourse, sideAt, startRun, speed, press, tick, step, advance, score, decide, botRun, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.GlowSim = api;
})(typeof window !== "undefined" ? window : globalThis);
