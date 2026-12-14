// Tests for the Dune Derby rules engine. Run: node games/dune-derby/test-engine.js
const fs = require("fs"), path = require("path"), assert = require("assert");
const html = fs.readFileSync(path.join(__dirname, process.env.HTML || "index.html"), "utf8");
const src = html.split("/*ENGINE_START*/")[1].split("/*ENGINE_END*/")[0];
const Engine = new Function(src + "; return Engine;")();
const {FINISH, TRACK, GREY} = Engine;
const DUSK = 5, DAWN = 6;
const ALL = [0, 1, 2, 3, 4, 5, 6];

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log("ok -", name); };
const blank = (n = 3) => { const g = Engine.newGame(n); g.cells = g.cells.map(() => []); return g; };
const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };      // fake rng returning fractions in [0,1)

test("new game: racers on 1-3, rogues on 14-16, 3 coins each, six dice", () => {
  for (let n = 0; n < 200; n++) {
    const g = Engine.newGame(4);
    assert.deepStrictEqual(g.cells.flat().sort(), ALL);
    for (let c = 1; c <= FINISH; c++) for (const cam of g.cells[c]) {
      if (cam < 5) assert.ok(c >= 1 && c <= 3, "racer start"); else assert.ok(c >= 14 && c <= 16, "rogue start");
    }
    assert.deepStrictEqual(g.coins, [3, 3, 3, 3]);
    assert.deepStrictEqual(g.pyramid, [0, 1, 2, 3, 4, GREY]);
  }
});

test("a moving camel carries the camels on its back", () => {
  const g = blank(); g.cells[3] = [0, 1, 2]; g.cells[6] = [4];
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[3], [0]);
  assert.deepStrictEqual(g.cells[5], [1, 2]);
});

test("landing on another camel stacks on top", () => {
  const g = blank(); g.cells[3] = [1, 2]; g.cells[5] = [3];
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[5], [3, 1, 2]);
});

test("rogue runs counter-clockwise and carries a racer on its back", () => {
  const g = blank(); g.cells[9] = [DUSK, 2];
  const ev = []; Engine._moveStack(g, DUSK, 3, ev, -1);
  assert.deepStrictEqual(g.cells[6], [DUSK, 2]);
  assert.deepStrictEqual(ev[0].path, [8, 7, 6]);
  assert.strictEqual(ev[0].dir, -1);
});

test("the track is a loop: a rogue passing the start line comes out at 16", () => {
  const g = blank(); g.cells[2] = [DAWN];
  const ev = []; Engine._moveStack(g, DAWN, 3, ev, -1);
  assert.deepStrictEqual(g.cells[15], [DAWN]);
  assert.deepStrictEqual(ev[0].path, [1, 16, 15]);
});

test("a racer carried backwards over the start line lands near the end, but does NOT finish", () => {
  const g = blank(); g.cells[2] = [DUSK, 3];
  Engine._moveStack(g, DUSK, 2, [], -1);
  assert.deepStrictEqual(g.cells[16], [DUSK, 3]);
  assert.deepStrictEqual(g.cells[FINISH], []);
});

test("racer riding a rogue can't finish when the rogue is pushed forward over the line", () => {
  const g = blank(); g.cells[15] = [DUSK, 1]; g.cells[16] = []; g.tiles[0] = {cell: 14, side: -1};
  g.cells[15] = []; g.cells[14] = []; g.cells[16] = [DUSK, 1]; g.tiles[0] = null;
  // rogue at 16, runs back 1 to 15 where a quicksand pushes it FORWARD 1 (against its direction) back to 16 - no finish, no wrap error
  g.cells[15] = []; g.tiles[0] = {cell: 15, side: -1};
  Engine._moveStack(g, DUSK, 1, [], -1);
  assert.deepStrictEqual(g.cells[16], [DUSK, 1]);
  // and a rogue pushed forward from 16 wraps to 1 without finishing
  const h = blank(); h.cells[1] = [DAWN]; h.tiles[1] = {cell: 16, side: -1}; h.cells[2] = [];
  h.cells[1] = []; h.cells[1] = [DAWN];
  // put the rogue so that it lands on 16 and the quicksand pushes it forward over the line
  const k = blank(); k.cells[14] = [DAWN]; k.tiles[0] = {cell: 16, side: -1};
  // dawn runs back from 14: 13,12,11 - not 16. Use the tile at 15 instead and start on 17-wrap: from 1 back 2 -> 16, 15
  const m = blank(); m.cells[1] = [DAWN, 2]; m.tiles[0] = {cell: 16, side: -1};
  Engine._moveStack(m, DAWN, 1, [], -1);                  // lands on 16 (tile), quicksand pushes forward 1 -> wraps to 1, under nobody
  assert.deepStrictEqual(m.cells[1], [DAWN, 2]);
  assert.deepStrictEqual(m.cells[FINISH], []);
});

