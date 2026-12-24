/* Unit, hand-made enclosure, timing and bot-strength tests for Claimstake */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { match, mulberry } = require("../../tools/lib/strength.js");

const T = E.TERRAIN;
const OPEN = { land: "open", ground: "plain" };
const LANDS = Object.keys(E.LANDS);

// 1. Board sizing by player count & overrides
const sizeOf = (players, size) => { const s = E.newGame({ players, options: { ...OPEN, size } }, mulberry(1)); return [s.rows, s.cols]; };
assert.deepStrictEqual(sizeOf(2), [5, 5]);
assert.deepStrictEqual(sizeOf(3), [6, 6]);
assert.deepStrictEqual(sizeOf(4), [6, 6]);
assert.deepStrictEqual(sizeOf(5), [7, 7]);
assert.deepStrictEqual(sizeOf(6), [7, 7]);
assert.deepStrictEqual(sizeOf(6, "small"), [5, 5]);
assert.deepStrictEqual(sizeOf(2, "large"), [7, 7]);

// 1b. Land shapes: rows of equal length, one piece of land, no wider than 7 tiles (44 px each on a 360 px phone), more land for more players
{
  const count = {};
  for (const land of LANDS) for (const [players, size] of [[2, "small"], [4, "medium"], [6, "large"]]) {
    const s = E.newGame({ players, options: { land, ground: "plain" } }, mulberry(1));
    if (land !== "open") E.LANDS[land][size].forEach(r => assert.strictEqual(r.length, s.cols, land + " " + size));
    assert(s.cols <= 7 && s.rows <= 9, `${land} ${size} fits a phone`);
    const tiles = s.board.filter(b => b === -1).length;
    assert(tiles >= { small: 25, medium: 32, large: 44 }[size] && tiles <= 56, `${land} ${size} has ${tiles} tiles`);
    count[land] = count[land] || []; count[land].push(tiles);
    assert.strictEqual(landPieces(s).length, 1, `${land} ${size} is one piece of land`);
  }
  for (const c of Object.values(count)) assert(c[0] < c[1] && c[1] < c[2]);
}
function landPieces(s) {
  const seen = new Set(), out = [];
  s.board.forEach((b, i) => {
    if (b === -2 || seen.has(i)) return;
    const q = [i]; seen.add(i);
    for (const k of q) for (const j of [k - s.cols, k + s.cols, k % s.cols ? k - 1 : -1, k % s.cols < s.cols - 1 ? k + 1 : -1])
      if (j >= 0 && j < s.board.length && s.board[j] !== -2 && !seen.has(j)) { seen.add(j); q.push(j); }
    out.push(q.length);
  });
  return out;
}

// 1c. Mixed ground: gold, forest and mountains turn up, never cut the land, and "surprise" reaches every shape
{
  for (const land of LANDS) for (const players of [2, 4, 6]) for (let seed = 1; seed <= 25; seed++) {
    const s = E.newGame({ players, options: { land, ground: "mixed" } }, mulberry(seed)), n = t => s.terrain.filter(x => x === t).length;
    assert.strictEqual(landPieces(s).length, 1, `${land} ${players}p seed ${seed}: mountains cut the land`);
    assert(n(T.GOLD) >= 1 && n(T.FOREST) >= 1, `${land} ${players}p seed ${seed}: gold and forest`);
    assert(s.terrain.filter((t, i) => t === T.PLAIN && s.board[i] === -1).length >= players, "everyone has a place to start");
    s.board.forEach((b, i) => assert.strictEqual(b === -2, s.terrain[i] === T.MOUNTAIN || s.terrain[i] === T.WATER));
  }
  const seen = new Set();
  for (let i = 0; i < 80; i++) seen.add(E.newGame({ players: 2, options: { land: i % 2 ? "surprise" : "moon" } }, mulberry(i)).land);
  assert.strictEqual(seen.size, LANDS.length);
}

// Helper to create a custom state for hand-made tests: . empty  0/1 owner  ~ water  ^ mountain  g gold  f forest
function makeBoard(rows, turn) {
  const s = E.newGame({ players: 2, options: OPEN }, mulberry(1));
  const cells = rows.join("").split("");
  const board = cells.map(ch => (ch === "~" || ch === "^" ? -2 : /[0-9]/.test(ch) ? Number(ch) : -1));
  const counts = [0, 1].map(p => board.filter(b => b === p).length);
  return {
    ...s,
    rows: rows.length,
    cols: rows[0].length,
    terrain: cells.map(ch => ({ "~": T.WATER, "^": T.MOUNTAIN, g: T.GOLD, f: T.FOREST }[ch] || T.PLAIN)),
    board,
    enclosed: board.map(() => false),
    counts,
    scores: counts.slice(),
    turn
  };
}

