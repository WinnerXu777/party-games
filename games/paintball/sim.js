/* Paintball Peek — 20 Hz Server-Authoritative cover-to-cover paintball duel sim */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PaintballSim = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TICK_HZ = 20;
  const DT = 1 / TICK_HZ;
  const MATCH_SEC = 60;
  const MAX_AMMO = 6;
  const RELOAD_RATE = 2.8; // balls/sec while ducking
  const FIRE_CD = 0.32;
  const BALL_FLIGHT_SEC = 0.55; // slow visible paintball so 100-180ms Wi-Fi feels fair!

  function round3(n) { return Math.round(n * 1000) / 1000; }

  function createWorld(config) {
    const n = Math.max(2, Math.min(6, (config && config.players) | 0 || 4));
    const defaults = ["You", "Cobalt", "Lime", "Coral", "Gold", "Violet"];
    const names = (config && config.names) || defaults;
    const players = [];
    for (let i = 0; i < n; i++) {
      players.push({
        id: i,
        name: names[i] || defaults[i] || ("Player " + (i + 1)),
        peeking: false,   // true = popped up (can shoot & be hit), false = ducked (safe + reloading)
        ammo: MAX_AMMO,
        fireCd: 0,
        stunT: 0,         // brief splatter stun when tagged
        score: 0,
        hitsTaken: 0,
        streak: 0
      });
    }
    return {
      tick: 0,
      timeLeft: MATCH_SEC,
      status: "play", // "play" | "over"
      players,
      balls: [],      // { id, from, to, prog: 0..1, hit: false }
      splats: [],     // { seat, from, ttl }
      nextBallId: 1
    };
  }

  function predictPlayer(player, input, dt) {
    const p = { ...player };
    p.fireCd = Math.max(0, round3(p.fireCd - dt));
    p.stunT = Math.max(0, round3(p.stunT - dt));
    if (p.stunT > 0) {
      p.peeking = false;
      return p;
    }
    p.peeking = !(input && input.duck);
    if (!p.peeking) {
      p.ammo = Math.min(MAX_AMMO, round3(p.ammo + RELOAD_RATE * dt));
    } else if (input && input.fire >= 0 && input.fire !== p.id && p.fireCd <= 0 && p.ammo >= 1) {
      p.ammo = round3(p.ammo - 1);
      p.fireCd = FIRE_CD;
    }
    return p;
  }

  function stepWorld(state, inputsBySeat, dt) {
    const stepDt = dt || DT;
    if (state.status !== "play") return state;
    state.tick += 1;
    state.timeLeft = Math.max(0, round3(state.timeLeft - stepDt));

    // 1. Step each player & spawn paintballs
    for (let i = 0; i < state.players.length; i++) {
      const prevAmmo = state.players[i].ammo;
      const inp = (inputsBySeat && inputsBySeat[i]) || { duck: true, fire: -1 };
      const nextP = predictPlayer(state.players[i], inp, stepDt);
      state.players[i] = nextP;

      if (nextP.ammo < prevAmmo && inp.fire >= 0 && inp.fire < state.players.length && inp.fire !== i) {
        state.balls.push({
          id: state.nextBallId++,
          from: i,
          to: inp.fire,
          prog: 0
        });
      }
    }

    // 2. Advance flying paintballs & check hits on arrival
    for (let b = state.balls.length - 1; b >= 0; b--) {
      const ball = state.balls[b];
      ball.prog = round3(ball.prog + stepDt / BALL_FLIGHT_SEC);
      if (ball.prog >= 1) {
        const target = state.players[ball.to];
        const shooter = state.players[ball.from];
        if (target && target.peeking && target.stunT <= 0) {
          target.stunT = 1.4;
          target.peeking = false;
          target.hitsTaken += 1;
          target.streak = 0;
          if (shooter) {
            shooter.streak += 1;
            shooter.score += 1 + (shooter.streak >= 3 ? 1 : 0);
          }
          state.splats.push({ seat: ball.to, from: ball.from, ttl: 0.7 });
        }
        state.balls.splice(b, 1);
      }
    }

    // 3. Decay splatter effects
    for (let s = state.splats.length - 1; s >= 0; s--) {
      state.splats[s].ttl = round3(state.splats[s].ttl - stepDt);
      if (state.splats[s].ttl <= 0) state.splats.splice(s, 1);
    }

    if (state.timeLeft <= 0) state.status = "over";
    return state;
  }

  function botInput(state, seat, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const p = state.players[seat];
    if (!p || p.stunT > 0 || state.status !== "play") return { duck: true, fire: -1 };

    // Duck from an incoming paintball only if this bot spots it: about 55% of balls, each at its own reaction point
    // (fixed per ball and seat, so a replay agrees). A well-timed shot lands the rest of the time.
    const spot = id => { let h = (id * 2654435761 + seat * 40503) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return (h >>> 0) / 4294967296; };
    const danger = state.balls.some(b => { if (b.to !== seat) return false; const r = spot(b.id); return r < 0.55 && b.prog > 0.45 + r * 0.6; });
    if (danger || p.ammo < 1) return { duck: true, fire: -1 };

    // Find peeking rivals
    const peekingRivals = state.players.filter(o => o.id !== seat && o.peeking && o.stunT <= 0);
    if (peekingRivals.length > 0 && p.fireCd <= 0 && rand() < 0.22) {
      const tgt = peekingRivals[Math.floor(rand() * peekingRivals.length)];
      return { duck: false, fire: tgt.id };
    }
    // Rhythmically peek and duck
    const cycle = (state.tick + seat * 17) % 50;
    return { duck: cycle > 24, fire: -1 };
  }

  function makeSnapshot(state, ackSeqs) {
    return {
      t: "snap",
      tick: state.tick,
      timeLeft: state.timeLeft,
      status: state.status,
      ack: (ackSeqs || []).slice(),
      players: state.players.map(p => ({ ...p })),
      balls: state.balls.map(b => ({ ...b })),
      splats: state.splats.map(s => ({ ...s }))
    };
  }

  return { TICK_HZ, DT, MAX_AMMO, createWorld, predictPlayer, stepWorld, botInput, makeSnapshot };
});
