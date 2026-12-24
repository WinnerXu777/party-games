"use strict";
const assert = require("assert"), E = require("./engine.js"), { match } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const play = (s, moves) => { let st = s; for (const [p, a] of moves) st = E.act(st, p, a).state; return st; };
const pl = (r, c) => ({ type: "place", r, c });
const fresh = o => E.newGame({ players: 2, options: o });

test("new 9x9 board, player 0 first, empty", () => {
  const v = E.view(fresh(), 0); assert.strictEqual(v.size, 9); assert.strictEqual(v.phase, "playing"); assert.strictEqual(v.turn, 0);
  assert(v.board.every(r => r.length === 9 && r.every(x => x === null))); assert.strictEqual(E.actions(fresh(), 0).length, 81);
});
test("after the first tile player 1 may swap or place (opening phase)", () => {
  const s = play(fresh(), [[0, pl(4, 4)]]), v = E.view(s, 1);
  assert.strictEqual(v.phase, "opening"); assert.strictEqual(v.canSwap, true); assert(E.actions(s, 1).some(a => a.type === "swap"));
  const t = play(s, [[1, pl(0, 0)]]); assert.strictEqual(E.view(t, 0).phase, "playing"); assert.strictEqual(E.view(t, 0).canSwap, false);
});
test("swap: the first tile becomes player 1's (mirrored) and player 0 moves again", () => {
  const s = play(fresh(), [[0, pl(2, 5)], [1, { type: "swap" }]]), v = E.view(s, 0);
  assert.strictEqual(v.board[2][5], null); assert.strictEqual(v.board[5][2], 1); assert.strictEqual(v.turn, 0); assert.strictEqual(v.swapped, true); assert.strictEqual(v.phase, "playing");
  assert.deepStrictEqual(v.lastMove, { r: 5, c: 2 });
});
test("pie rule can be switched off", () => {
  const s = play(fresh({ pieRule: false }), [[0, pl(4, 4)]]); assert.strictEqual(E.view(s, 1).canSwap, false);
});
test("player 0 wins by joining the top and bottom edges; the win path is reported", () => {
  const moves = []; for (let r = 0; r < 9; r++) { moves.push([0, pl(r, 4)]); if (r < 8) moves.push([1, pl(r, 0 + (r % 2) * 2)]); }
  let st = fresh({ pieRule: false }); const ev = [];
  for (const [p, a] of moves) { const r = E.act(st, p, a); st = r.state; ev.push(...r.events); }
  const v = E.view(st, null); assert.strictEqual(v.phase, "over"); assert.strictEqual(v.winner, 0); assert.strictEqual(v.winPath.length, 9);
  assert.deepStrictEqual(v.winPath[0], [0, 4]); assert.deepStrictEqual(v.winPath[8], [8, 4]); assert(ev.some(e => e.type === "gameOver" && e.winner === 0));
});
test("player 1 wins left to right along a zig-zag of neighbours", () => {
  let st = fresh({ pieRule: false }); const cells = [[4,0],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8]];   // (3,1)->(4,0) are neighbours: (+1,-1)
  const mv0 = [[8,8],[8,7],[8,6],[8,5],[8,4],[8,3],[8,2],[8,1]];
  st = E.act(st, 0, pl(...mv0[0])).state;
  for (let i = 0; i < cells.length; i++) { st = E.act(st, 1, pl(...cells[i])).state; if (E.isOver(st)) break; st = E.act(st, 0, pl(...mv0[i + 1] || [0, 0])).state; }
  assert.strictEqual(E.view(st, 0).winner, 1);
});
test("cannot play on a taken hexagon, off the board, out of turn, or swap late", () => {
  const s = play(fresh(), [[0, pl(4, 4)], [1, pl(0, 0)]]);
  assert.throws(() => E.act(s, 0, pl(4, 4)), /taken/); assert.throws(() => E.act(s, 0, pl(9, 0)), /not on the board/);
  assert.throws(() => E.act(s, 1, pl(1, 1)), /not your turn/); assert.throws(() => E.act(s, 0, { type: "swap" }), /swap/);
  assert.throws(() => E.act(play(fresh(), []), 0, { type: "swap" }), /swap/);
});
test("a full random game always ends with exactly one winner (no draws in Hex)", () => {
  for (let g = 0; g < 20; g++) {
    let st = fresh(), k = 0, seed = g * 7919 + 1; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    while (!E.isOver(st) && k++ < 200) { const p = st.turn, m = E.actions(st, p).filter(a => a.type === "place"); st = E.act(st, p, m[Math.floor(rnd() * m.length)]).state; }
    assert(E.isOver(st) && (E.view(st, null).winner === 0 || E.view(st, null).winner === 1));
  }
});
test("the swap: a computer takes a strong first tile, leaves a weak one, and opens evenly itself, so both seats win about as often", () => {
  const { mulberry } = require("../../tools/lib/strength.js"), first = (size, r, c) => E.view(E.act(E.newGame({ options: { size } }), 0, pl(r, c)).state, 1);
  for (const size of [7, 9, 11]) { const m = (size - 1) / 2; assert.strictEqual(E.botDecide(first(size, m, m), "hard", {}, mulberry(1)).type, "swap", "middle of " + size); assert.strictEqual(E.botDecide(first(size, 0, 0), "hard", {}, mulberry(1)).type, "place", "corner of " + size); }
  for (const [level, games] of [["medium", 400], ["easy", 200], ["hard", 40]]) {
    let w = 0, swaps = 0;
    for (let g = 0; g < games; g++) { const rng = mulberry(4000 + g), mem = [{}, {}]; let st = E.newGame({}, rng); while (!E.isOver(st)) { const p = st.turn; st = E.act(st, p, E.botDecide(E.view(st, p), level, mem[p], rng)).state; } if (st.winner === 0) w++; if (st.swapped) swaps++; }
    console.log(`      ${level} v ${level}: the first player wins ${(100 * w / games).toFixed(0)}% of ${games}, swapped in ${(100 * swaps / games).toFixed(0)}%`); assert(Math.abs(w / games - .5) < (games < 100 ? .25 : .13), level);
  }
});
test("strength: hard beats easy and medium; medium beats easy", () => {
  const he = match(E, "hard", "easy", 10), me = match(E, "medium", "easy", 10), hm = match(E, "hard", "medium", 10);
  console.log(`      hard v easy ${he}, medium v easy ${me}, hard v medium ${hm}`);
  assert(he >= 0.9 && me >= 0.7 && hm >= 0.6);
});
test("a room can choose the board size", () => {
  assert.deepStrictEqual(E.onlineOptions, ["size"]); for (const size of [7, 9, 11]) assert.strictEqual(E.view(E.newGame({ players: 2, options: { size } }), 0).size, size);
});
console.log("\n" + n + " tests passed");
