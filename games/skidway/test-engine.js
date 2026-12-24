"use strict";
/* Skidway engine and simulation tests: node games/skidway/test-engine.js */
const assert = require("assert"), fs = require("fs"), path = require("path");
const E = require("./engine.js"), S = require("./sim.js");
const J = x => JSON.stringify(x);
let passed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };
const mulberry = S.mulberry32;
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const game = (n, length, seed, options) => E.newGame({ players: n, names: Array.from({ length: n }, (_, i) => "P" + i), options: Object.assign({ length }, options) }, mulberry(seed || 1));
const allReady = (s, n) => { for (let i = 0; i < n; i++) s = E.act(s, i, { type: "ready" }).state; return s; };
const play = (s, p, level, seed) => E.botDecide(E.view(s, p), level, {}, mulberry(seed || 3));
const clone = o => JSON.parse(J(o));
const dist = (a, b) => Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]));

test("sim.js and engine.js stay deterministic: no clocks, no Math.random, no trigonometry or powers (a square root is exact)", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const src = fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance.now", "new Date", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.pow", "Math.exp", "Math.log", "Math.atan", "Math.tan", "Math.hypot", "**"])
      assert(!src.includes(bad), f + " must not use " + bad);
  }
  assert.strictEqual(S.HX.length, S.N); assert.strictEqual(S.HY.length, S.N);
  for (let i = 0; i < S.N; i++) assert(Math.abs(S.HX[i] * S.HX[i] + S.HY[i] * S.HY[i] - 1) < 1e-4, "heading " + i + " is a unit vector");
});

test("a track depends only on its seed, is a closed loop of the length its loop asks for, and is wide enough everywhere (no pinches, no touching branches)", () => {
  assert.strictEqual(J(S.makeCourse(42, "twist")), J(S.makeCourse(42, "twist")));
  assert.notStrictEqual(J(S.makeCourse(42)), J(S.makeCourse(1042)));
  const ids = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const c = S.makeCourse(seed * 7919, "twist"), p = c.pts, n = p.length, eight = c.name === "Breakwater Eight"; ids.add(c.id + (c.mirror ? "m" : ""));
    assert(Math.abs(c.total - S.LOOPS[c.id].len) < 1.5 && c.total >= 599 && c.total <= 701, "a lap is as long as the loop says: " + c.total);
    let crossings = 0;
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], ab = dist(a, b), bd = dist(b, d);
      const cross = (b[0] - a[0]) * (d[1] - b[1]) - (b[1] - a[1]) * (d[0] - b[0]);
      const radius = ab * bd * dist(a, d) / Math.max(1e-9, Math.abs(cross));
      assert(radius > 20, "no corner tighter than a car can turn: " + radius + " on seed " + seed);
      assert(c.w[i] >= 7 && c.w[i] <= 12, "the road is between 14 and 24 units wide: " + c.w[i]);
      for (let j = 0; j < n; j++) { const gap = Math.min(Math.abs(c.cum[j] - c.cum[i]), c.total - Math.abs(c.cum[j] - c.cum[i])); if (gap <= 80) continue; if (eight && dist(p[i], p[j]) < 6) crossings++; if (!eight) assert(dist(p[i], p[j]) > 3 * S.HALF, "two stretches of road " + gap + " apart are too close on seed " + seed); }
    }
    assert(!eight || crossings > 0, "the figure of eight crosses itself");
  }
  assert.strictEqual(ids.size, 16, "all eight loops come up, both ways round");
});

test("what is on the road stays on the road, the pads and patches change with the seed, and every loop has a ramp and room before it", () => {
  const sets = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const c = S.makeCourse(seed * 31, "off"); sets.add(c.id + J(c.feats));
    for (const e of c.feats) { assert(e.a > 0 && e.b < c.total && e.b > e.a, J(e)); for (let s = e.a; s <= e.b; s += 2) { const w = S.pointAt(c, s).w; assert(Math.abs(e.o) + e.h <= w + 1.5, e.k + " hangs over the edge of " + c.name + " " + J(e) + " " + w); } }
    assert(c.feats.some(e => e.k === "jump") && c.feats.some(e => e.k === "boost") && c.feats.some(e => e.k === "snow"), c.name);
  }
  assert(sets.size > 60, "layouts vary: " + sets.size);
  assert.deepStrictEqual(new Set(S.LOOPS.map(l => l.place)).size, 4, "four places"); assert.strictEqual(S.LOOPS.length, 8);
});

