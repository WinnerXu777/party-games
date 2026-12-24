"use strict";
/* Brolly Dash engine and simulation tests: node games/ridgeleap/test-engine.js */
const assert = require("assert"), fs = require("fs"), path = require("path");
const E = require("./engine.js"), S = require("./sim.js");
const J = x => JSON.stringify(x);
let passed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mulberry = S.mulberry32;
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const game = (n, length, seed) => E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + i), options: { length } }, mulberry(seed || 1));
const allReady = (s, n) => { for (let i = 0; i < n; i++) s = E.act(s, i, { type: "ready" }).state; return s; };
const play = (s, p, level, seed) => E.botDecide(E.view(s, p), level, {}, mulberry(seed || 3));
const clone = o => JSON.parse(J(o));

test("sim.js and engine.js stay deterministic: no clocks, no Math.random, no functions that differ between machines", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const src = fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance.now", "new Date", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.pow", "Math.exp", "Math.log", "Math.atan", "Math.tan", "Math.hypot", "Math.sqrt", "**"]) assert(!src.includes(bad), f + " must not use " + bad);
  }
});

test("a schedule depends only on its seed and is fair: sorted, inside the ledge, pots never close the ledge", () => {
  assert.strictEqual(J(S.makeCourse(42)), J(S.makeCourse(42)));
  assert.notStrictEqual(J(S.makeCourse(42)), J(S.makeCourse(43)));
  for (let seed = 1; seed <= 150; seed++) {
    const c = S.makeCourse(seed * 7919), pots = [];
    c.spawns.forEach((p, i) => {
      if (i) assert(p.f >= c.spawns[i - 1].f, "sorted by frame");
      assert(p.x >= 0.35 && p.x <= 6.65 && p.f >= 0 && p.f < S.COURSE_FRAMES + 400 && S.KINDS[p.k] && p.vy > 0, "a valid spawn: " + J(p));
      if (p.k === 2) pots.push(p);
    });
    pots.forEach((p, i) => pots.forEach((q, j) => { if (j > i && Math.abs(q.f - p.f) < 160) assert(Math.abs(q.x - p.x) >= 4.2, "two pots that fall together are far apart: " + J([p, q])); }));
  }
});

test("hard computer players are never hit, and use what is on screen only", () => {
  let hits = 0; for (let i = 0; i < 40; i++) { const r = S.botRun(S.makeCourse(500 + i), "hard", mulberry(i + 1), 2700).run; hits += r.hits; assert.strictEqual(r.end, 1, "a hard run lasted to the end on seed " + (500 + i)); }
  assert(hits <= 1, "hard bots were hit " + hits + " times in 40 runs");
});

test("a run is a pure function of the schedule and the inputs", () => {
  const c = S.makeCourse(9), a = S.botRun(c, "medium", mulberry(5), 1800), b = S.startRun(1800);
  S.advance(b, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(b), "replaying the log gives the same run");
  const half = S.startRun(1800); S.advance(half, c, a.log, 700); S.advance(half, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(half), "replaying in two pieces gives the same run");
});

test("physics: the umbrella slides at a fixed top speed toward the position you chose and stops there", () => {
  const c = { spawns: [] }, r = S.startRun(600); const u0 = r.u;
  S.step(r, c, S.CODE.MOVE + 24); let prev = r.u; for (let i = 0; i < 12; i++) { S.step(r, c, 0); assert(r.u - prev <= S.SPD + 1e-9, "never faster than SPD"); prev = r.u; }
  for (let i = 0; i < 40; i++) S.step(r, c, 0); assert.strictEqual(r.u, S.posX(24)); assert.strictEqual(S.posX(24), 6.5); assert.strictEqual(S.posX(0), 0.5);
  S.step(r, c, S.CODE.MOVE + 99); assert.strictEqual(r.tgt, 24, "a position that does not exist is ignored");
  assert(u0 === 3.5);
});

