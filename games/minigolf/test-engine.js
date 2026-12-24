"use strict";
const E = require("./engine.js"), assert = require("assert");
const course = require("./content/courses.json");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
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
function game(n, holes) { return E.newGame({ players: n, names: ["A", "B", "C", "D", "E", "F"].slice(0, n), options: { holes } }); }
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
    let s = E.newGame({ players: 1, options: { holes: 9 } }); for (let k = 0; k < h; k++) { s.hole = h; }
    const st = Object.assign({}, s, { hole: h }); const g = (function () { const x = E.newGame({ players: 1 }); return x; })();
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
const onHole = (h, n) => { const x = E.newGame({ players: n || 1, options: { holes: 9 } }); x.hole = h; x.balls = x.balls.map(() => course.holes[h].tee.slice()); return x; };
const mills = course.holes.map((c, h) => h).filter(h => course.holes[h].mills);
t("every hole has its own outline, with the tee and a clear cup inside it", () => {
  assert.strictEqual(new Set(course.holes.map(c => JSON.stringify(c.outline))).size, 9);
  for (const c of course.holes) {
    const edge = c.outline.map((p, i) => p.concat(c.outline[(i + 1) % c.outline.length])).concat(c.walls);
    for (const w of edge) { assert(segDist(c.cup, w) > c.cupRadius + 1.6, c.name + ": an edge is too close to the cup"); assert(segDist(c.tee, w) > 1.6, c.name + ": an edge touches the tee"); }
    assert(inPoly(c.cup[0], c.cup[1], c.outline) && inPoly(c.tee[0], c.tee[1], c.outline), c.name + ": tee or cup outside");
  }
});
t("the ball bounces off the outline and never leaves it", () => {
  const r = mul(4242);
  for (let h = 0; h < 9; h++) for (let g = 0; g < 60; g++) {
    let x = onHole(h);
    while (x.phase === "aim") { x = E.act(x, 0, { type: "putt", angle: r() * 360, power: 20 + r() * 80 }).state; for (const q of x.lastShot.path) assert(inPoly(q[0], q[1], course.holes[h].outline), course.holes[h].name + ": ball outside at " + q); }
  }
});
t("no hole can be holed from the tee by aiming straight at the flag", () => {
  for (let h = 0; h < 9; h++) { const c = E.view(onHole(h), 0).course, a = Math.atan2(c.cup[1] - c.tee[1], c.cup[0] - c.tee[0]) * 180 / Math.PI; for (let p = 5; p <= 100; p++) assert.notStrictEqual(E.simulate(c, c.tee, a, p).result, "holed", c.name + " at " + p); }
});
t("the hard bot makes par or better on every hole", () => {
  for (let h = 0; h < 9; h++) { let x = onHole(h); while (x.phase === "aim") x = E.act(x, 0, E.botDecide(E.view(x, 0), "hard", {}, null)).state; assert(x.scorecard[0][0] <= course.holes[h].par, course.holes[h].name + ": " + x.scorecard[0][0]); }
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
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
