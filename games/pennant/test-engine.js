"use strict";
/* Pennant Dash engine and simulation tests: node games/skidway/test-engine.js */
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

test("sim.js and engine.js stay deterministic: no clocks, no Math.random, no trigonometry or powers", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const src = fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance.now", "new Date", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.pow", "Math.exp", "Math.log", "Math.atan", "Math.tan", "Math.hypot", "Math.sqrt", "**"])
      assert(!src.includes(bad), f + " must not use " + bad);
  }
});

test("a course depends only on its seed: beats are ascending, tempo is 100 to 144 beats a minute and changes by a few frames, hurdles are spaced", () => {
  assert.strictEqual(J(S.makeCourse(42)), J(S.makeCourse(42))); assert.notStrictEqual(J(S.makeCourse(42)), J(S.makeCourse(43)));
  for (let seed = 1; seed <= 200; seed++) {
    const c = S.makeCourse(seed * 7919);
    assert.strictEqual(c.beats[0], S.FIRST_BEAT); assert(c.beats[c.beats.length - 1] >= S.COURSE_FRAMES, "the drum outlasts any race");
    c.beats.forEach((b, i) => { if (i) assert.strictEqual(b - c.beats[i - 1], c.bp[i - 1], "beats follow the tempo"); });
    c.tempo.forEach((t, i) => { assert(t.bp >= 25 && t.bp <= 36, "tempo " + t.bp); if (i) { const d = Math.abs(t.bp - c.tempo[i - 1].bp); assert(d <= 4, "the drummer changes by at most 4 frames: " + d); assert(t.k - c.tempo[i - 1].k >= 20, "tempo holds for 20 beats"); } });
    const hs = c.hurdle.map((h, i) => h ? i : -1).filter(i => i >= 0); assert(hs[0] >= 6, "no hurdle in the first six beats");
    hs.forEach((h, i) => { if (i) { const g = h - hs[i - 1]; assert(g >= 2 && g <= 6, "hurdle gap " + g); } });
  }
});

test("judging: within 5 frames of the next beat is perfect, within 10 good, further is a stray tap; the window edges are exact", () => {
  const c = S.makeCourse(9), b = c.beats[0];
  const at = (f, run) => { const r = run || S.startRun(900); r.f = f; S.press(r, c, S.CODE.TAP); return r; };
  let r = at(b); assert.strictEqual(r.perfect, 1); assert.strictEqual(r.hitK, 2); assert.strictEqual(r.next, 1);
  r = at(b - 5); assert.strictEqual(r.perfect, 1); r = at(b + 5); assert.strictEqual(r.perfect, 1); assert.strictEqual(r.hitD, 5);
  r = at(b - 6); assert.strictEqual(r.good, 1); assert.strictEqual(r.hitK, 1); assert.strictEqual(r.streak, 0); r = at(b + 10); assert.strictEqual(r.good, 1);
  r = at(b - 11); assert.strictEqual(r.extra, 1); assert.strictEqual(r.next, 0, "an early tap does not use up the beat"); assert.strictEqual(r.hitK, -1);
  r = at(b + 5); r = at(b + 7, r); assert.strictEqual(r.extra, 1, "a second tap for a beat already taken is a stray tap");
  r = S.startRun(900); r.f = b + 10; S.tick(r, c); assert.strictEqual(r.miss, 1, "a beat 11 frames old with no tap is a miss"); r = S.startRun(900); r.f = b + 9; S.tick(r, c); assert.strictEqual(r.miss, 0);
  r = at(b); const code = r.next; S.press(r, c, 2); S.press(r, c, 0); assert.strictEqual(r.next, code, "only code 1 is a tap");
});

test("hurdles: the tap on a hurdle beat is the jump; a missed hurdle is a clip that halves the speed for half a second", () => {
  const c = S.makeCourse(9), k = c.hurdle.findIndex(Boolean), b = c.beats[k];
  let r = S.startRun(900); r.next = k; r.f = b; S.press(r, c, S.CODE.TAP); assert.strictEqual(r.jump, b); assert.strictEqual(r.clip, 0);
  r = S.startRun(900); r.next = k; r.f = b + 10; r.q = 0.8; const v0 = S.speed(r); S.tick(r, c); assert.strictEqual(r.clip, 1); assert.strictEqual(r.stun, S.STUN - 1); assert(S.speed(r) < v0 * 0.35, "clipped: " + S.speed(r) + " vs " + v0);
  const plain = c.hurdle.findIndex((h, i) => !h && i > 2); r = S.startRun(900); r.next = plain; r.f = c.beats[plain] + 10; S.tick(r, c); assert.strictEqual(r.clip, 0); assert.strictEqual(r.miss, 1, "a missed ordinary beat is a miss, not a clip");
});

