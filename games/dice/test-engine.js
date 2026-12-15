"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 3, options = {}, seed = 3) => E.newGame({ players, options }, mulberry(seed));
const seeAll = (s) => { for (let p = 0; p < s.n; p++) if (!s.seen[p]) s = E.act(s, p, { type: "seen" }).state; return s; };
const setDice = (s, dice) => Object.assign({}, s, { dice, counts: dice.map(d => d.length) });

test("start: everyone rolls 5 dice, nobody has seen them, only you can see your own", () => {
  const s = fresh(), v0 = E.view(s, 0), v1 = E.view(s, 1), pub = E.view(s, null);
  assert.strictEqual(v0.phase, "rolling"); assert.deepStrictEqual(v0.diceCounts, [5, 5, 5]); assert.strictEqual(v0.myDice.length, 5);
  assert.deepStrictEqual(v0.myDice, s.dice[0]); assert.deepStrictEqual(v1.myDice, s.dice[1]); assert.strictEqual("myDice" in pub, false);
  assert.strictEqual(JSON.stringify(v0).includes(JSON.stringify(s.dice[1])), false);
});
test("bidding starts once everyone has looked; the starter bids first", () => {
  let s = fresh(); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]);
  s = E.act(s, 1, { type: "seen" }).state; assert.strictEqual(s.phase, "rolling"); assert.throws(() => E.act(s, 1, { type: "seen" }), /already/);
  s = E.act(s, 0, { type: "seen" }).state; s = E.act(s, 2, { type: "seen" }).state;
  assert.strictEqual(s.phase, "bidding"); assert.strictEqual(s.turn, 0); assert.deepStrictEqual(E.waitingOn(s), [0]);
});
test("a bid must raise the quantity, or keep it and raise the face; 1s cannot be bid when wild", () => {
  let s = seeAll(fresh()); s = E.act(s, 0, { type: "bid", qty: 3, face: 4 }).state;
  assert.throws(() => E.act(s, 1, { type: "bid", qty: 3, face: 4 }), /Raise/); assert.throws(() => E.act(s, 1, { type: "bid", qty: 2, face: 6 }), /Raise/);
  assert.throws(() => E.act(s, 1, { type: "bid", qty: 4, face: 1 }), /wild/); assert.throws(() => E.act(s, 1, { type: "bid", qty: 99, face: 2 }), /only/);
  assert.throws(() => E.act(s, 0, { type: "bid", qty: 4, face: 2 }), /turn/);
  s = E.act(s, 1, { type: "bid", qty: 3, face: 5 }).state; s = E.act(s, 2, { type: "bid", qty: 4, face: 2 }).state; assert.strictEqual(s.history.length, 3);
});
test("without wild ones, 1s may be bid and do not count as anything else", () => {
  let s = seeAll(fresh(2, { onesWild: false })); s = setDice(s, [[1, 1, 3, 4, 5], [1, 2, 2, 6, 6]]);
  s = E.act(s, 0, { type: "bid", qty: 3, face: 1 }).state; const r = E.act(s, 1, { type: "call" }); assert.strictEqual(r.state.reveal.counted, 3); assert.strictEqual(r.state.reveal.bidTrue, true); assert.strictEqual(r.state.reveal.loser, 1);
});
test("calling a true bid costs the caller a die; calling a false one costs the bidder", () => {
  let s = seeAll(fresh(2)); s = setDice(s, [[2, 2, 3, 4, 5], [2, 1, 6, 6, 6]]);                // 2s: 2+1(2)... counted = 2 twos + 1 two + 1 one = 4
  let t = E.act(s, 0, { type: "bid", qty: 4, face: 2 }).state; let r = E.act(t, 1, { type: "call" });
  assert.strictEqual(r.state.reveal.counted, 4); assert.strictEqual(r.state.reveal.bidTrue, true); assert.strictEqual(r.state.reveal.loser, 1); assert.deepStrictEqual(r.state.counts, [5, 4]);
  assert(r.events.some(e => e.type === "called") && r.events.some(e => e.type === "revealed") && r.events.some(e => e.type === "lostDie" && e.player === 1));
  t = E.act(s, 0, { type: "bid", qty: 5, face: 2 }).state; r = E.act(t, 1, { type: "call" }); assert.strictEqual(r.state.reveal.bidTrue, false); assert.strictEqual(r.state.reveal.loser, 0); assert.deepStrictEqual(r.state.counts, [4, 5]);
});
test("the reveal shows every player's dice to everyone, and only then; no call without a bid", () => {
  let s = seeAll(fresh(2)); assert.throws(() => E.act(s, 0, { type: "call" }), /no bid/);
  s = E.act(s, 0, { type: "bid", qty: 2, face: 3 }).state; assert.strictEqual("reveal" in E.view(s, 1), false);
  s = E.act(s, 1, { type: "call" }).state; const v = E.view(s, 0); assert.strictEqual(v.phase, "reveal"); assert.deepStrictEqual(v.reveal.dice, s.dice); assert.strictEqual("myDice" in v, false);
});
test("the loser starts the next round with new dice; losing the last die eliminates a player and ends the game for the last one standing", () => {
  let s = seeAll(fresh(2, { startDice: 1 })); s = setDice(s, [[3], [4]]); s = E.act(s, 0, { type: "bid", qty: 2, face: 5 }).state;
  let r = E.act(s, 1, { type: "call" }); assert.strictEqual(r.state.reveal.loser, 0); assert(r.events.some(e => e.type === "eliminated" && e.player === 0));
  r = E.act(r.state, 1, { type: "next" }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 0).winner, 1); assert(r.events.some(e => e.type === "gameOver" && e.winner === 1));
  let g = seeAll(fresh(3)); g = setDice(g, [[3, 3, 3, 3, 3], [4, 4, 4, 4, 4], [5, 5, 5, 5, 5]]); g = E.act(g, 0, { type: "bid", qty: 15, face: 2 }).state;
  let c = E.act(g, 1, { type: "call" }); c = E.act(c.state, 0, { type: "next" }, mulberry(9)); assert.strictEqual(c.state.phase, "rolling"); assert.strictEqual(c.state.starter, 0); assert.deepStrictEqual(c.state.counts, [4, 5, 5]);
});
test("an eliminated player is skipped for turns and for looking at dice", () => {
  let s = seeAll(fresh(3, { startDice: 1 })); s = setDice(s, [[2], [3], [6]]); s = E.act(s, 0, { type: "bid", qty: 2, face: 6 }).state; assert.strictEqual(s.turn, 1);
  let r = E.act(s, 1, { type: "call" }); assert.strictEqual(r.state.reveal.loser, 0); assert.strictEqual(r.state.counts[0], 0);         // 2 sixes? only one 6 + no ones: bid 2 false -> bidder 0 loses
  r = E.act(r.state, 1, { type: "next" }, mulberry(4)); assert.strictEqual(r.state.starter, 1); assert.deepStrictEqual(E.waitingOn(r.state), [1, 2]); assert.deepStrictEqual(E.actions(r.state, 0), []);
});
test("strength head to head (seats alternate): medium beats easy, hard beats medium and easy", () => {
  const duel = (A, B, G) => { let w = 0; for (let seed = 1; seed <= G; seed++) { const rng = mulberry(900 + seed), lv = seed % 2 ? [A, B] : [B, A], mem = [{}, {}]; let s = E.newGame({ players: 2 }, rng);
    for (let i = 0; i < 4000 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), lv[p], mem[p], rng), rng).state; } if (lv[E.view(s, 0).winner] === A) w++; } return w / G; };
  const me = duel("medium", "easy", 120), hm = duel("hard", "medium", 120), he = duel("hard", "easy", 120);
  console.log(`      medium v easy ${me.toFixed(2)}, hard v medium ${hm.toFixed(2)}, hard v easy ${he.toFixed(2)}`);
  assert(me >= 0.58 && hm >= 0.58 && he >= 0.68);
});
console.log("\n" + n + " tests passed");
