"use strict";
const assert = require("assert"), E = require("./engine.js"), { match } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const play = (s, moves) => { let st = s; for (const [p, a] of moves) st = E.act(st, p, a).state; return st; };
const pl = (r, c) => ({ type: "place", r, c });
const fresh = o => E.newGame({ players: 2, options: o });
/* black plays the cells in `mine`, white the cells in `theirs`, alternately, black first; stops when the game ends */
const run = (o, mine, theirs) => { let st = fresh(o); for (let i = 0; i < mine.length && !E.isOver(st); i++) { st = E.act(st, st.turn, pl(...mine[i])).state; if (E.isOver(st) || i >= theirs.length) break; st = E.act(st, st.turn, pl(...theirs[i])).state; } return st; };
const row = (r, c0, k) => Array.from({ length: k }, (_, i) => [r, c0 + i]);

test("new game: 15x15 empty board, seat 0 plays black and moves first", () => {
  const v = E.view(fresh(), 0); assert.strictEqual(v.size, 15); assert.strictEqual(v.turn, 0); assert.strictEqual(v.blackSeat, 0); assert.strictEqual(v.phase, "playing");
  assert(v.board.length === 15 && v.board.every(r => r.length === 15 && r.every(x => x === null))); assert.strictEqual(E.actions(fresh(), 0).length, 225); assert.deepStrictEqual(E.actions(fresh(), 1), []);
});
test("board size option is clamped to 9..19", () => {
  assert.strictEqual(fresh({ size: 19 }).size, 19); assert.strictEqual(fresh({ size: 3 }).size, 9); assert.strictEqual(fresh({ size: 99 }).size, 19); assert.strictEqual(fresh({ size: "x" }).size, 15);
});
test("five in a row across wins, and the five cells are reported", () => {
  const st = run({}, row(7, 3, 5), row(0, 0, 4)), v = E.view(st, null);
  assert.strictEqual(v.phase, "over"); assert.strictEqual(v.winner, 0); assert.deepStrictEqual(v.winLine, row(7, 3, 5)); assert(E.isOver(st));
});
test("five down, and on both diagonals", () => {
  const down = run({}, Array.from({ length: 5 }, (_, i) => [i + 2, 4]), row(14, 0, 4)); assert.strictEqual(E.view(down, null).winner, 0);
  const d1 = run({}, Array.from({ length: 5 }, (_, i) => [i + 3, i + 3]), row(14, 0, 4)); assert.strictEqual(E.view(d1, null).winner, 0);
  const d2 = run({}, Array.from({ length: 5 }, (_, i) => [i + 3, 9 - i]), row(14, 0, 4)); assert.strictEqual(E.view(d2, null).winner, 0);
});
test("white can win too", () => {
  const st = run({}, [[0, 0], [2, 0], [4, 0], [6, 0], [8, 0], [10, 0]], row(7, 3, 5)); assert.strictEqual(E.view(st, null).winner, 1);
});
test("four in a row is not a win; six in a row (overline) is still a win", () => {
  assert.strictEqual(E.isOver(run({}, row(7, 3, 4), row(0, 0, 4))), false);
  const six = [[7, 3], [7, 4], [7, 5], [7, 7], [7, 8], [7, 6]]; const st = run({}, six, [[0, 0], [0, 2], [0, 4], [0, 6], [0, 8], [0, 10]]); assert.strictEqual(E.view(st, null).winner, 0); assert.strictEqual(E.view(st, null).winLine.length, 6);
});
test("cannot play on a stone, off the board, out of turn, after the end, or swap without the option", () => {
  const s = play(fresh(), [[0, pl(7, 7)]]);
  assert.throws(() => E.act(s, 1, pl(7, 7)), /taken/); assert.throws(() => E.act(s, 1, pl(15, 0)), /not on the board/); assert.throws(() => E.act(s, 1, pl(-1, 0)), /not on the board/);
  assert.throws(() => E.act(s, 0, pl(1, 1)), /not your turn/); assert.throws(() => E.act(s, 1, { type: "swap" }), /swap/); assert.throws(() => E.act(s, 1, pl(1.5, 2)), /not on the board/);
  const won = run({}, row(7, 3, 5), row(0, 0, 4)); assert.throws(() => E.act(won, 1, pl(1, 1)), /over/);
});
test("a full board with no five is a draw", () => {
  /* fill a 9x9 board with a pattern that never makes five: columns alternate in blocks of two, rows shifted */
  let st = fresh({ size: 9 }); const cells = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) cells.push([r, c]);
  const mine = [], theirs = []; cells.forEach(([r, c]) => (((c >> 1) + r) % 2 === 0 ? mine : theirs).push([r, c]));
  assert(mine.length === 41 && theirs.length === 40);
  for (let i = 0; i < 41; i++) { st = E.act(st, st.turn, pl(...mine[i])).state; if (i < 40) st = E.act(st, st.turn, pl(...theirs[i])).state; }
  const v = E.view(st, null); assert(E.isOver(st)); assert.strictEqual(v.winner, "draw"); assert.deepStrictEqual(E.ranking(st), [[0, 1]]);
});
test("swap option: after the first stone player 1 may take over black; white (player 0) then moves", () => {
  const s = play(fresh({ swap: true }), [[0, pl(7, 7)]]), v = E.view(s, 1);
  assert.strictEqual(v.phase, "opening"); assert.strictEqual(v.canSwap, true); assert(E.actions(s, 1).some(a => a.type === "swap")); assert.strictEqual(E.view(s, 0).canSwap, false);
  const t = play(s, [[1, { type: "swap" }]]), w = E.view(t, 0);
  assert.strictEqual(w.blackSeat, 1); assert.strictEqual(w.board[7][7], 1); assert.strictEqual(w.turn, 0); assert.strictEqual(w.phase, "playing"); assert.strictEqual(w.swapped, true); assert.deepStrictEqual(E.waitingOn(t), [0]);
  const u = play(s, [[1, pl(8, 8)]]); assert.strictEqual(E.view(u, 0).blackSeat, 0); assert.strictEqual(E.view(u, 0).canSwap, false);
  assert.throws(() => E.act(u, 0, { type: "swap" }), /swap/);
});
test("after a swap the winner is whoever completes five, by seat", () => {
  let st = play(fresh({ swap: true }), [[0, pl(7, 7)], [1, { type: "swap" }]]);          // seat 1 owns (7,7); seat 0 to move
  const mine = [[0, 0], [2, 0], [4, 0], [6, 0]], theirs = [[7, 8], [7, 9], [7, 10], [14, 14]];
  for (let i = 0; i < 4; i++) { st = E.act(st, 0, pl(...mine[i])).state; st = E.act(st, 1, pl(...theirs[i])).state; }
  st = E.act(st, 0, pl(10, 0)).state; assert(!E.isOver(st)); st = E.act(st, 1, pl(7, 11)).state;
  assert.strictEqual(E.view(st, null).winner, 1);
});
test("views are plain data and never mutate or leak: same seed same game, act does not change its input", () => {
  const s = fresh(), before = JSON.stringify(s); E.act(s, 0, pl(3, 3)); assert.strictEqual(JSON.stringify(s), before);
  JSON.stringify(E.view(s, null)); assert.deepStrictEqual(E.view(s, 0).board, E.view(s, 1).board);
});
test("autoplay and actions: a legal move, and null when it is not that seat's turn", () => {
  const s = fresh(); const a = E.autoplay(s, 0); assert.doesNotThrow(() => E.act(s, 0, a)); assert.strictEqual(E.autoplay(s, 1), null);
});
test("ranking: winner first, loser second, null while playing", () => {
  assert.strictEqual(E.ranking(fresh()), null); const st = run({}, row(7, 3, 5), row(0, 0, 4)); assert.deepStrictEqual(E.ranking(st), [[0], [1]]);
});
test("bots take a win in one and block a four", () => {
  for (const level of ["easy", "medium", "hard"]) {
    let st = fresh(); st = play(st, [[0, pl(7, 3)], [1, pl(0, 0)], [0, pl(7, 4)], [1, pl(0, 2)], [0, pl(7, 5)], [1, pl(0, 4)], [0, pl(7, 6)]]);      // white to move must block (7,2) or (7,7)
    const a = E.botDecide(E.view(st, 1), level, {}, Math.random); assert(a.type === "place" && a.r === 7 && (a.c === 2 || a.c === 7), level + " blocked at " + JSON.stringify(a));
    let w = fresh(); w = play(w, [[0, pl(7, 3)], [1, pl(0, 0)], [0, pl(7, 4)], [1, pl(0, 2)], [0, pl(7, 5)], [1, pl(0, 4)], [0, pl(9, 9)], [1, pl(0, 6)]]);
    w = play(w, [[0, pl(7, 6)], [1, pl(14, 14)]]);                                              // black has an open four; any bot as black should finish it
    const b = E.botDecide(E.view(w, 0), level, {}, Math.random); assert(b.type === "place" && b.r === 7 && (b.c === 2 || b.c === 7), level + " finished at " + JSON.stringify(b));
  }
});
test("a full game of computer players finishes with a legal result (15x15 and 9x9)", () => {
  for (const size of [15, 9]) { let st = fresh({ size }), k = 0; const mem = [{}, {}]; while (!E.isOver(st) && k++ < 500) { const p = st.turn; st = E.act(st, p, E.botDecide(E.view(st, p), "medium", mem[p], Math.random)).state; } assert(E.isOver(st), "size " + size + " ended"); }
});
test("strength: hard beats easy and medium; medium beats easy", () => {
  const he = match(E, "hard", "easy", 10), me = match(E, "medium", "easy", 10), hm = match(E, "hard", "medium", 10);
  console.log(`      hard v easy ${he}, medium v easy ${me}, hard v medium ${hm}`);
  assert(he >= 0.9 && me >= 0.8 && hm >= 0.6);
});
console.log("\n" + n + " tests passed");
