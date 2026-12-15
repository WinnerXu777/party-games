"use strict";
const assert = require("assert");
const E = require("./engine.js");
const Q = require("./content/questions.json");

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 1. Validate 200-question bilingual bank
assert.strictEqual(Q.length, 200, "must have 200 questions");
const cats = {};
Q.forEach((q, idx) => {
  assert.ok(q.en && q.zh, "missing en/zh at " + idx);
  assert.strictEqual(q.choicesEn.length, 4);
  assert.strictEqual(q.choicesZh.length, 4);
  assert.ok([1, 2, 3].includes(q.difficulty));
  assert.ok([0, 1, 2, 3].includes(q.answer));
  cats[q.category] = (cats[q.category] || 0) + 1;
});
assert.strictEqual(Object.keys(cats).length, 8, "must have 8 categories");

// 2. Answer stays hidden in view() during question phase
const rng = mulberry32(42);
let s = E.newGame({ players: 3, names: ["A", "B", "C"], options: { rounds: 5 } }, rng);
for (const seat of [null, 0, 1, 2]) {
  const v = E.view(s, seat);
  assert.strictEqual(v.phase, "question");
  assert.strictEqual(v.question.answer, undefined, "answer must never leak in question view");
  assert.strictEqual(v.reveal, undefined, "reveal must not exist during question");
}

// 3. Reject duplicate answer & verify speed scoring
const trueAns = s.deck[0].answer;
const wrongAns = (trueAns + 1) % 4;
s = E.act(s, 0, { type: "answer", choice: trueAns, ms: 1500 }, rng).state;
assert.throws(() => E.act(s, 0, { type: "answer", choice: trueAns, ms: 2000 }, rng), /already locked/);
s = E.act(s, 1, { type: "answer", choice: trueAns, ms: 9000 }, rng).state;
// Player 2 doesn't answer; test timeUp reveals the round
const rev = E.act(s, 0, { type: "timeUp" }, rng);
assert.strictEqual(rev.state.phase, "reveal");
const rv = E.view(rev.state, 0);
assert.strictEqual(rv.reveal.answer, trueAns);
assert.ok(rv.reveal.gained[0] > rv.reveal.gained[1], "faster correct answer must score higher");
assert.strictEqual(rv.reveal.gained[2], 0, "unanswered player scores 0");

// 4. Bot accuracy calibration across 200 questions
const results = { easy: 0, medium: 0, hard: 0 };
const brng = mulberry32(777);
for (let i = 0; i < Q.length; i++) {
  const q = Q[i];
  const fakeView = {
    phase: "question",
    question: { id: q.id, category: q.category, difficulty: q.difficulty, en: q.en, zh: q.zh, choicesEn: q.choicesEn, choicesZh: q.choicesZh }
  };
  for (const lv of ["easy", "medium", "hard"]) {
    const mv = E.botDecide(fakeView, lv, {}, brng);
    if (mv.choice === q.answer) results[lv]++;
  }
}
const pct = lv => Math.round((results[lv] / Q.length) * 100);
// 5. ranking(state): valid ordering, tie grouping, immutability
const snapRev = JSON.stringify(rev.state);
const rkRev = E.ranking(rev.state);
assert.strictEqual(JSON.stringify(rev.state), snapRev, "ranking must not mutate state");
assert.deepStrictEqual(rkRev, [[0], [1], [2]]);
const tiedQ = { ...rev.state, n: 4, scores: [1200, 1800, 1200, 500], phase: "over", winner: 1, winners: [1] };
assert.deepStrictEqual(E.ranking(tiedQ), [[1], [0, 2], [3]], "equal quiz points must stay tied");

console.log("ok  200 bilingual questions, answer privacy, duplicate rejection, speed scoring, timeUp, ranking");
console.log(`    bot accuracy (200q): easy=${pct("easy")}%  medium=${pct("medium")}%  hard=${pct("hard")}%`);
assert.ok(pct("easy") >= 35 && pct("easy") <= 58, "easy accuracy out of range");
assert.ok(pct("medium") >= 60 && pct("medium") <= 80, "medium accuracy out of range");
assert.ok(pct("hard") >= 80 && pct("hard") <= 96, "hard accuracy out of range");
console.log("ALL OK");
