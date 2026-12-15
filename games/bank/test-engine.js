"use strict";
const assert = require("assert");
const E = require("./engine.js");

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 1. Scoring table unit tests
assert.deepStrictEqual(E.scoreSelection([1]), { score: 100, valid: true });
assert.deepStrictEqual(E.scoreSelection([5]), { score: 50, valid: true });
assert.deepStrictEqual(E.scoreSelection([2]), { score: 0, valid: false });
assert.deepStrictEqual(E.scoreSelection([1, 2]), { score: 0, valid: false }); // dead die rejected
assert.deepStrictEqual(E.scoreSelection([1, 1, 1]), { score: 1000, valid: true });
assert.deepStrictEqual(E.scoreSelection([4, 4, 4]), { score: 400, valid: true });
assert.deepStrictEqual(E.scoreSelection([4, 4, 4, 4]), { score: 800, valid: true });
assert.deepStrictEqual(E.scoreSelection([6, 6, 6, 6, 6]), { score: 1800, valid: true });
assert.deepStrictEqual(E.scoreSelection([1, 1, 1, 1, 1, 1]), { score: 4000, valid: true });
assert.deepStrictEqual(E.scoreSelection([1, 2, 3, 4, 5, 6]), { score: 1500, valid: true });
assert.deepStrictEqual(E.scoreSelection([2, 2, 4, 4, 6, 6]), { score: 750, valid: true });

// 2. Dice are drawn deterministically from rng
const gA = E.newGame({ players: 2, names: ["A", "B"] }, mulberry32(42));
const gB = E.newGame({ players: 2, names: ["A", "B"] }, mulberry32(42));
const rA = E.act(gA, 0, { type: "roll" }, mulberry32(101)).state;
const rB = E.act(gB, 0, { type: "roll" }, mulberry32(101)).state;
assert.deepStrictEqual(rA.tray, rB.tray, "same rng seed must produce identical dice");
const rC = E.act(gA, 0, { type: "roll" }, mulberry32(202)).state;
assert.notDeepStrictEqual(rA.tray, rC.tray, "different rng seeds should differ");

// 3. Hot tray: keeping all 6 dice resets diceLeft to 6
let hotState = E.newGame({ players: 2, names: ["A", "B"] }, mulberry32(1));
hotState.phase = "picking";
hotState.tray = [1, 2, 3, 4, 5, 6];
const afterHot = E.act(hotState, 0, { type: "keep", indices: [0, 1, 2, 3, 4, 5] }, mulberry32(1));
assert.strictEqual(afterHot.state.turnPoints, 1500);
assert.strictEqual(afterHot.state.diceLeft, 6);
assert.strictEqual(afterHot.events[0].hotTray, true);

// 4. Rejecting illegal keep (non-scoring die)
assert.throws(() => {
  E.act({ ...hotState, tray: [2, 3, 4, 6, 1, 5] }, 0, { type: "keep", indices: [0] }, mulberry32(1));
}, /scoring/);

// 5. Final round & termination test
function runGame(seed, levels) {
  const rng = mulberry32(seed);
  let s = E.newGame({ players: levels.length, names: levels.map((_, i) => "P" + i), options: { target: 3000 } }, rng);
  let steps = 0;
  while (!E.isOver(s) && steps < 600) {
    const p = s.turn;
    const mv = E.botDecide(E.view(s, p), levels[p], {}, rng);
    s = E.act(s, p, mv, rng).state;
    steps++;
  }
  assert.ok(E.isOver(s), "game must terminate within 600 steps (seed " + seed + ")");
  assert.ok(s.winner != null && s.winners.length >= 1);
  return s;
}

let hardWins = 0;
const N = 200;
for (let i = 1; i <= N; i++) {
  const hardSeat = i % 2;
  const levels = hardSeat === 0 ? ["hard", "easy"] : ["easy", "hard"];
  const end = runGame(1000 + i, levels);
  if (end.winners.includes(hardSeat)) hardWins++;
}
const hardPct = Math.round((hardWins / N) * 100);
// 6. ranking(state): valid ordering, tie grouping, immutability
const fin = runGame(9999, ["hard", "medium", "easy"]);
const snapBefore = JSON.stringify(fin);
const rk = E.ranking(fin);
assert.strictEqual(JSON.stringify(fin), snapBefore, "ranking must not mutate state");
assert.strictEqual(rk.flat().sort((a, b) => a - b).join(","), "0,1,2");
assert.ok(rk[0].includes(fin.winner), "winner must be in first group");
const tiedState = { ...fin, n: 3, scores: [2500, 3100, 2500], phase: "over", winner: 1, winners: [1] };
assert.deepStrictEqual(E.ranking(tiedState), [[1], [0, 2]], "equal scores must stay tied");

console.log("ok  scoring, rng determinism, hot tray, illegal keep, ranking, and termination");
console.log(`    hard-vs-easy win% (2p, ${N}g): ${hardPct}%`);
assert.ok(hardPct >= 60, "hard bot should beat easy bot clearly (got " + hardPct + "%)");
console.log("ALL OK");
