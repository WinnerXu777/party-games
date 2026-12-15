/* Bullseye Breeze: the tiny deterministic shooting maths, shared by the phone (to preview and animate), the engine (the truth) and the computer players.
   Browser (window.BreezeSim) and Node (module.exports). No Math.random, no Date.now, no trig, no square roots: only + - * / and Math.floor / Math.abs / Math.min / Math.max.
   Everything is integer arithmetic; the target is centred on (0, 0), x to the right, y DOWN.
   landing = aim + wind push + drop + wobble.  push = (wx, wy) * range / 10.  drop = range / 5 (arrows fall).  wobble: a hidden pair in -5..5 (doubled for a bold shot). */
(function (root) {
"use strict";

const RANGES = [20, 30, 40], WOBBLE = 5, AIM_MAX = 60;
const RINGS = [[16, 10], [64, 8], [196, 6], [484, 4], [1024, 2], [1936, 1]];       // [largest squared distance, points]: radius 4, 8, 14, 22, 32, 44

const push = (range, wind) => [wind.wx * range / 10, wind.wy * range / 10];
const drop = range => range / 5;
const cancel = (range, wind) => { const p = push(range, wind); return { x: -p[0] + 0, y: -p[1] - drop(range) }; };   // the aim that exactly cancels wind and drop
function landing(aim, range, wind, wobble, style) {
  const m = style === "bold" ? 2 : 1, p = push(range, wind);
  return { x: aim.x + p[0] + wobble[0] * m, y: aim.y + p[1] + drop(range) + wobble[1] * m };
}
function points(land, style) {
  const d2 = land.x * land.x + land.y * land.y; let pts = 0;
  for (const r of RINGS) if (d2 <= r[0]) { pts = r[1]; break; }
  return style === "bold" ? Math.floor(pts * 3 / 2) : pts;
}
const intIn = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
function makeRounds(n, rng) {
  const out = [];
  for (let i = 0; i < n; i++) { const range = RANGES[intIn(rng, 0, 2)], wx = intIn(rng, -6, 6), wy = intIn(rng, -2, 2); out.push({ range, wx, wy }); }
  return out;
}
function makeWobbles(rounds, players, rng) {                                          // [round][seat] = [dx, dy]
  const out = [];
  for (let r = 0; r < rounds; r++) { const row = []; for (let p = 0; p < players; p++) row.push([intIn(rng, -WOBBLE, WOBBLE), intIn(rng, -WOBBLE, WOBBLE)]); out.push(row); }
  return out;
}

const api = { RANGES, WOBBLE, AIM_MAX, RINGS, push, drop, cancel, landing, points, makeRounds, makeWobbles };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BreezeSim = api;
})(typeof window !== "undefined" ? window : this);