const put = (c, s, o, spd) => { const q = S.pointAt(c, s), r = S.startRun(5400, c, 0); r.x = q.x - q.ty * o; r.y = q.y + q.tx * o; r.vx = q.tx * spd; r.vy = q.ty * spd; r.h = S.headingIndex(q.tx, q.ty); let i = 0; while (c.cum[i + 1] <= s) i++; r.seg = i; r.p = s; r.s = s; return r; };
const speedOf = r => Math.sqrt(r.vx * r.vx + r.vy * r.vy);
test("a boost pad pushes the car past its usual top speed, a ramp throws it into the air where it cannot be steered off its line, packed snow grips", () => {
  for (let id = 0; id < 8; id++) {
    const c = S.makeCourse(3, "off", undefined, id), pad = c.feats.find(e => e.k === "boost"), jump = c.feats.find(e => e.k === "jump");
    let r = put(c, pad.a - 3, pad.o, 0.7), top = 0; for (let i = 0; i < 30; i++) { S.tick(r, c); top = Math.max(top, speedOf(r)); } assert(r.pads === 1 && top > 0.95, c.name + " boost " + top);
    r = put(c, pad.a - 3, pad.o > 0 ? pad.o - 6 : pad.o + 6, 0.7); for (let i = 0; i < 12; i++) S.tick(r, c); assert.strictEqual(r.pads, 0, "driving past a pad does nothing");
    r = put(c, jump.a - 3, 0, 0.75); let air = 0; for (let i = 0; i < 12 && !r.air; i++) S.tick(r, c); assert(r.air > 20, c.name + " takes off");
    r.lvl = 10; const vx = r.vx, vy = r.vy; while (r.air) { S.tick(r, c); air++; } assert(air > 20 && air < 50, "about half a second in the air: " + air);
    assert(Math.abs(r.vx / vx - r.vy / vy) < 1e-6 || Math.abs(vx) < 1e-6 || Math.abs(vy) < 1e-6, "in the air the car keeps going the way it was going"); assert.strictEqual(r.jumps, 1);
    r = put(c, jump.a - 1, 0, 0.1); for (let i = 0; i < 10; i++) S.tick(r, c); assert.strictEqual(r.jumps, 0, "a slow car just rolls over the ramp");
    const snow = c.feats.find(e => e.k === "snow"), slip = (o) => { const q = put(c, (snow.a + snow.b) / 2, o, 0.6); q.h = (q.h + 12) % S.N; for (let i = 0; i < 8; i++) S.tick(q, c); const fx = S.dirOf(q.h, 0), fy = S.dirOf(q.h, 1); return Math.abs(q.vx * -fy + q.vy * fx); };
    assert(slip(snow.o) < slip(-snow.o) * 0.6, "snow stops the slide");
  }
});

test("a shortcut counts as part of the road, saves distance, cannot be used twice for the same stretch, and driving it is quicker than going round", () => {
  let n = 0;
  for (let id = 0; id < 8; id++) {
    const c = S.makeCourse(5, "off", undefined, id), q = c.cut; if (!q) continue; n++;
    assert(q.total < q.to - q.from - 10, c.name + " saves distance"); assert(dist(q.pts[0], [S.pointAt(c, q.from).x, S.pointAt(c, q.from).y]) < 0.1);
    const mem = { wait: 0 }, rng = mulberry(1), r = S.startRun(5400, c, 0);
    while (!r.end) {                                       // a hard computer that turns into the shortcut every lap
      const spd = speedOf(r), la = 14 + 22 * spd; let code = 0;
      if (r.p > q.from - la && r.p < q.to - 8 && !r.stun && !r.air) {
        const d = r.p < q.from ? r.p - q.from + la : (r.inCut ? (r.p - q.from) / (q.to - q.from) * q.total : r.p - q.from) + la; let tx, ty;
        if (d > q.total) { const e = S.pointAt(c, q.to + d - q.total); tx = e.x; ty = e.y; } else { let i = 0; while (i < q.len.length - 1 && q.cum[i + 1] <= d) i++; const u = Math.max(0, d - q.cum[i]) / q.len[i]; tx = q.pts[i][0] + (q.pts[i + 1][0] - q.pts[i][0]) * u; ty = q.pts[i][1] + (q.pts[i + 1][1] - q.pts[i][1]) * u; }
        const hx = S.dirOf(r.h, 0), hy = S.dirOf(r.h, 1), X = tx - r.x, Y = ty - r.y, l = Math.sqrt(X * X + Y * Y), v = Math.max(-10, Math.min(10, Math.round(10 * (2 * (hx * Y - hy * X) / l + 1.3 * (r.vx * Y - r.vy * X) / (spd * l || 1))))); if (v !== r.lvl) code = S.CODE.STEER + 10 + v;
      } else code = S.decide(r, c, "hard", mem, rng);
      S.step(r, c, code);
    }
    const round = S.botRun(c, "hard", mulberry(1), 5400).run;
    assert.strictEqual(r.cuts, 3, "once a lap"); assert.strictEqual(r.offFrames, 0, "the shortcut is road"); assert(r.fin && r.fin < round.fin, c.name + ": " + r.fin + " against " + round.fin); assert(r.s < 3 * c.total + 5, "no extra distance is credited");
  }
  assert(n >= 2, "some loops have one");
});

