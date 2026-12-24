"use strict";
/* Glowpath engine and simulation tests: node games/glowpath/test-engine.js */
const assert = require("assert"), fs = require("fs"), path = require("path");
const E = require("./engine.js"), S = require("./sim.js");
const J = x => JSON.stringify(x);
let passed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mulberry = S.mulberry32;
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const game = (n, length, seed) => E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + i), options: { length } }, mulberry(seed || 1));
const allReady = (s, n) => { for (let i = 0; i < n; i++) s = E.act(s, i, { type: "ready" }).state; return s; };
/* A "human": a bot run recorded as the list of inputs the phone would send. */
const play = (s, p, level, seed) => E.botDecide(E.view(s, p), level, {}, mulberry(seed || 3));

test("sim.js and engine.js stay deterministic: no clocks, no Math.random, no functions that differ between machines", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const src = fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance.now", "new Date", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.pow", "Math.exp", "Math.log", "Math.atan", "Math.tan", "Math.hypot", "**"]) assert(!src.includes(bad), f + " must not use " + bad);
  }
});

test("a course depends only on its seed and is fair: every row can be passed by a lane change, a jump or a slide", () => {
  assert.strictEqual(J(S.makeCourse(42)), J(S.makeCourse(42)));
  assert.notStrictEqual(J(S.makeCourse(42)), J(S.makeCourse(43)));
  for (let seed = 1; seed <= 120; seed++) {
    const c = S.makeCourse(seed * 7919), rows = {};
    c.items.forEach((it, i) => { assert(it.b > it.a && ["rock", "gap", "pillar", "beam"].includes(it.k), "bad item"); if (i) assert(it.a >= c.items[i - 1].a, "items sorted"); if (it.lane >= 0 && it.lane <= 2) (rows[it.a] = rows[it.a] || []).push(it); else assert(it.k !== "pillar" && c.sides.some(p => p.lane === it.lane && it.a > p.a + 8 && it.b < p.b - 2), "a side path holds only things to jump or slide under, clear of both ends"); });
    Object.values(rows).forEach(r => { const pillars = new Set(r.filter(x => x.k === "pillar").map(x => x.lane)); assert(pillars.size < 3, "a row of three pillars cannot be passed"); assert(r.length <= 3); });
    c.picks.forEach((p, i) => { if (i) assert(p.z >= c.picks[i - 1].z, "picks sorted"); });
  }
});

test("hard computer players survive the course: the course can be run", () => {
  let dead = 0; for (let i = 0; i < 40; i++) { const r = S.botRun(S.makeCourse(500 + i), "hard", mulberry(i + 1), 3600).run; if (r.end === 2) dead++; assert(r.z > 300, "a hard run covers more than 300 m"); }
  assert(dead <= 1, dead + " of 40 hard runs went dark");
});

test("a run is a pure function of the course and the inputs", () => {
  const c = S.makeCourse(9), a = S.botRun(c, "medium", mulberry(5), 1800), b = S.startRun(1800);
  S.advance(b, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(b), "replaying the log gives the same run");
  const half = S.startRun(1800); S.advance(half, c, a.log, 700); S.advance(half, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(half), "replaying in two pieces gives the same run");
});

test("physics: a jump clears a stone and a chasm, and standing still in a lane with a pillar costs a light", () => {
  const c = { items: [{ k: "pillar", lane: 1, a: 10, b: 11 }], picks: [] }, r = S.startRun(600);
  for (let i = 0; i < 400 && r.lives === 3; i++) S.step(r, c, 0);
  assert.strictEqual(r.lives, 2); assert(r.slow > 0 && r.inv > 0);
  const c2 = { items: [{ k: "rock", lane: 1, a: 10, b: 10.9 }, { k: "gap", lane: 1, a: 30, b: 33.5 }], picks: [] }, r2 = S.startRun(900);
  for (let i = 0; i < 900; i++) {
    const nextRock = c2.items[0].a - r2.z, nextGap = c2.items[1].a - r2.z;
    const jump = r2.y === 0 && ((nextRock > 0 && nextRock < S.speed(r2) * 0.34) || (nextGap > 0 && nextGap < 1.2));
    S.step(r2, c2, jump ? 3 : 0);
  }
  assert.strictEqual(r2.lives, 3, "both obstacles were jumped"); assert.strictEqual(r2.end, 1, "time ran out, not the light");
});

