"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const C = (rank, suit) => ({ rank, suit });
const fresh = (players = 3, options = {}, seed = 5) => E.newGame({ players, options }, mulberry(seed));
const setup = (s, hands, top, extra) => Object.assign({}, s, { hands, discard: [top], chosenSuit: null, penalty: 0, drawn: false, turn: 0, direction: 1, phase: "playing" }, extra || {});

test("deal: 7 cards each (5 with five or more players), a plain card starts the pile, only you see your hand", () => {
  let s = fresh(3); assert.deepStrictEqual(s.hands.map(h => h.length), [7, 7, 7]); assert(!"82QA".includes(s.discard[0].rank)); assert.strictEqual(s.deck.length, 52 - 21 - 1);
  assert.strictEqual(fresh(5).hands[0].length, 5);
  const v = E.view(s, 1); assert.strictEqual(v.hand.length, 7); assert.deepStrictEqual(v.handCounts, [7, 7, 7]); assert.strictEqual("hand" in E.view(s, null), false); assert.deepStrictEqual(E.view(s, 2).legal, []);
  assert(E.view(s, s.turn).legal.length >= 0);
});
test("a card must match the top card by suit or rank; an Eight is always legal", () => {
  let s = setup(fresh(), [[C("5", "hearts"), C("5", "clubs"), C("9", "spades"), C("8", "spades")], [C("3", "clubs")], [C("4", "clubs")]], C("9", "hearts"));
  assert.deepStrictEqual(E.view(s, 0).legal, [0, 2, 3]); assert.throws(() => E.act(s, 0, { type: "play", cardIndex: 1 }), /does not match/);
  assert.throws(() => E.act(s, 1, { type: "play", cardIndex: 0 }), /turn/);
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.turn, 1); assert.deepStrictEqual(r.state.discard[1], C("5", "hearts")); assert.strictEqual(r.events[0].type, "played");
});
test("an Eight names the suit, either with the play or in a separate suitPick step", () => {
  const s = setup(fresh(), [[C("8", "spades"), C("2", "hearts")], [C("3", "clubs"), C("4", "clubs")], [C("4", "diamonds"), C("9", "diamonds")]], C("K", "hearts"));
  let r = E.act(s, 0, { type: "play", cardIndex: 0, suit: "clubs" }); assert.strictEqual(r.state.chosenSuit, "clubs"); assert.strictEqual(r.state.turn, 1); assert(r.events.some(e => e.type === "suitChosen"));
  assert.deepStrictEqual(E.view(r.state, 1).legal, [0, 1]);
  let t = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(t.state.phase, "suitPick"); assert.deepStrictEqual(E.waitingOn(t.state), [0]);
  assert.throws(() => E.act(t.state, 0, { type: "play", cardIndex: 0, suit: "moon" }), /suit/); t = E.act(t.state, 0, { type: "play", cardIndex: 0, suit: "diamonds" });
  assert.strictEqual(t.state.chosenSuit, "diamonds"); assert.strictEqual(t.state.turn, 1);
});
test("house cards: Queen skips, Ace reverses, and with two players both give you another turn", () => {
  const h = () => [[C("Q", "hearts"), C("A", "hearts"), C("3", "hearts")], [C("5", "clubs")], [C("6", "clubs")]];
  let s = setup(fresh(), h(), C("9", "hearts"));
  let r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.turn, 2); assert(r.events.some(e => e.type === "skipped" && e.player === 1));
  r = E.act(s, 0, { type: "play", cardIndex: 1 }); assert.strictEqual(r.state.direction, -1); assert.strictEqual(r.state.turn, 2); assert(r.events.some(e => e.type === "reversed"));
  s = setup(fresh(2), [[C("Q", "hearts"), C("A", "hearts"), C("3", "hearts")], [C("5", "clubs")]], C("9", "hearts"));
  assert.strictEqual(E.act(s, 0, { type: "play", cardIndex: 0 }).state.turn, 0); assert.strictEqual(E.act(s, 0, { type: "play", cardIndex: 1 }).state.turn, 0);
  s = setup(fresh(3, { houseCards: false }), h(), C("9", "hearts")); assert.strictEqual(E.act(s, 0, { type: "play", cardIndex: 0 }).state.turn, 1);
});
test("a 2 makes the next player draw 2, unless they stack a 2 of their own", () => {
  let s = setup(fresh(), [[C("2", "hearts"), C("3", "hearts")], [C("2", "clubs"), C("5", "clubs")], [C("7", "clubs")]], C("9", "hearts"), { deck: [C("4", "spades"), C("5", "spades"), C("6", "spades"), C("7", "spades"), C("8", "diamonds")] });
  let r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.penalty, 2); assert.strictEqual(E.view(r.state, 1).penaltyPending, 2);
  assert.deepStrictEqual(E.view(r.state, 1).legal, [0]); assert.throws(() => E.act(r.state, 1, { type: "play", cardIndex: 1 }), /2/); assert.throws(() => E.act(r.state, 1, { type: "pass" }), /penalty/);
  const stack = E.act(r.state, 1, { type: "play", cardIndex: 0 }); assert.strictEqual(stack.state.penalty, 4); assert.strictEqual(stack.state.turn, 2);
  const d = E.act(stack.state, 2, { type: "draw" }); assert.strictEqual(d.state.hands[2].length, 5); assert.strictEqual(d.state.penalty, 0); assert.strictEqual(d.state.turn, 0); assert.deepStrictEqual(d.events[0], { type: "drew", player: 2, n: 4 });
});
test("with no playable card you draw until you can play (or one card, then pass, with the option off)", () => {
  const hands = () => [[C("3", "clubs"), C("4", "clubs")], [C("3", "spades")], [C("4", "spades")]];
  let s = setup(fresh(), hands(), C("9", "hearts"), { deck: [C("5", "hearts"), C("6", "spades"), C("7", "clubs")] });          // pop() draws the last: 7c, 6s, then 5h
  assert.throws(() => E.act(setup(fresh(), [[C("9", "clubs")], [C("3", "spades")], [C("4", "spades")]], C("9", "hearts")), 0, { type: "draw" }), /can play/);
  let r = E.act(s, 0, { type: "draw" }); assert.deepStrictEqual(r.events[0], { type: "drew", player: 0, n: 3 }); assert.strictEqual(r.state.turn, 0); assert.deepStrictEqual(E.view(r.state, 0).legal, [4]);
  assert.throws(() => E.act(r.state, 0, { type: "pass" }), /can play/);
  s = setup(fresh(3, { drawUntilPlayable: false }), hands(), C("9", "hearts"), { deck: [C("5", "hearts"), C("6", "spades"), C("7", "clubs")] });
  assert.throws(() => E.act(s, 0, { type: "pass" }), /Draw/); r = E.act(s, 0, { type: "draw" }); assert.strictEqual(r.state.hands[0].length, 3); assert.strictEqual(r.state.turn, 0);
  assert.throws(() => E.act(r.state, 0, { type: "draw" }), /already/); r = E.act(r.state, 0, { type: "pass" }); assert.strictEqual(r.state.turn, 1);
});
test("when the draw pile runs out the discard pile (but not the top) is reshuffled", () => {
  const s = setup(fresh(), [[C("3", "clubs")], [C("3", "spades")], [C("4", "spades")]], C("9", "hearts"), { deck: [], discard: [C("5", "diamonds"), C("6", "diamonds"), C("9", "hearts")] });
  const r = E.act(s, 0, { type: "draw" }, mulberry(1)); assert.strictEqual(r.state.hands[0].length, 3); assert.deepStrictEqual(r.state.discard, [C("9", "hearts")]); assert.strictEqual(r.state.turn, 1);
});
test("emptying your hand wins the round and scores what the others hold (8 = 50, faces 10, Ace 1, pips)", () => {
  const s = setup(fresh(), [[C("9", "clubs")], [C("8", "spades"), C("K", "clubs"), C("4", "clubs")], [C("A", "hearts"), C("10", "hearts")]], C("9", "hearts"));
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "roundOver"); assert.deepStrictEqual(r.state.scores, [50 + 10 + 4 + 1 + 10, 0, 0]);
  assert(r.events.some(e => e.type === "roundOver" && e.winner === 0 && e.points === 75)); assert.strictEqual(E.view(r.state, 2).roundWinner, 0);
  const nx = E.act(r.state, 1, { type: "next" }, mulberry(9)); assert.strictEqual(nx.state.phase, "playing"); assert.strictEqual(nx.state.round, 2); assert.strictEqual(nx.state.hands[2].length, 7); assert.deepStrictEqual(nx.state.scores, r.state.scores);
});
test("reaching the target score ends the game with the highest score as winner", () => {
  let s = setup(fresh(3, { targetScore: 50 }), [[C("9", "clubs")], [C("8", "spades")], [C("3", "hearts")]], C("9", "hearts"), { scores: [10, 20, 0] });
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(r.state.scores[0], 63); assert.strictEqual(E.view(r.state, 1).winner, 0); assert.deepStrictEqual(E.waitingOn(r.state), []);
  assert.throws(() => E.act(r.state, 0, { type: "next" }), /over/);
});
test("computer players: every level plays legal moves; harder levels win more rounds", () => {
  const levels = ["easy", "medium", "hard"], wins = { easy: 0, medium: 0, hard: 0 }; let done = 0;
  for (let g = 0; g < 600; g++) {
    const rng = mulberry(500 + g), rot = g % 3, lv = i => levels[(i + rot) % 3];
    let st = E.newGame({ players: 3, options: { targetScore: 50 } }, rng);
    for (let i = 0; i < 4000 && !E.isOver(st); i++) { const p = E.waitingOn(st)[0]; st = E.act(st, p, E.botDecide(E.view(st, p), lv(p), {}, rng), rng).state; }
    if (E.isOver(st)) { wins[lv(E.view(st, null).winner)]++; done++; }
  }
  console.log("    wins easy/medium/hard:", wins.easy, wins.medium, wins.hard, "of", done);
  assert(done > 580); assert(wins.hard > wins.easy && wins.medium > wins.easy, "harder bots should win more"); assert(wins.hard >= wins.medium * 0.95);
});
test("a target of 1 is a single round, offered to rooms; anything else unknown stays at 100", () => {
  assert(E.onlineOptions.includes("targetScore")); assert.strictEqual(fresh(3).options.targetScore, 100); assert.strictEqual(fresh(3, { targetScore: 2 }).options.targetScore, 100);
  const s = setup(fresh(3, { targetScore: 1 }), [[C("9", "clubs")], [C("A", "spades")], [C("2", "hearts")]], C("9", "hearts"));
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 1).winner, 0);
});
console.log(n + " tests passed");
