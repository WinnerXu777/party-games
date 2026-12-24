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
const SINK = 1, SINK_WAIT = 10, SINK_V = 1.1 / 60;     // a sinking island starts to go down a moment after you land, and stops one metre lower
const BOUNCE = 12, SHROOM_W = 3;                      // a mushroom throws you up by itself: landing on it is enough to reach the next island
const RIDE = 80, RIDE_V = 1.35, RING_R = 0.95;        // a wind ring: for 80 frames after flying through it, holding the finger down glides (35% faster) along a line of stars; letting go drops you
const PLAIN = 0, SINKER = 1, SHROOM = 2, SPRING = 3;
const SPRING_V = 17.5, SKY_UP = 4.2, GOLD = 3;         // the spring island: a perfect landing on it throws you up to the cloud path about four metres above; a gold star counts as three stars
const CODE = { DOWN: 1, UP: 2 };
const GAP_MIN = 1.2, EDGE_START = 0;

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const speedAt = x => Math.min(VMAX, V0 + VGAIN * Math.max(0, x));

/* How far a hop with `hold` frames of pushing flies (metres) before it comes down to a landing height `dh` above the take-off height,
   at running speed v. Used by the course maker to keep every gap crossable, and by the computer players. */
function flight(v, hold, dh, v0) {
  let y = 0, vy = v0 || VJUMP, k = 0;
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
   every island is long enough to take off again after landing, so a perfect player can always chain hops.
   Some islands have a kind `k`: 1 sinks once you land on it (the next one is lower and the gap allows for it), 2 is a mushroom that throws you up
   (short, but a bounce from anywhere on it lands on the next island), 3 has a spring in the middle: a perfect landing (and only that) throws you up to the
   cloud path. hi: the clouds { x, w, top, s (which path), end (true for the last of a path) }, each with a perfect middle and gold stars { x, y, n: 3 }.
   You can only come down on a cloud from above, and missing one costs no feather: see the puff in tick(). winds: { x, y, lane } rings over a gap; `lane` is the height of the glide. */
const cache = new Map();
function makeCourse(seed) {
  const hit = cache.get(seed); if (hit) return hit;
  const rng = mulberry32(seed ^ 0x51ED270B), r1 = x => Math.round(x * 10) / 10;
  const isl = [{ x: -8, w: 18, top: 0 }], stars = [], winds = [];
  const fullPeak = peak(HOLD_MAX);
  while (true) {
    const a = isl[isl.length - 1], edge = a.x + a.w;
    if (edge > COURSE_LEN) break;
    const d = Math.min(1, edge / 450), v = speedAt(edge);
    let dh = rng() < 0.4 ? 0 : r1((rng() - 0.55) * 2.4);                                     // the next island is a bit lower or higher
    dh = Math.max(-1.2, Math.min(0.9, dh)); if (a.top + dh > 2.5) dh = -Math.abs(dh); if (a.top + dh < -2.5) dh = Math.min(0.9, Math.abs(dh));
    const from = a.k || PLAIN; if (from === SINKER) dh = -Math.max(0.3, Math.min(1.1, Math.abs(dh)));
    while (dh > 0 && flight(v, HOLD_MAX, dh) < GAP_MIN + 1.2) dh = r1(dh - 0.1);               // a step up must leave room for a real hop
    const eff = from === SINKER ? dh + SINK : dh, reach = flight(v, HOLD_MAX, eff), maxGap = 0.72 * reach;
    const t = (0.2 + 0.8 * d) * rng(), roomy = r1(GAP_MIN + Math.max(0, maxGap - GAP_MIN) * t), gap = from === SHROOM ? Math.max(GAP_MIN, Math.min(r1(maxGap - 0.05), r1(flight(v, 0, dh, BOUNCE) - a.w - 0.4 - rng() * 0.6))) : roomy;
    while (from === PLAIN && dh > 0 && heightAt(v, HOLD_MAX, gap + 0.15) < dh + 0.2) dh = r1(dh - 0.1);
    while (from === SINKER && heightAt(v, HOLD_MAX, gap + 0.15) < dh + SINK + 0.2) dh = r1(dh - 0.1);                  // a step up must be reachable before you pass its wall
    const kd = edge > 40 && from === PLAIN ? rng() : 1, k = kd < 0.2 && a.top + dh > -1.2 ? SINKER : kd >= 0.2 && kd < 0.4 && dh > -0.5 ? SHROOM : PLAIN;
    const w = k === SHROOM ? SHROOM_W : r1(3.4 + v * 0.45 + rng() * 3 * (1 - 0.5 * d)), top = r1(a.top + dh), x = r1(edge + gap);
    const hi = Math.max(a.top, top);
    if (rng() < 0.55) stars.push({ x: r1(edge + gap / 2), y: r1(hi + 0.9 + Math.min(0.7, 0.7 * gap / Math.max(1, maxGap))) });         // a star above the gap
    if (k !== SHROOM && rng() < 0.25) for (let k = 0; k < 3; k++) stars.push({ x: r1(x + w * 0.3 + k * 1.1), y: r1(top + 0.55) });   // a row on the island: run through it
    isl.push(k ? { x, w, top, k } : { x, w, top });
  }
  isl[isl.length - 1].w = 60; delete isl[isl.length - 1].k;                                                                 // the last island is long, so nobody ever runs off the end
  /* wind rings: every 70 to 130 m, over a gap between two plain islands; the glide line runs above everything it passes, with stars along it */
  for (let i = 3, next = 55 + rng() * 40; i < isl.length - 1; i++) {
    const a = isl[i - 1], b = isl[i], x = r1((a.x + a.w + b.x) / 2); if (x < next || a.k || b.x - a.x - a.w < 1.6) continue;
    let hi = Math.max(a.top, b.top); for (let q = i; q < isl.length && isl[q].x < x + 18; q++) hi = Math.max(hi, isl[q].top);
    const y = r1(Math.max(a.top + 1.35, b.top + 0.9)), lane = r1(Math.max(hi + 1, y - 0.5)); winds.push({ x, y, lane });
    for (let q = stars.length - 1; q >= 0; q--) if (stars[q].x > x - 1.5 && stars[q].x < x + 1.5) stars.splice(q, 1);
    for (let q = 0; q < 5; q++) stars.push({ x: r1(x + 3.4 + q * 1.9), y: r1(lane + 0.5) });
    next = x + 70 + rng() * 60;
  }
  /* the cloud paths: every 80 to 130 m, from the middle of a plain island, never where a wind ring wants you */
  const hi = [], sky = mulberry32(seed ^ 0x2C10D5);
  for (let i = 3, next = 40 + sky() * 30, s = 0; i < isl.length - 8; i++) {
    const a = isl[i], v = speedAt(a.x + a.w / 2); if (a.x < next || a.k || a.w < 5) continue;
    if (winds.some(w => w.x > a.x - 26 && w.x < a.x + 62)) continue;
    let hiest = a.top; for (let q = i; q < isl.length && isl[q].x < a.x + 58; q++) hiest = Math.max(hiest, isl[q].top);
    if (hiest > a.top + 1.5) continue;                                                        // room for a full hop under the clouds
    const base = r1(Math.min(a.top + SKY_UP + 0.4, Math.max(hiest + 3.2, a.top + SKY_UP - 0.4))), fl = flight(v, 0, base - a.top, SPRING_V);
    let x = r1(a.x + a.w * 0.25 + fl - 0.8), w = r1(a.w * 0.5 + 3.4), top = base; const n = 4 + Math.floor(sky() * 2); a.k = SPRING;
    for (let q = 0; q < n; q++) {
      hi.push(q === n - 1 ? { x, w, top, s, end: true } : { x, w, top, s });
      stars.push({ x: r1(x + w * 0.5), y: r1(top + 0.6), n: GOLD }); if (q === n - 1) break;
      const u = speedAt(x + w), dh = r1((sky() - 0.5) * 1.2), nt = r1(Math.max(base - 0.4, Math.min(base + 0.6, top + dh))), gap = r1(GAP_MIN + (0.66 * flight(u, HOLD_MAX, nt - top) - GAP_MIN) * (0.35 + 0.65 * sky()));
      stars.push({ x: r1(x + w + gap / 2), y: r1(Math.max(top, nt) + 1.2), n: GOLD });
      x = r1(x + w + gap); w = r1(3.2 + u * 0.4 + sky() * 1.5); top = nt;
    }
    s++; next = x + w + 45 + sky() * 45;
  }
  stars.sort((p, q) => p.x - q.x);
  const course = { seed, len: COURSE_LEN, isl, stars, winds, hi, fullPeak };
  if (cache.size > 40) cache.clear();
  cache.set(seed, course); return course;
}

/* ---------------- the run ---------------- */
function startRun(frames) {
  return { f: 0, x: 0, y: 0, vy: 0, on: 0, last: 0, held: 0, hl: 0, buf: -99, feathers: FEATHERS, stun: 0, best: 0, stars: 0, streak: 0, bonus: 0, perfects: 0, falls: 0, ci: 0, si: 0, tk: [], sk: 0, wi: 0, ride: 0, lane: 0, rides: 0, bounces: 0, up: 0, hi: -1, lh: -1, hc: 0, skies: 0, puffs: 0, max: frames, end: 0 };   // end: 0 running, 1 time is up, 2 out of feathers. up: 1 from the spring until you are down again, hi: the cloud you stand on, lh: the last one you landed on
}
const gliding = r => r.ride > 0 && r.held === 1 && r.on < 0;
const speed = r => speedAt(r.x) * (gliding(r) ? RIDE_V : 1);
/* how far down island idx is for this run right now: only the one you last landed on moves (those behind you have gone all the way) */
const topOf = (r, c, idx) => { const i = c.isl[idx]; return i.k === SINKER && idx <= r.last ? i.top - (idx < r.last ? SINK : Math.max(0, Math.min(SINK, (r.sk - SINK_WAIT) * SINK_V))) : i.top; };
function bounce(r) { r.on = -1; r.vy = BOUNCE; r.hl = 0; r.buf = -99; r.bounces++; }
const grounded = r => r.on >= 0 || r.hi >= 0;
function hop(r) { r.on = r.hi = -1; r.vy = VJUMP; r.hl = HOLD_MAX; r.buf = -99; }
function press(r, code) {
  if (r.end) return;
  if (code === CODE.DOWN) { r.held = 1; if (r.stun > 0) return; if (r.on >= 0 || r.hi >= 0) hop(r); else r.buf = r.f; }
  else if (code === CODE.UP) { r.held = 0; r.buf = -99; }
}
function islandAt(c, r, x) {
  const isl = c.isl; while (r.ci > 0 && isl[r.ci].x > x) r.ci--; while (r.ci < isl.length - 1 && isl[r.ci].x + isl[r.ci].w < x) r.ci++;
  const i = isl[r.ci]; return x >= i.x && x <= i.x + i.w ? r.ci : -1;
}
function fall(r, c) {
  r.feathers--; r.falls++; r.streak = 0; r.held = 0; r.hl = 0; r.buf = -99;
  if (r.feathers <= 0) { r.end = 2; return; }
  const i = c.isl[r.last]; r.sk = 0; r.ride = 0; r.up = 0; r.hi = r.lh = -1; r.x = i.x + 1.2; r.y = i.top; r.vy = 0; r.on = r.last; r.stun = STUN;
  r.si = 0; while (r.si < c.stars.length && c.stars[r.si].x < r.x - 0.8) r.si++; r.tk = r.tk.filter(k => k >= r.si);
  const w = c.winds || []; r.wi = 0; while (r.wi < w.length && w[r.wi].x < r.x) r.wi++;
}
/* a perfect landing is one in the middle half; perfects in a row are worth more and more */
function middle(r, i) { const f = (r.x - i.x) / i.w, yes = f >= 0.25 && f <= 0.75; if (yes) { r.streak++; r.perfects++; r.bonus += Math.min(r.streak, STREAK_CAP) * PERFECT_POINTS; } else r.streak = 0; return yes; }
function landHi(r, c, k) { const i = c.hi[k]; r.y = i.top; r.vy = 0; r.hi = k; r.hl = 0; if (k !== r.lh) { middle(r, i); r.lh = k; } if (r.held && r.f - r.buf <= BUFFER) hop(r); }
/* the cloud at x, if any (r.hc only moves forward while you are up) */
function cloudAt(c, r, x) { const h = c.hi || []; while (r.hc > 0 && r.hc < h.length && h[r.hc].x > x) r.hc--; while (r.hc < h.length && h[r.hc].x + h[r.hc].w < x) r.hc++; return r.hc < h.length && x >= h[r.hc].x ? r.hc : -1; }
const puff = (r, y) => { r.y = y + 0.1; bounce(r); r.puffs++; };
function land(r, c, idx) {
  const i = c.isl[idx]; r.y = topOf(r, c, idx); r.vy = 0; r.on = idx; r.hl = 0; r.ride = 0; r.up = 0; let spring = false;
  if (idx !== r.last) { spring = middle(r, i) && i.k === SPRING; r.last = idx; r.sk = 0; }
  if (i.k === SHROOM) { bounce(r); return; }
  if (spring) { bounce(r); r.vy = SPRING_V; r.up = 1; r.lh = -1; r.skies++; return; }
  if (r.held && r.f - r.buf <= BUFFER) hop(r);
}
/* One 1/60 s step. Mutates r (callers that must not mutate pass a copy). */
function tick(r, c) {
  if (r.end) return r; if (r.hi === undefined) { r.hi = r.lh = -1; r.up = r.hc = r.skies = r.puffs = 0; }       // a run saved before there were clouds
  r.f++;
  if (r.stun > 0) { r.stun--; if (r.stun === 0 && c.isl[r.on].k === SHROOM) bounce(r); }
  else {
    const v = speed(r), py = r.y, px = r.x;
    r.x += v * DT; r.sk++;
    if (r.on >= 0) {
      const i = c.isl[r.on]; if (r.x > i.x + i.w) { r.on = -1; r.vy = 0; r.hl = 0; }          // ran off the end of the island: falling now
      else r.y = topOf(r, c, r.on);
    } else if (r.hi >= 0) {                                                                 // running along a cloud
      const i = c.hi[r.hi]; if (r.x > i.x + i.w) { r.hi = -1; r.vy = 0; r.hl = 0; } else r.y = i.top;
    } else if (gliding(r)) {                                                                // riding the wind: ease onto the glide line, no gravity
      r.vy = Math.max(-5, Math.min(5, (r.lane - r.y) * 5)); r.y += r.vy * DT; r.ride--; r.hl = 0; if (r.ride === 0) r.vy = 0;
      const idx = islandAt(c, r, r.x); if (idx >= 0 && r.y < topOf(r, c, idx) - 1e-9) fall(r, c);
    } else {
      if (r.ride > 0) r.ride--;
      if (r.held && r.hl > 0) { r.vy += BOOST; r.hl--; }
      r.y += r.vy * DT; r.vy -= G * DT;
      const cl = r.up && r.vy < 0 ? cloudAt(c, r, r.x) : -1; if (cl >= 0 && py >= c.hi[cl].top - 1e-9 && r.y <= c.hi[cl].top) landHi(r, c, cl);
      const idx = r.hi >= 0 ? -1 : islandAt(c, r, r.x);
      if (r.up && r.hi < 0 && idx < 0 && r.vy < 0) {                                         // coming down from the clouds over a gap: a puff of cloud throws you up again until you stand on something, so the high path never costs a feather
        const q = c.isl[r.ci].x > r.x && r.ci > 0 ? r.ci - 1 : r.ci, lip = Math.max(topOf(r, c, q), c.isl[q + 1] ? topOf(r, c, q + 1) : -99); if (r.y <= lip + 0.1) puff(r, lip);
      }
      if (idx >= 0) {
        const top = topOf(r, c, idx);
        if (py >= top - 1e-9 && r.y <= top) land(r, c, idx);
        else if (r.y < top - 1e-9) { if (r.up) puff(r, top); else fall(r, c); }                 // ran into the side of an island
      }
      if (!r.end && r.on < 0 && r.hi < 0 && r.y < FALL_Y) fall(r, c);
    }
    const wl = c.winds || [];
    if (!r.end && r.stun === 0) while (r.wi < wl.length && wl[r.wi].x <= r.x) { const w = wl[r.wi++], dy = w.y - (r.y + 0.5); if (w.x > px && r.on < 0 && dy < RING_R && dy > -RING_R) { r.ride = RIDE; r.lane = w.lane; r.rides++; } }
    if (!r.end) {
      if (r.x > r.best) r.best = r.x;
      const st = c.stars;
      while (r.si < st.length && st[r.si].x < r.x - 0.8) r.si++;
      if (r.tk.length) r.tk = r.tk.filter(k => k >= r.si);
      for (let k = r.si; k < st.length && st[k].x <= r.x + 0.8; k++) {
        const s = st[k]; if (r.tk.indexOf(k) >= 0) continue;
        const dx = s.x - r.x, dy = s.y - (r.y + 0.5);
        if (dx < 0.7 && dx > -0.7 && dy < 0.9 && dy > -0.9) { r.tk.push(k); r.stars += s.n || 1; }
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
  easy:   { holdErr: 7, xErr: 1.1, aim: 0.7, blunder: 0.10, ride: 0 },
  medium: { holdErr: 4, xErr: 0.6, aim: 0.4, blunder: 0.03, ride: 45 },
  hard:   { holdErr: 0, xErr: 0.06, aim: 0.0, blunder: 0, ride: 30 }
};
function tryHop(r, c, hold, atX) {                    // where does a hop of `hold` frames, taken at x = atX, come down? (a copy of the run)
  const t = JSON.parse(JSON.stringify(r)); t.x = atX; t.y = r.hi >= 0 ? c.hi[r.hi].top : topOf(r, c, t.on); t.stun = 0; t.max = 1e9; t.held = 0;
  const x0 = t.x; press(t, CODE.DOWN); let k = 0;
  while (t.on < 0 && t.hi < 0 && t.last === r.last && !t.end && t.feathers === r.feathers && t.puffs === r.puffs && k < 300) { t.ride = 0; if (k >= hold) t.held = 0; tick(t, c); k++; }
  return { x: t.x, ok: t.end === 0 && t.feathers === r.feathers && (r.hi >= 0 ? t.hi > r.hi : t.last !== r.last), on: t.last, len: t.x - x0 };
}
/* riding the wind: would letting go now land well? (mid: in the middle half) */
function dropNow(r, c) {
  const t = JSON.parse(JSON.stringify(r)); t.held = 0; t.ride = 0; t.max = 1e9; let k = 0; while (t.on < 0 && t.last === r.last && !t.end && t.feathers === r.feathers && k++ < 200) tick(t, c);
  return t.last !== r.last && t.feathers === r.feathers && !t.end ? (t.perfects > r.perfects ? 2 : 1) : 0;
}
function plan(r, c, L, rng) {
  const hi = r.hi >= 0, cur = hi ? c.hi[r.hi] : c.isl[r.on], nxt = hi ? (cur.end ? null : c.hi[r.hi + 1]) : c.isl[r.on + 1]; if (!nxt) return hi ? { h: 1, at: 1e9, up: -1 } : null;      // the last cloud: just run off its end
  const edge = cur.x + cur.w, centre = nxt.x + nxt.w * (0.5 + (rng() - 0.5) * L.aim), early = r.x + 0.05, late = edge - 0.15;
  let best = null;
  for (let h = 1; h <= HOLD_MAX; h++) {
    const t0 = tryHop(r, c, h, Math.min(late, Math.max(early, edge - 0.35))), len = t0.ok ? t0.len : flight(speed(r), h, nxt.top - cur.top + (cur.k === SINKER ? SINK : 0));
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
  if (r.on < 0 && r.ride > 0 && L.ride) {                                          // through a ring: hold on, and let go when there is a good island underneath
    if (!r.held) return r.ride > L.ride + 5 && dropNow(r, c) !== 2 ? CODE.DOWN : 0;
    mem.plan = null; if (r.ride > L.ride) return 0; const q = dropNow(r, c); return q === 2 || (q && r.ride < 12) ? CODE.UP : 0;
  }
  if (!grounded(r)) {                                                               // in the air: let go when the hold has run its course
    if (mem.plan && mem.plan.up >= 0 && r.f >= mem.plan.up && r.held) { mem.plan = null; return CODE.UP; }
    if (!r.held) mem.plan = null;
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

const api = { FPS, DT, G, VJUMP, BOOST, HOLD_MAX, FEATHERS, STUN, FALL_Y, VMAX, V0, STAR_POINTS, FEATHER_BONUS, PERFECT_POINTS, STREAK_CAP, SINK, BOUNCE, RIDE, RING_R, PLAIN, SINKER, SHROOM, SPRING, SPRING_V, GOLD, grounded, topOf, gliding, COURSE_LEN, CODE, GAP_MIN, EDGE_START, speedAt, flight, peak, heightAt, makeCourse, startRun, speed, press, tick, step, advance, score, decide, botRun, LEVELS, mulberry32 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
root.LeapSim = api;
})(typeof window !== "undefined" ? window : globalThis);
