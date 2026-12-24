/* Laser Quick Draw: rules engine. Contract: games/quickdraw/BRIEF.md. Pure functions, no DOM, no Math.random, no clock reads.
   One phone on the table, one tap zone per player. `arm` makes the schedule (decoy flashes, then the true green); the page runs the timers, sends `signalLive`
   when the green fires, and sends each tap with the reaction time it measured. A tap before the green is a false start. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o)), rnd = rng => (rng || Math.random)();
const DECOYS = { none: [0, 0], few: [0, 1], normal: [1, 2], lots: [2, 3] }, LOOKS = [["#FFB800", "WAIT!"], ["#FF2E63", "FAKE!"], ["#B388FF", "NOT YET!"], ["#FFB800", "GOTCHA!"], ["#FF2E63", "STEADY..."], ["#C6FF1A", "ALMOST!"], ["#00E5C8", "NOPE!"]];
const MIN_FIRST = 700, GAP = 500, TAIL = 600, SIGNAL_MIN = 2200, SIGNAL_MAX = 6500, MAX_REACTION = 5000;

function newGame(config, rng) {
  const n = Math.max(2, Math.min(4, config.players | 0 || 2)), o = Object.assign({ targetScore: 5, decoys: "normal" }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  return { n, names, options: { targetScore: Math.max(1, Math.min(15, +o.targetScore | 0 || 5)), decoys: DECOYS[o.decoys] ? o.decoys : "normal", bestOf: +o.bestOf === 5 ? 5 : 0 }, history: [], round: 1, phase: "ready", scores: Array(n).fill(0), decoys: [], signalAtMs: 0, roundResult: null, fastest: null, winner: null };
}
function schedule(s, rng) {
  const [lo, hi] = DECOYS[s.options.decoys], k = lo + Math.floor(rnd(rng) * (hi - lo + 1));
  let signal = SIGNAL_MIN + Math.floor(rnd(rng) * (SIGNAL_MAX - SIGNAL_MIN)); signal = Math.max(signal, MIN_FIRST + k * GAP + TAIL);
  const decoys = []; let at = MIN_FIRST + Math.floor(rnd(rng) * 300);
  for (let i = 0; i < k; i++) { const room = signal - TAIL - at - (k - i - 1) * GAP, look = LOOKS[Math.floor(rnd(rng) * LOOKS.length)]; decoys.push({ atMs: at, color: look[0], label: look[1] }); at += GAP + Math.floor(rnd(rng) * Math.max(1, Math.min(900, room - GAP))); }
  return { decoys, signalAtMs: signal };
}
function view(s, p) {
  const v = { id: "quickdraw", phase: s.phase, round: s.round, players: s.n, me: p != null && p >= 0 && p < s.n ? p : null, names: s.names.slice(), options: clone(s.options), scores: s.scores.slice(), targetScore: s.options.targetScore };
  if (s.phase === "armed") { v.decoys = clone(s.decoys); v.signalAtMs = s.signalAtMs; }
  if (s.phase === "roundEnd" || s.phase === "over") v.roundResult = clone(s.roundResult);
  if (s.phase === "over") { v.fastestDraw = clone(s.fastest); v.winner = s.winner; }
  return v;
}
function actions(s, p) {
  if (s.phase === "ready" || s.phase === "roundEnd") return [{ type: s.phase === "ready" ? "arm" : "next" }];
  if (s.phase === "armed") return [{ type: "signalLive" }, { type: "tap" }];
  if (s.phase === "signal") return [{ type: "tap", reactionMs: 250 }];
  return [];
}
/* best of five: five duels, over early once nobody can catch the leader, and more duels while the lead is shared */
function matchDone(s) {
  const sorted = s.scores.slice().sort((a, b) => b - a);
  if (!s.options.bestOf) return sorted[0] >= s.options.targetScore;
  return sorted[0] - sorted[1] > Math.max(0, s.options.bestOf - s.round);
}
function awards(s) {
  const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const wins = seats.map(i => h.filter(r => r.type === "win" && r.player === i)), early = seats.map(i => h.filter(r => r.type === "falseStart" && r.player === i).length);
  const give = (vals, pick, title, detail) => { const list = vals.filter(x => x != null); if (!list.length) return; const m = pick(...list); vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  give(wins.map(w => (w.length ? Math.min(...w.map(r => r.reactionMs)) : null)), Math.min, "Quickest draw", "{n} ms from green to tap");
  give(wins.map(w => (w.length >= 2 ? Math.round(w.reduce((a, r) => a + r.reactionMs, 0) / w.length) : null)), Math.min, "Steady hand", "{n} ms on average");
  give(early.map(n => n || null), Math.max, "Itchy finger", "False starts: {n}");
  give(seats.map(i => (!early[i] && h.length >= 3 ? h.length : null)), Math.max, "Cool head", "Never jumped the gun in {n} duels");
  return out;
}
function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The duel is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "ready") { if (a.type !== "arm") throw new Error("Arm the laser first."); Object.assign(s, schedule(s, rng)); s.phase = "armed"; events.push({ type: "laserArmed", signalAtMs: s.signalAtMs, decoyCount: s.decoys.length }); return { state: s, events }; }
  if (s.phase === "armed" && a.type === "signalLive") { s.phase = "signal"; events.push({ type: "laserGreen" }); return { state: s, events }; }
  if (s.phase === "roundEnd") {
    if (a.type !== "next") throw new Error("Continue to the next round.");
    if (matchDone(s)) {
      const top = Math.max(...s.scores); s.winner = s.scores.indexOf(top); s.phase = "over"; events.push({ type: "duelOver", winner: s.winner, fastestDraw: clone(s.fastest) }); return { state: s, events }; }
    s.round++; s.phase = "ready"; s.decoys = []; s.signalAtMs = 0; s.roundResult = null; return { state: s, events };
  }
  if (a.type !== "tap") throw new Error("Tap your zone.");
  if (p == null || p < 0 || p >= s.n) throw new Error("Only players can tap.");
  if (s.phase === "armed") { s.scores[p] = Math.max(0, s.scores[p] - 1); s.roundResult = { type: "falseStart", player: p }; s.history = (s.history || []).concat([{ type: "falseStart", player: p }]); s.phase = "roundEnd"; events.push({ type: "falseStart", player: p }); return { state: s, events }; }
  const ms = a.reactionMs == null ? 999 : Math.round(Math.max(0, Math.min(MAX_REACTION, Number(a.reactionMs) || 0)));
  s.scores[p]++; s.roundResult = { type: "win", player: p, reactionMs: ms }; s.history = (s.history || []).concat([{ type: "win", player: p, reactionMs: ms }]); if (!s.fastest || ms < s.fastest.reactionMs) s.fastest = { player: p, reactionMs: ms };
  s.phase = "roundEnd"; events.push({ type: "quickDrawWin", player: p, reactionMs: ms }); return { state: s, events };
}
const waitingOn = s => (s.phase === "over" ? [] : s.phase === "armed" || s.phase === "signal" ? s.scores.map((x, i) => i) : [0]);
const autoplay = (s, p) => (s.phase === "ready" ? { type: "arm" } : s.phase === "armed" ? { type: "signalLive" } : s.phase === "signal" ? { type: "tap", reactionMs: 300 } : { type: "next" });

const GameEngine = { id: "quickdraw", minPlayers: 2, maxPlayers: 4, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, awards, onlineOptions: [],
  ranking: s => {
    const val = s.scores, out = [];                                         // higher is better
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  } };
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
