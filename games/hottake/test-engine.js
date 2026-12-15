"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 4, options = {}, seed = 11) => E.newGame({ players, options }, mulberry(seed));

test("start: take phase waits on seat 0 with valid hot take", () => {
  const s = fresh(4, { rounds: 6 });
  const v = E.view(s, 0);
  assert.strictEqual(v.phase, "take");
  assert.strictEqual(v.round, 1);
  assert.strictEqual(v.totalRounds, 6);
  assert(typeof v.take === "string" && v.take.length > 5);
  assert.deepStrictEqual(E.waitingOn(s), [0]);
});

test("secret lock-in: picks hidden from other players and public view until reveal", () => {
  let s = E.act(fresh(3, { rounds: 2 }), 0, { type: "startLock" }).state;
  assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]);
  s = E.act(s, 1, { type: "lock", stance: "agree", predict: "disagree" }).state;
  assert.deepStrictEqual(E.waitingOn(s), [0, 2]);

  assert.deepStrictEqual(E.view(s, 1).myPick, { stance: "agree", predict: "disagree" });
  assert.strictEqual(E.view(s, 0).myPick, null);
  assert.strictEqual("picks" in E.view(s, 0), false);
  assert.strictEqual("picks" in E.view(s, null), false);
  assert.strictEqual("myPick" in E.view(s, null), false);
  assert.throws(() => E.act(s, 1, { type: "lock", stance: "depends", predict: "depends" }), /already/);
});

test("scoring: +2 for sole majority prediction, 0 for wrong", () => {
  let s = E.act(fresh(4, { rounds: 2 }), 0, { type: "startLock" }).state;
  s = E.act(s, 0, { type: "lock", stance: "disagree", predict: "disagree" }).state;
  s = E.act(s, 1, { type: "lock", stance: "disagree", predict: "agree" }).state;
  s = E.act(s, 2, { type: "lock", stance: "agree", predict: "disagree" }).state;
  s = E.act(s, 3, { type: "lock", stance: "depends", predict: "depends" }).state;
  const v = E.view(s, 0);
  assert.strictEqual(v.phase, "reveal");
  assert.deepStrictEqual(v.counts, { agree: 1, depends: 1, disagree: 2 });
  assert.deepStrictEqual(v.majority, ["disagree"]);
  assert.deepStrictEqual(v.deltas, [2, 0, 2, 0]);
  assert.deepStrictEqual(v.scores, [2, 0, 2, 0]);
});

test("scoring: +1 for predicting any tied-top majority stance", () => {
  let s = E.act(fresh(4, { rounds: 1 }), 0, { type: "startLock" }).state;
  s = E.act(s, 0, { type: "lock", stance: "agree", predict: "agree" }).state;
  s = E.act(s, 1, { type: "lock", stance: "agree", predict: "depends" }).state;
  s = E.act(s, 2, { type: "lock", stance: "disagree", predict: "disagree" }).state;
  s = E.act(s, 3, { type: "lock", stance: "disagree", predict: "agree" }).state;
  const v = E.view(s, 0);
  assert.deepStrictEqual(v.majority, ["agree", "disagree"]);
  assert.deepStrictEqual(v.deltas, [1, 0, 1, 1]);
  s = E.act(s, 0, { type: "next" }).state;
  assert.strictEqual(E.isOver(s), true);
  assert.deepStrictEqual(E.waitingOn(s), []);
});

test("bots complete full games across all levels", () => {
  const rng = mulberry(99);
  let s = E.newGame({ players: 5, options: { rounds: 6 } }, rng);
  const mem = Array.from({ length: 5 }, () => ({}));
  const levels = ["easy", "medium", "hard", "medium", "hard"];
  for (let i = 0; i < 300 && !E.isOver(s); i++) {
    const p = E.waitingOn(s)[0];
    const r = E.act(s, p, E.botDecide(E.view(s, p), levels[p], mem[p], rng), rng);
    for (let q = 0; q < 5; q++) E.botObserve(E.view(r.state, q), r.events, levels[q], mem[q]);
    s = r.state;
  }
  assert.strictEqual(E.isOver(s), true);
});

console.log(n + " tests passed");
