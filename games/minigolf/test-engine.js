"use strict";
const E = require("./engine.js"), assert = require("assert");
const course = require("./content/courses.json");
/* PART=1/3 runs every third test, so the file can be run as three processes side by side */
const [PART, OF] = (process.env.PART || "1/1").split("/").map(Number); let pass = 0, fail = 0, nth = 0;
function t(name, fn) { if (nth++ % OF !== PART - 1) return; try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const C = (o) => Object.assign({ w: 100, h: 160, par: 2, tee: [50, 140], cup: [50, 20], cupRadius: 3.2, walls: [], sand: [], water: [], bumpers: [] }, o);

t("simulation is deterministic", () => { const c = course.holes[4]; assert.deepStrictEqual(E.simulate(c, c.tee, 270, 60), E.simulate(c, c.tee, 270, 60)); });
t("a gentle putt stops short, a hard putt reaches the far side", () => {
  const c = C({}), a = E.simulate(c, [50, 140], 270, 20), b = E.simulate(c, [50, 140], 270, 60);
  assert(a.end[1] > 100 && a.result === "rolled"); assert(b.end[1] < a.end[1]);
});
t("ball bounces off a wall", () => {
  const c = C({ walls: [[30, 80, 70, 80]], cup: [50, 20] }), r = E.simulate(c, [50, 140], 270, 80);
  assert(r.bounces.length > 0 && r.end[1] > 80, "should stay below the wall: " + r.end);
});
t("hits carry the path index and kind of each bounce", () => {
  const c = C({ walls: [[30, 80, 70, 80]], bumpers: [[50, 110, 3]] }), r = E.simulate(c, [50, 140], 270, 80);
  assert(r.hits.length === r.bounces.length && r.hits.length > 0);
  for (const h of r.hits) { assert(h.i >= 1 && h.i < r.path.length, "index in range: " + h.i); assert(h.kind === "wall" || (h.kind === "bumper" && h.n === 0)); }
});
t("sand slows the ball", () => {
  const plain = E.simulate(C({}), [50, 140], 270, 50), sandy = E.simulate(C({ sand: [[0, 60, 100, 60]] }), [50, 140], 270, 50);
  assert(sandy.end[1] > plain.end[1] + 5);
});
t("water sends the ball back and costs a stroke", () => {
  const c = C({ water: [[0, 60, 100, 20]] }); assert.strictEqual(E.simulate(c, [50, 140], 270, 80).result, "water");
});
t("a slow putt on target drops in; a fast one skips over", () => {
  const c = C({}), slow = E.simulate(c, [50, 40], 270, 40), fast = E.simulate(c, [50, 40], 270, 100);
  assert.strictEqual(slow.result, "holed"); assert.notStrictEqual(fast.result, "holed");
});
function game(n, holes) { return E.newGame({ players: n, names: ["A", "B", "C", "D", "E", "F"].slice(0, n), options: { holes, play: "turns" } }); }
t("first shot goes in seat order, then the ball farthest from the cup", () => {
  let s = game(3, 3); assert.strictEqual(s.turn, 0);
  s = E.act(s, 0, { type: "putt", angle: 270, power: 40 }).state; assert.strictEqual(s.turn, 1);
  s = E.act(s, 1, { type: "putt", angle: 270, power: 20 }).state;   // goes less far than player 0
  s = E.act(s, 2, { type: "putt", angle: 270, power: 10 }).state;   // the shortest shot is now farthest
  assert.strictEqual(s.turn, 2);
});
t("wrong player and bad input are refused without changing the state", () => {
  const s = game(2, 3), j = JSON.stringify(s);
  assert.throws(() => E.act(s, 1, { type: "putt", angle: 270, power: 40 }), /turn/);
  assert.throws(() => E.act(s, 0, { type: "putt", angle: "x", power: 40 }), /Aim/);
  assert.throws(() => E.act(s, 0, { type: "putt", angle: 90, power: 0 }), /power/);
  assert.strictEqual(JSON.stringify(s), j);
});
t("views never expose hidden data and a hole finishes with a scorecard", () => {
  let s = game(1, 3), v = E.view(s, 0); assert.strictEqual(v.holes, 3); assert.strictEqual(v.course.par, 2);
  for (let i = 0; i < 40 && s.phase === "aim"; i++) s = E.act(s, 0, E.botDecide(E.view(s, 0), "hard", {}, null) ).state;
  assert.strictEqual(s.phase, "holeOver"); assert.strictEqual(E.view(s, 0).scorecard[0].length, 1);
  assert(E.view(s, 0).scorecard[0][0] <= 8);
});
t("pickup after 8 strokes", () => {
  let s = game(1, 3); for (let i = 0; i < 8; i++) s = E.act(s, 0, { type: "putt", angle: 0, power: 3 }).state;
  assert.strictEqual(s.phase, "holeOver"); assert.strictEqual(s.scorecard[0][0], 8);
});
t("full game ends with the lowest total as winner", () => {
  let s = game(2, 3), guard = 0;
  while (!E.isOver(s) && guard++ < 400) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "medium", {}, mul(guard))).state; }
  assert(E.isOver(s)); const tot = s.scorecard.map(r => r.reduce((a, b) => a + b, 0)); assert.strictEqual(tot[s.winner], Math.min(...tot));
});
function mul(a) { return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }
t("hard bot holes every starter hole (par+2 on average)", () => {
  let over = 0, n = 0;
  for (let h = 0; h < course.holes.length; h++) {
    const g = E.newGame({ players: 1, options: { holes: 18 } });
    // play hole h only
    let x = JSON.parse(JSON.stringify(g)); x.hole = h; x.balls = [course.holes[h].tee.slice()]; x.strokes = [0]; x.done = [false];
    let guard = 0; while (x.phase === "aim" && guard++ < 20) x = E.act(x, 0, E.botDecide(E.view(x, 0), "hard", {}, null)).state;
    assert.strictEqual(x.phase, "holeOver", course.holes[h].name + " not finished"); over += x.scorecard[0][0] - course.holes[h].par; n++;
    assert(x.scorecard[0][0] < 8, course.holes[h].name + " took pickup");
  }
  console.log("     average vs par: " + (over / n).toFixed(2)); assert(over / n <= 2);
});
t("bot levels rank by strokes (hard < easy)", () => {
  const tot = { easy: 0, medium: 0, hard: 0 };
  for (const lv of Object.keys(tot)) for (let seed = 1; seed <= 6; seed++) {
    let x = E.newGame({ players: 1, options: { holes: 9 } }), r = mul(seed * 77), guard = 0;
    while (!E.isOver(x) && guard++ < 400) x = E.act(x, 0, E.botDecide(E.view(x, 0), lv, {}, r)).state;
    tot[lv] += x.scorecard[0].reduce((a, b) => a + b, 0);
  }
  console.log("     strokes (54 holes): " + JSON.stringify(tot)); assert(tot.hard < tot.easy);
});