// 2. Hand-made board A: board edge as a wall enclosing corner pocket (0,0)
{
  // Player 0 has (0,1), opponent 1 has (4,4); player 0 claims (1,0) -> (0,0) is enclosed!
  let s = makeBoard([
    ".0...",
    ".....",
    ".....",
    ".....",
    "....1"
  ], 0);
  // Wait: (1,0) is not orthogonally adjacent to (0,1). Put player 0 at (0,1) and (1,1), claim (1,0):
  s = makeBoard([
    ".0...",
    ".0...",
    ".....",
    ".....",
    "....1"
  ], 0);
  const res = E.act(s, 0, { type: "claim", r: 1, c: 0 });
  assert.strictEqual(res.state.board[0], 0, "corner (0,0) should be enclosed by player 0");
  assert.strictEqual(res.state.enclosed[0], true);
  assert.strictEqual(res.state.counts[0], 4); // 2 existing + 1 claimed + 1 enclosed
}

// 3. Hand-made board B: interior enclosed pocket (not touching edge)
{
  // Player 0 surrounds (2,2) on 3 sides: (1,2), (2,1), (2,3), (3,1) -> claims (3,2)
  const s = makeBoard([
    "....1",
    "..0..",
    ".0.0.",
    ".0...",
    "....."
  ], 0);
  const res = E.act(s, 0, { type: "claim", r: 3, c: 2 });
  assert.strictEqual(res.state.board[2 * 5 + 2], 0, "interior pocket (2,2) should be enclosed");
  assert.strictEqual(res.state.enclosed[2 * 5 + 2], true);
  assert.strictEqual(res.state.counts[0], 6);
}

// 4. Hand-made board C: pocket also touching an opponent tile must NOT be enclosed
{
  // Pocket (0,0) and (0,1) touches player 0 at (1,0),(1,1) AND opponent 1 at (0,2)
  const s = makeBoard([
    "..1..",
    "00...",
    ".....",
    ".....",
    "....."
  ], 0);
  // Player 0 claims (1,2) — pocket (0,0),(0,1) still touches opponent 1 at (0,2)!
  const res = E.act(s, 0, { type: "claim", r: 1, c: 2 });
  assert.strictEqual(res.state.board[0], -1, "pocket touching opponent must stay empty");
  assert.strictEqual(res.state.board[1], -1, "pocket touching opponent must stay empty");
  assert.strictEqual(res.state.counts[0], 3);
}

// 4b. Water and mountains are walls: a pocket behind them is fenced in, and nobody can claim them
{
  const s = makeBoard([
    ".^...",
    "g0...",
    ".~...",
    ".....",
    "....1"
  ], 0);
  const res = E.act(s, 0, { type: "claim", r: 1, c: 0 });
  assert.strictEqual(res.state.board[0], 0, "(0,0) is walled in by the mountain");
  assert.strictEqual(res.state.counts[0], 3);
  assert.strictEqual(res.state.scores[0], 4, "gold counts double: 1 owned + 2 gold + 1 fenced in");
  assert.throws(() => E.act({ ...s, board: s.board.map((b, i) => (i === 2 ? 0 : b)) }, 0, { type: "claim", r: 0, c: 1 }), /mountain/);
  assert.throws(() => E.act(s, 0, { type: "claim", r: 2, c: 1 }), /water/);
}

// 4c. Forest takes two turns: the first clears it, the second claims it. Trees fenced in are taken at once.
{
  let s = makeBoard([
    ".....",
    ".0f..",
    ".....",
    ".....",
    "....1"
  ], 0);
  let r = E.act(s, 0, { type: "claim", r: 1, c: 2 });
  assert.strictEqual(r.state.board[7], -1);
  assert.strictEqual(r.state.terrain[7], T.PLAIN);
  assert.strictEqual(r.state.counts[0], 1);
  assert.strictEqual(r.state.turn, 1, "clearing uses the turn");
  assert.strictEqual(r.events[0].type, "cleared");
  assert.strictEqual(E.view(r.state, 0).lastMove.cleared, true);
  s = E.act(r.state, 1, { type: "claim", r: 3, c: 4 }).state;
  assert.strictEqual(E.act(s, 0, { type: "claim", r: 1, c: 2 }).state.board[7], 0);
  s = makeBoard(["f0...", ".....", ".....", ".....", "....1"], 0);
  s = E.act(s, 0, { type: "claim", r: 1, c: 1 }).state;
  s = E.act(s, 1, { type: "claim", r: 3, c: 4 }).state;
  assert.strictEqual(E.act(s, 0, { type: "claim", r: 1, c: 0 }).state.board[0], 0, "fenced-in trees are taken");
}