test("the twist schedule depends only on the seed, is spaced out, warns two seconds ahead, and reverses only the steering", () => {
  const a = S.makeCourse(77, "twist"), b = S.makeCourse(77, "twist"), c = S.makeCourse(78, "twist");
  assert.strictEqual(J(a.flips), J(b.flips)); assert.notStrictEqual(J(a.flips), J(c.flips));
  for (let seed = 1; seed <= 200; seed++) {
    const t = S.makeCourse(seed, "twist").flips; assert(t.length >= 2 && t.length <= 3, "two or three twists");
    t.forEach((f, i) => { assert(f.b - f.a >= 300 && f.b - f.a <= 480 && f.a >= S.LOOPS[S.makeCourse(seed, "twist").id].lap + 60, "never before the first lap is over: " + J(f)); if (i) assert(f.a - t[i - 1].b >= 330, "a pause of at least five and a half seconds between twists"); });
    assert(t[t.length - 1].b < 3600, "the twists are over within the first minute");
  }
  const f0 = a.flips[0];
  assert.strictEqual(S.invAt(a, f0.a - 1), 1); assert.strictEqual(S.invAt(a, f0.a), -1); assert.strictEqual(S.invAt(a, f0.b - 1), -1); assert.strictEqual(S.invAt(a, f0.b), 1);
  assert.strictEqual(S.warnAt(a, f0.a - 120), 120); assert.strictEqual(S.warnAt(a, f0.a - 121), 0); assert.strictEqual(S.warnAt(a, f0.a), 0); assert.strictEqual(S.warnAt(a, 0), 0);
  const off = S.makeCourse(77, "off"), back = S.makeCourse(77, "backwards");
  assert.strictEqual(off.flips.length, 0); assert.strictEqual(S.invAt(off, f0.a + 5), 1); assert.strictEqual(S.invAt(back, 5), -1); assert.strictEqual(S.invAt(back, 99999), -1);
  const turn = (c, f) => { const r = S.startRun(900, c, 0); r.lvl = 10; r.f = f - 1; r.vx = 0.5; r.vy = 0.5; const h = r.h; S.tick(r, c); return r.h - h; };
  assert(turn(a, f0.a + 10) < 0 && turn(a, f0.a - 10) > 0 || turn(a, f0.a + 10) !== turn(a, f0.a - 10), "full right lock turns the other way during a twist");
});

test("the simulation: auto-gas reaches a top speed, the car slides sideways far more than a normal car, and the handbrake makes it turn sharper", () => {
  const c = Object.assign({}, S.makeCourse(5, "off"), { feats: [] }), r = S.startRun(3000, c, 0), mem = { wait: 0 }, rng = mulberry(1); let top = 0;
  for (let i = 0; i < 600; i++) { S.step(r, c, S.decide(r, c, "hard", mem, rng)); top = Math.max(top, Math.sqrt(r.vx * r.vx + r.vy * r.vy)); }
  assert(top > 0.6 && top < 0.8, "top speed on the road " + top);
  const turned = (grip, hb) => { const q = S.startRun(3000, S.makeCourse(5, "off", grip), 0); q.lvl = 10; q.hb = hb; for (let i = 0; i < 90; i++) S.tick(q, S.makeCourse(5, "off", grip)); return q; };
  const slip = q => { const fx = S.dirOf(q.h, 0), fy = S.dirOf(q.h, 1), l = q.vx * -fy + q.vy * fx; return Math.abs(l) / (Math.sqrt(q.vx * q.vx + q.vy * q.vy) || 1); };
  assert(slip(turned(0.06, 0)) > slip(turned(0.5, 0)) + 0.1, "the slippery car points one way and moves another");
  const turnRate = (hb) => { const q = S.startRun(3000, S.makeCourse(5, "off"), 0); q.lvl = 10; q.hb = hb; q.vx = 0.5; q.vy = 0.5; const h = q.h; for (let i = 0; i < 20; i++) S.tick(q, S.makeCourse(5, "off")); return Math.abs(q.h - h); };
  assert(turnRate(1) > turnRate(0) * 1.3, "the handbrake turns the car faster");
});

