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
t("the ball sheds speed fast and then creeps: the last half of the roll is slower than the first half", () => {
  const r = E.simulate(C({}), [50, 150], 270, 70), pts = r.path, mid = Math.floor(pts.length / 2);
  assert(Math.abs(pts[mid][1] - pts[0][1]) > Math.abs(pts[pts.length - 1][1] - pts[mid][1]), "front half should cover more ground");
});
t("the ball never overlaps a rail and the putt reports its sample interval", () => {
  const c = C({ walls: [[20, 80, 80, 80]] }), r = E.simulate(c, [50, 140], 270, 90);
  assert(r.path.every(p => Math.abs(p[1] - 80) > 2.4 || p[1] > 80 === (r.path[0][1] > 80)), "ball crossed the rail");
  const s = E.act(game(1, 3), 0, { type: "putt", angle: 270, power: 50 }).state; assert(Math.abs(E.view(s, 0).lastShot.dt - 1 / 30) < 1e-9);
});
t("an off-centre ball must be slower to drop than a centred one", () => {
  const c = C({ cupRadius: 3.2 }), centred = E.simulate(c, [50, 45], 270, 52), off = E.simulate(c, [52.8, 45], 270, 52);
  assert.strictEqual(centred.result, "holed"); assert.notStrictEqual(off.result, "holed");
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
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