const clear = items => ({ items, picks: [], sides: [], zones: [] });
test("a slide goes under a low beam and nothing else does; pressed in the air it drops you down first; a jump ends it", () => {
  const beam = clear([{ k: "beam", lane: 1, a: 10, b: 10.8 }]);
  const go = when => { const r = S.startRun(600); let done = false; while (r.z < 14 && !r.end) { const c = when(r, done); if (c) done = true; S.step(r, beam, c); } return r; };
  assert.strictEqual(go((r, d) => (!d && r.z > 7.5 ? 4 : 0)).lives, 3, "slid under"); assert.strictEqual(go(() => 0).lives, 2, "ran into it"); assert.strictEqual(go((r, d) => (!d && r.z > 7.5 ? 3 : 0)).lives, 2, "a jump hits it");
  const r = S.startRun(600), c = clear([]); S.step(r, c, 4); assert.strictEqual(r.slide, S.SLIDE - 1); S.step(r, c, 3); assert(r.slide === 0 && r.y > 0, "a jump ends the slide");
  for (let i = 0; i < 10; i++) S.step(r, c, 0); assert(r.y > 0.8); let n = 0; S.step(r, c, 4); while (r.y > 0) { S.step(r, c, 0); n++; } assert(n < 12 && r.slide > 25, "down at once, and sliding");
});

test("side paths: entered from the outer lane only at the mouth, left again only there or at the end, and they join the outer lane", () => {
  const c = { items: [], picks: [], zones: [], sides: [{ a: 20, b: 50, lane: 3 }] }, at = z => { const r = S.startRun(3600); r.z = z; r.lane = 2; return r; };
  let r = at(10); S.press(r, 2, c); assert.strictEqual(r.lane, 2, "no side path yet"); r = at(22); S.press(r, 2, c); assert.strictEqual(r.lane, 3); S.press(r, 2, c); assert.strictEqual(r.lane, 3);
  S.press(r, 1, c); assert.strictEqual(r.lane, 2, "still possible to step back"); S.press(r, 2, c); r.z = 35; S.press(r, 1, c); assert.strictEqual(r.lane, 3, "the wall is in the way");
  while (r.z < 50) S.step(r, c, 0); S.step(r, c, 0); assert.strictEqual(r.lane, 2, "joined again"); r = at(35); S.press(r, 2, c); assert.strictEqual(r.lane, 2, "too late to step in"); r = at(22); r.lane = 0; S.press(r, 1, c); assert.strictEqual(r.lane, 0, "it is on the other side");
  let sides = 0, inside = 0, outside = 0;
  for (let seed = 1; seed <= 100; seed++) { const k = S.makeCourse(seed * 101); k.sides.filter(p => p.b < 800).forEach(p => { sides++; assert(p.b - p.a > 15 && p.b - p.a < 80, "length " + (p.b - p.a)); inside += k.picks.filter(q => q.lane === p.lane && q.z >= p.a && q.z <= p.b).length / (p.b - p.a); outside += k.picks.filter(q => q.lane >= 0 && q.lane < 3 && q.z >= p.a && q.z <= p.b).length / (p.b - p.a);
    assert(!k.items.some(it => it.lane >= 0 && it.lane < 3 && ((it.a < p.a + 0.5 && it.b > p.a - 0.5) || (it.a < p.b + 3 && it.b > p.b - 0.5))), "both ends are clear"); }); }
  assert(sides > 300, "several in a run: " + sides); assert(inside > outside * 1.2, "more embers than on the path: " + inside / sides + " against " + outside / sides);
});

test("the path runs through all four places in a minute, and the seed decides their order", () => {
  const orders = new Set(); for (let seed = 1; seed <= 40; seed++) { const z = S.makeCourse(seed).zones; assert.strictEqual(z[0].k, "cave"); assert.strictEqual(new Set(z.slice(0, 4).map(q => q.k)).size, 4); orders.add(z.map(q => q.k).join()); }
  assert.strictEqual(orders.size, 6); const r = S.botRun(S.makeCourse(3), "hard", mulberry(1), 3600).run; assert(r.z > S.makeCourse(3).zones[3].z + 50, "a minute reaches the fourth place");
});