test("input codes: 20..40 set the steering level, 2 and 3 the handbrake, anything else is ignored; a level stays until changed", () => {
  const r = S.startRun(600, S.makeCourse(3, "off"), 0);
  S.press(r, 40); assert.strictEqual(r.lvl, 10); S.press(r, 30); assert.strictEqual(r.lvl, 0); S.press(r, 20); assert.strictEqual(r.lvl, -10); S.press(r, 25); assert.strictEqual(r.lvl, -5);
  S.press(r, 2); assert.strictEqual(r.hb, 1); S.press(r, 3); assert.strictEqual(r.hb, 0); S.press(r, 41); S.press(r, 19); S.press(r, 99); assert.strictEqual(r.lvl, -5);
});

test("far off the road the car is put back on it facing the right way, and sits still for three quarters of a second", () => {
  const c = S.makeCourse(11, "off"), r = S.startRun(3000, c, 0);
  { const q = S.pointAt(c, 0); r.x += q.ty * 40; r.y -= q.tx * 40; } for (let i = 0; i < 3; i++) S.tick(r, c);
  assert.strictEqual(r.resets, 1); assert(r.stun > 0 && r.stun <= S.STUN); assert.strictEqual(r.vx, 0);
  for (let i = 0; i < S.STUN + 2; i++) S.tick(r, c); assert(Math.sqrt(r.vx * r.vx + r.vy * r.vy) > 0, "moving again");
});

test("three laps end the run; a finisher scores the distance, 2000 for finishing and one point for every frame left on the clock", () => {
  const c = S.makeCourse(9, "off"), r = S.startRun(5400, c, 0);
  assert.strictEqual(S.score(r, c), 0);
  r.s = 1234.9; assert.strictEqual(S.score(r, c), 1234);
  r.s = S.LAPS * c.total + 3; r.f = 3000; r.fin = 3000; r.end = 1; assert.strictEqual(S.score(r, c), Math.floor(r.s) + 2000 + (5400 - 3000));
  const b = S.botRun(c, "hard", mulberry(1), 5400).run; assert(b.fin > 0 && b.end === 1 && b.s >= S.LAPS * c.total, "a hard computer finishes three laps");
});

test("hard and medium computer players finish three laps on every track in every mode; easy ones usually do", () => {
  const fin = { easy: 0, medium: 0, hard: 0 }, N = 60;
  for (let i = 0; i < N; i++) for (const lv of Object.keys(fin)) {
    const c = S.makeCourse(300 + i * 13, i % 3 === 0 ? "backwards" : i % 3 === 1 ? "off" : "twist"), r = S.botRun(c, lv, mulberry(i + 1), 5400).run;
    if (r.fin) fin[lv]++; if (lv !== "easy") assert(r.resets === 0, lv + " drove off the world on seed " + (300 + i * 13));
  }
  console.log("      finished of " + N + ": easy " + fin.easy + ", medium " + fin.medium + ", hard " + fin.hard);
  assert.strictEqual(fin.hard, N); assert.strictEqual(fin.medium, N); assert(fin.easy >= N * 0.9);
});

test("a run is a pure function of the track and the inputs", () => {
  const c = S.makeCourse(9, "twist"), a = S.botRun(c, "medium", mulberry(5), 5400), b = S.startRun(5400, c, 0);
  S.advance(b, c, a.log, 5400);
  assert.strictEqual(J(a.run), J(b), "replaying the log gives the same run");
  const half = S.startRun(5400, c, 0); S.advance(half, c, a.log, 700); S.advance(half, c, a.log, 5400);
  assert.strictEqual(J(a.run), J(half), "replaying in two pieces gives the same run");
});

