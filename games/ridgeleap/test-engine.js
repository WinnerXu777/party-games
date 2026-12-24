"use strict";
/* Ridge Leap engine and simulation tests: node games/ridgeleap/test-engine.js */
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

test("a course depends only on its seed and is fair: gaps are crossable, islands are long enough, steps are low", () => {
  assert.strictEqual(J(S.makeCourse(42)), J(S.makeCourse(42)));
  assert.notStrictEqual(J(S.makeCourse(42)), J(S.makeCourse(43)));
  for (let seed = 1; seed <= 150; seed++) {
    const c = S.makeCourse(seed * 7919);
    c.isl.forEach((it, i) => {
      assert(it.k === 2 ? it.w === 3 : it.w >= 3.4 + S.speedAt(it.x) * 0.45 - 0.11 || i === 0 || i === c.isl.length - 1, "island long enough to take off again: " + J(it));
      assert(it.top >= -2.6 && it.top <= 2.6, "heights stay in range");
      if (i) {
        const p = c.isl[i - 1], gap = it.x - (p.x + p.w), dh = it.top - p.top;
        assert(gap >= S.GAP_MIN - 1e-9, "gap at least GAP_MIN"); assert(dh <= 0.9 + 1e-9, "a step up is at most 0.9 m");
        const v = S.speedAt(p.x + p.w); assert(gap <= 0.72 * S.flight(v, S.HOLD_MAX, dh) + 0.11, "a full hold clears every gap with plenty of room to spare: " + gap + " " + dh);
      }
    });
    c.stars.forEach((p, i) => { if (i) assert(p.x >= c.stars[i - 1].x, "stars sorted"); });
    assert(c.isl[c.isl.length - 1].x + 60 > S.COURSE_LEN);
  }
});

test("hard computer players run the whole course without falling much, and never lose all their feathers", () => {
  let falls = 0; for (let i = 0; i < 60; i++) { const r = S.botRun(S.makeCourse(500 + i), "hard", mulberry(i + 1), 5400).run; assert.notStrictEqual(r.end, 2, "a hard run ended out of feathers on seed " + (500 + i)); assert(r.best > 500, "a hard run covers more than 500 m"); falls += r.falls; }
  assert(falls <= 6, "hard bots fell " + falls + " times in 60 runs");
});

test("sinking islands go down one metre after you land and the next island can still be reached; mushrooms throw you to the next island by themselves", () => {
  let sinkers = 0, shrooms = 0, rings = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const c = S.makeCourse(seed * 31);
    for (let i = 1; i < c.isl.length - 1; i++) { const a = c.isl[i], b = c.isl[i + 1], gap = b.x - a.x - a.w, v = S.speedAt(a.x + a.w);
      if (a.k === 1) { sinkers++; assert(b.top < a.top && gap <= 0.72 * S.flight(v, S.HOLD_MAX, b.top - a.top + S.SINK) + 0.11, "reachable from the sunk island"); }
      if (a.k === 2) { shrooms++; assert([c.isl[i - 1], b].every(q => !q.k || q.k === S.SPRING), "between plain islands");
        for (const at of [0.05, 0.5, 0.95]) { const r = S.startRun(5400); r.x = a.x + a.w * at; r.y = a.top + 0.01; r.vy = -1; r.on = -1; r.last = i - 1; r.ci = i; while (!r.falls && r.last < i + 1 && r.f < 200) S.tick(r, c); assert.strictEqual(r.last, i + 1, "seed " + seed * 31 + " island " + i + " at " + at); assert.strictEqual(r.falls, 0); } } }
    rings += c.winds.length; c.winds.forEach(w => assert(w.lane >= w.y - 0.6));
  }
  assert(sinkers > 300 && shrooms > 300 && rings > 200, [sinkers, shrooms, rings].join());
  const c = { isl: [{ x: -10, w: 11, top: 0 }, { x: 2.5, w: 60, top: 0, k: 1 }], stars: [] }, r = S.startRun(900); S.advance(r, c, [[2, 1], [14, 2]], 60); assert.strictEqual(r.last, 1); const y = r.y; S.advance(r, c, [], 200); assert(y > -0.3 && Math.abs(r.y + 1) < 1e-9, "it stops one metre down: " + r.y);
});

