/* Unit, deadline, privacy and bot-strength tests for Ballpark */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const qs = require("./content/questions.json");
const { match, mulberry } = require("../../tools/lib/strength.js");

assert(qs.length >= 60, "Expected at least 60 questions");

// 1. Privacy & deadline contract (timeUp accepted ONLY from seat null)
{
  const rng = mulberry(10);
  let s = E.newGame({ players: 3, options: { rounds: 5 } }, rng);
  const dl = E.deadline(s);
  assert(dl && dl.key === "r0:guess" && dl.ms === 20000);
  assert.throws(() => E.act(s, 0, { type: "timeUp" }), /Only the round clock/);

  const q = s.deck[0];
  // View must not leak answer or other seats' guesses
  s = E.act(s, 0, { type: "guess", value: q.answer }).state;
  const v1 = E.view(s, 1);
  assert.strictEqual(v1.myGuess, null);
  assert.strictEqual(v1.question.answer, undefined);
  assert.strictEqual(v1.lastReveal, null);

  // Clock fires timeUp from seat null -> resolves round, deadline becomes null
  s = E.act(s, null, dl.action).state;
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(E.deadline(s), null);
  // Seat 0 hit exact bullseye -> 3 (closest) + 2 (bullseye) = 5 pts; seats 1,2 missed -> 0
  assert.deepStrictEqual(s.scores, [5, 0, 0]);
  assert.deepStrictEqual(E.ranking(s), [[0], [1, 2]]);
}

// 2. Hard beats Easy and Medium over 120 seeded games
{
  const hVsE = match(E, "hard", "easy", 120);
  const hVsM = match(E, "hard", "medium", 120);
  console.log(`ballpark hard-vs-easy: ${(hVsE * 100).toFixed(1)}%, hard-vs-medium: ${(hVsM * 100).toFixed(1)}%`);
  assert(hVsE >= 0.85, `Expected hard vs easy >= 85%, got ${(hVsE * 100).toFixed(1)}%`);
  assert(hVsM >= 0.70, `Expected hard vs medium >= 70%, got ${(hVsM * 100).toFixed(1)}%`);
}

console.log("ballpark tests ok");
