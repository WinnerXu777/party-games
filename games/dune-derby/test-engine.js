// Tests for the Dune Derby rules engine. Run: node games/dune-derby/test-engine.js
const fs = require("fs"), path = require("path"), assert = require("assert");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const src = html.split("/*ENGINE_START*/")[1].split("/*ENGINE_END*/")[0];
const Engine = new Function(src + "; return Engine;")();
const {FINISH, TRACK} = Engine;

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log("ok -", name); };
const blank = (n = 3) => { const g = Engine.newGame(n); g.cells = g.cells.map(() => []); return g; };
const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };      // fake rng

test("new game: 5 camels, all on spaces 1-3, 3 coins each", () => {
  const g = Engine.newGame(4);
  const all = g.cells.flat().sort();
  assert.deepStrictEqual(all, [0, 1, 2, 3, 4]);
  for (let c = 0; c < g.cells.length; c++) if (g.cells[c].length) assert.ok(c >= 1 && c <= 3);
  assert.deepStrictEqual(g.coins, [3, 3, 3, 3]);
});

test("a moving camel carries the camels on its back", () => {
  const g = blank(); g.cells[3] = [0, 1, 2]; g.cells[6] = [4];
  const ev = []; Engine._moveStack(g, 1, 2, ev);
  assert.deepStrictEqual(g.cells[3], [0]);
  assert.deepStrictEqual(g.cells[5], [1, 2]);
});

test("landing on another camel stacks on top", () => {
  const g = blank(); g.cells[3] = [1, 2]; g.cells[5] = [3];
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[5], [3, 1, 2]);
});

test("oasis: hop forward 1 on top, owner earns 1", () => {
  const g = blank(); g.cells[3] = [1]; g.cells[6] = [3]; g.tiles[2] = {cell: 5, side: 1};
  const ev = []; Engine._moveStack(g, 1, 2, ev);
  assert.deepStrictEqual(g.cells[5], []);
  assert.deepStrictEqual(g.cells[6], [3, 1]);
  assert.strictEqual(g.coins[2], 4);
  assert.deepStrictEqual(ev.map(e => e.type), ["move", "tile", "coin", "move"]);
  assert.strictEqual(ev[3].reason, "oasis");
});

test("quicksand: slide back 1 and go UNDER the camels already there", () => {
  const g = blank(); g.cells[3] = [1, 2]; g.cells[4] = [3]; g.tiles[0] = {cell: 5, side: -1};
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[5], []);
  assert.deepStrictEqual(g.cells[4], [1, 2, 3]);
  assert.strictEqual(g.coins[0], 4);
});

test("oasis on space 16 finishes the race", () => {
  const g = blank(); g.cells[14] = [1]; g.tiles[1] = {cell: 16, side: 1};
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[FINISH], [1]);
});

test("passing space 16 enters the finish zone, ranking uses stack height", () => {
  const g = blank(); g.cells[15] = [0, 1, 2]; g.cells[10] = [3, 4];
  Engine._moveStack(g, 0, 3, []);
  assert.deepStrictEqual(g.cells[FINISH], [0, 1, 2]);
  assert.deepStrictEqual(Engine.ranking(g), [2, 1, 0, 4, 3]);
});

test("roll: +1 coin for roller, one die used, turn passes", () => {
  const g = Engine.newGame(3);
  const r = Engine.roll(g, seq(0, 2));                   // first remaining die, value 3
  assert.strictEqual(r.g.coins[0], g.coins[0] + 1 + 0);
  assert.strictEqual(r.g.pyramid.length, 4);
  assert.strictEqual(r.g.turn, 1);
  assert.strictEqual(r.events[0].type, "roll");
  assert.strictEqual(g.pyramid.length, 5, "input state must not be mutated");
});

test("leg ends when 5th die is rolled: pays 1st/2nd/others, resets", () => {
  const g = blank(2);
  g.cells[10] = [0]; g.cells[8] = [1]; g.cells[5] = [2, 3, 4];
  g.legBets = [{p: 0, camel: 0, value: 5}, {p: 1, camel: 1, value: 3}, {p: 1, camel: 2, value: 2}];
  g.coins = [3, 3];
  const ev = []; Engine._endLeg(g, ev, false);
  assert.deepStrictEqual(g.coins, [3 + 5, 3 + 1 - 1]);
  assert.deepStrictEqual(g.pyramid, [0, 1, 2, 3, 4]);
  assert.strictEqual(g.leg, 2); assert.deepStrictEqual(g.legBets, []);
  assert.deepStrictEqual(g.tiles, [null, null]);
  assert.deepStrictEqual(g.legTiles[0], [5, 3, 2]);
});

