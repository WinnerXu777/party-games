const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Chain privacy: each player sees ONLY the single previous link in their assigned chain, never other chains; no `turn` key
{
  const rng = makeRng(5);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"] }, rng);
  assert.strictEqual(E.view(st, 0).turn, undefined);
  const secrets = ["SecretLlama0", "SecretWhale1", "SecretOtter2", "SecretGecko3"];
  for (let i = 0; i < 4; i++) ({ state: st } = E.act(st, i, { type: "submitText", text: secrets[i] }, rng));
  assert.strictEqual(st.phase, "round");
  assert.strictEqual(E.view(st, 0).task, "draw");
  // Player 1 receives Player 0's phrase and must NOT see Player 1/2/3's phrases
  const v1 = E.view(st, 1);
  assert.strictEqual(v1.input, "SecretLlama0");
  assert.ok(!JSON.stringify(v1).includes("SecretWhale1"));
  assert.ok(!JSON.stringify(v1).includes("SecretOtter2"));
  assert.ok(!JSON.stringify(v1).includes("SecretGecko3"));

  // Reject over-cap strokes
  const hugePts = Array.from({ length: 401 }, (_, i) => [i, i]);
  assert.throws(() => E.act(st, 0, { type: "submitDrawing", strokes: [{ color: "#222222", width: 6, points: hugePts }] }, rng), /too long/);
  console.log("ok  chain privacy, no turn key, and stroke caps");
}

// 2. Full 4-player game to reveal -> over
{
  const rng = makeRng(21);
  let st = E.newGame({ players: 4, names: ["A", "B", "C", "D"] }, rng);
  let steps = 0;
  while (!E.isOver(st) && steps++ < 100) {
    const w = E.waitingOn(st)[0];
    ({ state: st } = E.act(st, w, E.autoplay(st, w), rng));
  }
  assert.ok(E.isOver(st));
  assert.strictEqual(E.view(st, 0).chains.length, 4);
  console.log("ok  full 4-player chain + storybook reveal completes in", steps, "steps");
}
// Room clock: a step ends on the server's clock (seat null), filling in for anyone who has not submitted
{
  const rng = makeRng(8);
  let st = E.newGame({ players: 4, options: { writeSeconds: 30 } }, rng);
  const d = E.deadline(st);
  assert.deepStrictEqual(d, { key: "step0", ms: 33000, action: { type: "timeUp" } });
  assert.strictEqual(E.view(st, 0).clockGraceMs, 3000);
  st = E.act(st, 1, { type: "submitText", text: "A whale in a hat" }, rng).state;
  assert.throws(() => E.act(st, 2, { type: "timeUp" }, rng), /clock/);
  const r = E.act(st, null, d.action, rng); st = r.state;
  assert.strictEqual(r.events.filter(e => e.timedOut).length, 3, "three players filled in");
  assert.strictEqual(st.round, 1); assert.notStrictEqual(E.deadline(st).key, d.key, "the next step gets a new clock");
  assert(st.chains.every(c => c.length === 1), "every chain got exactly one link");
  console.log("ok  room clock fills in missing steps as seat null");
}
console.log("ALL OK");