test("the ready phase: everyone must be ready, the track stays secret until the race starts", () => {
  let s = game(3, 60);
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

test("options: length is clamped, twist defaults to \"twist\" and accepts only its three modes, grip is clamped", () => {
  assert.strictEqual(E.newGame({ players: 1, options: {} }, mulberry(1)).options.twist, "twist");
  assert.strictEqual(E.newGame({ players: 1, options: {} }, mulberry(1)).options.length, 90);
  assert.strictEqual(E.newGame({ players: 1, options: { twist: "chaos" } }, mulberry(1)).options.twist, "twist");
  for (const m of ["off", "backwards", "twist"]) assert.strictEqual(E.newGame({ players: 1, options: { twist: m } }, mulberry(1)).options.twist, m);
  assert.strictEqual(E.newGame({ players: 1, options: { length: 5 } }, mulberry(1)).options.length, 10);
  assert.strictEqual(E.newGame({ players: 1, options: { length: 9999 } }, mulberry(1)).options.length, 150);
  assert.strictEqual(E.newGame({ players: 1, options: { grip: 5 } }, mulberry(1)).options.grip, 0.5);
  assert.strictEqual(E.newGame({ players: 1, options: { grip: 0.0001 } }, mulberry(1)).options.grip, 0.03);
  assert.strictEqual(E.newGame({ players: 1, options: {} }, mulberry(1)).options.grip, S.GRIP);
  const v = E.view(allReady(game(1, 60, 1, { twist: "backwards" }), 1), 0); assert.strictEqual(v.twist, "backwards"); assert.strictEqual(v.laps, 3);
});

test("a verified tick equals what the phone ran locally, in one piece or in many", () => {
  let s = allReady(game(2, 90), 2); const c = S.makeCourse(s.seed, "twist"), log = play(s, 0, "medium").log;
  const local = S.startRun(5400, c, 0); S.advance(local, c, log, 5400);
  let whole = E.act(s, 0, { type: "tick", from: 0, upTo: 5400, log }).state;
  assert.strictEqual(J(whole.runs[0]), J(local)); assert(whole.done[0]); assert(!whole.done[1]);
  let pieces = s, from = 0;
  for (const upTo of [200, 450, 451, 900, 2000, 5400]) { pieces = E.act(pieces, 0, { type: "tick", from, upTo, log: log.filter(e => e[0] >= from && e[0] < upTo) }).state; from = pieces.runs[0].f; }
  assert.strictEqual(J(pieces.runs[0]), J(local));
});

test("each seat starts in its own lane across the road, all behind the same line", () => {
  const s = game(8, 60), xs = new Set(s.runs.map(r => r.x + "," + r.y)); assert.strictEqual(xs.size, 8);
  const c = S.makeCourse(s.seed, "twist"); s.runs.forEach(r => assert(dist([r.x, r.y], c.pts[0]) <= S.HALF, "inside the road"));
});

test("a lost or repeated message is harmless; a gap in the moves is refused with a plain sentence", () => {
  let s = allReady(game(1, 90), 1); const log = play(s, 0, "hard").log;
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  const same = E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: log.filter(e => e[0] < 300) }).state;
  assert.strictEqual(J(same.runs[0]), J(s.runs[0]), "the same batch twice");
  const overlap = E.act(s, 0, { type: "tick", from: 100, upTo: 600, log: log.filter(e => e[0] >= 100 && e[0] < 600) }).state;
  assert.strictEqual(overlap.runs[0].f, 600, "resending from an older frame is fine");
  assert.throws(() => E.act(s, 0, { type: "tick", from: 500, upTo: 600, log: [] }), /did not arrive/);
});

test("nobody runs ahead of the race clock; the server stamps t and the engine clamps to it", () => {
  const s = allReady(game(1, 90), 1), log = play(s, 0, "hard").log;
  const a = E.act(s, 0, { type: "tick", from: 0, upTo: 5400, log, t: 10000 }).state;
  assert.strictEqual(a.runs[0].f, 600 + 45, "10 s elapsed: 600 frames plus 0.75 s of slack");
  const b = E.act(s, 0, { type: "tick", from: 0, upTo: 5400, log: [], t: -3000 }).state;
  assert.strictEqual(b.runs[0].f, 0, "before the start nothing moves");
  const c = E.act(s, 0, { type: "tick", from: 0, upTo: 99999999, log: [] }).state;
  assert(c.runs[0].end !== 0 && c.runs[0].f <= 5400, "with no clock (pass the phone) the whole run is accepted, but never longer than the race");
});

