"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 4, options = {}, seed = 31) => E.newGame({ players, options }, mulberry(seed));

test("hidden target: only psychic sees target during psychicPeek and clue; nobody sees it in guessing", () => {
  let s = fresh(4);
  const secret = s.target;
  assert.strictEqual(E.view(s, 0).target, secret);
  assert.strictEqual("target" in E.view(s, 1), false);
  assert.strictEqual("target" in E.view(s, null), false);

  s = E.act(s, 0, { type: "seen" }).state;
  assert.strictEqual(s.phase, "clue");
  assert.strictEqual(E.view(s, 0).target, secret);
  assert.strictEqual("target" in E.view(s, 2), false);

  s = E.act(s, 0, { type: "clue", text: "Warm tea" }).state;
  assert.strictEqual(s.phase, "guessing");
  assert.strictEqual("target" in E.view(s, 0), false);
  assert.strictEqual("target" in E.view(s, 2), false);
  assert.strictEqual("target" in E.view(s, null), false);
});

test("scoring bands: <=3 gives 4pts, <=9 gives 3pts, <=16 gives 2pts, >16 gives 0pts", () => {
  function runScore(target, dial) {
    let s = fresh(4, { targetScore: 20 });
    s = Object.assign({}, s, { target });
    s = E.act(s, 0, { type: "seen" }).state;
    s = E.act(s, 0, { type: "clue", text: "test" }).state;
    s = E.act(s, 2, { type: "setDial", value: dial }).state;
    s = E.act(s, 2, { type: "lock" }).state;
    return E.view(s, null).reveal.points;
  }
  assert.strictEqual(runScore(50, 50), 4);
  assert.strictEqual(runScore(50, 53), 4);
  assert.strictEqual(runScore(50, 54), 3);
  assert.strictEqual(runScore(50, 59), 3);
  assert.strictEqual(runScore(50, 60), 2);
  assert.strictEqual(runScore(50, 66), 2);
  assert.strictEqual(runScore(50, 67), 0);
});

test("coop mode uses a single shared score and ends at targetScore", () => {
  let s = fresh(4, { mode: "coop", targetScore: 4 });
  s = Object.assign({}, s, { target: 60 });
  s = E.act(s, 0, { type: "seen" }).state;
  s = E.act(s, 0, { type: "clue", text: "close" }).state;
  s = E.act(s, 1, { type: "setDial", value: 60 }).state;
  s = E.act(s, 1, { type: "lock" }).state;
  assert.deepStrictEqual(E.view(s, null).scores, [4]);
  s = E.act(s, 0, { type: "next" }).state;
  assert.strictEqual(E.isOver(s), true);
});

test("computer players: hard guessers outscore medium and easy in team play", () => {
  function match(lvlA, lvlB, games) {
    let wA = 0, wB = 0;
    for (let g = 0; g < games; g++) {
      const rng = mulberry(3000 + g);
      const mem = [{}, {}, {}, {}];
      // Team 0 = seats 0,2 (lvlA); Team 1 = seats 1,3 (lvlB)
      const lvl = i => (i % 2 === 0 ? lvlA : lvlB);
      let s = E.newGame({ players: 4, options: { mode: "team", targetScore: 10 } }, rng);
      for (let step = 0; step < 400 && !E.isOver(s); step++) {
        const p = E.waitingOn(s)[0];
        s = E.act(s, p, E.botDecide(E.view(s, p), lvl(p), mem[p], rng), rng).state;
      }
      if (E.isOver(s)) {
        const sc = E.view(s, null).scores;
        if (sc[0] > sc[1]) wA++; else if (sc[1] > sc[0]) wB++;
      }
    }
    return { wA, wB };
  }
  const hm = match("hard", "medium", 150);
  const me = match("medium", "easy", 150);
  console.log("    hard vs medium:", hm.wA, "-", hm.wB, "| medium vs easy:", me.wA, "-", me.wB);
  assert(hm.wA > hm.wB, "hard should beat medium");
  assert(me.wA > me.wB, "medium should beat easy");
});

console.log(n + " tests passed");
