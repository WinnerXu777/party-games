/* Laser Tag Maze — 20 Hz Server-Authoritative State Sync + CSP + Entity Interpolation */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LaserMazeNet = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  function getSim() {
    return typeof require === "function" ? require("./sim.js") : root.LaserMazeSim;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function createSession(opts) {
    const Sim = getSim();
    const mySeat = (opts && opts.seat) | 0;
    const players = (opts && opts.players) || 4;
    const serverWorld = Sim.createWorld({ players });
    const serverLastIn = Array.from({ length: players }, () => ({ fwd: 0, turn: 0, fire: 0 }));
    const serverAck = new Array(players).fill(0);
    const netCfg = { rttMs: (opts && opts.rttMs) || 80, jitterMs: (opts && opts.jitterMs) || 20, lossPct: (opts && opts.lossPct) || 0, interpMs: 100 };

    const c2s = [];
    const s2c = [];
    let seq = 0;
    let pending = [];
    let predHero = { ...serverWorld.players[mySeat] };
    let latestSnap = Sim.makeSnapshot(serverWorld, serverAck);
    const snapBuf = [{ recvTime: 0, snap: latestSnap }];
    const stats = { sent: 0, dropped: 0, recon: 0, pendingCount: 0 };

    function oneWay(rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      return Math.max(0, netCfg.rttMs / 2 + (r() * 2 - 1) * (netCfg.jitterMs / 2));
    }

    function sendClientInput(nowMs, input, rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      seq += 1;
      const copy = { fwd: input.fwd || 0, turn: input.turn || 0, fire: input.fire ? 1 : 0 };
      pending.push({ seq, input: copy });
      stats.sent += 1;
      stats.pendingCount = pending.length;
      predHero = Sim.predictPlayer(predHero, copy, Sim.DT);
      if (netCfg.lossPct > 0 && r() * 100 < netCfg.lossPct) { stats.dropped += 1; return; }
      c2s.push({ deliverAt: nowMs + oneWay(r), seat: mySeat, seq, input: copy });
    }

    function stepAuthoritativeServer(nowMs, rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      for (let i = c2s.length - 1; i >= 0; i--) {
        if (c2s[i].deliverAt <= nowMs) {
          const m = c2s.splice(i, 1)[0];
          if (m.seq > serverAck[m.seat]) { serverAck[m.seat] = m.seq; serverLastIn[m.seat] = m.input; }
        }
      }
      const frameIn = [];
      for (let s = 0; s < serverWorld.players.length; s++) {
        if (s === mySeat) {
          frameIn[s] = serverLastIn[s];
          serverLastIn[s] = { fwd: serverLastIn[s].fwd, turn: serverLastIn[s].turn, fire: 0 };
        } else {
          frameIn[s] = Sim.botInput(serverWorld, s);
        }
      }
      Sim.stepWorld(serverWorld, frameIn, Sim.DT);
      const snap = Sim.makeSnapshot(serverWorld, serverAck);
      if (netCfg.lossPct > 0 && r() * 100 < netCfg.lossPct) { stats.dropped += 1; return; }
      s2c.push({ deliverAt: nowMs + oneWay(r), snap });
    }

    function processIncomingSnapshots(nowMs) {
      for (let i = s2c.length - 1; i >= 0; i--) {
        if (s2c[i].deliverAt <= nowMs) {
          const snap = s2c.splice(i, 1)[0].snap;
          if (snap.tick < latestSnap.tick) continue;
          latestSnap = snap;
          snapBuf.push({ recvTime: nowMs, snap });
          while (snapBuf.length > 16) snapBuf.shift();

          const ackSeq = snap.ack[mySeat] || 0;
          pending = pending.filter(x => x.seq > ackSeq);
          stats.pendingCount = pending.length;
          const srv = snap.players[mySeat];
          if (srv.respawnT > 0) {
            predHero = { ...srv };
            pending = [];
          } else {
            const oldX = predHero.x, oldY = predHero.y;
            let recon = { ...srv };
            for (let k = 0; k < pending.length; k++) recon = Sim.predictPlayer(recon, pending[k].input, Sim.DT);
            if (Math.hypot(recon.x - oldX, recon.y - oldY) > 0.08) stats.recon += 1;
            predHero = recon;
          }
        }
      }
    }

    function getRenderState(nowMs) {
      const rt = nowMs - netCfg.interpMs;
      let s0 = snapBuf[0], s1 = snapBuf[snapBuf.length - 1];
      for (let i = 0; i < snapBuf.length - 1; i++) {
        if (snapBuf[i].recvTime <= rt && snapBuf[i + 1].recvTime >= rt) { s0 = snapBuf[i]; s1 = snapBuf[i + 1]; break; }
      }
      const alpha = s0 === s1 ? 1 : Math.max(0, Math.min(1, (rt - s0.recvTime) / Math.max(1, s1.recvTime - s0.recvTime)));
      const players = latestSnap.players.map((p, idx) => {
        if (idx === mySeat) return { ...predHero, score: p.score, respawnT: p.respawnT, authX: p.x, authY: p.y };
        const a = s0.snap.players[idx] || p;
        return { ...p, x: lerp(a.x, p.x, alpha), y: lerp(a.y, p.y, alpha) };
      });
      return { timeLeft: latestSnap.timeLeft, status: latestSnap.status, players, stats: { ...stats } };
    }

    return { netCfg, stats, serverWorld, sendClientInput, stepAuthoritativeServer, processIncomingSnapshots, getRenderState };
  }

  return { createSession };
});
