/* Ghost Gallery — 20 Hz State Sync loopback + Entity Interpolation */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GhostGalleryNet = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  function getSim() {
    return typeof require === "function" ? require("./sim.js") : root.GhostGallerySim;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function createSession(opts) {
    const Sim = getSim();
    const mySeat = (opts && opts.seat) | 0;
    const players = (opts && opts.players) || 4;
    const serverWorld = Sim.createWorld({ players });
    const serverLastInput = Array.from({ length: players }, () => ({ fire: 0, x: 0.5, y: 0.4 }));
    const serverAck = new Array(players).fill(0);
    const netCfg = { rttMs: (opts && opts.rttMs) || 80, jitterMs: (opts && opts.jitterMs) || 20, lossPct: (opts && opts.lossPct) || 0, interpMs: 90 };

    const c2s = [];
    const s2c = [];
    let seq = 0;
    let localBeam = null; // immediate local beam feedback (CSP)
    let latestSnap = Sim.makeSnapshot(serverWorld, serverAck);
    const snapBuf = [{ recvTime: 0, snap: latestSnap }];
    const stats = { sent: 0, dropped: 0 };

    function oneWay(rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      return Math.max(0, netCfg.rttMs / 2 + (r() * 2 - 1) * (netCfg.jitterMs / 2));
    }

    function sendClientInput(nowMs, input, rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      if (localBeam) { localBeam.ttl -= Sim.DT; if (localBeam.ttl <= 0) localBeam = null; }
      if (!input || !input.fire) return;
      seq += 1;
      const copy = { fire: 1, x: input.x, y: input.y };
      localBeam = { x: copy.x, y: copy.y, ttl: 0.16 };
      stats.sent += 1;
      if (netCfg.lossPct > 0 && r() * 100 < netCfg.lossPct) { stats.dropped += 1; return; }
      c2s.push({ deliverAt: nowMs + oneWay(r), seat: mySeat, seq, input: copy });
    }

    function stepAuthoritativeServer(nowMs, rng) {
      const r = typeof rng === "function" ? rng : Math.random;
      for (let i = c2s.length - 1; i >= 0; i--) {
        if (c2s[i].deliverAt <= nowMs) {
          const m = c2s.splice(i, 1)[0];
          if (m.seq > serverAck[m.seat]) { serverAck[m.seat] = m.seq; serverLastInput[m.seat] = m.input; }
        }
      }
      const frameIn = [];
      for (let s = 0; s < serverWorld.players.length; s++) {
        if (s === mySeat) {
          frameIn[s] = serverLastInput[s];
          serverLastInput[s] = { fire: 0, x: 0.5, y: 0.4 };
        } else {
          frameIn[s] = Sim.botInput(serverWorld, s, r);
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
      const targets = latestSnap.targets.map(tg => {
        const a = s0.snap.targets.find(x => x.id === tg.id);
        return a ? { ...tg, x: lerp(a.x, tg.x, alpha), y: lerp(a.y, tg.y, alpha) } : tg;
      });
      const players = latestSnap.players.map((p, idx) => idx === mySeat && localBeam ? { ...p, beam: localBeam } : p);
      return { ...latestSnap, players, targets, stats: { ...stats } };
    }

    return { netCfg, stats, serverWorld, sendClientInput, stepAuthoritativeServer, processIncomingSnapshots, getRenderState };
  }

  return { createSession };
});
