/* Beat Echo: rules engine. Contract: games/beat/BRIEF.md. Pure functions, no DOM, no Math.random.
   A memory chain on six pads. Echo the whole beat in order, then add one pad of your own. A wrong pad costs a life; the beat is trimmed by one (never below 1) for the next player. */
(function (root) {
"use strict";

const PADS = 6, clone = o => JSON.parse(JSON.stringify(o)), rnd = rng => (rng || Math.random)();
const pad = rng => Math.floor(rnd(rng) * PADS);

function newGame(config, rng) {
  const n = Math.max(2, Math.min(10, config.players | 0 || 2)), o = Object.assign({ lives: 1, startLength: 1, bpm: 120, resetOnMiss: false }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const opts = { lives: [1, 2, 3].includes(+o.lives) ? +o.lives : 1, startLength: [1, 2].includes(+o.startLength) ? +o.startLength : 1, bpm: Math.max(60, Math.min(200, +o.bpm | 0 || 120)), resetOnMiss: o.resetOnMiss === true || o.resetOnMiss === "true" };
  const sequence = []; for (let i = 0; i < opts.startLength; i++) sequence.push(pad(rng));
  return { n, names, outOrder: [], options: opts, phase: "listen", round: 1, turn: 0, sequence, progress: 0, lives: Array(n).fill(opts.lives), eliminated: Array(n).fill(false), longestChain: sequence.length, still: Array(n).fill(0), ghostRound: Array(n).fill(0), echoed: Array(n).fill(0), added: Array(n).fill(0), lastMiss: null, winner: null };
}
function view(s, p) {
  const v = { id: "beat", phase: s.phase, round: s.round, me: p != null && p >= 0 && p < s.n ? p : null, turn: s.phase === "over" ? null : s.turn, names: s.names.slice(), options: clone(s.options), sequence: s.sequence.slice(), progress: s.progress, lives: s.lives.slice(), eliminated: s.eliminated.slice(), bpm: s.options.bpm, longestChain: s.longestChain, still: (s.still || []).slice() };
  v.ghostDone = v.me != null && (s.ghostRound || [])[v.me] === s.round;
  if (s.phase === "miss" && s.lastMiss) v.lastMiss = clone(s.lastMiss);
  if (s.phase === "over") { v.winner = s.winner; if (s.lastMiss) v.lastMiss = clone(s.lastMiss); }
  return v;
}
function actions(s, p) {
  if (s.phase === "listen") return p === s.turn ? [{ type: "startEcho" }] : [];
  if (s.phase === "echo") { if (p !== s.turn) return []; return s.progress < s.sequence.length ? [{ type: "tap", pad: s.sequence[s.progress] }, { type: "tap", pad: (s.sequence[s.progress] + 1) % PADS }] : [0, 1, 2, 3, 4, 5].map(x => ({ type: "tap", pad: x })); }
  if (s.phase === "miss") return [{ type: "continue" }];
  return [];
}
const alive = s => s.eliminated.map((e, i) => (e ? -1 : i)).filter(i => i >= 0);
function nextAlive(s, from) { for (let k = 1; k <= s.n; k++) { const i = (from + k) % s.n; if (!s.eliminated[i]) return i; } return from; }

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The jam is over.");
  if (!a) throw new Error("Choose a move.");
  /* a player who is out may echo along for themselves; a perfect row counts "still got it" once a beat and changes nothing else */
  if (a.type === "ghost") {
    if (!state.eliminated[p]) throw new Error("Only players who are out tap along.");
    if (state.phase !== "listen" && state.phase !== "echo") throw new Error("Wait for the next beat.");
    if ((state.ghostRound || [])[p] === state.round) throw new Error("That beat is already counted.");
    const ok = Array.isArray(a.seq) && a.seq.length === state.sequence.length && state.sequence.every((x, i) => Number(a.seq[i]) === x);
    if (!ok) throw new Error("Not quite that beat.");
    const s = clone(state); s.ghostRound = (s.ghostRound || Array(s.n).fill(0)); s.still = (s.still || Array(s.n).fill(0)); s.ghostRound[p] = s.round; s.still[p]++;
    return { state: s, events: [{ type: "stillGotIt", player: p, length: s.sequence.length }] };
  }
  if (p !== state.turn && state.phase !== "miss") throw new Error("It is " + state.names[state.turn] + "'s turn.");
  const s = clone(state), events = [];
  if (s.phase === "listen") { if (a.type !== "startEcho") throw new Error("Listen, then start your echo."); s.phase = "echo"; s.progress = 0; return { state: s, events }; }
  if (s.phase === "miss") {
    if (a.type !== "continue") throw new Error("Continue to the next player.");
    const left = alive(s);
    if (left.length <= 1) { s.phase = "over"; s.winner = left.length ? left[0] : s.turn; events.push({ type: "synthWinner", winner: s.winner, longestChain: s.longestChain }); return { state: s, events }; }
    s.turn = nextAlive(s, s.turn); s.phase = "listen"; s.progress = 0; s.round++; return { state: s, events };
  }
  if (a.type !== "tap") throw new Error("Tap a pad.");
  const pd = Number(a.pad); if (!Number.isInteger(pd) || pd < 0 || pd >= PADS) throw new Error("Tap one of the six pads.");
  if (s.progress >= s.sequence.length) {                                              // the whole beat is echoed: this pad extends it
    s.sequence.push(pd); if (s.added) { s.added[p]++; s.echoed[p] = Math.max(s.echoed[p], s.sequence.length - 1); } events.push({ type: "beatExtended", player: p, pad: pd, newLength: s.sequence.length });
    s.longestChain = Math.max(s.longestChain, s.sequence.length); s.turn = nextAlive(s, p); s.phase = "listen"; s.progress = 0; s.round++; return { state: s, events };
  }
  const expected = s.sequence[s.progress];
  if (pd === expected) { s.progress++; events.push({ type: "padHit", player: p, pad: pd, progress: s.progress }); return { state: s, events }; }
  s.lives[p]--; const out = s.lives[p] <= 0; if (out) { s.eliminated[p] = true; s.outOrder = (s.outOrder || []).concat([[p]]); }
  s.lastMiss = { player: p, expected, actual: pd, eliminatedNow: out }; events.push({ type: "padMissed", player: p, expected, actual: pd, eliminatedNow: out });
  if (s.options.resetOnMiss) s.sequence = [pad(rng)]; else if (s.sequence.length > 2) s.sequence = s.sequence.slice(0, s.sequence.length - 1);
  s.phase = "miss"; s.progress = 0; return { state: s, events };
}
const autoNext = s => (s.phase === "miss" ? { key: "m" + s.round, seat: s.turn, action: { type: "continue" }, after: 3000 } : null);
function awards(s) {
  const out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  const give = (vals, least, title, detail) => { const m = Math.max(...vals); if (m >= least) vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  give(seats.map(i => (s.still || [])[i] || 0), 1, "Still got it", "Perfect rows after going out: {n}");
  give(seats.map(i => (s.echoed || [])[i] || 0), 3, "Elephant memory", "Echoed {n} pads in a row");
  give(seats.map(i => (s.added || [])[i] || 0), 2, "Beat maker", "Pads added to the beat: {n}");
  return out;
}
const waitingOn = s => (s.phase === "over" ? [] : [s.turn]);
function autoplay(s, p) { return actions(s, p)[0]; }

/* a computer player remembers short beats well and slips more as the beat grows */
const MEM = { easy: { k: 3, d: 0.14, e: 0.04 }, medium: { k: 6, d: 0.08, e: 0.02 }, hard: { k: 10, d: 0.05, e: 0.008 } };
function botDecide(v, level, mem, rng) {
  if (v.phase === "listen") return { type: "startEcho" };
  if (v.phase === "miss") return { type: "continue" };
  const r = rng || Math.random, M = MEM[level] || MEM.medium;
  if (v.progress >= v.sequence.length) return { type: "tap", pad: Math.floor(r() * PADS) };
  const len = v.sequence.length, pOk = Math.max(0.5, 1 - M.e - M.d * Math.max(0, len - M.k) / Math.max(1, len) * 6);
  const want = v.sequence[v.progress];
  return { type: "tap", pad: r() < pOk ? want : (want + 1 + Math.floor(r() * (PADS - 1))) % PADS };
}
const GameEngine = {
  id: "beat", minPlayers: 2, maxPlayers: 10, newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.lives;                                         // higher is better
    const gone = new Set([].concat(...(s.outOrder || []))), out = [];
    val.map((_, i) => i).filter(i => !gone.has(i) || i === s.winner).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    (s.outOrder || []).slice().reverse().forEach(grp => { const g = grp.filter(i => i !== s.winner); if (g.length) out.push(g.slice().sort((a, b) => a - b)); });   // last one out ranks highest
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, autoNext, awards, onlineOptions: ["lives", "bpm"], botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
