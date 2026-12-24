"use strict";
const E = require("./engine.js"), assert = require("assert"), { mulberry } = require("../../tools/lib/strength.js");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const game = (n, o) => E.newGame({ players: n, names: ["A", "B", "C", "D"].slice(0, n), options: o }, mulberry(1));
const arm = (s, seed) => E.act(s, 0, { type: "arm" }, mulberry(seed || 4)).state;
t("the schedule is valid: decoys in order, spaced, and well before the true green", () => {
  for (let seed = 1; seed <= 200; seed++) for (const d of ["none", "few", "normal", "lots"]) { const s = arm(game(2, { decoys: d }), seed), v = E.view(s, 0); assert(v.signalAtMs >= 2200 && v.signalAtMs <= 6500);
    const n = v.decoys.length; assert(d !== "none" || n === 0); assert(n <= 3); v.decoys.forEach((x, i) => { assert(x.atMs >= 700); assert(x.atMs <= v.signalAtMs - 600, "decoy too late " + JSON.stringify(v)); if (i) assert(x.atMs - v.decoys[i - 1].atMs >= 500); }); }
});
t("the same seed gives the same schedule", () => assert.deepStrictEqual(E.view(arm(game(3), 9), 0), E.view(arm(game(3), 9), 0)));
t("a tap before the green is a false start: -1 point (never below 0) and the round ends", () => {
  let s = arm(game(3)); s.scores = [0, 2, 0]; let r = E.act(s, 1, { type: "tap" }); assert.deepStrictEqual(r.state.scores, [0, 1, 0]); assert.deepStrictEqual(E.view(r.state, 0).roundResult, { type: "falseStart", player: 1 }); assert.strictEqual(r.events[0].type, "falseStart");
  r = E.act(s, 0, { type: "tap" }); assert.deepStrictEqual(r.state.scores, [0, 2, 0]);
});
t("the first tap after the green wins the round; a later tap is refused", () => {
  let s = E.act(arm(game(2)), 0, { type: "signalLive" }).state; const r = E.act(s, 1, { type: "tap", reactionMs: 231 }); assert.deepStrictEqual(r.state.scores, [0, 1]); assert.deepStrictEqual(E.view(r.state, 0).roundResult, { type: "win", player: 1, reactionMs: 231 });
  assert.throws(() => E.act(r.state, 0, { type: "tap", reactionMs: 240 }), /Continue/);
});
t("you cannot tap before arming, and the input state is untouched", () => {
  const s = game(2), j = JSON.stringify(s); assert.throws(() => E.act(s, 0, { type: "tap" }), /Arm/); E.act(s, 0, { type: "arm" }, mulberry(2)); assert.strictEqual(JSON.stringify(s), j);
});
t("first to the target wins after the next click; the fastest draw is kept", () => {
  let s = game(2, { targetScore: 2 }), k = 0; const wins = [260, 180];
  for (const ms of wins) { s = E.act(E.act(s, 0, { type: "arm" }, mulberry(++k)).state, 0, { type: "signalLive" }).state; s = E.act(s, 0, { type: "tap", reactionMs: ms }).state; if (ms !== 180) s = E.act(s, 0, { type: "next" }).state; }
  assert.strictEqual(s.phase, "roundEnd"); s = E.act(s, 0, { type: "next" }).state; const v = E.view(s, 0); assert.strictEqual(v.phase, "over"); assert.strictEqual(v.winner, 0); assert.deepStrictEqual(v.fastestDraw, { player: 0, reactionMs: 180 });
});
t("best of five ends when the leader cannot be caught, and plays on while the lead is shared", () => {
  const duel = (s, who) => E.act(E.act(E.act(s, 0, { type: "arm" }, mulberry(3)).state, 0, { type: "signalLive" }).state, who, { type: "tap", reactionMs: 200 }).state;
  const next = s => E.act(s, 0, { type: "next" }).state;
  let s = game(2, { bestOf: 5 }); for (let i = 0; i < 3; i++) s = next(duel(s, 1));
  assert.strictEqual(s.phase, "over"); assert.strictEqual(s.winner, 1);
  s = game(3, { bestOf: 5 }); for (const w of [0, 1, 0, 1, 2]) s = next(duel(s, w)); assert.strictEqual(s.phase, "ready"); s = next(duel(s, 1)); assert.strictEqual(s.phase, "over"); assert.strictEqual(s.winner, 1); assert(E.awards(s).length);
});
t("the armed view carries only what the page needs and no secrets", () => { assert.deepStrictEqual(Object.keys(E.view(arm(game(2)), 0)).filter(k => ["decoys", "signalAtMs"].includes(k)).sort(), ["decoys", "signalAtMs"]); assert.strictEqual(E.view(game(2), 0).signalAtMs, undefined); });
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
