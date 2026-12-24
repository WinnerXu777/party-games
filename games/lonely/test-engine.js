/* Unit and bot-strength tests for Lonely Number */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { mulberry } = require("../../tools/lib/strength.js");

// 1. Range & basic setup
for (let n = 3; n <= 8; n++) {
  const s = E.newGame({ players: n }, mulberry(100 + n));
  assert.strictEqual(s.maxNum, n + 3, `maxNum for ${n} players`);
  assert.strictEqual(s.totalRounds, 8);
  assert.deepStrictEqual(E.waitingOn(s), Array.from({ length: n }, (_, i) => i));
}

// 2. Two-step pick & change, plus no leak before reveal
{
  let s = E.newGame({ players: 4, options: { rounds: 5 } }, mulberry(1));
  assert.throws(() => E.act(s, 0, { type: "lock" }), /Pick a number/);
  s = E.act(s, 0, { type: "pick", n: 2 }).state;
  s = E.act(s, 0, { type: "pick", n: 5 }).state; // change before lock
  s = E.act(s, 0, { type: "lock" }).state;
  assert.throws(() => E.act(s, 0, { type: "pick", n: 1 }), /already locked/);

  // View leak check: seat 1 and spectator must not see seat 0's pick (5)
  const v1 = E.view(s, 1);
  assert.strictEqual(v1.myPick, null);
  assert.strictEqual(v1.lastReveal, null);
  assert.deepStrictEqual(v1.locked, [true, false, false, false]);
  assert.strictEqual(JSON.stringify(v1).includes('"picks"'), false);

  const v0 = E.view(s, 0);
  assert.strictEqual(v0.myPick, 5);
  assert.strictEqual(v0.myLocked, true);

  // Finish round: 0->5, 1->1, 2->1, 3->3  => 1 clashes, 3 is lowest unique -> seat 3 wins 3 pts
  s = E.act(s, 1, { type: "lock", n: 1 }).state;
  s = E.act(s, 2, { type: "lock", n: 1 }).state;
  s = E.act(s, 3, { type: "lock", n: 3 }).state;
  assert.strictEqual(s.phase, "reveal");
  assert.deepStrictEqual(s.scores, [0, 0, 0, 3]);
  assert.strictEqual(s.lastReveal.winningNumber, 3);
  assert.strictEqual(s.lastReveal.winner, 3);

  // Next round: no unique numbers (all clash: 2,2,4,4) => nobody scores
  s = E.act(s, 0, { type: "next" }).state;
  assert.strictEqual(s.phase, "pick");
  s = E.act(s, 0, { type: "lock", n: 2 }).state;
  s = E.act(s, 1, { type: "lock", n: 2 }).state;
  s = E.act(s, 2, { type: "lock", n: 4 }).state;
  s = E.act(s, 3, { type: "lock", n: 4 }).state;
  assert.strictEqual(s.phase, "reveal");
  assert.strictEqual(s.lastReveal.winningNumber, null);
  assert.strictEqual(s.lastReveal.winner, null);
  assert.deepStrictEqual(s.scores, [0, 0, 0, 3]);
}

// 3. Ranking & immutability with ties
{
  let s = E.newGame({ players: 4, options: { rounds: 5 } }, mulberry(2));
  const before = JSON.stringify(s);
  const r0 = E.ranking(s);
  assert.deepStrictEqual(r0, [[0, 1, 2, 3]]);
  assert.strictEqual(JSON.stringify(s), before);

  // Give seat 2 and seat 0 one win each (3 pts), seat 1 two wins (6 pts), seat 3 zero
  const rounds = [
    [1, 2, 1, 2], // none
    [4, 1, 2, 2], // seat 1 (1)
    [4, 1, 3, 3], // round 3 is a twist round, highest unique wins: seat 0 (4)
    [1, 5, 2, 5], // seat 0 (1)
    [5, 5, 1, 4]  // seat 2 (1)
  ];
  for (let i = 0; i < rounds.length; i++) {
    for (let p = 0; p < 4; p++) s = E.act(s, p, { type: "lock", n: rounds[i][p] }).state;
    s = E.act(s, 0, { type: "next" }).state;
  }
  assert.strictEqual(E.isOver(s), true);
  assert.deepStrictEqual(s.scores, [6, 3, 3, 0]);
  const r = E.ranking(s);
  assert.deepStrictEqual(r, [[0], [1, 2], [3]]);
}

// 4. Full game always ends via autoplay
{
  const rng = mulberry(42);
  let s = E.newGame({ players: 6, options: { rounds: 12 } }, rng);
  let steps = 0;
  while (!E.isOver(s) && steps < 500) {
    const w = E.waitingOn(s);
    assert(w.length > 0);
    s = E.act(s, w[0], E.autoplay(s, w[0], rng), rng).state;
    steps++;
  }
  assert.strictEqual(E.isOver(s), true);
}

// 5. Hard beats Easy over 300 seeded 4-player games (1 hard vs 3 easy)
{
  const GAMES = 300;
  let hardWins = 0;
  let hardPts = 0;
  let easyAvgPts = 0;
  for (let g = 0; g < GAMES; g++) {
    const rng = mulberry(9000 + g);
    const hardSeat = g % 4;
    const mem = [{}, {}, {}, {}];
    let s = E.newGame({ players: 4, options: { rounds: 8 } }, rng);
    while (!E.isOver(s)) {
      const w = E.waitingOn(s);
      for (const p of w) {
        const lv = p === hardSeat ? "hard" : "easy";
        const a = E.botDecide(E.view(s, p), lv, mem[p], rng);
        s = E.act(s, p, a, rng).state;
        if (E.isOver(s)) break;
      }
    }
    const rk = E.ranking(s);
    if (rk[0].includes(hardSeat)) hardWins += 1 / rk[0].length;
    hardPts += s.scores[hardSeat];
    for (let p = 0; p < 4; p++) if (p !== hardSeat) easyAvgPts += s.scores[p] / 3;
  }
  const winRate = hardWins / GAMES;
  const avgH = hardPts / GAMES;
  const avgE = easyAvgPts / GAMES;
  console.log(`lonely hard-vs-3-easy (300 games): winShare=${(winRate * 100).toFixed(1)}%, avgPts hard=${avgH.toFixed(2)} vs easy=${avgE.toFixed(2)}`);
  assert(winRate > 0.45, `Expected hard to beat easy baseline (25%), got ${(winRate * 100).toFixed(1)}%`);
  assert(avgH > avgE * 1.4, `Expected hard avg points (${avgH.toFixed(2)}) clearly above easy (${avgE.toFixed(2)})`);
}

console.log("lonely tests ok");