test("physics: a hailstone over the umbrella costs a raincoat; beside it does not; you flash for a second after a hit", () => {
  const hail = (f, x) => ({ f, k: 1, x, vy: 7.5 });
  let r = S.startRun(900), c = { spawns: [hail(10, 3.5), hail(40, 3.5), hail(300, 6.4)] };
  for (let i = 0; i < 250; i++) S.step(r, c, 0);
  assert.strictEqual(r.lives, 2, "the second hailstone came while flashing and bounced off"); assert.strictEqual(r.hits, 1); assert(r.inv >= 0);
  for (let i = 0; i < 200; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 2, "the one at the far end missed");
  r = S.startRun(300); c = { spawns: [{ f: 5, k: 1, x: 3.5 + 0.85, vy: 7.5 }] }; for (let i = 0; i < 200; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 3, "0.85 columns away is a miss");
  r = S.startRun(300); c = { spawns: [{ f: 5, k: 1, x: 3.5 + 0.8, vy: 7.5 }] }; for (let i = 0; i < 200; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 2, "0.8 columns away is a hit");
  r = S.startRun(900); c = { spawns: [{ f: 5, k: 2, x: 3.5, vy: 4.2 }] }; for (let i = 0; i < 300; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 2, "a flowerpot is a hit too");
  r = S.startRun(300); r.lives = 1; c = { spawns: [hail(5, 3.5)] }; for (let i = 0; i < 200; i++) S.step(r, c, 0); assert.strictEqual(r.end, 2, "the last raincoat ends the run");
});

test("physics: the open umbrella blocks for one second, then needs five seconds before it can open again, and scoops coins from wider", () => {
  const hail = f => ({ f, k: 1, x: 3.5, vy: 7.5 });
  let r = S.startRun(900), c = { spawns: [hail(10), hail(10 + 30)] };
  for (let i = 0; i < 74; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 3, "nothing has landed yet");
  S.step(r, c, S.CODE.SHIELD); assert.strictEqual(r.sh, S.SHIELD - 1); assert.strictEqual(r.cd, S.COOLDOWN - 1);
  for (let i = 0; i < 200; i++) S.step(r, c, 0); assert.strictEqual(r.lives, 3, "both hailstones were blocked or missed"); assert(r.blocked >= 1);
  r = S.startRun(900); S.step(r, { spawns: [] }, S.CODE.SHIELD); for (let i = 0; i < 100; i++) S.step(r, { spawns: [] }, 0); const cd = r.cd; S.step(r, { spawns: [] }, S.CODE.SHIELD); assert.strictEqual(r.sh, 0, "still cooling down"); assert.strictEqual(r.cd, cd - 1, "the press changed nothing");
  for (let i = 0; i < 300; i++) S.step(r, { spawns: [] }, 0); S.step(r, { spawns: [] }, S.CODE.SHIELD); assert(r.sh > 0, "ready again");
  const coin = x => ({ spawns: [{ f: 5, k: 3, x, vy: 5 }] });
  r = S.startRun(300); for (let i = 0; i < 200; i++) S.step(r, coin(3.5 + 1.2), 0); assert.strictEqual(r.coins, 0, "a coin 1.2 columns away is out of reach");
  r = S.startRun(300); S.step(r, coin(4.7), S.CODE.SHIELD); for (let i = 0; i < 200; i++) S.step(r, coin(4.7), 0);
  assert.strictEqual(r.coins, 0, "the shield is only open one second: the coin arrives later");
  r = S.startRun(400); const cc = coin(4.7); for (let i = 0; i < 100; i++) S.step(r, cc, 0); r.sh = 40; for (let i = 0; i < 60; i++) S.step(r, cc, 0);
  assert.strictEqual(r.coins, 1, "an open umbrella reaches 1.4 columns for a coin");
  r = S.startRun(300); for (let i = 0; i < 200; i++) S.step(r, coin(3.9), 0); assert.strictEqual(r.coins, 1, "a coin right over the umbrella is caught");
});

test("scoring: seconds survived + 3 per coin + 40 per raincoat kept (only when the run lasted to the end)", () => {
  const r = S.startRun(1800); r.f = 1800 - 1; r.coins = 10; r.lives = 2; r.end = 0;
  assert.strictEqual(S.score(r), 29 + 30);
  r.f = 1800; r.end = 1; assert.strictEqual(S.score(r), 30 + 30 + 80);
  r.f = 900; r.end = 2; r.lives = 0; assert.strictEqual(S.score(r), 15 + 30);
});

