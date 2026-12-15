const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Key privacy for operatives vs spymasters, clue validation, assassin instant loss
{
  const rng = makeRng(13);
  let st = E.newGame({ players: 4, names: ["R1", "B1", "R2", "B2"] }, rng);
  ({ state: st } = E.act(st, 0, { type: "assign" }, rng));
  assert.strictEqual(st.phase, "spymasterClue");

  const sm = st.spymasters[st.turnTeam];
  const op = st.turnTeam === "red" ? 2 : 3;
  const smView = E.view(st, sm);
  const opView = E.view(st, op);
  assert.ok(smView.grid.every(c => typeof c.key === "string"));
  assert.ok(opView.grid.every(c => c.key === undefined));
  assert.ok(!JSON.stringify(opView).includes("assassin"));
  assert.ok(!JSON.stringify(opView).includes("\"key\""));

  // Reject clue matching a grid word (case & accents ignored)
  const firstWord = st.grid[0].word;
  assert.throws(() => E.act(st, sm, { type: "clue", word: firstWord.toLowerCase(), count: 1 }, rng), /grid/);
  assert.throws(() => E.act(st, sm, { type: "clue", word: "two words", count: 1 }, rng), /single word/);

  const resClue = E.act(st, sm, { type: "clue", word: "ZZZCLUE", count: 2 }, rng);
  st = resClue.state;
  assert.ok(!JSON.stringify(resClue.events).includes("assassin"));
  assert.strictEqual(st.phase, "guessing");
  assert.strictEqual(st.guessesLeft, 3);

  // Assassin instant loss
  const assIdx = st.grid.findIndex(c => c.key === "assassin");
  const curTeam = st.turnTeam;
  ({ state: st } = E.act(st, op, { type: "guess", index: assIdx }, rng));
  assert.strictEqual(st.phase, "over");
  assert.strictEqual(st.winner, curTeam === "red" ? "blue" : "red");
  // Full key revealed on game over
  assert.ok(E.view(st, op).grid.every(c => typeof c.key === "string"));
  console.log("ok  key privacy, clue validation, and assassin instant loss");
}
console.log("ALL OK");