test("scoring: distance + embers + lights kept (only when the run lasted to the end)", () => {
  const r = S.startRun(600); r.z = 400.9; r.embers = 10; r.lives = 2; r.end = 0;
  assert.strictEqual(S.score(r), 400 + 10 * S.EMBER_POINTS);
  r.end = 1; assert.strictEqual(S.score(r), 400 + 10 * S.EMBER_POINTS + 2 * S.LIFE_BONUS);
  r.end = 2; r.lives = 0; assert.strictEqual(S.score(r), 400 + 10 * S.EMBER_POINTS);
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
  const s = allReady(game(1, 60), 1), run = play(s, 0, "hard").log;
  const a = E.act(s, 0, { type: "tick", from: 0, upTo: 3600, log: run, t: 10000 }).state;
  assert.strictEqual(a.runs[0].f, 600 + 45, "10 s elapsed: 600 frames plus 0.75 s of slack");
  const b = E.act(s, 0, { type: "tick", from: 0, upTo: 3600, log: [], t: -3000 }).state;
  assert.strictEqual(b.runs[0].f, 0, "before the start nothing moves");
  const c = E.act(s, 0, { type: "tick", from: 0, upTo: 99999999, log: [] }).state;
  assert(c.runs[0].end !== 0 && c.runs[0].f <= 3600, "with no clock (pass the phone) the whole run is accepted, but never longer than the race");
  const d = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [[50, 3], [120, 3]], t: 100000 }).state;
  assert.strictEqual(d.runs[0].f, 100);
});

test("bad moves are refused with sentences, and a phone cannot send a result or move someone else", () => {
  const s = allReady(game(2, 10), 2);
  for (const [bad, re] of [[{ type: "tick", from: 0, upTo: 10, log: "no" }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 9]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[5, 1], [4, 1]] }, /out of order/],
    [{ type: "tick", from: 0, upTo: 10, log: [[1, 1], [1, 2], [1, 1], [1, 2]] }, /one instant/], [{ type: "tick", from: "a", upTo: 10, log: [] }, /cannot read/], [{ type: "finish", score: 99999 }, /not a move/], [{ type: "end" }, /race clock/]])
    assert.throws(() => E.act(s, 0, bad, mulberry(1)), re, J(bad));
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: Array.from({ length: 1600 }, (_, i) => [i, 1]) }), /Too many/);
  const r = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [], score: 99999, z: 99999, runs: [] }).state;
  assert.strictEqual(r.runs[1].f, 0, "seat 1 is untouched"); assert(E.view(r, 0).scores === undefined); assert(r.runs[0].z < 20, "claimed fields are ignored");
  assert.throws(() => E.act(s, 5, { type: "ready" }), /not in this race/);
});

test("act never changes the state it is given", () => {
  const s = deepFreeze(allReady(game(2, 10), 2));
  E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: [[10, 3]] }); E.act(s, null, { type: "end" }); E.view(s, 0); E.ranking(s);
});

test("the race clock ends the race: unfinished runners keep their last verified progress and are marked dnf", () => {
  let s = allReady(game(3, 20), 3);
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 1200, log: play(s, 0, "hard").log }).state;
  s = E.act(s, 1, { type: "tick", from: 0, upTo: 300, log: [] }).state;          // seat 1 stopped reporting at frame 300; seat 2 never reported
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
  const t = clone(s); t.runs[0].z = 100; t.runs[1].z = 300; t.runs[2].z = 300; t.runs[3].z = 50; [0, 1, 2, 3].forEach(i => { t.runs[i].embers = 0; t.runs[i].end = 0; });
  assert.deepStrictEqual(E.ranking(t), [[1, 2], [0], [3]]);
  t.runs[3].embers = 100; assert.deepStrictEqual(E.ranking(t), [[3], [1, 2], [0]]);
  const flat = E.ranking(t).flat().sort(); assert.deepStrictEqual(flat, [0, 1, 2, 3]);
  function clone(o) { return JSON.parse(J(o)); }
});

test("pass the phone: each player runs the same course in turn with no clock, and the race ends when all have run", () => {
  let s = allReady(game(3, 15, 77), 3);
  const levels = ["easy", "hard", "medium"];
  for (let p = 0; p < 3; p++) { const a = play(s, p, levels[p], 10 + p); s = E.act(s, p, a).state; }
  assert(E.isOver(s)); const v = E.view(s, null), g = v.ranking; assert.strictEqual(g.flat().length, 3); assert.strictEqual(v.scores.length, 3);
  assert(v.scores[1] > v.scores[0], "hard beats easy on the same course");
});