test("the ready phase: everyone must be ready, the course stays secret until the race starts", () => {
  let s = game(3, 10);
  assert.strictEqual(E.view(s, 0).phase, "ready"); assert.strictEqual(E.view(s, 0).seed, null);
  assert(!J(E.view(s, 1)).includes(String(s.seed)), "the seed must not be in a ready view");
  assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.deepStrictEqual(E.actions(s, 1), [{ type: "ready" }]);
  s = E.act(s, 1, { type: "ready" }).state; assert.deepStrictEqual(E.waitingOn(s), [0, 2]); assert.deepStrictEqual(E.actions(s, 1), []);
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: [] }), /not started/);
  s = E.act(s, 0, { type: "ready" }).state; const r = E.act(s, 2, { type: "ready" });
  assert.strictEqual(r.state.phase, "running"); assert.deepStrictEqual(r.events, [{ type: "started" }]);
  assert.strictEqual(E.view(r.state, 0).seed, s.seed); assert.deepStrictEqual(E.waitingOn(r.state), [0, 1, 2]);
  assert.strictEqual(E.act(r.state, 0, { type: "ready" }).events.length, 0, "a repeated ready is harmless");
});

test("a verified tick equals what the phone ran locally, in one piece or in many", () => {
  let s = allReady(game(2, 20), 2); const c = S.makeCourse(s.seed), log = play(s, 0, "medium").log;
  const local = S.startRun(1200); S.advance(local, c, log, 1200);
  let whole = E.act(s, 0, { type: "tick", from: 0, upTo: 1200, log }).state;
  assert.strictEqual(J(whole.runs[0]), J(local)); assert(whole.done[0]); assert(!whole.done[1]);
  let pieces = s, from = 0;
  for (const upTo of [200, 450, 451, 900, 1200]) { pieces = E.act(pieces, 0, { type: "tick", from, upTo, log: log.filter(e => e[0] >= from && e[0] < upTo) }).state; from = pieces.runs[0].f; }
  assert.strictEqual(J(pieces.runs[0]), J(local));
});

test("a lost or repeated message is harmless; a gap in the moves is refused with a plain sentence", () => {
  let s = allReady(game(1, 20), 1); const log = play(s, 0, "hard").log;
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  const same = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  assert.strictEqual(J(same.runs[0]), J(s.runs[0]), "the same batch twice");
  const overlap = E.act(s, 0, { type: "tick", from: 100, upTo: 600, log: log.filter(e => e[0] >= 100 && e[0] < 600) }).state;
  assert.strictEqual(overlap.runs[0].f, 600, "resending from an older frame is fine");
  assert.throws(() => E.act(s, 0, { type: "tick", from: 500, upTo: 600, log: [] }), /did not arrive/);
});

test("nobody runs ahead of the race clock; the server stamps t and the engine clamps to it", () => {
  const s = allReady(game(1, 60), 1), log = play(s, 0, "hard").log;
  const a = E.act(s, 0, { type: "tick", from: 0, upTo: 3600, log, t: 10000 }).state;
  assert.strictEqual(a.runs[0].f, 600 + 45, "10 s elapsed: 600 frames plus 0.75 s of slack");
  const b = E.act(s, 0, { type: "tick", from: 0, upTo: 3600, log: [], t: -3000 }).state;
  assert.strictEqual(b.runs[0].f, 0, "before the start nothing moves");
  const c = E.act(s, 0, { type: "tick", from: 0, upTo: 99999999, log: [] }).state;
  assert(c.runs[0].end !== 0 && c.runs[0].f <= 3600, "with no clock (pass the phone) the whole run is accepted, but never longer than the race");
});

test("bad moves are refused with sentences, and a phone cannot send a result or move someone else", () => {
  const s = allReady(game(2, 10), 2);
  for (const [bad, re] of [[{ type: "tick", from: 0, upTo: 10, log: "no" }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 3]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 35]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[5, 10], [4, 10]] }, /out of order/],
    [{ type: "tick", from: 0, upTo: 10, log: [[1, 10], [1, 2], [1, 11], [1, 12]] }, /one instant/], [{ type: "tick", from: "a", upTo: 10, log: [] }, /cannot read/], [{ type: "finish", score: 99999 }, /not a move/], [{ type: "end" }, /race clock/]])
    assert.throws(() => E.act(s, 0, bad, mulberry(1)), re, J(bad));
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: Array.from({ length: 1600 }, (_, i) => [i, 10]) }), /Too many/);
  const r = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [], score: 99999, coins: 99999, runs: [] }).state;
  assert.strictEqual(r.runs[1].f, 0, "seat 1 is untouched"); assert(E.view(r, 0).scores === undefined); assert(r.runs[0].coins < 5, "claimed fields are ignored");
  assert.throws(() => E.act(s, 5, { type: "ready" }), /not in this race/);
});

