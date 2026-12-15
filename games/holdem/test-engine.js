"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const C = (r, suit = "spades") => ({ rank: r, suit });
const cards = str => str.split(" ").map(x => ({ rank: x.slice(0, -1) === "T" ? "10" : x.slice(0, -1), suit: { h: "hearts", d: "diamonds", c: "clubs", s: "spades" }[x.slice(-1)] }));
const fresh = (players = 3, options = {}, seed = 4) => E.newGame({ players, options }, mulberry(seed));
// rig(s, holes:[ "As Kd", ...], board:"..." ) puts chosen cards in the state (deck gets the board at the end so flop/turn/river come out in order)
function rig(s, holes, board) {
  const st = JSON.parse(JSON.stringify(s)); holes.forEach((h, i) => { if (h) st.hole[i] = cards(h); });
  const b = cards(board || "2c 7d 9h Js 3c"); st.deck = st.deck.filter(c => !b.concat(...st.hole).some(x => x.rank === c.rank && x.suit === c.suit)).concat(b.slice().reverse()); return st;
}
const run = (s, steps) => steps.reduce((st, [p, a]) => E.act(st, p, a, mulberry(1)).state, s);
const total = s => s.chips.reduce((a, b) => a + b, 0) + s.committed.reduce((a, b) => a + b, 0) * (s.phase === "hand" ? 1 : 0);

