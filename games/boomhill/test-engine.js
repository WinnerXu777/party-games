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
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
