/* Bullseye Breeze: the tiny deterministic shooting maths, shared by the phone (to draw the swaying sight and the moving targets), the engine (the truth) and
   the computer players. Browser (window.BreezeSim) and Node (module.exports). No Math.random, no Date.now, no trig, no square roots: only + - * / and Math.floor / round / abs / min / max.
   Units: the target is centred on (0, 0) when it stands still, x to the right, y DOWN. Time is counted in ticks, 30 a second.
   A shot is { x, y, style, at, held }: x, y is where the archer holds the bow, `at` is the tick of the release since the round appeared (the targets move with it)
   and `held` is how long the string was held (the breathing moves the sight with it).
     sight   = hold + sway(held)              the breath lifts the sight, the hands tremble, tired arms double both
     landing = sight + wind + shake - target  the target is taken where it will be when the arrow gets there */
(function (root) {
"use strict";

const HZ = 30, CLOCK = 2640, HOLD_MAX = 300, TIRED = 150;                          // every target repeats after CLOCK ticks; the arrow leaves by itself after HOLD_MAX
const RANGES = [20, 30, 40], WOBBLE = 2, AIM_MAX = 60, WIND = 6, BREATH = 96;
const KINDS = ["ring", "swing", "balloons", "apple", "cart"];
const RINGS = [[4, 10], [8, 8], [14, 6], [22, 4], [32, 2], [44, 1]];                // [radius on a full-size target, points]
const SIZES = { 20: 12, 30: 10, 40: 8 };                                           // tenths of full size: a far target looks smaller
const BALLOONS = [{ x: -31, y: 12, r: 14, range: 20, pts: 4 }, { x: 3, y: -16, r: 10, range: 30, pts: 7 }, { x: 31, y: 4, r: 6, range: 40, pts: 10 }];
const APPLE = { r: 8, core: 5, barrel: [-17, 9, 17, 50] };                          // apple radius, its middle, the barrel under it (left, top, right, bottom)

const tenth = v => Math.round(v * 10) / 10 + 0;
const mod = (a, n) => a - Math.floor(a / n) * n;
function wave(t, period) { const u = 2 * mod(t, period) / period - 1; return 4 * u * (1 - Math.abs(u)); }          // a smooth -1..1 wave without a sine
const ramp = k => k * k * (3 - 2 * k);

/* ---- the archer: breathe in, breathe out, then a short still moment. Bold breathes twice as fast. ---- */
function breath(held, ph, style) {
  const n = mod(held * (style === "bold" ? 2 : 1) + ph, BREATH) / BREATH;
  if (n < 0.38) return { part: "in", lift: ramp(n / 0.38) };
  if (n < 0.7) return { part: "out", lift: 1 - ramp((n - 0.38) / 0.32) };
  return { part: "still", lift: 0 };
}
const tired = held => 1 + Math.max(0, Math.min(HOLD_MAX, held) - TIRED) / TIRED;
function sway(held, ph, style) {
  const b = breath(held, ph, style), k = tired(held), n = held * (style === "bold" ? 2 : 1) + ph * 7, a = (0.9 + 2.7 * Math.min(1, b.lift * 3)) * k;
  return { x: tenth(a * (0.7 * wave(n, 53) + 0.3 * wave(n, 23))), y: tenth(a * 0.6 * wave(n, 37) - 13 * b.lift * k) };
}
function calmTick(ph, style, from) {                                               // the middle of the first still moment from `from` on
  for (let h = from || 0; h <= HOLD_MAX; h++) if (breath(h, ph, style).part === "still" && breath(h + (style === "bold" ? 5 : 10), ph, style).part === "still") return h + (style === "bold" ? 4 : 8);
  return HOLD_MAX;
}

/* ---- the targets ---- */
function targetAt(round, at) {                                                     // where the middle of the target is at a tick
  const t = at + round.ph;
  if (round.kind === "swing") { const x = 25 * wave(t, 132); return { x, y: -x * x / 90 }; }
  if (round.kind === "cart") { const u = mod(t, 240) / 120; return { x: -34 + 68 * (u < 1 ? u : 2 - u), y: 0 }; }
  if (round.kind === "balloons") return { x: 2 * wave(t, 120), y: 3 * wave(t, 110) };
  return { x: 0, y: 0 };
}
const balloons = round => BALLOONS.map(b => ({ x: round.flip ? -b.x : b.x, y: b.y, r: b.r, range: b.range, pts: b.pts }));
const push = (range, wind) => wind.wx * range / 10;                                // sideways, in units
const flight = range => range * 0.4;                                               // ticks in the air
const cancel = (range, wind) => ({ x: -push(range, wind) + 0, y: 0 });             // the sight that exactly cancels the wind on a still target
function ringPoints(x, y, size) {
  const d2 = (x * x + y * y) * 100;
  for (const r of RINGS) { const q = r[0] * size; if (d2 <= q * q) return r[1]; }
  return 0;
}
const styled = (pts, style) => style === "bold" ? Math.floor(pts * 3 / 2) : pts;

/* one arrow. Returns where it was aimed (ax, ay) and where it landed (lx, ly), both measured from the middle of the target at that moment. */
function shoot(round, shot, shake, ph) {
  const s = sway(shot.held, ph, shot.style), sx = shot.x + s.x, sy = shot.y + s.y, still = breath(shot.held, ph, shot.style).part === "still";
  const at = range => { const t = targetAt(round, shot.at + flight(range)), ax = sx - t.x, ay = sy - t.y; return { ax: tenth(ax), ay: tenth(ay), lx: tenth(ax + push(range, round) + shake[0]), ly: tenth(ay + shake[1]) }; };
  if (round.kind === "balloons") {                                                 // the near balloon is passed first
    let p = null;
    for (const b of balloons(round)) { p = at(b.range); const dx = p.lx - b.x, dy = p.ly - b.y; if (dx * dx + dy * dy <= b.r * b.r) return Object.assign(p, { pts: styled(b.pts, shot.style), hit: "balloon", still, popped: b.range }); }
    return Object.assign(p, { pts: 0, hit: null, still });
  }
  const p = at(round.range); let pts = 0, hit = null;
  if (round.kind === "apple") {
    const d2 = p.lx * p.lx + p.ly * p.ly, b = APPLE.barrel;
    if (d2 <= APPLE.core * APPLE.core) { pts = 10; hit = "apple"; } else if (d2 <= APPLE.r * APPLE.r) { pts = 7; hit = "apple"; }
    else if (p.lx >= b[0] && p.lx <= b[2] && p.ly >= b[1] && p.ly <= b[3]) { pts = 3; hit = "barrel"; }
  } else { pts = ringPoints(p.lx, p.ly, round.size); if (pts) hit = "ring"; }
  return Object.assign(p, { pts: styled(pts, shot.style), hit, still });
}

/* ---- the rush: fifteen seconds, no wind, no breathing, as many arrows as the archer can nock ----
   Ducks slide along a rail, balloons rise from the grass, and one golden duck runs along the high wire. Everyone shoots at their own copy of the same things.
   An arrow is [at, x, y]: loosed at tick `at` at the point (x, y). It gets there RUSH_FLIGHT ticks later and takes the nearest thing it touches. */
const RUSH = 450, RELOAD = 9, RUSH_FLIGHT = 6, RUSH_MAX = 50, THINGS = { duck: { r: 9, pts: 1, y: 27 }, balloon: { r: 9, pts: 1 }, gold: { r: 9, pts: 3, y: -34 } };
/* where a thing is at a tick, or null when it is not there (yet, or any more) */
function thingAt(o, at) {
  const t = at - o.a; if (t < 0) return null;
  if (o.k === "balloon") { const y = 60 - o.v * t; return y < -84 ? null : { x: o.x + 3 * wave(t + o.x * 7, 70), y }; }
  const x = -72 + o.v * t; return x > 72 ? null : { x: o.d * x, y: THINGS[o.k].y };
}
function rush(round, arrows) {                                                       // -> { pts, hits: [[arrow, thing, tick, points]] }
  const things = round.things || [], gone = things.map(() => false), hits = []; let pts = 0;
  arrows.forEach(([at, x, y], i) => {
    const land = at + RUSH_FLIGHT; let best = -1, near = 1e9;
    things.forEach((o, k) => { if (gone[k]) return; const p = thingAt(o, land); if (!p) return; const dx = x - p.x, dy = y - p.y, d = dx * dx + dy * dy, r = THINGS[o.k].r; if (d <= r * r && d < near) { near = d; best = k; } });
    if (best >= 0) { const n = THINGS[things[best].k].pts; gone[best] = true; pts += n; hits.push([i, best, land, n]); }
  });
  return { pts, hits };
}
/* arrows that somebody with a given skill would loose: one every `gap` ticks at a thing that is there, `off` units beside the middle at most */
function rushPlan(round, gap, off, rng) {
  const out = [], things = round.things || [], done = things.map(() => false);
  for (let at = 20; at < RUSH && out.length < RUSH_MAX; at += Math.max(RELOAD, gap)) {
    let best = -1, far = 1e9; things.forEach((o, k) => { const p = done[k] ? null : thingAt(o, at + RUSH_FLIGHT); if (!p || Math.abs(p.x) > 56 || p.y > 40 || p.y < -56) return; const d = o.k === "gold" ? -1 : Math.abs(p.x); if (d < far) { far = d; best = k; } });
    if (best < 0) continue; const p = thingAt(things[best], at + RUSH_FLIGHT), lim = v => tenth(Math.max(-AIM_MAX, Math.min(AIM_MAX, v))), x = lim(p.x + (rng() * 2 - 1) * off), y = lim(p.y + (rng() * 2 - 1) * off); out.push([at, x, y]);
    const dx = x - p.x, dy = y - p.y, r = THINGS[things[best].k].r; if (dx * dx + dy * dy <= r * r) done[best] = true;
  }
  return out;
}
function makeRush(rng) {
  const things = [], d = rng() < 0.5 ? 1 : -1;
  for (let a = -70; a < RUSH - 60; a += intIn(rng, 38, 54)) things.push({ k: "duck", a, d, v: tenth(0.8 + rng() * 0.2 + (a > 220 ? 0.3 : 0)) });
  for (let a = -20; a < RUSH - 50; a += intIn(rng, 34, 50)) things.push({ k: "balloon", a, x: intIn(rng, -46, 46), v: tenth(0.7 + rng() * 0.3) });
  things.push({ k: "gold", a: intIn(rng, 170, 300), d: -d, v: 1.3 });
  return { kind: "rush", range: 20, wx: 0, size: 10, ph: 0, flip: false, things };
}
const rushRound = n => n >= 3 ? Math.min(4, n) : 0;                                  // which round is the rush: the fourth, or the last one of a short game

/* ---- the dealing: a different target every round, the plain one first ---- */
const intIn = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
function makeRounds(n, rng) {
  const out = []; let bag = [];
  for (let i = 0; i < n; i++) {
    if (!bag.length) { bag = KINDS.slice(i ? 0 : 1); for (let k = bag.length - 1; k > 0; k--) { const j = intIn(rng, 0, k), t = bag[k]; bag[k] = bag[j]; bag[j] = t; } if (i && bag[bag.length - 1] === out[i - 1].kind) bag.reverse(); }
    const kind = i ? bag.pop() : "ring", range = kind === "balloons" ? 30 : kind === "apple" ? RANGES[intIn(rng, 0, 1)] : RANGES[intIn(rng, 0, 2)];
    out.push({ kind, range, wx: intIn(rng, -WIND, WIND), size: kind === "ring" ? SIZES[range] : kind === "apple" ? 10 : 8, ph: intIn(rng, 0, 239), flip: rng() < 0.5 });
  }
  if (rushRound(n)) out[rushRound(n) - 1] = makeRush(rng);
  return out;
}
function makeWobbles(rounds, players, rng) {                                       // [round][seat] = [dx, dy], the only hidden part of a shot
  const out = [];
  for (let r = 0; r < rounds; r++) { const row = []; for (let p = 0; p < players; p++) row.push([intIn(rng, -WOBBLE, WOBBLE), intIn(rng, -WOBBLE, WOBBLE)]); out.push(row); }
  return out;
}
function makeBreaths(rounds, players, rng) {                                       // [round][seat] = where in the breath the archer starts
  const out = [];
  for (let r = 0; r < rounds; r++) { const row = []; for (let p = 0; p < players; p++) row.push(intIn(rng, 0, BREATH - 1)); out.push(row); }
  return out;
}

const api = { RUSH, RELOAD, RUSH_FLIGHT, RUSH_MAX, THINGS, thingAt, rush, rushPlan, makeRush, rushRound, HZ, CLOCK, HOLD_MAX, TIRED, RANGES, WOBBLE, AIM_MAX, WIND, KINDS, RINGS, APPLE, tenth, wave, breath, tired, sway, calmTick, targetAt, balloons, push, flight, cancel, ringPoints, styled, shoot, makeRounds, makeWobbles, makeBreaths };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BreezeSim = api;
})(typeof window !== "undefined" ? window : this);
