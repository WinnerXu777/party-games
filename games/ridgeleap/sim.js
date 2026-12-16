/* Ridge Leap: the deterministic run simulation, shared by the phone (to play), the engine (to verify a run) and the computer players.
   One module, browser (window.LeapSim) and Node (module.exports). Rules for this file, because two machines must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.round / Math.min / Math.max / Math.abs (these give identical results everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit;
     - every number that matters lives in the run state, which is plain JSON.
   A run is a fixed 60 steps per second ("frames"). The runner runs to the right by itself. The only input is a list of [frame, code] pairs:
   1 = finger down, 2 = finger up. Finger down on the ground starts a hop at once; keeping the finger down for up to 15 more frames pushes the
   hop higher and so farther (a tap is a small hop, a full hold is a big one). The same course (from the seed) + the same inputs always gives the same run. */
(function (root) {
"use strict";

const FPS = 60, DT = 1 / 60;
const V0 = 6, VGAIN = 0.006, VMAX = 9;               // metres per second at the start, gained per metre run, and the cap
const G = 30, VJUMP = 5.5, BOOST = 0.33, HOLD_MAX = 15;     // a tap rises 0.5 m; a full hold rises 1.3 m and flies about 0.7 s
const BUFFER = 6;                                     // a press up to 6 frames before landing still hops on landing
const FEATHERS = 3, STUN = 36, FALL_Y = -7;           // feathers, frames you stand dazed after a fall, and how far down counts as fallen
const STAR_POINTS = 5, FEATHER_BONUS = 40, PERFECT_POINTS = 3, STREAK_CAP = 5;
const COURSE_LEN = 1000;                              // longer than anyone can run in 90 s (9 m/s * 90 s = 810 m)
const CODE = { DOWN: 1, UP: 2 };
const GAP_MIN = 1.2, EDGE_START = 0;

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const speedAt = x => Math.min(VMAX, V0 + VGAIN * Math.max(0, x));

/* How far a hop with `hold` frames of pushing flies (metres) before it comes down to a landing height `dh` above the take-off height,
   at running speed v. Used by the course maker to keep every gap crossable, and by the computer players. */
function flight(v, hold, dh) {
  let y = 0, vy = VJUMP, k = 0;
  for (; k < 400; k++) {
    if (k < hold) vy += BOOST;
    y += vy * DT; vy -= G * DT;
    if (vy < 0 && y <= dh) break;
  }
  return v * (k + 1) * DT;
}
const peak = hold => { let y = 0, vy = VJUMP, best = 0; for (let k = 0; k < 400 && !(vy < 0 && y <= 0); k++) { if (k < hold) vy += BOOST; y += vy * DT; vy -= G * DT; if (y > best) best = y; } return best; };

const heightAt = (v, hold, dist) => { let y = 0, vy = VJUMP; for (let k = 0; k < 400; k++) { if (v * k * DT >= dist) return y; if (k < hold) vy += BOOST; y += vy * DT; vy -= G * DT; } return y; };   // how high a full hop is after `dist` metres

/* ---------------- the course ---------------- */
/* isl: islands { x, w, top } sorted by x, with a gap of at least GAP_MIN between neighbours. stars: { x, y } floating (y is the height of the star centre
   above the ground line), sorted by x. Every gap is no wider than 72% of what a full hold clears at the speed you will have there, and
   every island is long enough to take off again after landing, so a perfect player can always chain hops. */
const cache = new Map();
function makeCourse(seed) {
  const hit = cache.get(seed); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x51ED270B), r1 = x => Math.round(x * 10) / 10;
  const isl = [{ x: -8, w: 18, top: 0 }], stars = [];
  const fullPeak = peak(HOLD_MAX);
  while (true) {
    const a = isl[isl.length - 1], edge = a.x + a.w;
    if (edge > COURSE_LEN) break;
    const d = Math.min(1, edge / 450), v = speedAt(edge);
    let dh = rng() < 0.4 ? 0 : r1((rng() - 0.55) * 2.4);                                     // the next island is a bit lower or higher
    dh = Math.max(-1.2, Math.min(0.9, dh)); if (a.top + dh > 2.5) dh = -Math.abs(dh); if (a.top + dh < -2.5) dh = Math.min(0.9, Math.abs(dh));
    while (dh > 0 && flight(v, HOLD_MAX, dh) < GAP_MIN + 1.2) dh = r1(dh - 0.1);               // a step up must leave room for a real hop
    const reach = flight(v, HOLD_MAX, dh), maxGap = 0.72 * reach;
    const t = (0.2 + 0.8 * d) * rng(), gap = r1(GAP_MIN + Math.max(0, maxGap - GAP_MIN) * t);
    while (dh > 0 && heightAt(v, HOLD_MAX, gap + 0.15) < dh + 0.2) dh = r1(dh - 0.1);                  // a step up must be reachable before you pass its wall
    const w = r1(3.4 + v * 0.45 + rng() * 3 * (1 - 0.5 * d)), top = r1(a.top + dh), x = r1(edge + gap);
    const hi = Math.max(a.top, top);
    if (rng() < 0.55) stars.push({ x: r1(edge + gap / 2), y: r1(hi + 0.9 + Math.min(0.7, 0.7 * gap / Math.max(1, maxGap))) });         // a star above the gap
    if (rng() < 0.25) for (let k = 0; k < 3; k++) stars.push({ x: r1(x + w * 0.3 + k * 1.1), y: r1(top + 0.55) });   // a row on the island: run through it
    isl.push({ x, w, top });
  }
  isl[isl.length - 1].w = 60;                                                                  // the last island is long, so nobody ever runs off the end
  stars.sort((p, q) => p.x - q.x);
  const course = { seed, len: COURSE_LEN, isl, stars, fullPeak };
  if (cache.size > 40) cache.clear();
  cache.set(seed, course); return course;
}

/* ---------------- the run ---------------- */
function startRun(frames) {
  return { f: 0, x: 0, y: 0, vy: 0, on: 0, last: 0, held: 0, hl: 0, buf: -99, feathers: FEATHERS, stun: 0, best: 0, stars: 0, streak: 0, bonus: 0, perfects: 0, falls: 0, ci: 0, si: 0, tk: [], max: frames, end: 0 };   // end: 0 running, 1 time is up, 2 out of feathers
}
const speed = r => speedAt(r.x);
function hop(r) { r.on = -1; r.vy = VJUMP; r.hl = HOLD_MAX; r.buf = -99; }
function press(r, code) {
  if (r.end) return;
  if (code === CODE.DOWN) { r.held = 1; if (r.stun > 0) return; if (r.on >= 0) hop(r); else r.buf = r.f; }
  else if (code === CODE.UP) { r.held = 0; r.buf = -99; }
}
function islandAt(c, r, x) {
  const isl = c.isl; while (r.ci > 0 && isl[r.ci].x > x) r.ci--; while (r.ci < isl.length - 1 && isl[r.ci].x + isl[r.ci].w < x) r.ci++;
  const i = isl[r.ci]; return x >= i.x && x <= i.x + i.w ? r.ci : -1;
}
function fall(r, c) {
  r.feathers--; r.falls++; r.streak = 0; r.held = 0; r.hl = 0; r.buf = -99;
  if (r.feathers <= 0) { r.end = 2; return; }
  const i = c.isl[r.last]; r.x = i.x + 1.2; r.y = i.top; r.vy = 0; r.on = r.last; r.stun = STUN;
  r.si = 0; while (r.si < c.stars.length && c.stars[r.si].x < r.x - 0.8) r.si++; r.tk = r.tk.filter(k => k >= r.si);
}
function land(r, c, idx) {
  const i = c.isl[idx]; r.y = i.top; r.vy = 0; r.on = idx; r.hl = 0;
  if (idx !== r.last) {
    const f = (r.x - i.x) / i.w;
    if (f >= 0.25 && f <= 0.75) { r.streak++; r.perfects++; r.bonus += Math.min(r.streak, STREAK_CAP) * PERFECT_POINTS; } else r.streak = 0;
    r.last = idx;
  }
  if (r.held && r.f - r.buf <= BUFFER) hop(r);
}
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  r.f++;
  if (r.stun > 0) r.stun--;
  else {
    const v = speed(r), py = r.y;
    r.x += v * DT;
    if (r.on >= 0) {
      const i = c.isl[r.on]; if (r.x > i.x + i.w) { r.on = -1; r.vy = 0; r.hl = 0; }          // ran off the end of the island: falling now
    } else {
      if (r.held && r.hl > 0) { r.vy += BOOST; r.hl--; }
      r.y += r.vy * DT; r.vy -= G * DT;
      const idx = islandAt(c, r, r.x);
      if (idx >= 0) {
        const top = c.isl[idx].top;
        if (py >= top - 1e-9 && r.y <= top) land(r, c, idx);
        else if (r.y < top - 1e-9) fall(r, c);                                                // ran into the side of an island
      }
      if (!r.end && r.on < 0 && r.y < FALL_Y) fall(r, c);
    }
    if (!r.end) {
      if (r.x > r.best) r.best = r.x;
      const st = c.stars;
      while (r.si < st.length && st[r.si].x < r.x - 0.8) r.si++;
      if (r.tk.length) r.tk = r.tk.filter(k => k >= r.si);
      for (let k = r.si; k < st.length && st[k].x <= r.x + 0.8; k++) {
        const s = st[k]; if (r.tk.indexOf(k) >= 0) continue;
        const dx = s.x - r.x, dy = s.y - (r.y + 0.5);
        if (dx < 0.7 && dx > -0.7 && dy < 0.9 && dy > -0.9) { r.tk.push(k); r.stars++; }
      }
    }
  }
  if (!r.end && r.f >= r.max) r.end = 1;
  return r;
}
function step(r, c, code) { if (code) press(r, code); return tick(r, c); }
const score = r => Math.floor(r.best) + r.stars * STAR_POINTS + r.bonus + (r.end === 1 ? r.feathers * FEATHER_BONUS : 0);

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
/* A bot sees only its own run and the course ahead (what a human sees). When it stands on an island it picks a hold and a take-off point that
   would land in the middle of the next island, tries the hop on a copy of the run (the real physics) and then waits for the take-off point.
   Levels differ in how well they judge the hold, how late or early they take off, and how often they simply misjudge the next island. */
