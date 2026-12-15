/* Circuit Breaker: rules engine. Contract: games/circuit/BRIEF.md. Pure functions, no DOM, no Math.random.
   A 5x5 board where tapping a node flips it and its four neighbours. Every level is built by flipping known nodes on a dark board, and its par is the TRUE minimum
   number of taps (found by trying all 32 first-row choices and chasing the lights down the board), so three stars always means a perfect solve. */
(function (root) {
"use strict";

const N = 5;
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const empty = () => Array.from({ length: N }, () => Array(N).fill(0));
function flip(g, r, c) { [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([y, x]) => { if (y >= 0 && y < N && x >= 0 && x < N) g[y][x] ^= 1; }); }
const lit = g => g.reduce((a, row) => a + row.reduce((x, y) => x + y, 0), 0);

/* the fewest taps that clear a board, and one set of cells that does it */
function solve(grid) {
  let best = null;
  for (let mask = 0; mask < 1 << N; mask++) {
    const g = clone(grid), taps = [];
    for (let c = 0; c < N; c++) if (mask >> c & 1) { flip(g, 0, c); taps.push([0, c]); }
    for (let r = 1; r < N; r++) for (let c = 0; c < N; c++) if (g[r - 1][c]) { flip(g, r, c); taps.push([r, c]); }
    if (g[N - 1].every(x => !x) && (!best || taps.length < best.length)) best = taps;
  }
  return best;                                                  // null when the board cannot be cleared (never for boards we generate)
}
const RANGE = { standard: [3, 5], hard: [6, 10], speedrun: [3, 7] };
function range(difficulty, level) {
  const [lo, hi] = RANGE[difficulty] || RANGE.standard;
  if (difficulty === "speedrun") return [Math.min(lo + Math.floor((level - 1) / 2), hi), Math.min(lo + 1 + Math.floor((level - 1) / 2), hi)];
  const step = Math.floor((level - 1) / 2); return [Math.min(lo + step, hi - 1), hi];
}
function makeLevel(difficulty, level, rng) {
  const [lo, hi] = range(difficulty, level);
  for (let attempt = 0; attempt < 400; attempt++) {
    const k = lo + Math.floor(rnd(rng) * (hi - lo + 1)), cells = [];
    while (cells.length < k) { const i = Math.floor(rnd(rng) * N * N); if (!cells.includes(i)) cells.push(i); }
    const g = empty(); cells.forEach(i => flip(g, Math.floor(i / N), i % N));
    const sol = solve(g); if (sol && sol.length >= lo && sol.length <= hi) return { grid: g, par: sol.length };
  }
  const g = empty(); flip(g, 2, 2); flip(g, 0, 0); flip(g, 4, 4); return { grid: g, par: solve(g).length };
}

function newGame(config, rng) {
  const o = Object.assign({ difficulty: "standard", level: 1 }, config.options), difficulty = RANGE[o.difficulty] ? o.difficulty : "standard", level = Math.max(1, +o.level | 0 || 1);
  const lv = makeLevel(difficulty, level, rng);
  return { names: (config.names || ["Player 1"]).slice(0, 1), options: { difficulty, level }, difficulty, level, grid: clone(lv.grid), initialGrid: clone(lv.grid), par: lv.par, moves: 0, elapsedMs: 0, phase: "playing", stars: 0, best: null };
}

function view(s) {
  const v = { id: "circuit", phase: s.phase, me: 0, level: s.level, difficulty: s.difficulty, size: N, grid: clone(s.grid), initialGrid: clone(s.initialGrid), moves: s.moves, par: s.par, litCount: lit(s.grid), elapsedMs: s.elapsedMs, names: s.names.slice(), options: clone(s.options) };
  if (s.phase === "over") { v.solved = true; v.stars = s.stars; }
  if (s.best != null) v.bestMoves = s.best;
  return v;
}
function actions(s) {
  if (s.phase === "over") return [{ type: "next" }];
  const out = [], sol = solve(s.grid) || []; sol.slice(0, 3).forEach(([r, c]) => out.push({ type: "toggle", r, c }));
  out.push({ type: "toggle", r: 0, c: 0 }); if (s.moves > 0) out.push({ type: "reset" }); return out;
}
function act(state, p, a, rng) {
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (a.elapsedMs != null && isFinite(+a.elapsedMs) && +a.elapsedMs >= s.elapsedMs) s.elapsedMs = Math.round(+a.elapsedMs);
  if (s.phase === "over") {
    if (a.type !== "next") throw new Error("Cleared! Continue to the next circuit.");
    const lv = makeLevel(s.difficulty, s.level + 1, rng); s.level++; s.options.level = s.level; s.grid = clone(lv.grid); s.initialGrid = clone(lv.grid); s.par = lv.par; s.moves = 0; s.phase = "playing"; s.stars = 0; if (s.difficulty !== "speedrun") s.elapsedMs = 0;
    return { state: s, events };
  }
  if (a.type === "reset") { s.grid = clone(s.initialGrid); s.moves = 0; events.push({ type: "reset" }); return { state: s, events }; }
  if (a.type !== "toggle") throw new Error("Tap a node.");
  const r = +a.r, c = +a.c;
  if (!Number.isInteger(r) || !Number.isInteger(c) || r < 0 || r >= N || c < 0 || c >= N) throw new Error("Tap a node on the board.");
  const before = clone(s.grid); flip(s.grid, r, c); s.moves++;
  const affected = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (before[y][x] !== s.grid[y][x]) affected.push([y, x]);
  events.push({ type: "toggled", r, c, affected, litCount: lit(s.grid) });
  if (lit(s.grid) === 0) { s.phase = "over"; s.stars = s.moves <= s.par ? 3 : s.moves <= s.par + 3 ? 2 : 1; s.best = s.best == null ? s.moves : Math.min(s.best, s.moves); events.push({ type: "solved", moves: s.moves, par: s.par, stars: s.stars, elapsedMs: s.elapsedMs }); }
  return { state: s, events };
}
const GameEngine = {
  id: "circuit", minPlayers: 1, maxPlayers: 1, newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn: s => (s.phase === "over" ? [] : [0]), autoplay: s => actions(s)[0], onlineOptions: [], solve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
