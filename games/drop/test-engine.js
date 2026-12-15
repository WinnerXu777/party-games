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

// 1. Standard drop & vertical 4-in-a-row win
let s = E.newGame({ players: 2, names: ["A", "B"] });
for (let i = 0; i < 3; i++) {
  s = E.act(s, 0, { type: "drop", col: 3, kind: "normal" }).state;
  s = E.act(s, 1, { type: "drop", col: 0, kind: "normal" }).state;
}
const winRes = E.act(s, 0, { type: "drop", col: 3, kind: "normal" });
assert.strictEqual(winRes.state.phase, "over");
assert.strictEqual(winRes.state.winner, 0);
assert.strictEqual(winRes.state.winLine.length, 4);

// 2. Anvil crushes the disc directly below it and consumes the 1 anvil charge
let sa = E.newGame({ players: 2, names: ["A", "B"] });
sa = E.act(sa, 0, { type: "drop", col: 2, kind: "normal" }).state; // P0 at (5,2)
const anv = E.act(sa, 1, { type: "drop", col: 2, kind: "anvil" });
assert.strictEqual(anv.events[0].crushed, true);
assert.strictEqual(anv.state.board[5][2], 1, "anvil must crush P0 disc at row 5 and occupy (5,2)");
assert.strictEqual(anv.state.board[4][2], null);
assert.strictEqual(anv.state.specials[1].anvil, 0);
assert.throws(() => E.act({ ...anv.state, turn: 1 }, 1, { type: "drop", col: 2, kind: "anvil" }), /already used/);

// 3. Row Shifter shifts landing row sideways and applies gravity
let sh = E.newGame({ players: 2, names: ["A", "B"] });
sh = E.act(sh, 0, { type: "drop", col: 0, kind: "normal" }).state; // (5,0)=0
const shRes = E.act(sh, 1, { type: "drop", col: 1, kind: "shiftR" }); // (5,1)=1 then row 5 shifts right => (5,1)=0, (5,2)=1
assert.strictEqual(shRes.state.board[5][1], 0);
assert.strictEqual(shRes.state.board[5][2], 1);
assert.strictEqual(shRes.state.specials[1].shift, 0);

// 4. Hard bot speed (< 200ms per move) and strength vs easy & medium
function playMatch(seed, levels) {
  const rng = mulberry32(seed);
  let st = E.newGame({ players: 2, names: ["P0", "P1"] }, rng);
  let maxHardMs = 0;
  let steps = 0;
  while (!E.isOver(st) && steps < 60) {
    const p = st.turn;
    const t0 = Date.now();
    const mv = E.botDecide(E.view(st, p), levels[p], {}, rng);
    const dt = Date.now() - t0;
    if (levels[p] === "hard" && dt > maxHardMs) maxHardMs = dt;
    st = E.act(st, p, mv, rng).state;
    steps++;
  }
  assert.ok(E.isOver(st), "match must finish");
  return { winner: st.winner, draw: st.draw, maxHardMs };
}

let hardVsEasy = 0, hardVsMed = 0, worstMs = 0;
const N = 20;
for (let i = 1; i <= N; i++) {
  const seat = i % 2;
  const r1 = playMatch(500 + i, seat === 0 ? ["hard", "easy"] : ["easy", "hard"]);
  if (r1.winner === seat) hardVsEasy++;
  if (r1.maxHardMs > worstMs) worstMs = r1.maxHardMs;

  const r2 = playMatch(700 + i, seat === 0 ? ["hard", "medium"] : ["medium", "hard"]);
  if (r2.winner === seat) hardVsMed++;
  if (r2.maxHardMs > worstMs) worstMs = r2.maxHardMs;
}
const pEasy = Math.round((hardVsEasy / N) * 100);
const pMed = Math.round((hardVsMed / N) * 100);
// 5. ranking(state): winner first, draw is [[0,1]], immutability
const snapWin = JSON.stringify(winRes.state);
assert.deepStrictEqual(E.ranking(winRes.state), [[0], [1]]);
assert.strictEqual(JSON.stringify(winRes.state), snapWin, "ranking must not mutate state");
assert.deepStrictEqual(E.ranking({ ...winRes.state, winner: null, draw: true }), [[0, 1]], "draw must return [[0,1]]");

console.log("ok  gravity, 4-in-a-row, Anvil crush, Row Shifter, single-use special guard, ranking");
console.log(`    win% (${N}g): hard-vs-easy=${pEasy}%  hard-vs-medium=${pMed}%  maxHardMove=${worstMs}ms`);
assert.ok(pEasy >= 85, "hard should beat easy clearly (got " + pEasy + "%)");
assert.ok(pMed >= 70, "hard should beat medium clearly (got " + pMed + "%)");
assert.ok(worstMs < 200, "hard bot move exceeded 200ms (" + worstMs + "ms)");
console.log("ALL OK");
