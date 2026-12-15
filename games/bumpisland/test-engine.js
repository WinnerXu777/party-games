#!/usr/bin/env node
/* Bump Island: tests for sim.js and engine.js. Run: node games/bumpisland/test-engine.js */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Sim = require("./sim.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.stack || e).split("\n").slice(0, 4).join("\n       ")); } }
const J = x => JSON.stringify(x);
const blob = (x, y) => ({ x, y, alive: true });
const plan = (dir, strength) => ({ dir, strength });
const dist = (a, b) => Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));

console.log("sim");
t("source has no forbidden functions", () => {
  for (const f of ["sim.js", "engine.js"]) {
    const p = path.join(__dirname, f); if (!fs.existsSync(p)) continue;
    const src = fs.readFileSync(p, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const bad of ["Math.random", "Date.now", "performance", "setTimeout", "setInterval", "Math.sin", "Math.cos", "Math.tan", "Math.atan", "Math.pow", "Math.exp", "Math.log", "Math.hypot", "**"])
      assert(!src.includes(bad), f + " uses " + bad);
  }
});
t("headings are 16 unit vectors, clockwise from up", () => {
  assert.strictEqual(Sim.HEADINGS.length, 16);
  assert.deepStrictEqual(Sim.HEADINGS[0], [0, -1]); assert.deepStrictEqual(Sim.HEADINGS[4], [1, 0]); assert.deepStrictEqual(Sim.HEADINGS[8], [0, 1]);
  for (const [x, y] of Sim.HEADINGS) assert(Math.abs(x * x + y * y - 1) < 1e-5);
});
t("start rings are even, radius 60, one blob per seat", () => {
  for (let n = 2; n <= 8; n++) { const b = Sim.startBlobs(n); assert.strictEqual(b.length, n); for (const q of b) { assert(q.alive); assert(Math.abs(Math.sqrt(q.x * q.x + q.y * q.y) - 60) < 1e-3); } }
});
t("radius shrinks 12 a round", () => { assert.strictEqual(Sim.radiusFor(1), 100); assert.strictEqual(Sim.radiusFor(2), 88); assert.strictEqual(Sim.radiusFor(8), 16); assert.strictEqual(Sim.radiusFor(20), 0); });
t("a strength 3 push travels 60 to 80 units and stops", () => {
  const r = Sim.resolve([blob(0, -60), blob(0, 60)], [plan(8, 3), null], 100);
  const d = r.blobs[0].y + 60; assert(d > 60 && d < 80, "travelled " + d);
  assert(Math.abs(r.blobs[0].x) < 1e-9); assert(r.blobs[0].alive && r.outs.length === 0);
});
t("a strength 1 push goes much less far than a strength 3", () => {
  const a = Sim.resolve([blob(0, -60), blob(0, 60)], [plan(8, 1), null], 100).blobs[0].y + 60;
  const b = Sim.resolve([blob(0, -60), blob(0, 60)], [plan(8, 3), null], 100).blobs[0].y + 60;
  assert(a > 15 && a < b / 2.5);
});
t("equal head-on pushes bounce apart symmetrically", () => {
  const r = Sim.resolve([blob(-30, 0), blob(30, 0)], [plan(4, 2), plan(12, 2)], 100);
  assert(Math.abs(r.blobs[0].x + r.blobs[1].x) < 1e-9 && Math.abs(r.blobs[0].y) < 1e-9 && Math.abs(r.blobs[1].y) < 1e-9);
  assert(r.blobs[0].x < -30 + 1, "blob 0 should be knocked back or barely forward");
  assert(dist(r.blobs[0], r.blobs[1]) >= 2 * Sim.BLOB_R - 1e-6);
});
t("a pusher hits a still blob and passes it momentum", () => {
  const r = Sim.resolve([blob(-20, 0), blob(0, 0)], [plan(4, 3), null], 100);
  assert(r.blobs[1].x > 10, "the target should move, got " + r.blobs[1].x);
});
t("two blobs on the same spot separate with finite numbers", () => {
  const r = Sim.resolve([blob(0, 0), blob(0, 0)], [null, null], 100);
  for (const b of r.blobs) { assert(Number.isFinite(b.x) && Number.isFinite(b.y)); }
  assert(dist(r.blobs[0], r.blobs[1]) >= 2 * Sim.BLOB_R - 1e-6);
  assert(r.blobs[0].x < r.blobs[1].x, "lower seat goes to the left");
});
t("a blob pushed off the rim is out, with the step it left", () => {
  const r = Sim.resolve([blob(95, 0), blob(-60, 0)], [plan(4, 1), null], 100);
  assert(!r.blobs[0].alive && r.blobs[1].alive);
  assert.strictEqual(r.outs.length, 1); assert.strictEqual(r.outs[0].seat, 0); assert(r.outs[0].step > 0 && r.outs[0].step <= Sim.STEPS);
});
t("shrink removes blobs outside the new radius", () => {
  const b = [blob(60, 0), blob(10, 0)]; const outs = Sim.shrink(b, 50);
  assert.deepStrictEqual(outs.map(o => o.seat), [0]); assert(!b[0].alive && b[1].alive);
});
t("frames are sampled every 3 steps, one entry per seat", () => {
  const r = Sim.resolve([blob(0, -60), blob(0, 60)], [plan(8, 2), plan(0, 2)], 100);
  assert.strictEqual(r.frames.length, Sim.STEPS / Sim.SAMPLE + 1);
  assert(r.frames.every(f => f.length === 2));
  assert.deepStrictEqual(r.frames[0][0], [0, -60]);
});
t("resolve does not mutate its inputs and is deterministic", () => {
  const b = [blob(-30, 5), blob(30, -5), blob(0, 40)], p = [plan(4, 3), plan(12, 3), plan(0, 2)];
  const b0 = J(b), p0 = J(p);
  const r1 = Sim.resolve(b, p, 100), r2 = Sim.resolve(b, p, 100);
  assert.strictEqual(J(b), b0); assert.strictEqual(J(p), p0); assert.strictEqual(J(r1), J(r2));
});
t("towardCentre picks the heading that points at the middle", () => {
  assert.strictEqual(Sim.towardCentre(blob(0, -60)), 8); assert.strictEqual(Sim.towardCentre(blob(60, 0)), 12); assert.strictEqual(Sim.towardCentre(blob(0, 60)), 0);
});

console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
