"use strict";
/* Series-mode ranking rules that the generic harness cannot see: node tools/test-rankings.js
   A tie in the score must stay a tie. Engines break ties for their own "winner" field by lowest seat; that must not turn into a first place worth more points. */
const path = require("path"), assert = require("assert");
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const load = id => require(path.join(__dirname, "..", "games", id, "engine.js"));
function finished(id, n) {
  const E = load(id), rng = mulberry(11), pick = a => a[Math.floor(rng() * a.length)];
  let st = E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + i), options: {} }, rng);
  for (let i = 0; i < 20000 && !E.isOver(st); i++) { const p = pick(E.waitingOn(st)); st = E.act(st, p, pick(E.actions(st, p)), rng).state; }
  assert(E.isOver(st), id + " did not finish");
  return { E, st: JSON.parse(JSON.stringify(st)) };
}
let passed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const all = n => [Array.from({ length: n }, (_, i) => i)];

for (const id of ["fakenews", "fib", "eights", "quickdraw"]) test(id + ": equal scores share first place even when the engine's winner field names one seat", () => {
  const { E, st } = finished(id, 3); st.scores = [7, 7, 7]; st.winner = 0;
  assert.deepStrictEqual(E.ranking(st), all(3));
});
test("deepsea: equal banked treasure shares first place", () => {
  const { E, st } = finished("deepsea", 3); st.divers.forEach(d => { d.banked = 9; }); st.winner = 0;
  assert.deepStrictEqual(E.ranking(st), all(3));
});
test("timeline: score first, then lives, and only a full tie shares a place", () => {
  const { E, st } = finished("timeline", 3); st.winner = 0;
  st.scores = [4, 4, 2]; st.lives = [1, 2, 3]; assert.deepStrictEqual(E.ranking(st), [[1], [0], [2]], "same score: more lives ahead");
  st.lives = [2, 2, 3]; assert.deepStrictEqual(E.ranking(st), [[0, 1], [2]], "same score and lives: tied");
});

/* Elimination games: the last one standing is first, then the player knocked out last, and so on back to the first one out.
   Players knocked out by the same action (two stacks lost in one hand) share a place. */
const outOf = (id, e) => id === "beat" ? (e.type === "padMissed" && e.eliminatedNow ? [e.player] : []) : (e.type === "eliminated" ? [e.player] : []);
function playRecording(id, n, seed) {
  const E = load(id), rng = mulberry(seed), pick = a => a[Math.floor(rng() * a.length)], groups = [];
  let st = E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + i), options: id === "holdem" ? { maxHands: 0 } : {} }, rng);
  for (let i = 0; i < 40000 && !E.isOver(st); i++) {
    const p = pick(E.waitingOn(st)), r = E.act(st, p, pick(E.actions(st, p)), rng); st = r.state;
    const g = [].concat(...r.events.map(e => outOf(id, e))); if (g.length) groups.push(g.sort((a, b) => a - b));
  }
  assert(E.isOver(st), id + " did not finish");
  return { E, st: JSON.parse(JSON.stringify(st)), groups };
}
for (const id of ["dice", "beat", "holdem"]) test(id + ": ranking follows the order players were knocked out", () => {
  let checked = 0;
  for (let seed = 1; seed <= 6; seed++) {
    const { E, st, groups } = playRecording(id, 4, seed), rk = E.ranking(st), flat = [].concat(...rk);
    assert.strictEqual(flat.length, 4, "every seat once"); assert.strictEqual(new Set(flat).size, 4);
    const top = rk[0]; assert(top.includes(st.winner), "winner is in the first group");
    const gone = new Set([].concat(...groups));
    const expected = groups.slice().reverse().map(g => g.filter(i => !top.includes(i))).filter(g => g.length);
    assert.deepStrictEqual(rk.slice(1), expected, "seed " + seed + ": places after the winner are the knock-out order, last out first");
    checked++;
  }
  assert.strictEqual(checked, 6);
});
console.log(passed + " passed");
