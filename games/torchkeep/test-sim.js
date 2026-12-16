/* Tests for Torchkeep 20 Hz simulation and Server-Authoritative State Sync convergence */
"use strict";

const assert = require("assert");
const Sim = require("./sim.js");
const Net = require("./net-loop.js");

// 1. Deterministic 4-bot co-op run clears all 3 stages to Victory
{
  const w = Sim.createWorld({ players: 4 });
  let maxStage = 0;
  for (let t = 0; t < 2000 && w.status === "play"; t++) {
    const inputs = w.players.map((_, s) => Sim.botInput(w, s));
    Sim.stepWorld(w, inputs, Sim.DT);
    if (w.stage > maxStage) maxStage = w.stage;
  }
  console.log(`torchkeep 4-bot co-op run: status=${w.status}, stage=${w.stage + 1}/${w.totalStages}, ticks=${w.tick} (${(w.tick / Sim.TICK_HZ).toFixed(1)}s)`);
  assert.strictEqual(w.status, "victory", `Expected 4 co-op bots to beat all 3 stages, got ${w.status} at stage ${w.stage}`);
}

// 2. Client-Side Prediction & Reconciliation under 0 ms RTT has zero drift
{
  const sess = Net.createSession({ players: 4, seat: 0, rttMs: 0, jitterMs: 0, lossPct: 0 });
  for (let t = 0; t < 40; t++) {
    const now = t * 50;
    sess.sendClientInput(now, { dx: 1, dy: 0, atk: 0, dash: 0 });
    sess.stepAuthoritativeServer(now);
    sess.processIncomingSnapshots(now);
  }
  assert.strictEqual(sess.stats.reconciliations, 0, `Expected 0 reconciliations at 0ms RTT, got ${sess.stats.reconciliations}`);
}

// 3. Under 180 ms RTT + 10% packet loss, predicted hero converges to server after input stops
{
  // Deterministic PRNG for packet jitter/loss
  let seed = 42;
  const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  const sess = Net.createSession({ players: 4, seat: 0, rttMs: 180, jitterMs: 40, lossPct: 10 });
  for (let t = 0; t < 80; t++) {
    const now = t * 50;
    const inp = t < 40 ? { dx: 1, dy: 0.4, atk: t % 10 === 0 ? 1 : 0, dash: t === 15 ? 1 : 0 } : { dx: 0, dy: 0, atk: 0, dash: 0 };
    sess.sendClientInput(now, inp, rng);
    sess.stepAuthoritativeServer(now, rng);
    sess.processIncomingSnapshots(now);
  }
  // Flush remaining in-flight snapshots
  for (let t = 80; t < 100; t++) {
    const now = t * 50;
    sess.stepAuthoritativeServer(now, rng);
    sess.processIncomingSnapshots(now);
  }
  const rs = sess.getRenderState(100 * 50, 0.5);
  const hero = rs.players[0];
  const finalDrift = Math.hypot(hero.x - hero.authX, hero.y - hero.authY);
  console.log(`torchkeep flaky-4G (180ms + 10% loss): dropped=${sess.stats.droppedPackets}, recon=${sess.stats.reconciliations}, finalDrift=${finalDrift.toFixed(4)} tiles`);
  assert(finalDrift < 0.05, `Expected predicted hero to converge to server, drift=${finalDrift}`);
}

console.log("torchkeep sim & netcode tests ok");
