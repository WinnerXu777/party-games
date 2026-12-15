/* Ghost Gallery — 20 Hz Server-Authoritative on-rails competitive co-op FPS sim */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GhostGallerySim = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TICK_HZ = 20;
  const DT = 1 / TICK_HZ;
  const ROOM_NAMES = ["Room 1 · Grand Foyer", "Room 2 · Candle Library", "Room 3 · Phantom Vault"];

  function round3(n) { return Math.round(n * 1000) / 1000; }

  function spawnRoom(state, roomIdx) {
    state.room = roomIdx;
    state.roomName = ROOM_NAMES[roomIdx];
    state.targets = [];
    if (roomIdx === 0) {
      state.targets.push(
        { id: state.nextId++, kind: "ghost", x: 0.24, y: 0.42, vx: 0.14, hp: 2, maxHp: 2, atkT: 4.5, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "ghost", x: 0.72, y: 0.36, vx: -0.16, hp: 2, maxHp: 2, atkT: 5.2, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "lantern", x: 0.50, y: 0.25, vx: 0.08, hp: 1, maxHp: 1, atkT: 99, hurtT: 0, focusHits: [] }
      );
    } else if (roomIdx === 1) {
      state.targets.push(
        { id: state.nextId++, kind: "ghost", x: 0.20, y: 0.35, vx: 0.20, hp: 2, maxHp: 2, atkT: 4.0, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "ghost", x: 0.52, y: 0.46, vx: -0.18, hp: 3, maxHp: 3, atkT: 4.6, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "ghost", x: 0.80, y: 0.32, vx: -0.22, hp: 2, maxHp: 2, atkT: 5.0, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "lantern", x: 0.35, y: 0.22, vx: 0.12, hp: 1, maxHp: 1, atkT: 99, hurtT: 0, focusHits: [] }
      );
    } else {
      state.targets.push(
        { id: state.nextId++, kind: "boss", x: 0.50, y: 0.38, vx: 0.16, hp: 24, maxHp: 24, atkT: 3.6, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "ghost", x: 0.22, y: 0.48, vx: 0.18, hp: 2, maxHp: 2, atkT: 4.4, hurtT: 0, focusHits: [] },
        { id: state.nextId++, kind: "ghost", x: 0.78, y: 0.48, vx: -0.18, hp: 2, maxHp: 2, atkT: 4.8, hurtT: 0, focusHits: [] }
      );
    }
  }

  function createWorld(config) {
    const n = Math.max(1, Math.min(4, (config && config.players) | 0 || 4));
    const defaults = ["You", "Wisp", "Spark", "Nova"];
    const players = [];
    for (let i = 0; i < n; i++) {
      players.push({
        id: i,
        name: (config && config.names && config.names[i]) || defaults[i] || ("Player " + (i + 1)),
        score: 0,
        combo: 0,
        cd: 0,
        beam: null // { x, y, ttl }
      });
    }
    const state = {
      tick: 0,
      room: 0,
      roomName: ROOM_NAMES[0],
      cartHp: 5,
      maxCartHp: 5,
      status: "play", // "play" | "victory" | "defeat"
      players,
      targets: [],
      nextId: 1
    };
    spawnRoom(state, 0);
    return state;
  }

  function stepWorld(state, inputsBySeat, dt) {
    const stepDt = dt || DT;
    if (state.status !== "play") return state;
    state.tick += 1;

    // 1. Decay player cooldowns & beams, process shots
    for (let i = 0; i < state.players.length; i++) {
      const p = state.players[i];
      p.cd = Math.max(0, round3(p.cd - stepDt));
      if (p.beam) {
        p.beam.ttl = round3(p.beam.ttl - stepDt);
        if (p.beam.ttl <= 0) p.beam = null;
      }
      const inp = inputsBySeat && inputsBySeat[i];
      if (inp && inp.fire && p.cd <= 0) {
        const sx = Math.max(0.05, Math.min(0.95, Number(inp.x) || 0.5));
        const sy = Math.max(0.05, Math.min(0.95, Number(inp.y) || 0.4));
        p.cd = 0.25;
        p.beam = { x: round3(sx), y: round3(sy), ttl: 0.16 };

        // Generous PvE hit check
        let hitAny = false;
        for (let t = state.targets.length - 1; t >= 0; t--) {
          const tg = state.targets[t];
          const rad = tg.kind === "boss" ? 0.16 : 0.10;
          if (Math.hypot(tg.x - sx, tg.y - sy) <= rad) {
            hitAny = true;
            // Focus-fire co-op bonus on Boss: 2+ distinct players hitting within 0.45s deal 3x damage!
            tg.focusHits = tg.focusHits.filter(fh => state.tick - fh.tick <= 9);
            if (!tg.focusHits.some(fh => fh.seat === i)) tg.focusHits.push({ seat: i, tick: state.tick });
            const focused = tg.kind === "boss" && tg.focusHits.length >= 2;
            const dmg = focused ? 3 : 1;
            tg.hp -= dmg;
            tg.hurtT = 0.16;
            p.combo += 1;
            p.score += (tg.kind === "lantern" ? 25 : focused ? 30 : 10) + Math.min(20, p.combo * 2);
            if (tg.hp <= 0) {
              p.score += tg.kind === "boss" ? 100 : 25;
              state.targets.splice(t, 1);
            }
            break;
          }
        }
        if (!hitAny) p.combo = 0;
      }
    }

    // 2. Move targets & ghost attacks against the shared minecart
    for (let t = 0; t < state.targets.length; t++) {
      const tg = state.targets[t];
      tg.hurtT = Math.max(0, round3(tg.hurtT - stepDt));
      tg.x = round3(tg.x + tg.vx * stepDt);
      if (tg.x < 0.14) { tg.x = 0.14; tg.vx = Math.abs(tg.vx); }
      if (tg.x > 0.86) { tg.x = 0.86; tg.vx = -Math.abs(tg.vx); }

      if (tg.kind !== "lantern") {
        tg.atkT = round3(tg.atkT - stepDt);
        if (tg.atkT <= 0) {
          state.cartHp = Math.max(0, state.cartHp - 1);
          tg.atkT = tg.kind === "boss" ? 3.5 : 4.6;
        }
      }
    }

    if (state.cartHp <= 0) {
      state.status = "defeat";
      return state;
    }

    // 3. Advance room when all ghosts/boss are cleared
    const threatsLeft = state.targets.some(tg => tg.kind !== "lantern");
    if (!threatsLeft) {
      if (state.room + 1 >= ROOM_NAMES.length) {
        state.status = "victory";
      } else {
        spawnRoom(state, state.room + 1);
      }
    }
    return state;
  }

  function botInput(state, seat, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const p = state.players[seat];
    if (!p || p.cd > 0 || state.status !== "play" || !state.targets.length) return { fire: 0, x: 0.5, y: 0.4 };
    if (rand() > 0.20) return { fire: 0, x: 0.5, y: 0.4 };
    const tgt = state.targets[seat % state.targets.length];
    return { fire: 1, x: tgt.x + (rand() - 0.5) * 0.05, y: tgt.y + (rand() - 0.5) * 0.05 };
  }

  function makeSnapshot(state, ackSeqs) {
    return {
      t: "snap",
      tick: state.tick,
      room: state.room,
      roomName: state.roomName,
      cartHp: state.cartHp,
      maxCartHp: state.maxCartHp,
      status: state.status,
      ack: (ackSeqs || []).slice(),
      players: state.players.map(p => ({ ...p, beam: p.beam ? { ...p.beam } : null })),
      targets: state.targets.map(tg => ({ ...tg, focused: tg.kind === "boss" && tg.focusHits.length >= 2 }))
    };
  }

  return { TICK_HZ, DT, createWorld, stepWorld, botInput, makeSnapshot };
});
