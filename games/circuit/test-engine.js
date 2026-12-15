"use strict";
const E = require("./engine.js"), assert = require("assert");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const mul = a => () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
t("a tap flips the node and its orthogonal neighbours, clamped at the edges", () => {
  const s = E.newGame({ options: {} }, mul(1)); s.grid = Array.from({ length: 5 }, () => Array(5).fill(0));
  const r = E.act(s, 0, { type: "toggle", r: 0, c: 0 }); assert.deepStrictEqual(r.state.grid[0].slice(0, 3), [1, 1, 0]); assert.strictEqual(r.state.grid[1][0], 1); assert.strictEqual(r.state.grid[1][1], 0); assert.strictEqual(r.events[0].affected.length, 3); assert.strictEqual(r.state.moves, 1);
});
t("every generated board is solvable and its par is the true minimum", () => {
  for (const d of ["standard", "hard", "speedrun"]) for (let seed = 1; seed <= 25; seed++) { const s = E.newGame({ options: { difficulty: d } }, mul(seed)), sol = E.solve(s.grid); assert(sol, "unsolvable"); assert.strictEqual(sol.length, s.par);
    const g = JSON.parse(JSON.stringify(s)); let cur = s; sol.forEach(([r, c]) => { cur = E.act(cur, 0, { type: "toggle", r, c }).state; }); assert.strictEqual(cur.phase, "over"); assert.strictEqual(cur.stars, 3); }
});
t("par ranges: standard 3-5, hard 6-10", () => {
  for (let seed = 1; seed <= 40; seed++) { const a = E.newGame({ options: { difficulty: "standard" } }, mul(seed)).par, b = E.newGame({ options: { difficulty: "hard" } }, mul(seed)).par; assert(a >= 3 && a <= 5, "standard " + a); assert(b >= 6 && b <= 10, "hard " + b); }
});
t("reset restores the starting board and zeroes the moves", () => {
  let s = E.newGame({ options: {} }, mul(2)); s = E.act(s, 0, { type: "toggle", r: 2, c: 2 }).state; s = E.act(s, 0, { type: "reset" }).state; assert.deepStrictEqual(s.grid, s.initialGrid); assert.strictEqual(s.moves, 0);
});
t("stars: 3 at par, 2 within par+3, 1 beyond", () => {
  const solveWith = extra => { let s = E.newGame({ options: {} }, mul(4)); const sol = E.solve(s.grid); for (let i = 0; i < extra; i++) { s = E.act(s, 0, { type: "toggle", r: 4, c: 4 }).state; s = E.act(s, 0, { type: "toggle", r: 4, c: 4 }).state; } sol.forEach(([r, c]) => { s = E.act(s, 0, { type: "toggle", r, c }).state; }); return s; };
  assert.strictEqual(solveWith(0).stars, 3); assert.strictEqual(solveWith(1).stars, 2); assert.strictEqual(solveWith(2).stars, 1);
});
t("next builds a new level; bad taps are refused; the input state is untouched", () => {
  let s = E.newGame({ options: {} }, mul(5)); const j = JSON.stringify(s); assert.throws(() => E.act(s, 0, { type: "toggle", r: 5, c: 0 }), /board/); assert.throws(() => E.act(s, 0, { type: "next" }), /Tap a node/); E.act(s, 0, { type: "toggle", r: 1, c: 1 }); assert.strictEqual(JSON.stringify(s), j);
  E.solve(s.grid).forEach(([r, c]) => { s = E.act(s, 0, { type: "toggle", r, c, elapsedMs: 4000 }).state; }); assert.strictEqual(E.view(s, 0).elapsedMs, 4000); assert.strictEqual(E.view(s, 0).bestMoves, s.moves);
  const n = E.act(s, 0, { type: "next" }, mul(9)).state; assert.strictEqual(n.level, 2); assert.strictEqual(n.phase, "playing"); assert.strictEqual(n.moves, 0);
});
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
