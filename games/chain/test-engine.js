/* Unit tests for Once Upon a Chain */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const words = require("./content/words.json");
const { mulberry } = require("../../tools/lib/strength.js");

// 1. Word list & templates requirements
assert.strictEqual(words.length, 200, "Word list must have 200 words");
assert.strictEqual(new Set(words).size, 200, "All 200 words must be unique");
assert(E.TEMPLATES_COUNT >= 15, "Must have at least 15 bot templates");

// 2. Write validation, anonymous vote view, own-vote refused, non-existent vote refused, scoring
{
  const rng = mulberry(101);
  let s = E.newGame({ players: 3, names: ["Alice", "Bob", "Cara"], options: { rounds: 3 } }, rng);
  const w = s.roundWords[0];
  assert.strictEqual(w.length, 3);

  // Reject empty, too long, or missing required words
  assert.throws(() => E.act(s, 0, { type: "submit", text: "   " }), /Write a sentence/);
  assert.throws(() => E.act(s, 0, { type: "submit", text: w[0] + " " + "x".repeat(145) }), /140 characters/);
  assert.throws(() => E.act(s, 0, { type: "submit", text: "Nothing relevant here at all." }), /Use at least one/);

  s = E.act(s, 0, { type: "submit", text: `  A bright ${w[0]} jumped over the ${w[1]}.  ` }).state;
  s = E.act(s, 1, { type: "submit", text: `The ${w[1]} hid a ${w[2]} inside.` }).state;
  // Seat 2 misses write -> timeUp
  s = E.act(s, 0, { type: "timeUp" }).state;
  assert.strictEqual(s.phase, "vote");
  assert.strictEqual(s.ballot.length, 2, "Missing sentence must not be on ballot");

  // View during vote MUST NOT show author names or author property on ballots
  const v0 = E.view(s, 0);
  const ballotJson = JSON.stringify(v0.ballot);
  assert.strictEqual(ballotJson.includes("Alice"), false);
  assert.strictEqual(ballotJson.includes("Bob"), false);
  assert.strictEqual(ballotJson.includes("Cara"), false);
  assert.strictEqual(ballotJson.includes('"author"'), false);

  const myEntry = v0.ballot.find(b => b.isMine);
  const bobEntry = v0.ballot.find(b => !b.isMine);
  assert(myEntry && bobEntry);

  // Own-vote refused
  assert.throws(() => E.act(s, 0, { type: "vote", id: myEntry.id }), /cannot vote for your own/);
  // Non-existent sentence refused
  assert.throws(() => E.act(s, 0, { type: "vote", id: "b99" }), /exists on the ballot/);

  // Seat 0 votes for Bob; Seat 2 votes for Bob; Seat 1 misses vote via timeUp (skipped, not random)
  s = E.act(s, 0, { type: "vote", id: bobEntry.id }).state;
  s = E.act(s, 2, { type: "vote", id: bobEntry.id }).state;
  s = E.act(s, 2, { type: "timeUp" }).state;
  assert.strictEqual(s.phase, "reveal");
  // Bob got 2 votes + 1 round-winner bonus = 3 pts; Alice 0; Cara 0
  assert.deepStrictEqual(s.scores, [0, 3, 0]);
  assert.deepStrictEqual(s.lastReveal.missing, [2]);

  // Ranking & immutability
  const snap = JSON.stringify(s);
  assert.deepStrictEqual(E.ranking(s), [[1], [0, 2]]);
  assert.strictEqual(JSON.stringify(s), snap);
}

// 3. Full game with bots finishes cleanly
{
  const rng = mulberry(202);
  let s = E.newGame({ players: 5, options: { rounds: 5 } }, rng);
  let steps = 0;
  while (!E.isOver(s) && steps < 300) {
    const w = E.waitingOn(s);
    const p = w[0];
    const lv = p % 3 === 0 ? "hard" : p % 3 === 1 ? "medium" : "easy";
    const a = E.botDecide(E.view(s, p), lv, {}, rng);
    s = E.act(s, p, a, rng).state;
    steps++;
  }
  assert.strictEqual(E.isOver(s), true);
  assert.strictEqual(E.ranking(s).flat().length, 5);
}

// Room clock: writing then voting close on the server's clock, with a grace for last-second submissions
{
  const s0 = E.newGame({ players: 3 }, () => 0.42);
  const d = E.deadline(s0);
  assert.deepStrictEqual(d, { key: "r0:write", ms: 62000, action: { type: "timeUp" } });
  const s1 = E.act(s0, null, d.action).state;
  assert.notStrictEqual(s1.phase, "write");
  assert(E.deadline(s1) === null || E.deadline(s1).key !== d.key);
}
console.log("chain tests ok");
