"use strict";
const assert = require("assert"), E = require("./engine.js"), { match } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mk = (pits, turn = 0) => Object.assign(E.newGame({ players: 2 }), { pits, turn });
const z = () => Array(14).fill(0);

test("start position: 4 stones in each of the 12 pits, empty stores, player 0 first", () => {
  const v = E.view(E.newGame({ players: 2 }), 0);
  assert.deepStrictEqual(v.pits, [4,4,4,4,4,4,0,4,4,4,4,4,4,0]); assert.strictEqual(v.turn, 0); assert.strictEqual(v.phase, "playing");
});
test("sowing runs counter-clockwise and a pit with 4 stones ends 4 pits on", () => {
  const r = E.act(E.newGame({ players: 2 }), 0, { type: "sow", pit: 0 });
  assert.deepStrictEqual(r.state.pits.slice(0, 7), [0, 5, 5, 5, 5, 4, 0]); assert.strictEqual(r.events[0].landed, 4);
});
test("last stone in your own store gives another turn", () => {
  const p = z(); p[2] = 4; p[7] = 1; const r = E.act(mk(p), 0, { type: "sow", pit: 2 });
  assert.strictEqual(r.state.turn, 0); assert.strictEqual(r.state.pits[6], 1); assert(r.events.some(e => e.type === "extraTurn")); assert.strictEqual(E.view(r.state, 0).extraTurn, true);
});
test("sowing skips the opponent's store", () => {
  const p = z(); p[5] = 9; p[7] = 1; p[0] = 1; p[1] = 1; const r = E.act(mk(p), 0, { type: "sow", pit: 5 });
  assert.strictEqual(r.state.pits[13], 0); assert.strictEqual(r.state.pits[6], 1); assert.strictEqual(r.state.pits[0], 2); assert.strictEqual(r.state.pits[1], 2);    // 6,7,8,9,10,11,12, (skip 13), 0, 1
  assert.strictEqual(r.events[0].landed, 1);
});
test("last stone in an empty pit on your side captures the stones opposite", () => {
  const p = z(); p[0] = 2; p[12 - 2] = 5; p[7] = 1; const r = E.act(mk(p), 0, { type: "sow", pit: 0 });
  assert.strictEqual(r.state.pits[6], 6); assert.strictEqual(r.state.pits[2], 0); assert.strictEqual(r.state.pits[10], 0);
  assert.deepStrictEqual(r.events.find(e => e.type === "captured"), { type: "captured", player: 0, fromPit: 2, oppositePit: 10, count: 6 });
  assert.strictEqual(r.state.turn, 1);
});
test("no capture when the opposite pit is empty, and none on the opponent's side", () => {
  const p = z(); p[0] = 2; p[7] = 1; p[12] = 1; let r = E.act(mk(p), 0, { type: "sow", pit: 0 }); assert.strictEqual(r.state.pits[6], 0);
  const q = z(); q[5] = 3; q[7] = 0; q[8] = 4; q[0] = 1; r = E.act(mk(q), 0, { type: "sow", pit: 5 }); assert(!r.events.some(e => e.type === "captured"));
});
test("when a side is empty the other player sweeps their stones and the game ends with the right winner", () => {
  const p = z(); p[5] = 1; p[7] = 3; p[8] = 2; p[6] = 10; p[13] = 8; const r = E.act(mk(p), 0, { type: "sow", pit: 5 });
  assert(r.state.over); assert.deepStrictEqual(r.state.pits.slice(0, 6), [0,0,0,0,0,0]); assert.deepStrictEqual(r.state.pits.slice(7, 13), [0,0,0,0,0,0]);
  assert.strictEqual(r.state.pits[6], 11); assert.strictEqual(r.state.pits[13], 13); assert.strictEqual(r.state.winner, 1);
  assert(r.events.some(e => e.type === "swept" && e.player === 1 && e.count === 5)); assert(r.events.some(e => e.type === "gameOver"));
  assert.strictEqual(E.view(r.state, 0).winner, 1);
});
test("a tie is a draw; total stones are always conserved", () => {
  const p = z(); p[5] = 1; p[7] = 1; p[6] = 5; p[13] = 5; const r = E.act(mk(p), 0, { type: "sow", pit: 5 });
  assert.strictEqual(r.state.winner, "draw");
  let st = E.newGame({ players: 2 }), k = 0; while (!E.isOver(st) && k++ < 500) { const p2 = st.turn, m = E.actions(st, p2); st = E.act(st, p2, m[k % m.length]).state; assert.strictEqual(st.pits.reduce((a, b) => a + b, 0), 48); }
});
test("illegal moves explain themselves", () => {
  const s = E.newGame({ players: 2 });
  assert.throws(() => E.act(s, 1, { type: "sow", pit: 7 }), /not your turn/);
  assert.throws(() => E.act(s, 0, { type: "sow", pit: 9 }), /your side/);
  const p = z(); p[0] = 1; p[7] = 1; assert.throws(() => E.act(mk(p), 0, { type: "sow", pit: 3 }), /empty/);
});
test("strength: hard beats easy and medium; medium beats easy", () => {
  const he = match(E, "hard", "easy", 20), me = match(E, "medium", "easy", 20), hm = match(E, "hard", "medium", 20);
  console.log(`      hard v easy ${he}, medium v easy ${me}, hard v medium ${hm}`);
  assert(he >= 0.85 && me >= 0.7 && hm >= 0.55);
});
console.log("\n" + n + " tests passed");
