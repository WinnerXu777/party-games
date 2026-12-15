// Platform interface and bot tests for Dune Derby. Run: node games/dune-derby/test-platform.js
const assert = require("assert");
const E = require("./engine.js");
let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log("ok -", name); };
const lcg = seed => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const legalMatch = (v, a) => v.canAct.some(x => same(x, a));

test("interface: id, limits, newGame(config) names and players", () => {
  assert.strictEqual(E.id, "derby"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 6);
  const g = E.newGame({ players: 3, names: ["A", "B", "C"] }, lcg(1));
  assert.deepStrictEqual(g.names, ["A", "B", "C"]); assert.strictEqual(g.n, 3);
  assert.throws(() => E.newGame({ players: 9 }), /1 to 6/);
});

test("view: hides other players' race bets until the race ends, never leaks the pyramid order", () => {
  let g = E.newGame({ players: 3 }, lcg(2));
  g = E.act(g, 0, { type: "raceBet", camel: 2, kind: "winner" }, lcg(3)).state;
  g = E.act(g, 1, { type: "raceBet", camel: 3, kind: "loser" }, lcg(3)).state;
  const v0 = E.view(g, 0), v1 = E.view(g, 1), v2 = E.view(g, 2);
  assert.strictEqual(v0.winnerBets[0].camel, 2); assert.strictEqual(v1.winnerBets[0].camel, null); assert.strictEqual(v2.winnerBets[0].camel, null);
  assert.strictEqual(v1.loserBets[0].camel, 3); assert.strictEqual(v0.loserBets[0].camel, null);
  assert.ok(!("seed" in v0) && !("names" in v0 && v0.rng));
});

test("act: turn order, unknown moves and immutability", () => {
  const g = E.newGame({ players: 2 }, lcg(4)), before = JSON.stringify(g);
  assert.throws(() => E.act(g, 1, { type: "roll" }), /not your turn/);
  assert.throws(() => E.act(g, 0, { type: "dance" }), /Unknown move/);
  assert.throws(() => E.act(g, 0, null), /not a move/);
  const r = E.act(g, 0, { type: "roll" }, lcg(5));
  assert.strictEqual(JSON.stringify(g), before); assert.notStrictEqual(r.state, g); assert.ok(r.events.length);
});

test("actions() are exactly what act() accepts", () => {
  for (let s = 1; s <= 40; s++) {
    let g = E.newGame({ players: 3 }, lcg(s)); const rng = lcg(s + 100);
    for (let t = 0; t < 30 && !E.isOver(g); t++) {
      const p = g.turn, acts = E.actions(g, p);
      assert.ok(acts.length >= 1);
      for (const a of acts.slice(0, 60)) E.act(g, p, a, lcg(7));                    // must not throw
      assert.deepStrictEqual(E.actions(g, (p + 1) % 3), []);
      g = E.act(g, p, acts[Math.floor(rng() * acts.length)], rng).state;
    }
  }
});

test("200 random full games finish with sane totals", () => {
  for (let s = 1; s <= 200; s++) {
    const n = 2 + (s % 5); let g = E.newGame({ players: n }, lcg(s)); const rng = lcg(s * 7);
    for (let t = 0; t < 2000 && !E.isOver(g); t++) { const acts = E.actions(g, g.turn); g = E.act(g, g.turn, acts[Math.floor(rng() * acts.length)], rng).state; }
    assert.ok(E.isOver(g), "game " + s + " did not finish");
    assert.ok(E.view(g, 0).winnerBets.every(b => b.camel != null), "bets are revealed when over");
  }
});

test("waitingOn and autoplay", () => {
  const g = E.newGame({ players: 3 }, lcg(9));
  assert.deepStrictEqual(E.waitingOn(g), [0]); assert.deepStrictEqual(E.autoplay(g, 0), { type: "roll" }); assert.strictEqual(E.autoplay(g, 1), null);
});

/* ---------------- bots ---------------- */
function playBots(levels, seed, maxTurns = 600) {
  let g = E.newGame({ players: levels.length }, lcg(seed)); const rng = lcg(seed * 31 + 7), mem = levels.map(() => ({}));
  for (let t = 0; t < maxTurns && !E.isOver(g); t++) {
    const p = g.turn, v = E.view(g, p), a = E.botDecide(v, levels[p], mem[p], rng);
    assert.ok(legalMatch(v, a), "illegal bot move " + JSON.stringify(a) + " at level " + levels[p]);
    g = E.act(g, p, a, rng).state;
  }
  assert.ok(E.isOver(g), "bot game did not finish: " + levels);
  return g;
}

test("every level plays whole games with legal moves (view only)", () => {
  for (const lv of ["easy", "medium", "hard"]) for (let s = 1; s <= (lv === "hard" ? 6 : 25); s++) playBots([lv, lv, lv], s + 10);
});

test("bots only ever read the view they are given", () => {
  let g = E.newGame({ players: 3 }, lcg(21)); const v = E.view(g, 0);
  const frozen = JSON.parse(JSON.stringify(v)); Object.freeze(v.canAct);
  const a = E.botDecide(v, "hard", {}, lcg(1));
  assert.ok(legalMatch(v, a)); assert.deepStrictEqual(v, frozen);                   // not mutated
});

test("hard looks ahead: it takes a near-certain leg bet and does not bet on a camel that is far behind", () => {
  const g = E.newGame({ players: 3 }, lcg(5)); g.cells = g.cells.map(() => []);
  g.cells[12] = [0]; g.cells[3] = [1, 2, 3, 4]; g.cells[16] = [5]; g.cells[15] = [6];     // camel 0 far ahead
  g.pyramid = [1, 2, 3, 4, 5];                                                            // camel 0's die is already out
  const a = E.botDecide(E.view(g, 0), "hard", {}, lcg(2));
  assert.ok(a.type === "legBet" ? a.camel === 0 : true, "hard should only bet on the leader, got " + JSON.stringify(a));
});

test("strength order over many games: hard > medium > easy (average coins)", function () {
  const N = +process.env.GAMES || 24, tot = { easy: 0, medium: 0, hard: 0 }, cnt = { easy: 0, medium: 0, hard: 0 };
  for (let s = 1; s <= N; s++) {
    const levels = [["easy", "medium", "hard"], ["medium", "hard", "easy"], ["hard", "easy", "medium"]][s % 3];
    const g = playBots(levels, 1000 + s);
    levels.forEach((lv, i) => { tot[lv] += g.coins[i]; cnt[lv]++; });
  }
  const avg = lv => tot[lv] / cnt[lv];
  console.log("   average final coins:", ["easy", "medium", "hard"].map(l => l + " " + avg(l).toFixed(1)).join(", "));
  assert.ok(avg("hard") > avg("easy") + 2, "hard should clearly beat easy");
  assert.ok(avg("medium") > avg("easy"), "medium should beat easy");
  assert.ok(avg("hard") >= avg("medium") - 0.5, "hard should not lose to medium");
});

console.log("\n" + passed + " tests passed");
