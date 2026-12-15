"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 4, options = {}, seed = 17) => E.newGame({ players, options }, mulberry(seed));

test("hidden information: answer and other guesses never appear in view before reveal", () => {
  let s = fresh(4, { rounds: 3 });
  const secretAns = s.cards[0].answer;
  assert.strictEqual("answer" in E.view(s, 0), false);
  assert.strictEqual("answer" in E.view(s, null), false);

  s = E.act(s, 0, { type: "submitGuess", value: 98765 }).state;
  assert.strictEqual(E.view(s, 0).myGuess, 98765);
  assert.strictEqual(E.view(s, 1).myGuess, null);
  assert.strictEqual(JSON.stringify(E.view(s, 1)).includes("98765"), false);
  assert.strictEqual(JSON.stringify(E.view(s, null)).includes("98765"), false);

  s = E.act(s, 1, { type: "submitGuess", value: 200 }).state;
  s = E.act(s, 2, { type: "submitGuess", value: 200 }).state;
  s = E.act(s, 3, { type: "submitGuess", value: 500 }).state;
  assert.strictEqual(s.phase, "bet");
  assert.strictEqual("answer" in E.view(s, 0), false);
  assert.strictEqual(JSON.stringify(E.view(s, 0)).includes('"answer"'), false);
  // Duplicate guesses (200) share one slot
  const slots = E.view(s, 0).slots;
  const s200 = slots.find(sl => sl.value === 200);
  assert.deepStrictEqual(s200.authors, [1, 2]);
  assert.strictEqual(slots[0].id, "low");
  assert.strictEqual(slots[0].odds, 6);
  assert(typeof secretAns === "number");
});

test("bets stay hidden during bet phase and reveal scores winning slot + author bonus", () => {
  let s = fresh(3, { rounds: 1, startingChips: 4 });
  // Force a known answer of 100
  s = Object.assign({}, s, { cards: [{ q: "Test Q", answer: 100, unit: "x" }] });
  s = E.act(s, 0, { type: "submitGuess", value: 50 }).state;
  s = E.act(s, 1, { type: "submitGuess", value: 90 }).state;
  s = E.act(s, 2, { type: "submitGuess", value: 150 }).state;
  // Slots: low (6:1), s0=50 (3:1), s1=90 (2:1, author 1), s2=150 (3:1)
  s = E.act(s, 0, { type: "placeBets", bets: [{ slotId: "s1", amount: 2 }] }).state;
  assert.strictEqual("bets" in E.view(s, 1), false);
  assert.strictEqual(E.view(s, 1).myBets.length, 0);
  assert.strictEqual(E.view(s, 0).myBets.length, 1);

  s = E.act(s, 1, { type: "placeBets", bets: [{ slotId: "s1", amount: 1 }, { slotId: "s2", amount: 1 }] }).state;
  s = E.act(s, 2, { type: "placeBets", bets: [{ slotId: "low", amount: 2 }] }).state;

  const v = E.view(s, 0);
  assert.strictEqual(v.phase, "reveal");
  assert.strictEqual(v.answer, 100);
  assert.strictEqual(v.winningSlot, "s1");
  // P0: 2 * 2 = 4; P1: 1 * 2 + 3 (author) = 5; P2: 0
  assert.deepStrictEqual(v.deltas, [4, 5, 0]);
  assert.deepStrictEqual(v.chips, [8, 9, 4]);
});

test("all too high wins when every guess exceeds answer", () => {
  let s = fresh(3, { rounds: 1, startingChips: 4 });
  s = Object.assign({}, s, { cards: [{ q: "Test Q", answer: 10, unit: "x" }] });
  s = E.act(s, 0, { type: "submitGuess", value: 50 }).state;
  s = E.act(s, 1, { type: "submitGuess", value: 80 }).state;
  s = E.act(s, 2, { type: "submitGuess", value: 120 }).state;
  s = E.act(s, 0, { type: "placeBets", bets: [{ slotId: "low", amount: 2 }] }).state;
  s = E.act(s, 1, { type: "placeBets", bets: [{ slotId: "s0", amount: 2 }] }).state;
  s = E.act(s, 2, { type: "placeBets", bets: [{ slotId: "s1", amount: 2 }] }).state;
  const v = E.view(s, null);
  assert.strictEqual(v.winningSlot, "low");
  assert.deepStrictEqual(v.deltas, [12, 0, 0]);
});

test("computer players: hard beats medium beats easy in head-to-head games", () => {
  const levels = ["easy", "medium", "hard"];
  const wins = { easy: 0, medium: 0, hard: 0 };
  let done = 0;
  for (let g = 0; g < 300; g++) {
    const rng = mulberry(1200 + g);
    const rot = g % 3;
    const seatLvl = i => levels[(i + rot) % 3];
    const mem = [{}, {}, {}];
    let s = E.newGame({ players: 3, options: { rounds: 7 } }, rng);
    for (let step = 0; step < 500 && !E.isOver(s); step++) {
      const p = E.waitingOn(s)[0];
      s = E.act(s, p, E.botDecide(E.view(s, p), seatLvl(p), mem[p], rng), rng).state;
    }
    if (E.isOver(s)) {
      const chips = E.view(s, null).chips;
      const top = Math.max(...chips);
      const winners = chips.map((c, i) => (c === top ? i : -1)).filter(i => i >= 0);
      winners.forEach(w => { wins[seatLvl(w)] += 1 / winners.length; });
      done++;
    }
  }
  console.log("    wins easy/medium/hard:", wins.easy.toFixed(1), wins.medium.toFixed(1), wins.hard.toFixed(1), "of", done);
  assert(done === 300);
  assert(wins.hard > wins.medium && wins.medium > wins.easy, "expected hard > medium > easy");
});

console.log(n + " tests passed");
