"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

test("exact rational parser handles fractions like 8/(3-8/3) = 24 and rejects div by zero", () => {
  const r = E._parseAndEval("8/(3-8/3)");
  assert.deepStrictEqual(r.val, [24, 1]);
  assert.deepStrictEqual(r.used, [8, 3, 8, 3]);
  assert(E._parseAndEval("8/(3-3)").error.includes("zero"));
  assert(E._parseAndEval("alert(1)").error);
});

test("every dealt hand is guaranteed solvable", () => {
  const rng = mulberry(77);
  for (let i = 0; i < 40; i++) {
    const s = E.newGame({ players: 2 }, rng);
    const sol = E._solve24(s.numbers);
    assert(sol, "unsolvable hand: " + JSON.stringify(s.numbers));
    const parsed = E._parseAndEval(sol);
    assert.deepStrictEqual(parsed.val, [24, 1]);
  }
});

test("wrong answer locks player out for lockoutSeconds; tick clears lockout; valid answer wins round", () => {
  let s = E.newGame({ players: 2, options: { targetWins: 2, lockoutSeconds: 3 } }, mulberry(5));
  s = Object.assign({}, s, { numbers: [8, 3, 8, 3], sampleSolution: "8 / (3 - 8 / 3)" });
  s = E.act(s, 0, { type: "timeUp" }).state;
  assert.strictEqual(s.phase, "playing");

  // Wrong answer locks out seat 0
  let r = E.act(s, 0, { type: "submit", expr: "8+3+8+3" });
  s = r.state;
  assert.strictEqual(E.view(s, 0).lockedOut[0], true);
  assert(r.events.some(e => e.type === "wrongAnswer"));
  assert.throws(() => E.act(s, 0, { type: "submit", expr: "8/(3-8/3)" }), /locked out/);

  // 3 ticks of 1000ms clear lockout
  s = E.act(s, 1, { type: "tick", ms: 1000 }).state;
  s = E.act(s, 1, { type: "tick", ms: 1000 }).state;
  s = E.act(s, 1, { type: "tick", ms: 1000 }).state;
  assert.strictEqual(E.view(s, 0).lockedOut[0], false);

  // Valid fraction expression wins round
  r = E.act(s, 0, { type: "submit", expr: "8/(3-8/3)" });
  assert.strictEqual(r.state.phase, "roundOver");
  assert.strictEqual(r.state.winner, 0);
  assert.deepStrictEqual(r.state.scores, [1, 0]);
});

test("computer players: hard solves faster and beats medium and easy", () => {
  const levels = ["easy", "medium", "hard"];
  const wins = { easy: 0, medium: 0, hard: 0 };
  for (let g = 0; g < 90; g++) {
    const rng = mulberry(4000 + g);
    const rot = g % 3;
    const seatLvl = i => levels[(i + rot) % 3];
    const mem = [{}, {}, {}];
    let s = E.newGame({ players: 3, options: { targetWins: 5 } }, rng);
    for (let step = 0; step < 600 && !E.isOver(s); step++) {
      const w = E.waitingOn(s);
      const p = w[step % w.length];
      s = E.act(s, p, E.botDecide(E.view(s, p), seatLvl(p), mem[p], rng), rng).state;
    }
    if (E.isOver(s)) wins[seatLvl(E.view(s, null).winner)]++;
  }
  console.log("    wins easy/medium/hard:", wins.easy, wins.medium, wins.hard, "of 90");
  assert(wins.hard > wins.medium && wins.medium >= wins.easy, "expected hard > medium >= easy");
});

console.log(n + " tests passed");
