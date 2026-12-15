const assert = require("assert");
const E = require("./engine.js");
function makeRng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 1. Role privacy, concurrent night resolution (doctor save + seer check), day vote tie = nobody out
{
  const rng = makeRng(19);
  let st = E.newGame({ players: 6, names: ["A", "B", "C", "D", "E", "F"] }, rng);
  const wolves = st.roles.map((r, i) => (r === "wolf" ? i : -1)).filter(i => i >= 0);
  const seer = st.roles.indexOf("seer");
  const doctor = st.roles.indexOf("doctor");
  const vil = st.roles.indexOf("villager");

  // Villager view must never expose wolves, seer, or doctor
  const vv = E.view(st, vil);
  assert.strictEqual(vv.myRole, "villager");
  assert.strictEqual(vv.myTeammates, undefined);
  assert.strictEqual(vv.rolesRevealed, undefined);
  const copy = Object.assign({}, vv);
  delete copy.id; delete copy.options;
  assert.ok(!JSON.stringify(copy).includes("wolf"));
  assert.ok(!JSON.stringify(copy).includes("seer"));
  assert.ok(!JSON.stringify(copy).includes("doctor"));

  for (let i = 0; i < 6; i++) ({ state: st } = E.act(st, i, { type: "seen" }, rng));
  assert.strictEqual(st.phase, "night");

  // Wolves target vil, doctor saves vil, seer checks wolves[0]
  wolves.forEach(w => { ({ state: st } = E.act(st, w, { type: "nightPick", target: vil }, rng)); });
  ({ state: st } = E.act(st, seer, { type: "nightPick", target: wolves[0] }, rng));
  ({ state: st } = E.act(st, doctor, { type: "nightPick", target: vil }, rng));
  assert.strictEqual(st.phase, "dawn");
  assert.strictEqual(st.dawn.saved, true);
  assert.strictEqual(st.dawn.died.length, 0);
  assert.strictEqual(E.view(st, seer).seerChecks[wolves[0]], true);
  assert.strictEqual(E.view(st, vil).seerChecks, undefined);

  // Tie vote -> nobody eliminated
  ({ state: st } = E.act(st, 0, { type: "advance" }, rng));
  ({ state: st } = E.act(st, 0, { type: "endDiscussion" }, rng));
  [0, 1, 2].forEach(i => { ({ state: st } = E.act(st, i, { type: "vote", target: 3 }, rng)); });
  [3, 4, 5].forEach(i => { ({ state: st } = E.act(st, i, { type: "vote", target: 0 }, rng)); });
  assert.strictEqual(st.phase, "voteResult");
  assert.strictEqual(st.voteResult.eliminated, null);
  console.log("ok  role privacy, doctor save, seer check privacy, and tie vote");
}

// 2. Bot win-rate measurement (6 players, 150 games each)
function sim(vilLvl, wolfLvl, games) {
  let vilWins = 0;
  for (let g = 0; g < games; g++) {
    const rng = makeRng(5000 + g * 37);
    let st = E.newGame({ players: 6, names: ["A", "B", "C", "D", "E", "F"] }, rng);
    const mems = Array.from({ length: 6 }, () => ({}));
    let steps = 0;
    while (!E.isOver(st) && steps++ < 250) {
      const w = E.waitingOn(st)[0];
      const lvl = st.roles[w] === "wolf" ? wolfLvl : vilLvl;
      const r = E.act(st, w, E.botDecide(E.view(st, w), lvl, mems[w], rng), rng);
      st = r.state;
      mems.forEach((m, i) => E.botObserve(E.view(st, i), r.events, lvl, m));
    }
    assert.ok(E.isOver(st));
    if (st.winner === "villagers") vilWins++;
  }
  return Math.round((vilWins / games) * 100);
}

const hVe = sim("hard", "easy", 150);
const eVh = sim("easy", "hard", 150);
const hVh = sim("hard", "hard", 150);
console.log(`    villager win% (6p, 150g): hard-vil-vs-easy-wolf=${hVe}%  easy-vil-vs-hard-wolf=${eVh}%  hard-vs-hard=${hVh}%`);
assert.ok(hVe >= eVh, "hard villagers vs easy wolves should beat easy villagers vs hard wolves");
console.log("ALL OK");