/* ---------- outlines, slopes, mills ---------- */
const inPoly = (x, y, p) => { let h = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) h = !h; } return h; };
const segDist = (p, w) => { const ex = w[2] - w[0], ey = w[3] - w[1], t = Math.max(0, Math.min(1, ((p[0] - w[0]) * ex + (p[1] - w[1]) * ey) / (ex * ex + ey * ey || 1))); return Math.hypot(p[0] - w[0] - t * ex, p[1] - w[1] - t * ey); };
const onHole = (h, n) => { const x = E.newGame({ players: n || 1, options: { holes: 18, play: "turns" } }); x.hole = h; x.balls = x.balls.map(() => course.holes[h].tee.slice()); return x; };
const mills = course.holes.map((c, h) => h).filter(h => course.holes[h].mills);
t("every hole has its own outline, with the tee and a clear cup inside it", () => {
  assert.strictEqual(new Set(course.holes.map(c => JSON.stringify(c.outline))).size, 18);
  for (const c of course.holes) {
    const edge = c.outline.map((p, i) => p.concat(c.outline[(i + 1) % c.outline.length])).concat(c.walls);
    for (const w of edge) { for (const cup of [c.cup].concat(c.cup2 ? [c.cup2.at] : [])) assert(segDist(cup, w) >= 6, c.name + ": an edge is within 6 units of a cup"); assert(segDist(c.tee, w) > 1.6, c.name + ": an edge touches the tee"); }
    assert(inPoly(c.cup[0], c.cup[1], c.outline) && inPoly(c.tee[0], c.tee[1], c.outline), c.name + ": tee or cup outside");
  }
});
t("the ball bounces off the outline and never leaves it", () => {
  const r = mul(4242);
  for (let h = 0; h < 18; h++) for (let g = 0; g < 40; g++) {
    let x = onHole(h);
    while (x.phase === "aim") { x = E.act(x, 0, { type: "putt", angle: r() * 360, power: 20 + r() * 80 }).state; const ride = new Set(); for (const b of x.lastShot.bounces) for (let i = 0; i < (b.len || 0); i++) ride.add(b.i + i);      // a loop swings out over the rail
      x.lastShot.path.concat([x.balls[0]]).forEach((q, i) => assert(ride.has(i) || inPoly(q[0], q[1], course.holes[h].outline), course.holes[h].name + ": ball outside at " + q)); }
  }
});
t("no hole can be holed from the tee by aiming straight at the flag", () => {
  for (let h = 0; h < 18; h++) { const c = E.view(onHole(h), 0).course, a = Math.atan2(c.cup[1] - c.tee[1], c.cup[0] - c.tee[0]) * 180 / Math.PI; for (let p = 5; p <= 100; p++) assert.notStrictEqual(E.simulate(c, c.tee, a, p).result, "holed", c.name + " at " + p); }
});
t("the hard bot makes par or better on every hole", () => {
  for (let h = 0; h < 18; h++) { let x = onHole(h); while (x.phase === "aim") x = E.act(x, 0, E.botDecide(E.view(x, 0), "hard", {}, null)).state; assert(x.scorecard[0][0] <= course.holes[h].par, course.holes[h].name + ": " + x.scorecard[0][0]); }
});
t("a slope bends the putt, and a ball can still stop on it", () => {
  const c = C({ slopes: [{ area: [0, 0, 100, 160], push: [25, 0] }] }), r = E.simulate(c, [30, 140], 270, 50); assert(r.end[0] > 35 && r.result === "rolled", "bent right: " + r.end);
  const poly = C({ slopes: [{ area: [[0, 0], [100, 0], [100, 60], [0, 60]], push: [25, 0] }] }); assert.strictEqual(E.simulate(poly, [30, 140], 270, 30).end[0], 30);
  for (const h of course.holes) for (const s of h.slopes || []) assert(Math.hypot(s.push[0], s.push[1]) < 50, h.name + ": a ball would never stop");
});
t("water and sand can have any outline", () => {
  const tri = [[0, 100], [100, 100], [50, 60]];
  assert.strictEqual(E.simulate(C({ water: [tri] }), [50, 140], 270, 80).result, "water"); assert.strictEqual(E.simulate(C({ water: [tri] }), [5, 140], 270, 80).result, "water"); assert.notStrictEqual(E.simulate(C({ water: [tri] }), [5, 90], 270, 50).result, "water");
  assert(E.simulate(C({ sand: [tri] }), [50, 140], 270, 60).end[1] > E.simulate(C({}), [50, 140], 270, 60).end[1] + 5);
});
t("a mill turns one step for each stroke of the player who is up, the same for everyone", () => {
  assert(mills.length >= 2);
  for (const h of mills) {
    const m0 = course.holes[h].mills[0], at = x => E.view(x, 0).course.mills[0].angle; let x = onHole(h, 2);
    assert.strictEqual(at(x), m0.start); x = E.act(x, 0, { type: "putt", angle: 270, power: 5 }).state;
    assert.strictEqual(x.lastShot.mills[0], m0.start, "the shot remembers where the blades stood"); assert.strictEqual(x.turn, 1); assert.strictEqual(at(x), m0.start);
    x = E.act(x, 1, { type: "putt", angle: 270, power: 3 }).state; assert.strictEqual(x.turn, 1); assert.strictEqual(at(x), m0.start + m0.step);
  }
});
t("mill blades block the ball, and the ball gets through when they stand open", () => {
  const mk = angle => C({ mills: [{ kind: "windmill", at: [50, 80], len: 47, blades: 2, step: 90, angle }] });
  assert(E.simulate(mk(0), [30, 140], 270, 90).end[1] > 80); assert(E.simulate(mk(90), [30, 140], 270, 90).end[1] < 80);
});
t("a blade that turns onto a resting ball pushes it aside", () => {
  let moved = 0; const r = mul(99);
  for (const h of mills) for (let g = 0; g < 400; g++) {
    const c = course.holes[h], m = c.mills[(r() * c.mills.length) | 0], a = r() * 6.28, d = 3 + r() * (m.len - 3), x = onHole(h, 1), spot = [m.at[0] + Math.cos(a) * d, m.at[1] + Math.sin(a) * d];
    if (!inPoly(spot[0], spot[1], c.outline)) continue;
    x.balls[0] = spot; const n = E.act(x, 0, { type: "putt", angle: r() * 360, power: 3 }).state, b = n.balls[0], end = n.lastShot.path[n.lastShot.path.length - 1];
    if (Math.hypot(b[0] - end[0], b[1] - end[1]) > 0.2) moved++;
    assert(inPoly(b[0], b[1], c.outline), c.name + ": pushed outside to " + b);
  }
  assert(moved > 20, "moved " + moved);
});

