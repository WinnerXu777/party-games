"use strict";
const assert = require("assert"), E = require("./engine.js"), { mulberry } = require("../../tools/lib/strength.js");
let n = 0; const test = (name, fn) => { try { fn(); n++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const FLEET = [{ len: 5, x: 0, y: 0, dir: "h" }, { len: 4, x: 0, y: 2, dir: "h" }, { len: 3, x: 0, y: 4, dir: "h" }, { len: 3, x: 0, y: 6, dir: "h" }, { len: 2, x: 0, y: 8, dir: "h" }];
const fresh = o => E.newGame({ players: 2, options: o });
const placed = o => { let s = fresh(o); s = E.act(s, 0, { type: "place", ships: FLEET }).state; return E.act(s, 1, { type: "place", ships: FLEET }).state; };
const fire = (s, p, x, y) => E.act(s, p, { type: "fire", x, y });

test("placing: both players place in any order, then battle starts with player 0", () => {
  let s = fresh(); assert.deepStrictEqual(E.waitingOn(s), [0, 1]); assert.strictEqual(E.view(s, 0).placementLegal, false);
  s = E.act(s, 1, { type: "place", ships: FLEET }).state; assert.strictEqual(s.phase, "placing"); assert.strictEqual(s.turn, 0); assert.deepStrictEqual(E.waitingOn(s), [0]); assert.strictEqual(E.view(s, 1).placementLegal, true);
  const r = E.act(s, 0, { type: "place", ships: FLEET }); assert.strictEqual(r.state.phase, "battle"); assert.strictEqual(r.state.turn, 0); assert(r.events.some(e => e.type === "placed"));
});
test("a fleet must be the right ships, on the grid, not overlapping, placed once", () => {
  const s = fresh();
  assert.throws(() => E.act(s, 0, { type: "place", ships: FLEET.slice(1) }), /all 5/);
  assert.throws(() => E.act(s, 0, { type: "place", ships: FLEET.map((x, i) => i === 0 ? { ...x, len: 4 } : x) }), /length/);
  assert.throws(() => E.act(s, 0, { type: "place", ships: FLEET.map((x, i) => i === 0 ? { ...x, x: 7 } : x) }), /fit/);
  assert.throws(() => E.act(s, 0, { type: "place", ships: FLEET.map((x, i) => i === 1 ? { ...x, y: 0 } : x) }), /overlap/);
  const t = E.act(s, 0, { type: "place", ships: FLEET }).state; assert.throws(() => E.act(t, 0, { type: "place", ships: FLEET }), /already/);
});
test("shots answer hit, miss or sunk, and the turn passes", () => {
  let s = placed(); let r = fire(s, 0, 9, 9); assert.strictEqual(r.events[0].result, "miss"); assert.strictEqual(r.state.turn, 1);
  s = r.state; r = fire(s, 1, 0, 8); assert.strictEqual(r.events[0].result, "hit"); s = r.state; s = fire(s, 0, 5, 9).state;
  r = fire(s, 1, 1, 8); assert.strictEqual(r.events[0].result, "sunk"); assert(r.events.some(e => e.type === "sunk" && e.len === 2 && e.by === 1));
  assert.deepStrictEqual(E.view(r.state, 1).enemyBoard.sunkShips, [2]);
  assert.deepStrictEqual(E.view(r.state, 1).enemyBoard.shots.map(x => x.result), ["sunk", "sunk"]);           // earlier hit on that ship is relabelled
});
test("the enemy fleet is never in your view until the game is over; your own is", () => {
  const s = placed(), v = E.view(s, 0);
  assert.strictEqual(v.myBoard.ships.length, 5); assert.strictEqual("ships" in v.enemyBoard, false); assert.deepStrictEqual(v.enemyBoard.shots, []);
  assert.strictEqual(E.view(s, null).myBoard.ships.length, 0);
});
test("illegal shots: out of turn, off the grid, twice at the same square, before battle", () => {
  const s = placed(); assert.throws(() => fire(s, 1, 0, 0), /not your turn/); assert.throws(() => fire(s, 0, 10, 0), /grid/);
  const t = fire(fire(s, 0, 9, 9).state, 1, 9, 9).state; assert.throws(() => fire(t, 0, 9, 9), /already/);
  assert.throws(() => fire(fresh(), 0, 1, 1), /Place your fleet/);
});
test("sinking the last ship wins and reveals the enemy fleet", () => {
  let s = placed(), k = 0; const targets = FLEET.flatMap(sh => Array.from({ length: sh.len }, (_, i) => [sh.x + i, sh.y]));
  for (const [x, y] of targets) { s = fire(s, 0, x, y).state; if (s.phase === "over") break; s = fire(s, 1, 9 - Math.floor(k / 10), k++ % 10).state; }
  assert.strictEqual(s.phase, "over"); const v = E.view(s, 1); assert.strictEqual(v.winner, 0); assert.strictEqual(v.enemyBoard.ships.length, 5);
  assert.strictEqual(E.view(s, 0).enemyBoard.ships.length, 5); assert.deepStrictEqual(E.actions(s, 0), []);
  assert.throws(() => fire(s, 1, 0, 0), /over/);
});
test("salvo: one shot per surviving ship, then the turn passes", () => {
  let s = placed({ salvo: true }); assert.strictEqual(E.view(s, 0).shotsLeft, 5);
  for (let i = 0; i < 4; i++) { s = fire(s, 0, 9, i).state; assert.strictEqual(s.turn, 0); }
  const r = fire(s, 0, 9, 4); assert.strictEqual(r.state.turn, 1); assert(r.events.some(e => e.type === "turnChanged")); assert.strictEqual(E.view(r.state, 1).shotsLeft, 5);
});
test("shots to win a whole game against a random fleet: hard < medium < easy", () => {
  const avg = lv => { let tot = 0; const G = 25; for (let seed = 1; seed <= G; seed++) { const rng = mulberry(40 + seed); let s = E.newGame({ players: 2 }, rng), mem = [{}, {}];
    for (let i = 0; i < 600 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; const lvl = p === 0 ? lv : "easy"; s = E.act(s, p, E.botDecide(E.view(s, p), lvl, mem[p], rng), rng).state; if (!E.isOver(s) && s.phase === "battle" && p === 0 && s.turn === 0) continue; } tot += s.shots[0].length; } return tot / G; };
  const e = avg("easy"), m = avg("medium"), h = avg("hard"); console.log(`      shots to sink the fleet: easy ${e.toFixed(1)}, medium ${m.toFixed(1)}, hard ${h.toFixed(1)}`);
  assert(h < m && m < e);
});
console.log("\n" + n + " tests passed");
