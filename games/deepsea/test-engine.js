"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0;
const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 3, options = {}, seed = 23) => E.newGame({ players, options }, mulberry(seed));

test("start: 24 ruins in 4 tiers, 25 shared O2, exact values hidden from view", () => {
  const s = fresh(3);
  const v = E.view(s, 0);
  assert.strictEqual(v.phase, "choose");
  assert.strictEqual(v.oxygen, 25);
  assert.strictEqual(v.path.length, 24);
  assert.strictEqual(v.path[0].tier, 1);
  assert.strictEqual(v.path[23].tier, 4);
  assert.strictEqual(JSON.stringify(v).includes('"value"'), false);
});

test("rolling moves diver, picking up treasure drains shared O2 on next turn and slows movement", () => {
  const rng = mulberry(5);
  let s = E.newGame({ players: 2 }, rng);
  let r = E.act(s, 0, { type: "roll", turnBack: false }, rng);
  s = r.state;
  assert.strictEqual(s.phase, "action");
  assert(s.divers[0].pos >= 2 && s.divers[0].pos <= 6);
  // Take treasure
  s = E.act(s, 0, { type: "tileAction", action: "take" }, rng).state;
  assert.strictEqual(s.divers[0].carried.length, 1);
  assert.strictEqual(s.turn, 1);
  // P1 rolls and leaves
  s = E.act(s, 1, { type: "roll", turnBack: false }, rng).state;
  s = E.act(s, 1, { type: "tileAction", action: "leave" }, rng).state;
  assert.strictEqual(s.turn, 0);
  // P0 rolls with 1 treasure -> drains 1 O2 and gets penalty 1
  const o2Before = s.oxygen;
  r = E.act(s, 0, { type: "roll", turnBack: true }, rng);
  assert.strictEqual(r.state.oxygen, o2Before - 1);
  assert.strictEqual(r.state.lastRoll.penalty, 1);
  assert.strictEqual(r.state.divers[0].returning, true);
  // Cannot turn down once returning
  if (r.state.phase === "action") {
    s = E.act(r.state, 0, { type: "tileAction", action: "leave" }, rng).state;
    s = E.act(s, 1, { type: "roll", turnBack: false }, rng).state;
    s = E.act(s, 1, { type: "tileAction", action: "leave" }, rng).state;
    assert.throws(() => E.act(s, 0, { type: "roll", turnBack: false }, rng), /cannot dive deeper/);
  }
});

test("oxygen reaching 0 ends dive, safe divers bank treasure and drowned divers get 0", () => {
  const rng = mulberry(13);
  let s = E.newGame({ players: 2, options: { dives: 2, maxOxygen: 10 } }, rng);
  // Set up: P0 safe with 1 treasure worth 10, P1 underwater with 1 treasure worth 12, O2 = 1
  s = Object.assign({}, s, {
    oxygen: 1,
    turn: 1,
    divers: [
      { pos: 0, returning: true, safe: true, carried: [{ tier: 3, items: [{ tier: 3, value: 10 }] }], banked: 0 },
      { pos: 5, returning: true, safe: false, carried: [{ tier: 4, items: [{ tier: 4, value: 12 }] }], banked: 0 }
    ]
  });
  let r = E.act(s, 1, { type: "roll", turnBack: true }, rng);
  assert.strictEqual(r.state.oxygen, 0);
  if (r.state.phase === "action") r = E.act(r.state, 1, { type: "tileAction", action: "leave" }, rng);
  assert.strictEqual(r.state.phase, "diveEnd");
  const v = E.view(r.state, 0);
  assert.deepStrictEqual(v.lastSummary.safeDivers, [0]);
  assert.deepStrictEqual(v.lastSummary.drownedDivers, [1]);
  assert.deepStrictEqual(v.lastSummary.gained, [10, 0]);
  assert.strictEqual(v.divers[0].banked, 10);
  assert.strictEqual(v.divers[1].banked, 0);
});

test("computer players: hard beats medium and easy over 300 expeditions", () => {
  const levels = ["easy", "medium", "hard"];
  const wins = { easy: 0, medium: 0, hard: 0 };
  let done = 0;
  for (let g = 0; g < 300; g++) {
    const rng = mulberry(2000 + g);
    const rot = g % 3;
    const seatLvl = i => levels[(i + rot) % 3];
    const mem = [{}, {}, {}];
    let s = E.newGame({ players: 3, options: { dives: 3 } }, rng);
    for (let step = 0; step < 600 && !E.isOver(s); step++) {
      const p = E.waitingOn(s)[0];
      s = E.act(s, p, E.botDecide(E.view(s, p), seatLvl(p), mem[p], rng), rng).state;
    }
    if (E.isOver(s)) {
      const v = E.view(s, null);
      const top = Math.max(...v.divers.map(d => d.banked));
      const ws = v.divers.map((d, i) => (d.banked === top ? i : -1)).filter(i => i >= 0);
      ws.forEach(w => { wins[seatLvl(w)] += 1 / ws.length; });
      done++;
    }
  }
  console.log("    wins easy/medium/hard:", wins.easy.toFixed(1), wins.medium.toFixed(1), wins.hard.toFixed(1), "of", done);
  assert(done === 300);
  assert(wins.hard > wins.medium && wins.medium > wins.easy, "expected hard > medium > easy");
});

console.log(n + " tests passed");