test("oasis is relative to travel direction: a rogue hops one MORE space backwards", () => {
  const g = blank(); g.cells[9] = [DUSK]; g.tiles[1] = {cell: 6, side: 1};
  Engine._moveStack(g, DUSK, 3, [], -1);
  assert.deepStrictEqual(g.cells[5], [DUSK]); assert.strictEqual(g.coins[1], 4);
});

test("quicksand for a rogue: slips one space FORWARD, underneath whoever is there", () => {
  const g = blank(); g.cells[9] = [DUSK]; g.cells[7] = [1]; g.tiles[0] = {cell: 6, side: -1};
  Engine._moveStack(g, DUSK, 3, [], -1);
  assert.deepStrictEqual(g.cells[7], [DUSK, 1]);
});

test("oasis: racer hops forward 1 on top, owner earns 1", () => {
  const g = blank(); g.cells[3] = [1]; g.cells[6] = [3]; g.tiles[2] = {cell: 5, side: 1};
  const ev = []; Engine._moveStack(g, 1, 2, ev);
  assert.deepStrictEqual(g.cells[5], []); assert.deepStrictEqual(g.cells[6], [3, 1]);
  assert.strictEqual(g.coins[2], 4);
  assert.deepStrictEqual(ev.map(e => e.type), ["move", "tile", "coin", "move"]);
});

test("quicksand: racer slides back 1 and goes UNDER the camels already there", () => {
  const g = blank(); g.cells[3] = [1, 2]; g.cells[4] = [3]; g.tiles[0] = {cell: 5, side: -1};
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[4], [1, 2, 3]); assert.strictEqual(g.coins[0], 4);
});

test("oasis on space 16 finishes the race for a racer", () => {
  const g = blank(); g.cells[14] = [1]; g.tiles[1] = {cell: 16, side: 1};
  Engine._moveStack(g, 1, 2, []);
  assert.deepStrictEqual(g.cells[FINISH], [1]);
});

test("passing 16 enters the finish zone; ranking ignores rogues but counts their riders", () => {
  const g = blank(); g.cells[15] = [0, 1, 2]; g.cells[10] = [3, DUSK, 4];
  Engine._moveStack(g, 0, 3, []);
  assert.deepStrictEqual(g.cells[FINISH], [0, 1, 2]);
  assert.deepStrictEqual(Engine.ranking(g), [2, 1, 0, 4, 3]);
});

test("roll: +1 coin for roller, one die used, turn passes, input not mutated", () => {
  const g = Engine.newGame(3);
  const r = Engine.roll(g, seq(0, 0.99));                 // first die, value 3
  assert.strictEqual(r.g.coins[0], g.coins[0] + 1);
  assert.strictEqual(r.g.pyramid.length, 5);
  assert.strictEqual(r.g.turn, 1);
  assert.strictEqual(r.events[0].value, 3);
  assert.strictEqual(g.pyramid.length, 6);
});

test("grey die: picks Dusk or Dawn and runs it backwards", () => {
  const g = blank(2); g.cells[9] = [DAWN]; g.cells[3] = [0]; g.pyramid = [GREY, 0];
  const r = Engine.roll(g, seq(0, 0.99, 0.5));            // grey die, rogue #2 (Dawn), value 2
  const mv = r.events.find(e => e.type === "roll");
  assert.strictEqual(mv.camel, DAWN); assert.strictEqual(mv.grey, true); assert.strictEqual(mv.value, 2);
  assert.deepStrictEqual(r.g.cells[7], [DAWN]);
});

test("leg ends when the 5 racing dice are out, even if the grey die is still in the pyramid", () => {
  const g = blank(2); g.cells[3] = [0]; g.cells[14] = [DUSK]; g.pyramid = [0, GREY]; g.coins = [3, 3];
  const r = Engine.roll(g, seq(0, 0));                    // takes die 0
  assert.ok(r.events.some(e => e.type === "legEnd"));
  assert.deepStrictEqual(r.g.pyramid, [0, 1, 2, 3, 4, GREY]);
  assert.strictEqual(r.g.leg, 2);
});

test("leg scoring: 1st pays the tile, 2nd pays 1, others cost 1; resets the leg", () => {
  const g = blank(2);
  g.cells[10] = [0]; g.cells[8] = [1]; g.cells[5] = [2, 3, 4];
  g.legBets = [{p: 0, camel: 0, value: 5}, {p: 1, camel: 1, value: 3}, {p: 1, camel: 2, value: 2}];
  g.coins = [3, 3];
  Engine._endLeg(g, [], false);
  assert.deepStrictEqual(g.coins, [3 + 5, 3 + 1 - 1]);
  assert.deepStrictEqual(g.pyramid, [0, 1, 2, 3, 4, GREY]);
  assert.strictEqual(g.leg, 2); assert.deepStrictEqual(g.legBets, []); assert.deepStrictEqual(g.tiles, [null, null]);
});