test("speed and score: precision is worth a lot, a perfect streak pays 5 every fifth, mashing is worse than nothing", () => {
  const c = S.makeCourse(11);
  const run = (offsets, n) => { const r = S.startRun(2700), log = []; for (let k = 0; k < n; k++) log.push([c.beats[k] + offsets(k), 1]); S.advance(r, c, log, 2700); return r; };
  const exact = run(() => 0, 40), late = run(() => 8, 40), none = run(() => 0, 0);
  assert(S.score(exact) > S.score(late) * 1.3 && S.score(late) > S.score(none), "exact " + S.score(exact) + ", 8 frames late " + S.score(late) + ", no taps " + S.score(none));
  assert.strictEqual(exact.perfect, 40); assert.strictEqual(exact.bonus, 8 * S.STREAK_BONUS); assert.strictEqual(late.bonus, 0);
  const r = S.startRun(2700), log = []; for (let f = 60; f < 2700; f += 4) log.push([f, 1]); S.advance(r, c, log, 2700);
  assert(S.score(r) < S.score(late), "tapping every 4 frames (" + S.score(r) + ") loses to tapping late on every beat (" + S.score(late) + ")"); assert(r.extra > 100);
  assert.strictEqual(S.speed(S.startRun(10)), 3 + 10 * 0.09); const full = S.startRun(10); full.q = 1; assert.strictEqual(S.speed(full), 13);
});

test("the run ends only when the whistle goes (frame 'max'); an empty run still scores by the first steps of speed zero taps", () => {
  const c = S.makeCourse(3), r = S.startRun(600); S.advance(r, c, [], 9999); assert.strictEqual(r.f, 600); assert.strictEqual(r.end, 1); assert(S.score(r) > 20 && S.score(r) < 90, "a runner who never taps still jogs: " + S.score(r));
  S.tick(r, c); assert.strictEqual(r.f, 600, "an ended run does not move");
});

test("a run is a pure function of the course and the taps", () => {
  const c = S.makeCourse(9), a = S.botRun(c, "medium", mulberry(5), 2700), b = S.startRun(2700);
  S.advance(b, c, a.log, 2700);
  assert.strictEqual(J(a.run), J(b), "replaying the log gives the same run");
  const half = S.startRun(2700); S.advance(half, c, a.log, 700); S.advance(half, c, a.log, 2700);
  assert.strictEqual(J(a.run), J(half), "replaying in two pieces gives the same run");
});

test("computer players: levels are really different, hard is nearly perfect, easy is beatable and still finishes", () => {
  const N = 60, tot = { easy: 0, medium: 0, hard: 0 }, win = { he: 0, hm: 0, me: 0 };
  for (let i = 0; i < N; i++) {
    const c = S.makeCourse(300 + i * 13), sc = {};
    for (const lv of Object.keys(tot)) { const r = S.botRun(c, lv, mulberry(i + 1), 2700).run; sc[lv] = S.score(r); tot[lv] += sc[lv]; if (lv === "hard") assert(r.perfect > 70 && r.miss === 0 && r.clip === 0, "a hard runner is perfect on seed " + (300 + i * 13)); }
    if (sc.hard > sc.easy) win.he++; if (sc.hard >= sc.medium) win.hm++; if (sc.medium > sc.easy) win.me++;
  }
  console.log("      average score easy " + Math.round(tot.easy / N) + ", medium " + Math.round(tot.medium / N) + ", hard " + Math.round(tot.hard / N) + "; hard beat easy " + win.he + "/" + N + ", hard >= medium " + win.hm + "/" + N + ", medium beat easy " + win.me + "/" + N);
  assert(tot.hard > tot.medium * 1.05 && tot.medium > tot.easy * 1.2); assert(win.he === N && win.hm >= N * 0.85 && win.me >= N * 0.9);
});

