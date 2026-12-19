const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Truth hidden before reveal, real-answer rejection, merged identical fakes, no self-vote, scoring
{
  const rng = makeRng(11);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { rounds: 4, category: "mixed" } }, rng);
  const realTruth = st.current.truth;
  assert.ok(!JSON.stringify(E.view(st, 0)).includes(realTruth));
  assert.throws(() => E.act(st, 0, { type: "submit", text: realTruth }, rng), /real answer/i);

  ({ state: st } = E.act(st, 0, { type: "submit", text: "A brass lantern hook" }, rng));
  ({ state: st } = E.act(st, 1, { type: "submit", text: "a brass lantern hook!" }, rng)); // identical after norm -> merged
  ({ state: st } = E.act(st, 2, { type: "submit", text: "A pickled melon rind" }, rng));
  ({ state: st } = E.act(st, 3, { type: "submit", text: "A velvet coat button" }, rng));
  assert.strictEqual(st.phase, "vote");
  // 4 players with 2 identical fakes -> 3 unique fakes + 1 truth = 4 entries
  assert.strictEqual(E.view(st, 0).entries.length, 4);
  // Check hidden truth flag is never in vote view
  assert.ok(!JSON.stringify(E.view(st, 0)).includes("isTruth"));
  const v0 = E.view(st, 0);
  const myCard = v0.entries.find(e => e.isMine);
  assert.throws(() => E.act(st, 0, { type: "vote", entryId: myCard.id }, rng), /own fake/);

  const truthCard = st.entries.find(e => e.isTruth);
  const mergedCard = st.entries.find(e => e.authors.length === 2);
  ({ state: st } = E.act(st, 0, { type: "vote", entryId: truthCard.id }, rng));
  ({ state: st } = E.act(st, 1, { type: "vote", entryId: truthCard.id }, rng));
  ({ state: st } = E.act(st, 2, { type: "vote", entryId: mergedCard.id }, rng));
  ({ state: st } = E.act(st, 3, { type: "vote", entryId: mergedCard.id }, rng));
  assert.strictEqual(st.phase, "reveal");
  // p0 and p1 each got +2 (truth) +2 (both p2 & p3 picked their merged fake) = 4
  assert.deepStrictEqual(E.view(st, 0).deltas, [4, 4, 0, 0]);
  console.log("ok  truth rejection, hidden truth, merged fakes, no self-vote, and scoring");
}

// 2. Full bot game
{
  const rng = makeRng(99);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { rounds: 4 } }, rng);
  let steps = 0;
  while (!E.isOver(st) && steps++ < 200) {
    const w = E.waitingOn(st)[0];
    const a = E.botDecide(E.view(st, w), "hard", {}, rng);
    ({ state: st } = E.act(st, w, a, rng));
  }
  assert.ok(E.isOver(st));
  console.log("ok  full 4-round bot game finishes cleanly in", steps, "steps");
}
// Laws and Animals can be chosen as categories on their own
for (const cat of ["laws", "animals"]) {
  const st = E.newGame({ players: 3, options: { category: cat, rounds: 4 } }, makeRng(5));
  assert.strictEqual(st.options.category, cat);
  assert.strictEqual(E.view(st, 0).prompt.category, cat);
}
console.log("ok  laws and animals are categories of their own");
console.log("ALL OK");
