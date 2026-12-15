/* Torchkeep — pure 20 Hz deterministic co-op dungeon simulation (shared by server & client prediction) */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TorchkeepSim = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TICK_HZ = 20;
  const DT = 1 / TICK_HZ; // 0.05s
  const HERO_SPEED = 4.2;
  const HERO_RADIUS = 0.28;
  const DASH_MULT = 2.5;
  const DASH_DUR = 0.18;
  const DASH_CD = 1.2;
  const ATK_CD = 0.42;
  const ATK_RANGE = 1.65;
  const REVIVE_RANGE = 1.25;
  const REVIVE_TIME = 1.4;

  // 3 handcrafted 10x8 dungeon stages
  const STAGES = [
    {
      name: "Stage 1 · Outer Courtyard",
      hint: "Defeat the slimes and step on the rune plate to open the gate.",
      grid: [
        "##########",
        "#S..#...E#",
        "#S..#..M.#",
        "#........#",
        "#...##...#",
        "#..P..M..#",
        "#S..S....#",
        "##########"
      ]
    },
    {
      name: "Stage 2 · Twin-Plate Vault",
      hint: "Hold BOTH rune plates at once (your teammates will help!) to unlock the vault.",
      grid: [
        "##########",
        "#S.P..M.E#",
        "#S..##...#",
        "#...M....#",
        "#...##...#",
        "#S.P..M..#",
        "#S.......#",
        "##########"
      ]
    },
    {
      name: "Stage 3 · Ember Golem Sanctum",
      hint: "Dodge the Golem's crimson shockwave (Dash!) and defeat it to claim victory.",
      grid: [
        "##########",
        "#S......E#",
        "#S..M....#",
        "#.....B..#",
        "#........#",
        "#S..M....#",
        "#S.......#",
        "##########"
      ]
    }
  ];

  function parseStage(stageIdx) {
    const def = STAGES[stageIdx];
    const h = def.grid.length;
    const w = def.grid[0].length;
    const walls = [];
    const spawns = [];
    const plates = [];
    const enemies = [];
    let exit = { x: w - 2.5, y: 1.5 };
    let eid = 1;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const ch = def.grid[y][x];
        if (ch === "#") walls.push([x, y]);
        else if (ch === "S") spawns.push({ x: x + 0.5, y: y + 0.5 });
        else if (ch === "P") plates.push({ x: x + 0.5, y: y + 0.5, active: false });
        else if (ch === "E") exit = { x: x + 0.5, y: y + 0.5 };
        else if (ch === "M") {
          enemies.push({
            id: eid++, kind: "slime", x: x + 0.5, y: y + 0.5,
            hp: 3, maxHp: 3, cd: 0.6, hurtT: 0, waveT: 0, waveWarn: 0
          });
        } else if (ch === "B") {
          enemies.push({
            id: eid++, kind: "boss", x: x + 0.5, y: y + 0.5,
            hp: 12, maxHp: 12, cd: 1.4, hurtT: 0, waveT: 0, waveWarn: 0
          });
        }
      }
    }
    return { w, h, name: def.name, hint: def.hint, grid: def.grid, walls, spawns, plates, enemies, exit };
  }

  function isWall(grid, x, y) {
    const tx = Math.floor(x);
    const ty = Math.floor(y);
    if (ty < 0 || ty >= grid.length || tx < 0 || tx >= grid[0].length) return true;
    return grid[ty][tx] === "#";
  }

  function collidesWall(grid, x, y, r) {
    return (
      isWall(grid, x - r, y - r) ||
      isWall(grid, x + r, y - r) ||
      isWall(grid, x - r, y + r) ||
      isWall(grid, x + r, y + r)
    );
  }

  function moveWithSlide(grid, x, y, vx, vy, r, dt) {
    let nx = x + vx * dt;
    if (collidesWall(grid, nx, y, r)) nx = x;
    let ny = y + vy * dt;
    if (collidesWall(grid, nx, ny, r)) ny = y;
    return { x: round3(nx), y: round3(ny) };
  }

  function round3(n) {
    return Math.round(n * 1000) / 1000;
  }

  function normDir(dx, dy) {
    const x = Math.max(-1, Math.min(1, Number(dx) || 0));
    const y = Math.max(-1, Math.min(1, Number(dy) || 0));
    const len = Math.sqrt(x * x + y * y);
    if (len < 0.05) return { x: 0, y: 0 };
    if (len > 1) return { x: x / len, y: y / len };
    return { x, y };
  }

  function loadStageInto(state, stageIdx) {
    const parsed = parseStage(stageIdx);
    state.stage = stageIdx;
    state.stageName = parsed.name;
    state.stageHint = parsed.hint;
    state.w = parsed.w;
    state.h = parsed.h;
    state.grid = parsed.grid;
    state.plates = parsed.plates;
    state.enemies = parsed.enemies;
    state.exit = parsed.exit;
    state.doorOpen = false;
    state.stageClearT = 0;

    for (let i = 0; i < state.players.length; i++) {
      const sp = parsed.spawns[i % parsed.spawns.length];
      const p = state.players[i];
      p.x = sp.x;
      p.y = sp.y;
      p.hp = Math.max(2, p.maxHp);
      p.down = false;
      p.revive = 0;
      p.dashT = 0;
      p.dashCd = 0;
      p.atkCd = 0;
      p.slashT = 0;
      p.invulnT = 0.5;
    }
  }

  function createWorld(config) {
    const n = Math.max(1, Math.min(4, (config && config.players) | 0 || 4));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const defaults = ["You", "Ember", "Moss", "Azure"];
    const players = [];
    for (let i = 0; i < n; i++) {
      players.push({
        id: i,
        name: (rawNames[i] && String(rawNames[i]).trim()) || defaults[i] || ("Hero " + (i + 1)),
        x: 1.5, y: 1.5, fx: 1, fy: 0,
        hp: 4, maxHp: 4, down: false, revive: 0,
        atkCd: 0, slashT: 0, dashT: 0, dashCd: 0, invulnT: 0,
        kills: 0
      });
    }
    const state = {
      tick: 0,
      stage: 0,
      totalStages: STAGES.length,
      stageName: "",
      stageHint: "",
      w: 10, h: 8, grid: [],
      players,
      enemies: [],
      plates: [],
      exit: { x: 8.5, y: 1.5 },
      doorOpen: false,
      stageClearT: 0,
      status: "play" // "play" | "victory" | "defeat"
    };
    loadStageInto(state, 0);
    return state;
  }

  // Pure single-player step shared between authoritative server and client-side prediction
  function predictPlayer(player, input, grid, dt) {
    const p = { ...player };
    p.atkCd = Math.max(0, round3(p.atkCd - dt));
    p.slashT = Math.max(0, round3(p.slashT - dt));
    p.dashT = Math.max(0, round3(p.dashT - dt));
    p.dashCd = Math.max(0, round3(p.dashCd - dt));
    p.invulnT = Math.max(0, round3(p.invulnT - dt));

    if (p.down) return p;

    const dir = normDir(input && input.dx, input && input.dy);
    if (dir.x !== 0 || dir.y !== 0) {
      p.fx = round3(dir.x);
      p.fy = round3(dir.y);
    }

    if (input && input.dash && p.dashCd <= 0) {
      p.dashT = DASH_DUR;
      p.dashCd = DASH_CD;
      p.invulnT = Math.max(p.invulnT, DASH_DUR + 0.08);
    }

    if (input && input.atk && p.atkCd <= 0) {
      p.atkCd = ATK_CD;
      p.slashT = 0.18;
    }

    const mult = p.dashT > 0 ? DASH_MULT : 1;
    const vx = (p.dashT > 0 && dir.x === 0 && dir.y === 0 ? p.fx : dir.x) * HERO_SPEED * mult;
    const vy = (p.dashT > 0 && dir.x === 0 && dir.y === 0 ? p.fy : dir.y) * HERO_SPEED * mult;
    const pos = moveWithSlide(grid, p.x, p.y, vx, vy, HERO_RADIUS, dt);
    p.x = pos.x;
    p.y = pos.y;
    return p;
  }

  function stepWorld(state, inputsBySeat, dt) {
    const stepDt = dt || DT;
    if (state.status !== "play") return state;

    state.tick += 1;

    // 1. Update each player using the exact same predictPlayer function
    const justSlashed = [];
    for (let i = 0; i < state.players.length; i++) {
      const prevSlash = state.players[i].slashT;
      const inp = (inputsBySeat && inputsBySeat[i]) || { dx: 0, dy: 0, atk: 0, dash: 0 };
      const nextP = predictPlayer(state.players[i], inp, state.grid, stepDt);
      if (prevSlash <= 0 && nextP.slashT > 0) justSlashed.push(i);
      state.players[i] = nextP;
    }

    // 2. Resolve player sword attacks against enemies (generous PvE hitbox)
    for (let s = 0; s < justSlashed.length; s++) {
      const pi = justSlashed[s];
      const p = state.players[pi];
      for (let e = state.enemies.length - 1; e >= 0; e--) {
        const en = state.enemies[e];
        const dx = en.x - p.x;
        const dy = en.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= ATK_RANGE + (en.kind === "boss" ? 0.45 : 0.15)) {
          en.hp -= 1;
          en.hurtT = 0.16;
          if (dist > 0.05) {
            const kb = en.kind === "boss" ? 0.25 : 0.65;
            const pos = moveWithSlide(state.grid, en.x, en.y, (dx / dist) * kb / stepDt, (dy / dist) * kb / stepDt, 0.3, stepDt);
            en.x = pos.x;
            en.y = pos.y;
          }
          if (en.hp <= 0) {
            state.enemies.splice(e, 1);
            p.kills += 1;
          }
        }
      }
    }

    // 3. Co-op Revive circles
    for (let i = 0; i < state.players.length; i++) {
      const p = state.players[i];
      if (!p.down) continue;
      let helper = false;
      for (let j = 0; j < state.players.length; j++) {
        if (i === j || state.players[j].down) continue;
        const d = Math.hypot(state.players[j].x - p.x, state.players[j].y - p.y);
        if (d <= REVIVE_RANGE) { helper = true; break; }
      }
      if (helper) {
        p.revive = round3(p.revive + stepDt);
        if (p.revive >= REVIVE_TIME) {
          p.down = false;
          p.hp = 2;
          p.revive = 0;
          p.invulnT = 1.0;
        }
      } else {
        p.revive = Math.max(0, round3(p.revive - stepDt * 0.5));
      }
    }

    // 4. Update enemies (chase nearest living hero, boss shockwave)
    const living = state.players.filter(p => !p.down);
    if (living.length === 0) {
      state.status = "defeat";
      return state;
    }

    for (let e = 0; e < state.enemies.length; e++) {
      const en = state.enemies[e];
      en.hurtT = Math.max(0, round3(en.hurtT - stepDt));
      en.cd = Math.max(0, round3(en.cd - stepDt));
      en.waveT = Math.max(0, round3(en.waveT - stepDt));

      // Find nearest living player
      let target = living[0];
      let bestD = 999;
      for (let k = 0; k < living.length; k++) {
        const d = Math.hypot(living[k].x - en.x, living[k].y - en.y);
        if (d < bestD) { bestD = d; target = living[k]; }
      }

      if (en.kind === "boss") {
        // Boss cycles: chase -> telegraph shockwave (0.7s) -> release ring (radius 2.4)
        if (en.waveWarn > 0) {
          en.waveWarn = round3(en.waveWarn - stepDt);
          if (en.waveWarn <= 0) {
            en.waveT = 0.35;
            en.cd = 2.6;
            for (let k = 0; k < living.length; k++) {
              const p = living[k];
              if (p.invulnT <= 0 && Math.hypot(p.x - en.x, p.y - en.y) <= 2.35) {
                p.hp -= 1;
                p.invulnT = 0.9;
                if (p.hp <= 0) { p.hp = 0; p.down = true; }
              }
            }
          }
        } else if (en.cd <= 0 && bestD <= 3.2) {
          en.waveWarn = 0.75;
        } else if (bestD > 0.7) {
          const spd = 1.45;
          const pos = moveWithSlide(state.grid, en.x, en.y, ((target.x - en.x) / bestD) * spd, ((target.y - en.y) / bestD) * spd, 0.36, stepDt);
          en.x = pos.x;
          en.y = pos.y;
        }
      } else {
        // Slime chases slowly and bumps
        if (bestD > 0.45) {
          const spd = 1.65;
          const pos = moveWithSlide(state.grid, en.x, en.y, ((target.x - en.x) / bestD) * spd, ((target.y - en.y) / bestD) * spd, 0.25, stepDt);
          en.x = pos.x;
          en.y = pos.y;
        }
        if (bestD <= 0.62 && en.cd <= 0 && target.invulnT <= 0) {
          target.hp -= 1;
          target.invulnT = 0.9;
          en.cd = 1.1;
          if (target.hp <= 0) { target.hp = 0; target.down = true; }
        }
      }
    }

    // 5. Pressure plates & Exit Portal logic
    let allPlates = true;
    for (let i = 0; i < state.plates.length; i++) {
      const pl = state.plates[i];
      pl.active = living.some(p => Math.hypot(p.x - pl.x, p.y - pl.y) <= 0.62);
      if (!pl.active) allPlates = false;
    }

    const bossAlive = state.enemies.some(e => e.kind === "boss");
    if (state.stage === 0) {
      state.doorOpen = state.doorOpen || (allPlates && state.enemies.length === 0);
    } else if (state.stage === 1) {
      state.doorOpen = state.doorOpen || allPlates;
    } else {
      state.doorOpen = state.doorOpen || !bossAlive;
    }

    if (state.doorOpen) {
      const reached = living.some(p => Math.hypot(p.x - state.exit.x, p.y - state.exit.y) <= 0.65);
      if (reached) {
        if (state.stage + 1 >= state.totalStages) {
          state.status = "victory";
        } else {
          loadStageInto(state, state.stage + 1);
        }
      }
    }

    return state;
  }

  function botInput(state, seat) {
    const p = state.players[seat];
    if (!p || p.down || state.status !== "play") return { dx: 0, dy: 0, atk: 0, dash: 0 };

    // 1. Dodge boss shockwave if warning is about to pop
    for (let e = 0; e < state.enemies.length; e++) {
      const en = state.enemies[e];
      if (en.kind === "boss" && en.waveWarn > 0 && en.waveWarn < 0.35) {
        const d = Math.hypot(p.x - en.x, p.y - en.y);
        if (d < 2.5) {
          return { dx: (p.x - en.x) / (d || 1), dy: (p.y - en.y) / (d || 1), atk: 0, dash: 1 };
        }
      }
    }

    // 2. Revive downed teammate
    const downed = state.players.find(o => o.down);
    if (downed) {
      const dx = downed.x - p.x, dy = downed.y - p.y;
      return { dx, dy, atk: 0, dash: 0 };
    }

    // 3. If door is open, head to exit portal
    if (state.doorOpen) {
      return { dx: state.exit.x - p.x, dy: state.exit.y - p.y, atk: 0, dash: 0 };
    }

    // 4. Stand on an unoccupied pressure plate if plates are needed
    if (state.plates.length > 0) {
      const plateIdx = (seat - 1) % state.plates.length;
      const myPlate = state.plates[plateIdx >= 0 ? plateIdx : 0];
      if (myPlate && (state.stage === 1 || state.enemies.length === 0)) {
        const d = Math.hypot(myPlate.x - p.x, myPlate.y - p.y);
        if (d > 0.25) return { dx: myPlate.x - p.x, dy: myPlate.y - p.y, atk: 0, dash: 0 };
        return { dx: 0, dy: 0, atk: state.enemies.length > 0 ? 1 : 0, dash: 0 };
      }
    }

    // 5. Chase and slash nearest enemy
    if (state.enemies.length > 0) {
      let best = state.enemies[0], bestD = 999;
      for (let e = 0; e < state.enemies.length; e++) {
        const d = Math.hypot(state.enemies[e].x - p.x, state.enemies[e].y - p.y);
        if (d < bestD) { bestD = d; best = state.enemies[e]; }
      }
      const dx = best.x - p.x, dy = best.y - p.y;
      return { dx: bestD > 0.9 ? dx : 0, dy: bestD > 0.9 ? dy : 0, atk: bestD <= ATK_RANGE ? 1 : 0, dash: 0 };
    }

    return { dx: 0, dy: 0, atk: 0, dash: 0 };
  }

  function makeSnapshot(state, ackSeqs) {
    return {
      t: "snap",
      tick: state.tick,
      stage: state.stage,
      stageName: state.stageName,
      stageHint: state.stageHint,
      doorOpen: state.doorOpen,
      status: state.status,
      ack: (ackSeqs || []).slice(),
      plates: state.plates.map(pl => ({ x: pl.x, y: pl.y, active: pl.active })),
      exit: { x: state.exit.x, y: state.exit.y },
      players: state.players.map(p => ({
        id: p.id, name: p.name, x: p.x, y: p.y, fx: p.fx, fy: p.fy,
        hp: p.hp, maxHp: p.maxHp, down: p.down, revive: p.revive,
        atkCd: p.atkCd, slashT: p.slashT, dashT: p.dashT, dashCd: p.dashCd, invulnT: p.invulnT,
        kills: p.kills
      })),
      enemies: state.enemies.map(e => ({
        id: e.id, kind: e.kind, x: e.x, y: e.y, hp: e.hp, maxHp: e.maxHp,
        hurtT: e.hurtT, waveWarn: e.waveWarn, waveT: e.waveT
      }))
    };
  }

  return {
    TICK_HZ,
    DT,
    STAGES,
    createWorld,
    stepWorld,
    predictPlayer,
    botInput,
    makeSnapshot
  };
});
