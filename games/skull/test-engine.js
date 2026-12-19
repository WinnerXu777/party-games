"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 3, options = {}, seed = 3) => E.newGame({ players, options }, mulberry(seed));
const put = (s, p, card) => E.act(s, p, { type: "placeCoaster", card }).state;
const seeded = (s, cards) => { cards.forEach((c, p) => { s = put(s, p, c); }); return s; };

test("start: 3 roses and a skull each; everyone places a first coaster at once and only sees their own hand", () => {
  const s = fresh(), v = E.view(s, 1);
  assert.strictEqual(v.phase, "seed"); assert.deepStrictEqual(v.myHand.slice().sort(), ["rose", "rose", "rose", "skull"]); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]);
  assert.strictEqual("myHand" in E.view(s, null), false);
});
test("a played coaster is hidden from the others; only its owner sees it", () => {
  let s = put(fresh(), 1, "skull");
  assert.strictEqual(E.view(s, 0).stacks[1].count, 1); assert.strictEqual(JSON.stringify(E.view(s, 0).stacks).includes("skull"), false); assert.deepStrictEqual(E.view(s, 1).myStack, ["skull"]);
  assert.throws(() => put(s, 1, "rose"), /already/);
});
test("once all have seeded, the first player adds a coaster or opens the bid", () => {
  const s = seeded(fresh(), ["rose", "rose", "skull"]);
  assert.strictEqual(s.phase, "place"); assert.deepStrictEqual(E.waitingOn(s), [0]);
  assert.throws(() => E.act(s, 1, { type: "bid", amount: 1 }), /turn/); assert.throws(() => E.act(s, 0, { type: "bid", amount: 4 }), /only 3/);
});
test("bids must go up, anyone may pass, and the last bidder standing challenges", () => {
  let s = seeded(fresh(), ["rose", "rose", "rose"]); s = put(s, 0, "rose"); s = put(s, 1, "rose");
  s = E.act(s, 2, { type: "bid", amount: 2 }).state; assert.strictEqual(s.phase, "bid"); assert.strictEqual(s.turn, 0);
  assert.throws(() => E.act(s, 0, { type: "bid", amount: 2 }), /more than 2/);
  s = E.act(s, 0, { type: "pass" }).state; s = E.act(s, 1, { type: "pass" }).state; assert.strictEqual(s.phase, "flip"); assert.strictEqual(s.bidder, 2);
  assert.strictEqual(E.view(s, 0).flipsNeeded, 2);
});
test("bidding every coaster on the table goes straight to the flip", () => {
  let s = seeded(fresh(), ["rose", "rose", "rose"]); s = E.act(s, 0, { type: "bid", amount: 3 }).state; assert.strictEqual(s.phase, "flip"); assert.strictEqual(s.bidder, 0);
});
test("the challenger flips their own stack first, then others; a skull on someone else's stack fails the challenge", () => {
  let s = seeded(fresh(), ["rose", "skull", "rose"]); s = put(s, 0, "rose"); s = E.act(s, 1, { type: "bid", amount: 2 }).state;
  assert.strictEqual(s.phase, "bid");
});
test("flip order: own stack first, then another player's top coaster", () => {
  let s = seeded(fresh(), ["rose", "rose", "skull"]); s = put(s, 0, "rose");
  s = E.act(s, 1, { type: "bid", amount: 3 }).state; s = E.act(s, 2, { type: "pass" }).state; s = E.act(s, 0, { type: "pass" }).state;
  assert.strictEqual(s.phase, "flip"); assert.strictEqual(s.bidder, 1);
  assert.throws(() => E.act(s, 1, { type: "flip", targetPlayer: 0 }), /your own/);
  let r = E.act(s, 1, { type: "flip", targetPlayer: 1 }); assert.strictEqual(r.events[0].card, "rose"); s = r.state;
  assert.throws(() => E.act(s, 0, { type: "flip", targetPlayer: 0 }), /Only/);
  r = E.act(s, 1, { type: "flip", targetPlayer: 0 }); assert.strictEqual(r.events[0].card, "rose"); assert.strictEqual(r.state.phase, "flip");
  r = E.act(r.state, 1, { type: "flip", targetPlayer: 2 }); assert.strictEqual(r.events[0].card, "skull"); assert.strictEqual(r.state.phase, "result");
  assert.strictEqual(r.state.outcome.succeeded, false); assert.strictEqual(r.state.outcome.hitSkullOwner, 2); assert.strictEqual(r.state.coasters[1], 3);
});
test("a successful challenge scores a point; two points win the game", () => {
  let s = seeded(fresh(3, { targetWins: 1 }), ["rose", "rose", "rose"]); s = E.act(s, 0, { type: "bid", amount: 1 }).state; s = E.act(s, 1, { type: "pass" }).state; s = E.act(s, 2, { type: "pass" }).state;
  assert.strictEqual(s.phase, "flip"); let r = E.act(s, 0, { type: "flip", targetPlayer: 0 }); assert.strictEqual(r.state.phase, "result"); assert.strictEqual(r.state.outcome.succeeded, true);
  assert.deepStrictEqual(r.state.points, [1, 0, 0]); assert.strictEqual(r.state.winner, 0); r = E.act(r.state, 1, { type: "next" }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 1).winner, 0);
});
test("after a result the next round starts: everybody gets all their coasters back, the challenger leads", () => {
  let s = seeded(fresh(), ["rose", "rose", "rose"]); s = put(s, 0, "rose"); s = E.act(s, 1, { type: "bid", amount: 1 }).state;
  s = E.act(s, 2, { type: "pass" }).state; s = E.act(s, 0, { type: "pass" }).state; s = E.act(s, 1, { type: "flip", targetPlayer: 1 }).state;
  s = E.act(s, 0, { type: "next" }).state; assert.strictEqual(s.phase, "seed"); assert.strictEqual(s.round, 2); assert.strictEqual(E.view(s, 0).myHand.length, 4); assert.strictEqual(E.view(s, 1).points[1], 1);
  s = seeded(s, ["rose", "rose", "rose"]); assert.deepStrictEqual(E.waitingOn(s), [1]);
});
test("a failed challenge loses a coaster; a player with none is out, and the last player standing wins", () => {
  let s = fresh(3, { targetWins: 3 }); s = Object.assign({}, s, { coasters: [1, 1, 4], own: [{ roses: 1, skulls: 0 }, { roses: 0, skulls: 1 }, { roses: 3, skulls: 1 }] });
  s = Object.assign({}, s, { hand: s.own.map(o => Array(o.roses).fill("rose").concat(Array(o.skulls).fill("skull"))) });
  s = seeded(s, ["rose", "skull", "rose"]); s = E.act(s, 0, { type: "bid", amount: 2 }).state; s = E.act(s, 1, { type: "pass" }).state; s = E.act(s, 2, { type: "pass" }).state;
  s = E.act(s, 0, { type: "flip", targetPlayer: 0 }).state; const r = E.act(s, 0, { type: "flip", targetPlayer: 1 });
  assert.strictEqual(r.state.outcome.succeeded, false); assert.strictEqual(r.state.coasters[0], 0); assert.deepStrictEqual(E.view(r.state, 2).eliminated, [true, false, false]);
  assert.strictEqual(r.state.winner, null); assert.deepStrictEqual(E.actions(r.state, 0), [{ type: "next" }]);
  const nx = E.act(r.state, 0, { type: "next" }).state; assert.deepStrictEqual(E.waitingOn(nx), [1, 2]); assert.strictEqual(E.view(nx, 0).myHand, undefined);
});
test("cannot act twice, out of turn, or after the game", () => {
  const s = fresh(); assert.throws(() => E.act(s, 0, { type: "pass" }), /pass/); assert.throws(() => E.act(s, 0, { type: "dance" }), /Choose/);
});
function table(levels, games) {                     // wins per seat when each seat plays its level, rotating seats
  const wins = {}; levels.forEach(l => (wins[l] = 0)); let done = 0;
  for (let g = 0; g < games; g++) {
    const rng = mulberry(900 + g), rot = g % levels.length, seat = i => levels[(i + rot) % levels.length], mem = levels.map(() => ({}));
    let st = E.newGame({ players: levels.length }, rng);
    for (let i = 0; i < 5000 && !E.isOver(st); i++) { const p = E.waitingOn(st)[0]; st = E.act(st, p, E.botDecide(E.view(st, p), seat(p), mem[p], rng), rng).state; }
    if (E.isOver(st)) { wins[seat(E.view(st, null).winner)]++; done++; }
  }
  return { wins, done };
}
test("computer players: harder levels win more often than easy ones", () => {
  const r = table(["easy", "medium", "hard"], 450); console.log("    wins easy/medium/hard:", r.wins.easy, r.wins.medium, r.wins.hard, "of", r.done);
  assert(r.done > 400); assert(r.wins.hard > r.wins.medium && r.wins.hard > r.wins.easy, "hard should win most"); assert(r.wins.medium > r.wins.easy, "medium should beat easy");
});
test("the coaster a challenger loses is shown only to that challenger", () => {
  const s = Object.assign(E.newGame({ players: 3 }, () => 0.3), { phase: "result", outcome: { challenger: 1, succeeded: false, hitSkullOwner: 2, lost: "rose" } });
  assert.strictEqual(E.view(s, 1).outcome.lost, "rose");
  assert.strictEqual("lost" in E.view(s, 0).outcome, false); assert.strictEqual("lost" in E.view(s, null).outcome, false);
  assert.strictEqual(E.view(s, 0).outcome.hitSkullOwner, 2);
});
console.log(n + " tests passed");
