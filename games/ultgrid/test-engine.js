"use strict";
const assert = require("assert"), E = require("./engine.js"), { match } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mv = (b, c) => ({ type: "play", board: b, cell: c });
const run = (st, moves) => { for (const [b, c] of moves) st = E.act(st, st.turn, mv(b, c)).state; return st; };
const fresh = () => E.newGame({ players: 2 });

test("start: player 0 may play anywhere (81 moves), no active board", () => {
  const s = fresh(), v = E.view(s, 0); assert.strictEqual(v.activeBoard, null); assert.strictEqual(E.actions(s, 0).length, 81); assert.strictEqual(E.actions(s, 1).length, 0);
});
test("your cell sends the opponent to the small board with that number", () => {
  const s = run(fresh(), [[4, 2]]); assert.strictEqual(E.view(s, 1).activeBoard, 2);
  assert(E.actions(s, 1).every(a => a.board === 2)); assert.strictEqual(E.actions(s, 1).length, 9);
  assert.throws(() => E.act(s, 1, mv(3, 0)), /highlighted/);
});
test("three in a row inside a small board claims it and emits subBoardWon", () => {
  // X plays board 0 cells 0,1,2 with O answering in the boards X sends it to
  let s = fresh(); const ev = [];
  const seq = [[0, 0], [0, 5], [5, 0], [0, 1], [1, 3], [3, 0], [0, 2]]; // last X move is (0,2); X had 0,1,2... see below
  // X: (0,0) O sent to board 0 plays (0,5) -> X sent to 5 plays (5,0) -> O sent to 0 plays (0,1) -> X sent to 1 plays (1,3) -> O sent to 3 plays (3,0) -> X sent to 0 plays (0,2)? X has only (0,0),(5,0),(1,3),(0,2)
  for (const [b, c] of seq) { const r = E.act(s, s.turn, mv(b, c)); s = r.state; ev.push(...r.events); }
  assert.strictEqual(E.view(s, 0).macroBoard[0], null);
  // a direct construction instead
  let t = fresh(); t.boards[0] = [0, 0, null, 1, 1, null, null, null, null]; t.turn = 0; t.active = 0; const r = E.act(t, 0, mv(0, 2));
  assert.strictEqual(r.state.macro[0], 0); assert(r.events.some(e => e.type === "subBoardWon" && e.board === 0 && e.player === 0));
});
test("a full small board with no line is a draw; sending the opponent to a decided board gives a free choice", () => {
  let t = fresh(); t.boards[3] = [0, 1, 0, null, 1, 1, 1, 0, 1]; t.turn = 0; t.active = 3; const r = E.act(t, 0, mv(3, 3));
  assert.strictEqual(r.state.macro[3], "draw"); assert(r.events.some(e => e.type === "subBoardDraw")); assert.strictEqual(E.view(r.state, 1).activeBoard, null);   // cell 3 sends to board 3, which is now decided: free choice
  let u = fresh(); u.macro[8] = 1; u.boards[8] = [1, 1, 1, null, null, null, null, null, null]; u.turn = 0; u.active = 2; const q = E.act(u, 0, mv(2, 8));
  assert.strictEqual(E.view(q.state, 1).activeBoard, null); assert(E.actions(q.state, 1).every(a => a.board !== 8)); assert(new Set(E.actions(q.state, 1).map(a => a.board)).size > 1);
});
test("three small boards in a line win the game; winLine is reported; nothing can be played afterwards", () => {
  let t = fresh(); t.macro[0] = 0; t.macro[1] = 0; t.boards[2] = [0, 0, null, 1, 1, null, null, null, null]; t.active = 2; t.turn = 0;
  const r = E.act(t, 0, mv(2, 2)), v = E.view(r.state, 0);
  assert.strictEqual(v.phase, "over"); assert.strictEqual(v.winner, 0); assert.deepStrictEqual(v.winLine, [0, 1, 2]); assert(r.events.some(e => e.type === "gameOver" && e.winner === 0));
  assert.throws(() => E.act(r.state, 1, mv(4, 4)), /over/); assert.deepStrictEqual(E.actions(r.state, 1), []);
});
test("when no small board is left open and nobody has a line, it is a draw", () => {
  let t = fresh(); t.macro = ["draw", 0, 1, 1, "draw", 0, 0, 1, null]; t.boards[8] = [0, 1, 0, 0, 1, 1, 1, 0, null]; t.active = 8; t.turn = 0;
  const r = E.act(t, 0, mv(8, 8)); assert.strictEqual(E.view(r.state, 0).winner, "draw");
});
test("taken cells, decided boards, wrong turn and nonsense are refused in plain words", () => {
  const s = run(fresh(), [[4, 4]]);
  assert.throws(() => E.act(s, 1, mv(4, 4)), /taken/); assert.throws(() => E.act(s, 0, mv(4, 0)), /not your turn/); assert.throws(() => E.act(s, 1, { type: "play", board: 12, cell: 0 }), /Pick a cell/);
});
test("random full games end, with a winner or a draw", () => {
  for (let g = 0; g < 30; g++) { let st = fresh(), k = 0, seed = g + 11; const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    while (!E.isOver(st) && k++ < 90) { const m = E.actions(st, st.turn); st = E.act(st, st.turn, m[Math.floor(r() * m.length)]).state; } assert(E.isOver(st)); }
});
test("strength: hard beats easy and medium; medium beats easy", () => {
  const t0 = Date.now(), he = match(E, "hard", "easy", 6), me = match(E, "medium", "easy", 8), hm = match(E, "hard", "medium", 6);
  console.log(`      hard v easy ${he}, medium v easy ${me}, hard v medium ${hm}  (${Math.round((Date.now() - t0) / 1000)}s)`);
  assert(he >= 0.8 && me >= 0.7 && hm >= 0.6);
});
console.log("\n" + n + " tests passed");
