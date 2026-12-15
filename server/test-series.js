"use strict";
/* Series logic tests: node server/test-series.js */
const assert = require("assert");
const S = require("./series.js");
let passed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const eng = (id, min, max, bots) => Object.assign({ id, minPlayers: min, maxPlayers: max, ranking() {} }, bots ? { botDecide() {} } : {});

test("pointsFor: four players, no ties", () => assert.deepStrictEqual(S.pointsFor([[2], [0], [1], [3]], 4), [3, 2, 4, 1]));
test("pointsFor: a tie for first shares the average", () => assert.deepStrictEqual(S.pointsFor([[0, 1], [2], [3]], 4), [3.5, 3.5, 2, 1]));
test("pointsFor: everyone tied", () => assert.deepStrictEqual(S.pointsFor([[0, 1, 2, 3]], 4), [2.5, 2.5, 2.5, 2.5]));
test("pointsFor: two players", () => assert.deepStrictEqual(S.pointsFor([[1], [0]], 2), [1, 2]));

test("validRanking accepts a partition and rejects everything else", () => {
  assert.strictEqual(S.validRanking([[1], [0, 2]], 3), true);
  assert.strictEqual(S.validRanking([[0], [1]], 3), false, "missing seat");
  assert.strictEqual(S.validRanking([[0], [0, 1, 2]], 3), false, "repeated seat");
  assert.strictEqual(S.validRanking([[0, 1], [], [2]], 3), false, "empty group");
  assert.strictEqual(S.validRanking(null, 3), false);
  assert.strictEqual(S.validRanking([0, 1, 2], 3), false, "not nested");
  assert.strictEqual(S.validRanking([[0], [1], [5]], 3), false, "seat out of range");
});

test("eligible: needs a ranking, room for 2+ players, and not opted out", () => {
  assert.strictEqual(S.eligible(eng("a", 2, 4)), true);
  assert.strictEqual(S.eligible(eng("b", 1, 4)), true, "a game that also plays solo still counts");
  assert.strictEqual(S.eligible(eng("s", 1, 1)), false, "solo only");
  assert.strictEqual(S.eligible(Object.assign(eng("c", 2, 5), { series: false })), false);
  assert.strictEqual(S.eligible({ id: "d", minPlayers: 2, maxPlayers: 4 }), false, "no ranking");
  assert.strictEqual(S.eligible(undefined), false);
});

test("newSeries rejects bad settings with plain sentences", () => {
  const ok = { total: 3, pool: ["a"], order: "random" };
  assert.throws(() => S.newSeries(Object.assign({}, ok, { total: 0 })), /games/i);
  assert.throws(() => S.newSeries(Object.assign({}, ok, { total: 21 })), /games/i);
  assert.throws(() => S.newSeries(Object.assign({}, ok, { total: 2.5 })), /games/i);
  assert.throws(() => S.newSeries(Object.assign({}, ok, { pool: [] })), /at least one game/i);
  assert.throws(() => S.newSeries(Object.assign({}, ok, { order: "x" })), /order/i);
  const s = S.newSeries(ok);
  assert.strictEqual(s.played, 0); assert.strictEqual(s.done, false); assert.deepStrictEqual(s.scores, {});
});

test("recordGame: an invalid ranking changes nothing", () => {
  const s = S.newSeries({ total: 3, pool: ["a"], order: "random" });
  const t = S.recordGame(s, { gameId: "a", ids: ["p", "q", "r"], groups: [[0], [1]] });
  assert.strictEqual(t.played, 0); assert.deepStrictEqual(t.scores, {}); assert.strictEqual(S.recordGame(s, { gameId: "a", ids: ["p"], groups: null }).played, 0);
});

test("recordGame: points add up over three games and the series finishes", () => {
  let s = S.newSeries({ total: 3, pool: ["a"], order: "random" });
  const ids = ["p", "q", "r"];
  s = S.recordGame(s, { gameId: "a", ids, groups: [[0], [1], [2]] });
  assert.deepStrictEqual(s.scores, { p: 3, q: 2, r: 1 }); assert.strictEqual(s.played, 1); assert.strictEqual(s.done, false);
  assert.deepStrictEqual(s.last, { gameId: "a", places: [{ id: "p", place: 1, points: 3 }, { id: "q", place: 2, points: 2 }, { id: "r", place: 3, points: 1 }] });
  s = S.recordGame(s, { gameId: "a", ids, groups: [[1, 2], [0]] });
  assert.deepStrictEqual(s.scores, { p: 4, q: 4.5, r: 3.5 }); assert.deepStrictEqual(s.last.places.map(x => x.place), [1, 1, 3]);
  s = S.recordGame(s, { gameId: "a", ids, groups: [[0], [1], [2]] });
  assert.strictEqual(s.played, 3); assert.strictEqual(s.done, true); assert.deepStrictEqual(s.used, ["a", "a", "a"]);
});

test("recordGame does not mutate its input", () => {
  const s = Object.freeze(S.newSeries({ total: 2, pool: ["a"], order: "host" }));
  assert.doesNotThrow(() => S.recordGame(s, { gameId: "a", ids: ["p", "q"], groups: [[0], [1]] }));
});