test("the cloud path: only a perfect landing on the spring island throws you up, every cloud can be reached, the stars there count three, and coming down never costs a feather", () => {
  let paths = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const c = S.makeCourse(seed * 31 + 7), springs = c.isl.map((q, i) => i).filter(i => c.isl[i].k === S.SPRING); assert.strictEqual(springs.length, c.hi.filter(h => h.end).length); paths += springs.length;
    springs.forEach((i, s) => { const a = c.isl[i], drop = at => { const r = S.startRun(9000); r.x = a.x + a.w * at - S.speedAt(a.x) / 60; r.y = a.top + 0.01; r.vy = -1; r.on = -1; r.last = i - 1; r.ci = i; r.best = r.x; S.tick(r, c); return r; };
      for (const at of [0.05, 0.2, 0.8, 0.95]) { const r = drop(at); assert.strictEqual(r.up, 0); assert.strictEqual(r.on, i, "an ordinary landing stays on the ground"); }
      for (const at of [0.27, 0.5, 0.73]) { const r = drop(at); assert.strictEqual(r.up, 1); let k = 0; while (r.hi < 0 && k++ < 200) S.tick(r, c); assert.strictEqual(c.hi[r.hi].s, s, "seed " + seed + ": it lands on the first cloud of its path"); assert(!s || c.hi[r.hi - 1].end);
        while (!S.grounded(r) || r.hi >= 0) { S.tick(r, c); assert.strictEqual(r.falls, 0, "running off a cloud is safe"); assert(k++ < 900); } assert.strictEqual(r.up, 0); }
    });
    c.hi.forEach((h, k) => { if (h.end) return; const n = c.hi[k + 1], v = S.speedAt(h.x + h.w); assert(n.x - h.x - h.w <= 0.72 * S.flight(v, S.HOLD_MAX, n.top - h.top), "the next cloud is within reach"); });
    c.stars.forEach(q => assert(!q.n || q.n === S.GOLD)); assert(c.hi.every(h => c.isl.every(q => q.x + q.w < h.x || q.x > h.x + h.w || h.top - q.top > 2.2)), "clouds are well above the ground path");
  }
  assert(paths > 200, "paths " + paths);
  const gold = { isl: [{ x: -10, w: 80, top: 0 }], stars: [{ x: 3, y: 0.5, n: 3 }], hi: [] }, g = S.startRun(600); S.advance(g, gold, [], 60); assert.strictEqual(g.stars, 3);
  const old = S.startRun(600); ["up", "hi", "lh", "hc", "skies", "puffs"].forEach(k => delete old[k]); S.advance(old, S.makeCourse(5), [], 60); assert.strictEqual(old.f, 60, "a run saved before the clouds came still goes on");
});

test("a wind ring carries you while you hold, faster than running, and lets you drop when you let go", () => {
  const c = { isl: [{ x: -10, w: 12, top: 0 }, { x: 5, w: 90, top: 0 }], stars: [], winds: [{ x: 3.4, y: 1.5, lane: 2 }] }, go = up => { const r = S.startRun(900), log = [[14, 1]]; if (up) log.push([up, 2]); S.advance(r, c, log, 80); return r; };
  const held = go(0), dropped = go(40); assert.strictEqual(held.rides, 1); assert(held.on < 0 && Math.abs(held.y - 2) < 0.15, "on the glide line: " + held.y); assert.strictEqual(dropped.on, 1); assert(held.x > dropped.x + 1);
  S.advance(held, c, [], 200); assert.strictEqual(held.on, 1, "the wind runs out by itself"); assert.strictEqual(held.falls, 0);
});

test("a run is a pure function of the course and the inputs", () => {
  const c = S.makeCourse(9), a = S.botRun(c, "medium", mulberry(5), 1800), b = S.startRun(1800);
  S.advance(b, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(b), "replaying the log gives the same run");
  const half = S.startRun(1800); S.advance(half, c, a.log, 700); S.advance(half, c, a.log, 1800);
  assert.strictEqual(J(a.run), J(half), "replaying in two pieces gives the same run");
});

test("physics: a tap is a small hop, a hold is a bigger one, and the hop starts at once", () => {
  const c = { isl: [{ x: -10, w: 100, top: 0 }], stars: [] };
  const hopWith = hold => { const r = S.startRun(600); S.step(r, c, S.CODE.DOWN); let top = 0, k = 0; while (r.on < 0 && k++ < 300) { if (k >= hold) r.held = 0; S.tick(r, c); top = Math.max(top, r.y); } return { top, x: r.x, k }; };
  const a = hopWith(1), b = hopWith(8), d = hopWith(15);
  assert(a.top < b.top && b.top < d.top, "higher with a longer hold: " + [a.top, b.top, d.top]);
  assert(a.x < b.x && b.x < d.x, "farther with a longer hold");
  assert(Math.abs(d.top - S.peak(15)) < 0.06, "the sim and the course maker agree on the peak");
  const r = S.startRun(600); S.step(r, c, S.CODE.DOWN); assert(r.on < 0 && r.vy > 0, "lifted off in the very frame of the press");
  const t = S.startRun(600); S.step(t, c, S.CODE.DOWN); S.step(t, c, S.CODE.DOWN); assert.strictEqual(t.hl <= S.HOLD_MAX, true);
  const u = S.startRun(900); S.step(u, c, 1); for (let i = 0; i < 100; i++) S.step(u, c, i === 3 ? 2 : 0); assert.strictEqual(u.on, 0, "back on the island");
});

