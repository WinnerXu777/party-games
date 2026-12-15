/* Brolly Dash: the deterministic run simulation, shared by the phone (to play), the engine (to verify a run) and the computer players.
   One module, browser (window.BrollySim) and Node (module.exports). Rules for this file, because two machines must get the SAME answer:
     - no Math.random, no Date.now, no performance.now, no timers, no DOM;
     - only + - * / and Math.floor / Math.round / Math.min / Math.max / Math.abs (these give identical results everywhere).
       Never Math.sin, Math.cos, Math.pow, Math.exp or friends: engines are allowed to differ in the last digit;
     - every number that matters lives in the run state, which is plain JSON.
   A run is a fixed 60 steps per second ("frames"). A rooftop ledge is 7 columns wide; things fall from the clouds and your umbrella slides along the
   bottom. The input is a list of [frame, code] pairs: 10..34 = "slide to position code-10" (25 positions, a quarter of a column apart), and 2 = open
   the umbrella (a one second shield). The same schedule of falling things (from the seed) + the same inputs always gives the same run. */
(function (root) {
"use strict";

const FPS = 60, DT = 1 / 60;
const COLS = 7, POSITIONS = 25, X0 = 0.5, XSTEP = 0.25;      // umbrella centre goes from 0.5 to 6.5 in steps of a quarter column
const SPD = 0.15;                                            // columns per frame: 9 columns a second
const UY = 9, BAND = 0.35, HW = 0.6, CATCH_HW = 1.4;         // the umbrella line, how thick the contact band is, half-widths of the umbrella and of the open umbrella for coins
const SHIELD = 60, COOLDOWN = 300, INV = 60;                 // frames: how long the shield stays open, wait before the next one (counted from opening), flash after a hit
const LIVES = 3, COIN_POINTS = 3, LIFE_BONUS = 40;
const HAIL = 1, POT = 2, COIN = 3, KINDS = { 1: { r: 0.22, vy: 7.5 }, 2: { r: 1.0, vy: 4.2 }, 3: { r: 0.3, vy: 5 } };
const CODE = { SHIELD: 2, MOVE: 10 };
const COURSE_FRAMES = 5400;                                  // 90 s: longer than any race

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const posX = k => X0 + k * XSTEP;

/* ---------------- the schedule of falling things ---------------- */
/* spawns: { f, k, x, vy } sorted by frame f (the frame the thing appears at the top). Patterns: scatters of hail, rows of hail with one wide gap,
   flowerpots (big and slow, never two that close the ledge), and lines of coins. Everything gets faster over the first minute. The test
   "a hard computer player is never hit" is the proof that every pattern can be dodged. */
const cache = new Map();
function makeCourse(seed) {
  const hit = cache.get(seed); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x2B0771E5), sp = [], r1 = x => Math.round(x * 100) / 100;
  const add = (f, k, x, mul) => sp.push({ f: Math.round(f), k, x: r1(x), vy: r1(KINDS[k].vy * mul) });
  let t = 90, lastPot = -999;
  while (t < COURSE_FRAMES) {
    const d = Math.min(1, t / 3600), mul = 1 + 0.45 * d, roll = rng();
    if (roll < 0.40) {                                                     // scatter: a few single hailstones
      const n = 3 + Math.floor(rng() * 4);
      for (let i = 0; i < n; i++) { add(t, HAIL, 0.4 + rng() * 6.2, mul); t += 12 + Math.floor(rng() * (16 - 6 * d)); }
      t += 20;
    } else if (roll < 0.58) {                                              // a row of hail with one wide gap: be under the gap
      const gx = 1.4 + rng() * 4.2;
      for (let x = 0.4; x <= 6.61; x += 0.75) if (Math.abs(x - gx) >= 1.25) add(t, HAIL, x, mul);
      t += 70 - Math.floor(15 * d);
    } else if (roll < 0.72 && t > 480 && t - lastPot > 160) {              // flowerpots: one, or two far apart (the ledge never closes)
      const x = 1.4 + rng() * 4.2; add(t, POT, x, mul);
      if (rng() < 0.3 + 0.3 * d) { const x2 = x < 3.5 ? x + 4.2 + rng() * 0.8 : x - 4.2 - rng() * 0.8; if (x2 > 0.9 && x2 < 6.1) add(t + 20, POT, x2, mul); }
      lastPot = t; t += 150;
    } else {                                                               // a line of coins, straight or zigzag
      const x = 0.9 + rng() * 5.2, zig = rng() < 0.5, n = 4 + Math.floor(rng() * 2);
      for (let i = 0; i < n; i++) add(t + i * 11, COIN, Math.max(0.5, Math.min(6.5, x + (zig ? (i % 2 ? 0.7 : -0.7) : 0))), 1);
      t += 50;
    }
  }
  sp.sort((a, b) => a.f - b.f);
  const course = { seed, spawns: sp };
  if (cache.size > 40) cache.clear();
  cache.set(seed, course); return course;
}

/* ---------------- the run ---------------- */
function startRun(frames) {
  return { f: 0, u: 3.5, tgt: 12, sh: 0, cd: 0, inv: 0, lives: LIVES, coins: 0, hits: 0, blocked: 0, si: 0, objs: [], max: frames, end: 0 };   // end: 0 running, 1 time is up, 2 out of raincoats
}
function press(r, code) {
  if (r.end) return;
  if (code === CODE.SHIELD) { if (r.cd === 0) { r.sh = SHIELD; r.cd = COOLDOWN; } }
  else if (code >= CODE.MOVE && code < CODE.MOVE + POSITIONS) r.tgt = code - CODE.MOVE;
}
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r;
  r.f++;
  const sp = c.spawns;
  while (r.si < sp.length && sp[r.si].f <= r.f) { const s = sp[r.si++]; r.objs.push({ k: s.k, x: s.x, y: -KINDS[s.k].r, vy: s.vy }); }
  const d = posX(r.tgt) - r.u; r.u = d > SPD ? r.u + SPD : d < -SPD ? r.u - SPD : posX(r.tgt);
  if (r.sh > 0) r.sh--; if (r.cd > 0) r.cd--; if (r.inv > 0) r.inv--;
  let w = 0;
  for (let i = 0; i < r.objs.length; i++) {
    const o = r.objs[i], rad = KINDS[o.k].r; o.y += o.vy * DT;
    if (o.y - rad > UY + BAND + 0.5) continue;                                          // fell past the ledge: gone
    if (o.y + rad >= UY && o.y - rad <= UY + BAND) {                                    // in the umbrella's band
      const dx = o.x - r.u;
      if (o.k === COIN) { if (dx <= (r.sh > 0 ? CATCH_HW : HW) + rad && dx >= -((r.sh > 0 ? CATCH_HW : HW) + rad)) { r.coins++; continue; } }
      else if (dx <= HW + rad && dx >= -(HW + rad)) {
        if (r.sh > 0) { r.blocked++; continue; }                                        // the open umbrella blocks it
        if (r.inv === 0) { r.lives--; r.hits++; r.inv = INV; if (r.lives <= 0) r.end = 2; }
        continue;                                                                       // (while you are flashing it just bounces off)
      }
    }
    r.objs[w++] = o;
  }
  r.objs.length = w;
  if (!r.end && r.f >= r.max) r.end = 1;
  return r;
}
function step(r, c, code) { if (code) press(r, code); return tick(r, c); }
const score = r => Math.floor(r.f / FPS) + r.coins * COIN_POINTS + (r.end === 1 ? r.lives * LIFE_BONUS : 0);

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
/* A bot sees only its own run (what is on the screen now: nothing that has not yet appeared at the top). It tries each umbrella position on a copy of
   the run with the real physics, looking `look` frames ahead, and slides to the cheapest one: a lost raincoat costs 100, a coin earns 3.
   Levels differ in how often they look, how far ahead, how many positions they try, how much they misjudge, and whether they use the shield. */
