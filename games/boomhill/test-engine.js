#!/usr/bin/env node
/* Boomhill: tests for sim.js and engine.js. Run: node games/boomhill/test-engine.js */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Sim = require("./sim.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.stack || e).split("\n").slice(0, 4).join("\n       ")); } }
const J = x => JSON.stringify(x);
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const flat = h => Array(Sim.W).fill(h || 40), tank = (x, hp) => ({ x, hp: hp || 100, alive: true });

console.log("sim");
t("source has no forbidden functions", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const p = path.join(__dirname, f); if (!fs.existsSync(p)) continue;
    const src = fs.readFileSync(p, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.tan", "Math.atan", "Math.pow", "Math.exp", "Math.log", "Math.hypot", "Math.sqrt", "**"])
      assert(!src.includes(bad), f + " uses " + bad);
  }
});
t("angle table: 181 unit vectors, right, up, left", () => {
  assert.strictEqual(Sim.ANGLES.length, 181); assert.deepStrictEqual(Sim.ANGLES[0], [1, 0]); assert.deepStrictEqual(Sim.ANGLES[90], [0, 1]); assert.deepStrictEqual(Sim.ANGLES[180], [-1, 0]);
  for (const [c, s] of Sim.ANGLES) assert(Math.abs(c * c + s * s - 1) < 1e-5);
});
t("terrain: 160 whole heights from 20 to 80, same seed same hill, different seed different hill", () => {
  const a = Sim.makeTerrain(mulberry(1)); assert.strictEqual(a.length, 160); assert(a.every(h => Number.isInteger(h) && h >= 20 && h <= 80)); assert.strictEqual(J(a), J(Sim.makeTerrain(mulberry(1)))); assert.notStrictEqual(J(a), J(Sim.makeTerrain(mulberry(2))));
  let steep = 0; for (let x = 1; x < 160; x++) steep = Math.max(steep, Math.abs(a[x] - a[x - 1])); assert(steep <= 6, "hills are smooth, steepest step " + steep);
});
t("slots: distinct, spread out and inside the field for 2 to 8 tanks", () => {
  for (let n = 2; n <= 8; n++) { const xs = Sim.slots(n, mulberry(n)).slice().sort((a, b) => a - b); assert.strictEqual(new Set(xs).size, n); assert(xs[0] >= 5 && xs[n - 1] <= 155); for (let i = 1; i < n; i++) assert(xs[i] - xs[i - 1] >= 18); }
});
t("a 45 degree shell lands about where v squared over g says, wind pushes it along", () => {
  const T = flat(), tk = [tank(20), tank(150)], s = [{ seat: 0, angle: 45, power: 80, weapon: "shell" }];
  const calm = Sim.volley(T, tk, s, 0).shots[0].impact, right = Sim.volley(T, tk, s, 5).shots[0].impact, left = Sim.volley(T, tk, s, -5).shots[0].impact;
  assert(calm[0] > 105 && calm[0] < 135, "calm landing " + calm[0]); assert(right[0] > calm[0] + 15, "tailwind carries further"); assert(left[0] < calm[0] - 15, "headwind falls short");
});
t("a shot straight up comes down on the shooter (after the first 10 steps) and hurts", () => {
  const r = Sim.volley(flat(), [tank(80), tank(20)], [{ seat: 0, angle: 90, power: 60, weapon: "shell" }], 0);
  assert(r.shots[0].hits.some(h => h.seat === 0), "the shooter is hit"); assert(r.damage[0] > 0);
});
t("a direct hit on a tank does heavy damage, far tanks none, shell craters are smaller than boulder craters", () => {
  const T = flat(), tk = [tank(20), tank(110), tank(150)];
  let best = null; for (let p = 40; p <= 100; p++) for (let a = 20; a <= 70; a++) { const r = Sim.volley(T, tk, [{ seat: 0, angle: a, power: p, weapon: "shell" }], 0), h = r.shots[0].hits.find(q => q.seat === 1); if (h && (!best || h.dmg > best.dmg)) best = { dmg: h.dmg }; }
  assert(best && best.dmg >= 40, "some shot should nearly maximise damage, best " + (best && best.dmg));
  const far = Sim.volley(T, tk, [{ seat: 0, angle: 45, power: 80, weapon: "shell" }], 0); assert.strictEqual(far.damage[2], 0);
  const sh = Sim.volley(T, tk, [{ seat: 0, angle: 45, power: 80, weapon: "shell" }], 0), bo = Sim.volley(T, tk, [{ seat: 0, angle: 45, power: 80, weapon: "boulder" }], 0);
  const dug = r => T.reduce((a, h, x) => a + h - r.terrain[x], 0); assert(dug(bo) > dug(sh) * 1.5);
});
t("a crater on flat ground digs r deep in the middle and nothing outside the circle", () => {
  const T = flat(), r = Sim.volley(T, [tank(10), tank(150)], [{ seat: 0, angle: 45, power: 80, weapon: "shell" }], 0), c = r.shots[0].impact[0];
  assert(T[c] - r.terrain[c] >= 5 && T[c] - r.terrain[c] <= 9); assert.strictEqual(r.terrain[c + 10], 40); assert.strictEqual(r.terrain[c - 10], 40); assert(r.terrain.every(h => h >= 0));
});
t("in a volley the second shell sees the first one's crater, and a step goes in seat order", () => {
  const T = flat(), tk = [tank(20), tank(21), tank(150)], two = [{ seat: 0, angle: 45, power: 80, weapon: "boulder" }, { seat: 1, angle: 45, power: 80, weapon: "boulder" }];
  const r = Sim.volley(T, tk, two, 0); assert.strictEqual(r.shots.length, 2); assert(r.shots[0].impact && r.shots[1].impact);
  assert.notStrictEqual(J(r.shots[0].impact), J(r.shots[1].impact), "the second lands in the first's hole, a little further");
});
t("volley does not mutate its inputs and is deterministic", () => {
  const T = Sim.makeTerrain(mulberry(4)), tk = [tank(30), tank(120)], sh = [{ seat: 0, angle: 60, power: 70, weapon: "shell" }, { seat: 1, angle: 120, power: 70, weapon: "boulder" }];
  const a = J([T, tk, sh]), r1 = Sim.volley(T, tk, sh, 3), r2 = Sim.volley(T, tk, sh, 3); assert.strictEqual(J([T, tk, sh]), a); assert.strictEqual(J(r1), J(r2));
});
t("a shell that leaves the side of the field is a miss with no impact", () => {
  const r = Sim.volley(flat(), [tank(100), tank(20)], [{ seat: 0, angle: 40, power: 100, weapon: "shell" }], 5); assert.strictEqual(r.shots[0].impact, null); assert.deepStrictEqual(r.damage, [0, 0]);
});