test("the ready phase: everyone must be ready, the course stays secret until the race starts", () => {
  let s = game(3, 45);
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

test("options: length is clamped to 10..90 and defaults to 45", () => {
  const len = o => E.newGame({ players: 1, options: o }, mulberry(1)).options.length;
  assert.strictEqual(len({}), 45); assert.strictEqual(len({ length: 3 }), 10); assert.strictEqual(len({ length: 9999 }), 90); assert.strictEqual(len({ length: 30 }), 30);
});

test("a verified tick equals what the phone ran locally, in one piece or in many", () => {
  let s = allReady(game(2, 45), 2); const c = S.makeCourse(s.seed), log = play(s, 0, "medium").log;
  const local = S.startRun(2700); S.advance(local, c, log, 2700);
  let whole = E.act(s, 0, { type: "tick", from: 0, upTo: 2700, log }).state;
  assert.strictEqual(J(whole.runs[0]), J(local)); assert(whole.done[0]); assert(!whole.done[1]);
  let pieces = s, from = 0;
  for (const upTo of [200, 450, 451, 900, 2000, 2700]) { pieces = E.act(pieces, 0, { type: "tick", from, upTo, log: log.filter(e => e[0] >= from && e[0] < upTo) }).state; from = pieces.runs[0].f; }
  assert.strictEqual(J(pieces.runs[0]), J(local));
});

test("a lost or repeated message is harmless; a gap in the moves is refused with a plain sentence", () => {
  let s = allReady(game(1, 45), 1); const log = play(s, 0, "hard").log;
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  const same = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  assert.strictEqual(J(same.runs[0]), J(s.runs[0]), "the same batch twice");
  const overlap = E.act(s, 0, { type: "tick", from: 100, upTo: 600, log: log.filter(e => e[0] >= 100 && e[0] < 600) }).state;
  assert.strictEqual(overlap.runs[0].f, 600, "resending from an older frame is fine");
  assert.throws(() => E.act(s, 0, { type: "tick", from: 500, upTo: 600, log: [] }), /did not arrive/);
});

test("nobody runs ahead of the race clock; the server stamps t and the engine clamps to it", () => {
  const s = allReady(game(1, 45), 1), log = play(s, 0, "hard").log;
  const a = E.act(s, 0, { type: "tick", from: 0, upTo: 2700, log, t: 10000 }).state;
  assert.strictEqual(a.runs[0].f, 600 + 45, "10 s elapsed: 600 frames plus 0.75 s of slack");
  const b = E.act(s, 0, { type: "tick", from: 0, upTo: 2700, log: [], t: -3000 }).state;
  assert.strictEqual(b.runs[0].f, 0, "before the start nothing moves");
  const c = E.act(s, 0, { type: "tick", from: 0, upTo: 99999999, log: [] }).state;
  assert(c.runs[0].end !== 0 && c.runs[0].f <= 2700, "with no clock (pass the phone) the whole run is accepted, but never longer than the race");
});

test("bad moves are refused with sentences, and a phone cannot send a result or move someone else", () => {
  const s = allReady(game(2, 45), 2);
  for (const [bad, re] of [[{ type: "tick", from: 0, upTo: 10, log: "no" }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 2]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 0]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[5, 1], [2, 1]] }, /out of order/],
    [{ type: "tick", from: 0, upTo: 10, log: [[1, 1], [1, 1], [1, 1], [1, 1]] }, /one instant/], [{ type: "tick", from: "a", upTo: 10, log: [] }, /cannot read/], [{ type: "finish", score: 99999 }, /not a move/], [{ type: "end" }, /race clock/]])
    assert.throws(() => E.act(s, 0, bad, mulberry(1)), re, J(bad));
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: Array.from({ length: 1600 }, (_, i) => [i, 1]) }), /Too many/);
  const r = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [], score: 99999, dist: 99999, runs: [] }).state;
  assert.strictEqual(r.runs[1].f, 0, "seat 1 is untouched"); assert(E.view(r, 0).scores === undefined); assert(r.runs[0].dist < 50, "claimed fields are ignored");
  assert.throws(() => E.act(s, 5, { type: "ready" }), /not in this race/);
});

test("act never changes the state it is given", () => {
  const s = deepFreeze(allReady(game(2, 45), 2));
  E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: [[75, 1], [100, 1]] }); E.act(s, null, { type: "end" }); E.view(s, 0); E.ranking(s);
});

test("the race clock ends the race: unfinished runners keep their last verified progress and are marked dnf", () => {
  let s = allReady(game(3, 45), 3);
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 2700, log: play(s, 0, "hard").log }).state;
  s = E.act(s, 1, { type: "tick", from: 0, upTo: 300, log: [] }).state;
  assert.deepStrictEqual(E.waitingOn(s), [1, 2]);
  const e = E.act(s, null, { type: "end" });
  assert.strictEqual(e.state.phase, "over"); assert(E.isOver(e.state)); assert.deepStrictEqual(E.waitingOn(e.state), []);
  assert.deepStrictEqual(e.events.filter(x => x.type === "finished").map(x => [x.seat, x.dnf]), [[1, true], [2, true]]);
  const v = E.view(e.state, 1); assert.strictEqual(v.runners[1].dnf, true); assert.strictEqual(v.runners[2].f, 0);
  assert.deepStrictEqual(E.ranking(e.state)[0], [0]);
  assert.throws(() => E.act(e.state, 1, { type: "tick", from: 300, upTo: 400, log: [] }), /over/);
});

