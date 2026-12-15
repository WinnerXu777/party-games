/* Server-Authoritative State Sync client + loopback latency simulator for Torchkeep
   Demonstrates:
   1. 20 Hz Authoritative Server Simulation
   2. Client-Side Prediction (CSP) + Server Reconciliation (pending input replay)
   3. Entity Interpolation (100 ms snapshot buffer for teammates & enemies)
   4. Ready-to-wire WebSocket transport hook for future server/ws.js */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TorchkeepNet = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  function getSim() {
    if (typeof require === "function") return require("./sim.js");
    return root.TorchkeepSim;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function createSession(opts) {
    const Sim = getSim();
    const mySeat = (opts && opts.seat) | 0;
    const players = (opts && opts.players) || 4;
    const names = (opts && opts.names) || ["You", "Ember", "Moss", "Azure"];

    // Authoritative server world (in real multiplayer this lives on server/ws.js)
    const serverWorld = Sim.createWorld({ players, names });
    const serverLastInput = Array.from({ length: players }, () => ({ dx: 0, dy: 0, atk: 0, dash: 0 }));
    const serverAck = new Array(players).fill(0);

    // Network condition simulator (for testing LAN / Wi-Fi / flaky 4G right in the browser)
    const netCfg = {
      rttMs: (opts && opts.rttMs) || 80,
      jitterMs: (opts && opts.jitterMs) || 20,
      lossPct: (opts && opts.lossPct) || 0,
      interpMs: 100
    };

    // Delayed packet queues (simulated wire in both directions)
    const c2sQueue = [];
    const s2cQueue = [];

    // Client-side prediction & reconciliation state
    let seq = 0;
    let pendingInputs = []; // [{ seq, input }]
    let predictedHero = { ...serverWorld.players[mySeat] };
    let visualErrX = 0;
    let visualErrY = 0;
    let lastStage = serverWorld.stage;
    const snapBuffer = []; // [{ recvTime, snap }]
    let latestSnap = Sim.makeSnapshot(serverWorld, serverAck);
    snapBuffer.push({ recvTime: 0, snap: latestSnap });

    const stats = {
      sentInputs: 0,
      droppedPackets: 0,
      reconciliations: 0,
      maxErrTiles: 0,
      lastErrTiles: 0,
      pendingCount: 0,
      serverTick: 0
    };

    function sampleOneWayMs(rng) {
      const rand = typeof rng === "function" ? rng : Math.random;
      const half = netCfg.rttMs / 2;
      const jit = (rand() * 2 - 1) * (netCfg.jitterMs / 2);
      return Math.max(0, half + jit);
    }

    function sendClientInput(nowMs, input, rng) {
      const rand = typeof rng === "function" ? rng : Math.random;
      seq += 1;
      const copy = {
        dx: input.dx || 0,
        dy: input.dy || 0,
        atk: input.atk ? 1 : 0,
        dash: input.dash ? 1 : 0
      };
      pendingInputs.push({ seq, input: copy });
      stats.sentInputs += 1;
      stats.pendingCount = pendingInputs.length;

      // Client-Side Prediction: step our local hero immediately!
      const grid = Sim.STAGES[latestSnap.stage].grid;
      predictedHero = Sim.predictPlayer(predictedHero, copy, grid, Sim.DT);

      // Simulate packet drop on flaky Wi-Fi
      if (netCfg.lossPct > 0 && rand() * 100 < netCfg.lossPct) {
        stats.droppedPackets += 1;
        return;
      }
      c2sQueue.push({ deliverAt: nowMs + sampleOneWayMs(rand), seat: mySeat, seq, input: copy });
    }

    function stepAuthoritativeServer(nowMs, rng) {
      const rand = typeof rng === "function" ? rng : Math.random;

      // Deliver arrived client inputs
      for (let i = c2sQueue.length - 1; i >= 0; i--) {
        if (c2sQueue[i].deliverAt <= nowMs) {
          const msg = c2sQueue.splice(i, 1)[0];
          if (msg.seq > serverAck[msg.seat]) {
            serverAck[msg.seat] = msg.seq;
            serverLastInput[msg.seat] = msg.input;
          }
        }
      }

      // Compute AI co-op bot inputs for other seats
      const frameInputs = [];
      for (let s = 0; s < serverWorld.players.length; s++) {
        if (s === mySeat) {
          frameInputs[s] = serverLastInput[s];
          // Clear one-shot buttons after server consumes them
          serverLastInput[s] = { dx: serverLastInput[s].dx, dy: serverLastInput[s].dy, atk: 0, dash: 0 };
        } else {
          frameInputs[s] = Sim.botInput(serverWorld, s);
        }
      }

      Sim.stepWorld(serverWorld, frameInputs, Sim.DT);
      stats.serverTick = serverWorld.tick;

      const snap = Sim.makeSnapshot(serverWorld, serverAck);
      if (netCfg.lossPct > 0 && rand() * 100 < netCfg.lossPct) {
        stats.droppedPackets += 1;
        return;
      }
      s2cQueue.push({ deliverAt: nowMs + sampleOneWayMs(rand), snap });
    }

    function processIncomingSnapshots(nowMs) {
      for (let i = s2cQueue.length - 1; i >= 0; i--) {
        if (s2cQueue[i].deliverAt <= nowMs) {
          const msg = s2cQueue.splice(i, 1)[0];
          applySnapshot(nowMs, msg.snap);
        }
      }
    }

    function applySnapshot(nowMs, snap) {
      if (snap.tick < latestSnap.tick) return; // ignore out-of-order older snapshot
      latestSnap = snap;
      snapBuffer.push({ recvTime: nowMs, snap });
      while (snapBuffer.length > 16) snapBuffer.shift();

      const srvHero = snap.players[mySeat];
      if (!srvHero) return;

      // Stage transition resets prediction cleanly
      if (snap.stage !== lastStage) {
        lastStage = snap.stage;
        pendingInputs = [];
        predictedHero = { ...srvHero };
        visualErrX = 0;
        visualErrY = 0;
        stats.pendingCount = 0;
        return;
      }

      // Server Reconciliation: drop acked inputs, replay unacked inputs on top of authoritative hero
      const ackSeq = snap.ack[mySeat] || 0;
      pendingInputs = pendingInputs.filter(item => item.seq > ackSeq);
      stats.pendingCount = pendingInputs.length;

      const oldX = predictedHero.x;
      const oldY = predictedHero.y;
      const grid = Sim.STAGES[snap.stage].grid;
      let recon = { ...srvHero };
      for (let i = 0; i < pendingInputs.length; i++) {
        recon = Sim.predictPlayer(recon, pendingInputs[i].input, grid, Sim.DT);
      }

      const err = Math.hypot(recon.x - oldX, recon.y - oldY);
      stats.lastErrTiles = Math.round(err * 1000) / 1000;
      if (err > stats.maxErrTiles) stats.maxErrTiles = stats.lastErrTiles;
      if (err > 0.05) {
        stats.reconciliations += 1;
        // Smooth visual blend so small corrections don't jitter
        visualErrX = oldX - recon.x;
        visualErrY = oldY - recon.y;
      }
      predictedHero = recon;
    }

    function getRenderState(nowMs, frameDt) {
      // Decay visual reconciliation offset smoothly
      const decay = Math.min(1, (frameDt || 0.016) * 14);
      visualErrX *= (1 - decay);
      visualErrY *= (1 - decay);
      if (Math.abs(visualErrX) < 0.005) visualErrX = 0;
      if (Math.abs(visualErrY) < 0.005) visualErrY = 0;

      // Entity Interpolation for remote players & enemies at (nowMs - interpMs)
      const renderTime = nowMs - netCfg.interpMs;
      let s0 = snapBuffer[0];
      let s1 = snapBuffer[snapBuffer.length - 1];
      for (let i = 0; i < snapBuffer.length - 1; i++) {
        if (snapBuffer[i].recvTime <= renderTime && snapBuffer[i + 1].recvTime >= renderTime) {
          s0 = snapBuffer[i];
          s1 = snapBuffer[i + 1];
          break;
        }
      }
      const span = Math.max(1, s1.recvTime - s0.recvTime);
      const alpha = s0 === s1 ? 1 : Math.max(0, Math.min(1, (renderTime - s0.recvTime) / span));

      // Only interpolate if both snapshots are on the same stage
      const canInterp = s0.snap.stage === s1.snap.stage;

      const players = latestSnap.players.map((p, idx) => {
        if (idx === mySeat) {
          return {
            ...predictedHero,
            x: predictedHero.x + visualErrX,
            y: predictedHero.y + visualErrY,
            authX: p.x,
            authY: p.y
          };
        }
        if (!canInterp) return { ...p };
        const a = s0.snap.players[idx] || p;
        const b = s1.snap.players[idx] || p;
        return {
          ...b,
          x: lerp(a.x, b.x, alpha),
          y: lerp(a.y, b.y, alpha)
        };
      });

      const enemies = latestSnap.enemies.map(en => {
        if (!canInterp) return { ...en };
        const a = s0.snap.enemies.find(x => x.id === en.id) || en;
        const b = s1.snap.enemies.find(x => x.id === en.id) || en;
        return {
          ...b,
          x: lerp(a.x, b.x, alpha),
          y: lerp(a.y, b.y, alpha)
        };
      });

      return {
        stage: latestSnap.stage,
        stageName: latestSnap.stageName,
        stageHint: latestSnap.stageHint,
        grid: Sim.STAGES[latestSnap.stage].grid,
        plates: latestSnap.plates,
        exit: latestSnap.exit,
        doorOpen: latestSnap.doorOpen,
        status: latestSnap.status,
        players,
        enemies,
        stats: { ...stats }
      };
    }

    return {
      netCfg,
      stats,
      serverWorld,
      sendClientInput,
      stepAuthoritativeServer,
      processIncomingSnapshots,
      getRenderState
    };
  }

  return { createSession };
});
