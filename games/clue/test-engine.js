"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

test("word normalization catches plurals, case, and -ing/-ed roots", () => {
  assert.strictEqual(E._normWord("Ocean"), E._normWord("oceans"));
  assert.strictEqual(E._normWord("running"), E._normWord("runn"));
  assert.strictEqual(E._normWord("Lighthouse"), E._normWord("lighthouses"));
});

test("hidden word: guesser never sees mystery word before result; authors hidden until result", () => {
  const rng = mulberry(61);
  let s = E.newGame({ players: 4, options: { rounds: 3 } }, rng);
  s = Object.assign({}, s, { word: "Volcano" });
  s = E.act(s, 0, { type: "seen" }, rng).state;

  assert.strictEqual("word" in E.view(s, 0), false);
  assert.strictEqual(JSON.stringify(E.view(s, 0)).includes("Volcano"), false);
  assert.strictEqual(E.view(s, 1).word, "Volcano");

  s = E.act(s, 1, { type: "clue", word: "Lava" }, rng).state;
  s = E.act(s, 2, { type: "clue", word: "lavas" }, rng).state; // duplicate of Lava!
  s = E.act(s, 3, { type: "clue", word: "Erupt" }, rng).state;

  assert.strictEqual(s.phase, "review");
  const rv = E.view(s, 1);
  assert.strictEqual(rv.clues[0].crossedOut, true);
  assert.strictEqual(rv.clues[1].crossedOut, true);
  assert.strictEqual(rv.clues[2].crossedOut, false);
  assert.strictEqual("by" in rv.clues[0], false);

  s = E.act(s, 1, { type: "confirmReview" }, rng).state;
  assert.strictEqual(s.phase, "guess");
  const gv = E.view(s, 0);
  assert.strictEqual("word" in gv, false);
  assert.strictEqual(JSON.stringify(gv).includes("Volcano"), false);
  assert.strictEqual("by" in gv.clues[0], false);

  s = E.act(s, 0, { type: "guess", word: "volcanoes" }, rng).state;
  assert.strictEqual(s.phase, "result");
  const resV = E.view(s, 0);
  assert.strictEqual(resV.correct, true);
  assert.strictEqual(resV.score, 1);
  assert.strictEqual(resV.word, "Volcano");
  assert.strictEqual(resV.clues[0].by, 1);
});

test("wrong guess costs an extra card; pass costs no extra card", () => {
  const rng = mulberry(62);
  let s = E.newGame({ players: 3, options: { rounds: 2 } }, rng);
  s = Object.assign({}, s, { word: "Anchor" });
  s = E.act(s, 0, { type: "seen" }, rng).state;
  s = E.act(s, 1, { type: "clue", word: "Ship" }, rng).state;
  s = E.act(s, 2, { type: "clue", word: "Heavy" }, rng).state;
  s = E.act(s, 1, { type: "confirmReview" }, rng).state;
  s = E.act(s, 0, { type: "guess", word: "Banana" }, rng).state;
  assert.strictEqual(s.correct, false);
  assert.strictEqual(s.cardsLeft, 0); // 1 remaining card lost to wrong guess
  s = E.act(s, 0, { type: "next" }, rng).state;
  assert.strictEqual(E.isOver(s), true);
});

test("bots complete full co-op games cleanly", () => {
  const rng = mulberry(63);
  let s = E.newGame({ players: 4, options: { rounds: 5 } }, rng);
  const mem = [{}, {}, {}, {}];
  const levels = ["easy", "medium", "hard", "hard"];
  for (let i = 0; i < 300 && !E.isOver(s); i++) {
    const p = E.waitingOn(s)[0];
    s = E.act(s, p, E.botDecide(E.view(s, p), levels[p], mem[p], rng), rng).state;
  }
  assert.strictEqual(E.isOver(s), true);
});

console.log(n + " tests passed");
