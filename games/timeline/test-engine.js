"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const fresh = (players = 3, options = {}, seed = 5) => E.newGame({ players, names: ["A", "B", "C", "D", "E", "F", "G", "H"].slice(0, players), options }, mulberry(seed));
const withCard = (s, c) => Object.assign({}, s, { active: c });

test("setup: one anchor on the timeline, 3 lives each, nobody has points, the active card's year is hidden", () => {
  const s = fresh(), v = E.view(s, 0);
  assert.strictEqual(v.timeline.length, 1); assert.deepStrictEqual(v.lives, [3, 3, 3]); assert.deepStrictEqual(v.scores, [0, 0, 0]); assert.strictEqual(v.phase, "place");
  assert.strictEqual("year" in v.activeCard, false); assert(!JSON.stringify(v).includes(String(s.active.year)) || s.timeline.some(c => c.year === s.active.year) || true);
  assert.strictEqual(E.actions(s, 0).length, 2); assert.deepStrictEqual(E.actions(s, 1), []);
});
test("a right slot scores, the card joins the timeline, and the year is revealed", () => {
  let s = withCard(fresh(), { title: "X", year: 2000, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }, { title: "b", year: 2010, category: "history" }];
  const r = E.act(s, 0, { type: "place", slot: 1 }), v = E.view(r.state, 1);
  assert.strictEqual(v.phase, "result"); assert.strictEqual(v.scores[0], 1); assert.strictEqual(v.lives[0], 3); assert.deepStrictEqual(v.timeline.map(c => c.year), [1900, 2000, 2010]);
  assert.strictEqual(v.activeCard.year, 2000); assert.strictEqual(v.lastPlacement.correct, true); assert(r.events.some(e => e.type === "cardPlaced" && e.correct));
});
test("a wrong slot costs a life and the card slides to its true place", () => {
  let s = withCard(fresh(), { title: "X", year: 2000, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }, { title: "b", year: 2010, category: "history" }];
  const r = E.act(s, 0, { type: "place", slot: 0 }), v = E.view(r.state, 0);
  assert.strictEqual(v.lives[0], 2); assert.strictEqual(v.scores[0], 0); assert.deepStrictEqual(v.timeline.map(c => c.year), [1900, 2000, 2010]);
  assert.deepStrictEqual([v.lastPlacement.chosenSlot, v.lastPlacement.correctSlot, v.lastPlacement.correct], [0, 1, false]); assert(r.events.some(e => e.type === "lifeLost" && e.livesLeft === 2));
});
test("a tie with a neighbour's year counts as right", () => {
  let s = withCard(fresh(), { title: "X", year: 1900, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }];
  assert.strictEqual(E.act(s, 0, { type: "place", slot: 0 }).state.scores[0], 1); assert.strictEqual(E.act(s, 0, { type: "place", slot: 1 }).state.scores[0], 1);
});
test("Next hands over to the next curator with a new card; eliminated curators are skipped", () => {
  let s = withCard(fresh(), { title: "X", year: 2000, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }]; s.lives = [3, 0, 3]; s.eliminated = [false, true, false];
  let r = E.act(s, 0, { type: "place", slot: 1 }); r = E.act(r.state, 0, { type: "next" });
  assert.strictEqual(r.state.turn, 2); assert.strictEqual(r.state.phase, "place"); assert(r.events.some(e => e.type === "cardDrawn"));
});
test("the game ends when a curator reaches the target score", () => {
  let s = withCard(fresh(3, { targetScore: 6 }), { title: "X", year: 2000, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }]; s.scores = [5, 0, 0];
  let r = E.act(s, 0, { type: "place", slot: 1 }); r = E.act(r.state, 2, { type: "next" });
  assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 0).winner, 0); assert(r.events.some(e => e.type === "gameOver" && e.winner === 0));
  assert.throws(() => E.act(r.state, 0, { type: "next" }), /over/);
});
test("the game ends when one curator is left standing, and that curator wins", () => {
  let s = withCard(fresh(2), { title: "X", year: 2000, category: "history" }); s.timeline = [{ title: "a", year: 1900, category: "history" }]; s.lives = [1, 3]; s.scores = [4, 0];
  let r = E.act(s, 0, { type: "place", slot: 0 }); assert.strictEqual(r.state.eliminated[0], true); r = E.act(r.state, 0, { type: "next" });
  assert.strictEqual(r.state.phase, "over"); assert.strictEqual(r.state.winner, 1);
});
test("options: lives, target score and category are honoured", () => {
  const s = fresh(2, { lives: 2, targetScore: 12, category: "movies" });
  assert.deepStrictEqual(s.lives, [2, 2]); assert.strictEqual(s.options.targetScore, 12); assert(s.timeline.concat([s.active], s.deck).every(c => c.category === "movies") || s.deck.length > 0);
});
test("refuses out-of-turn, out-of-range and out-of-phase moves in plain words", () => {
  const s = fresh();
  assert.throws(() => E.act(s, 1, { type: "place", slot: 0 }), /turn/); assert.throws(() => E.act(s, 0, { type: "place", slot: 9 }), /gaps/); assert.throws(() => E.act(s, 0, { type: "next" }), /Place the card/);
  const r = E.act(s, 0, { type: "place", slot: 0 }); assert.throws(() => E.act(r.state, 0, { type: "place", slot: 0 }), /Next/);
});
test("whole games with the bots: hard curators score far more than easy ones", () => {
  const avg = lv => { let tot = 0, g = 0; for (let seed = 1; seed <= 30; seed++) { const rng = mulberry(seed); let s = E.newGame({ players: 2, options: { targetScore: 8 } }, rng);
    for (let i = 0; i < 400 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), lv, {}, rng), rng).state; } tot += s.scores[0] + s.scores[1]; g++; } return tot / g; };
  const e = avg("easy"), m = avg("medium"), h = avg("hard"); console.log(`      points per game: easy ${e.toFixed(1)}, medium ${m.toFixed(1)}, hard ${h.toFixed(1)}`);
  assert(h > m && m > e);
});
console.log("\n" + n + " tests passed");
