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

// 1. Board sizes 4, 5, 6
[4, 5, 6].forEach(size => {
  const s = E.newGame({ players: 2, names: ["A", "B"], options: { size } });
  assert.strictEqual(s.size, size);
  assert.strictEqual(s.remainingBoxes, size * size);
  const expectedEdges = 2 * size * (size + 1);
  assert.strictEqual(E.actions(s, 0).length, expectedEdges);
});

// 2. Completing a box grants an extra turn; duplicate edge is rejected
let s = E.newGame({ players: 2, names: ["A", "B"], options: { size: 4 } });
s = E.act(s, 0, { type: "draw", o: "h", r: 0, c: 0 }).state;
assert.strictEqual(s.turn, 1);
assert.throws(() => E.act(s, 1, { type: "draw", o: "h", r: 0, c: 0 }), /already a fence/);
s = E.act(s, 1, { type: "draw", o: "h", r: 1, c: 0 }).state;
s = E.act(s, 0, { type: "draw", o: "v", r: 0, c: 0 }).state;
const res = E.act(s, 1, { type: "draw", o: "v", r: 0, c: 1 });
assert.strictEqual(res.state.boxes[0][0], 1);
assert.strictEqual(res.state.scores[1], 1);
assert.strictEqual(res.state.turn, 1, "claiming a field must grant an extra turn");
assert.strictEqual(res.events[0].claimed.length, 1);

// 3. Bot strength: hard beats medium and easy clearly
function playMatch(seed, levels, size) {
  const rng = mulberry32(seed);
  let st = E.newGame({ players: 2, names: ["P0", "P1"], options: { size } }, rng);
  let steps = 0;
  while (!E.isOver(st) && steps < 400) {
    const p = st.turn;
    const mv = E.botDecide(E.view(st, p), levels[p], {}, rng);
    st = E.act(st, p, mv, rng).state;
    steps++;
  }
  assert.ok(E.isOver(st), "match must finish");
  assert.strictEqual(st.scores[0] + st.scores[1], size * size);
  return st;
}

let hardVsEasy = 0, hardVsMed = 0;
const N = 80;
for (let i = 1; i <= N; i++) {
  const seat = i % 2;
  const e1 = playMatch(2000 + i, seat === 0 ? ["hard", "easy"] : ["easy", "hard"], 4);
  if (e1.winners.includes(seat)) hardVsEasy++;
  const e2 = playMatch(4000 + i, seat === 0 ? ["hard", "medium"] : ["medium", "hard"], 4);
  if (e2.winners.includes(seat)) hardVsMed++;
}
const pEasy = Math.round((hardVsEasy / N) * 100);
const pMed = Math.round((hardVsMed / N) * 100);
// 4. ranking(state): valid ordering, tie grouping, immutability
const fin = playMatch(8888, ["hard", "medium"], 4);
const snapBefore = JSON.stringify(fin);
const rk = E.ranking(fin);
assert.strictEqual(JSON.stringify(fin), snapBefore, "ranking must not mutate state");
assert.strictEqual(rk.flat().sort((a, b) => a - b).join(","), "0,1");
assert.ok(rk[0].includes(fin.winner), "winner must be in first group");
const tiedState = { ...fin, n: 3, scores: [5, 8, 5], phase: "over", winner: 1, winners: [1] };
assert.deepStrictEqual(E.ranking(tiedState), [[1], [0, 2]], "equal fields must stay tied");

console.log("ok  board sizes 4/5/6, extra turn on claim, duplicate rejection, ranking");
console.log(`    4x4 win% (${N}g): hard-vs-easy=${pEasy}%  hard-vs-medium=${pMed}%`);
assert.ok(pEasy >= 90, "hard should dominate easy (got " + pEasy + "%)");
assert.ok(pMed >= 65, "hard should clearly beat medium via chain counting (got " + pMed + "%)");
console.log("ALL OK");
