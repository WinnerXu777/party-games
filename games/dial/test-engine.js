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
  assert.deepStrictEqual(E.waitingOn(s), [1, 2, 3]);
  s = E.act(s, 1, { type: "setDial", value: 60 }).state;
  [1, 2, 3].forEach(p => { s = E.act(s, p, { type: "lock" }).state; });          // seats 2 and 3 lock without a pointer: seat 1 decides
  assert.deepStrictEqual(E.view(s, null).scores, [4]); assert.strictEqual(E.ranking(s), null);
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

const act = (s, p, a) => E.act(s, p, a, mulberry(5)).state;
test("one pointer for each teammate, the needle at their middle, everybody locks, moving takes the lock back", () => {
  let s = Object.assign(fresh(6), { target: 50 }); s = act(s, 0, { type: "clue", text: "warm" });            // the psychic may write straight away
  assert.deepStrictEqual(E.view(s, 1).guessers, [2, 4]); assert.strictEqual(E.view(s, 2).turn, null);
  assert.throws(() => act(s, 1, { type: "setDial", value: 5 }), /other team/); assert.throws(() => act(s, 3, { type: "lock" }), /other team/); assert.throws(() => act(s, 0, { type: "lock" }), /psychic/);
  s = act(s, 2, { type: "setDial", value: 40 }); assert.strictEqual(E.view(s, null).dial, 40); assert.deepStrictEqual(E.view(s, 5).dials, [null, null, 40, null, null, null]);
  s = act(s, 4, { type: "lock", value: 70 }); assert.strictEqual(s.dial, 55); assert.deepStrictEqual(E.waitingOn(s), [2]);
  s = act(s, 4, { type: "setDial", value: 60 }); assert.deepStrictEqual(E.waitingOn(s), [2, 4]); assert.strictEqual(s.phase, "guessing");
  s = act(act(s, 4, { type: "lock" }), 2, { type: "lock" }); assert.strictEqual(s.phase, "reveal"); assert.strictEqual(E.view(s, null).reveal.points, 4); assert.strictEqual(E.view(s, null).reveal.team, 0);
});
test("pass the phone: one shared needle and one lock", () => {
  let s = Object.assign(fresh(6, { onePhone: true }), { target: 50 }); s = act(act(s, 0, { type: "seen" }), 0, { type: "clue", text: "" });
  assert.deepStrictEqual(E.waitingOn(s), [2]); assert.strictEqual(E.view(s, null).turn, 2); s = act(s, 2, { type: "lock", value: 52 }); assert.strictEqual(s.phase, "reveal");
});
test("teams take turns fairly with any number of players, and the game ends only after both had a turn", () => {
  for (let players = 4; players <= 12; players++) {
    let s = fresh(players, { targetScore: 30 }), seen = [];
    for (let r = 0; r < 14; r++) { seen.push(s.psychic); s = act(s, s.psychic, { type: "clue", text: "x" }); E.waitingOn(s).forEach(p => { s = act(s, p, { type: "lock", value: 0 }); }); s = Object.assign({}, s, { scores: [0, 0] }); s = act(s, 0, { type: "next" }); }
    seen.forEach((p, r) => assert.strictEqual(p % 2, r % 2)); [0, 1].forEach(t => { const size = t ? players >> 1 : (players + 1) >> 1, own = seen.filter(p => p % 2 === t).slice(0, size); assert.strictEqual(new Set(own).size, Math.min(size, own.length)); });
  }
  let s = Object.assign(fresh(4, { targetScore: 5 }), { target: 50, scores: [3, 0] }); s = act(act(act(s, 0, { type: "clue", text: "x" }), 2, { type: "lock", value: 50 }), 0, { type: "next" });
  assert.strictEqual(s.phase, "psychicPeek", "team 2 still has its turn"); s = act(act(act(s, 1, { type: "clue", text: "x" }), 3, { type: "lock", value: (s.target + 50) % 101 }), 0, { type: "next" });
  assert.strictEqual(s.phase, "over"); assert.deepStrictEqual(E.ranking(s), [[0, 2], [1, 3]]); assert.strictEqual(E.view(s, null).log.length, 2);
});
test("dials seen before come last, and the next round starts by itself", () => {
  const all = require("./content/spectrums.json"), avoid = all.map((_, i) => i).filter(i => i > 2); let s = fresh(4, { avoid }); const first = [];
  for (let r = 0; r < 4; r++) { first.push(s.shown[r]); s = act(s, s.psychic, { type: "clue", text: "x" }); s = act(s, s.guesser, { type: "lock", value: 0 }); s = Object.assign({}, s, { scores: [0, 0] }); const x = E.autoNext(s); assert.strictEqual(x.key, "round" + (r + 1)); s = act(s, x.seat, x.action); }
  assert.deepStrictEqual(first.slice(0, 3).sort(), [0, 1, 2]); assert(first[3] > 2); assert.strictEqual(E.used(s).length, 5);
});
test("a computer reads pole names, strength, numbers and good or bad, and leaves the rest to its teammates", () => {
  const P = ["Hot", "Cold"], at = c => E.readClue(c, P);
  assert(at("very hot") < at("hot") && at("hot") < at("a bit hot") && at("a bit hot") < 50 && at("Extremely “Cold”") > at("quite cold")); assert.strictEqual(at("7 out of 10"), 70); assert.strictEqual(at("65%"), 65); assert.strictEqual(at("right in the middle"), 50);
  assert.strictEqual(at("coffee"), null); assert(E.readClue("pretty good", ["Bad gift", "Great gift"]) > 60);
  let s = act(fresh(6), 0, { type: "clue", text: "coffee" }); assert.deepStrictEqual(E.botDecide(E.view(s, 2), "hard", {}, mulberry(1)), { type: "lock" });
});
console.log(n + " tests passed");