test("bad moves are refused with sentences, and a phone cannot send a result or move someone else", () => {
  const s = allReady(game(2, 60), 2);
  for (const [bad, re] of [[{ type: "tick", from: 0, upTo: 10, log: "no" }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 4]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[1, 41]] }, /cannot read/], [{ type: "tick", from: 0, upTo: 10, log: [[5, 20], [2, 20]] }, /out of order/],
    [{ type: "tick", from: 0, upTo: 10, log: [[1, 20], [1, 2], [1, 21], [1, 22]] }, /one instant/], [{ type: "tick", from: "a", upTo: 10, log: [] }, /cannot read/], [{ type: "finish", score: 99999 }, /not a move/], [{ type: "end" }, /race clock/]])
    assert.throws(() => E.act(s, 0, bad, mulberry(1)), re, J(bad));
  assert.throws(() => E.act(s, 0, { type: "tick", from: 0, upTo: 10, log: Array.from({ length: 1600 }, (_, i) => [i, 20]) }), /Too many/);
  const r = E.act(s, 0, { type: "tick", from: 0, upTo: 100, log: [], score: 99999, s: 99999, runs: [] }).state;
  assert.strictEqual(r.runs[1].f, 0, "seat 1 is untouched"); assert(E.view(r, 0).scores === undefined); assert(r.runs[0].s < 50, "claimed fields are ignored");
  assert.throws(() => E.act(s, 5, { type: "ready" }), /not in this race/);
});

test("act never changes the state it is given", () => {
  const s = deepFreeze(allReady(game(2, 60), 2));
  E.act(s, 0, { type: "tick", from: 0, upTo: 300, log: [[10, 30], [14, 2]] }); E.act(s, null, { type: "end" }); E.view(s, 0); E.ranking(s);
});

test("the race clock ends the race: unfinished runners keep their last verified progress and are marked dnf", () => {
  let s = allReady(game(3, 90), 3);
  s = E.act(s, 0, { type: "tick", from: 0, upTo: 5400, log: play(s, 0, "hard").log }).state;
  s = E.act(s, 1, { type: "tick", from: 0, upTo: 300, log: [] }).state;
  assert.deepStrictEqual(E.waitingOn(s), [1, 2]);
  const e = E.act(s, null, { type: "end" });
  assert.strictEqual(e.state.phase, "over"); assert(E.isOver(e.state)); assert.deepStrictEqual(E.waitingOn(e.state), []);
  assert.deepStrictEqual(e.events.filter(x => x.type === "finished").map(x => [x.seat, x.dnf]), [[1, true], [2, true]]);
  const v = E.view(e.state, 1); assert.strictEqual(v.runners[1].dnf, true); assert.strictEqual(v.runners[2].f, 0);
  assert.deepStrictEqual(E.ranking(e.state)[0], [0]);
  assert.throws(() => E.act(e.state, 1, { type: "tick", from: 300, upTo: 400, log: [] }), /over/);
});

test("ranking: furthest round the track first, a finisher beats everyone who did not, equal scores share a place, every seat once", () => {
  let s = allReady(game(4, 60), 4); s = E.act(s, null, { type: "end" }).state;
  const t = clone(s), c = S.makeCourse(t.seed, t.options.twist, t.options.grip);
  [100, 900, 900, 400].forEach((d, i) => { t.runs[i].s = d; t.runs[i].end = 0; t.runs[i].fin = 0; });
  assert.deepStrictEqual(E.ranking(t), [[1, 2], [3], [0]]);
  t.runs[0].s = S.LAPS * c.total; t.runs[0].fin = 5000; t.runs[0].end = 1; assert.deepStrictEqual(E.ranking(t), [[0], [1, 2], [3]]);
  assert.deepStrictEqual(E.ranking(t).flat().sort(), [0, 1, 2, 3]);
});

test("pass the phone: each player runs the same track in turn with no clock, and the race ends when all have run", () => {
  let s = allReady(game(3, 90, 77), 3);
  const levels = ["easy", "hard", "medium"];
  for (let p = 0; p < 3; p++) { const a = play(s, p, levels[p], 10 + p); s = E.act(s, p, a).state; }
  assert(E.isOver(s)); const v = E.view(s, null), g = v.ranking; assert.strictEqual(g.flat().length, 3); assert.strictEqual(v.scores.length, 3);
  assert(v.scores[1] > v.scores[0], "hard beats easy on the same track");
});

