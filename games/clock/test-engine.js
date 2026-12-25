"use strict";
const E = require("./engine.js"), assert = require("assert"), { match, mulberry } = require("../../tools/lib/strength.js");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const mul = mulberry;
function game(n, o) { return E.newGame({ players: n, names: ["A", "B", "C", "D"].slice(0, n), options: Object.assign({ passPhone: true }, o) }, mul(3)); }
function play(s, times) { times.forEach((ms, i) => { s = E.act(s, i, { type: "beginTurn" }).state; s = E.act(s, i, { type: "stop", elapsedMs: ms }).state; }); return s; }
t("targets are multiples of 250 ms inside the chosen range", () => { for (let i = 1; i < 60; i++) { const s = E.newGame({ players: 2, options: {} }, mul(i)); assert(s.targetMs % 250 === 0 && s.targetMs >= 4000 && s.targetMs <= 12000); } });
t("players go in order and cannot go out of turn", () => { const s = game(3); assert.throws(() => E.act(s, 1, { type: "beginTurn" }), /turn/); assert.deepStrictEqual(E.waitingOn(s), [0]); });
t("other players' times stay hidden until everyone has stopped", () => {
  let s = game(3); s.targetMs = 7000; s = E.act(s, 0, { type: "beginTurn" }).state; s = E.act(s, 0, { type: "stop", elapsedMs: 6900 }).state;
  const v = E.view(s, 1); assert.strictEqual(v.attempts, undefined); assert(!JSON.stringify(v).includes("6900")); assert.deepStrictEqual(v.done, [true, false, false]); assert.strictEqual(v.turn, 1);
});
t("closest wins the round; within 100 ms is a bullseye worth 2", () => {
  let s = game(3); s.targetMs = 7000; s = play(s, [6500, 7080, 7400]); const v = E.view(s, 0);
  assert.strictEqual(v.phase, "result"); assert.deepStrictEqual(v.roundWinners, [1]); assert.strictEqual(v.bullseye, true); assert.deepStrictEqual(v.scores, [0, 2, 0]); assert.deepStrictEqual(v.attempts.map(a => a.deltaMs), [500, 80, 400]);
});
t("no bullseye gives the winner 1 point", () => { let s = game(3); s.targetMs = 7000; s = play(s, [6500, 7400, 8000]); assert.deepStrictEqual(E.view(s, 0).scores, [0, 1, 0]); assert.strictEqual(E.view(s, 0).bullseye, false); });
t("a tie for closest gives each tied player a point", () => { let s = game(3); s.targetMs = 7000; s = play(s, [6500, 7500, 8000]); assert.deepStrictEqual(E.view(s, 0).scores, [1, 1, 0]); assert.deepStrictEqual(E.view(s, 0).roundWinners, [0, 1]); });
t("first to the target score wins after the next click; ties break on the closest single stop", () => {
  let s = game(2, { targetScore: 2 }); s.targetMs = 7000; s = play(s, [7050, 9000]); assert.strictEqual(E.view(s, 0).phase, "result"); s = E.act(s, 0, { type: "next" }).state; assert.strictEqual(s.phase, "over"); assert.strictEqual(s.winner, 0); assert.strictEqual(E.view(s, 0).bestDeltaMs.player, 0);
});
t("on their own phones everybody presses at once, in any order, and times stay hidden until the last one", () => {
  let s = E.newGame({ players: 3, options: {} }, mul(3)); s.targetMs = 7000;
  assert.strictEqual(s.phase, "turn"); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]);
  s = E.act(s, 2, { type: "stop", elapsedMs: 6900 }).state; assert.strictEqual(E.view(s, 0).turn, null); assert(!JSON.stringify(E.view(s, 0)).includes("6900")); assert.deepStrictEqual(E.waitingOn(s), [0, 1]);
  assert.throws(() => E.act(s, 2, { type: "stop", elapsedMs: 7000 }), /already/);
  s = E.act(s, 0, { type: "stop", elapsedMs: 6000 }).state; s = E.act(s, 1, { type: "stop", elapsedMs: 8000 }).state;
  assert.strictEqual(s.phase, "result"); assert.deepStrictEqual(s.roundWinners, [2]); assert(E.autoNext(s)); assert(E.awards(s).length);
});
t("bad times are refused and the input state is untouched", () => {
  let s = game(2); s = E.act(s, 0, { type: "beginTurn" }).state; const j = JSON.stringify(s); assert.throws(() => E.act(s, 0, { type: "stop", elapsedMs: -5 }), /not valid/); assert.throws(() => E.act(s, 0, { type: "stop", elapsedMs: "abc" }), /not valid/); assert.strictEqual(JSON.stringify(s), j);
});
t("bots: hard beats easy over 60 two-player matches", () => { const share = match(E, "hard", "easy", 60); console.log("     hard's share vs easy: " + share.toFixed(2)); assert(share > 0.7); });
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