test("physics: running off the end, short landings and the side of an island cost a feather and put you back on the last island", () => {
  const c = { isl: [{ x: -10, w: 22, top: 0 }, { x: 18, w: 40, top: 0 }, { x: 62, w: 40, top: 1.2 }], stars: [] };
  let r = S.startRun(1200); for (let i = 0; i < 400 && r.feathers === 3; i++) S.step(r, c, 0);                // runs off the edge: a 6 m gap is too wide to walk
  assert.strictEqual(r.feathers, 2); assert.strictEqual(r.on, 0); assert(r.stun > 0 && r.x < 3, "back near the start of island 0, dazed"); assert.strictEqual(r.falls, 1);
  const x0 = r.x; S.step(r, c, 0); assert.strictEqual(r.x, x0, "no movement while dazed");
  r = S.startRun(1200); r.x = 55; r.on = 1; r.last = 1; r.y = 0; for (let i = 0; i < 300 && r.feathers === 3; i++) S.step(r, c, 0);               // walks into the side of an island 1.2 m higher
  assert.strictEqual(r.feathers, 2, "hitting a taller island's side is a fall"); assert.strictEqual(r.on, 1);
  let d = S.startRun(60); d.feathers = 1; d.x = 11.9; d.on = 0; for (let i = 0; i < 100 && !d.end; i++) S.step(d, c, 0); assert.strictEqual(d.end, 2, "the last feather lost ends the run");
});

test("input buffer: a press just before landing hops on landing, and a stale press does not", () => {
  const c = { isl: [{ x: -10, w: 200, top: 0 }], stars: [] };
  const r = S.startRun(600); S.step(r, c, 1); S.step(r, c, 2); while (r.vy > 0) S.step(r, c, 0);
  let k = 0; while (r.y > 0.12 && k++ < 40) S.step(r, c, 0); S.step(r, c, 1); let n = 0; while (r.on < 0 && n++ < 40) S.step(r, c, 0);
  assert(r.f > 0 && r.on === 0, "landed");
  const t = S.startRun(600); S.step(t, c, 1); S.step(t, c, 2); S.step(t, c, 1); for (let i = 0; i < 12; i++) S.step(t, c, 0); S.step(t, c, 2);
  assert.strictEqual(t.buf, -99, "letting go clears the buffered press");
});

test("stars are collected once, and landing in the middle of an island builds a streak that a bad landing breaks", () => {
  const c = { isl: [{ x: -10, w: 22, top: 0 }, { x: 14, w: 10, top: 0 }, { x: 26, w: 10, top: 0 }, { x: 38, w: 80, top: 0 }], stars: [{ x: 5, y: 0.55 }, { x: 5.2, y: 0.55 }] };
  const r = S.startRun(600); for (let i = 0; i < 60; i++) S.step(r, c, 0); assert.strictEqual(r.stars, 2); for (let i = 0; i < 20; i++) S.step(r, c, 0); assert.strictEqual(r.stars, 2, "only once");
  const q = S.startRun(600); q.last = 0; q.y = 0.01; q.vy = -1; q.on = -1; q.x = 19.1; S.tick(q, c);
  assert.strictEqual(q.on, 1); assert.strictEqual(q.streak, 1); assert.strictEqual(q.bonus, S.PERFECT_POINTS);
  q.x = 26.3; q.y = 0.01; q.vy = -1; q.on = -1; S.tick(q, c); assert.strictEqual(q.on, 2); assert.strictEqual(q.streak, 0, "a landing at the very start of an island is not perfect"); assert.strictEqual(q.bonus, S.PERFECT_POINTS);
});