const LEVELS = {
  easy:   { every: 16, look: 34, stepK: 2, noise: 5,   jitter: 1, skip: 0.10, shield: 0, delay: 0 },
  medium: { every: 8,  look: 60, stepK: 2, noise: 2,   jitter: 1, skip: 0.02, shield: 1, delay: 0 },
  hard:   { every: 4,  look: 84, stepK: 1, noise: 0,   jitter: 0, skip: 0,    shield: 1, delay: 6 }
};
const cloneRun = r => Object.assign({}, r, { objs: r.objs.map(o => Object.assign({}, o)) });
function lookAhead(r, c, k, shield, frames, delay) {
  const t = cloneRun(r); t.si = c.spawns.length; t.max = 1e9;                     // nothing new will appear: the bot cannot know what is coming from above the screen
  if (shield) press(t, CODE.SHIELD);
  const l0 = r.lives, c0 = r.coins; if (!delay) t.tgt = k;
  for (let i = 0; i < frames && !t.end; i++) { if (delay && i === delay) t.tgt = k; tick(t, c); }
  return (l0 - t.lives) * 100 - (t.coins - c0) * 3 + Math.abs(posX(k) - r.u) * 0.05;
}
function decide(r, c, level, mem, rng) {
  const L = LEVELS[level] || LEVELS.medium;
  if (r.end) return 0;
  if (mem.wait > 0) { mem.wait--; return 0; }
  mem.wait = L.every - 1;
  if (L.skip && rng() < L.skip) return 0;                                         // zoned out for a moment
  let best = -1, bestCost = 1e9, noshield = 1e9;
  for (let k = 0; k < POSITIONS; k += L.stepK) {
    const cost = lookAhead(r, c, k, false, L.look) + rng() * L.noise;
    if (cost < bestCost - 1e-9 || (cost < bestCost + 1e-9 && Math.abs(k - r.tgt) < Math.abs(best - r.tgt))) { bestCost = cost; best = k; }
  }
  if (bestCost >= 80 && L.delay) {                                                // every move now costs a raincoat: maybe wait for the danger to pass, then go
    let wk = -1, wd = 0, wc = bestCost;
    for (let d = L.delay; d <= 60; d += L.delay) for (let k = 0; k < POSITIONS; k += 2) { const cost = lookAhead(r, c, k, false, L.look, d); if (cost < wc - 1e-9) { wc = cost; wk = k; wd = d; } }
    if (wk >= 0 && wc < bestCost - 50) return 0;
  }
  if (L.shield && r.cd === 0 && bestCost >= 80) { const s = lookAhead(r, c, best, true, L.look); if (s < bestCost - 50) return CODE.SHIELD; }
  if (L.jitter) best = Math.max(0, Math.min(POSITIONS - 1, best + Math.round((rng() - 0.5) * 2 * L.jitter)));
  return best === r.tgt ? 0 : CODE.MOVE + best;
}
/* Play a whole run headlessly from run state r (default: a fresh run of `frames`). Returns { log, run } where log is the input list. */
function botRun(c, level, rng, frames, from) {
  const r = from ? JSON.parse(JSON.stringify(from)) : startRun(frames), log = [], mem = { wait: 0 };
  while (!r.end && r.f < r.max) { const code = decide(r, c, level, mem, rng); if (code) log.push([r.f, code]); step(r, c, code); }
  return { log, run: r };
}

const api = { FPS, DT, COLS, POSITIONS, SPD, UY, HW, CATCH_HW, SHIELD, COOLDOWN, INV, LIVES, COIN_POINTS, LIFE_BONUS, KINDS, CODE, COURSE_FRAMES, posX, makeCourse, startRun, press, tick, step, advance, score, decide, botRun, lookAhead, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.BrollySim = api;
})(typeof window !== "undefined" ? window : globalThis);