test("race bets: 8,5,3,2,1 for right (in order), -1 wrong; winner and loser piles", () => {
  const g = blank(3); g.cells[FINISH] = [4, 3]; g.cells[9] = [2, 1, 0];
  // finish zone (top first) = 3,4 then space 9 (top first) = 0,1,2
  assert.deepStrictEqual(Engine.ranking(g), [3, 4, 0, 1, 2]);
  g.coins = [0, 0, 0];
  g.winnerBets = [{p: 1, camel: 3}, {p: 0, camel: 3}, {p: 2, camel: 0}];   // p1 gets 8, p0 gets 5, p2 -1
  g.loserBets = [{p: 2, camel: 2}, {p: 0, camel: 4}];                        // p2 gets 8, p0 -1
  const ev = []; Engine._endRace(g, ev);
  assert.deepStrictEqual(g.coins, [5 - 1, 8, -1 + 8]);
  assert.strictEqual(ev[0].winner, 3); assert.strictEqual(ev[0].loser, 2); assert.ok(g.over);
});

test("a finishing roll scores the final leg then the race", () => {
  const g = blank(2); g.cells[15] = [0]; g.cells[4] = [1, 2, 3, 4]; g.pyramid = [0, 1];
  g.legBets = [{p: 1, camel: 0, value: 5}]; g.coins = [3, 3];
  const r = Engine.roll(g, seq(0, 2));                    // camel 0 rolls 3 -> finishes
  assert.deepStrictEqual(r.events.map(e => e.type), ["roll", "coin", "move", "legEnd", "raceEnd"]);
  assert.ok(r.g.over);
  assert.strictEqual(r.g.coins[1], 3 + 5);
  assert.throws(() => Engine.roll(r.g));
});

test("leg bet tiles are sold 5,3,2 then sold out", () => {
  let g = Engine.newGame(3);
  g = Engine.legBet(g, 1).g; g = Engine.legBet(g, 1).g; g = Engine.legBet(g, 1).g;
  assert.deepStrictEqual(g.legBets.map(b => b.value), [5, 3, 2]);
  assert.throws(() => Engine.legBet(g, 1), /No bets left/);
});

test("race bet: one pick per camel per pile", () => {
  let g = Engine.newGame(1);
  g = Engine.raceBet(g, 2, "winner").g;
  assert.throws(() => Engine.raceBet(g, 2, "winner"), /already/);
  g = Engine.raceBet(g, 2, "loser").g;                    // other pile is fine
  assert.strictEqual(g.winnerBets.length, 1); assert.strictEqual(g.loserBets.length, 1);
});

test("desert tile rules: not space 1, not on camels, not next to another player's tile", () => {
  let g = blank(2); g.cells[4] = [0];
  assert.ok(!Engine.canPlaceTile(g, 1));
  assert.ok(!Engine.canPlaceTile(g, 4));
  assert.ok(Engine.canPlaceTile(g, 7));
  g = Engine.placeTile(g, 7, 1).g;                        // player 0 places
  assert.strictEqual(g.turn, 1);
  assert.ok(!Engine.canPlaceTile(g, 6)); assert.ok(!Engine.canPlaceTile(g, 8)); assert.ok(!Engine.canPlaceTile(g, 7));
  assert.ok(Engine.canPlaceTile(g, 9));
  g = Engine.placeTile(g, 9, -1).g;                       // player 1
  assert.ok(Engine.canPlaceTile(g, 6), "player 0 may move their own tile next to its old spot");
  g = Engine.placeTile(g, 6, -1).g;
  assert.deepStrictEqual(g.tiles[0], {cell: 6, side: -1});
});

test("fuzz: 4000 random full games keep every invariant", () => {
  let totalActions = 0, ended = 0;
  for (let n = 0; n < 4000; n++) {
    let g = Engine.newGame(2 + (n % 5)), steps = 0;
    while (!g.over) {
      assert.ok(++steps < 2000, "game did not finish");
      const roll = Math.random();
      let r = null;
      try {
        if (roll < .55) r = Engine.roll(g);
        else if (roll < .75) r = Engine.legBet(g, Math.floor(Math.random() * 5));
        else if (roll < .88) r = Engine.raceBet(g, Math.floor(Math.random() * 5), Math.random() < .5 ? "winner" : "loser");
        else r = Engine.placeTile(g, 2 + Math.floor(Math.random() * 15), Math.random() < .5 ? 1 : -1);
      } catch (e) { continue; }                           // illegal random choice: just try again
      g = r.g; totalActions++;
      const camels = g.cells.flat().slice().sort();
      assert.deepStrictEqual(camels, [0, 1, 2, 3, 4], "camels lost or duplicated");
      assert.strictEqual(g.cells[0].length, 0);
      assert.ok(g.pyramid.length >= 1 || g.over, "pyramid empty mid-race");
      assert.ok(g.turn >= 0 && g.turn < g.n);
      for (const ev of r.events) if (ev.type === "move") assert.deepStrictEqual(ev.cells.flat().slice().sort(), [0, 1, 2, 3, 4]);
      g.tiles.forEach(t => { if (t) assert.ok(t.cell >= 2 && t.cell <= TRACK); });
    }
    assert.ok(g.cells[FINISH].length >= 1); ended++;
  }
  console.log(`   (${ended} games, ${totalActions} actions)`);
});

console.log(`\n${passed} tests passed`);
