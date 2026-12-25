/* Blind Chronograph: rules engine. Contract: games/clock/BRIEF.md. Pure functions, no DOM, no Math.random, no clock reads.
   The page measures each stop with performance.now() and submits elapsedMs. Other players' times stay hidden until everyone has gone. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const BULLSEYE_MS = 100, MAX_ELAPSED = 120000;
/* Each round after the first bends the rule, in this order. blind: hidden from the start. backwards: counts down to zero. double: the dial runs twice
   as fast, and the dial's time is what counts. split: mark a first time on the way, then stop at the target; both misses add up. */
const TWISTS = ["", "blind", "backwards", "double", "split"];
const twistFor = s => (s.options.twists ? TWISTS[(s.round - 1) % TWISTS.length] : "");
const splitMs = s => Math.round(s.targetMs * 0.4 / 250) * 250;
const missMs = (s, i) => Math.abs(s.attempts[i] - s.targetMs) + (twistFor(s) === "split" ? Math.abs((s.firsts[i] || 0) - splitMs(s)) : 0);

function pickTarget(o, rng) { const step = 250, lo = Math.ceil(o.minTargetMs / step), hi = Math.floor(o.maxTargetMs / step); return (lo + Math.floor(rnd(rng) * (hi - lo + 1))) * step; }
function newGame(config, rng) {
  const n = Math.max(2, Math.min(12, config.players | 0 || 2)), c = Object.assign({ targetScore: 5, fadeAfterMs: 2000, minTargetMs: 4000, maxTargetMs: 12000, twists: true }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const o = { targetScore: Math.max(1, Math.min(15, +c.targetScore | 0 || 5)), fadeAfterMs: Math.max(0, Math.min(6000, +c.fadeAfterMs | 0)), minTargetMs: Math.max(2000, +c.minTargetMs | 0 || 4000), maxTargetMs: Math.min(30000, +c.maxTargetMs | 0 || 12000) };
  o.twists = c.twists !== false && c.twists !== "false";
  if (o.maxTargetMs < o.minTargetMs) o.maxTargetMs = o.minTargetMs;
  o.passPhone = !!c.passPhone;                  // one phone goes round in turns; phones of their own all press at once
  const together = !o.passPhone;
  return { n, names, options: o, together, history: [], round: 1, phase: together ? "turn" : "ready", turn: together ? null : 0, targetMs: pickTarget(o, rng), attempts: Array(n).fill(null), firsts: Array(n).fill(null), scores: Array(n).fill(0), roundWinners: [], bullseye: false, bestDelta: null, winner: null };
}

function view(s, p) {
  const seat = p != null && p >= 0 && p < s.n ? p : null, live = s.phase === "ready" || s.phase === "turn";
  const v = { id: "clock", phase: s.phase, round: s.round, me: seat, turn: live ? s.turn : null, names: s.names.slice(), options: clone(s.options), targetMs: s.targetMs, together: !!s.together, twist: twistFor(s), splitMs: twistFor(s) === "split" ? splitMs(s) : null, fadeAfterMs: s.options.fadeAfterMs, done: s.attempts.map(a => a != null), scores: s.scores.slice(), targetScore: s.options.targetScore };
  if (s.phase === "result" || s.phase === "over") { v.attempts = s.attempts.map((e, i) => ({ player: i, elapsedMs: e, firstMs: s.firsts[i], deltaMs: missMs(s, i) })); v.roundWinners = s.roundWinners.slice(); v.bullseye = s.bullseye; }
  if (s.phase === "over") { v.bestDeltaMs = clone(s.bestDelta); v.winner = s.winner; }
  return v;
}
function actions(s, p) {
  if (s.together && s.phase === "turn") return p >= 0 && p < s.n && s.attempts[p] == null ? [{ type: "stop", elapsedMs: s.targetMs }, { type: "stop", elapsedMs: Math.max(1, s.targetMs - 500) }] : [];
  if (s.phase === "ready") return p === s.turn ? [{ type: "beginTurn" }] : [];
  if (s.phase === "turn") return p === s.turn ? [{ type: "stop", elapsedMs: s.targetMs }, { type: "stop", elapsedMs: Math.max(1, s.targetMs - 500) }] : [];
  if (s.phase === "result") return [{ type: "next" }];
  return [];
}
function score(s, events) {
  const deltas = s.attempts.map((e, i) => missMs(s, i)), best = Math.min(...deltas);
  s.roundWinners = deltas.map((d, i) => (d === best ? i : -1)).filter(i => i >= 0); s.bullseye = best <= BULLSEYE_MS;
  s.roundWinners.forEach(i => { s.scores[i] += s.bullseye ? 2 : 1; });
  deltas.forEach((d, i) => { if (!s.bestDelta || d < s.bestDelta.deltaMs) s.bestDelta = { player: i, deltaMs: d }; });
  s.history = (s.history || []).concat([s.attempts.map((x, i) => ({ miss: deltas[i], late: x - s.targetMs }))]);
  s.phase = "result"; s.turn = null; events.push({ type: "roundScored", winners: s.roundWinners.slice(), bullseye: s.bullseye, deltas });
}
function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The match is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "result") {
    if (a.type !== "next") throw new Error("Continue to the next round.");
    const top = Math.max(...s.scores);
    if (top >= s.options.targetScore) {
      const lead = s.scores.map((x, i) => (x === top ? i : -1)).filter(i => i >= 0);   // a tie on points goes to the player with the single closest stop
      s.winner = lead.length === 1 ? lead[0] : (s.bestDelta && lead.includes(s.bestDelta.player) ? s.bestDelta.player : lead[0]);
      s.phase = "over"; events.push({ type: "matchOver", winner: s.winner }); return { state: s, events };
    }
    s.round++; s.phase = s.together ? "turn" : "ready"; s.turn = s.together ? null : 0; s.attempts = Array(s.n).fill(null); s.firsts = Array(s.n).fill(null); s.roundWinners = []; s.bullseye = false; s.targetMs = pickTarget(s.options, rng);
    return { state: s, events };
  }
  if (s.together) {
    if (!(p >= 0 && p < s.n)) throw new Error("You are watching this one.");
    if (s.attempts[p] != null) throw new Error("Your time is already in.");
  } else if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
  if (s.phase === "ready") { if (a.type !== "beginTurn") throw new Error("Start your turn first."); s.phase = "turn"; events.push({ type: "turnStarted", player: s.turn, targetMs: s.targetMs }); return { state: s, events }; }
  if (a.type !== "stop") throw new Error("Stop the clock.");
  const e = Number(a.elapsedMs);
  if (!isFinite(e) || e <= 0) throw new Error("That time is not valid. Try again.");
  const f = Number(a.firstMs);
  s.firsts[p] = twistFor(s) === "split" && isFinite(f) && f > 0 ? Math.round(Math.min(f, e)) : null;
  s.attempts[p] = Math.round(Math.min(e, MAX_ELAPSED)); events.push({ type: "clockStopped", player: p });
  if (s.attempts.every(x => x != null)) score(s, events); else if (!s.together) { s.turn = s.attempts.findIndex(x => x == null); s.phase = "ready"; }
  return { state: s, events };
}
const waitingOn = s => (s.phase === "over" ? [] : s.phase === "result" ? [0] : s.together ? s.attempts.map((x, i) => (x == null ? i : -1)).filter(i => i >= 0) : [s.turn]);
const autoNext = s => (s.phase === "result" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 4000 } : null);
function awards(s) {
  const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const sec = ms => (ms / 1000).toFixed(2);
  const give = (vals, pick, title, detail, fmt) => {
    const list = vals.filter(x => x != null);
    if (!list.length) return;
    const m = pick(...list);
    vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: fmt ? fmt(m) : m } }); });
  };
  give(seats.map(i => Math.min(...h.map(r => r[i].miss))), Math.min, "Closest stop", "Missed by only {n} s", sec);
  give(seats.map(i => h.filter(r => r[i].miss <= BULLSEYE_MS).length || null), Math.max, "Bullseye", "Within a tenth of a second: {n}", null);
  if (h.length >= 2) give(seats.map(i => h.reduce((a, r) => a + r[i].miss, 0) / h.length), Math.min, "Steady hand", "Out by {n} s on average", sec);
  give(seats.map(i => (h.length >= 2 && h.every(r => r[i].late < 0) ? h.length : null)), Math.max, "Eager thumb", "Early all {n} times", null);
  give(seats.map(i => (h.length >= 2 && h.every(r => r[i].late > 0) ? h.length : null)), Math.max, "No hurry", "Late all {n} times", null);
  return out;
}
const autoplay = (s, p) => (s.phase === "ready" ? { type: "beginTurn" } : s.phase === "turn" ? { type: "stop", elapsedMs: s.targetMs, firstMs: splitMs(s) } : { type: "next" });

/* computer players count in their heads: their error grows with the length of the target. */
const SD = { easy: 0.14, medium: 0.07, hard: 0.035 };
function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function botDecide(v, level, mem, rng) {
  if (v.phase === "ready") return { type: "beginTurn" };
  if (v.phase === "result") return { type: "next" };
  const r = rng || Math.random, sd = (SD[level] || SD.medium) * v.targetMs, bias = level === "easy" ? -0.03 * v.targetMs : 0;
  const guess = (t, share) => Math.max(200, Math.round(t + bias * share + Math.max(-3, Math.min(3, gauss(r))) * sd * share));
  const move = { type: "stop", elapsedMs: guess(v.targetMs, 1) };
  if (v.twist === "split") move.firstMs = Math.min(move.elapsedMs, guess(v.splitMs, 0.5));
  return move;
}
const GameEngine = {
  id: "clock", minPlayers: 2, maxPlayers: 12, newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, autoNext, awards, onlineOptions: ["targetScore", "fadeAfterMs", "twists"], botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
