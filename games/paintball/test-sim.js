/* Tests for Paintball Peek 20 Hz sim & State Sync */
"use strict";
const assert = require("assert");
const Sim = require("./sim.js");
const Net = require("./net-loop.js");

// 1. Peeking rival gets tagged by flying paintball; ducking rival dodges
{
  const w = Sim.createWorld({ players: 2 });
  // Seat 0 fires at peeking seat 1
  Sim.stepWorld(w, [{ duck: false, fire: 1 }, { duck: false, fire: -1 }], Sim.DT);
  assert.strictEqual(w.balls.length, 1);
  for (let i = 0; i < 15; i++) Sim.stepWorld(w, [{ duck: true, fire: -1 }, { duck: false, fire: -1 }], Sim.DT);
  assert.strictEqual(w.players[0].score, 1, "Peeking target must be tagged");
  assert(w.players[1].stunT > 0, "Tagged player must be briefly stunned");

  // Seat 0 fires at ducking seat 1 -> dodge!
  w.players[1].stunT = 0;
  Sim.stepWorld(w, [{ duck: false, fire: 1 }, { duck: true, fire: -1 }], Sim.DT);
  for (let i = 0; i < 15; i++) Sim.stepWorld(w, [{ duck: true, fire: -1 }, { duck: true, fire: -1 }], Sim.DT);
  assert.strictEqual(w.players[0].score, 1, "Ducking target must dodge paintball");
}

// 2. Full 60s match completes under 180ms RTT + 8% loss
{
  let seed = 7;
  const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const sess = Net.createSession({ players: 4, seat: 0, rttMs: 180, jitterMs: 40, lossPct: 8 });
  for (let t = 0; t < 1220; t++) {
    const now = t * 50;
    sess.sendClientInput(now, { duck: t % 30 > 15, fire: t % 20 === 5 ? 1 : -1 }, rng);
    sess.stepAuthoritativeServer(now, rng);
    sess.processIncomingSnapshots(now);
  }
  const rs = sess.getRenderState(1220 * 50);
  assert.strictEqual(rs.status, "over");
  console.log(`paintball 60s flaky-4G ok: scores=${rs.players.map(p => p.score).join(",")}, drops=${rs.stats.dropped}`);
}
console.log("paintball tests ok");
