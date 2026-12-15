"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

test("hidden fuse: fuseMs and elapsedMs never appear in view; spark stays 0 until final 6s", () => {
  const rng = mulberry(19);
  let s = E.newGame({ players: 4, options: { fuseMin: 20, fuseMax: 20 } }, rng);
  s = E.act(s, 0, { type: "start" }, rng).state;
  const v = E.view(s, 0);
  assert.strictEqual(JSON.stringify(v).includes("fuse"), false);
  assert.strictEqual("elapsedMs" in v, false);
  assert.strictEqual(v.spark, 0);

  // Advance 10s (10s remaining -> spark still 0)
  s = E.act(s, 0, { type: "tick", ms: 5000 }, rng).state;
  s = E.act(s, 0, { type: "tick", ms: 5000 }, rng).state;
  assert.strictEqual(E.view(s, 0).spark, 0);

  // Advance 7s more (3s remaining -> spark = 0.5)
  s = E.act(s, 0, { type: "tick", ms: 4000 }, rng).state;
  s = E.act(s, 0, { type: "tick", ms: 3000 }, rng).state;
  assert(E.view(s, 0).spark > 0.4 && E.view(s, 0).spark < 0.6);
});

test("passing rotates holder and changes prompt; boom penalizes current holder and optionally deals dare", () => {
  const rng = mulberry(27);
  let s = E.newGame({ players: 3, options: { rounds: 1, fuseMin: 10, fuseMax: 10, dares: true } }, rng);
  s = E.act(s, 0, { type: "start" }, rng).state;
  const p1 = E.view(s, 0).prompt;
  s = E.act(s, 0, { type: "pass" }, rng).state;
  assert.strictEqual(s.holder, 1);
  assert.strictEqual(s.passes, 1);
  assert.notStrictEqual(E.view(s, 1).prompt, p1);

  // Blow fuse while seat 1 holds it
  s = E.act(s, 1, { type: "tick", ms: 5000 }, rng).state;
  const r = E.act(s, 1, { type: "tick", ms: 5000 }, rng);
  s = r.state;
  assert.strictEqual(s.phase, "boom");
  assert.strictEqual(E.view(s, 0).boomOn, 1);
  assert.deepStrictEqual(E.view(s, 0).penalty, [0, 1, 0]);
  assert(typeof E.view(s, 0).dare === "string" && E.view(s, 0).dare.length > 5);

  s = E.act(s, 0, { type: "next" }, rng).state;
  assert.strictEqual(s.phase, "roundResult");
  s = E.act(s, 0, { type: "next" }, rng).state;
  assert.strictEqual(E.isOver(s), true);
});

test("computer players: hard takes fewer penalties than easy", () => {
  const levels = ["easy", "medium", "hard"];
  const pen = { easy: 0, medium: 0, hard: 0 };
  for (let g = 0; g < 120; g++) {
    const rng = mulberry(5000 + g);
    const rot = g % 3;
    const seatLvl = i => levels[(i + rot) % 3];
    const mem = [{}, {}, {}];
    let s = E.newGame({ players: 3, options: { rounds: 5 } }, rng);
    for (let step = 0; step < 500 && !E.isOver(s); step++) {
      const p = E.waitingOn(s)[0];
      s = E.act(s, p, E.botDecide(E.view(s, p), seatLvl(p), mem[p], rng), rng).state;
    }
    const v = E.view(s, null);
    v.penalty.forEach((pt, i) => { pen[seatLvl(i)] += pt; });
  }
  console.log("    penalties easy/medium/hard (lower is better):", pen.easy, pen.medium, pen.hard);
  assert(pen.hard < pen.medium && pen.medium < pen.easy, "expected hard < medium < easy penalties");
});

console.log(n + " tests passed");