test("act never changes the state it is given", () => {
  const s = deepFreeze(allReady(game(2, 10), 2));
  E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: [[10, 20], [14, 2]] }); E.act(s, null, { type: "end" }); E.view(s, 0); E.ranking(s);
});

test("the race clock ends the race: unfinished runners keep their last verified progress and are marked dnf", () => {
  let s = allReady(game(3, 20), 3);
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 1200, log: play(s, 0, "hard").log }).state;
  s = E.act(s, 1, { type: "tick", from: 0, upTo: 300, log: [] }).state;
  assert.deepStrictEqual(E.waitingOn(s), [1, 2]);
  const e = E.act(s, null, { type: "end" });
  assert.strictEqual(e.state.phase, "over"); assert(E.isOver(e.state)); assert.deepStrictEqual(E.waitingOn(e.state), []);
  assert.deepStrictEqual(e.events.filter(x => x.type === "finished").map(x => [x.seat, x.dnf]), [[1, true], [2, true]]);
  const v = E.view(e.state, 1); assert.strictEqual(v.runners[1].dnf, true); assert.strictEqual(v.runners[2].f, 0);
  assert.deepStrictEqual(E.ranking(e.state)[0], [0]);
  assert.throws(() => E.act(e.state, 1, { type: "tick", from: 300, upTo: 400, log: [] }), /over/);
});

test("ranking: best score first, equal scores share a place, every seat exactly once", () => {
  let s = allReady(game(4, 10), 4); s = E.act(s, null, { type: "end" }).state;
  const t = clone(s); t.runs[0].f = 600; t.runs[1].f = 1800; t.runs[2].f = 1800; t.runs[3].f = 300; [0, 1, 2, 3].forEach(i => { t.runs[i].coins = 0; t.runs[i].end = 0; });
  assert.deepStrictEqual(E.ranking(t), [[1, 2], [0], [3]]);
  t.runs[3].coins = 100; assert.deepStrictEqual(E.ranking(t), [[3], [1, 2], [0]]);
  assert.deepStrictEqual(E.ranking(t).flat().sort(), [0, 1, 2, 3]);
});

test("pass the phone: each player runs the same course in turn with no clock, and the race ends when all have run", () => {
  let s = allReady(game(3, 45, 77), 3);
  const levels = ["easy", "hard", "medium"];
  for (let p = 0; p < 3; p++) { const a = play(s, p, levels[p], 10 + p); s = E.act(s, p, a).state; }
  assert(E.isOver(s)); const v = E.view(s, null), g = v.ranking; assert.strictEqual(g.flat().length, 3); assert.strictEqual(v.scores.length, 3);
  assert(v.scores[1] > v.scores[0], "hard beats easy on the same course");
});

test("bots: a bot's tick replays to the run it planned, and the levels are really different", () => {
  const s = allReady(game(1, 30, 5), 1), c = S.makeCourse(s.seed);
  const a = play(s, 0, "medium"), r = E.act(s, 0, a).state, planned = S.botRun(c, "medium", mulberry(3), 1800).run;
  assert.strictEqual(J(r.runs[0]), J(planned));
  const total = { easy: 0, medium: 0, hard: 0 }, wins = { hardOverEasy: 0, hardOverMedium: 0, mediumOverEasy: 0 }, N = 40;
  for (let i = 0; i < N; i++) {
    const g = allReady(game(1, 60, 1000 + i), 1), sc = {};
    for (const lv of Object.keys(total)) { const x = E.act(g, 0, E.botDecide(E.view(g, 0), lv, {}, mulberry(i + 17))).state; sc[lv] = E.view(x, null).runners[0].score; total[lv] += sc[lv]; }
    if (sc.hard > sc.easy) wins.hardOverEasy++; if (sc.hard >= sc.medium) wins.hardOverMedium++; if (sc.medium > sc.easy) wins.mediumOverEasy++;
  }
  console.log("      average score easy " + Math.round(total.easy / N) + ", medium " + Math.round(total.medium / N) + ", hard " + Math.round(total.hard / N) + "; hard beat easy " + wins.hardOverEasy + "/" + N + ", hard >= medium " + wins.hardOverMedium + "/" + N + ", medium beat easy " + wins.mediumOverEasy + "/" + N);
  assert(total.hard > total.medium * 1.1 && total.medium > total.easy * 1.1, "levels must be clearly ordered");
  assert(wins.hardOverEasy >= N * 0.85 && wins.hardOverMedium >= N * 0.6 && wins.mediumOverEasy >= N * 0.7);
});