test("race bets: 8,5,3,2,1 for right (in order), -1 wrong; winner and loser piles", () => {
  const g = blank(3); g.cells[FINISH] = [4, 3]; g.cells[9] = [2, 1, 0];
  assert.deepStrictEqual(Engine.ranking(g), [3, 4, 0, 1, 2]);
  g.coins = [0, 0, 0];
  g.winnerBets = [{p: 1, camel: 3}, {p: 0, camel: 3}, {p: 2, camel: 0}];
  g.loserBets = [{p: 2, camel: 2}, {p: 0, camel: 4}];
  const ev = []; Engine._endRace(g, ev);
  assert.deepStrictEqual(g.coins, [5 - 1, 8, -1 + 8]);
  assert.strictEqual(ev[0].winner, 3); assert.strictEqual(ev[0].loser, 2); assert.ok(g.over);
});

test("a finishing roll scores the final leg then the race", () => {
  const g = blank(2); g.cells[15] = [0]; g.cells[4] = [1, 2, 3, 4]; g.cells[14] = [DUSK, DAWN]; g.pyramid = [0, 1];
  g.legBets = [{p: 1, camel: 0, value: 5}]; g.coins = [3, 3];
  const r = Engine.roll(g, seq(0, 0.99));
  assert.deepStrictEqual(r.events.map(e => e.type), ["roll", "coin", "move", "legEnd", "raceEnd"]);
  assert.ok(r.g.over); assert.strictEqual(r.g.coins[1], 3 + 5);
  assert.throws(() => Engine.roll(r.g));
});

test("nobody can bet on the rogue camels", () => {
  const g = Engine.newGame(2);
  assert.throws(() => Engine.legBet(g, DUSK), /rogue/);
  assert.throws(() => Engine.raceBet(g, DAWN, "winner"), /rogue/);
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
  g = Engine.raceBet(g, 2, "loser").g;
  assert.strictEqual(g.winnerBets.length, 1); assert.strictEqual(g.loserBets.length, 1);
});

test("desert tile rules: not space 1, not on camels, not next to another player's tile", () => {
  let g = blank(2); g.cells[4] = [0];
  assert.ok(!Engine.canPlaceTile(g, 1)); assert.ok(!Engine.canPlaceTile(g, 4)); assert.ok(Engine.canPlaceTile(g, 7));
  g = Engine.placeTile(g, 7, 1).g;
  assert.ok(!Engine.canPlaceTile(g, 6)); assert.ok(!Engine.canPlaceTile(g, 8)); assert.ok(!Engine.canPlaceTile(g, 7));
  g = Engine.placeTile(g, 9, -1).g;
  assert.ok(Engine.canPlaceTile(g, 6), "player 0 may move their own tile next to its old spot");
  g = Engine.placeTile(g, 6, -1).g;
  assert.deepStrictEqual(g.tiles[0], {cell: 6, side: -1});
});

test("fuzz: 4000 random full games keep every invariant", () => {
  let totalActions = 0, ended = 0, rogueMoves = 0, carried = 0;
  for (let n = 0; n < 4000; n++) {
    let g = Engine.newGame(2 + (n % 5)), steps = 0;
    while (!g.over) {
      assert.ok(++steps < 3000, "game did not finish");
      const roll = Math.random();
      let r = null;
      try {
        if (roll < .55) r = Engine.roll(g);
        else if (roll < .75) r = Engine.legBet(g, Math.floor(Math.random() * 5));
        else if (roll < .88) r = Engine.raceBet(g, Math.floor(Math.random() * 5), Math.random() < .5 ? "winner" : "loser");
        else r = Engine.placeTile(g, 2 + Math.floor(Math.random() * 15), Math.random() < .5 ? 1 : -1);
      } catch (e) { continue; }
      g = r.g; totalActions++;
      assert.deepStrictEqual(g.cells.flat().slice().sort(), ALL, "camels lost or duplicated");
      assert.strictEqual(g.cells[0].length, 0);
      assert.ok(g.pyramid.some(d => d < 5) || g.over, "no racing dice left mid-leg");
      assert.ok(g.turn >= 0 && g.turn < g.n);
      for (const ev of r.events) if (ev.type === "move") {
        assert.deepStrictEqual(ev.cells.flat().slice().sort(), ALL);
        assert.ok(ev.path.length >= 1);
        for (const p of ev.path) assert.ok(p >= 1 && p <= FINISH);
        if (ev.stack.includes(5) || ev.stack.includes(6)) { /* rogues moved */ }
        if (ev.reason === "roll" && ev.dir < 0) { rogueMoves++; if (ev.stack.some(c => c < 5)) carried++; }
        if (ev.to === FINISH) assert.ok(ev.dir > 0 && ev.stack.some(c => c < 5), "only a racer moving forward can finish");
      }
      g.tiles.forEach(t => { if (t) assert.ok(t.cell >= 2 && t.cell <= TRACK); });
    }
    assert.ok(g.cells[FINISH].length >= 1); ended++;
  }
  assert.ok(rogueMoves > 1000 && carried > 50, "rogues should be moving and sometimes carrying racers");
  console.log(`   (${ended} games, ${totalActions} actions, ${rogueMoves} rogue runs, ${carried} of them carrying racers backwards)`);
});

console.log(`\n${passed} tests passed`);
