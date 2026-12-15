"use strict";
const E = require("./engine.js"), assert = require("assert"), { mulberry } = require("../../tools/lib/strength.js");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
function game(n, o, seq) { const s = E.newGame({ players: n, names: ["A", "B", "C", "D"].slice(0, n), options: o }, mulberry(2)); if (seq) s.sequence = seq.slice(); return s; }
const tap = (s, p, pad) => E.act(s, p, { type: "tap", pad });
t("start: one pad, everyone alive with the same lives", () => { const s = game(3); assert.strictEqual(s.sequence.length, 1); assert.deepStrictEqual(s.lives, [1, 1, 1]); assert.strictEqual(game(2, { startLength: 2 }).sequence.length, 2); assert.strictEqual(game(2, { lives: 2 }).lives[0], 2); });
t("a full echo then one new pad extends the beat and passes the turn", () => {
  let s = game(3, {}, [2, 4]); s = E.act(s, 0, { type: "startEcho" }).state; s = tap(s, 0, 2).state; s = tap(s, 0, 4).state; assert.strictEqual(E.view(s, 0).progress, 2);
  const r = tap(s, 0, 1); assert.deepStrictEqual(r.state.sequence, [2, 4, 1]); assert.strictEqual(r.state.turn, 1); assert.strictEqual(r.state.phase, "listen"); assert.strictEqual(r.events[0].newLength, 3); assert.strictEqual(r.state.longestChain, 3);
});
t("a wrong pad loses a life, trims the beat by one and shows expected vs tapped", () => {
  let s = game(3, { lives: 2 }, [2, 4, 5]); s = E.act(s, 0, { type: "startEcho" }).state; s = tap(s, 0, 2).state; const r = tap(s, 0, 0);
  assert.strictEqual(r.state.phase, "miss"); assert.deepStrictEqual(r.state.lives, [1, 2, 2]); assert.deepStrictEqual(E.view(r.state, 1).lastMiss, { player: 0, expected: 4, actual: 0, eliminatedNow: false }); assert.deepStrictEqual(r.state.sequence, [2, 4]);
  const c = E.act(r.state, 0, { type: "continue" }).state; assert.strictEqual(c.turn, 1); assert.strictEqual(c.phase, "listen");
});
t("a beat of one or two pads is not trimmed; resetOnMiss restarts at one pad", () => {
  let s = game(2, {}, [1, 2]); s = E.act(s, 0, { type: "startEcho" }).state; assert.deepStrictEqual(tap(s, 0, 5).state.sequence, [1, 2]);
  s = game(2, { resetOnMiss: true }, [1, 2, 3, 4]); s = E.act(s, 0, { type: "startEcho" }).state; assert.strictEqual(tap(s, 0, (s.sequence[0] + 1) % 6).state.sequence.length, 1);
});
t("with 1 life a miss eliminates; eliminated players are skipped; the last one standing wins", () => {
  let s = game(4, {}, [0, 1, 2]); s = E.act(s, 0, { type: "startEcho" }).state; s = tap(s, 0, 5).state; assert.strictEqual(s.eliminated[0], true); s = E.act(s, 0, { type: "continue" }).state; assert.strictEqual(s.turn, 1);
  s = E.act(s, 1, { type: "startEcho" }).state; s = tap(s, 1, s.sequence[0]).state; s = tap(s, 1, s.sequence[1]).state; s = tap(s, 1, 3).state; assert.strictEqual(s.turn, 2);   // seat 1 echoes and extends
  s = E.act(s, 2, { type: "startEcho" }).state; s = tap(s, 2, 5).state; s = E.act(s, 2, { type: "continue" }).state; assert.strictEqual(s.turn, 3);
  s = E.act(s, 3, { type: "startEcho" }).state; s = tap(s, 3, (s.sequence[0] + 1) % 6).state; s = E.act(s, 3, { type: "continue" }).state; assert.strictEqual(s.phase, "over"); assert.strictEqual(s.winner, 1);
  assert.strictEqual(E.view(s, 0).longestChain, 3);
});
t("when only one player is left after a miss, continue ends the game", () => {
  let s = game(2, {}, [0, 1, 2]); s = E.act(s, 0, { type: "startEcho" }).state; s = tap(s, 0, 5).state; s = E.act(s, 0, { type: "continue" }).state; assert.strictEqual(s.phase, "over"); assert.strictEqual(E.view(s, 0).winner, 1);
});
t("any seat can press continue after a miss", () => { let s = game(3, {}, [0, 1, 2]); s = E.act(s, 0, { type: "startEcho" }).state; s = tap(s, 0, 5).state; assert.strictEqual(E.act(s, 2, { type: "continue" }).state.turn, 1); });
t("out-of-turn, bad pads and the input state", () => {
  const s = game(2), j = JSON.stringify(s); assert.throws(() => E.act(s, 1, { type: "startEcho" }), /turn/); const e = E.act(s, 0, { type: "startEcho" }).state; assert.throws(() => tap(e, 0, 9), /six pads/); assert.strictEqual(JSON.stringify(s), j);
});
t("bots: hard lasts longer than easy over 60 matches", () => {
  let hard = 0; for (let g = 0; g < 60; g++) { const r = mulberry(g + 5), lv = g % 2 ? ["easy", "hard"] : ["hard", "easy"]; let s = E.newGame({ players: 2 }, r), k = 0; while (!E.isOver(s) && k++ < 4000) { const p = s.turn; s = E.act(s, p, E.botDecide(E.view(s, p), lv[p], {}, r), r).state; } if (lv[s.winner] === "hard") hard++; }
  console.log("     hard won " + hard + " of 60"); assert(hard > 40);
});
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