// 4d. The first stake goes on open ground
{
  const s = makeBoard(["g....", "f....", ".....", ".....", "....."], 0);
  assert.throws(() => E.act(s, 0, { type: "claim", r: 0, c: 0 }), /open ground/);
  assert.throws(() => E.act(s, 0, { type: "claim", r: 1, c: 0 }), /open ground/);
  assert.strictEqual(E.actions(s, 0).length, 23);
  assert.strictEqual(E.act(s, 0, { type: "claim", r: 2, c: 0 }).state.counts[0], 1);
}

// 5. Adjacency enforcement & ranking immutability
{
  let s = E.newGame({ players: 2, options: OPEN }, mulberry(5));
  s = E.act(s, 0, { type: "claim", r: 0, c: 0 }).state;
  s = E.act(s, 1, { type: "claim", r: 4, c: 4 }).state;
  assert.throws(() => E.act(s, 0, { type: "claim", r: 2, c: 2 }), /next to your territory/);
  const snap = JSON.stringify(s);
  assert.deepStrictEqual(E.ranking(s), [[0, 1]]);
  assert.strictEqual(JSON.stringify(s), snap);
}

// 6. Bot strength (2-player, every land) & timing (< 200ms per hard move with 6 players)
for (const land of LANDS) {
  const options = { land, ground: "mixed" };
  const hVsE = match(E, "hard", "easy", 80, options);
  const hVsM = match(E, "hard", "medium", 160, options);
  console.log(`claim on ${land}: hard-vs-easy ${(hVsE * 100).toFixed(1)}%, hard-vs-medium ${(hVsM * 100).toFixed(1)}%`);
  assert(hVsE >= 0.70, `${land}: expected hard vs easy >= 70%, got ${(hVsE * 100).toFixed(1)}%`);
  assert(hVsM >= 0.55, `${land}: expected hard vs medium >= 55%, got ${(hVsM * 100).toFixed(1)}%`);
}

// 7. Fair start: with two hard bots neither the first nor the second player wins more than 70% on any land
for (const land of LANDS) {
  const GAMES = 160;
  let first = 0;
  for (let g = 0; g < GAMES; g++) {
    const rng = mulberry(g + 1);
    let s = E.newGame({ players: 2, options: { land, ground: "mixed" } }, rng);
    while (!E.isOver(s)) s = E.act(s, s.turn, E.botDecide(E.view(s, s.turn), "hard", {}, rng), rng).state;
    first += s.winners.includes(0) ? 1 / s.winners.length : 0;
  }
  console.log(`claim on ${land}: first player wins ${(100 * first / GAMES).toFixed(0)}%`);
  assert(first / GAMES >= 0.3 && first / GAMES <= 0.7, `${land}: the first player wins ${(100 * first / GAMES).toFixed(0)}%`);
}

// 8. Timing
{
  const rng = mulberry(123);
  let maxMs = 0, setupMs = 0;
  for (const land of LANDS) {
    const t = Date.now();
    let s = E.newGame({ players: 6, options: { size: "large", land } }, rng);
    setupMs = Math.max(setupMs, Date.now() - t);
    while (!E.isOver(s)) {
      const t0 = Date.now();
      const a = E.botDecide(E.view(s, s.turn), "hard", {}, rng);
      maxMs = Math.max(maxMs, Date.now() - t0);
      s = E.act(s, s.turn, a, rng).state;
    }
  }
  console.log(`claim large board: new game ${setupMs} ms, hard bot max move time ${maxMs} ms`);
  assert(maxMs < 200, `Hard bot took ${maxMs}ms (>= 200ms)`);
  assert(setupMs < 200, `Laying out the land took ${setupMs}ms`);
}

console.log("claim tests ok");
