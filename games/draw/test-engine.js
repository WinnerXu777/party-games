"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 4, options = {}, seed = 6) => E.newGame({ players, options }, mulberry(seed));
const rig = (s, word, alts) => Object.assign({}, s, { phase: "draw", word: { word, category: "测试", difficulty: "easy", alts: alts || [] } });
const drawing = (players = 4, word = "苹果", alts, options) => rig(fresh(players, options), word, alts);

test("the words are Chinese, from a big list with categories, difficulty and alternatives", () => {
  const words = require("./content/words.json").words; assert(words.length >= 300);
  assert(words.every(w => /[一-鿿]/.test(w.w) && w.cat && [1, 2, 3].includes(w.d) && Array.isArray(w.alts))); assert(new Set(words.map(w => w.w)).size === words.length);
  assert(new Set(words.map(w => w.cat)).size >= 10);
});
test("a turn starts with three Chinese choices that only the drawer can see", () => {
  const s = fresh(), d = E.view(s, 0), g = E.view(s, 1);
  assert.strictEqual(s.drawer, 0); assert.strictEqual(d.choices.length, 3); assert(d.choices.every(c => /[一-鿿]/.test(c.word))); assert.deepStrictEqual(d.choices.map(c => c.difficulty).sort(), ["easy", "hard", "medium"]);
  assert.strictEqual("choices" in g, false); assert.strictEqual("choices" in E.view(s, null), false); assert.deepStrictEqual(E.waitingOn(s), [0]);
  assert.throws(() => E.act(s, 1, { type: "pick", index: 0 }), /choosing/); assert.throws(() => E.act(s, 0, { type: "pick", index: 5 }), /one of the three/);
  const r = E.act(s, 0, { type: "pick", index: 1 }); assert.strictEqual(r.state.phase, "draw"); assert.strictEqual(E.view(r.state, 0).word, d.choices[1].word);
});
test("guessers see the length and category but never the word; the drawer sees the word", () => {
  const s = drawing(4, "长颈鹿"), g = E.view(s, 1), d = E.view(s, 0);
  assert.strictEqual(g.wordLength, 3); assert.deepStrictEqual(g.hint, [null, null, null]); assert.strictEqual("word" in g, false); assert.strictEqual(JSON.stringify(g).includes("长颈鹿"), false); assert.strictEqual(d.word, "长颈鹿");
  assert.strictEqual(JSON.stringify(E.view(s, null)).includes("长颈鹿"), false);
});
test("the drawer's strokes reach every phone; strokes are checked and clamped; undo and clear work", () => {
  let s = drawing(); const stroke = { type: "stroke", color: "#D7263D", width: 8, points: [[10, 10], [2000, 1900], [30.4, 40.6]] };
  assert.throws(() => E.act(s, 1, stroke), /draws/); s = E.act(s, 0, stroke).state;
  assert.deepStrictEqual(E.view(s, 2).strokes.map(l => ({ color: l.color, width: l.width, points: E.unpack(l.p) })), [{ color: "#d7263d", width: 8, points: [[10, 10], [1000, 1000], [30, 41]] }]);
  assert.throws(() => E.act(s, 0, { type: "stroke", color: "red", width: 8, points: [] }), /something/); assert.throws(() => E.act(s, 0, { type: "stroke", points: Array(401).fill([1, 1]) }), /too long/);
  assert.throws(() => E.act(s, 0, { type: "stroke", points: [["a", 1]] }), /Bad/); assert.strictEqual(E.act(s, 0, { type: "stroke", color: "javascript:1", points: [[1, 1]] }).state.strokes[1].color, "#222222");
  s = E.act(s, 0, { type: "undo" }).state; assert.strictEqual(s.strokes.length, 0); assert.throws(() => E.act(s, 0, { type: "undo" }), /Nothing/);
});
test("guesses ignore spaces, punctuation and full-width forms and accept listed alternatives", () => {
  let s = drawing(4, "西红柿", ["番茄"]); assert.strictEqual(E.act(s, 1, { type: "guess", text: " 西 红 柿！" }).state.solved[1], true);
  assert.strictEqual(E.act(s, 2, { type: "guess", text: "番茄" }).state.solved[2], true); const w = E.act(s, 1, { type: "guess", text: "苹果" });
  assert.strictEqual(w.state.solved[1], false); assert.deepStrictEqual(w.state.guesses[0], { player: 1, text: "苹果", close: false }); assert.throws(() => E.act(s, 1, { type: "guess", text: "  " }), /Type/);
  assert.throws(() => E.act(s, 0, { type: "guess", text: "西红柿" }), /drawer cannot/);
});
test("a correct guess is announced without the word; wrong guesses and near misses are public", () => {
  let s = drawing(4, "长颈鹿"); s = E.act(s, 1, { type: "guess", text: "长颈象" }).state; s = E.act(s, 2, { type: "guess", text: "长颈鹿" }).state;
  const v = E.view(s, 3); assert.strictEqual(v.guesses[0].close, true); assert.strictEqual(v.guesses[0].text, "长颈象"); assert.deepStrictEqual(v.guesses[1], { player: 2, correct: true }); assert.strictEqual("word" in v, false);
  assert.strictEqual(E.view(s, 2).word, "长颈鹿"); assert.throws(() => E.act(s, 2, { type: "guess", text: "x" }), /already/);
});
test("scores: 5, 3, 2, 1 for the order of correct guesses, 2 per correct guesser for the drawer; the turn ends when everyone is done", () => {
  let s = drawing(5, "猫"); [1, 2, 3, 4].forEach(p => { s = E.act(s, p, { type: "guess", text: "猫" }).state; });
  assert.strictEqual(s.phase, "reveal"); assert.deepStrictEqual(s.scores, [8, 5, 3, 2, 1]); assert.strictEqual(E.view(s, 3).word, "猫"); assert(E.view(s, 3).results.some(r => r.drawer && r.points === 8)); assert.deepStrictEqual(E.waitingOn(s), [0]);
});
test("passing, the guess limit and timeUp end the turn; nobody guessing scores nothing", () => {
  let s = drawing(3, "猫"); s = E.act(s, 1, { type: "pass" }).state; assert.strictEqual(s.phase, "draw"); assert.deepStrictEqual(E.waitingOn(s), [0, 2]); s = E.act(s, 2, { type: "pass" }).state;
  assert.strictEqual(s.phase, "reveal"); assert.deepStrictEqual(s.scores, [0, 0, 0]);
  s = drawing(3, "猫"); for (let i = 0; i < 8; i++) s = E.act(s, 1, { type: "guess", text: "狗" + i }).state; assert.throws(() => E.act(s, 1, { type: "guess", text: "x" }), /used all/); assert.strictEqual(E.view(s, 1).guessesLeft, 0);
  s = E.act(s, 2, { type: "pass" }).state; assert.strictEqual(s.phase, "reveal");
  s = drawing(3, "猫"); s = E.act(s, 1, { type: "guess", text: "猫" }).state; s = E.act(s, 0, { type: "timeUp" }).state; assert.strictEqual(s.phase, "reveal"); assert.deepStrictEqual(s.scores, [2, 5, 0]);
});
test("hints reveal characters step by step and never the whole word", () => {
  let s = drawing(4, "一箭双雕"); s = E.act(s, 0, { type: "hint" }).state; let h = E.view(s, 1).hint; assert.strictEqual(h.filter(Boolean).length, 1);
  s = E.act(s, 0, { type: "hint" }).state; h = E.view(s, 2).hint; assert.strictEqual(h.filter(Boolean).length, 3); assert.throws(() => E.act(s, 0, { type: "hint" }), /No more/); assert.throws(() => E.act(s, 1, { type: "hint" }), /draws/);
  assert.strictEqual(E.view(drawing(4, "猫"), 1).hint[0], null);
});
test("drawers rotate and words do not repeat; after the chosen turns each the highest score wins", () => {
  let s = fresh(3, { rounds: 1 }), seen = [], drawers = [];
  for (let t = 0; t < 3; t++) {
    drawers.push(s.drawer); s = E.act(s, s.drawer, { type: "pick", index: 0 }).state; seen.push(s.word.word); s = E.act(s, (s.drawer + 1) % 3, { type: "guess", text: s.word.word }).state; s = E.act(s, s.drawer, { type: "timeUp" }).state;
    assert.strictEqual(s.phase, "reveal"); s = E.act(s, 0, { type: "next" }, mulberry(t)).state;
  }
  assert.deepStrictEqual(drawers, [0, 1, 2]); assert.strictEqual(new Set(seen).size, 3); assert.strictEqual(s.phase, "over"); assert(E.isOver(s)); assert.strictEqual(typeof E.view(s, 0).winner, "number"); assert.throws(() => E.act(s, 0, { type: "next" }), /over/);
});
test("autoplay always makes progress for an absent player; room bar does not see a fake 'turn'", () => {
  let s = fresh(); for (let i = 0; i < 60 && !E.isOver(s); i++) { const w = E.waitingOn(s); s = E.act(s, w[w.length - 1], E.autoplay(s, w[w.length - 1]), mulberry(i)).state; }
  assert(E.isOver(s)); assert.strictEqual("turn" in E.view(s, 0), false); assert.strictEqual(E.botDecide, undefined);
});
test("room clock: the drawing turn ends on the server's clock (seat null)", () => {
  let s = fresh(4, { seconds: 60 });
  assert.strictEqual(E.deadline(s), null, "no clock while the drawer picks");
  s = E.act(s, s.drawer, { type: "pick", index: 0 }).state;
  const d = E.deadline(s); assert.strictEqual(d.ms, 60000); assert.deepStrictEqual(d.action, { type: "timeUp" });
  assert.throws(() => E.act(s, (s.drawer + 1) % 4, { type: "timeUp" }), /draws/);
  s = E.act(s, null, d.action).state;
  assert.strictEqual(s.phase, "reveal"); assert.strictEqual(E.deadline(s), null);
});
test("a line grows in pieces: sent twice or late does no harm, several lines fit in one message", () => {
  let s = drawing(); const P = (a, b) => E.pack(Array.from({ length: b - a }, (_, i) => [a + i, 500])), line = (id, at, p) => ({ type: "stroke", id, at, color: "#222222", width: 8, p });
  assert.strictEqual(E.view(s, 0).nextLine, 1); assert.strictEqual("nextLine" in E.view(s, 1), false);
  s = E.act(s, 0, line(1, 0, P(0, 10))).state; s = E.act(s, 0, line(1, 10, P(10, 20))).state; s = E.act(s, 0, line(1, 10, P(10, 20))).state;
  assert.strictEqual(E.view(s, 1).strokes.length, 1); assert.deepStrictEqual(E.unpack(E.view(s, 1).strokes[0].p).map(q => q[0]), Array.from({ length: 20 }, (_, i) => i));
  assert.throws(() => E.act(s, 0, line(1, 25, P(0, 2))), /finished/); assert.throws(() => E.act(s, 0, line(4, 3, P(0, 2))), /finished/); assert.throws(() => E.act(s, 0, line(2, 0, "A!AA")), /Bad/); assert.throws(() => E.act(s, 1, line(2, 0, P(0, 2))), /draws/);
  s = E.act(s, 0, { type: "stroke", lines: [line(1, 20, P(20, 22)), line(2, 0, P(0, 3)), line(3, 0, P(5, 6))] }).state; assert.deepStrictEqual(s.strokes.map(l => l.points.length), [22, 3, 1]);
  s = E.act(s, 0, { type: "undo" }).state; assert.throws(() => E.act(s, 0, line(3, 1, P(1, 2))), /finished/); assert.strictEqual(E.view(s, 0).nextLine, 4);
  s = E.act(s, 0, { type: "undo", id: 3 }).state; assert.strictEqual(s.strokes.length, 2, "line 3 is already gone: nothing happens");
  assert.throws(() => E.act(s, 0, { type: "stroke", lines: [] }), /something/); for (let k = 0; k < 2; k++) s = E.act(s, 0, line(4, k * 400, P(0, 400))).state; s = E.act(s, 0, line(4, 800, P(0, 400))).state; assert.throws(() => E.act(s, 0, line(4, 1200, P(0, 1))), /too long/);
});
test("the next turn starts by itself, words seen before stay away, awards name real things", () => {
  const words = require("./content/words.json").words, avoid = words.map((_, i) => i).filter(i => i % 10); let s = fresh(3, { rounds: 1, avoid }); assert.strictEqual(E.autoNext(s), null);
  for (let t = 0; t < 3; t++) {
    assert(E.view(s, s.drawer).choices.every(c => words.findIndex(w => w.w === c.word) % 10 === 0), "only words this phone has not had");
    s = E.act(s, s.drawer, { type: "pick", index: 0 }).state; s = E.act(s, s.drawer, { type: "stroke", points: [[1, 1], [5, 5]] }).state;
    [1, 2].forEach(k => { s = E.act(s, (s.drawer + k) % 3, { type: "guess", text: s.word.word }).state; });
    const x = E.autoNext(s); assert.strictEqual(x.key, "turn" + (t + 1)); s = E.act(s, x.seat, x.action, mulberry(t)).state;
  }
  assert.strictEqual(E.used(s).length, 3); assert(E.used(s).every(i => i % 10 === 0)); const a = E.awards(s); assert(a.some(x => x.title === "Clear as day") && a.some(x => x.title === "Less is more") && a.some(x => x.title === "Quickest eye"));
  const all = fresh(3, { avoid: words.map((_, i) => i) }); assert.strictEqual(E.view(all, 0).choices.length, 3, "everything seen: start over");
});
console.log(n + " tests passed");
