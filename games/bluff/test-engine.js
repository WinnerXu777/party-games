"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const C = (rank, suit = "spades") => ({ rank, suit });
const fresh = (players = 3, options = {}, seed = 4) => E.newGame({ players, options }, mulberry(seed));
const rig = (s, hands, extra) => Object.assign({}, s, { hands, pile: [], claim: null, last: null, turn: 0, phase: "playing" }, extra || {});

test("deal: the whole deck is dealt round the table; you only see your own cards", () => {
  const s = fresh(5); assert.strictEqual(s.hands.reduce((a, h) => a + h.length, 0), 52); assert.deepStrictEqual(E.view(s, 0).handCounts, s.hands.map(h => h.length));
  assert.strictEqual("hand" in E.view(s, null), false); assert.strictEqual(JSON.stringify(E.view(s, 0)).includes(JSON.stringify(s.hands[1][0])), false);
});
test("the first player opens with any rank; the claim and pile size are public, the cards are not", () => {
  let s = rig(fresh(), [[C("K"), C("K", "hearts"), C("7")], [C("2")], [C("3")]]);
  const r = E.act(s, 0, { type: "play", cards: [0, 2], rank: "K" }); s = r.state;
  assert.deepStrictEqual(E.view(s, 1).claim, { by: 0, rank: "K", count: 2 }); assert.strictEqual(E.view(s, 1).pileSize, 2); assert.strictEqual(s.turn, 1);
  assert.deepStrictEqual(r.events[0], { type: "played", player: 0, count: 2, rank: "K" }); assert.strictEqual(JSON.stringify(E.view(s, 1)).includes('"7"'), false);
});
test("later players must claim the same rank (or one up with rankClimb) and play 1 to maxPlay cards", () => {
  let s = rig(fresh(), [[C("K"), C("5")], [C("2"), C("3"), C("4"), C("5"), C("6"), C("7")], [C("3")]], { claim: { by: 0, rank: "K", count: 1 }, last: { by: 0, cards: [C("K")], rank: "K" }, pile: [C("K")], turn: 1 });
  assert.throws(() => E.act(s, 1, { type: "play", cards: [0], rank: "Q" }), /K/); assert.throws(() => E.act(s, 1, { type: "play", cards: [0, 1, 2, 3, 4], rank: "K" }), /at most 4/);
  assert.throws(() => E.act(s, 1, { type: "play", cards: [], rank: "K" }), /at least one/); assert.throws(() => E.act(s, 1, { type: "play", cards: [9], rank: "K" }), /your own/);
  assert.throws(() => E.act(s, 2, { type: "play", cards: [0], rank: "K" }), /turn/);
  s = rig(fresh(3, { rankClimb: true }), [[C("K")], [C("2"), C("3")], [C("3")]], { claim: { by: 0, rank: "K", count: 1 }, last: { by: 0, cards: [C("K")], rank: "K" }, pile: [C("K")], turn: 1 });
  assert.doesNotThrow(() => E.act(s, 1, { type: "play", cards: [0], rank: "A" })); assert.throws(() => E.act(s, 1, { type: "play", cards: [0], rank: "Q" }), /K or A/);
});
test("calling a lie makes the liar take the whole pile and lead; the revealed cards are shown", () => {
  let s = rig(fresh(), [[C("5"), C("9")], [C("2")], [C("3")]]); s = E.act(s, 0, { type: "play", cards: [0], rank: "K" }).state;
  assert.throws(() => E.act(rig(fresh(), [[C("5")], [C("2")], [C("3")]]), 0, { type: "bluff" }), /nothing to call/);
  const r = E.act(s, 1, { type: "bluff" }); assert.strictEqual(r.state.phase, "reveal"); assert.deepStrictEqual(r.state.lastReveal, { cards: [C("5")], truthful: false, taker: 0 });
  assert.strictEqual(r.state.hands[0].length, 2); assert.strictEqual(r.state.turn, 0); assert(r.events.some(e => e.type === "tookPile" && e.player === 0 && e.size === 1));
  assert.deepStrictEqual(E.view(r.state, 2).lastReveal.cards, [C("5")]); assert.deepStrictEqual(E.waitingOn(r.state), [0]);
  const nx = E.act(r.state, 0, { type: "next" }).state; assert.strictEqual(nx.phase, "playing"); assert.strictEqual(nx.claim, null); assert.strictEqual(nx.pile.length, 0); assert.strictEqual(nx.turn, 0);
});
test("calling an honest play makes the caller take the pile and lead", () => {
  let s = rig(fresh(), [[C("K"), C("K", "hearts"), C("9")], [C("2")], [C("3")]]); s = E.act(s, 0, { type: "play", cards: [0, 1], rank: "K" }).state;
  const r = E.act(s, 1, { type: "bluff" }); assert.strictEqual(r.state.lastReveal.truthful, true); assert.strictEqual(r.state.turn, 1); assert.strictEqual(r.state.hands[1].length, 3);
});
test("play your last card honestly and get called: you win; get called on a lie: you take the pile and play on", () => {
  let s = rig(fresh(), [[C("K")], [C("2"), C("3")], [C("4"), C("5")]]); s = E.act(s, 0, { type: "play", cards: [0], rank: "K" }).state;
  assert.strictEqual(E.view(s, 1).claim.lastCard, true); const r = E.act(s, 1, { type: "bluff" }); assert.strictEqual(r.state.winner, 0); assert.strictEqual(r.state.phase, "reveal");
  assert.strictEqual("winner" in E.view(r.state, 2), false); const o = E.act(r.state, 1, { type: "next" }); assert.strictEqual(o.state.phase, "over"); assert.strictEqual(E.view(o.state, 2).winner, 0); assert(o.events.some(e => e.type === "gameOver"));
  s = rig(fresh(), [[C("9")], [C("2"), C("3")], [C("4")]]); s = E.act(s, 0, { type: "play", cards: [0], rank: "K" }).state; const lie = E.act(s, 1, { type: "bluff" }); assert.strictEqual(lie.state.winner, null); assert.strictEqual(lie.state.hands[0].length, 1);
});
test("play your last card and nobody calls it: when the next player plays on, you win", () => {
  let s = rig(fresh(), [[C("9")], [C("2"), C("3")], [C("4")]]); s = E.act(s, 0, { type: "play", cards: [0], rank: "K" }).state;
  const r = E.act(s, 1, { type: "play", cards: [0], rank: "K" }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(r.state.winner, 0);
  assert.throws(() => E.act(r.state, 1, { type: "bluff" }), /over/);
});
test("autoplay always gives a legal move, including the call after a last card", () => {
  let s = fresh(); for (let i = 0; i < 40 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.autoplay(s, p)).state; } assert(s.phase !== undefined);
});
function share(L, base, G) {                     // L plays at one seat of four against three `base` bots (seat rotates); returns L's win share (fair = 0.25)
  let w = 0, done = 0;
  for (let g = 0; g < G; g++) {
    const rng = mulberry(70 + g), rot = g % 4, lv = i => ((i + rot) % 4 === 0 ? L : base), mem = Array.from({ length: 4 }, () => ({}));
    let st = E.newGame({ players: 4 }, rng);
    for (let i = 0; i < 6000 && !E.isOver(st); i++) { const p = E.waitingOn(st)[0], r = E.act(st, p, E.botDecide(E.view(st, p), lv(p), mem[p], rng), rng); for (let q = 0; q < 4; q++) E.botObserve(E.view(r.state, q), r.events, lv(q), mem[q]); st = r.state; }
    if (E.isOver(st)) { done++; if ((E.view(st, null).winner + rot) % 4 === 0) w++; }
  }
  return { share: w / done, done };
}
test("computer players: games finish, and a harder bot wins a bigger share against medium bots", () => {
  const easy = share("easy", "medium", 240), med = share("medium", "medium", 240), hard = share("hard", "medium", 240);
  console.log("    win share vs three mediums (fair 0.25): easy", easy.share.toFixed(2), "medium", med.share.toFixed(2), "hard", hard.share.toFixed(2), "| finished", easy.done, med.done, hard.done, "of 240");
  assert(easy.done > 200 && med.done > 200 && hard.done > 200, "games should finish");
  assert(hard.share > med.share + 0.1 && med.share > easy.share, "hard > medium > easy");
});
test("computer players: tables of one level finish long before 1,500 decisions, whatever the options, and no two computers have the same habits", () => {
  for (const [level, players, options] of [["easy", 4, {}], ["medium", 4, {}], ["hard", 4, {}], ["medium", 3, {}], ["hard", 8, {}], ["hard", 4, { rankClimb: true }], ["medium", 4, { maxPlay: 1 }]]) {
    let longest = 0;
    for (let g = 0; g < 30; g++) {
      const rng = mulberry(900 + g), mem = Array.from({ length: players }, () => ({})); let st = E.newGame({ players, options }, rng), k = 0;
      while (!E.isOver(st) && k < 1500) { k++; const p = E.waitingOn(st)[0], r = E.act(st, p, E.botDecide(E.view(st, p), level, mem[p], rng), rng); for (let q = 0; q < players; q++) E.botObserve(E.view(r.state, q), r.events, level, mem[q]); st = r.state; }
      assert(E.isOver(st), level + " with " + players + " players: game " + g + " still going"); longest = Math.max(longest, k);
      assert(mem.every((m, i) => mem.every((o, j) => i === j || !m.habits || !o.habits || m.habits.call !== o.habits.call)));
    }
    console.log("    " + level + ", " + players + " players " + JSON.stringify(options) + ": longest game " + longest + " decisions");
  }
});
console.log(n + " tests passed");
