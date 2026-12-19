const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Prompt hidden from everyone except the actor; got/correct, skips, timeUp, scoring
{
  const rng = makeRng(17);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { teams: 2, rounds: 1, skips: 2 } }, rng);
  assert.strictEqual(st.phase, "teamSetup");
  ({ state: st } = E.act(st, 0, { type: "next" }, rng));
  assert.strictEqual(st.phase, "ready");
  const actor = st.actor;
  ({ state: st } = E.act(st, actor, { type: "start" }, rng));
  assert.strictEqual(st.phase, "acting");

  const actorView = E.view(st, actor);
  assert.ok(typeof actorView.prompt === "string" && actorView.prompt.length > 0);
  for (let p = 0; p < 4; p++) {
    if (p === actor) continue;
    const v = E.view(st, p);
    assert.strictEqual(v.prompt, undefined);
    assert.ok(!JSON.stringify(v).includes(actorView.prompt));
  }

  ({ state: st } = E.act(st, actor, { type: "got" }, rng));
  ({ state: st } = E.act(st, actor, { type: "correct" }, rng));
  assert.strictEqual(E.view(st, actor).turnScore, 2);
  ({ state: st } = E.act(st, actor, { type: "skip" }, rng));
  ({ state: st } = E.act(st, actor, { type: "skip" }, rng));
  assert.throws(() => E.act(st, actor, { type: "skip" }, rng), /No skips/);
  ({ state: st } = E.act(st, actor, { type: "timeUp" }, rng));
  assert.strictEqual(st.phase, "turnResult");
  assert.strictEqual(E.view(st, 0).guessedPrompts.length, 2);
  console.log("ok  prompt privacy, got/correct, skip limit, and turnResult");
}

// 2. Full game runs to over
{
  const rng = makeRng(33);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"], options: { teams: 2, rounds: 1 } }, rng);
  let steps = 0;
  while (!E.isOver(st) && steps++ < 100) {
    const w = E.waitingOn(st)[0];
    ({ state: st } = E.act(st, w, E.autoplay(st, w), rng));
  }
  assert.ok(E.isOver(st));
  console.log("ok  full game finishes cleanly in", steps, "steps");
}
// Room clock: the acting turn ends on the server's clock (seat null); nothing else is timed
{
  const rng = makeRng(31);
  let st = E.newGame({ players: 4, options: { turnSeconds: 45 } }, rng);
  assert.strictEqual(E.deadline(st), null, "no clock before acting");
  st = E.act(st, 0, { type: "next" }, rng).state;
  st = E.act(st, st.actor, { type: "start" }, rng).state;
  const d = E.deadline(st);
  assert.deepStrictEqual(d, { key: "turn0", ms: 45000, action: { type: "timeUp" } });
  const other = (st.actor + 1) % st.n;
  assert.throws(() => E.act(st, other, { type: "timeUp" }, rng), /controls the acting phone/);
  st = E.act(st, null, d.action, rng).state;
  assert.strictEqual(st.phase, "turnResult"); assert.strictEqual(E.deadline(st), null);
  console.log("ok  room clock ends the acting turn as seat null");
}
console.log("ALL OK");
