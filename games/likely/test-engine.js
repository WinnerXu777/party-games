"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 4, options = {}, seed = 7) => E.newGame({ players, options }, mulberry(seed));

test("start: prompt phase waits on seat 0, has valid prompt and zero scores", () => {
  const s = fresh(4, { rounds: 5 });
  const v = E.view(s, 0);
  assert.strictEqual(v.phase, "prompt");
  assert.strictEqual(v.round, 1);
  assert.strictEqual(v.totalRounds, 5);
  assert(typeof v.prompt === "string" && v.prompt.length > 5);
  assert.deepStrictEqual(E.waitingOn(s), [0]);
  assert.deepStrictEqual(v.scores, [0, 0, 0, 0]);
});

test("simultaneous voting: waitingOn lists unvoted seats, votes stay hidden until reveal", () => {
  let s = E.act(fresh(4, { rounds: 3 }), 0, { type: "startVote" }).state;
  assert.strictEqual(s.phase, "vote");
  assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2, 3]);

  s = E.act(s, 2, { type: "vote", target: 1 }).state;
  assert.deepStrictEqual(E.waitingOn(s), [0, 1, 3]);

  // Seat 2 sees their own vote; seat 0 and public view must not see seat 2's vote
  assert.strictEqual(E.view(s, 2).myVote, 1);
  assert.strictEqual(E.view(s, 0).myVote, null);
  assert.strictEqual("votes" in E.view(s, 0), false);
  assert.strictEqual("votes" in E.view(s, null), false);
  assert.strictEqual("myVote" in E.view(s, null), false);

  // Double vote rejected
  assert.throws(() => E.act(s, 2, { type: "vote", target: 0 }), /already voted/);
});

test("self-vote toggle enforced", () => {
  let s = E.act(fresh(3, { allowSelfVote: false }), 0, { type: "startVote" }).state;
  assert.throws(() => E.act(s, 0, { type: "vote", target: 0 }), /yourself/);
  s = E.act(s, 0, { type: "vote", target: 1 }).state;
  assert.strictEqual(E.view(s, 0).myVote, 1);
});

test("scoring and ties: tied winners share the crown; voters for any winner get +1", () => {
  let s = E.act(fresh(4, { rounds: 2 }), 0, { type: "startVote" }).state;
  s = E.act(s, 0, { type: "vote", target: 1 }).state;
  s = E.act(s, 1, { type: "vote", target: 2 }).state;
  s = E.act(s, 2, { type: "vote", target: 1 }).state;
  const r = E.act(s, 3, { type: "vote", target: 2 });
  s = r.state;
  assert.strictEqual(s.phase, "reveal");
  const v = E.view(s, 0);
  assert.deepStrictEqual(v.tally, [0, 2, 2, 0]);
  assert.deepStrictEqual(v.winners, [1, 2]);
  assert.deepStrictEqual(v.deltas, [1, 1, 1, 1]);
  assert.deepStrictEqual(v.scores, [1, 1, 1, 1]);
  assert.strictEqual(v.crowns[1].length, 1);
  assert.strictEqual(v.crowns[2].length, 1);
  assert.strictEqual(v.crowns[0].length, 0);
});

test("game finishes after totalRounds", () => {
  let s = fresh(3, { rounds: 1 });
  s = E.act(s, 0, { type: "startVote" }).state;
  s = E.act(s, 0, { type: "vote", target: 0 }).state;
  s = E.act(s, 1, { type: "vote", target: 0 }).state;
  s = E.act(s, 2, { type: "vote", target: 1 }).state;
  assert.strictEqual(s.phase, "reveal");
  assert.deepStrictEqual(E.view(s, null).scores, [1, 1, 0]);
  s = E.act(s, 0, { type: "next" }).state;
  assert.strictEqual(s.phase, "over");
  assert.strictEqual(E.isOver(s), true);
  assert.deepStrictEqual(E.waitingOn(s), []);
});

test("bots play full games cleanly across all levels", () => {
  const rng = mulberry(42);
  let s = E.newGame({ players: 4, options: { rounds: 5 } }, rng);
  const mem = [{}, {}, {}, {}];
  const levels = ["easy", "medium", "hard", "hard"];
  for (let step = 0; step < 200 && !E.isOver(s); step++) {
    const p = E.waitingOn(s)[0];
    const a = E.botDecide(E.view(s, p), levels[p], mem[p], rng);
    const r = E.act(s, p, a, rng);
    for (let q = 0; q < 4; q++) E.botObserve(E.view(r.state, q), r.events, levels[q], mem[q]);
    s = r.state;
  }
  assert.strictEqual(E.isOver(s), true);
});

console.log(n + " tests passed");
