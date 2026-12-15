const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Role privacy, loyal cannot sabotage, 5 rejections = saboteurs win
{
  const rng = makeRng(23);
  let st = E.newGame({ players: 5, names: ["A", "B", "C", "D", "E"] }, rng);
  for (let i = 0; i < 5; i++) {
    const v = E.view(st, i);
    if (v.myRole === "loyal") assert.strictEqual(v.knownSaboteurs, undefined);
    else assert.strictEqual(v.knownSaboteurs.length, 2);
    assert.strictEqual(v.rolesRevealed, undefined);
    ({ state: st } = E.act(st, i, { type: "seen" }, rng));
  }
  assert.strictEqual(st.phase, "propose");

  // 5 consecutive rejections -> saboteurs win
  let sRej = st;
  for (let r = 0; r < 5; r++) {
    const L = sRej.leader;
    ({ state: sRej } = E.act(sRej, L, { type: "propose", crew: [0, 1] }, rng));
    for (let i = 0; i < 5; i++) ({ state: sRej } = E.act(sRej, i, { type: "vote", approve: false }, rng));
    if (r < 4) ({ state: sRej } = E.act(sRej, L, { type: "next" }, rng));
  }
  assert.strictEqual(sRej.phase, "over");
  assert.strictEqual(sRej.winner, "saboteurs");

  // Loyal cannot sabotage
  const loyalIdx = st.roles.indexOf("loyal");
  const otherIdx = (loyalIdx + 1) % 5;
  ({ state: st } = E.act(st, st.leader, { type: "propose", crew: [loyalIdx, otherIdx] }, rng));
  for (let i = 0; i < 5; i++) ({ state: st } = E.act(st, i, { type: "vote", approve: true }, rng));
  ({ state: st } = E.act(st, st.leader, { type: "next" }, rng));
  assert.throws(() => E.act(st, loyalIdx, { type: "mission", success: false }, rng), /Loyal/);
  console.log("ok  role privacy, 5-rejection loss, and loyal-only success");
}

// 2. Win-rate table across bot levels (200 games per matchup)
function simMatchup(loyalLvl, sabLvl, games) {
  let loyalWins = 0;
  for (let g = 0; g < games; g++) {
    const rng = makeRng(1000 + g * 31);
    let st = E.newGame({ players: 6, names: ["A", "B", "C", "D", "E", "F"] }, rng);
    const mems = Array.from({ length: 6 }, () => ({}));
    let steps = 0;
    while (!E.isOver(st) && steps++ < 400) {
      const w = E.waitingOn(st)[0];
      const lvl = st.roles[w] === "loyal" ? loyalLvl : sabLvl;
      const r = E.act(st, w, E.botDecide(E.view(st, w), lvl, mems[w], rng), rng);
      st = r.state;
      mems.forEach((m, i) => E.botObserve(E.view(st, i), r.events, lvl, m));
    }
    assert.ok(E.isOver(st));
    if (st.winner === "loyals") loyalWins++;
  }
  return Math.round((loyalWins / games) * 100);
}

const rHH = simMatchup("hard", "hard", 120);
const rHE = simMatchup("hard", "easy", 120);
const rEH = simMatchup("easy", "hard", 120);
console.log(`    loyal win% (6p, 120g): hard-vs-hard=${rHH}%  hard-vs-easy=${rHE}%  easy-vs-hard=${rEH}%`);
assert.ok(rHE >= rEH, "hard loyals vs easy sabs should beat easy loyals vs hard sabs");
console.log("ALL OK");