test("pickNext: respects player count, computers, and returns null when nothing fits", () => {
  const engines = { a: eng("a", 2, 4, true), b: eng("b", 3, 6, false), c: eng("c", 2, 2, true) };
  const s = S.newSeries({ total: 5, pool: ["a", "b", "c"], order: "random" });
  const rng = mulberry(7);
  for (let i = 0; i < 30; i++) { assert.notStrictEqual(S.pickNext(s, engines, 5, false, rng), "c"); assert.notStrictEqual(S.pickNext(s, engines, 5, false, rng), "a"); }
  for (let i = 0; i < 30; i++) assert.notStrictEqual(S.pickNext(s, engines, 3, true, rng), "b", "no computers in b");
  assert.strictEqual(S.pickNext(s, engines, 7, false, rng), null);
  assert.strictEqual(S.pickNext(s, { b: eng("b", 2, 6, false) }, 3, true, rng), null);
});

test("pickNext: no repeats until every fitting game has been used", () => {
  const engines = { a: eng("a", 2, 4), b: eng("b", 2, 4), c: eng("c", 2, 4) };
  let s = S.newSeries({ total: 6, pool: ["a", "b", "c"], order: "random" });
  const rng = mulberry(3), seen = [];
  for (let i = 0; i < 6; i++) { const id = S.pickNext(s, engines, 3, false, rng); seen.push(id); s = S.recordGame(s, { gameId: id, ids: ["p", "q", "r"], groups: [[0], [1], [2]] }); }
  assert.deepStrictEqual(seen.slice(0, 3).sort(), ["a", "b", "c"]); assert.deepStrictEqual(seen.slice(3).sort(), ["a", "b", "c"]);
});

test("publicView: scores by seat, drops people who left", () => {
  let s = S.newSeries({ total: 2, pool: ["a"], order: "random" });
  s = S.recordGame(s, { gameId: "a", ids: ["p", "q", "r"], groups: [[2], [0], [1]] });
  const v = S.publicView(s, [{ id: "r" }, { id: "p" }]);
  assert.deepStrictEqual(v.scores, [3, 2]); assert.strictEqual(v.total, 2); assert.strictEqual(v.played, 1); assert.strictEqual(v.done, false);
  assert.deepStrictEqual(v.last.places, [{ seat: 0, place: 1, points: 3 }, { seat: 1, place: 2, points: 2 }]);
  assert.strictEqual(S.publicView(null, []), null);
});

test("order \"vote\" is a valid way to choose games", () => {
  assert.strictEqual(S.newSeries({ total: 3, pool: ["a"], order: "vote" }).order, "vote");
  assert.throws(() => S.newSeries({ total: 3, pool: ["a"], order: "dice" }));
});

test("pickOffer: up to three different games that fit, never one that does not", () => {
  const engines = { a: eng("a", 2, 4, true), b: eng("b", 3, 6, false), c: eng("c", 2, 2, true), d: eng("d", 2, 8, true), e: eng("e", 2, 8, true) };
  const s = S.newSeries({ total: 5, pool: ["a", "b", "c", "d", "e"], order: "vote" }), rng = mulberry(11);
  for (let i = 0; i < 40; i++) {
    const o = S.pickOffer(s, engines, 3, true, rng);
    assert.strictEqual(o.length, 3); assert.strictEqual(new Set(o).size, 3, "no duplicates");
    o.forEach(id => assert(["a", "d", "e"].includes(id), id + " does not fit 3 players with computers"));
  }
  assert.strictEqual(S.pickOffer(s, engines, 2, false, rng).length, 3, "three of the four that fit two players");
  assert.deepStrictEqual(S.pickOffer(s, engines, 9, false, rng), [], "nothing fits nine players");
  assert.deepStrictEqual(S.pickOffer(S.newSeries({ total: 2, pool: ["a"], order: "vote" }), engines, 3, false, rng), ["a"], "one fitting game is offered alone");
});

test("pickOffer: games not played yet come first, and a skipped game is not offered straight away", () => {
  const engines = { a: eng("a", 2, 4), b: eng("b", 2, 4), c: eng("c", 2, 4), d: eng("d", 2, 4), e: eng("e", 2, 4) };
  let s = S.newSeries({ total: 6, pool: ["a", "b", "c", "d", "e"], order: "vote" }); const rng = mulberry(5);
  s = S.recordGame(s, { gameId: "a", ids: ["p", "q"], groups: [[0], [1]] }); s = S.skipGame(s, "b");
  for (let i = 0; i < 30; i++) assert.deepStrictEqual(S.pickOffer(s, engines, 2, false, rng).sort(), ["c", "d", "e"], "a and b are used, so c d e");
  s = S.skipGame(S.skipGame(s, "c"), "d");                                    // only e is fresh: it is offered with two games that were already used
  const o = S.pickOffer(s, engines, 2, false, rng); assert.strictEqual(o.length, 3); assert(o.includes("e"));
});

test("skipGame: remembers the game, scores nothing, does not count toward the total", () => {
  let s = S.newSeries({ total: 3, pool: ["a", "b"], order: "vote" });
  const t = S.skipGame(s, "a");
  assert.strictEqual(t.played, 0); assert.deepStrictEqual(t.scores, {}); assert.deepStrictEqual(t.used, ["a"]); assert.strictEqual(t.done, false); assert.deepStrictEqual(s.used, [], "the old series is not changed");
  assert.strictEqual(S.skipGame(null, "a"), null);
});

console.log(passed + " passed");
