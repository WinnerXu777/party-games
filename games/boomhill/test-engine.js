#!/usr/bin/env node
/* Boomhill: tests for sim.js and engine.js. Run: node games/boomhill/test-engine.js */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Sim = require("./sim.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.stack || e).split("\n").slice(0, 4).join("\n       ")); } }
const J = x => JSON.stringify(x);
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const flat = h => Array(Sim.W).fill(h || 40), tank = (x, hp) => ({ x, hp: hp || Sim.HP, alive: true });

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

t("a dirt bomb builds a hill, lifts the tank it lands on and hurts nobody", () => {
  const T = flat(), tk = [tank(20), tank(110), tank(150)]; let r = Sim.volley(T, tk, [{ seat: 0, angle: 45, power: 80, weapon: "dirt" }], 0), c = r.shots[0].impact[0];
  assert.deepStrictEqual(r.damage, [0, 0, 0]); assert(r.terrain[c] >= 40 + 10, "a hill of " + (r.terrain[c] - 40)); assert(r.terrain.every((h, x) => h >= T[x] && h <= 95)); assert.strictEqual(r.terrain[c + Sim.WEAPONS.dirt.r + 1], 40);
  r = Sim.volley(T, [tank(20), tank(c)], [{ seat: 0, angle: 45, power: 80, weapon: "dirt" }], 0); assert(r.ys[1] > 45 && r.ys[1] === r.terrain[c], "the tank stands on top");
  const land = Sim.makeLand(mulberry(5), "canyon"), s = { terrain: land.g, hi: land.hi, lo: land.lo, ends: land.ends }, up = { hi: s.hi, lo: s.lo, ends: s.ends }; let on = null; for (let p = 40; p <= 100 && !on; p++) { const q = Sim.volley(s.terrain, [Object.assign(tank(20), { y: s.terrain[20] })], [{ seat: 0, angle: 45, power: p, weapon: "dirt" }], 0, up); const x = q.shots[0].impact && q.shots[0].impact[0]; if (x > 70 && x < 90) on = [q, x]; }
  assert(on && on[0].hi[on[1]] > s.hi[on[1]], "it also piles up on a bridge");
});
t("a magnet pulls every tank five steps toward it, and the way is the same as driving", () => {
  const T = flat(), tk = [tank(20), tank(90), tank(150)], r = Sim.volley(T, tk, [{ seat: 0, angle: 45, power: 80, weapon: "magnet" }], 0), c = r.shots[0].impact[0];
  assert(c > 100 && c < 140, "lands between them: " + c); assert.deepStrictEqual(r.xs, [25, 95, 145]); assert.strictEqual(J(r.terrain), J(T), "no crater"); assert.deepStrictEqual(r.shots[0].pulls.map(q => q.seat).sort(), [0, 1, 2]); assert.deepStrictEqual(r.shots[0].pulls.find(q => q.seat === 1).path, [[90, 40], [91, 40], [92, 40], [93, 40], [94, 40], [95, 40]]);
  const wall = flat(); wall[93] = 70; assert.strictEqual(Sim.volley(wall, tk, [{ seat: 0, angle: 45, power: 80, weapon: "magnet" }], 0).xs[1], 92, "a wall stops it");
  const close = Sim.volley(T, [tank(20), tank(c + 2)], [{ seat: 0, angle: 45, power: 80, weapon: "magnet" }], 0), m = close.shots[0].impact[0]; assert(m > c - 8 && close.xs[1] >= m && close.xs[1] <= c + 2, "never past the magnet");
});

console.log("engine");
const E = require("./engine.js"), Series = require("../../server/series.js");
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const F = (angle, power, weapon, drive) => { const a = { type: "fire", angle, power, weapon: weapon || "shell" }; if (drive) a.drive = drive; return a; };
const fresh = (n, seed, mode, land) => E.newGame({ players: n, names: [], options: mode ? { mode } : {}, land }, mulberry(seed || 1));
function playOut(s, choose) { for (let i = 0; i < 600 && !E.isOver(s); i++) { const w = E.waitingOn(s); assert(w.length, "stuck"); s = E.act(s, w[0], choose(s, w[0])).state; } assert(E.isOver(s), "did not finish"); return s; }
const playAuto = s => playOut(s, (st, p) => E.autoplay(st, p));
const playRandom = (s, rng) => playOut(s, (st, p) => F(Math.floor(rng() * 181), 10 + Math.floor(rng() * 91), (() => { const h = Sim.LIMITED.filter(w => st.tanks[p].ammo[w] > 0); return h.length && rng() < 0.4 ? h[Math.floor(rng() * h.length)] : "shell"; })(), Math.floor(rng() * 21) - 10));
const withTank = (s, i, patch) => { s = JSON.parse(J(s)); Object.assign(s.tanks[i], patch); return s; };

t("interface and options", () => {
  assert.strictEqual(E.id, "boomhill"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 8); assert.deepStrictEqual(E.onlineOptions, ["mode"]);
  ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay", "ranking"].forEach(k => assert.strictEqual(typeof E[k], "function", k));
  assert.strictEqual(fresh(3).mode, "turns"); assert.strictEqual(fresh(3, 1, "volley").mode, "volley"); assert.strictEqual(E.newGame({ players: 3, options: { mode: "dance" } }, mulberry(1)).mode, "turns");
  assert.strictEqual(fresh(4).mode, "volley", "with four or more, volley unless the players say otherwise"); assert.strictEqual(fresh(4, 1, "turns").mode, "turns");
  const s = fresh(4); assert(s.tanks.every(t => t.hp === 160 && t.alive && t.ammo.boulder === 3 && ["split", "digger", "bounce", "dirt", "magnet"].every(w => t.ammo[w] === 1))); assert.strictEqual(J(JSON.parse(J(s))), J(s));
});
t("turns: only the tank whose turn it is may fire, and the turn passes on", () => {
  let s = fresh(3, 2); assert.deepStrictEqual(E.waitingOn(s), [0]); assert.throws(() => E.act(s, 1, F(45, 60)), /not your turn/i);
  const r = E.act(s, 0, F(45, 60)); s = r.state; assert.deepStrictEqual(E.waitingOn(s), [1]); assert(r.events.some(e => e.type === "shots")); assert.strictEqual(E.view(s, 2).turn, 1);
  assert.strictEqual(E.view(s, 1).last.shots.length, 1); assert.strictEqual(E.view(s, 1).last.n, 1); assert.strictEqual(E.view(s, 1).step, 1);
});
t("turns: a destroyed tank is skipped, cannot fire, and its death is recorded", () => {
  let s = fresh(3, 3); s.step = 3; s.round = 1; s = withTank(s, 1, { hp: 1 });
  // aim shell at tank 1 directly: search for a hit from seat 0
  let hit = null; for (let a = 0; a <= 180 && !hit; a++) for (let p = 10; p <= 100 && !hit; p++) { const r = E.act(s, 0, F(a, p)).state; if (!r.tanks[1].alive) hit = [a, p]; }
  assert(hit, "some shot should destroy the weak tank"); s = E.act(s, 0, F(hit[0], hit[1])).state;
  assert.strictEqual(s.tanks[1].alive, false); assert.strictEqual(s.tanks[1].hp, 0); assert.strictEqual(s.outAt[1], 4); assert.deepStrictEqual(E.waitingOn(s), [2]);
  assert.throws(() => E.act(s, 1, F(45, 60)), /destroyed/i);
});
t("volley: aims are hidden until the last tank fires, then everything resolves together", () => {
  let s = fresh(3, 4, "volley"); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); s = E.act(s, 1, F(70, 80, "boulder")).state;
  assert.deepStrictEqual(E.view(s, 1).mine, { angle: 70, power: 80, weapon: "boulder", drive: 0 });
  for (const who of [0, 2, null]) { const v = E.view(s, who); assert(!v.mine); const txt = J(v); assert(!txt.includes('"power"') && !txt.includes('"angle"'), "aim leaked to " + who); assert.deepStrictEqual(v.planned, [false, true, false]); assert(!("turn" in v)); }
  s = E.act(s, 0, F(60, 70)).state; const r = E.act(s, 2, F(120, 70)); s = r.state;
  assert.strictEqual(s.last.shots.length, 3); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.strictEqual(E.view(s, 0).step, 1); assert.strictEqual(s.tanks[1].ammo.boulder, 2);
});
t("validation: bad angle, power, weapon, empty boulder rack, wrong type, twice in a volley, wrong seat", () => {
  const s = deepFreeze(fresh(3, 2)), bad = [F(181, 50), F(-1, 50), F(45.5, 50), F(45, 9), F(45, 101), F(45, "50"), F(45, 50, "nuke"), F(45, 50, "shell", 11), F(45, 50, "shell", 1.5), { type: "plan" }, null, { type: "fire", angle: 45, power: 50 }];
  for (const a of bad) assert.throws(() => E.act(s, 0, a), e => e instanceof Error && e.message.length > 8, J(a));
  assert.throws(() => E.act(s, 9, F(45, 50)), /seat/); assert.throws(() => E.act(s, -1, F(45, 50)), /seat/);
  const empty = deepFreeze(withTank(fresh(3, 2), 0, { ammo: { boulder: 0, split: 0, digger: 0, bounce: 0, dirt: 0, magnet: 0 } })); assert.throws(() => E.act(empty, 0, F(45, 50, "boulder")), /boulder/i);
  const v = deepFreeze(E.act(fresh(3, 2, "volley"), 0, F(45, 50)).state); assert.throws(() => E.act(v, 0, F(46, 50)), /already/i);
});
t("boulders run out after three, shells never do", () => {
  let s = fresh(2, 5); s = withTank(s, 0, { hp: 100 }); for (let i = 0; i < 3; i++) { s = E.act(s, 0, F(45, 60, "boulder")).state; s = E.act(s, 1, F(135, 60)).state; if (E.isOver(s)) break; }
  if (!E.isOver(s)) { assert.strictEqual(s.tanks[0].ammo.boulder, 0); assert.throws(() => E.act(s, 0, F(45, 60, "boulder")), /boulder/i); assert(E.act(s, 0, F(45, 60)).state); }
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
  for (const who of [null, 0, 1, 2]) { const v = E.view(s, who); assert.strictEqual(J(JSON.parse(J(v))), J(v)); assert(!J(v).includes("winds") && !J(v).includes("drops")); assert.strictEqual(v.terrain.length, 160); }
  assert(E.view(s, null).ranking); assert(!("turn" in E.view(s, null)));
  const f = E.view(fresh(3, 2), 0); assert(Number.isInteger(f.wind) && Math.abs(f.wind) <= 5 && f.tanks.length === 3 && f.tanks[0].y >= 5);
});
t("landscapes: five kinds, all in range, tanks start dry and apart, and the seed picks", () => {
  const seen = {};
  for (let seed = 1; seed <= 60; seed++) { const s = fresh(8, seed); seen[s.kind] = 1; assert(s.terrain.every(h => Number.isInteger(h) && h >= 5 && h <= 95)); s.hi.forEach((h, x) => assert(h === 0 ? s.lo[x] === 0 : h - s.lo[x] >= 5 && h < 95)); const v = E.view(s, 0); assert(v.tanks.every(q => !q.wet)); const xs = s.tanks.map(q => q.x).sort((a, b) => a - b); for (let i = 1; i < 8; i++) assert(xs[i] - xs[i - 1] >= 8, s.kind + " " + xs); s.tanks.forEach(q => assert.strictEqual(q.y, s.hi[q.x] || s.terrain[q.x])); }
  assert.deepStrictEqual(Object.keys(seen).sort(), Sim.KINDS.slice().sort());
});
t("a bridge can be shot away: a tank on it drops into the canyon, and a cut piece falls", () => {
  const s = fresh(3, 5, "turns", "canyon"), mid = 80; assert(s.hi[mid] > 40 && s.terrain[mid] < 25);
  const tk = [Object.assign(tank(20), { y: s.terrain[20] }), Object.assign(tank(mid), { y: s.hi[mid] })]; let hit = null;
  for (let p = 40; p <= 100 && !hit; p++) for (let a = 30; a <= 75 && !hit; a++) { const r = Sim.volley(s.terrain, tk, [{ seat: 0, angle: a, power: p, weapon: "boulder" }], 0, s); if (r.damage[1] > 40) hit = r; }
  assert(hit, "the bridge can be hit"); assert.strictEqual(hit.hi[mid], 0, "a hole in the bridge"); assert.strictEqual(hit.ys[1], hit.terrain[mid]); assert(hit.hi[s.ends[0]] > 0, "the end still stands");
});
t("a crater beside the lake fills with water, and a tank under water loses 10 every time it fires", () => {
  const s = fresh(2, 3, "turns", "lake"), w0 = Sim.flood(s.terrain, s.water, s.lake); assert(w0[60] && w0[100] && !w0[80] && !w0[30]);
  const g = s.terrain.slice(); for (let x = 40; x < 56; x++) g[x] = Math.min(g[x], 25); const w1 = Sim.flood(g, s.water, s.lake); assert(w1[45], "the hole beside the lake is flooded"); const h = s.terrain.slice(); for (let x = 20; x < 30; x++) h[x] = 20; assert(!Sim.flood(h, s.water, s.lake)[25], "a hole on its own stays dry");
  let q = withTank(s, 0, { x: 60, y: s.terrain[60] }); assert(E.view(q, 0).tanks[0].wet); q = E.act(q, 0, F(90, 10)).state; assert.deepStrictEqual(q.last.soaked, [{ seat: 0, dmg: 10 }]);
});
t("driving: up to ten columns, not up a cliff, not into another tank, over the bridge, and the shot starts from there", () => {
  const land = { g: flat(), hi: Array(160).fill(0), lo: Array(160).fill(0) }; let p = Sim.drive(land, 50, 40, 10, []); assert.deepStrictEqual(p[p.length - 1], [60, 40]); p = Sim.drive(land, 50, 40, -10, [[36, 40]]); assert.strictEqual(p[p.length - 1][0], 45);
  land.g[55] = 60; p = Sim.drive(land, 50, 40, 10, []); assert.strictEqual(p[p.length - 1][0], 54); land.g[55] = 10; p = Sim.drive(land, 50, 40, 5, []); assert.deepStrictEqual(p[p.length - 1], [55, 10]);
  const c = fresh(2, 5, "turns", "canyon"), e = c.ends[0]; p = Sim.drive({ g: c.terrain, hi: c.hi, lo: c.lo }, e - 4, c.terrain[e - 4], 10, []); assert.strictEqual(p[p.length - 1][0], e + 6); assert.strictEqual(p[p.length - 1][1], c.hi[e + 6], "it drives onto the bridge");
  let s = fresh(2, 2, "turns", "lake"); const x = s.tanks[0].x, dir = x < 80 ? -4 : 4; s = E.act(s, 0, F(90, 30, "shell", dir)).state; assert.strictEqual(s.tanks[0].x, x + dir); assert.strictEqual(s.last.drives[0].seat, 0); assert.strictEqual(s.last.shots[0].path[0][0], x + dir);
});
t("the special weapons: a splitting shell opens into three, a digger goes off inside the hill, a bouncing bomb skips twice", () => {
  const T = flat(), tk = [tank(20), tank(150)], go = (w, a, p) => Sim.volley(T, tk, [{ seat: 0, angle: a, power: p, weapon: w }], 0);
  const sp = go("split", 45, 80); assert.strictEqual(sp.shots.length, 4); assert.strictEqual(sp.shots[0].impact, null); assert(sp.shots[0].burst); const xs = sp.shots.slice(1).map(q => q.impact[0]); assert(xs[0] < xs[1] - 5 && xs[1] < xs[2] - 5, xs.join()); sp.shots.slice(1).forEach(q => { assert(q.kid && q.start === sp.shots[0].path.length - 1); });
  const di = go("digger", 60, 80), sh = go("shell", 60, 80); assert(di.shots[0].impact[1] < 34, "deep: " + di.shots[0].impact[1]); assert(sh.shots[0].impact[1] >= 38); assert(di.shots[0].drill > 3);
  const bo = go("bounce", 45, 60), s2 = go("shell", 45, 60); assert.strictEqual(bo.shots[0].marks.length, 2); assert(bo.shots[0].impact[0] > s2.shots[0].impact[0] + 15, "it lands farther on");
});
t("supply crates: one every other round, opened by driving to it or by shooting it", () => {
  let s = fresh(2, 4, "volley", "hills"); const far = st => { for (const i of [0, 1]) st = E.act(st, i, F(st.tanks[i].x < 80 ? 180 : 0, 10)).state; return st; }; s.tanks.forEach(q => { q.hp = 100; });
  s = far(s); assert.strictEqual(s.crates.length, 0); if (!E.isOver(s)) s = far(s); if (E.isOver(s)) return; assert.strictEqual(s.crates.length, 1); assert(s.last.drop); assert.deepStrictEqual(Object.keys(E.view(s, 0).crates[0]), ["x", "y"], "what is in a crate is a surprise"); assert(!J(E.view(s, 0).last.crates).includes("loot"));
  const c = s.crates[0]; let q = JSON.parse(J(s)); q.crates[0].loot = "digger"; q.terrain = flat(); q.crates[0].x = 80; q.crates[0].y = 40; q.tanks[0].x = 70; q.tanks[1].x = 150; q.tanks.forEach(k => { k.y = 40; k.hp = 160; });
  let d = E.act(q, 0, F(90, 30, "shell", 6)).state; d = E.act(d, 1, F(0, 10)).state; assert.strictEqual(d.tanks[0].ammo.digger, 2); assert.strictEqual(d.last.opened[0].how, "drive");
  q.crates[0].loot = "repair"; q.tanks[1].hp = 50; let found = null; for (let p = 30; p <= 100 && !found; p++) { let e = E.act(q, 0, F(180, 10)).state; e = E.act(e, 1, F(130, p)).state; if (e.last.opened.some(o => o.how === "shot" && o.seat === 1)) found = e; } assert(found, "a shell opens the crate for the tank that fired it"); assert(found.tanks[1].hp >= 80); void c;
});
t("the magnet moves the tanks in the game too, and a pulled tank stands where it was pulled to", () => {
  let s = fresh(2, 3, "turns", "hills"); s.terrain = flat(); s.winds = s.winds.map(() => 0); s.tanks[0].x = 20; s.tanks[1].x = 150; s.tanks.forEach(q => { q.y = 40; }); s = E.act(s, 0, F(45, 80, "magnet")).state;
  assert.strictEqual(s.tanks[0].x, 25); assert.strictEqual(s.tanks[1].x, 145); assert.strictEqual(s.tanks[0].ammo.magnet, 0); assert.strictEqual(E.view(s, 0).tanks[1].x, 145);
});
t("turns: nobody goes out before everyone has fired once; volleys have no such shield", () => {
  const near = (mode) => { let s = fresh(3, 3, mode, "hills"); s.terrain = flat(); s.winds = s.winds.map(() => 0); [40, 60, 150].forEach((x, i) => { s.tanks[i].x = x; s.tanks[i].y = 40; }); return withTank(s, 1, { hp: 5 }); };
  let hit = null, s = near("turns"); for (let p = 20; p <= 90 && !hit; p++) { const r = E.act(s, 0, F(60, p)).state; if (r.last.shots[0].hits.some(h => h.seat === 1 && h.dmg > 5)) hit = p; } assert(hit, "a hit exists");
  let r = E.act(s, 0, F(60, hit)).state; assert.strictEqual(r.tanks[1].hp, 1); assert(r.tanks[1].alive); assert.deepStrictEqual(r.last.saved, [1]); assert.deepStrictEqual(r.last.hp, [160, 5, 160], "health before the shot, for the animation");
  s.step = 3; s.round = 1; r = E.act(s, 0, F(60, hit)).state; assert(!r.tanks[1].alive); assert.deepStrictEqual(r.last.saved, []);
  let q = near("volley"); q = E.act(q, 0, F(60, hit)).state; q = E.act(q, 1, F(180, 10)).state; q = E.act(q, 2, F(0, 10)).state; assert(!q.tanks[1].alive);
});
t("rounds: a turn round ends when the turn comes back to the front, a volley is one round", () => {
  let s = fresh(3, 9, "turns", "hills"); const rs = []; for (let i = 0; i < 7 && !E.isOver(s); i++) { rs.push(E.view(s, 0).round); s = E.act(s, s.turn, F(s.tanks[s.turn].x < 80 ? 180 : 0, 10)).state; } assert.deepStrictEqual(rs, [0, 0, 0, 1, 1, 1, 2]);
  let v = fresh(2, 9, "volley"); v = E.act(v, 0, F(90, 100)).state; v = E.act(v, 1, F(90, 100)).state; assert.strictEqual(v.round, 1);
});
t("a destroyed tank's player drops one crate a round from a balloon, where they choose; an old one of theirs is swapped", () => {
  let s = fresh(3, 9, "turns", "lake"); assert.throws(() => E.act(s, 1, { type: "drop", x: 80 }), /balloon/i); s = withTank(s, 1, { alive: false, hp: 0 }); s.outAt[1] = 1; s.turn = 2; s.round = 1; s = deepFreeze(s);
  assert.strictEqual(E.view(s, 1).canDrop, true); assert.strictEqual(E.view(s, 0).canDrop, false); assert.deepStrictEqual(E.waitingOn(s), [2], "nobody waits for a balloon");
  for (const x of [4, 156, 80.5, "80", undefined]) assert.throws(() => E.act(s, 1, { type: "drop", x }), /balloon|hill/i, String(x));
  let r = E.act(s, 1, { type: "drop", x: 80 }); assert.deepStrictEqual(r.events, [{ type: "drop", seat: 1, x: r.state.crates[0].x }]); const a = r.state; assert.strictEqual(a.crates.length, 1); assert(Math.abs(a.crates[0].x - 80) < 12); assert.deepStrictEqual(E.view(a, 0).crates, [{ x: a.crates[0].x, y: a.crates[0].y, by: 1 }]); assert.strictEqual(E.view(a, 1).canDrop, false);
  assert.throws(() => E.act(a, 1, { type: "drop", x: 30 }), /round/i); assert(!Sim.flood(a.terrain, a.water, a.lake)[E.act(s, 1, { type: "drop", x: 60 }).state.crates[0].x], "not into the lake");
  let b = E.act(a, 2, F(0, 10)).state; b = E.act(b, 0, F(180, 10)).state; b = JSON.parse(J(b)); b.round = 2; b.phase = "aim"; const c = E.act(b, 1, { type: "drop", x: 120 }).state; assert.strictEqual(c.crates.filter(q => q.by === 1).length, 1, "one of theirs at a time"); assert(Math.abs(c.crates.find(q => q.by === 1).x - 120) < 12);
  assert(E.actions(s, 1).length > 5 && E.actions(s, 1).every(q => q.type === "drop"), "the balloon's choices are listed"); assert.deepStrictEqual(E.actions(a, 1), []);
});
t("computers wobble in their first two shots, then aim true", () => {
  const s = fresh(2, 4, "turns", "hills"), spread = round => { const seen = new Set(), q = JSON.parse(J(s)); q.round = round; q.step = round * 2; for (let i = 0; i < 12; i++) { const a = E.botDecide(E.view(q, 0), "hard", {}, mulberry(i + 1)); seen.add(a.angle + "/" + a.power); } return seen.size; };
  assert(spread(0) > 6, "first shots differ: " + spread(0)); assert(spread(1) > 4); assert(spread(2) <= 3, "later ones do not: " + spread(2));
});
t("every bot level fires legal shots in both modes", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]);
  for (const lv of E.botLevels) for (const mode of ["turns", "volley"]) { const rng = mulberry(3); const s = playOut(fresh(4, 3, mode), (st, p) => { const a = E.botDecide(E.view(st, p), lv, {}, rng); assert.strictEqual(a.type, "fire"); return a; }); assert(E.isOver(s)); }
});
t("awards: damage, wrecks, crates and own goals are counted from what really happened", () => {
  const s0 = E.newGame({ players: 3, options: { mode: "turns" } }, mulberry(4)), st = s0.stats; assert.strictEqual(st.length, 3); assert.deepStrictEqual(E.awards(s0), [], "nothing has happened yet");
  let s = s0; for (let k = 0; k < 12 && !E.isOver(s); k++) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "hard", {}, mulberry(k))).state; }
  const dealt = s.stats.reduce((a, x) => a + x.dealt + x.own, 0); assert(dealt > 0, "Hard computers hit something in twelve shots");
  const b = s.stats.map(x => x.best), top = b.indexOf(Math.max(...b)); assert(E.awards(s).some(a => a.seat === top && a.title === "Biggest boom" && a.vars.n === b[top]), J(E.awards(s)));
  delete s0.stats; assert.deepStrictEqual(E.awards(s0), [], "a game saved before the awards existed");
});
t("awards: most players of a finished game get one, in Turns and in Volley", () => {
  const pick = require("../../platform/finish.js").pickAwards; let got = 0, seats = 0;
  for (const mode of ["turns", "volley"]) for (let g = 0; g < 12; g++) { const rng = mulberry(g + 3); let s = E.newGame({ players: 4, options: { mode } }, rng); while (!E.isOver(s)) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), "medium", {}, rng)).state; } const list = E.awards(s); list.forEach(a => assert(a.seat >= 0 && a.seat < 4 && a.title.length <= 28 && !/undefined|NaN/.test(J(a)))); got += pick(list, 4).length; seats += 4; }
  assert(got / seats > 0.7, "only " + (100 * got / seats).toFixed(0) + "% of the players got an award");
});
t("harder computers place better in turns mode: hard < medium < easy (average place, lower is better)", () => {
  const sum = { easy: 0, medium: 0, hard: 0 }, cnt = { easy: 0, medium: 0, hard: 0 }, setup = ["hard", "medium", "easy", "easy"];
  for (let g = 0; g < 60; g++) {
    const levels = setup.map((_, i) => setup[(i + g) % 4]), rng = mulberry(g + 1);
    const s = playOut(fresh(4, g + 1, "turns"), (st, p) => E.botDecide(E.view(st, p), levels[p], {}, rng));
    let pos = 0; E.ranking(s).forEach(grp => { const avg = pos + (grp.length - 1) / 2; grp.forEach(i => { sum[levels[i]] += avg; cnt[levels[i]]++; }); pos += grp.length; });
  }
  const a = l => sum[l] / cnt[l]; console.log("       average place (0 = best): hard " + a("hard").toFixed(2) + ", medium " + a("medium").toFixed(2) + ", easy " + a("easy").toFixed(2));
  assert(a("hard") < a("medium") - 0.3 && a("medium") < a("easy") - 0.1);
});
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
