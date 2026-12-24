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
// The owner of a book turns its pages, anyone can crown, and the reveal names whose turn it is
const run = (o, n, seed) => { const rng = makeRng(seed); let st = E.newGame({ players: n, options: o }, rng); while (st.phase !== "reveal") { const w = E.waitingOn(st)[0]; st = E.act(st, w, E.actions(st, w)[0], rng).state; } return st; };
{
  let st = run({}, 5, 3);
  assert.deepStrictEqual(E.waitingOn(st), [0]); assert.throws(() => E.act(st, 1, { type: "revealNext" }), /book/); assert.throws(() => E.act(st, null, { type: "crown", chain: 1 }), /player/);
  for (let k = 0; k < 5; k++) st = E.act(st, 0, { type: "revealNext" }).state;
  assert.strictEqual(E.view(st, 2).turn, 1); assert.deepStrictEqual(E.waitingOn(st), [1]); assert.throws(() => E.act(st, 0, { type: "revealNext" }), /book/);
  st = E.act(st, 3, { type: "crown", chain: 1 }).state; st = E.act(st, 4, { type: "crown", chain: 1 }).state; st = E.act(st, 4, { type: "crown", chain: 2 }).state;
  assert.deepStrictEqual(E.view(st, 4).crowns, [0, 1, 1, 0, 0]); assert.strictEqual(E.view(st, 4).myCrown, 2); assert.strictEqual(E.view(st, 0).myCrown, null); assert.strictEqual("myCrown" in E.view(st, null), false);
  while (!E.isOver(st)) st = E.act(st, E.waitingOn(st)[0], { type: "revealNext" }).state;
  const a = E.awards(st); assert(a.filter(x => x.title === "Book of the evening").length === 2 && a.some(x => x.title === "Less is more"));
  console.log("ok  owners turn their own books; crowns; awards");
}
// Copycat: write, draw, copy..., describe. The drawing is shown once, and an empty copy hands the drawing on
for (const n of [4, 5, 8]) {
  const rng = makeRng(n); let st = E.newGame({ players: n, options: { mode: "copycat" } }, rng); const tasks = [];
  while (st.phase !== "reveal") {
    const w = E.waitingOn(st)[0], v = E.view(st, w); if (w === 0) tasks.push(v.task);
    if (v.task === "copy") {
      assert(Array.isArray(v.input) && v.input.length); assert.strictEqual(E.deadline(st).ms, 60000 + 3000 + 5000);
      st = E.act(st, w, { type: "looked" }).state; assert.strictEqual(E.view(st, w).input, null, "gone after the look"); assert.strictEqual(E.view(st, w).iLooked, true);
      if (w === 1) { const o = st.chains.map(c => c.length); st = E.act(st, w, { type: "submitDrawing", strokes: [] }).state; const c = st.chains.find((c, i) => c.length > o[i]); if (c) { const [a, b] = c.slice(-2); assert.deepStrictEqual(a.data, b.data); assert(b.missed); } continue; }
      st = E.act(st, w, { type: "submitDrawing", strokes: [{ color: "#222222", width: .02, points: [[.1, .1], [.5, .9]] }] }).state; continue;
    }
    assert.throws(() => E.act(st, w, { type: "looked" }), /memorise/); st = E.act(st, w, E.actions(st, w)[0]).state;
  }
  assert.deepStrictEqual(tasks, ["write", "draw"].concat(Array(n - 3).fill("copy"), "describe")); assert(st.chains.every(c => c.length === n));
}
console.log("ok  copycat: one look, then from memory, and a description at the end");
// Packed strokes: the same drawing in a quarter of the space
{
  const pts = Array.from({ length: 300 }, (_, i) => [i / 300, Math.round(500 + 400 * Math.sin(i / 20)) / 1000].map(x => Math.round(x * 1000) / 1000)), st = run({}, 4, 9), s2 = E.act(E.newGame({ players: 4 }), 0, { type: "submitText", text: "x" }).state;
  let g = s2; for (let i = 1; i < 4; i++) g = E.act(g, i, { type: "submitText", text: "x" }).state;
  const p = E.pack(pts); assert.strictEqual(p.length, 1200); g = E.act(g, 0, { type: "submitDrawing", strokes: [{ color: "#C34F43", width: .02, p }] }).state;
  assert.deepStrictEqual(g.chains.flat().find(x => x.kind === "drawing").data[0], { color: "#c34f43", width: .02, points: pts });
  assert.throws(() => E.act(g, 1, { type: "submitDrawing", strokes: [{ p: "A".repeat(1604) }] }), /too long/); assert.throws(() => E.act(g, 1, { type: "submitDrawing", strokes: [{ p: "AA!A" }] }), /Bad/); assert(st);
  console.log("ok  packed strokes");
}
console.log("ALL OK");
