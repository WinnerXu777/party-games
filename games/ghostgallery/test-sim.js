/* Tests for Ghost Gallery 20 Hz sim & co-op focus-fire boss mechanic */
"use strict";
const assert = require("assert");
const Sim = require("./sim.js");
const Net = require("./net-loop.js");

// 1. 4-bot co-op run clears all 3 rooms to victory
{
  let seed = 19;
  const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const w = Sim.createWorld({ players: 4 });
  for (let t = 0; t < 1000 && w.status === "play"; t++) {
    Sim.stepWorld(w, w.players.map((_, s) => Sim.botInput(w, s, rng)), Sim.DT);
  }
  console.log(`ghostgallery 4-bot run: status=${w.status}, room=${w.room + 1}/3, cartHp=${w.cartHp}, scores=${w.players.map(p => p.score).join(",")}`);
  assert.strictEqual(w.status, "victory");
}

// 2. Focus-fire shield break deals 3x damage when 2 players hit Boss together
{
  const w = Sim.createWorld({ players: 2 });
  w.targets = [{ id: 99, kind: "boss", x: 0.5, y: 0.4, vx: 0, hp: 20, maxHp: 20, atkT: 5, hurtT: 0, focusHits: [] }];
  Sim.stepWorld(w, [{ fire: 1, x: 0.5, y: 0.4 }, { fire: 1, x: 0.5, y: 0.4 }], Sim.DT);
  // First hit = 1 dmg, second player simultaneous hit triggers focus-fire = 3 dmg -> total 4 dmg
  assert.strictEqual(w.targets[0].hp, 16, "Co-op focus fire must deal 3x damage");
}

// 3. Flaky 4G loopback test
{
  const sess = Net.createSession({ players: 4, seat: 0, rttMs: 180, jitterMs: 40, lossPct: 8 });
  for (let t = 0; t < 120; t++) {
    const now = t * 50;
    sess.sendClientInput(now, { fire: t % 6 === 0 ? 1 : 0, x: 0.5, y: 0.4 });
    sess.stepAuthoritativeServer(now);
    sess.processIncomingSnapshots(now);
  }
  const rs = sess.getRenderState(120 * 50);
  assert(rs.players.length === 4);
}
console.log("ghostgallery tests ok");