test("bots: a bot's tick replays to the run it planned, and the levels are really different", () => {
  const s = allReady(game(1, 30, 5), 1), c = S.makeCourse(s.seed);
  const a = play(s, 0, "medium"), r = E.act(s, 0, a).state, planned = S.botRun(c, "medium", mulberry(3), 1800).run;
  assert.strictEqual(J(r.runs[0]), J(planned));
  const total = { easy: 0, medium: 0, hard: 0 }, wins = { hardOverEasy: 0, hardOverMedium: 0, mediumOverEasy: 0 }, N = 50;
  for (let i = 0; i < N; i++) {
    const g = allReady(game(1, 60, 1000 + i), 1), sc = {};
    for (const lv of Object.keys(total)) { const x = E.act(g, 0, E.botDecide(E.view(g, 0), lv, {}, mulberry(i + 17))).state; sc[lv] = Sim(x); total[lv] += sc[lv]; }
    if (sc.hard > sc.easy) wins.hardOverEasy++; if (sc.hard >= sc.medium) wins.hardOverMedium++; if (sc.medium > sc.easy) wins.mediumOverEasy++;
  }
  function Sim(x) { return E.view(x, null).runners[0].score; }
  console.log("      average score easy " + Math.round(total.easy / N) + ", medium " + Math.round(total.medium / N) + ", hard " + Math.round(total.hard / N) + "; hard beat easy " + wins.hardOverEasy + "/" + N + ", hard >= medium " + wins.hardOverMedium + "/" + N + ", medium beat easy " + wins.mediumOverEasy + "/" + N);
  assert(total.hard > total.medium * 1.05 && total.medium > total.easy * 1.2, "levels must be clearly ordered");
  assert(wins.hardOverEasy >= N * 0.9 && wins.hardOverMedium >= N * 0.6 && wins.mediumOverEasy >= N * 0.8);
});

test("view: runners are public, `mine` is only your own verified state, and the view survives JSON", () => {
  let s = allReady(game(2, 10), 2); s = E.act(s, 0, { type: "tick", from: 0, upTo: 120, log: [] }).state;
  const v0 = JSON.parse(J(E.view(s, 0))), v1 = JSON.parse(J(E.view(s, 1))), pub = E.view(s, null);
  assert.strictEqual(v0.mine.f, 120); assert.strictEqual(v1.mine.f, 0); assert.strictEqual(pub.mine, null); assert.strictEqual(pub.runners[0].f, 120);
  assert(v0.runners[0].z > 10 && v0.runners[0].lives === 3);
  assert(v0.runners.every(r => Number.isInteger(r.lane) && r.lane >= -1 && r.lane <= 3), "every runner's lane is shown, so the other phones can draw them");
  ["phase", "me", "names", "frames", "seed", "runners", "mine", "ready"].forEach(k => assert(k in v0, k));
  assert(!("turn" in v0), "no `turn` key: the room bar must not say whose turn it is");
});

test("options: race length is clamped, and only `length` may be set online", () => {
  assert.strictEqual(game(1, 3).frames, 300); assert.strictEqual(game(1, 500).frames, 5400); assert.strictEqual(game(1, undefined).frames, 3600);
  assert.deepStrictEqual(E.onlineOptions, ["length"]);
});

test("medals: made from this very sim.js (after a change run: node tools/race-medals.js glowpath), and each one is harder than the one before", () => {
  const fs = require("fs"), dir = require("path").join(__dirname, "/"), M = require("./medals.js"), stamp = require("crypto").createHash("sha1").update(fs.readFileSync(dir + "sim.js")).digest("hex").slice(0, 12);
  assert(fs.readFileSync(dir + "medals.js", "utf8").includes("sim.js " + stamp + " "), "medals.js is out of date"); assert(Object.keys(M).length >= 3);
  Object.values(M).forEach(c => assert(c.length === 4 && c[0] > 0 && c[0] < c[1] && c[1] < c[2] && c[2] < c[3], c.join()));
});

console.log(passed + " passed");
