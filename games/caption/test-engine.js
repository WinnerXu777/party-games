"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

test("writing is simultaneous for non-judges; answers stay hidden until judging and anonymous during judging", () => {
  const rng = mulberry(41);
  let s = E.newGame({ players: 4, options: { targetScore: 2, answerChars: 40 } }, rng);
  assert.deepStrictEqual(E.waitingOn(s), [0]);
  s = E.act(s, 0, { type: "next" }, rng).state;
  assert.strictEqual(s.phase, "writing");
  assert.deepStrictEqual(E.waitingOn(s), [1, 2, 3]);
  assert.throws(() => E.act(s, 0, { type: "submit", text: "judge cannot write" }, rng), /judge/);
  assert.throws(() => E.act(s, 1, { type: "submit", text: "   \n\t  " }, rng), /Write/);

  s = E.act(s, 1, { type: "submit", text: "SECRET_ONE" }, rng).state;
  assert.strictEqual(JSON.stringify(E.view(s, 0)).includes("SECRET_ONE"), false);
  assert.strictEqual(JSON.stringify(E.view(s, 2)).includes("SECRET_ONE"), false);
  s = E.act(s, 2, { type: "submit", text: "SECRET_TWO" }, rng).state;
  s = E.act(s, 3, { type: "submit", text: "SECRET_THREE\x07" }, rng).state;

  assert.strictEqual(s.phase, "judging");
  const jv = E.view(s, 0);
  assert.strictEqual(jv.answers.length, 3);
  assert.strictEqual(JSON.stringify(jv).includes("author"), false);
  assert.strictEqual(JSON.stringify(jv).includes("\x07"), false);
  assert.strictEqual("winnerAuthor" in jv, false);
});

test("judge picks winner, author scores +1, judge rotates, first to targetScore wins", () => {
  const rng = mulberry(55);
  let s = E.newGame({ players: 3, options: { targetScore: 1 } }, rng);
  s = E.act(s, 0, { type: "next" }, rng).state;
  s = E.act(s, 1, { type: "submit", text: "Funny A" }, rng).state;
  s = E.act(s, 2, { type: "submit", text: "Funny B" }, rng).state;
  assert.throws(() => E.act(s, 1, { type: "pick", answerId: "a1" }, rng), /Only the judge/);
  const r = E.act(s, 0, { type: "pick", answerId: "a1" }, rng);
  assert.strictEqual(r.state.phase, "over");
  const v = E.view(r.state, 0);
  assert(v.winnerAuthor === 1 || v.winnerAuthor === 2);
  assert.strictEqual(v.scores[v.winnerAuthor], 1);
});

test("bots play full games cleanly", () => {
  const rng = mulberry(88);
  let s = E.newGame({ players: 4, options: { targetScore: 3 } }, rng);
  const mem = [{}, {}, {}, {}];
  const levels = ["easy", "medium", "hard", "hard"];
  for (let i = 0; i < 200 && !E.isOver(s); i++) {
    const p = E.waitingOn(s)[0];
    s = E.act(s, p, E.botDecide(E.view(s, p), levels[p], mem[p], rng), rng).state;
  }
  assert.strictEqual(E.isOver(s), true);
});

test("a room can choose the prompt packs", () => {
  assert(E.onlineOptions.includes("packs"));
  const all = require("./content/prompts.json").prompts, work = new Set(all.filter(p => p.pack === "work").map(p => p.text));
  const s = E.newGame({ players: 3, options: { packs: ["work"] } }, mulberry(3)); assert.deepStrictEqual(s.options.packs, ["work"]); assert(work.has(E.view(s, 0).prompt));
});
console.log(n + " tests passed");
