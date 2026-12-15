"use strict";
const E = require("./engine.js"), assert = require("assert"), lots = require("./content/lots.json").lots;
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const mul = a => () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
function game(n, seq, over) { const s = E.newGame({ players: n, names: ["A", "B", "C", "D", "E", "F", "G", "H"].slice(0, n), options: { rounds: 4 } }, mul(3)); if (seq) s.lots = seq; return Object.assign(s, over || {}); }
const L = (kind, value, name) => ({ name: name || kind + value, kind, value, blurb: "x" });
function bidAll(s, amounts) { s = E.act(s, 0, { type: "openBidding" }).state; amounts.forEach((a, i) => { s = E.act(s, i, { type: "bid", amount: a }).state; }); return s; }

t("setup: 3-8 players, a mix of lots, everyone starts with the same coins", () => {
  const s = E.newGame({ players: 4, options: { rounds: 8 } }, mul(1)); assert.strictEqual(s.lots.length, 8); assert.deepStrictEqual(s.coins, [100, 100, 100, 100]);
  const k = {}; s.lots.forEach(l => k[l.kind] = (k[l.kind] || 0) + 1); assert.deepStrictEqual(k, { luxury: 4, cursed: 2, mystery: 2 });
  assert.strictEqual(new Set(s.lots.map(l => l.name)).size, 8);
});
t("a mystery lot's value is hidden until the gavel; other bids stay hidden during bidding", () => {
  let s = game(3, [L("mystery", 30), L("luxury", 10), L("luxury", 12), L("luxury", 14)]);
  assert.strictEqual(E.view(s, 0).lot.value, null); s = E.act(s, 0, { type: "openBidding" }).state; assert.strictEqual(E.view(s, 0).lot.value, null);
  s = E.act(s, 1, { type: "bid", amount: 25 }).state; const v = E.view(s, 0), j = JSON.stringify(v);
  assert.deepStrictEqual(v.hasBid, [false, true, false]); assert.strictEqual(v.bids, undefined); assert(!j.includes("25") || !/"bids"/.test(j)); assert.strictEqual(E.view(s, 1).myBid, 25); assert.strictEqual(E.view(s, 0).myBid, null);
  s = E.act(E.act(s, 0, { type: "bid", amount: 5 }).state, 2, { type: "bid", amount: 8 }).state; const g = E.view(s, 0);
  assert.strictEqual(g.phase, "gavel"); assert.strictEqual(g.lot.value, 30); assert.deepStrictEqual(g.bids, [5, 25, 8]); assert.strictEqual(g.outcome.status, "sold"); assert.strictEqual(g.outcome.winner, 1);
});
t("highest bidder pays and gains the lot value", () => {
  const s = bidAll(game(3, [L("luxury", 20), L("luxury", 1), L("luxury", 1), L("luxury", 1)]), [10, 30, 5]), v = E.view(s, 0);
  assert.deepStrictEqual(v.coins, [100, 70, 100]); assert.deepStrictEqual(v.estate, [0, 20, 0]); assert.deepStrictEqual(v.outcome.paid, [0, 30, 0]);
});
t("a tie for highest is a no-sale and nobody pays", () => {
  const v = E.view(bidAll(game(3, [L("luxury", 20), L("luxury", 1), L("luxury", 1), L("luxury", 1)]), [30, 30, 5]), 0);
  assert.strictEqual(v.outcome.status, "no_sale"); assert.strictEqual(v.outcome.winner, null); assert.deepStrictEqual(v.coins, [100, 100, 100]);
});
t("cursed lot: the strictly lowest bidder takes it free, the rest pay their bids", () => {
  const v = E.view(bidAll(game(3, [L("cursed", -12), L("luxury", 1), L("luxury", 1), L("luxury", 1)]), [0, 5, 9]), 0);
  assert.strictEqual(v.outcome.status, "cursed"); assert.strictEqual(v.outcome.winner, 0); assert.deepStrictEqual(v.coins, [100, 95, 91]); assert.deepStrictEqual(v.estate, [-12, 0, 0]); assert.deepStrictEqual(v.outcome.paid, [0, 5, 9]);
});
t("cursed lot: a tie for lowest fizzles and everyone still pays", () => {
  const v = E.view(bidAll(game(3, [L("cursed", -12), L("luxury", 1), L("luxury", 1), L("luxury", 1)]), [2, 2, 9]), 0);
  assert.strictEqual(v.outcome.status, "fizzled"); assert.strictEqual(v.outcome.winner, null); assert.deepStrictEqual(v.coins, [98, 98, 91]);
});
t("bids are validated and locked once placed", () => {
  let s = E.act(game(3), 0, { type: "openBidding" }).state;
  assert.throws(() => E.act(s, 0, { type: "bid", amount: 101 }), /only have 100/); assert.throws(() => E.act(s, 0, { type: "bid", amount: -1 }), /less than 0/);
  assert.throws(() => E.act(s, 0, { type: "bid", amount: 2.5 }), /whole number/); assert.throws(() => E.act(s, 0, { type: "bid", amount: "" }), /whole number/);
  s = E.act(s, 0, { type: "bid", amount: 5 }).state; assert.throws(() => E.act(s, 0, { type: "bid", amount: 6 }), /already locked/);
});
t("the input state is never changed", () => {
  const s = E.act(game(3), 0, { type: "openBidding" }).state, j = JSON.stringify(s); E.act(s, 1, { type: "bid", amount: 3 }); assert.strictEqual(JSON.stringify(s), j);
});
t("waitingOn: the auctioneer rotates; during bidding it lists the seats that have not bid", () => {
  let s = game(3); assert.deepStrictEqual(E.waitingOn(s), [0]); s = E.act(s, 0, { type: "openBidding" }).state; assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]);
  s = E.act(s, 1, { type: "bid", amount: 1 }).state; assert.deepStrictEqual(E.waitingOn(s), [0, 2]); assert.strictEqual(E.view(s, 0).turn, undefined);
  s = E.act(E.act(s, 0, { type: "bid", amount: 1 }).state, 2, { type: "bid", amount: 1 }).state; assert.deepStrictEqual(E.waitingOn(s), [0]);
  s = E.act(s, 0, { type: "next" }).state; assert.deepStrictEqual(E.waitingOn(s), [1]);
});
t("the final gavel ends the game: the poorest are out, the best estate among the rest wins", () => {
  let s = game(4, [L("luxury", 5), L("luxury", 5), L("luxury", 5), L("luxury", 5)]); s.round = 4; s.coins = [50, 10, 70, 60]; s.collections = [[L("luxury", 30)], [L("luxury", 90)], [L("luxury", 20)], [L("luxury", 25)]];
  s = bidAll(s, [0, 0, 0, 0]); s = E.act(s, 3, { type: "next" }).state; const v = E.view(s, 0);
  assert.strictEqual(v.phase, "over"); assert.deepStrictEqual(v.eliminated, [1]); assert.strictEqual(v.winner, 0);
});
t("estate ties go to the player with more coins; a full tie eliminates nobody", () => {
  let s = game(3, [L("luxury", 5), L("luxury", 5), L("luxury", 5), L("luxury", 5)]); s.round = 4; s.coins = [40, 60, 50]; s.collections = [[L("luxury", 20)], [L("luxury", 20)], [L("luxury", 20)]];
  let v = E.view(E.act(bidAll(s, [0, 0, 0]), 0, { type: "next" }).state, 0); assert.deepStrictEqual(v.eliminated, [0]); assert.strictEqual(v.winner, 1);
  s.coins = [50, 50, 50]; v = E.view(E.act(bidAll(s, [0, 0, 0]), 0, { type: "next" }).state, 0); assert.deepStrictEqual(v.eliminated, []);
});
t("bots: hard beats easy over 80 four-player games; nobody throws or bids illegally", () => {
  const lv = ["easy", "hard", "easy", "hard"]; let e = 0, h = 0;
  for (let g = 0; g < 80; g++) { const r = mul(g + 40), mem = [{}, {}, {}, {}]; let s = E.newGame({ players: 4 }, r), k = 0;
    while (!E.isOver(s) && k++ < 500) { const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv[p], mem[p], r), o = E.act(s, p, a); for (let q = 0; q < 4; q++) E.botObserve(E.view(o.state, q), o.events, lv[q], mem[q]); s = o.state; }
    const w = E.view(s, 0).winner; if (lv[w] === "hard") h++; else e++; }
  console.log("     wins: easy seats " + e + ", hard seats " + h); assert(h > e);
});
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
