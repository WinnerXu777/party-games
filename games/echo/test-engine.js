/* Unit, deadline, survival and bot-strength tests for Echo Chamber */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { match, mulberry } = require("../../tools/lib/strength.js");

// 1. Growing pattern, survival, deadline from seat null only, ranking
{
  const rng = mulberry(31);
  let s = E.newGame({ players: 3, options: { maxRounds: 6 } }, rng);
  const dl = E.deadline(s);
  assert(dl && dl.key === "r0:echo" && dl.ms === 15000 + 3 * 1800);
  assert.throws(() => E.act(s, 0, { type: "timeUp" }), /Only the round clock/);

  const pat0 = E.view(s, 0).pattern;
  assert.strictEqual(pat0.length, 3);
  const wrong0 = [(pat0[0] + 1) % 4, pat0[1], pat0[2]];

  s = E.act(s, 0, { type: "echo", seq: pat0 }).state;   // pass (+3)
  s = E.act(s, 1, { type: "echo", seq: wrong0 }).state; // miss (eliminated)
  // Seat 2 misses clock -> timeUp from seat null eliminates seat 2
  s = E.act(s, null, dl.action).state;
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(E.deadline(s), null);
  assert.deepStrictEqual(s.alive, [true, false, false]);
  assert.deepStrictEqual(s.scores, [3, 0, 0]);
  assert.strictEqual(s.lastReveal.willEnd, true);

  s = E.act(s, 0, { type: "next" }).state;
  assert.strictEqual(E.isOver(s), true);
  assert.deepStrictEqual(E.ranking(s), [[0], [1, 2]]);
}

// 2. Hard beats Easy and Medium over 200 seeded games
{
  const hVsE = match(E, "hard", "easy", 200);
  const hVsM = match(E, "hard", "medium", 200);
  console.log(`echo hard-vs-easy: ${(hVsE * 100).toFixed(1)}%, hard-vs-medium: ${(hVsM * 100).toFixed(1)}%`);
  assert(hVsE >= 0.78, `Expected hard vs easy >= 78%, got ${(hVsE * 100).toFixed(1)}%`);
  assert(hVsM >= 0.62, `Expected hard vs medium >= 62%, got ${(hVsM * 100).toFixed(1)}%`);
}

console.log("echo tests ok");
