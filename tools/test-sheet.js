/* What the series results sheet says: node tools/test-sheet.js  (pure model, no browser) */
"use strict";
const assert = require("assert"), { sheetModel, clockText } = require("../platform/room-shell.js");
let n = 0, bad = 0; const test = (name, fn) => { n++; try { fn(); console.log("ok  ", name); } catch (e) { bad++; console.log("FAIL", name, "\n     ", e.message); } };
const players = ["Ann", "Bea", "Cal"].map(name => ({ name }));
const snap = (series, o) => Object.assign({ players, you: 0, host: 0, status: "over", series }, o || {});
const sr = o => Object.assign({ total: 3, played: 1, done: false, counted: true, scores: [3, 1.5, 1.5], last: { places: [{ seat: 0, place: 1, points: 3 }, { seat: 1, place: 2, points: 1.5 }, { seat: 2, place: 2, points: 1.5 }] } }, o);

test("a tie in this game is labelled, and the sheet says why the points are halves", () => {
  const m = sheetModel(snap(sr()));
  assert.deepStrictEqual(m.rows.map(r => [r.name, r.place, r.tied, r.gain, r.total]), [["Ann", 1, false, 3, 3], ["Bea", 2, true, 1.5, 1.5], ["Cal", 2, true, 1.5, 1.5]]);
  assert(/share/i.test(m.sub), "sub line explains shared points, got: " + m.sub);
});
test("no tie means no tie wording", () => {
  const m = sheetModel(snap(sr({ scores: [3, 2, 1], last: { places: [{ seat: 0, place: 1, points: 3 }, { seat: 1, place: 2, points: 2 }, { seat: 2, place: 3, points: 1 }] } })));
  assert(m.rows.every(r => !r.tied)); assert(!/share|tied/i.test(m.sub), m.sub);
});
test("the last game's sheet is the final table: ordered by series total, not by that game's places", () => {
  const m = sheetModel(snap(sr({ played: 3, done: true, scores: [4, 9, 5], last: { places: [{ seat: 0, place: 1, points: 3 }, { seat: 2, place: 2, points: 2 }, { seat: 1, place: 3, points: 1 }] } })));
  assert.deepStrictEqual(m.rows.map(r => [r.name, r.place, r.total, r.gain]), [["Bea", 1, 9, 1], ["Cal", 2, 5, 2], ["Ann", 3, 4, 3]]);
  assert(/final/i.test(m.title)); assert(/Winner: Bea/.test(m.sub), m.sub);
});
test("a tie for first in the final table names every winner and shares place 1", () => {
  const m = sheetModel(snap(sr({ played: 3, done: true, scores: [7, 7, 4], last: { places: [{ seat: 0, place: 1, points: 3 }, { seat: 1, place: 2, points: 2 }, { seat: 2, place: 3, points: 1 }] } })));
  assert.deepStrictEqual(m.rows.map(r => [r.name, r.place, r.tied]), [["Ann", 1, true], ["Bea", 1, true], ["Cal", 3, false]]);
  assert(/Winners: Ann and Bea \(tied\)/.test(m.sub), m.sub);
});
test("the running table between games shares places for equal totals", () => {
  const m = sheetModel(snap(sr({ counted: null, scores: [5, 5, 2] }), { status: "playing" }));
  assert.deepStrictEqual(m.rows.map(r => [r.name, r.place, r.tied]), [["Ann", 1, true], ["Bea", 1, true], ["Cal", 3, false]]);
  assert.strictEqual(m.showPoints, false);
});
test("a game that did not count says so and leaves the totals", () => {
  const m = sheetModel(snap(sr({ counted: false, scores: [3, 1.5, 1.5] })));
  assert(/did not count/i.test(m.title)); assert.strictEqual(m.showPoints, false);
});
test("my own row is marked", () => { assert.deepStrictEqual(sheetModel(snap(sr(), { you: 2 })).rows.map(r => r.me), [false, false, true]); });
test("the round clock reads minutes and seconds, rounds up, and never goes negative", () => {
  assert.strictEqual(clockText(42000), "0:42"); assert.strictEqual(clockText(65000), "1:05"); assert.strictEqual(clockText(41100), "0:42");
  assert.strictEqual(clockText(0), "0:00"); assert.strictEqual(clockText(-500), "0:00"); assert.strictEqual(clockText(600000), "10:00");
});
console.log(bad ? bad + " of " + n + " FAILED" : n + " passed"); process.exit(bad ? 1 : 0);