test("ranking: furthest (with bonus) first, equal scores share a place, every seat exactly once", () => {
  let s = allReady(game(4, 45), 4); s = E.act(s, null, { type: "end" }).state;
  const t = clone(s); [100, 300, 300, 50].forEach((d, i) => { t.runs[i].dist = d; t.runs[i].bonus = 0; });
  assert.deepStrictEqual(E.ranking(t), [[1, 2], [0], [3]]);
  t.runs[3].bonus = 400; assert.deepStrictEqual(E.ranking(t), [[3], [1, 2], [0]]);
  assert.deepStrictEqual(E.ranking(t).flat().sort(), [0, 1, 2, 3]);
});

test("pass the phone: each player runs the same course in turn with no clock, and the race ends when all have run", () => {
  let s = allReady(game(3, 45, 77), 3);
  const levels = ["easy", "hard", "medium"];
  for (let p = 0; p < 3; p++) { const a = play(s, p, levels[p], 10 + p); s = E.act(s, p, a).state; }
  assert(E.isOver(s)); const v = E.view(s, null), g = v.ranking; assert.strictEqual(g.flat().length, 3); assert.strictEqual(v.scores.length, 3);
  assert(v.scores[1] > v.scores[0], "hard beats easy on the same course");
});

test("bots: a bot's tick replays to the run it planned", () => {
  const s = allReady(game(1, 45, 5), 1), c = S.makeCourse(s.seed);
  const a = play(s, 0, "medium"), r = E.act(s, 0, a).state, planned = S.botRun(c, "medium", mulberry(3), 2700).run;
  assert.strictEqual(J(r.runs[0]), J(planned));
});

test("view: runners are public, `mine` is only your own verified state, and the view survives JSON", () => {
  let s = allReady(game(2, 45), 2); s = E.act(s, 0, { type: "tick", from: 0, upTo: 120, log: [] }).state;
  const v0 = JSON.parse(J(E.view(s, 0))), v1 = JSON.parse(J(E.view(s, 1))), pub = E.view(s, null);
  assert.strictEqual(v0.mine.f, 120); assert.strictEqual(v1.mine.f, 0); assert.strictEqual(pub.mine, null); assert.strictEqual(pub.runners[0].f, 120);
  const q = v0.runners[0]; assert(q.secs === 2 && typeof q.dist === "number" && q.dist > 0 && q.streak === 0 && q.perfect === 0);
});

test("computers: the arcade settings are declared, and the game has the three computer levels", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]); assert.strictEqual(E.arcade.fps, 60);
  assert.deepStrictEqual(E.onlineOptions, ["length"]); assert.strictEqual(E.id, "pennant");
});

test("the band's tune is written from the race's own beat list: one bar of notes for every four beats, always the same for the same course", () => {
  const B = require("./band.js");
  for (let seed = 1; seed <= 40; seed++) {
    const c = S.makeCourse(seed * 77), n = B.compose(c); assert.strictEqual(n.length, c.beats.length); assert.strictEqual(J(n), J(B.compose(c)));
    n.forEach((l, k) => { assert(l.some(q => q.i === 1) && l.some(q => q.i === 2), "tuba and trombones on every beat"); l.forEach(q => { assert(q.at === 0 || q.at === 0.5); assert(q.s >= -36 && q.s <= 40, "in range: " + q.s); assert(q.len > 0 && q.len <= 2); }); if (c.hurdle[k]) assert(l.some(q => q.i === 5), "cymbals on a hurdle"); });
    assert(n.filter(l => l.some(q => q.i === 3)).length > n.length * 0.6, "a tune on most beats");
  }
  assert.notStrictEqual(J(B.compose(S.makeCourse(1))), J(B.compose(S.makeCourse(2)))); assert.deepStrictEqual([0, 9, 10, 25, 50, 500].map(B.level), [0, 0, 1, 2, 5, 5]);
});

test("medals: made from this very sim.js (after a change run: node tools/race-medals.js pennant), and each one is harder than the one before", () => {
  const fs = require("fs"), dir = require("path").join(__dirname, "/"), M = require("./medals.js"), stamp = require("crypto").createHash("sha1").update(fs.readFileSync(dir + "sim.js")).digest("hex").slice(0, 12);
  assert(fs.readFileSync(dir + "medals.js", "utf8").includes("sim.js " + stamp + " "), "medals.js is out of date"); assert(Object.keys(M).length >= 3);
  Object.values(M).forEach(c => assert(c.length === 4 && c[0] > 0 && c[0] < c[1] && c[1] < c[2] && c[2] < c[3], c.join()));
});

console.log(passed + " passed");
if (process.exitCode) console.error("FAILED");