console.log("engine");
const E = require("./engine.js"), Series = require("../../server/series.js");
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const F = (angle, power, weapon) => ({ type: "fire", angle, power, weapon: weapon || "shell" });
const fresh = (n, seed, mode) => E.newGame({ players: n, names: [], options: mode ? { mode } : {} }, mulberry(seed || 1));
function playOut(s, choose) { for (let i = 0; i < 600 && !E.isOver(s); i++) { const w = E.waitingOn(s); assert(w.length, "stuck"); s = E.act(s, w[0], choose(s, w[0])).state; } assert(E.isOver(s), "did not finish"); return s; }
const playAuto = s => playOut(s, (st, p) => E.autoplay(st, p));
const playRandom = (s, rng) => playOut(s, (st, p) => F(Math.floor(rng() * 181), 10 + Math.floor(rng() * 91), st.tanks[p].boulders > 0 && rng() < 0.3 ? "boulder" : "shell"));
const withTank = (s, i, patch) => { s = JSON.parse(J(s)); Object.assign(s.tanks[i], patch); return s; };

t("interface and options", () => {
  assert.strictEqual(E.id, "boomhill"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 8); assert.deepStrictEqual(E.onlineOptions, ["mode"]);
  ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay", "ranking"].forEach(k => assert.strictEqual(typeof E[k], "function", k));
  assert.strictEqual(fresh(3).mode, "turns"); assert.strictEqual(fresh(3, 1, "volley").mode, "volley"); assert.strictEqual(E.newGame({ players: 3, options: { mode: "dance" } }, mulberry(1)).mode, "turns");
  const s = fresh(4); assert(s.tanks.every(t => t.hp === 100 && t.alive && t.boulders === 3)); assert.strictEqual(J(JSON.parse(J(s))), J(s));
});
t("turns: only the tank whose turn it is may fire, and the turn passes on", () => {
  let s = fresh(3, 2); assert.deepStrictEqual(E.waitingOn(s), [0]); assert.throws(() => E.act(s, 1, F(45, 60)), /not your turn/i);
  const r = E.act(s, 0, F(45, 60)); s = r.state; assert.deepStrictEqual(E.waitingOn(s), [1]); assert(r.events.some(e => e.type === "shots")); assert.strictEqual(E.view(s, 2).turn, 1);
  assert.strictEqual(E.view(s, 1).last.shots.length, 1); assert.strictEqual(E.view(s, 1).last.n, 1); assert.strictEqual(E.view(s, 1).step, 1);
});
t("turns: a destroyed tank is skipped, cannot fire, and its death is recorded", () => {
  let s = fresh(3, 3); s = withTank(s, 1, { hp: 1 });
  // aim shell at tank 1 directly: search for a hit from seat 0
  let hit = null; for (let a = 0; a <= 180 && !hit; a++) for (let p = 10; p <= 100 && !hit; p++) { const r = E.act(s, 0, F(a, p)).state; if (!r.tanks[1].alive) hit = [a, p]; }
  assert(hit, "some shot should destroy the weak tank"); s = E.act(s, 0, F(hit[0], hit[1])).state;
  assert.strictEqual(s.tanks[1].alive, false); assert.strictEqual(s.tanks[1].hp, 0); assert.strictEqual(s.outAt[1], 1); assert.deepStrictEqual(E.waitingOn(s), [2]);
  assert.throws(() => E.act(s, 1, F(45, 60)), /destroyed/i);
});
t("volley: aims are hidden until the last tank fires, then everything resolves together", () => {
  let s = fresh(3, 4, "volley"); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); s = E.act(s, 1, F(70, 80, "boulder")).state;
  assert.deepStrictEqual(E.view(s, 1).mine, { angle: 70, power: 80, weapon: "boulder" });
  for (const who of [0, 2, null]) { const v = E.view(s, who); assert(!v.mine); const txt = J(v); assert(!txt.includes('"power"') && !txt.includes('"angle"'), "aim leaked to " + who); assert.deepStrictEqual(v.planned, [false, true, false]); assert(!("turn" in v)); }
  s = E.act(s, 0, F(60, 70)).state; const r = E.act(s, 2, F(120, 70)); s = r.state;
  assert.strictEqual(s.last.shots.length, 3); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.strictEqual(E.view(s, 0).step, 1); assert.strictEqual(s.tanks[1].boulders, 2);
});
t("validation: bad angle, power, weapon, empty boulder rack, wrong type, twice in a volley, wrong seat", () => {
  const s = deepFreeze(fresh(3, 2)), bad = [F(181, 50), F(-1, 50), F(45.5, 50), F(45, 9), F(45, 101), F(45, "50"), F(45, 50, "nuke"), { type: "plan" }, null, { type: "fire", angle: 45, power: 50 }];
  for (const a of bad) assert.throws(() => E.act(s, 0, a), e => e instanceof Error && e.message.length > 8, J(a));
  assert.throws(() => E.act(s, 9, F(45, 50)), /seat/); assert.throws(() => E.act(s, -1, F(45, 50)), /seat/);
  const empty = deepFreeze(withTank(fresh(3, 2), 0, { boulders: 0 })); assert.throws(() => E.act(empty, 0, F(45, 50, "boulder")), /boulder/i);
  const v = deepFreeze(E.act(fresh(3, 2, "volley"), 0, F(45, 50)).state); assert.throws(() => E.act(v, 0, F(46, 50)), /already/i);
});
t("boulders run out after three, shells never do", () => {
  let s = fresh(2, 5); s = withTank(s, 0, { hp: 100 }); for (let i = 0; i < 3; i++) { s = E.act(s, 0, F(45, 60, "boulder")).state; s = E.act(s, 1, F(135, 60)).state; if (E.isOver(s)) break; }
  if (!E.isOver(s)) { assert.strictEqual(s.tanks[0].boulders, 0); assert.throws(() => E.act(s, 0, F(45, 60, "boulder")), /boulder/i); assert(E.act(s, 0, F(45, 60)).state); }
});
t("autoplay is a legal move for whoever is waited on, and autoplay alone finishes games in both modes", () => {
  for (const mode of ["turns", "volley"]) for (let n = 2; n <= 8; n += 2) { const s = playAuto(fresh(n, n, mode)); assert(E.isOver(s)); assert(Series.validRanking(E.ranking(s), n)); }
});
t("random games finish in both modes at 2 to 8 players and always rank every seat once", () => {
  for (const mode of ["turns", "volley"]) for (let n = 2; n <= 8; n++) for (let g = 0; g < 4; g++) { const s = playRandom(fresh(n, g * 3 + n, mode), mulberry(g + 20)); assert(Series.validRanking(E.ranking(s), n)); assert(s.step <= s.cap); }
});
t("ranking: survivors by hit points, then the dead with the later death better, ties share", () => {
  const mk = (tanks, outAt) => ({ n: tanks.length, tanks, outAt });
  assert.deepStrictEqual(E.ranking(mk([{ alive: true, hp: 30 }, { alive: false, hp: 0 }, { alive: true, hp: 80 }, { alive: false, hp: 0 }], [null, 2, null, 5])), [[2], [0], [3], [1]]);
  assert.deepStrictEqual(E.ranking(mk([{ alive: false, hp: 0 }, { alive: false, hp: 0 }, { alive: true, hp: 10 }], [3, 3, null])), [[2], [0, 1]]);
  assert.deepStrictEqual(E.ranking(mk([{ alive: true, hp: 50 }, { alive: true, hp: 50 }], [null, null])), [[0, 1]]);
});
t("everyone destroyed in one volley ties and the game is over with no winner", () => {
  let s = fresh(2, 6, "volley"); s.winds = s.winds.map(() => 0); s = withTank(withTank(s, 0, { hp: 1 }), 1, { hp: 1 });
  // each tank shoots straight up: the shell lands back on its own tank
  s = E.act(s, 0, F(90, 60)).state; s = E.act(s, 1, F(90, 60)).state; assert(E.isOver(s)); assert.strictEqual(s.winner, null); assert.deepStrictEqual(E.ranking(s), [[0, 1]]);
});
t("the shot cap ends the game: survivors rank by hit points", () => {
  let s = fresh(2, 7); s.cap = 2; s.winds = s.winds.map(() => 0); s = E.act(s, 0, F(0, 10)).state; assert(!E.isOver(s)); s = E.act(s, 1, F(180, 10)).state;
  assert(E.isOver(s), "two shots reached the cap"); assert(s.tanks.every(t => t.alive)); assert(Series.validRanking(E.ranking(s), 2)); assert.strictEqual(E.ranking(s)[0].length, 2);
  s = playAuto(fresh(2, 8)); assert(E.isOver(s)); assert(s.step <= s.cap);
});
t("act never mutates the state it is given, and the same seed plays the same game", () => {
  const rng = mulberry(5); let s = deepFreeze(fresh(4, 1, "volley")); for (let i = 0; i < 12 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = deepFreeze(E.act(s, p, F(Math.floor(rng() * 181), 40 + Math.floor(rng() * 60))).state); }
  assert.strictEqual(J(playRandom(fresh(5, 9, "turns"), mulberry(3))), J(playRandom(fresh(5, 9, "turns"), mulberry(3))));
});
t("view is plain JSON, shows the wind and terrain, never future winds, and ranks when over", () => {
  const s = playRandom(fresh(3, 2), mulberry(2));
  for (const who of [null, 0, 1, 2]) { const v = E.view(s, who); assert.strictEqual(J(JSON.parse(J(v))), J(v)); assert(!J(v).includes("winds")); assert.strictEqual(v.terrain.length, 160); }
  assert(E.view(s, null).ranking); assert(!("turn" in E.view(s, null)));
  const f = E.view(fresh(3, 2), 0); assert(Number.isInteger(f.wind) && Math.abs(f.wind) <= 5 && f.tanks.length === 3 && f.tanks[0].y >= 20);
});
t("every bot level fires legal shots in both modes", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]);
  for (const lv of E.botLevels) for (const mode of ["turns", "volley"]) { const rng = mulberry(3); const s = playOut(fresh(4, 3, mode), (st, p) => { const a = E.botDecide(E.view(st, p), lv, {}, rng); assert.strictEqual(a.type, "fire"); return a; }); assert(E.isOver(s)); }
});
t("harder computers place better in turns mode: hard < medium < easy (average place, lower is better)", () => {
  const sum = { easy: 0, medium: 0, hard: 0 }, cnt = { easy: 0, medium: 0, hard: 0 }, setup = ["hard", "medium", "easy", "easy"];
  for (let g = 0; g < 60; g++) {
    const levels = setup.map((_, i) => setup[(i + g) % 4]), rng = mulberry(g + 1);
    const s = playOut(fresh(4, g + 1), (st, p) => E.botDecide(E.view(st, p), levels[p], {}, rng));
    let pos = 0; E.ranking(s).forEach(grp => { const avg = pos + (grp.length - 1) / 2; grp.forEach(i => { sum[levels[i]] += avg; cnt[levels[i]]++; }); pos += grp.length; });
  }
  const a = l => sum[l] / cnt[l]; console.log("       average place (0 = best): hard " + a("hard").toFixed(2) + ", medium " + a("medium").toFixed(2) + ", easy " + a("easy").toFixed(2));
  assert(a("hard") < a("medium") - 0.3 && a("medium") < a("easy") - 0.1);
});
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
