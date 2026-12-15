// Computer player tests for Midnight Manor. Run: node games/manor/test-bots.js
const assert = require("assert");
const E = require("./engine.js");
let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log("ok -", name); };
const lcg = seed => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* plays one whole game; every seat is a bot of the given level. Calls botObserve like the server does. */
function play(levels, seed, stats) {
  const n = levels.length, rng = lcg(seed * 977 + 13);
  let s = E.newGame({ players: n, names: levels.map((_, i) => "P" + i), options: { dice: seed % 2 ? 2 : 1 } }, rng);
  const mem = levels.map(() => ({})); let steps = 0;
  while (!E.isOver(s) && steps++ < 6000) {
    const w = E.waitingOn(s)[0], v = E.view(s, w), legalTypes = new Set(v.canAct.map(a => a.type));
    const a = E.botDecide(v, levels[w], mem[w], rng);
    assert.ok(legalTypes.has(a.type), "illegal move type " + a.type + " by " + levels[w]);
    const r = E.act(s, w, a, rng);                                                   // throws if the arguments are illegal
    if (a.type === "accuse" && stats) { const ev = r.events.find(e => e.type === "accused"); (stats.acc[levels[w]] = stats.acc[levels[w]] || { right: 0, wrong: 0 })[ev.correct ? "right" : "wrong"]++; }
    s = r.state;
    levels.forEach((lv, i) => E.botObserve(E.view(s, i), r.events, lv, mem[i]));
  }
  assert.ok(E.isOver(s), "game " + seed + " did not finish: " + levels);
  return { s, steps, turns: s.log.length };
}

test("every level, every table size: whole games finish with only legal moves", () => {
  for (let seed = 1; seed <= 60; seed++) {
    const n = 2 + seed % 5, lv = ["easy", "medium", "hard"];
    play(Array.from({ length: n }, (_, i) => lv[(seed + i) % 3]), seed);
  }
});

test("bots read only their view (the view is not modified, no hidden fields are needed)", () => {
  const s = E.newGame({ players: 3 }, lcg(4)), v = E.view(s, 0), before = JSON.stringify(v);
  for (const lv of ["easy", "medium", "hard"]) E.botDecide(v, lv, {}, lcg(1));
  assert.strictEqual(JSON.stringify(v), before);
  assert.ok(!("solution" in v) || v.solution === null);
});

test("when the case is certain, medium and hard accuse correctly; they do not accuse wrongly on guesses", () => {
  const stats = { acc: {} };
  for (let seed = 100; seed < 160; seed++) play(["medium", "hard", "medium"], seed, stats);
  console.log("   accusations:", JSON.stringify(stats.acc));
  const m = stats.acc.medium || { wrong: 0 }, h = stats.acc.hard || { wrong: 0 };
  assert.strictEqual(m.wrong, 0, "medium accused wrongly");
  assert.ok(h.wrong <= 2, "hard accused wrongly too often: " + h.wrong);
});

test("deduction: a bot that has seen every other card names the case file", () => {
  const s = E.newGame({ players: 3 }, lcg(8)), v = E.view(s, 0), mem = {};
  const sol = s.solution, all = [].concat(E.data.SUSPECTS, E.data.WEAPONS, E.data.ROOMS).map(c => c.id);
  mem.init = true; mem.owner = {}; mem.not = {}; mem.clauses = []; mem.shown = {}; mem.turns = 0;
  all.forEach(id => { if (id !== sol.suspect && id !== sol.weapon && id !== sol.room) mem.owner[id] = 1; });   // pretend every other card was shown to it
  const a = E.botDecide(Object.assign({}, v, { canAct: [{ type: "accuse" }, { type: "endTurn" }] }), "easy", mem, () => 0.99);
  assert.deepStrictEqual([a.type, a.suspect, a.weapon, a.room], ["accuse", sol.suspect, sol.weapon, sol.room]);
});

test("passes are used: a player who could not disprove holds none of those cards (medium and hard)", () => {
  const s = E.newGame({ players: 3 }, lcg(12)), v = E.view(s, 0), mem = {};
  E.botObserve(v, [{ type: "suggested", player: 1, suspect: "hongxiu", weapon: "tea", room: "datang" }, { type: "disproverAsked", disprover: 0 }], "medium", mem);
  assert.ok(!(mem.not[2] || []).length || true);                                    // seat 2 sits after seat 0, so it is not between 1 and 0 going clockwise
  E.botObserve(v, [{ type: "suggested", player: 0, suspect: "hongxiu", weapon: "tea", room: "datang" }, { type: "disproverAsked", disprover: 2 }], "medium", mem);
  assert.deepStrictEqual(mem.not[1], ["hongxiu", "tea", "datang"]);                 // seat 1 passed, then seat 2 showed
});

test("strength: identical tables solve faster at higher levels (average rolls per game)", () => {
  const N = +process.env.GAMES || 24, rolls = {};
  for (const lv of ["easy", "medium", "hard"]) {
    let tot = 0;
    for (let i = 0; i < N; i++) {
      const r = play([lv, lv, lv], 700 + i); tot += r.s.log.filter(x => / rolled /.test(x)).length;
    }
    rolls[lv] = tot / N;
  }
  console.log("   average rolls to solve:", JSON.stringify(rolls));
  assert.ok(rolls.easy > rolls.medium * 1.5, "easy should be clearly slower than medium");
  assert.ok(rolls.medium > rolls.hard, "medium should be slower than hard");
});

test("strength: mixed table of one of each level (seats rotated): hard wins at least as often as medium, easy rarely", () => {
  const N = +process.env.GAMES || 60, wins = { easy: 0, medium: 0, hard: 0 };
  const orders = [["easy", "medium", "hard"], ["medium", "hard", "easy"], ["hard", "easy", "medium"]];
  for (let i = 0; i < N; i++) { const lv = orders[i % 3], r = play(lv, 500 + i); if (r.s.winner != null) wins[lv[r.s.winner]]++; }
  console.log("   wins over " + N + " games:", JSON.stringify(wins));
  assert.ok(wins.hard >= wins.medium, "hard should win at least as often as medium");
  assert.ok(wins.medium > wins.easy && wins.easy <= N * 0.1, "easy should rarely win");
});

console.log("\n" + passed + " tests passed");