const LEVELS = {
  easy:   { holdErr: 7, xErr: 1.1, aim: 0.7, blunder: 0.10 },
  medium: { holdErr: 4, xErr: 0.6, aim: 0.4, blunder: 0.03 },
  hard:   { holdErr: 0, xErr: 0.06, aim: 0.0, blunder: 0 }
};
function tryHop(r, c, hold, atX) {                    // where does a hop of `hold` frames, taken at x = atX, come down? (a copy of the run)
  const t = JSON.parse(JSON.stringify(r)); t.x = atX; t.y = c.isl[t.on].top; t.stun = 0; t.max = 1e9; t.held = 0;
  const x0 = t.x; press(t, CODE.DOWN); let k = 0;
  while (t.on < 0 && !t.end && k < 300) { if (k >= hold) t.held = 0; tick(t, c); k++; }
  return { x: t.x, ok: t.on >= 0 && t.end === 0 && t.feathers === r.feathers && t.on !== r.on, on: t.on, len: t.x - x0 };
}
function plan(r, c, L, rng) {
  const cur = c.isl[r.on], nxt = c.isl[r.on + 1]; if (!nxt) return null;
  const edge = cur.x + cur.w, centre = nxt.x + nxt.w * (0.5 + (rng() - 0.5) * L.aim), early = r.x + 0.05, late = edge - 0.15;
  let best = null;
  for (let h = 1; h <= HOLD_MAX; h++) {
    const len = tryHop(r, c, h, Math.min(late, Math.max(early, edge - 0.35))).len;
    const lo = Math.max(early + len, nxt.x + nxt.w * 0.12), hi = Math.min(late + len, nxt.x + nxt.w * 0.88); if (lo > hi) continue;
    const landing = Math.max(lo, Math.min(hi, centre)), at = landing - len;
    const t = tryHop(r, c, h, at); if (!t.ok) continue;
    const cost = Math.abs(t.x - centre) * 4 + Math.max(0, edge - 0.35 - at) * 0.1;                 // land near the middle, and take off late
    if (!best || cost < best.cost) best = { h, at, cost };
  }
  if (!best) return { h: HOLD_MAX, at: edge - 0.1, up: -1 };                                // nothing lands well: take the biggest hop from the very edge
  const blunder = rng() < L.blunder;
  const h = Math.max(1, Math.min(HOLD_MAX, best.h + Math.round((rng() - 0.5) * 2 * L.holdErr) + (blunder ? (rng() < 0.5 ? -7 : 7) : 0)));
  const at = best.at + (rng() - 0.5) * 2 * L.xErr;
  return { h, at: Math.min(edge - 0.08, Math.max(r.x, at)), up: -1 };
}
function decide(r, c, level, mem, rng) {
  const L = LEVELS[level] || LEVELS.medium;
  if (r.stun > 0 || r.end) { mem.plan = null; return 0; }
  if (r.on < 0) {                                                                   // in the air: let go when the hold has run its course
    if (mem.plan && mem.plan.up >= 0 && r.f >= mem.plan.up && r.held) { mem.plan = null; return CODE.UP; }
    if (!r.held && r.on < 0) mem.plan = null;
    return 0;
  }
  if (r.held && !mem.plan) return CODE.UP;                                           // a stray press from before: let go
  if (!mem.plan) { mem.plan = plan(r, c, L, rng); if (!mem.plan) return 0; }
  const p = mem.plan;
  if (r.x + speed(r) * DT >= p.at - 1e-9) { p.up = r.f + p.h; return CODE.DOWN; }
  return 0;
}
/* Play a whole run headlessly from run state r (default: a fresh run of `frames`). Returns { log, run } where log is the input list. */
function botRun(c, level, rng, frames, from) {
  const r = from ? JSON.parse(JSON.stringify(from)) : startRun(frames), log = [], mem = { plan: null };
  while (!r.end && r.f < r.max) { const code = decide(r, c, level, mem, rng); if (code) log.push([r.f, code]); step(r, c, code); }
  return { log, run: r };
}

const api = { FPS, DT, G, VJUMP, BOOST, HOLD_MAX, FEATHERS, STUN, FALL_Y, VMAX, V0, STAR_POINTS, FEATHER_BONUS, PERFECT_POINTS, STREAK_CAP, COURSE_LEN, CODE, GAP_MIN, EDGE_START, speedAt, flight, peak, heightAt, makeCourse, startRun, speed, press, tick, step, advance, score, decide, botRun, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.LeapSim = api;
})(typeof window !== "undefined" ? window : globalThis);
