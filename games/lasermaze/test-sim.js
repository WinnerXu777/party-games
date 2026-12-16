/* Tests for Laser Tag Maze 20 Hz sim & State Sync convergence */
"use strict";
const assert = require("assert");
const Sim = require("./sim.js");
const Net = require("./net-loop.js");

// 1. Line-of-sight laser tag scores and triggers respawn
{
  const w = Sim.createWorld({ players: 2 });
  w.players[0].x = 1.5; w.players[0].y = 1.5; w.players[0].a = 0;
  w.players[1].x = 4.5; w.players[1].y = 1.5; w.players[1].a = Math.PI;
  Sim.stepWorld(w, [{ fwd: 0, turn: 0, fire: 1 }, { fwd: 0, turn: 0, fire: 0 }], Sim.DT);
  assert.strictEqual(w.players[0].score, 1, "Clear LOS shot must tag rival");
  assert(w.players[1].respawnT > 0, "Tagged rival must enter respawn");
}

// 2. Flaky 4G convergence test
{
  let seed = 99;
  const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const sess = Net.createSession({ players: 4, seat: 0, rttMs: 180, jitterMs: 40, lossPct: 8 });
  for (let t = 0; t < 100; t++) {
    const now = t * 50;
    const inp = t < 50 ? { fwd: 0.8, turn: 0.3, fire: t % 12 === 0 ? 1 : 0 } : { fwd: 0, turn: 0, fire: 0 };
    sess.sendClientInput(now, inp, rng);
    sess.stepAuthoritativeServer(now, rng);
    sess.processIncomingSnapshots(now);
  }
  for (let t = 100; t < 120; t++) {
    const now = t * 50;
    sess.stepAuthoritativeServer(now, rng);
    sess.processIncomingSnapshots(now);
  }
  const rs = sess.getRenderState(120 * 50);
  const me = rs.players[0];
  const drift = Math.hypot(me.x - me.authX, me.y - me.authY);
  console.log(`lasermaze flaky-4G ok: dropped=${rs.stats.dropped}, recon=${rs.stats.recon}, finalDrift=${drift.toFixed(4)}`);
  assert(drift < 0.05, `Expected convergence, drift=${drift}`);
}
console.log("lasermaze tests ok");