test("view: runners are public, `mine` is only your own verified state, and the view survives JSON", () => {
  let s = allReady(game(2, 10), 2); s = E.act(s, 0, { type: "tick", from: 0, upTo: 120, log: [] }).state;
  const v0 = JSON.parse(J(E.view(s, 0))), v1 = JSON.parse(J(E.view(s, 1))), pub = E.view(s, null);
  assert.strictEqual(v0.mine.f, 120); assert.strictEqual(v1.mine.f, 0); assert.strictEqual(pub.mine, null); assert.strictEqual(pub.runners[0].f, 120);
  assert(v0.runners[0].secs === 2 && v0.runners[0].lives === 3);
  ["phase", "me", "names", "frames", "seed", "runners", "mine", "ready"].forEach(k => assert(k in v0, k));
  assert(!("turn" in v0), "no `turn` key: the room bar must not say whose turn it is");
});

test("kittens: one floats down now and then, sways, and is worth 15", () => {
  for (let seed = 1; seed <= 30; seed++) { const n = S.makeCourse(seed).spawns.filter(q => q.k === 4 && q.f < 3000).length; assert(n >= 2 && n <= 4, "seed " + seed + ": " + n); }
  const c = { spawns: [{ f: 5, k: 4, x: 3.5, vy: S.KINDS[4].vy }], gusts: [] }, r = S.startRun(600); let lo = 9, hi = 0;
  while (!r.cats && r.f < 500) { S.tick(r, c); for (const o of r.objs) { lo = Math.min(lo, o.x); hi = Math.max(hi, o.x); } }
  assert.strictEqual(r.cats, 1); assert(hi - lo > 1.5, "it sways"); assert.strictEqual(S.score(r), Math.floor(r.f / 60) + 15); assert.strictEqual(r.lives, 3);
});

test("weather: gusts blow only in the storm, are announced one second ahead and push the umbrella off your finger", () => {
  let seen = 0;
  for (let seed = 1; seed <= 20; seed++) { const c = S.makeCourse(seed), len = 3600; let warned = 0;
    for (let f = 0; f < len; f++) { const w = S.windAt(c, f, len), q = S.warnAt(c, f, len); if (q) { warned++; assert.strictEqual(w, 0); assert(q.in >= 1 && q.in <= S.WARN); }
      else if (w) { seen++; assert.strictEqual(S.weatherAt(f, len), 1); assert.strictEqual(warned, S.WARN, "seed " + seed + " frame " + f); assert(Math.abs(w) <= S.PUSH); } else if (seen && c.gusts.every(g => g.a !== f)) warned = 0; } }
  assert(seen > 2000);
  const c = { spawns: [], gusts: [{ a: 400, b: 530, dir: 1 }] }, r = S.startRun(1200); S.advance(r, c, [], 390); assert.strictEqual(r.u, 3.5); S.advance(r, c, [], 460); assert(Math.abs(r.u - 3.5 - S.PUSH) < 1e-9); S.advance(r, c, [], 560); assert.strictEqual(r.u, 3.5);
});

