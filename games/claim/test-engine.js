/* Unit, hand-made enclosure, timing and bot-strength tests for Claimstake */
"use strict";

const assert = require("assert");
const E = require("./engine.js");
const { match, mulberry } = require("../../tools/lib/strength.js");

// 1. Board sizing by player count & overrides
assert.strictEqual(E.newGame({ players: 2 }, mulberry(1)).size, 5);
assert.strictEqual(E.newGame({ players: 3 }, mulberry(1)).size, 6);
assert.strictEqual(E.newGame({ players: 4 }, mulberry(1)).size, 6);
assert.strictEqual(E.newGame({ players: 5 }, mulberry(1)).size, 7);
assert.strictEqual(E.newGame({ players: 6 }, mulberry(1)).size, 7);
assert.strictEqual(E.newGame({ players: 6, options: { size: "small" } }, mulberry(1)).size, 5);
assert.strictEqual(E.newGame({ players: 2, options: { size: "large" } }, mulberry(1)).size, 7);

// Helper to create a custom 5x5 state for hand-made enclosure tests
function makeBoard(rows, turn) {
  const size = rows.length;
  const board = [];
  const counts = [0, 0];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const ch = rows[r][c];
      const v = ch === "." ? -1 : Number(ch);
      board.push(v);
      if (v >= 0) counts[v]++;
    }
  }
  const s = E.newGame({ players: 2 }, mulberry(1));
  return {
    ...s,
    size,
    board,
    enclosed: new Array(size * size).fill(false),
    counts,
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

// 5. Adjacency enforcement & ranking immutability
{
  let s = E.newGame({ players: 2 }, mulberry(5));
  s = E.act(s, 0, { type: "claim", r: 0, c: 0 }).state;
  s = E.act(s, 1, { type: "claim", r: 4, c: 4 }).state;
  assert.throws(() => E.act(s, 0, { type: "claim", r: 2, c: 2 }), /next to your territory/);
  const snap = JSON.stringify(s);
  assert.deepStrictEqual(E.ranking(s), [[0, 1]]);
  assert.strictEqual(JSON.stringify(s), snap);
}

// 6. Bot strength (2-player) & timing (< 200ms per hard move on 7x7)
{
  const hVsE = match(E, "hard", "easy", 80);
  const hVsM = match(E, "hard", "medium", 80);
  console.log(`claim hard-vs-easy: ${(hVsE * 100).toFixed(1)}%, hard-vs-medium: ${(hVsM * 100).toFixed(1)}%`);
  assert(hVsE >= 0.70, `Expected hard vs easy >= 70%, got ${(hVsE * 100).toFixed(1)}%`);
  assert(hVsM >= 0.55, `Expected hard vs medium >= 55%, got ${(hVsM * 100).toFixed(1)}%`);

  // Timing check on 7x7 6-player board
  const rng = mulberry(123);
  let s = E.newGame({ players: 6, options: { size: "large" } }, rng);
  let maxMs = 0;
  while (!E.isOver(s)) {
    const p = E.waitingOn(s)[0];
    const t0 = Date.now();
    const a = E.botDecide(E.view(s, p), "hard", {}, rng);
    const dt = Date.now() - t0;
    if (dt > maxMs) maxMs = dt;
    s = E.act(s, p, a, rng).state;
  }
  console.log(`claim 7x7 hard bot max move time: ${maxMs} ms`);
  assert(maxMs < 200, `Hard bot took ${maxMs}ms (>= 200ms)`);
}

console.log("claim tests ok");