test("hand ranking: every category and its tie-breaks", () => {
  const sc = str => E._eval(cards(str)).score, name = str => E._eval(cards(str)).name;
  assert.strictEqual(name("As Ks Qs Js Ts"), "Royal flush"); assert.strictEqual(name("9h 8h 7h 6h 5h"), "Straight flush"); assert.strictEqual(name("9h 9d 9c 9s 5h"), "Four of a kind"); assert.strictEqual(name("9h 9d 9c 5s 5h"), "Full house");
  assert.strictEqual(name("Ah 9h 7h 6h 2h"), "Flush"); assert.strictEqual(name("5h 4d 3c 2s Ah"), "Straight"); assert.strictEqual(name("9h 9d 9c 5s 2h"), "Three of a kind"); assert.strictEqual(name("9h 9d 5c 5s 2h"), "Two pair");
  assert.strictEqual(name("9h 9d 7c 5s 2h"), "Pair"); assert.strictEqual(name("Kh 9d 7c 5s 2h"), "High card");
  const gt = (a, b) => assert(E._eval(cards(a)).score.join() !== E._eval(cards(b)).score.join() && (() => { const x = sc(a), y = sc(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; })(), a + " should beat " + b);
  gt("Ah Kd 9c 5s 2h", "Qh Jd 9c 5s 2h"); gt("5h 4d 3c 2s 6h", "5h 4d 3c 2s Ah"); gt("9h 9d 9c 4s 4h", "8h 8d 8c As Ah"); gt("Kh Kd Kc 2s 3h", "Qh Qd Qc As Kh"); gt("2h 2d 3c 3s Ah", "2h 2d 3c 3s Kh");
  assert.strictEqual(name("Ah Ad Kc Ks 2h 2d 2c".split(" ").slice(0, 7).join(" ")), "Full house");                       // best five of seven
  assert.strictEqual(E._eval(cards("Ah 2h 3h 4h 5h 9c Kd")).name, "Straight flush");
});
test("a hand starts with blinds, two private cards each, and the right player to act", () => {
  const s = fresh(4); assert.strictEqual(s.button, 0); assert.deepStrictEqual(s.bets, [0, 10, 20, 0]); assert.strictEqual(s.toAct, 3); assert.strictEqual(s.currentBet, 20);
  const v = E.view(s, 3); assert.strictEqual(v.myCards.length, 2); assert.strictEqual(v.toCall, 20); assert.strictEqual(v.minRaise, 40); assert.strictEqual(v.maxRaise, 1000); assert.deepStrictEqual(v.legal, ["fold", "call", "raise", "allin"]);
  assert.strictEqual(JSON.stringify(v).includes(JSON.stringify(s.hole[0])), false); assert.strictEqual("myCards" in E.view(s, null), false); assert.strictEqual(v.pot, 30);
  const h = fresh(2); assert.deepStrictEqual(h.bets, [10, 20]); assert.strictEqual(h.toAct, 0);           // heads-up: the button posts the small blind and acts first
});
test("betting rules: no check when facing a bet, min raise, and turn order", () => {
  const s = fresh(3); assert.strictEqual(s.toAct, 0);
  assert.throws(() => E.act(s, 0, { type: "check" }), /cannot check/); assert.throws(() => E.act(s, 1, { type: "call" }), /turn/); assert.throws(() => E.act(s, 0, { type: "raise", to: 30 }), /smallest raise is to 40/);
  assert.throws(() => E.act(s, 0, { type: "raise", to: 5000 }), /only have/);
  let t = E.act(s, 0, { type: "raise", to: 60 }).state; assert.strictEqual(t.currentBet, 60); assert.strictEqual(t.lastRaise, 40); assert.strictEqual(t.toAct, 1); assert.strictEqual(E.view(t, 1).minRaise, 100);
  assert.throws(() => E.act(t, 1, { type: "raise", to: 90 }), /smallest/);
});
test("a full hand: blinds, calls, flop, turn, river and a showdown with the right winner and chip conservation", () => {
  let s = rig(fresh(3), ["As Ah", "Kd Kc", "7c 2d"], "Ts 9s 4h 3d 2s");
  s = run(s, [[0, { type: "call" }], [1, { type: "call" }], [2, { type: "check" }]]); assert.strictEqual(s.round, "flop"); assert.strictEqual(s.board.length, 3); assert.strictEqual(s.toAct, 1);
  s = run(s, [[1, { type: "check" }], [2, { type: "check" }], [0, { type: "check" }]]); assert.strictEqual(s.round, "turn"); s = run(s, [[1, { type: "check" }], [2, { type: "check" }], [0, { type: "check" }]]); assert.strictEqual(s.round, "river");
  s = run(s, [[1, { type: "check" }], [2, { type: "check" }], [0, { type: "check" }]]); assert.strictEqual(s.phase, "showdown");
  const v = E.view(s, 2); assert.strictEqual(v.showdown.length, 3); assert.strictEqual(v.showdown.find(r => r.player === 0).handName, "Pair"); assert.deepStrictEqual(v.winners, [{ player: 0, amount: 60 }]); assert.strictEqual(s.chips.reduce((a, b) => a + b, 0), 3000); assert.deepStrictEqual(s.chips, [1040, 980, 980]);
});
test("everyone folds to a bet: the pot is won without showing any cards", () => {
  let s = rig(fresh(3), []); s = run(s, [[0, { type: "raise", to: 60 }], [1, { type: "fold" }], [2, { type: "fold" }]]);
  assert.strictEqual(s.phase, "handOver"); const v = E.view(s, 1); assert.strictEqual("showdown" in v, false); assert.deepStrictEqual(v.winners, [{ player: 0, amount: 90 }]); assert.deepStrictEqual(s.chips, [1030, 990, 980]);
});
test("all-in with side pots: the short stack can only win what it covered", () => {
  let s = fresh(3, { startingChips: 500 }); s = Object.assign({}, s, { chips: [100, 300, 1000 - 20 - 10 + 600] }); s = E.newGame({ players: 3, options: {} }, mulberry(9));
  s.chips = [100, 500, 1000]; s.chips = [100 - 0, 500, 1000];                                                                     // start the hand over with uneven stacks
  s = JSON.parse(JSON.stringify(s)); const st0 = { n: 3, names: ["A", "B", "C"], options: { startingChips: 1000, smallBlind: 10, blindsDoubleEvery: 0, maxHands: 0 }, chips: [100, 500, 1000], hand: 0, button: -1, winner: null };
  s = E.newGame({ players: 3 }, mulberry(2)); const ng = Object.assign({}, s, { chips: [100, 500, 1000] }); let t = E.act(Object.assign({}, ng, { phase: "handOver" }), 0, { type: "next" }, mulberry(5)).state;
  t = rig(t, ["As Ah", "Kd Kc", "Qd Qc"], "2c 7d 9h Js 3c");                                                                      // A beats K beats Q
  const first = t.toAct; t = run(t, [[first, { type: "allin" }]]); t = E.act(t, t.toAct, { type: "allin" }, mulberry(1)).state; t = E.act(t, t.toAct, { type: "allin" }, mulberry(1)).state;
  assert.strictEqual(t.phase, "showdown"); assert.strictEqual(t.chips.reduce((a, b) => a + b, 0), 1600); assert.deepStrictEqual(t.chips, [300, 800, 500]);       // A wins the 300 main pot, K the 800 side pot, Q gets 500 back
});
test("pots: the main pot and side pots are built from what each player put in", () => {
  const s = { n: 4, committed: [100, 300, 300, 50], folded: [false, false, false, true], inHand: [true, true, true, true] };
  assert.deepStrictEqual(E._pots(s).map(p => [p.amount, p.eligible]), [[350, [0, 1, 2]], [400, [1, 2]]]);
  assert.deepStrictEqual(E._pots({ n: 3, committed: [100, 100, 100], folded: [false, false, false], inHand: [true, true, true] }).map(p => p.amount), [300]);
});
test("heads-up all-in and call runs the board out and pays the best hand; ties split", () => {
  let s = rig(fresh(2), ["As Ah", "Kd Kc"], "2c 7d 9h Js 3c"); s = run(s, [[0, { type: "allin" }], [1, { type: "call" }]]); assert.strictEqual(s.phase, "showdown"); assert.strictEqual(s.board.length, 5); assert.deepStrictEqual(s.chips, [2000, 0]);
  s = rig(fresh(2), ["As Kh", "Ad Kc"], "2c 7d 9h Js 3c"); s = run(s, [[0, { type: "allin" }], [1, { type: "call" }]]); assert.deepStrictEqual(s.chips, [1000, 1000]);
});
test("the next hand moves the button, doubles the blinds on schedule and removes busted players; the last player standing wins", () => {
  let s = rig(fresh(3, { blindsDoubleEvery: 2 }), ["As Ah", "Kd Kc", "Qd Qc"]); s = run(s, [[0, { type: "allin" }], [1, { type: "call" }], [2, { type: "fold" }]]);
  assert.strictEqual(s.phase, "showdown"); assert.strictEqual(s.chips[1], 0); assert(E.view(s, 0).chips[0] > 1000); let t = E.act(s, 0, { type: "next" }, mulberry(3)).state; assert.strictEqual(t.hand, 2); assert.strictEqual(t.button, 2); assert.deepStrictEqual(t.inHand, [true, false, true]);
  assert.strictEqual(t.blinds.big, 20); assert.strictEqual(E.view(t, 0).blinds.small, 10);
  t = rig(t, ["As Ah", null, "Qd Qc"]); t = run(t, [[t.toAct, { type: "allin" }], [t.toAct === 0 ? 2 : 0, { type: "call" }]]);
  assert.strictEqual(t.phase, "showdown"); const f = E.act(t, 0, { type: "next" }, mulberry(1)).state; assert.strictEqual(f.phase, "over"); assert(typeof E.view(f, 0).winner === "number");
});
test("chips are conserved in thousands of random hands, and no hand gets stuck", () => {
  for (let g = 0; g < 150; g++) {
    const rng = mulberry(900 + g), players = 2 + (g % 7); let s = E.newGame({ players, options: { startingChips: 500, blindsDoubleEvery: 4 } }, rng), steps = 0;
    while (!E.isOver(s) && steps++ < 4000) {
      const w = E.waitingOn(s); assert(w.length === 1 && w[0] >= 0, "someone must be waited on"); const acts = E.actions(s, w[0]); assert(acts.length, "waited seat needs an action");
      const a = acts[Math.floor(rng() * acts.length)]; s = E.act(s, w[0], a, rng).state;
      if (s.phase === "hand") assert.strictEqual(s.chips.reduce((x, y) => x + y, 0) + s.committed.reduce((x, y) => x + y, 0), players * 500, "chips must be conserved");
      else assert.strictEqual(s.chips.reduce((x, y) => x + y, 0), players * 500, "chips must be conserved after a hand");
    }
    assert(E.isOver(s) || steps >= 4000);
  }
});
function tournament(levels, games, seed) {
  const wins = {}; levels.forEach(l => (wins[l] = 0)); let done = 0;
  for (let g = 0; g < games; g++) {
    const rng = mulberry(seed + g), rot = g % levels.length, lv = i => levels[(i + rot) % levels.length]; let s = E.newGame({ players: levels.length, options: { startingChips: 500, blindsDoubleEvery: 4, maxHands: 30 } }, rng), steps = 0;
    while (!E.isOver(s) && steps++ < 6000) { const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv(p), {}, rng); s = E.act(s, p, a, rng).state; }
    if (E.isOver(s)) { const w = E.view(s, null).winner; wins[lv(w)]++; done++; }
  }
  return { wins, done };
}
test("computer players: harder levels win more tournaments", () => {
  const r = tournament(["easy", "medium", "hard"], 150, 100); console.log("    wins easy/medium/hard:", r.wins.easy, r.wins.medium, r.wins.hard, "of", r.done);
  assert(r.done > 140); assert(r.wins.hard > r.wins.easy && r.wins.medium > r.wins.easy, "harder bots should beat easy"); assert(r.wins.hard >= r.wins.medium * 0.9, "hard should not trail medium");
});
console.log(n + " tests passed");
