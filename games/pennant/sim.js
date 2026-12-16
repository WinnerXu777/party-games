/* Pennant Dash: the deterministic run simulation, shared by the phone (to play), the engine (to verify a run) and the computer players.
   One module, browser (window.PennantSim) and Node (module.exports). Rules for this file, because two machines must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.round / Math.min / Math.max / Math.abs (these give identical results everywhere);
     - every number that matters lives in the run state, which is plain JSON.
   A run is a fixed 60 steps per second ("frames"). The footstep drum is a list of beat frames made from the seed (about 110 to 140 beats a minute,
   and the drummer changes tempo twice in a race). The only input is a tap: [frame, 1]. A tap within 5 frames (83 ms) of the next beat is PERFECT, within
   10 frames (167 ms) it is GOOD, and anything else is a stray tap. Some beats are hurdles: the tap on a hurdle beat is the jump. A beat nobody tapped
   in time is a miss, and a missed hurdle is a clip. The beat is derived from the frame counter and never from a clock or from audio: sound is only
   decoration, so a phone with a slow speaker loses nothing. Same course + same taps = the same run, on every machine. */
(function (root) {
"use strict";

const FPS = 60;
const PERFECT = 5, GOOD = 10;                // frames either side of a beat
const STUN = 30;                             // frames of half speed after clipping a hurdle
const FIRST_BEAT = 72;                       // the drum starts 1.2 s after the whistle
const CODE = { TAP: 1 };
const COURSE_FRAMES = 5400;                  // 90 s: longer than any race
const Q_START = 0.3;
const STREAK_BONUS = 5;                      // points for every fifth perfect in a row

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------------- the course: a drum and a row of hurdles ---------------- */
const cache = new Map();
/* beats: frame of every beat; hurdle[k]: true when beat k is a hurdle; bp[k]: frames from beat k to beat k+1; tempo: [{k, bp}] where the drum changes. */
function makeCourse(seed) {
  seed = seed >>> 0; const hit = cache.get(seed); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x9E17A55), tempo = [], beats = [], bp = [], hurdle = [];
  let cur = 27 + Math.floor(rng() * 8), nextChange = 0;                       // 27..34 frames a beat = 133 to 106 beats a minute
  for (let k = 0; k < 400; k++) {
    if (k === nextChange) {
      if (k) { const step = 2 + Math.floor(rng() * 3); cur = Math.max(25, Math.min(36, cur + (rng() < 0.5 ? -step : step))); }
      tempo.push({ k, bp: cur }); nextChange = k + 20 + Math.floor(rng() * 10);
    }
    bp.push(cur);
  }
  let f = FIRST_BEAT; for (let k = 0; k < 400 && f < COURSE_FRAMES + 40; k++) { beats.push(f); f += bp[k]; }
  const gaps = [2, 3, 3, 3, 4, 4, 4, 5, 5, 6];
  for (let k = 0; k < beats.length; k++) hurdle.push(false);
  let k = 6 + Math.floor(rng() * 2); while (k < beats.length) { hurdle[k] = true; k += gaps[Math.floor(rng() * gaps.length)]; }
  const course = { seed, beats, bp, tempo, hurdle };
  if (cache.size > 30) cache.clear();
  cache.set(seed, course); return course;
}

/* ---------------- the run ---------------- */
function startRun(frames) {
  return { f: 0, dist: 0, q: Q_START, stun: 0, streak: 0, bonus: 0, next: 0, perfect: 0, good: 0, miss: 0, clip: 0, extra: 0, jump: -99, clipF: -99, hitF: -99, hitD: 0, hitK: 0, hitB: 0, end: 0, max: frames };
}
/* metres a second: rhythm quality q (0 to 1) smoothed over the last few beats; squared, so precision is worth a lot */
const speed = r => (3 + 10 * r.q * r.q) * (r.stun > 0 ? 0.5 : 1);
function press(r, c, code) {
  if (r.end || code !== CODE.TAP) return;
  const k = r.next, b = c.beats[k];
  if (b !== undefined && r.f >= b - GOOD && r.f <= b + GOOD) {
    const d = r.f - b, perfect = Math.abs(d) <= PERFECT;
    r.q += ((perfect ? 1 : 0.3) - r.q) * 0.25;
    if (perfect) { r.perfect++; r.streak++; if (r.streak % 5 === 0) r.bonus += STREAK_BONUS; } else { r.good++; r.streak = 0; }
    if (c.hurdle[k]) r.jump = r.f;
    r.hitF = r.f; r.hitD = d; r.hitK = perfect ? 2 : 1; r.hitB = k; r.next++;
  } else {                                   // a tap that is nowhere near the next beat, or a second tap for a beat already taken
    r.extra++; r.q *= 0.9; r.streak = 0; r.hitF = r.f; r.hitD = 0; r.hitK = -1; r.hitB = k;
  }
}
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  r.f++;
  while (c.beats[r.next] !== undefined && c.beats[r.next] + GOOD < r.f) {    // the beat has gone by with no tap
    const k = r.next; r.miss++; r.q -= r.q * 0.25; r.streak = 0; r.hitF = r.f; r.hitD = 0; r.hitK = 0; r.hitB = k;
    if (c.hurdle[k]) { r.clip++; r.q *= 0.5; r.stun = STUN; r.clipF = r.f; }
    r.next++;
  }
  r.dist += speed(r) / FPS; if (r.stun > 0) r.stun--;
  if (r.f >= r.max) r.end = 1;
  return r;
}
function step(r, c, code) { if (code) press(r, c, code); return tick(r, c); }
const score = r => Math.floor(r.dist) + r.bonus;

