"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

test("hidden information: odd player's view does not say they are odd; words hidden after deal", () => {
  const rng = mulberry(71);
  let s = E.newGame({ players: 4, options: { wordPack: "food", clueRounds: 1 } }, rng);
  const oddIdx = s.odd;
  const oddV = E.view(s, oddIdx);
  assert.strictEqual(oddV.myWord, s.oddWord);
  assert.strictEqual("odd" in oddV, false);
  assert.strictEqual("tableWord" in oddV, false);
  assert.strictEqual("myWord" in E.view(s, null), false);

  // All players confirm seen -> clues phase
  for (let i = 0; i < 4; i++) s = E.act(s, i, { type: "seen" }, rng).state;
  assert.strictEqual(s.phase, "clues");
  assert.strictEqual("myWord" in E.view(s, oddIdx), false);
  assert.strictEqual("odd" in E.view(s, oddIdx), false);
});

test("voting: ties count as odd not caught (+3 to odd); caught odd gets guess chance", () => {
  const rng = mulberry(72);
  let s = E.newGame({ players: 4, options: { clueRounds: 1, targetScore: 6 } }, rng);
  s = Object.assign({}, s, { odd: 2, tableWord: "Coffee", oddWord: "Tea" });
  for (let i = 0; i < 4; i++) s = E.act(s, i, { type: "seen" }, rng).state;
  for (let i = 0; i < 4; i++) s = E.act(s, i, { type: "clueDone" }, rng).state;
  s = E.act(s, 0, { type: "startVote" }, rng).state;
  assert.throws(() => E.act(s, 0, { type: "vote", target: 0 }, rng), /yourself/);

  // Caught: 3 votes for seat 2 (odd)
  s = E.act(s, 0, { type: "vote", target: 2 }, rng).state;
  s = E.act(s, 1, { type: "vote", target: 2 }, rng).state;
  s = E.act(s, 2, { type: "vote", target: 0 }, rng).state;
  s = E.act(s, 3, { type: "vote", target: 2 }, rng).state;
  assert.strictEqual(s.phase, "guess");
  assert.deepStrictEqual(E.waitingOn(s), [2]);

  // Wrong guess -> correct voters (0, 1, 3) get +1 each
  s = E.act(s, 2, { type: "guess", word: "Soda" }, rng).state;
  assert.strictEqual(s.phase, "result");
  assert.deepStrictEqual(E.view(s, 0).scores, [1, 1, 0, 1]);
  assert.strictEqual(E.view(s, 0).odd, 2);
  assert.strictEqual(E.view(s, 0).tableWord, "Coffee");
});

test("caught odd guessing tableWord right still wins +3", () => {
  const rng = mulberry(73);
  let s = E.newGame({ players: 3, options: { clueRounds: 1, targetScore: 3 } }, rng);
  s = Object.assign({}, s, { odd: 1, tableWord: "Volcano", oddWord: "Mountain" });
  for (let i = 0; i < 3; i++) s = E.act(s, i, { type: "seen" }, rng).state;
  for (let i = 0; i < 3; i++) s = E.act(s, i, { type: "clueDone" }, rng).state;
  s = E.act(s, 0, { type: "startVote" }, rng).state;
  s = E.act(s, 0, { type: "vote", target: 1 }, rng).state;
  s = E.act(s, 1, { type: "vote", target: 0 }, rng).state;
  s = E.act(s, 2, { type: "vote", target: 1 }, rng).state;
  assert.strictEqual(s.phase, "guess");
  s = E.act(s, 1, { type: "guess", word: "volcano" }, rng).state;
  assert.deepStrictEqual(E.view(s, 0).scores, [0, 3, 0]);
  s = E.act(s, 0, { type: "next" }, rng).state;
  assert.strictEqual(E.isOver(s), true);
});

test("bots play full games cleanly across all levels", () => {
  const rng = mulberry(74);
  let s = E.newGame({ players: 4, options: { targetScore: 6 } }, rng);
  const mem = [{}, {}, {}, {}];
  const levels = ["easy", "medium", "hard", "hard"];
  for (let i = 0; i < 400 && !E.isOver(s); i++) {
    const p = E.waitingOn(s)[0];
    const r = E.act(s, p, E.botDecide(E.view(s, p), levels[p], mem[p], rng), rng);
    for (let q = 0; q < 4; q++) E.botObserve(E.view(r.state, q), r.events, levels[q], mem[q]);
    s = r.state;
  }
  assert.strictEqual(E.isOver(s), true);
});

console.log(n + " tests passed");
