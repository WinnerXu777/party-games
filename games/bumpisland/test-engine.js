#!/usr/bin/env node
/* Bump Island: tests for sim.js and engine.js. Run: node games/bumpisland/test-engine.js */
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const Sim = require("./sim.js");
let passed = 0, failed = 0;
function t(name, fn) { try { fn(); passed++; console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + (e && e.stack || e).split("\n").slice(0, 4).join("\n       ")); } }
const J = x => JSON.stringify(x);
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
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
t("start rings are even, radius 45, one spot per blob", () => {
  for (let n = 2; n <= 8; n++) { const b = Sim.startBlobs(n); assert.strictEqual(b.length, n); for (const q of b) { assert(q.alive); assert(Math.abs(Math.sqrt(q.x * q.x + q.y * q.y) - 45) < 1e-3); } }
});
t("a Big push reaches a rival who stays put at every table size, and shoves them at least a blob and a half", () => {
  for (let n = 2; n <= 8; n++) {
    const b = Sim.startBlobs(n), dx = b[1].x - b[0].x, dy = b[1].y - b[0].y;
    let dir = 0, bd = -Infinity; Sim.HEADINGS.forEach((h, k) => { const d = h[0] * dx + h[1] * dy; if (d > bd) { bd = d; dir = k; } });
    const r = Sim.resolve(b, b.map((_, i) => i === 0 ? plan(dir, 3) : null), 100), last = r.frames[r.frames.length - 1][1];
    assert(dist({ x: last[0], y: last[1] }, b[1]) > 24, n + " players: the rival moved " + dist({ x: last[0], y: last[1] }, b[1]).toFixed(1));
  }
});
t("radius shrinks 12 a round", () => { assert.strictEqual(Sim.radiusFor(1), 100); assert.strictEqual(Sim.radiusFor(2), 88); assert.strictEqual(Sim.radiusFor(8), 16); assert.strictEqual(Sim.radiusFor(20), 0); });
t("a strength 3 push travels 80 to 100 units and stops", () => {
  const r = Sim.resolve([blob(0, -60), blob(70, 60)], [plan(8, 3), null], 100);
  const d = r.blobs[0].y + 60; assert(d > 80 && d < 100, "travelled " + d);
  assert(Math.abs(r.blobs[0].x) < 1e-9); assert(r.blobs[0].alive && r.outs.length === 0);
});
t("a strength 1 push goes much less far than a strength 3", () => {
  const a = Sim.resolve([blob(0, -60), blob(70, 60)], [plan(8, 1), null], 100).blobs[0].y + 60;
  const b = Sim.resolve([blob(0, -60), blob(70, 60)], [plan(8, 3), null], 100).blobs[0].y + 60;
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
t("a hit is springy: the target leaves faster than the hitter arrived", () => {
  const r = Sim.resolve([blob(-40, 0), blob(0, 0)], [plan(4, 3), null], 100), h = r.hits[0];
  const f = r.frames, k = Math.ceil(h.step / Sim.SAMPLE), before = (f[k - 1][0][0] - f[k - 2][0][0]) / Sim.SAMPLE, after = (f[k + 2][1][0] - f[k + 1][1][0]) / Sim.SAMPLE;
  assert(after > before, "arrived at " + before.toFixed(2) + ", left at " + after.toFixed(2)); assert(r.blobs[0].x < -16, "the hitter bounces back");
});
t("even a soft touch gives a real shove", () => {
  const r = Sim.resolve([blob(-38, 0), blob(0, 0)], [plan(4, 1), null], 100);         // the hitter has almost stopped when it arrives
  assert(r.hits.length === 1 && r.hits[0].v < 0.25, J(r.hits)); assert(r.blobs[1].x > 25, "the target only moved " + r.blobs[1].x.toFixed(1));
});
t("hits list every contact with its step, its blobs, its speed and where both were", () => {
  const r = Sim.resolve([blob(-40, 0), blob(0, 0), blob(0, 80)], [plan(4, 3), null, null], 100);
  assert.strictEqual(r.hits.length, 1); const h = r.hits[0];
  assert.strictEqual(h.a, 0); assert.strictEqual(h.b, 1); assert(h.step > 0 && h.step < Sim.STEPS); assert(h.v > 0.5 && h.v < 1.5);
  assert(Math.abs(Math.sqrt((h.pa[0] - h.pb[0]) ** 2 + (h.pa[1] - h.pb[1]) ** 2) - 2 * Sim.BLOB_R) < 1e-6);
  assert(Math.abs(h.spin) < 1e-9, "a square hit has no spin");
  assert(Math.abs(Sim.resolve([blob(-40, 10), blob(0, 0)], [plan(4, 3), null], 100).hits[0].spin) > 0.1, "an off-centre hit spins");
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
  assert.strictEqual(r.outs.length, 1); assert.strictEqual(r.outs[0].blob, 0); assert(r.outs[0].step > 0 && r.outs[0].step <= Sim.STEPS);
});
t("shrink removes blobs outside the new radius", () => {
  const b = [blob(60, 0), blob(10, 0)]; const outs = Sim.shrink(b, 50);
  assert.deepStrictEqual(outs.map(o => o.blob), [0]); assert(!b[0].alive && b[1].alive);
});
t("three islands: every start spot is well inside, clear of the posts and of the others", () => {
  assert.deepStrictEqual(Sim.MAPS, ["round", "long", "pinball"]);
  for (const map of Sim.MAPS) for (let n = 2; n <= 8; n++) for (let turn = 0; turn < n; turn++) {
    const b = Sim.startBlobs(n, map, turn), posts = Sim.postsFor(map, n, 100); assert.strictEqual(b.length, n);
    b.forEach((q, i) => {
      assert(Sim.inside(q, Sim.radiusFor(3), map), map + " " + n + " starts too near the edge");
      b.forEach((o, j) => { if (j > i) assert(dist(q, o) > 2 * Sim.BLOB_R + 6, map + " " + n + " starts too close"); });
      posts.forEach(p => assert(Math.sqrt((q.x - p[0]) ** 2 + (q.y - p[1]) ** 2) > Sim.BLOB_R + p[2] + 1, map + " " + n + " starts on a post"));
    });
  }
});
t("the long floe is taller than it is wide, and melts in the same shape", () => {
  assert(Sim.inside(blob(0, 120), 100, "long")); assert(!Sim.inside(blob(85, 0), 100, "long")); assert(!Sim.inside(blob(0, 120), 100, "round"));
  assert(Sim.inside(blob(0, 60), 50, "long")); assert(!Sim.inside(blob(0, 70), 50, "long"));
  const r = Sim.resolve([blob(75, 0), blob(0, 90)], [plan(4, 1), plan(8, 1)], 100, "long");
  assert(!r.blobs[0].alive, "slides off the narrow side"); assert(r.blobs[1].alive, "still room at the long end");
});
t("posts exist only on the pinball island and sink when the melt reaches them", () => {
  for (let n = 2; n <= 8; n++) {
    assert.deepStrictEqual(Sim.postsFor("round", n, 100), []); assert.deepStrictEqual(Sim.postsFor("long", n, 100), []);
    assert(Sim.postsFor("pinball", n, 100).length >= 1);
    for (const p of Sim.postsFor("pinball", n, 40)) assert(Math.sqrt(p[0] * p[0] + p[1] * p[1]) + p[2] <= 40 + 1e-9);
  }
  assert.deepStrictEqual(Sim.postsFor("pinball", 4, 28), []);
});
t("a post throws a blob back harder than it arrived, and never faster than the limit", () => {
  const [p] = Sim.postsFor("pinball", 4, 100), r = Sim.resolve([blob(p[0], p[1] - 40), blob(-90, 0), blob(-90, 20), blob(-90, -20)], [plan(8, 3), null, null, null], 100, "pinball");
  const h = r.hits.find(x => x.post != null); assert(h && h.a === 0 && h.b === null, J(r.hits)); assert(r.blobs[0].y < p[1] - 60 || !r.blobs[0].alive, "thrown back past its start: " + r.blobs[0].y);
  const rng = mulberry(4);
  for (let g = 0; g < 200; g++) { const n = 2 + g % 7, b = Sim.startBlobs(n, "pinball"), q = Sim.resolve(b, b.map(() => plan(Math.floor(rng() * 16), 3)), 100, "pinball");
    q.frames.forEach((f, k) => { if (k) f.forEach((c, i) => assert(Math.sqrt((c[0] - q.frames[k - 1][i][0]) ** 2 + (c[1] - q.frames[k - 1][i][1]) ** 2) < 16, "a blob jumped")); }); }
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

console.log("engine");
const E = fs.existsSync(path.join(__dirname, "engine.js")) ? require("./engine.js") : null;
const Series = require("../../server/series.js");
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const P = (dir, strength) => ({ type: "plan", dir, strength });
const NEXT = { type: "next" };
const fresh = (n, seed, options) => E.newGame({ players: n, names: [], options: Object.assign({ map: "round" }, options) }, mulberry(seed || 1));
const team = (...moves) => ({ type: "plan", moves: moves.map(([b, dir, strength]) => ({ blob: b, dir, strength })) });
/* put blobs where a test wants them: [x, y] per blob, null = already out */
const place = (s, spots) => { const q = JSON.parse(J(s)); spots.forEach((p, i) => { if (p) { q.blobs[i].x = p[0]; q.blobs[i].y = p[1]; } else { q.blobs[i].alive = false; q.outRound[i] = 0; q.outAt[i] = [0, 0, 0]; } }); return q; };
const all = (s, fn) => { for (const p of E.waitingOn(s)) s = E.act(s, p, fn(s, p)).state; return s; };
const inward = (s, p) => P(Sim.towardCentre(s.blobs[p]), 1);
function playOut(s, choose, guard) {
  for (let i = 0; i < (guard || 400) && !E.isOver(s); i++) { const w = E.waitingOn(s); assert(w.length, "stuck"); s = E.act(s, w[0], choose(s, w[0])).state; }
  assert(E.isOver(s), "did not finish"); return s;
}
const playRandom = (s, rng) => playOut(s, (st, p) => st.phase === "bump" ? NEXT : P(Math.floor(rng() * 16), 1 + Math.floor(rng() * 3)));

if (E) {
t("interface", () => {
  assert.strictEqual(E.id, "bumpisland"); assert.strictEqual(E.minPlayers, 2); assert.strictEqual(E.maxPlayers, 8);
  ["newGame", "view", "actions", "act", "isOver", "waitingOn", "autoplay", "ranking"].forEach(k => assert.strictEqual(typeof E[k], "function", k));
});
t("new game: plan phase, everyone alive and waited on", () => {
  const s = fresh(4); assert.strictEqual(s.phase, "plan"); assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2, 3]); assert.strictEqual(E.isOver(s), false);
  assert.strictEqual(E.actions(s, 0).length, 48); assert.strictEqual(J(JSON.parse(J(s))), J(s));
});
t("a plan is hidden from everyone else until the reveal", () => {
  let s = fresh(3); s = E.act(s, 1, P(5, 3)).state;
  assert.deepStrictEqual(E.view(s, 1).mine, [{ blob: 1, dir: 5, strength: 3 }]);
  for (const who of [0, 2, null]) { const v = E.view(s, who); assert(!v.mine); const txt = J(v); assert(!txt.includes('"strength"') && !txt.includes('"dir"'), "plan leaked to " + who); assert.deepStrictEqual(v.planned, [false, true, false]); }
  assert.deepStrictEqual(E.waitingOn(s), [0, 2]);
});
t("the bump plays when the last live player plans, and is public afterwards", () => {
  let s = fresh(2); s = E.act(s, 0, P(8, 3)).state; assert.strictEqual(s.phase, "plan");
  const r = E.act(s, 1, P(0, 3)); s = r.state;
  assert.strictEqual(s.phase, "bump"); assert(r.events.some(e => e.type === "bump"));
  const v = E.view(s, null); assert.strictEqual(v.last.plans.length, 2); assert.deepStrictEqual(v.last.plans[0], { dir: 8, strength: 3 });
  assert.strictEqual(v.last.frames.length, Sim.STEPS / Sim.SAMPLE + 1); assert.strictEqual(E.view(s, 0).round, 1);
});
t("next from everyone alive starts the next round with a smaller floe", () => {
  let s = all(fresh(3), inward); assert.strictEqual(s.phase, "bump");
  s = E.act(s, 0, NEXT).state; assert.strictEqual(s.phase, "bump");
  s = all(s, () => NEXT); assert.strictEqual(s.phase, "plan"); assert.strictEqual(s.round, 2); assert.strictEqual(s.radius, 88);
  assert.deepStrictEqual(E.waitingOn(s), [0, 1, 2]); assert.strictEqual(E.view(s, 0).planned.some(Boolean), false);
});
t("refused actions give a sentence and leave the state alone", () => {
  const s = deepFreeze(fresh(3)), bad = [[0, P(16, 1)], [0, P(-1, 1)], [0, P(2.5, 1)], [0, P(2, 0)], [0, P(2, 4)], [0, { type: "plan" }], [0, team()], [0, team([1, 0, 1])], [0, team([0, 0, 1], [0, 1, 1])], [0, team([0, 0, 4])], [0, { type: "plan", moves: [null] }], [0, NEXT], [0, { type: "dance" }], [3, P(0, 1)], [-1, P(0, 1)], [0, null]];
  for (const [p, a] of bad) assert.throws(() => E.act(s, p, a), e => e instanceof Error && e.message.length > 8, J(a));
  const t2 = deepFreeze(E.act(s, 0, P(1, 1)).state); assert.throws(() => E.act(t2, 0, P(2, 2)), /already/i);
});
t("act never mutates the state it is given", () => {
  const rng = mulberry(5); let s = deepFreeze(fresh(4));
  for (let i = 0; i < 40 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0]; s = deepFreeze(E.act(s, p, s.phase === "bump" ? NEXT : P(Math.floor(rng() * 16), 3)).state); }
});
t("a player who is out cannot act and is not waited on", () => {
  let s = fresh(3); s = all(s, (st, p) => p === 0 ? P(0, 3) : P(Sim.towardCentre(st.blobs[p]), 1));   // seat 0 slides off the rim
  assert.strictEqual(s.phase, "bump"); assert.strictEqual(s.blobs[0].alive, false); assert.strictEqual(s.outRound[0], 1);
  assert.deepStrictEqual(E.waitingOn(s), [1, 2]); assert.deepStrictEqual(E.actions(s, 0), []);
  assert.throws(() => E.act(s, 0, NEXT), /out of this game/);
  s = all(s, () => NEXT); assert.strictEqual(s.phase, "plan"); assert.deepStrictEqual(E.waitingOn(s), [1, 2]);
  assert.throws(() => E.act(s, 0, P(1, 1)), /out of this game/);
});
t("falling at the very same instant is still a tie", () => {
  let s = fresh(2); s = all(s, (st, p) => p === 0 ? P(0, 3) : P(8, 3));
  assert(E.isOver(s)); assert.strictEqual(s.winner, null); assert.deepStrictEqual(E.ranking(s), [[0, 1]]);
  assert.strictEqual(E.view(s, 0).last.outs.length, 2);
});
t("when the last blobs fall in the same round, the last one to fall wins", () => {
  let s = fresh(2); s = all(s, (st, p) => p === 0 ? P(0, 2) : P(8, 3));
  assert(E.isOver(s)); assert(s.blobs.every(b => !b.alive)); assert.strictEqual(s.winner, 0); assert.deepStrictEqual(E.ranking(s), [[0], [1]]);
  assert.strictEqual(E.view(s, 1).winner, 0);
});
t("the melt takes blobs after the slide, outermost first", () => {
  let s = place(fresh(3), [[0, -63], [70, 0], [0, 60]]);                 // a Gentle push is about 31 units: 0 and 2 stop between 88 and 100, 1 goes over
  s = all(s, (st, p) => p === 1 ? P(4, 3) : P(p === 0 ? 0 : 8, 1));
  assert.deepStrictEqual(E.view(s, null).last.outs.map(o => [o.seat, o.shrunk]), [[1, false], [0, true], [2, true]]);
  assert(E.isOver(s)); assert.deepStrictEqual(E.ranking(s), [[2], [0], [1]]); assert.strictEqual(s.winner, 2);
});
t("the last blob standing wins", () => {
  let s = fresh(3); s = all(s, (st, p) => p === 1 ? P(Sim.towardCentre(st.blobs[p]), 1) : P(p === 0 ? 0 : 8, 3));
  assert(E.isOver(s)); assert.strictEqual(s.winner, 1); assert.strictEqual(E.ranking(s)[0][0], 1); assert.strictEqual(E.ranking(s)[0].length, 1);
});
t("characters each: 1 to 3, and never more than 8 on the ice", () => {
  const want = { 2: [1, 2, 3], 3: [1, 2, 2], 4: [1, 2, 2], 5: [1, 1, 1], 8: [1, 1, 1] };
  for (const n of Object.keys(want)) want[n].forEach((each, k) => { const s = fresh(+n, 1, { each: k + 1 }); assert.strictEqual(s.each, each, n + " players, " + (k + 1) + " asked"); assert.strictEqual(s.blobs.length, n * each); });
  assert.strictEqual(fresh(2, 1, { each: "3" }).each, 3); assert.strictEqual(fresh(2, 1, { each: "lots" }).each, 1); assert.strictEqual(fresh(2).each, 1);
  const v = E.view(fresh(2, 1, { each: 3 }), 0); assert.deepStrictEqual(v.blobs.map(b => b.seat), [0, 1, 0, 1, 0, 1]); assert.deepStrictEqual(v.blobs.map(b => b.num), [1, 1, 2, 2, 3, 3]); assert.strictEqual(v.each, 3);
});
t("a team plans its characters together; the ones not aimed stay as blockers", () => {
  let s = fresh(2, 1, { each: 3 }); const b0 = s.blobs.map(b => ({ x: b.x, y: b.y }));
  s = E.act(s, 0, team([0, 0, 1], [4, 12, 1])).state; assert.strictEqual(s.phase, "plan"); assert.deepStrictEqual(E.waitingOn(s), [1]);
  assert.deepStrictEqual(E.view(s, 0).mine, [{ blob: 0, dir: 0, strength: 1 }, { blob: 4, dir: 12, strength: 1 }]);
  assert(!E.view(s, 1).mine && !J(E.view(s, 1)).includes('"dir"'), "a team plan leaked");
  s = E.act(s, 1, team([1, 3, 1])).state; const v = E.view(s, null);
  assert.deepStrictEqual(v.last.plans.map(Boolean), [true, true, false, false, true, false]);
  assert.deepStrictEqual([v.last.end[2].x, v.last.end[2].y], [Math.round(b0[2].x * 100) / 100, Math.round(b0[2].y * 100) / 100], "an unaimed character that nobody hit stays put");
});
t("a team cannot push someone else's character, or one that has fallen", () => {
  const s = place(fresh(2, 1, { each: 2 }), [[0, 0], [30, 0], null, [-30, 0]]);
  assert.throws(() => E.act(s, 0, team([1, 0, 1])), /your own/); assert.throws(() => E.act(s, 0, team([2, 0, 1])), /ice/); E.act(s, 0, team([0, 0, 1]));
  E.act(s, 0, P(0, 1)); assert.throws(() => E.act(s, 1, P(0, 1)), /which/i);          // the short form is fine with one character left, unclear with two
});
t("a player is in the game while anyone in the team is on the ice; the last team wins", () => {
  let s = place(fresh(2, 1, { each: 2 }), [[0, 0], [30, 0], [0, -97], [30, 30]]);
  s = E.act(s, 0, team([2, 0, 3])).state; s = E.act(s, 1, team([1, 12, 1])).state;
  assert.strictEqual(s.blobs[2].alive, false); assert.strictEqual(s.phase, "bump"); assert.deepStrictEqual(E.waitingOn(s), [0, 1]);
  s = place(fresh(2, 1, { each: 2 }), [[0, 0], [97, 0], [20, 20], [0, 97]]);
  s = E.act(s, 0, team([0, 0, 1])).state; s = E.act(s, 1, team([1, 4, 3], [3, 8, 3])).state;
  assert(E.isOver(s)); assert.strictEqual(s.winner, 0); assert.deepStrictEqual(E.ranking(s), [[0], [1]]);
});
t("island option: fixed, or a surprise that depends on the seed", () => {
  assert.deepStrictEqual(E.onlineOptions, ["each", "map"]);
  for (const map of Sim.MAPS) { const v = E.view(fresh(3, 1, { map }), null); assert.strictEqual(v.map, map); assert.strictEqual(v.posts.length > 0, map === "pinball"); }
  const seen = new Set(); for (let g = 0; g < 40; g++) seen.add(E.newGame({ players: 3, names: [], options: {} }, mulberry(g)).map); assert.strictEqual(seen.size, 3);
  assert(Sim.MAPS.includes(fresh(3, 1, { map: "volcano" }).map)); assert.strictEqual(E.newGame({ players: 3 }).map, "round");
});
t("autoplay gives a legal move to whoever is waited on", () => {
  let s = fresh(5, 3);
  for (let i = 0; i < 200 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0], a = E.autoplay(s, p); assert(a, "no autoplay"); s = E.act(s, p, a).state; }
  assert(E.isOver(s), "autoplay alone must finish the game");
});
const rngs = Array.from({ length: 9 }, (_, g) => mulberry(g + 100));
t("random games always finish within 8 rounds at 2 to 8 players, on every island, with teams", () => {
  for (const map of Sim.MAPS) for (let n = 2; n <= 8; n++) for (let g = 0; g < 9; g++) { const s = playOut(fresh(n, g * 7 + n, { map, each: 1 + g % 3 }), (st, p) => { const a = E.actions(st, p); return a[Math.floor(rngs[g]() * a.length)]; }); assert(s.round <= Sim.MAX_ROUNDS); assert(Series.validRanking(E.ranking(s), n), "ranking " + J(E.ranking(s))); }
});
t("ranking: survivor first, then by round, then by the moment of the fall", () => {
  const live = { alive: true }, out = { alive: false };
  assert.deepStrictEqual(E.ranking({ n: 4, each: 1, phase: "over", blobs: [live, out, out, out], outAt: [null, [2, 0, 40], [1, 1, -9], [2, 0, 41]] }), [[0], [3], [1], [2]]);
  assert.deepStrictEqual(E.ranking({ n: 3, each: 1, phase: "over", blobs: [out, out, out], outAt: [[3, 0, 50], [3, 0, 50], [3, 0, 50]] }), [[0, 1, 2]]);
  assert.deepStrictEqual(E.ranking({ n: 2, each: 2, phase: "over", blobs: [out, out, out, out], outAt: [[3, 0, 50], [1, 0, 5], [1, 0, 2], [3, 0, 60]] }), [[1], [0]]);
  assert.deepStrictEqual(E.ranking({ n: 2, each: 2, phase: "over", blobs: [live, live, out, live], outAt: [null, null, [1, 0, 2], null] }), [[1], [0]], "more characters left is better");
});
t("everyone remaining falling in the same round never crashes", () => {
  let s = fresh(2); s = all(s, (st, p) => P(p === 0 ? 8 : 0, 3)); s = all(s, () => NEXT);
  for (let i = 0; i < 30 && !E.isOver(s); i++) s = all(s, (st, p) => st.phase === "bump" ? NEXT : P(p === 0 ? 4 : 12, 3));
  assert(E.isOver(s)); assert(Series.validRanking(E.ranking(s), 2));
});
t("after round 8 survivors share first place and the game ends", () => {
  let s = fresh(2);
  for (let i = 0; i < 40 && !E.isOver(s); i++) s = all(s, (st, p) => st.phase === "bump" ? NEXT : P(Sim.towardCentre(st.blobs[p]), 1));
  assert(E.isOver(s)); assert(s.round <= 8); assert(Series.validRanking(E.ranking(s), 2));
});
t("view is plain JSON and reveals nothing about the future", () => {
  const s = playRandom(fresh(4, 2), mulberry(2));
  for (const who of [null, 0, 1, 2, 3]) { const v = E.view(s, who); assert.strictEqual(J(JSON.parse(J(v))), J(v)); assert(!("turn" in v)); assert(!("seed" in v)); }
  assert(E.view(s, null).ranking);
});
t("same seed and same moves give the same game", () => {
  const a = playRandom(fresh(5, 9), mulberry(3)), b = playRandom(fresh(5, 9), mulberry(3)); assert.strictEqual(J(a), J(b));
});
t("every bot level returns a legal move in every phase", () => {
  assert.deepStrictEqual(E.botLevels, ["easy", "medium", "hard"]);
  for (const lv of E.botLevels) for (const map of Sim.MAPS) for (const [n, each] of [[2, 1], [5, 1], [8, 1], [2, 2], [2, 3], [4, 2]]) {
    let s = fresh(n, n, { map, each }), rng = mulberry(n);
    for (let i = 0; i < 80 && !E.isOver(s); i++) {
      const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv, {}, rng);
      s = E.act(s, p, a).state;                                       // throws when the move is not legal
    }
    assert(E.isOver(s), lv + " games must finish");
  }
});
t("harder computers place better: hard < medium < easy (average place, lower is better)", () => {
  const sum = { easy: 0, medium: 0, hard: 0 }, cnt = { easy: 0, medium: 0, hard: 0 }, setup = ["hard", "medium", "easy", "easy"];
  for (let g = 0; g < 120; g++) {
    const levels = setup.map((_, i) => setup[(i + g) % 4]), rng = mulberry(g + 1); let s = fresh(4, g + 1);
    s = playOut(s, (st, p) => E.botDecide(E.view(st, p), levels[p], {}, rng));
    let pos = 0; E.ranking(s).forEach(grp => { const avg = pos + (grp.length - 1) / 2; grp.forEach(i => { sum[levels[i]] += avg; cnt[levels[i]]++; }); pos += grp.length; });
  }
  const a = l => sum[l] / cnt[l]; console.log("       average place (0 = best): hard " + a("hard").toFixed(2) + ", medium " + a("medium").toFixed(2) + ", easy " + a("easy").toFixed(2));
  assert(a("hard") < a("medium") - 0.3 && a("medium") < a("easy") - 0.2);
});
t("computers pick among equally near rivals at random, so nobody is ganged up on for sitting first in the list", () => {
  const v = E.view(fresh(4, 1), 0), sides = new Set();                 // seat 0 is at the top: seats 1 and 3 are exactly as far away
  for (let seed = 1; seed <= 60; seed++) { const d = E.botDecide(v, "medium", {}, mulberry(seed)).moves[0].dir; if (d > 0 && d < 8) sides.add("seat 1"); if (d > 8) sides.add("seat 3"); }
  assert.deepStrictEqual([...sides].sort(), ["seat 1", "seat 3"]);
});
t("Hard computers do not copy each other into a draw", () => {
  for (const n of [2, 4]) { let won = 0; for (let g = 0; g < 40; g++) { const rng = mulberry(g + 1), s = playOut(fresh(n, g + 1), (st, p) => E.botDecide(E.view(st, p), "hard", {}, rng)); if (s.winner !== null) won++; } assert(won >= 36, n + " players: only " + won + " of 40 games had a winner"); }
});
t("a Hard computer with a full team decides fast enough for the server", () => {
  const s = fresh(2, 3, { each: 3, map: "pinball" }), v = E.view(s, 0), t0 = process.hrtime.bigint(); for (let i = 0; i < 5; i++) E.botDecide(v, "hard", {}, mulberry(i));
  const ms = Number(process.hrtime.bigint() - t0) / 5e6; assert(ms < 250, ms.toFixed(0) + " ms a decision");
});
}
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
