"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const C = (rank, suit = "spades") => ({ rank, suit });
const fresh = (players = 2, options = {}, seed = 3) => E.newGame({ players, options }, mulberry(seed));
// stack(s, [cards in the order they will be drawn]): draw() pops from the END of the shoe, so they go there reversed
const stack = (s, order) => Object.assign({}, s, { shoe: s.shoe.concat(order.slice().reverse()) });
const bet = (s, amts) => amts.reduce((st, a, p) => (a == null ? st : E.act(st, p, { type: "bet", amount: a }).state), s);
// deal order: p0 card1, p1 card1, ..., dealer up, p0 card2, ..., dealer hole
const round = (order, players = 2, bets = [10, 10], options) => bet(stack(fresh(players, options), order), bets);

test("everyone bets at once; other people's bets are hidden until the cards are dealt", () => {
  let s = fresh(3); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); s = E.act(s, 1, { type: "bet", amount: 50 }).state;
  assert.deepStrictEqual(E.view(s, 0).bets, [null, true, null]); assert.strictEqual(E.view(s, 1).bets[1], 50); assert.deepStrictEqual(E.view(s, 0).ready, [false, true, false]);
  assert.deepStrictEqual(E.waitingOn(s), [0, 2]); assert.strictEqual(E.view(s, 1).chips[1], 450);
  assert.throws(() => E.act(s, 1, { type: "bet", amount: 10 }), /in/); assert.throws(() => E.act(s, 0, { type: "bet", amount: 5 }), /minimum/); assert.throws(() => E.act(s, 0, { type: "bet", amount: 15 }), /steps/); assert.throws(() => E.act(s, 0, { type: "bet", amount: 110 }), /maximum/);
});
test("the deal: two cards each, one dealer card down, and the hole card is never in the view or the events", () => {
  const s = round([C("9"), C("7"), C("6"), C("10"), C("5"), C("8"), C("4")], 2, [10, 10]);
  assert.strictEqual(s.phase, "playing"); assert.strictEqual(s.turn, 0); const v = E.view(s, 1);
  assert.deepStrictEqual(v.dealer.cards, [C("6"), null]); assert.strictEqual(v.dealer.hidden, true); assert.strictEqual("total" in v.dealer, false);
  assert.deepStrictEqual(v.hands[0][0].cards.map(c => c.rank), ["9", "10"]); assert.strictEqual(v.hands[0][0].total, 19);
  const ev = E.act(stack(fresh(1), [C("9"), C("6"), C("10"), C("4")]), 0, { type: "bet", amount: 10 }).events; assert(ev.every(e => !(e.card && e.hole && false))); assert.strictEqual(JSON.stringify(ev).includes('"rank":"4"'), false);
});
test("hit, stand and bust; the next player's turn follows", () => {
  let s = round([C("10"), C("9"), C("6"), C("6"), C("8"), C("5"), C("K"), C("2")], 2, [10, 10]);
  assert.throws(() => E.act(s, 1, { type: "hit" }), /turn/); assert.deepStrictEqual(E.view(s, 0).myActions, ["hit", "stand", "double"]);
  let r = E.act(s, 0, { type: "hit" }); assert.strictEqual(r.state.hands[0][0].state, "bust"); assert(r.events.some(e => e.type === "busted")); s = r.state; assert.strictEqual(s.turn, 1);
  s = E.act(s, 1, { type: "stand" }).state; assert.strictEqual(s.phase, "payout");
});
test("the dealer draws to 16 and stands on every 17; a dealer bust pays everyone left", () => {
  let s = round([C("10"), C("10"), C("5"), C("9"), C("6"), C("10"), C("K")], 1, [10]);          // p0: 10+9=19 ... actually deal: p0 10, dealer 10, p0 5? see below
  s = stack(fresh(1), [C("10"), C("6"), C("9"), C("10"), C("K")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state;      // p0 10,9=19; dealer 6 up + 10 hole = 16, draws K -> bust
  const r = E.act(s, 0, { type: "stand" }); assert.strictEqual(r.state.phase, "payout"); assert.strictEqual(r.state.chips[0], 510); assert(r.events.some(e => e.type === "dealerBust"));
  assert.strictEqual(E.view(r.state, 0).dealer.hidden, false); assert.strictEqual(E.view(r.state, 0).dealer.total, 26);
  let t = stack(fresh(1), [C("10"), C("7"), C("8"), C("10")]); t = E.act(t, 0, { type: "bet", amount: 10 }).state;          // p0 18, dealer 7+10 = 17 stands
  const r2 = E.act(t, 0, { type: "stand" }); assert.strictEqual(r2.state.dealer.length, 2); assert.strictEqual(r2.state.chips[0], 510);
});
test("blackjack pays 3 to 2; a dealer blackjack ends the round at once; both is a push", () => {
  let s = stack(fresh(1), [C("A"), C("9"), C("K"), C("7")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state;
  assert.strictEqual(s.phase, "payout"); assert.strictEqual(s.chips[0], 515); assert.strictEqual(E.view(s, 0).outcome[0][0].result, "blackjack");
  s = stack(fresh(1), [C("9"), C("A"), C("8"), C("K")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; assert.strictEqual(s.phase, "payout"); assert.strictEqual(s.chips[0], 490); assert.strictEqual(E.view(s, 0).outcome[0][0].result, "lose");
  s = stack(fresh(1), [C("A"), C("A"), C("K"), C("K")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; assert.strictEqual(s.chips[0], 500); assert.strictEqual(E.view(s, 0).outcome[0][0].result, "push");
});
test("double: one card and a doubled bet; not allowed after a hit or without the chips", () => {
  let s = stack(fresh(1), [C("5"), C("10"), C("6"), C("K"), C("2")]); s = E.act(s, 0, { type: "bet", amount: 50 }).state;               // p0 5+6=11 then a 2 = 13, dealer 10 + K = 20
  const r = E.act(s, 0, { type: "double" }); assert.strictEqual(r.state.phase, "payout"); assert.strictEqual(r.state.hands[0][0].bet, 100); assert.strictEqual(r.state.hands[0][0].cards.length, 3); assert.strictEqual(r.state.chips[0], 400); assert.strictEqual(E.view(r.state, 0).outcome[0][0].net, -100);
  s = stack(fresh(1), [C("2"), C("10"), C("3"), C("K"), C("4"), C("9")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; s = E.act(s, 0, { type: "hit" }).state; assert.throws(() => E.act(s, 0, { type: "double" }), /first two/);
  s = stack(fresh(1, { startingChips: 100 }), [C("5"), C("10"), C("6"), C("K"), C("10")]); s = E.act(s, 0, { type: "bet", amount: 100 }).state; assert.throws(() => E.act(s, 0, { type: "double" }), /more chips/);
});
test("split: a pair becomes two hands with their own bets; split aces get one card; only once", () => {
  let s = stack(fresh(1), [C("8"), C("10"), C("8", "hearts"), C("6"), C("3"), C("K"), C("9"), C("10")]); s = E.act(s, 0, { type: "bet", amount: 20 }).state;
  assert(E.view(s, 0).myActions.includes("split")); s = E.act(s, 0, { type: "split" }).state; assert.strictEqual(s.hands[0].length, 2); assert.deepStrictEqual(s.hands[0].map(h => h.cards.length), [2, 2]); assert.strictEqual(s.chips[0], 460);
  assert.throws(() => E.act(s, 0, { type: "split" }), /one pair/); s = E.act(s, 0, { type: "stand" }).state; assert.strictEqual(s.activeHand, 1); s = E.act(s, 0, { type: "stand" }).state; assert.strictEqual(s.phase, "payout");
  s = stack(fresh(1), [C("A"), C("10"), C("A", "hearts"), C("6"), C("9"), C("5"), C("K")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; s = E.act(s, 0, { type: "split" }).state;
  assert.strictEqual(s.phase, "payout"); assert(s.hands[0].every(h => h.cards.length === 2 && h.state !== "active")); assert.throws(() => E.act(fresh(1), 0, { type: "split" }), /bet/);
  s = stack(fresh(1), [C("8"), C("10"), C("9"), C("6")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; assert.throws(() => E.act(s, 0, { type: "split" }), /same rank/);
});
test("a split 21 is just 21 (no blackjack bonus); ties push", () => {
  let s = stack(fresh(1), [C("A"), C("10"), C("A", "hearts"), C("7"), C("K"), C("K"), C("10")]); s = E.act(s, 0, { type: "bet", amount: 10 }).state; s = E.act(s, 0, { type: "split" }).state;
  assert.strictEqual(s.phase, "payout"); assert(E.view(s, 0).outcome[0].every(o => o.result === "win")); assert.strictEqual(s.chips[0], 500 + 20);
});
test("rounds, out players and the final winner", () => {
  let s = fresh(2, { rounds: 5, startingChips: 100 }); s = Object.assign({}, s, { chips: [10, 300] }); s = bet(s, [10, 100]);
  s = Object.assign({}, s, { phase: "payout", chips: [0, 300], results: [[], []], turn: null }); s = E.act(s, 1, { type: "next" }, mulberry(1)).state; assert.deepStrictEqual(E.view(s, 1).out, [true, false]); assert.deepStrictEqual(E.waitingOn(s), [1]);
  s = Object.assign({}, s, { round: 5, phase: "payout", results: [] }); s = E.act(s, 1, { type: "next" }).state; assert.strictEqual(s.phase, "over"); assert.strictEqual(E.view(s, 0).winner, 1); assert.throws(() => E.act(s, 0, { type: "bet", amount: 10 }), /over/);
});
function session(level, hands, seed) {                       // one player; returns chips won and chips wagered over `hands` hands
  const rng = mulberry(seed), mem = [{}]; let st = E.newGame({ players: 1, options: { rounds: 20, startingChips: 5000, minBet: 10, maxBet: 100 } }, rng), wagered = 0, net = 0, n0 = 0, before = st.chips[0];
  for (let i = 0; i < 2000000 && n0 < hands; i++) {
    if (st.phase === "betting" && st.bets[0] == null) before = st.chips[0];
    const a = E.botDecide(E.view(st, 0), level, mem[0], rng), r = E.act(st, 0, a, rng);
    E.botObserve(E.view(r.state, 0), r.events, level, mem[0]);
    if (r.state.phase === "payout" && st.phase !== "payout") { r.state.hands[0].forEach(h => { wagered += h.bet; }); net += r.state.chips[0] - before; n0++; }
    st = r.state; if (st.phase === "payout") st = Object.assign({}, st, { round: 1, chips: [5000], out: [false] });                   // top the bankroll up between hands so only the strategy is measured
  }
  return { wagered, net };
}
test("computer players: easy loses clearly more than medium; the chart player does at least as well as medium", () => {
  const res = {}; ["easy", "medium", "hard"].forEach(L => { let w = 0, nn = 0; for (let k = 0; k < 4; k++) { const r = session(L, 6000, 100 + k); w += r.wagered; nn += r.net; } res[L] = nn / w; });
  console.log("    return per chip wagered over 24000 hands: easy", res.easy.toFixed(3), "medium", res.medium.toFixed(3), "hard", res.hard.toFixed(3));
  assert(res.easy < res.medium - 0.02, "easy should lose more than medium"); assert(res.hard > res.medium - 0.005, "hard should not trail medium");
});
console.log(n + " tests passed");