test("weather: under the rainbow there are no flowerpots and half the hail turns to coins", () => {
  const mk = f => ({ gusts: [], spawns: [0, 1, 2, 3].map(i => ({ f: f + i, k: 1, x: 1, vy: 7.5 })).concat([{ f: f + 4, k: 2, x: 3, vy: 4.2 }]) }), kinds = f => { const r = S.startRun(1000), c = mk(f); S.advance(r, c, [], f + 6); return r.objs.map(o => o.k); };
  assert.deepStrictEqual(kinds(500), [1, 1, 1, 1, 2]); assert.deepStrictEqual(kinds(800), [3, 3]);
});

test("options: race length is clamped, and only `length` may be set online", () => {
  assert.strictEqual(game(1, 3).frames, 300); assert.strictEqual(game(1, 500).frames, 5400); assert.strictEqual(game(1, undefined).frames, 3600);
  assert.deepStrictEqual(E.onlineOptions, ["length"]);
});

test("roofs: they join up, change height, and carry the umbrella line; hand-made courses and old saved runs without them still work", () => {
  for (let seed = 1; seed < 30; seed++) {
    const c = S.makeCourse(seed); c.roofs.forEach((q, i) => { if (!i) return; assert(Math.abs(q.a - c.roofs[i - 1].b) < 1e-9); assert(q.h !== c.roofs[i - 1].h); });
    assert(c.roofs[c.roofs.length - 1].b > S.COURSE_FRAMES * S.ROLL + 7, "the roofs last as long as the longest race");
    c.loot.forEach(l => { assert(l.x > 0 && l.b - l.a === S.OPEN); for (const f of [l.a, l.b]) { const x = l.x - f * S.ROLL; assert(x > -0.7 && x < 7.7, "a window opens where a runner can get to it: " + x); } });
  }
  const flat = { spawns: [], gusts: [], roofs: [{ a: -2, b: 5, h: 0 }, { a: 5, b: 9999, h: 1.6 }], loot: [] }, r = S.startRun(600); let top = 0;
  for (let i = 0; i < 300; i++) { S.tick(r, flat); top = Math.max(top, r.g); } assert(Math.abs(top - 1.6) < 1e-9 && Math.abs(r.g - 1.6) < 1e-9);
  const hit = (roofs) => { const q = S.startRun(600), c = { spawns: [{ f: 1, k: 1, x: 3.5, vy: 4 }], gusts: [] }; if (roofs) c.roofs = roofs; while (!q.hits && q.f < 599) S.tick(q, c); return q.f; };
  assert(hit([{ a: -9, b: 9999, h: 1.6 }]) < hit(null), "on a high roof the hail arrives sooner");
  const old = S.startRun(300); for (const k of ["g", "ri", "li", "got", "loot"]) delete old[k]; for (let i = 0; i < 300; i++) S.tick(old, S.makeCourse(4)); assert(Number.isFinite(S.score(old)));
});

test("attic windows: three coins once, only while the window is open and only in front of it", () => {
  const c = { spawns: [], gusts: [], roofs: [{ a: -9, b: 9999, h: 0 }], loot: [{ x: 3.5 + 130 * S.ROLL, h: 0, a: 100, b: 160 }] }, go = u => { const r = S.startRun(400); r.u = u; r.tgt = Math.round((u - S.posX(0)) / 0.25); const at = []; for (let i = 0; i < 300; i++) { const b = r.coins; S.tick(r, c); if (r.coins !== b) at.push([r.f, r.coins - b]); } return at; };
  const got = go(3.5); assert.strictEqual(got.length, 1); assert.strictEqual(got[0][1], S.LOOT); assert(got[0][0] >= 100 && got[0][0] < 160);
  assert.strictEqual(go(0.5).length, 0);
});

test("medals: made from this very sim.js (after a change run: node tools/race-medals.js brolly), and each one is harder than the one before", () => {
  const fs = require("fs"), dir = require("path").join(__dirname, "/"), M = require("./medals.js"), stamp = require("crypto").createHash("sha1").update(fs.readFileSync(dir + "sim.js")).digest("hex").slice(0, 12);
  assert(fs.readFileSync(dir + "medals.js", "utf8").includes("sim.js " + stamp + " "), "medals.js is out of date"); assert(Object.keys(M).length >= 3);
  Object.values(M).forEach(c => assert(c.length === 4 && c[0] > 0 && c[0] < c[1] && c[1] < c[2] && c[2] < c[3], c.join()));
});

console.log(passed + " passed");