/* Replay a list of [frame, code] pairs from the run's current frame up to frame `upTo` (or until the run ends). log is sorted by frame;
   pairs before r.f are ignored (already applied). Mutates r. Returns r. */
function advance(r, c, log, upTo) {
  let i = 0; while (i < log.length && log[i][0] < r.f) i++;
  while (!r.end && r.f < upTo) {
    while (i < log.length && log[i][0] === r.f) { press(r, c, log[i][1]); i++; }
    tick(r, c);
  }
  return r;
}

/* ---------------- computer players ---------------- */
/* A bot reads the drum like a person reads the metronome: it plans a tap for every beat, a little early or late (the level decides how much),
   sometimes forgets one, and then plays the plan through the real simulation. */
const LEVELS = {
  easy:   { sigma: 5.2, skip: 0.06, bias: 2 },
  medium: { sigma: 3, skip: 0.02, bias: 0 },
  hard:   { sigma: 1.3, skip: 0, bias: 0 }
};
function botRun(c, level, rng, frames, from) {
  const L = LEVELS[level] || LEVELS.medium, r = from ? JSON.parse(JSON.stringify(from)) : startRun(frames), log = [];
  let last = r.f - 1, plan = [];
  for (let k = r.next; k < c.beats.length && c.beats[k] - GOOD < frames; k++) {
    if (L.skip && rng() < L.skip) continue;
    let t = c.beats[k] + Math.round(L.bias + L.sigma * (rng() + rng() + rng() - 1.5) * 2);
    t = Math.max(t, last + 1, r.f); if (t >= frames) break; plan.push(t); last = t;
  }
  let i = 0;
  while (!r.end) { while (i < plan.length && plan[i] === r.f) { log.push([r.f, CODE.TAP]); press(r, c, CODE.TAP); i++; } tick(r, c); }
  return { log, run: r };
}

const api = { FPS, PERFECT, GOOD, STUN, FIRST_BEAT, CODE, COURSE_FRAMES, Q_START, STREAK_BONUS, LEVELS, mulberry32, makeCourse, startRun, speed, press, tick, step, advance, score, botRun };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.PennantSim = api;
})(typeof window !== "undefined" ? window : globalThis);