/* ---------- the Night Fair's parts ---------- */
const users = k => course.holes.filter(c => Array.isArray(c[k]) ? c[k].length : c[k]).length;
t("two gardens of nine, and every new part is on at least two holes", () => {
  for (const p of ["garden", "fair"]) assert.strictEqual(course.holes.filter(c => c.place === p).length, 9);
  for (const k of ["pipes", "decks", "ice", "drums", "cup2", "loops"]) assert(users(k) >= 2, k + ": " + users(k));
});
t("rounds: 3, 6, 9 or 18 holes, from one garden or day into night, always easy to hard", () => {
  const list = (holes, c, r) => E.newGame({ players: 2, options: { holes, course: c } }, r).list;
  assert.deepStrictEqual(list(9, "garden", mul(1)), [0, 1, 2, 3, 4, 5, 6, 7, 8]); assert.deepStrictEqual(list(9, "fair", mul(1)), [9, 10, 11, 12, 13, 14, 15, 16, 17]); assert.strictEqual(list(18, "fair").length, 18);
  const seen = new Set(); for (let i = 1; i < 40; i++) for (const c of ["garden", "fair", "both"]) for (const n of [3, 6, 9]) { const l = list(n, c, mul(i * 7919)); assert.strictEqual(l.length, n); assert(l.every((h, k) => !k || h > l[k - 1]), "in order: " + l); if (n === 3) seen.add(l.join()); if (c === "both") assert(l[0] < 9 && l[n - 1] > 8); }
  assert(seen.size > 20, "short rounds differ: " + seen.size); assert.strictEqual(list(7, "moon").length, 9);
  const v = E.view(E.newGame({ players: 1, options: { holes: 3, course: "fair" } }), 0); assert.strictEqual(v.course.place, "fair"); assert.strictEqual(v.pars.length, 3);
});
t("a pipe always sends the ball out the same way, just as fast", () => {
  const c = C({ pipes: [{ in: [50, 100], r: 4, out: [20, 40], dir: 0, speed: 40 }] }), a = E.simulate(c, [50, 140], 270, 60), b = E.simulate(c, [60, 110], 225, 90);
  assert.strictEqual(a.hits[0].kind, "pipe"); assert.deepStrictEqual(a.path[a.hits[0].i], [20, 40]); assert.deepStrictEqual(a.end, b.end); assert(a.end[0] > 30 && Math.abs(a.end[1] - 40) < 0.01);
  for (const h of course.holes) for (const p of h.pipes || []) { const r = E.simulate(h, p.out, p.dir, p.speed / 1.2); assert(!r.hits.some(x => x.kind === "pipe"), h.name + ": the pipe feeds itself"); assert.strictEqual(r.result, "rolled", h.name + ": the pipe holes or drowns the ball"); }
});
t("a drawbridge follows its cycle by the player's own strokes, and tips off a ball left on it", () => {
  for (const [h, c] of course.holes.entries()) for (const d of c.decks || []) {
    let x = onHole(h, 2); const at = () => E.view(x, 0).course.decks[0].down; assert.strictEqual(at(), d.cycle[0]);
    x = E.act(x, 0, { type: "putt", angle: 270, power: 5 }).state; assert.strictEqual(x.turn, 1); assert.strictEqual(at(), d.cycle[0]); assert.strictEqual(x.lastShot.decks[0], d.cycle[0]);
    const mid = [d.area[0] + d.area[2] / 2, d.area[1] + d.area[3] / 2], up = d.cycle.indexOf(0), from = [mid[0], d.area[1] + d.area[3] + 14], y = onHole(h);
    for (const down of [0, 1]) { y.balls[0] = from; y.strokes[0] = d.cycle.indexOf(down); assert.strictEqual(E.act(y, 0, { type: "putt", angle: 270, power: 60 }).state.lastShot.result === "water", !down, c.name + " down=" + down); }
    const z = onHole(h); z.balls[0] = mid; z.strokes[0] = (up + d.cycle.length - 1) % d.cycle.length; const b = E.act(z, 0, { type: "putt", angle: 0, power: 1.5 }).state.balls[0]; assert(b[1] < d.area[1] || b[1] > d.area[1] + d.area[3], c.name + ": still on the raised bridge"); assert(inPoly(b[0], b[1], c.outline));
  }
});
t("ice has a fifth of the grip", () => {
  const roll = o => 140 - E.simulate(C(Object.assign({ cup: [90, 5] }, o)), [50, 140], 270, 25).end[1], g = roll({}), i = roll({ ice: [[0, 0, 100, 160]] }); assert(Math.abs(i / g - 5) < 0.3, (i / g).toFixed(2));
});
t("the easy cup costs one stroke more", () => {
  const h = course.holes.findIndex(c => c.cup2), c = course.holes[h], x = onHole(h); x.balls[0] = [c.cup2.at[0], c.cup2.at[1] + 10];
  const n = E.act(x, 0, { type: "putt", angle: 270, power: 30 }).state; assert.strictEqual(n.lastShot.result, "holed"); assert.strictEqual(n.scorecard[0][0], 2); assert.strictEqual(n.lastShot.extra, 1); assert.deepStrictEqual(n.balls[0], c.cup2.at);
});
t("a loop needs speed: about 60% from the tee goes round, less rolls back", () => {
  const c = course.holes.find(h => h.name === "Roller Coaster"), a = Math.atan2(c.loops[0].in[1] - c.tee[1], c.loops[0].in[0] - c.tee[0]) * 180 / Math.PI;
  const ride = p => (E.simulate(c, c.tee, a, p).hits.find(h => h.kind === "loop") || {}).round; assert.strictEqual(ride(57), false); assert.strictEqual(ride(62), true);
  assert(E.simulate(c, c.tee, a, 57).end[1] > 110); assert(E.simulate(c, [20, 80], 90, 60).end[1] < 92, "no way back through the flap");
});
t("a finished hole moves on by itself in rooms, and nothing else does", () => {
  let s = E.newGame({ players: 2, options: { holes: 3 } }, mul(5)), r = mul(9), pauses = 0; const keys = new Set();
  while (!E.isOver(s)) { const n = E.autoNext(s); assert.strictEqual(!!n, s.phase === "holeOver"); if (n) { pauses++; keys.add(n.key); s = E.act(s, n.seat, n.action).state; } else { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "medium", {}, r)).state; } }
  assert.strictEqual(E.autoNext(s), null); assert.strictEqual(pauses, 3); assert.strictEqual(keys.size, 3);
});
t("awards name the longest putt, most bounces and wettest ball", () => {
  let s = E.newGame({ players: 2, options: { holes: 3, course: "both" } }, mul(5)), r = mul(77); assert.strictEqual(E.view(s, 0).awards, undefined);
  while (!E.isOver(s)) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "easy", {}, r)).state; }
  const a = E.awards(s); assert(a.some(x => x.title === "Longest putt")); for (const x of a) assert(x.seat >= 0 && x.seat < 2 && x.detail); assert.deepStrictEqual(E.view(s, 1).awards, a);
  s.stats = [{ longest: 80, bounces: 0, splashes: 3, aces: 0 }, { longest: 20, bounces: 7, splashes: 1, aces: 0 }]; s.list = [0, 1, 2]; s.scorecard = [[2, 2, 3], [3, 8, 3]];
  assert.deepStrictEqual(E.awards(s), [{ seat: 0, title: "Longest putt", detail: "Holed it from {n} m away", vars: { n: "8.0" } }, { seat: 1, title: "Most bounces", detail: "Bounced {n} times on the way round", vars: { n: 7 } }, { seat: 0, title: "Wettest ball", detail: "Went into the water {n} times", vars: { n: 3 } },
    { seat: 0, title: "Steady hands", detail: "Par or better on every hole", vars: {} }, { seat: 1, title: "Never gave up", detail: "Took {n} strokes on {hole} and played on", vars: { n: 8, hole: "Bank Shot Corner" } }]);
  delete s.stats; assert.deepStrictEqual(E.awards(s), [], "an older saved game");
});
const room = (n, holes) => E.newGame({ players: n, names: ["A", "B", "C", "D", "E", "F"].slice(0, n), options: { holes: holes || 3 } }, mul(3)), soft = { type: "putt", angle: 270, power: 6 };
const sink = (x, p) => { let g = 0; while (!x.done[p] && g++ < 20) x = E.act(x, p, E.botDecide(E.view(x, p), "hard", {}, null)).state; return x; };
t("in a room everybody may putt at any time, and nobody waits for a turn", () => {
  let s = room(3); assert.strictEqual(s.options.play, "together"); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert(!("turn" in E.view(s, 0)));
  s = E.act(s, 2, soft).state; s = E.act(s, 2, soft).state; s = E.act(s, 0, soft).state; assert.deepStrictEqual(s.strokes, [1, 0, 2]);
  assert.deepStrictEqual(E.waitingOn(s), [1, 2, 0], "whoever has waited longest is named first");
  const v = E.view(s, 1); assert.deepStrictEqual(v.shots.map(x => x && x.n), [3, null, 2]); assert.strictEqual(v.lastShot, undefined); assert.strictEqual(v.trails, undefined);
  assert.strictEqual(E.newGame({ players: 1, options: {} }).options.play, "turns"); assert(E.actions(s, 0).length && !E.actions(s, null).length); assert.throws(() => E.act(s, null, soft), /Only players/);
});
t("together: a putt goes exactly as it would have gone alone, whatever the others do", () => {
  let a = room(2), b = room(2); a = E.act(a, 0, soft).state; b = E.act(E.act(b, 1, { type: "putt", angle: 200, power: 90 }).state, 0, soft).state; assert.deepStrictEqual(a.shots[0].path, b.shots[0].path); assert.deepStrictEqual(a.balls[0], b.balls[0]);
});
t("together: the hole ends when all are in, with everybody's way round, and those who are in may honk once", () => {
  let s = room(3); assert.throws(() => E.act(s, 0, { type: "horn" }), /ball is in/); s = sink(s, 1); assert(s.holed[1]); assert.deepStrictEqual(s.inOrder, [1]); assert.throws(() => E.act(s, 1, soft), /done/); assert.deepStrictEqual(E.actions(s, 1), []);
  s = E.act(s, 1, { type: "horn" }).state; assert.strictEqual(E.view(s, 0).horn, 1); assert.throws(() => E.act(s, 1, { type: "horn" }), /already/);
  s = sink(sink(s, 0), 2); assert.strictEqual(s.phase, "holeOver"); const v = E.view(s, 0); assert.deepStrictEqual(v.trails.map(l => l.length > 0), [true, true, true]); assert.deepStrictEqual(v.scorecard.map(r => r[0]), s.strokes); assert.strictEqual(s.stats[1].first, 1);
  assert(E.autoNext(s).after > 4000, "time to roll out and to draw the lines"); s = E.act(s, 0, { type: "next" }).state; assert.strictEqual(s.phase, "aim"); assert.deepStrictEqual(s.shots, [null, null, null]); assert.strictEqual(s.horn, null);
});
t("together: the clock ends a hole, and waiting for it never pays", () => {
  let s = room(3); const d = E.deadline(s); assert.strictEqual(d.ms, 60000); assert.strictEqual(E.deadline(game(2, 3)), null); s = sink(s, 0); for (let i = 0; i < 4; i++) s = E.act(s, 1, { type: "putt", angle: 90, power: 3 }).state;
  assert.strictEqual(E.deadline(s).key, d.key, "a putt does not restart the clock"); assert.throws(() => E.act(s, 1, d.action), /clock/);
  s = E.act(s, null, d.action).state; const par = E.view(s, 0).course.par; assert.strictEqual(s.phase, "holeOver"); assert.deepStrictEqual(s.late, [false, true, true]); assert.strictEqual(s.scorecard[1][0], Math.max(5, par + 2)); assert.strictEqual(s.scorecard[2][0], par + 2); assert.strictEqual(E.deadline(s), null);
  s = E.act(s, 0, { type: "next" }).state; assert.notStrictEqual(E.deadline(s).key, d.key); s.strokes[1] = 7; assert.strictEqual(E.act(s, null, E.deadline(s).action).state.scorecard[1][1], 8);
});
t("together: everybody meets the mills and drawbridges by their own strokes", () => {
  for (const [h, c] of course.holes.entries()) { if (!c.mills && !c.decks) continue; let x = E.newGame({ players: 2, options: { holes: 18 } }); x.hole = h; x.balls = x.balls.map(() => c.tee.slice()); x = E.act(x, 0, { type: "putt", angle: 270, power: 5 }).state;
    if (c.mills) { const m = c.mills[0]; assert.strictEqual(E.courseOf(E.view(x, 0)).mills[0].angle, (m.start + m.step) % 360); assert.strictEqual(E.courseOf(E.view(x, 1)).mills[0].angle, m.start); assert.strictEqual(E.courseOf(E.view(x, null)).mills[0].angle, m.start); }
    if (c.decks) { const d = c.decks[0]; assert.strictEqual(E.courseOf(E.view(x, 0)).decks[0].down, d.cycle[1]); assert.strictEqual(E.courseOf(E.view(x, 1)).decks[0].down, d.cycle[0]); } }
});
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
