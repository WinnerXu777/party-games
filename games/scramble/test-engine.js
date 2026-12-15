/* Unit, deadline, privacy, unique-scoring and bot-strength tests for Scramble Sprint */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { match, mulberry } = require("../../tools/lib/strength.js");

// 1. Unique-word scoring, privacy before reveal, deadline from seat null only
{
  const rng = mulberry(21);
  let s = E.newGame({ players: 2, options: { rounds: 3 } }, rng);
  const dl = E.deadline(s);
  assert(dl && dl.key === "r0:sprint" && dl.ms === 45000);
  assert.throws(() => E.act(s, 0, { type: "timeUp" }), /Only the round clock/);

  // Force known rack STAREDN for exact word test
  s = { ...s, racks: [{ letters: ["S","T","A","R","E","D","N"], rackKey: "ADENRST" }, ...s.racks.slice(1)] };

  s = E.act(s, 0, { type: "word", word: "star" }).state;   // 4-letter (shared -> 0)
  s = E.act(s, 0, { type: "word", word: "stare" }).state;  // 5-letter (unique -> 3)
  assert.throws(() => E.act(s, 0, { type: "word", word: "star" }), /already found/);
  assert.throws(() => E.act(s, 0, { type: "word", word: "zzz" }), /Use only the 7 letters/);

  // Seat 1 view must NOT leak seat 0's words
  const v1 = E.view(s, 1);
  assert.deepStrictEqual(v1.myWords, []);
  assert.strictEqual(JSON.stringify(v1).includes("stare"), false);

  s = E.act(s, 1, { type: "word", word: "star" }).state;   // duplicate with seat 0 -> 0
  s = E.act(s, 1, { type: "word", word: "ant" }).state;    // 3-letter unique -> 1

  // Trigger clock timeUp from seat null
  s = E.act(s, null, dl.action).state;
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(E.deadline(s), null);
  assert.deepStrictEqual(s.scores, [3, 1]);
  assert.deepStrictEqual(E.ranking(s), [[0], [1]]);
}

// 2. Hard beats Easy and Medium over 80 seeded games
{
  const hVsE = match(E, "hard", "easy", 80);
  const hVsM = match(E, "hard", "medium", 80);
  console.log(`scramble hard-vs-easy: ${(hVsE * 100).toFixed(1)}%, hard-vs-medium: ${(hVsM * 100).toFixed(1)}%`);
  assert(hVsE >= 0.85, `Expected hard vs easy >= 85%, got ${(hVsE * 100).toFixed(1)}%`);
  assert(hVsM >= 0.70, `Expected hard vs medium >= 70%, got ${(hVsM * 100).toFixed(1)}%`);
}

console.log("scramble tests ok");
