const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Validation & hidden info
{
  const rng = makeRng(7);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { rotations: 1 } }, rng);
  assert.throws(() => E.act(st, 1, { type: "submit", truths: ["a", "b"], fib: "c" }, rng), /Only A/);
  assert.throws(() => E.act(st, 0, { type: "submit", truths: ["Same", "same "], fib: "other" }, rng), /different/);
  assert.throws(() => E.act(st, 0, { type: "submit", truths: ["", "b"], fib: "c" }, rng), /filled in/);
  assert.throws(() => E.act(st, 0, { type: "submit", truths: ["x".repeat(141), "b"], fib: "c" }, rng), /140/);

  const secretFib = "I secretly built a wooden raft";
  ({ state: st } = E.act(st, 0, { type: "submit", truths: ["I live near a park", "I like mint tea"], fib: secretFib }, rng));
  assert.strictEqual(st.phase, "discuss");
  // Hidden fibIndex must not appear in discuss or vote views
  for (let p = 0; p < 4; p++) {
    const v = E.view(st, p);
    assert.strictEqual(v.fibIndex, undefined);
    assert.ok(!JSON.stringify(v).includes("fibIndex"));
  }
  ({ state: st } = E.act(st, 0, { type: "startVote" }, rng));
  assert.strictEqual(st.phase, "vote");
  const fibIdx = st.statements.indexOf(secretFib);
  assert.ok(fibIdx >= 0 && fibIdx <= 2);

  // Vote concurrently & verify vote privacy
  ({ state: st } = E.act(st, 1, { type: "vote", card: fibIdx }, rng));
  assert.strictEqual(E.view(st, 1).myVote, fibIdx);
  assert.strictEqual(E.view(st, 2).myVote, null);
  assert.strictEqual(E.view(st, 2).votes, undefined);
  assert.throws(() => E.act(st, 0, { type: "vote", card: 0 }, rng), /Storyteller/);
  assert.throws(() => E.act(st, 1, { type: "vote", card: 0 }, rng), /already voted/);

  const wrong = (fibIdx + 1) % 3;
  ({ state: st } = E.act(st, 2, { type: "vote", card: wrong }, rng));
  const res = E.act(st, 3, { type: "vote", card: wrong }, rng);
  st = res.state;
  assert.strictEqual(st.phase, "reveal");
  const rv = E.view(st, 0);
  assert.strictEqual(rv.fibIndex, fibIdx);
  assert.strictEqual(rv.fooledCount, 2);
  assert.deepStrictEqual(rv.deltas, [2, 1, 0, 0]);
  assert.deepStrictEqual(rv.scores, [2, 1, 0, 0]);
  console.log("ok  validation, hidden fibIndex, vote privacy, and scoring");
}

// 2. Full game with bots to over
{
  const rng = makeRng(42);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { rotations: 1 } }, rng);
  const mems = [0, 1, 2, 3].map(() => ({}));
  let steps = 0;
  while (!E.isOver(st) && steps++ < 100) {
    const w = E.waitingOn(st)[0];
    const v = E.view(st, w);
    const a = E.botDecide(v, "hard", mems[w], rng);
    const r = E.act(st, w, a, rng);
    st = r.state;
    mems.forEach((m, i) => E.botObserve(E.view(st, i), r.events, "hard", m));
  }
  assert.ok(E.isOver(st));
  assert.ok(typeof E.view(st, 0).winner === "number");
  console.log("ok  full 4-player bot game finishes cleanly in", steps, "steps");
}
console.log("ALL OK");