test("bots: a bot's tick replays to the run it planned, and the levels are really different", () => {
  const s = allReady(game(1, 90, 5), 1), c = S.makeCourse(s.seed, "twist");
  const a = play(s, 0, "medium"), r = E.act(s, 0, a).state, planned = S.botRun(c, "medium", mulberry(3), 5400, null, 0).run;
  assert.strictEqual(J(r.runs[0]), J(planned));
  const total = { easy: 0, medium: 0, hard: 0 }, wins = { hardOverEasy: 0, hardOverMedium: 0, mediumOverEasy: 0 }, N = 40;
  for (let i = 0; i < N; i++) {
    const g = allReady(game(1, 90, 1000 + i), 1), sc = {};
    for (const lv of Object.keys(total)) { const x = E.act(g, 0, E.botDecide(E.view(g, 0), lv, {}, mulberry(i + 17))).state; sc[lv] = E.view(x, null).scores ? E.view(x, null).scores[0] : E.view(x, null).runners[0].score; total[lv] += sc[lv]; }
    if (sc.hard > sc.easy) wins.hardOverEasy++; if (sc.hard >= sc.medium) wins.hardOverMedium++; if (sc.medium > sc.easy) wins.mediumOverEasy++;
  }
  console.log("      average score easy " + Math.round(total.easy / N) + ", medium " + Math.round(total.medium / N) + ", hard " + Math.round(total.hard / N) + "; hard beat easy " + wins.hardOverEasy + "/" + N + ", hard >= medium " + wins.hardOverMedium + "/" + N + ", medium beat easy " + wins.mediumOverEasy + "/" + N);
  assert(total.hard > total.medium * 1.02 && total.medium > total.easy * 1.05, "levels must be ordered");
  assert(wins.hardOverEasy >= N * 0.9 && wins.hardOverMedium >= N * 0.7 && wins.mediumOverEasy >= N * 0.8);
});

test("view: runners are public (position, heading, lap), `mine` is only your own verified state, and the view survives JSON", () => {
  let s = allReady(game(2, 60), 2); s = E.act(s, 0, { type: "tick", from: 0, upTo: 120, log: [] }).state;
  const v0 = JSON.parse(J(E.view(s, 0))), v1 = JSON.parse(J(E.view(s, 1))), pub = E.view(s, null);
  assert.strictEqual(v0.mine.f, 120); assert.strictEqual(v1.mine.f, 0); assert.strictEqual(pub.mine, null); assert.strictEqual(pub.runners[0].f, 120);
  const q = v0.runners[0]; assert(q.secs === 2 && q.lap === 1 && typeof q.x === "number" && typeof q.y === "number" && typeof q.h === "number" && q.frac >= 0 && q.frac <= 1);
  assert(v0.runners[0].s > 0 && v0.runners[1].s === 0);
  assert(!("vx" in v0.runners[0]), "a rival's speed vector is not public (positions are enough)");
});

test("view: a car that points almost all the way round still has a heading the other phones can draw", () => {
  const s = game(2, 60, 4); s.runs[1].h = S.N - 0.02; const h = E.view(s, 0).runners[1].h;
  assert(Number.isFinite(S.dirOf(h, 0)) && Number.isFinite(S.dirOf(h, 1)), "heading " + h + " is off the end of the direction table");
});
test("computers: the arcade settings are declared, and the game has the three computer levels", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]); assert.strictEqual(E.arcade.fps, 60); assert(E.arcade.tickMs <= 1000);
  assert.deepStrictEqual(E.onlineOptions, ["length", "twist"]); assert.strictEqual(E.id, "skidway");
});

test("medals: made from this very sim.js (after a change run: node tools/race-medals.js skidway), and each one is harder than the one before", () => {
  const fs = require("fs"), dir = require("path").join(__dirname, "/"), M = require("./medals.js"), stamp = require("crypto").createHash("sha1").update(fs.readFileSync(dir + "sim.js")).digest("hex").slice(0, 12);
  assert(fs.readFileSync(dir + "medals.js", "utf8").includes("sim.js " + stamp + " "), "medals.js is out of date"); assert(Object.keys(M).length >= 3);
  Object.values(M).forEach(c => assert(c.length === 4 && c[0] > 0 && c[0] < c[1] && c[1] < c[2] && c[2] < c[3], c.join()));
});

console.log(passed + " passed");
if (process.exitCode) console.error("FAILED");
