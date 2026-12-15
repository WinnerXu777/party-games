"use strict";
const E = require("./engine.js"), assert = require("assert"), puzzles = require("./content/puzzles.json").puzzles;
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const game = (i, o) => E.newGame({ players: 1, options: Object.assign({ mode: "practice", puzzleIndex: i }, o) });
const step = (s, w) => E.act(s, 0, { type: "step", word: w });
t("all 40 puzzles are solvable and their par equals the shortest ladder in the dictionary", () => {
  assert.strictEqual(puzzles.length, 40); puzzles.forEach((p, i) => { const s = game(i); assert.strictEqual(s.par, p.par, p.start + ">" + p.target + " " + s.par + " vs " + p.par); assert.strictEqual(s.optimal[0], p.start); assert.strictEqual(s.optimal[s.par], p.target); });
  assert(Math.min(...puzzles.map(p => p.par)) === 2 && Math.max(...puzzles.map(p => p.par)) >= 6);
});
t("an optimal path is a valid ladder: one letter per rung, all words in the dictionary", () => { puzzles.forEach((p, i) => { const o = game(i).optimal; for (let k = 1; k < o.length; k++) { let d = 0; for (let j = 0; j < 4; j++) if (o[k][j] !== o[k - 1][j]) d++; assert.strictEqual(d, 1); assert(E._dict().has(o[k])); } }); });
t("playing the optimal path solves it with three stars", () => {
  let s = game(13); s.optimal.slice(1).forEach(w => { s = step(s, w.toLowerCase()).state; }); const v = E.view(s, 0); assert.strictEqual(v.phase, "over"); assert.strictEqual(v.stars, 3); assert.strictEqual(v.solved, true); assert.deepStrictEqual(v.optimalPath, s.optimal);
});
t("plain-language errors: wrong length, two letters changed, unknown word, repeat", () => {
  const s = game(13);   // COLD > WARM
  assert.throws(() => step(s, "cor"), /4-letter/); assert.throws(() => step(s, "worm"), /exactly one letter/); assert.throws(() => step(s, "cxld"), /not in the word list/); assert.throws(() => step(s, "cold"), /already on your ladder/);
  const s2 = step(s, "cord").state; assert.throws(() => step(s2, "cold"), /already/);
});
t("stars: 3 at par, 2 within par+2, 1 beyond", () => {
  const solveWithPar = par => { let s = game(13); s.par = par; s.optimal.slice(1).forEach(w => { s = step(s, w).state; }); return E.view(s, 0).stars; };   // COLD > WARM takes 4 steps
  assert.strictEqual(solveWithPar(4), 3); assert.strictEqual(solveWithPar(5), 3); assert.strictEqual(solveWithPar(3), 2); assert.strictEqual(solveWithPar(2), 2); assert.strictEqual(solveWithPar(1), 1);
});
t("suggested moves never repeat a word already on the ladder", () => {
  let s = game(13); s = step(s, "cord").state; s = step(s, "card").state; E.actions(s, 0).filter(a => a.type === "step").forEach(a => assert(!s.chain.includes(a.word), a.word));
});
t("undo, hint and give up; the hint stays hidden until asked", () => {
  let s = game(13); assert.strictEqual(E.view(s, 0).hint, undefined); assert.throws(() => E.act(s, 0, { type: "undo" }), /nothing to undo/);
  s = step(s, "cord").state; s = E.act(s, 0, { type: "undo" }).state; assert.deepStrictEqual(E.view(s, 0).chain, ["COLD"]); s = E.act(s, 0, { type: "hint" }).state; assert(E.view(s, 0).hint.length > 3);
  const g = E.act(game(13), 0, { type: "giveUp" }); assert.strictEqual(g.state.phase, "over"); assert.strictEqual(E.view(g.state, 0).solved, false); assert.strictEqual(E.view(g.state, 0).stars, 0); assert.strictEqual(E.view(game(13), 0).optimalPath, undefined);
});
t("daily mode: the same date always gives the same puzzle; next moves on in practice mode", () => {
  const a = E.newGame({ players: 1, options: { mode: "daily", date: "2026-06-01" } }), b = E.newGame({ players: 1, options: { mode: "daily", date: "2026-06-01" } }), c = E.newGame({ players: 1, options: { mode: "daily", date: "2026-06-02" } });
  assert.strictEqual(a.puzzleIndex, b.puzzleIndex); assert(a.puzzleIndex >= 0 && a.puzzleIndex < 40); assert.strictEqual(c.mode, "daily");
  const n = E.act(E.act(a, 0, { type: "giveUp" }).state, 0, { type: "next" }).state; assert.strictEqual(n.puzzleIndex, (a.puzzleIndex + 1) % 40); assert.strictEqual(n.mode, "practice"); assert.strictEqual(n.phase, "playing");
});
t("the input state is never changed", () => { const s = game(5), j = JSON.stringify(s); step(s, s.optimal[1]); E.act(s, 0, { type: "giveUp" }); assert.strictEqual(JSON.stringify(s), j); });
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
