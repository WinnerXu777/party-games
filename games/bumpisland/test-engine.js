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

console.log("engine");
const E = fs.existsSync(path.join(__dirname, "engine.js")) ? require("./engine.js") : null;
const Series = require("../../server/series.js");
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const deepFreeze = o => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const P = (dir, strength) => ({ type: "plan", dir, strength });
const NEXT = { type: "next" };
const fresh = (n, seed) => E.newGame({ players: n, names: [] }, mulberry(seed || 1));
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
  assert.deepStrictEqual(E.view(s, 1).mine, { dir: 5, strength: 3 });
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
  const s = deepFreeze(fresh(3)), bad = [[0, P(16, 1)], [0, P(-1, 1)], [0, P(2.5, 1)], [0, P(2, 0)], [0, P(2, 4)], [0, { type: "plan" }], [0, NEXT], [0, { type: "dance" }], [3, P(0, 1)], [-1, P(0, 1)], [0, null]];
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
t("two players pushed off in the same round tie for first and the game ends", () => {
  let s = fresh(2); s = all(s, (st, p) => p === 0 ? P(0, 3) : P(8, 3));
  assert(E.isOver(s)); assert.strictEqual(s.winner, null); assert.deepStrictEqual(E.ranking(s), [[0, 1]]);
  assert.strictEqual(E.view(s, 0).last.outs.length, 2);
});
t("the last blob standing wins", () => {
  let s = fresh(3); s = all(s, (st, p) => p === 1 ? P(Sim.towardCentre(st.blobs[p]), 1) : P(p === 0 ? 0 : 8, 3));
  assert(E.isOver(s)); assert.strictEqual(s.winner, 1); assert.deepStrictEqual(E.ranking(s), [[1], [0, 2]]);
});
t("autoplay gives a legal move to whoever is waited on", () => {
  let s = fresh(5, 3);
  for (let i = 0; i < 200 && !E.isOver(s); i++) { const p = E.waitingOn(s)[0], a = E.autoplay(s, p); assert(a, "no autoplay"); s = E.act(s, p, a).state; }
  assert(E.isOver(s), "autoplay alone must finish the game");
});
t("random games always finish within 8 rounds at 2 to 8 players", () => {
  for (let n = 2; n <= 8; n++) for (let g = 0; g < 12; g++) { const s = playRandom(fresh(n, g * 7 + n), mulberry(g + 100)); assert(s.round <= Sim.MAX_ROUNDS); assert(Series.validRanking(E.ranking(s), n), "ranking " + J(E.ranking(s))); }
});
t("ranking: survivor first, later falls beat earlier, same round ties", () => {
  const s = { n: 4, phase: "over", outRound: [null, 2, 1, 2] };
  assert.deepStrictEqual(E.ranking(s), [[0], [1, 3], [2]]);
  assert.deepStrictEqual(E.ranking({ n: 3, phase: "over", outRound: [3, 3, 3] }), [[0, 1, 2]]);
});
t("everyone remaining falling in the same round is a tie, not a crash", () => {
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
  for (const lv of E.botLevels) for (let n = 2; n <= 8; n += 3) {
    let s = fresh(n, n), rng = mulberry(n);
    for (let i = 0; i < 80 && !E.isOver(s); i++) {
      const p = E.waitingOn(s)[0], a = E.botDecide(E.view(s, p), lv, {}, rng);
      assert(E.actions(s, p).some(x => J(x) === J(a)), lv + " gave an illegal move " + J(a)); s = E.act(s, p, a).state;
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
}
console.log("\n" + passed + " passed, " + failed + " failed"); process.exit(failed ? 1 : 0);
