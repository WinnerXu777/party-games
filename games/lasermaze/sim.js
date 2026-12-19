/* Laser Tag Maze — 20 Hz Server-Authoritative 2.5D raycaster free-for-all sim */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LaserMazeSim = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TICK_HZ = 20;
  const DT = 1 / TICK_HZ;
  const MATCH_SEC = 60;
  const MOVE_SPD = 3.2;
  const TURN_SPD = 2.6; // rad/sec
  const RADIUS = 0.26;
  const FIRE_CD = 0.45;
  const RESPAWN_SEC = 2.0;
  const SHIELD_SEC = 2;                 // a fresh respawn cannot be tagged for 2 s, until it fires (snapshot: spawnT)

  const MAP = [
    "##########",
    "#........#",
    "#.##..##.#",
    "#.#....#.#",
    "#........#",
    "#..#..#..#",
    "#........#",
    "#.##..##.#",
    "#........#",
    "##########"
  ];

  const SPAWNS = [
    { x: 1.5, y: 1.5, a: 0.4 },
    { x: 8.5, y: 1.5, a: 2.7 },
    { x: 1.5, y: 8.5, a: -0.4 },
    { x: 8.5, y: 8.5, a: -2.7 }
  ];

  function round3(n) { return Math.round(n * 1000) / 1000; }

  function isWall(x, y) {
    const tx = Math.floor(x), ty = Math.floor(y);
    if (ty < 0 || ty >= MAP.length || tx < 0 || tx >= MAP[0].length) return true;
    return MAP[ty][tx] === "#";
  }

  function collides(x, y) {
    return isWall(x - RADIUS, y - RADIUS) || isWall(x + RADIUS, y - RADIUS) ||
           isWall(x - RADIUS, y + RADIUS) || isWall(x + RADIUS, y + RADIUS);
  }

  function hasLineOfSight(x0, y0, x1, y1) {
    const steps = 24;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isWall(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)) return false;
    }
    return true;
  }

  function createWorld(config) {
    const n = Math.max(2, Math.min(4, (config && config.players) | 0 || 4));
    const defaults = ["You", "Neon", "Pulse", "Volt"];
    const players = [];
    for (let i = 0; i < n; i++) {
      const sp = SPAWNS[i % SPAWNS.length];
      players.push({
        id: i,
        name: (config && config.names && config.names[i]) || defaults[i] || ("Player " + (i + 1)),
        x: sp.x, y: sp.y, a: sp.a,
        fireCd: 0, flashT: 0, respawnT: 0, spawnT: 0,
        score: 0, tagsTaken: 0
      });
    }
    return { tick: 0, timeLeft: MATCH_SEC, status: "play", players };
  }

  function predictPlayer(player, input, dt) {
    const p = { ...player };
    p.fireCd = Math.max(0, round3(p.fireCd - dt));
    p.flashT = Math.max(0, round3(p.flashT - dt));
    if (p.respawnT > 0) return p;

    const turn = Math.max(-1, Math.min(1, Number(input && input.turn) || 0));
    const fwd = Math.max(-1, Math.min(1, Number(input && input.fwd) || 0));
    p.a = round3(p.a + turn * TURN_SPD * dt);

    const vx = Math.cos(p.a) * fwd * MOVE_SPD;
    const vy = Math.sin(p.a) * fwd * MOVE_SPD;
    let nx = p.x + vx * dt;
    if (collides(nx, p.y)) nx = p.x;
    let ny = p.y + vy * dt;
    if (collides(nx, ny)) ny = p.y;
    p.x = round3(nx);
    p.y = round3(ny);

    if (input && input.fire && p.fireCd <= 0) {
      p.fireCd = FIRE_CD;
      p.flashT = 0.14;
    }
    return p;
  }

  function stepWorld(state, inputsBySeat, dt) {
    const stepDt = dt || DT;
    if (state.status !== "play") return state;
    state.tick += 1;
    state.timeLeft = Math.max(0, round3(state.timeLeft - stepDt));

    const fired = [];
    for (let i = 0; i < state.players.length; i++) {
      const p = state.players[i];
      if (p.respawnT > 0) {
        p.respawnT = Math.max(0, round3(p.respawnT - stepDt));
        if (p.respawnT <= 0) {                                         // come back at the spawn point farthest from everyone still in play, shielded
          const others = state.players.filter(o => o.id !== i && o.respawnT <= 0);
          let sp = SPAWNS[(i + state.tick) % SPAWNS.length], far = -1;
          for (let k = 0; k < SPAWNS.length; k++) {
            const c = SPAWNS[(i + state.tick + k) % SPAWNS.length], d = others.length ? Math.min(...others.map(o => Math.hypot(o.x - c.x, o.y - c.y))) : 0;
            if (d > far + 1e-9) { far = d; sp = c; }
          }
          p.x = sp.x; p.y = sp.y; p.a = sp.a; p.spawnT = SHIELD_SEC;
        }
        continue;
      }
      if (p.spawnT > 0) p.spawnT = Math.max(0, round3(p.spawnT - stepDt));
      const prevFlash = p.flashT;
      const inp = (inputsBySeat && inputsBySeat[i]) || { fwd: 0, turn: 0, fire: 0 };
      const nextP = predictPlayer(p, inp, stepDt);
      state.players[i] = nextP;
      if (prevFlash <= 0 && nextP.flashT > 0) { fired.push(i); nextP.spawnT = 0; }   // firing drops the spawn shield
    }

    // Generous horizontal laser-cone hit check (+/- 0.20 rad ~ 11.5 deg) with LOS wall check
    for (let f = 0; f < fired.length; f++) {
      const s = fired[f];
      const shooter = state.players[s];
      let bestTarget = null, bestDist = 99;
      for (let j = 0; j < state.players.length; j++) {
        if (j === s) continue;
        const tgt = state.players[j];
        if (tgt.respawnT > 0 || tgt.spawnT > 0) continue;
        const dx = tgt.x - shooter.x, dy = tgt.y - shooter.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 8.5) continue;
        let diff = Math.atan2(dy, dx) - shooter.a;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) <= 0.22 && dist < bestDist && hasLineOfSight(shooter.x, shooter.y, tgt.x, tgt.y)) {
          bestDist = dist;
          bestTarget = tgt;
        }
      }
      if (bestTarget) {
        shooter.score += 1;
        bestTarget.tagsTaken += 1;
        bestTarget.respawnT = RESPAWN_SEC;
      }
    }

    if (state.timeLeft <= 0) state.status = "over";
    return state;
  }

  function botInput(state, seat) {
    const p = state.players[seat];
    if (!p || p.respawnT > 0 || state.status !== "play") return { fwd: 0, turn: 0, fire: 0 };
    // Seek nearest active opponent
    let best = null, bestD = 99;
    for (let i = 0; i < state.players.length; i++) {
      if (i === seat || state.players[i].respawnT > 0 || state.players[i].spawnT > 0) continue;
      const d = Math.hypot(state.players[i].x - p.x, state.players[i].y - p.y);
      if (d < bestD) { bestD = d; best = state.players[i]; }
    }
    if (!best) return { fwd: 0.6, turn: 0.3, fire: 0 };

    const los = hasLineOfSight(p.x, p.y, best.x, best.y);
    let diff = Math.atan2(best.y - p.y, best.x - p.x) - p.a;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    const wallAhead = isWall(p.x + Math.cos(p.a) * 0.85, p.y + Math.sin(p.a) * 0.85);
    const turn = wallAhead ? 0.9 : Math.max(-1, Math.min(1, diff * 2.2));
    const fwd = wallAhead ? 0.1 : (bestD > 1.8 ? 0.85 : 0.2);
    const fire = (los && Math.abs(diff) < 0.20 && p.fireCd <= 0) ? 1 : 0;
    return { fwd, turn, fire };
  }

  function makeSnapshot(state, ackSeqs) {
    return {
      t: "snap",
      tick: state.tick,
      timeLeft: state.timeLeft,
      status: state.status,
      ack: (ackSeqs || []).slice(),
      players: state.players.map(p => ({ ...p }))
    };
  }

  return { TICK_HZ, DT, MAP, isWall, createWorld, predictPlayer, stepWorld, botInput, makeSnapshot };
});
