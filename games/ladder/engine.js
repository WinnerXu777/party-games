/* Word Ladder: rules engine. Contract: games/ladder/BRIEF.md. Pure functions, no DOM, no Math.random, no clock reads.
   Change one letter per rung to turn the start word into the target. The dictionary (content/words4.json) is the only judge of a word, and par and the optimal path are
   found by a search over that dictionary, so a puzzle's par can never disagree with what the engine accepts. The daily puzzle comes from options.date ("YYYY-MM-DD"). */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
function content(name, file) {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/" + file + ".json"); } catch (e) {} }
  return (root.GameContent && root.GameContent["ladder/" + name]) || null;
}
let DICT = null;
const dict = () => DICT || (DICT = new Set(((content("words4", "words4") || {}).words || []).map(w => w.toUpperCase())));
const puzzles = () => (content("puzzles", "puzzles") || {}).puzzles || [];

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function neighbours(w, avoid) { const out = []; for (let i = 0; i < 4; i++) for (const c of LETTERS) { if (c === w[i]) continue; const x = w.slice(0, i) + c + w.slice(i + 1); if (dict().has(x) && !(avoid && avoid.includes(x))) out.push(x); } return out; }
const oneApart = (a, b) => { let d = 0; for (let i = 0; i < 4; i++) if (a[i] !== b[i]) d++; return d === 1; };
function shortest(from, to, avoid) {                                   // breadth-first search; returns the shortest chain of words or null
  if (from === to) return [from];
  const prev = { [from]: null }, q = [from];
  for (let h = 0; h < q.length; h++) { for (const x of neighbours(q[h], avoid)) { if (x in prev) continue; prev[x] = q[h]; if (x === to) { const out = []; for (let w = to; w; w = prev[w]) out.unshift(w); return out; } q.push(x); } }
  return null;
}
function dayIndex(date, n) { let h = 7; String(date).split("").forEach(c => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h % n; }

function load(s, index) {
  const list = puzzles(), p = list[index], path = shortest(p.start.toUpperCase(), p.target.toUpperCase());
  s.puzzleIndex = index; s.start = p.start.toUpperCase(); s.target = p.target.toUpperCase(); s.clue = p.hint || ""; s.optimal = path; s.par = path.length - 1;
  s.chain = [s.start]; s.hintUsed = false; s.phase = "playing"; s.solved = false; s.stars = 0; s.maxSteps = Math.max(12, s.par + 6);
  return s;
}
function newGame(config) {
  const o = Object.assign({ mode: "practice", puzzleIndex: 0 }, config.options), list = puzzles(), mode = o.mode === "daily" ? "daily" : "practice";
  const idx = mode === "daily" ? dayIndex(o.date || "", list.length) : Math.max(0, (+o.puzzleIndex | 0) % list.length);
  return load({ names: (config.names || ["Player 1"]).slice(0, 1), options: { mode, puzzleIndex: idx, date: o.date || null }, mode }, idx);
}

function view(s) {
  const v = { id: "ladder", phase: s.phase, me: 0, mode: s.mode, puzzleIndex: s.puzzleIndex, start: s.start, target: s.target, par: s.par, hintUsed: s.hintUsed, chain: s.chain.slice(), steps: s.chain.length - 1, maxSteps: s.maxSteps, names: s.names.slice(), options: clone(s.options) };
  if (s.hintUsed || s.phase === "over") v.hint = s.clue;
  if (s.phase === "over") { v.solved = s.solved; v.stars = s.stars; v.optimalPath = s.optimal.slice(); }
  return v;
}
function actions(s) {
  if (s.phase === "over") return [{ type: "next" }];
  const here = s.chain[s.chain.length - 1], out = [], best = shortest(here, s.target, s.chain.slice(0, -1));
  if (best && best.length > 1) out.push({ type: "step", word: best[1] });
  neighbours(here, s.chain).slice(0, 4).forEach(w => out.push({ type: "step", word: w }));
  if (s.chain.length > 1) out.push({ type: "undo" }); if (!s.hintUsed) out.push({ type: "hint" }); out.push({ type: "giveUp" }); return out;
}
function act(state, p, a) {
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "over") {
    if (a.type !== "next") throw new Error("Start the next puzzle.");
    const n = puzzles().length; load(s, (s.puzzleIndex + 1) % n); s.mode = "practice"; s.options = { mode: "practice", puzzleIndex: s.puzzleIndex, date: null }; return { state: s, events };
  }
  if (a.type === "hint") { if (!s.hintUsed) { s.hintUsed = true; events.push({ type: "hintShown", hint: s.clue }); } return { state: s, events }; }
  if (a.type === "undo") { if (s.chain.length <= 1) throw new Error("There is nothing to undo."); s.chain.pop(); events.push({ type: "undone", word: s.chain[s.chain.length - 1] }); return { state: s, events }; }
  if (a.type === "giveUp") { s.phase = "over"; s.solved = false; s.stars = 0; events.push({ type: "gaveUp", optimalPath: s.optimal.slice() }); return { state: s, events }; }
  if (a.type !== "step") throw new Error("Type a word to make the next rung.");
  const word = String(a.word == null ? "" : a.word).trim().toUpperCase();
  if (!/^[A-Z]{4}$/.test(word)) throw new Error("Use a 4-letter word.");
  const last = s.chain[s.chain.length - 1];
  if (s.chain.includes(word)) throw new Error(word + " is already on your ladder.");
  if (!oneApart(last, word)) throw new Error("Change exactly one letter of " + last + ".");
  if (!dict().has(word)) throw new Error(word + " is not in the word list.");
  if (s.chain.length - 1 >= s.maxSteps) throw new Error("That ladder is getting long. Undo a rung or give up.");
  s.chain.push(word); const steps = s.chain.length - 1; events.push({ type: "stepped", word, steps });
  if (word === s.target) { s.phase = "over"; s.solved = true; s.stars = steps <= s.par ? 3 : steps <= s.par + 2 ? 2 : 1; events.push({ type: "solved", steps, par: s.par, stars: s.stars }); }
  return { state: s, events };
}
const GameEngine = {
  id: "ladder", minPlayers: 1, maxPlayers: 1, newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn: s => (s.phase === "over" ? [] : [0]), autoplay: s => actions(s)[0], onlineOptions: [], _shortest: shortest, _dict: dict
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