test("scoring: metres + stars + streak bonus + feathers kept (only when the run lasted to the end)", () => {
  const r = S.startRun(600); r.best = 400.9; r.stars = 10; r.bonus = 12; r.feathers = 2; r.end = 0;
  assert.strictEqual(S.score(r), 400 + 10 * S.STAR_POINTS + 12);
  r.end = 1; assert.strictEqual(S.score(r), 400 + 10 * S.STAR_POINTS + 12 + 2 * S.FEATHER_BONUS);
  r.end = 2; r.feathers = 0; assert.strictEqual(S.score(r), 400 + 10 * S.STAR_POINTS + 12);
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
  for (const [bad, re] of [[{ type: "tick", from: 0, upTo: 10, log: "no" }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 3]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[5, 1], [4, 1]] }, /out of order/],
    [{ type: "tick", from: 0, upTo: 10, log: [[1, 1], [1, 2], [1, 1], [1, 2]] }, /one instant/], [{ type: "tick", from: "a", upTo: 10, log: [] }, /cannot read/], [{ type: "finish", score: 99999 }, /not a move/], [{ type: "end" }, /race clock/]])
    assert.throws(() => E.act(s, 0, bad, mulberry(1)), re, J(bad));
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: Array.from({ length: 1600 }, (_, i) => [i, 1]) }), /Too many/);
  const r = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [], score: 99999, best: 99999, runs: [] }).state;
  assert.strictEqual(r.runs[1].f, 0, "seat 1 is untouched"); assert(E.view(r, 0).scores === undefined); assert(r.runs[0].best < 20, "claimed fields are ignored");
  assert.throws(() => E.act(s, 5, { type: "ready" }), /not in this race/);
});

test("act never changes the state it is given", () => {
  const s = deepFreeze(allReady(game(2, 10), 2));
  E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: [[10, 1], [14, 2]] }); E.act(s, null, { type: "end" }); E.view(s, 0); E.ranking(s);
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
  const t = clone(s); t.runs[0].best = 100; t.runs[1].best = 300; t.runs[2].best = 300; t.runs[3].best = 50; [0, 1, 2, 3].forEach(i => { t.runs[i].stars = 0; t.runs[i].end = 0; t.runs[i].bonus = 0; });
  assert.deepStrictEqual(E.ranking(t), [[1, 2], [0], [3]]);
  t.runs[3].stars = 100; assert.deepStrictEqual(E.ranking(t), [[3], [1, 2], [0]]);
  assert.deepStrictEqual(E.ranking(t).flat().sort(), [0, 1, 2, 3]);
});

test("pass the phone: each player runs the same course in turn with no clock, and the race ends when all have run", () => {
  let s = allReady(game(3, 30, 77), 3);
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
  assert(total.hard > total.medium * 1.05 && total.medium > total.easy * 1.08, "levels must be clearly ordered");
  assert(wins.hardOverEasy >= N * 0.85 && wins.hardOverMedium >= N * 0.6 && wins.mediumOverEasy >= N * 0.7);
});

test("view: runners are public, `mine` is only your own verified state, and the view survives JSON", () => {
  let s = allReady(game(2, 10), 2); s = E.act(s, 0, { type: "tick", from: 0, upTo: 120, log: [] }).state;
  const v0 = JSON.parse(J(E.view(s, 0))), v1 = JSON.parse(J(E.view(s, 1))), pub = E.view(s, null);
  assert.strictEqual(v0.mine.f, 120); assert.strictEqual(v1.mine.f, 0); assert.strictEqual(pub.mine, null); assert.strictEqual(pub.runners[0].f, 120);
  assert(v0.runners[0].z > 5 && v0.runners[0].feathers === 3);
  ["phase", "me", "names", "frames", "seed", "runners", "mine", "ready"].forEach(k => assert(k in v0, k));
  assert(!("turn" in v0), "no `turn` key: the room bar must not say whose turn it is");
});

test("options: race length is clamped, and only `length` may be set online", () => {
  assert.strictEqual(game(1, 3).frames, 300); assert.strictEqual(game(1, 500).frames, 5400); assert.strictEqual(game(1, undefined).frames, 3600);
  assert.deepStrictEqual(E.onlineOptions, ["length"]);
});

test("medals: made from this very sim.js (after a change run: node tools/race-medals.js ridgeleap), and each one is harder than the one before", () => {
  const fs = require("fs"), dir = require("path").join(__dirname, "/"), M = require("./medals.js"), stamp = require("crypto").createHash("sha1").update(fs.readFileSync(dir + "sim.js")).digest("hex").slice(0, 12);
  assert(fs.readFileSync(dir + "medals.js", "utf8").includes("sim.js " + stamp + " "), "medals.js is out of date"); assert(Object.keys(M).length >= 3);
  Object.values(M).forEach(c => assert(c.length === 4 && c[0] > 0 && c[0] < c[1] && c[1] < c[2] && c[2] < c[3], c.join()));
});

console.log(passed + " passed");
