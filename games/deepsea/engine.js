/* Deep Sea Greed: rules engine. Contract: games/deepsea/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Shared oxygen push-your-luck submarine expedition:
     - 24 ruins in 4 depth tiers (values 0-3, 4-7, 8-11, 12-15), face-down until banked at diveEnd.
     - Start of each turn: shared oxygen drops by active diver's carried treasure count.
     - Diver chooses Keep Diving or Turn Back (irreversible for the dive), rolls two 1-3 dice
       minus carried count (min 0 steps), skipping occupied tiles.
     - Safe divers bank carried treasure values at diveEnd; drowned divers drop carried treasure
       at the end of the path; empty tiles collapse before the next dive. */
(function (root) {
"use strict";

const TIER_VALUES = {
  1: [0, 1, 1, 2, 2, 3],
  2: [4, 5, 5, 6, 6, 7],
  3: [8, 9, 9, 10, 10, 11],
  4: [12, 13, 13, 14, 14, 15]
};

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function buildInitialPath(rng) {
  const path = [];
  for (let tier = 1; tier <= 4; tier++) {
    const vals = shuffle(TIER_VALUES[tier], rng);
    for (const value of vals) {
      path.push({ tier, items: [{ tier, value }] });
    }
  }
  return path;
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(2, Math.min(6, (config && config.players) | 0 || 2));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Diver " + (i + 1)));
  const o = Object.assign({ dives: 3, maxOxygen: 25 }, config && config.options);
  const totalDives = Math.max(1, Math.min(5, Number(o.dives) || 3));
  const maxOxygen = Math.max(10, Math.min(40, Number(o.maxOxygen) || 25));

  return {
    n,
    names,
    options: { dives: totalDives, maxOxygen },
    phase: "choose",
    dive: 1,
    totalDives,
    oxygen: maxOxygen,
    maxOxygen,
    turn: 0,
    path: buildInitialPath(rng),
    divers: Array.from({ length: n }, () => ({
      pos: 0,
      returning: false,
      safe: false,
      carried: [],
      banked: 0
    })),
    lastRoll: null,
    lastSummary: null,
    winner: null
  };
}

function view(s, p) {
  const diverAt = new Map();
  s.divers.forEach((d, idx) => {
    if (!d.safe && d.pos > 0) diverAt.set(d.pos, idx);
  });

  const v = {
    phase: s.phase,
    dive: s.dive,
    totalDives: s.totalDives,
    oxygen: s.oxygen,
    maxOxygen: s.maxOxygen,
    turn: s.turn,
    me: typeof p === "number" ? p : null,
    path: s.path.map((tile, i) => ({
      index: i + 1,
      tier: tile.tier,
      hasTreasure: tile.items.length > 0,
      stackCount: tile.items.length,
      diver: diverAt.has(i + 1) ? diverAt.get(i + 1) : null
    })),
    divers: s.divers.map(d => ({
      pos: d.pos,
      returning: d.returning,
      safe: d.safe,
      carryingCount: d.carried.length,
      carryingTiers: d.carried.map(c => c.tier),
      banked: d.banked
    }))
  };
  if (s.lastRoll) {
    v.lastRoll = { dice: s.lastRoll.dice.slice(), penalty: s.lastRoll.penalty, steps: s.lastRoll.steps };
  }
  if (s.lastSummary && (s.phase === "diveEnd" || s.phase === "over")) {
    v.lastSummary = {
      reason: s.lastSummary.reason,
      safeDivers: s.lastSummary.safeDivers.slice(),
      drownedDivers: s.lastSummary.drownedDivers.slice(),
      gained: s.lastSummary.gained.slice()
    };
  }
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "diveEnd") return [0];
  return [s.turn];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "diveEnd") return p === 0 ? [{ type: "nextDive" }] : [];
  if (p !== s.turn) return [];
  const d = s.divers[p];
  if (s.phase === "choose") {
    if (d.returning) return [{ type: "roll", turnBack: true }];
    if (d.pos === 0) return [{ type: "roll", turnBack: false }];
    return [{ type: "roll", turnBack: false }, { type: "roll", turnBack: true }];
  }
  if (s.phase === "action") {
    const tile = s.path[d.pos - 1];
    const out = [{ type: "tileAction", action: "leave" }];
    if (tile && tile.items.length > 0) out.push({ type: "tileAction", action: "take" });
    else if (tile && tile.items.length === 0 && d.carried.length > 0) out.push({ type: "tileAction", action: "drop" });
    return out;
  }
  return [];
}

function cloneDivers(divers) {
  return divers.map(d => ({
    pos: d.pos,
    returning: d.returning,
    safe: d.safe,
    carried: d.carried.map(c => ({ tier: c.tier, items: c.items.map(it => ({ tier: it.tier, value: it.value })) })),
    banked: d.banked
  }));
}

function clonePath(path) {
  return path.map(t => ({
    tier: t.tier,
    items: t.items.map(it => ({ tier: it.tier, value: it.value }))
  }));
}

function nextActiveTurn(divers, cur) {
  for (let step = 1; step <= divers.length; step++) {
    const idx = (cur + step) % divers.length;
    if (!divers[idx].safe) return idx;
  }
  return cur;
}

function finishDive(ns, reason, events) {
  const safeDivers = [];
  const drownedDivers = [];
  const gained = Array(ns.n).fill(0);
  const droppedItems = [];

  ns.divers.forEach((d, idx) => {
    if (d.safe) {
      safeDivers.push(idx);
      let sum = 0;
      for (const bundle of d.carried) {
        for (const it of bundle.items) sum += it.value;
      }
      gained[idx] = sum;
      d.banked += sum;
      d.carried = [];
    } else {
      drownedDivers.push(idx);
      for (const bundle of d.carried) {
        for (const it of bundle.items) droppedItems.push(it);
      }
    }
  });

  // Remove empty tiles and append dropped treasure stacks (up to 3 items per stack) at the bottom
  const remaining = ns.path.filter(t => t.items.length > 0);
  for (let i = 0; i < droppedItems.length; i += 3) {
    const chunk = droppedItems.slice(i, i + 3);
    const maxTier = Math.max(...chunk.map(it => it.tier));
    remaining.push({ tier: maxTier, items: chunk });
  }
  ns.path = remaining;
  ns.lastSummary = { reason, safeDivers, drownedDivers, gained };
  events.push({ type: "diveEnded", reason, gained: gained.slice() });

  if (ns.dive >= ns.totalDives || ns.path.length === 0) {
    ns.phase = "over";
    let best = 0;
    for (let i = 1; i < ns.n; i++) {
      if (ns.divers[i].banked > ns.divers[best].banked) best = i;
    }
    ns.winner = best;
  } else {
    ns.phase = "diveEnd";
    ns.turn = 0;
  }
  return { state: ns, events };
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The expedition is already complete.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "roll") {
    if (s.phase !== "choose") throw new Error("Resolve your current tile before rolling again.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    const curD = s.divers[p];
    if (curD.returning && a.turnBack === false) throw new Error("Once you turn back, you cannot dive deeper this round.");
    if (curD.pos === 0 && a.turnBack === true) throw new Error("You are at the submarine — dive down first.");

    const ns = Object.assign({}, s, {
      path: clonePath(s.path),
      divers: cloneDivers(s.divers)
    });
    const d = ns.divers[p];
    const events = [];

    // 1. Drain shared oxygen by carried count
    const drain = d.carried.length;
    if (drain > 0) {
      ns.oxygen = Math.max(0, ns.oxygen - drain);
      events.push({ type: "oxygenDrained", amount: drain, remaining: ns.oxygen });
    }

    // 2. Apply direction
    if (a.turnBack) d.returning = true;

    // 3. Roll two 1-3 depth dice
    const d1 = 1 + Math.floor(rng() * 3);
    const d2 = 1 + Math.floor(rng() * 3);
    const penalty = d.carried.length;
    const steps = Math.max(0, d1 + d2 - penalty);

    const occupied = new Set();
    ns.divers.forEach((other, idx) => {
      if (idx !== p && !other.safe && other.pos > 0) occupied.add(other.pos);
    });

    let pos = d.pos;
    if (d.returning) {
      let moved = 0;
      while (moved < steps && pos > 0) {
        pos--;
        if (pos === 0 || !occupied.has(pos)) moved++;
      }
    } else {
      let moved = 0;
      const maxPos = ns.path.length;
      while (moved < steps && pos < maxPos) {
        pos++;
        if (!occupied.has(pos)) moved++;
      }
      // If we ended on an occupied tile at the very bottom, step back to nearest free tile
      while (pos > 0 && occupied.has(pos)) pos--;
      // Reached the end of the trench: automatically turn back for next turn
      if (pos >= maxPos && maxPos > 0) d.returning = true;
    }

    d.pos = pos;
    ns.lastRoll = { dice: [d1, d2], penalty, steps };
    events.push({ type: "diverRolled", player: p, dice: [d1, d2], penalty, steps, pos });

    if (d.returning && pos === 0) {
      d.safe = true;
      events.push({ type: "diverReturned", player: p });
      const allSafe = ns.divers.every(x => x.safe);
      if (allSafe) return finishDive(ns, "All divers safely returned to the submarine!", events);
      if (ns.oxygen <= 0) return finishDive(ns, "Oxygen tank depleted!", events);
      ns.turn = nextActiveTurn(ns.divers, p);
      ns.phase = "choose";
      return { state: ns, events };
    }

    if (pos === 0) {
      // Edge case: stuck at sub with 0 steps (shouldn't happen since carry=0 at sub)
      if (ns.oxygen <= 0) return finishDive(ns, "Oxygen tank depleted!", events);
      ns.turn = nextActiveTurn(ns.divers, p);
      ns.phase = "choose";
      return { state: ns, events };
    }

    ns.phase = "action";
    return { state: ns, events };
  }

  if (a.type === "tileAction") {
    if (s.phase !== "action") throw new Error("Roll the depth dice first.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn.");
    if (!["take", "leave", "drop"].includes(a.action)) throw new Error("Choose take, leave, or drop.");

    const ns = Object.assign({}, s, {
      path: clonePath(s.path),
      divers: cloneDivers(s.divers)
    });
    const d = ns.divers[p];
    const tile = ns.path[d.pos - 1];
    const events = [];

    if (a.action === "take") {
      if (!tile || tile.items.length === 0) throw new Error("There is no treasure on this tile.");
      d.carried.push({ tier: tile.tier, items: tile.items });
      tile.items = [];
      events.push({ type: "treasureTaken", player: p, tier: tile.tier });
    } else if (a.action === "drop") {
      if (!tile || tile.items.length > 0) throw new Error("You can only drop treasure onto an empty ruin.");
      if (d.carried.length === 0) throw new Error("You are not carrying any treasure to drop.");
      // Drop the lowest-tier bundle to lighten load
      let dropIdx = 0;
      for (let i = 1; i < d.carried.length; i++) {
        if (d.carried[i].tier < d.carried[dropIdx].tier) dropIdx = i;
      }
      const [bundle] = d.carried.splice(dropIdx, 1);
      tile.items = bundle.items;
      tile.tier = bundle.tier;
      events.push({ type: "treasureDropped", player: p });
    }

    if (ns.oxygen <= 0) {
      return finishDive(ns, "Oxygen tank depleted!", events);
    }
    ns.turn = nextActiveTurn(ns.divers, p);
    ns.phase = "choose";
    return { state: ns, events };
  }

  if (a.type === "nextDive") {
    if (s.phase !== "diveEnd") throw new Error("Finish the current dive first.");
    const nextDiveNum = s.dive + 1;
    const ns = Object.assign({}, s, {
      phase: "choose",
      dive: nextDiveNum,
      oxygen: s.maxOxygen,
      turn: (nextDiveNum - 1) % s.n,
      divers: s.divers.map(d => ({
        pos: 0,
        returning: false,
        safe: false,
        carried: [],
        banked: d.banked
      })),
      lastRoll: null,
      lastSummary: null
    });
    return { state: ns, events: [] };
  }

  throw new Error("Unknown action for Deep Sea Greed.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "diveEnd") return { type: "nextDive" };
  if (p !== s.turn) return null;
  if (s.phase === "choose") {
    const d = s.divers[p];
    return { type: "roll", turnBack: d.returning || (d.pos > 0 && s.oxygen <= 10) };
  }
  if (s.phase === "action") return { type: "tileAction", action: "leave" };
  return null;
}

/* ---------------- computer players ----------------
   Three distinct push-your-luck strategies using only public `view`:
   - easy: greedy and reckless — grabs shallow Tier 1 relics immediately and waits too long
     to turn back, frequently running out of shared oxygen.
   - medium: balanced heuristic — avoids overloading (>2), turns back around mid oxygen.
   - hard: oxygen-budget planner — skips low-value Tier 1 early to move fast to Tier 2-4,
     calculates turns needed to reach the submarine vs. table oxygen drain rate, turns back
     in time to bank safely, and drops a cheap Tier 1 relic if overloaded in low oxygen. */
function estimateO2ToReturn(v, me, extraCarry) {
  const d = v.divers[me];
  const myCarry = d.carryingCount + extraCarry;
  const avgStep = Math.max(0.6, 4.0 - myCarry);
  const turnsHome = Math.ceil(d.pos / avgStep);
  const tableDrainPerRound = v.divers.reduce((acc, x, i) => {
    if (x.safe) return acc;
    return acc + x.carryingCount + (i === me ? extraCarry : 0);
  }, 0);
  return turnsHome * Math.max(1, tableDrainPerRound);
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "diveEnd") return { type: "nextDive" };
  const me = v.turn;
  const d = v.divers[me];
  const tile = v.path.find(t => t.index === d.pos);

  if (v.phase === "choose") {
    if (d.returning) return { type: "roll", turnBack: true };
    if (d.pos === 0) return { type: "roll", turnBack: false };

    if (level === "easy") {
      // Reckless: rarely turns back until oxygen is critically low
      const turnBack = (v.oxygen <= 5 && d.carryingCount > 0) || (d.pos >= v.path.length - 1);
      return { type: "roll", turnBack };
    }
    if (level === "medium") {
      const turnBack = (d.carryingCount >= 2 && v.oxygen <= 15) ||
        (d.carryingCount >= 1 && v.oxygen <= 11) ||
        d.pos >= Math.max(8, Math.floor(v.path.length * 0.65));
      return { type: "roll", turnBack };
    }
    // hard: oxygen-budget return check
    const o2Need = estimateO2ToReturn(v, me, 0);
    const hasLoot = d.carryingCount > 0;
    const mustTurn = hasLoot && (v.oxygen <= o2Need + 3 || d.carryingCount >= 3 || d.pos >= v.path.length - 1);
    const deepEnough = hasLoot && d.carryingTiers.some(t => t >= 3) && v.oxygen <= o2Need + 6;
    return { type: "roll", turnBack: mustTurn || deepEnough };
  }

  if (v.phase === "action") {
    const hasTreasure = tile && tile.hasTreasure;
    if (level === "easy") {
      if (hasTreasure && d.carryingCount < 4 && rng() < 0.85) return { type: "tileAction", action: "take" };
      return { type: "tileAction", action: "leave" };
    }
    if (level === "medium") {
      if (hasTreasure) {
        if (d.carryingCount === 0 && (tile.tier >= 2 || d.returning)) return { type: "tileAction", action: "take" };
        if (d.carryingCount < 2 && tile.tier >= 2 && v.oxygen > 12) return { type: "tileAction", action: "take" };
        if (d.carryingCount === 0 && v.oxygen <= 14) return { type: "tileAction", action: "take" };
      }
      return { type: "tileAction", action: "leave" };
    }
    // hard: value-per-weight + oxygen safety check
    if (hasTreasure) {
      const o2After = estimateO2ToReturn(v, me, 1);
      const canSurvive = v.oxygen >= o2After + 2;
      if (canSurvive && d.carryingCount < 3) {
        // On the way down, skip Tier 1 unless path is short or dive is late
        if (!d.returning && tile.tier === 1 && v.oxygen > 16 && v.path.length > 10) {
          return { type: "tileAction", action: "leave" };
        }
        // Take Tier 2+ or any treasure on the way back if safe
        if (tile.tier >= 2 || d.returning || tile.stackCount > 1) {
          return { type: "tileAction", action: "take" };
        }
      }
      return { type: "tileAction", action: "leave" };
    }
    // Empty tile: drop a Tier 1 relic if overloaded and oxygen is tight
    if (d.carryingCount >= 2 && d.carryingTiers.includes(1)) {
      const o2Now = estimateO2ToReturn(v, me, 0);
      if (v.oxygen < o2Now + 1) return { type: "tileAction", action: "drop" };
    }
    return { type: "tileAction", action: "leave" };
  }

  return null;
}

/* ---------- the ending's small prizes and the pause that moves on by itself (docs/game-contract.md, "Room extras") ----------
   The counters live beside the game in state.stats and never go into a view. A game saved before they existed starts them at nothing. */
function counted(s0, p, a, rng) {
  const r = act(s0, p, a, rng), stats = Array.from({ length: s0.n }, (_, i) => Object.assign({}, (s0.stats || [])[i]));
  const add = (i, k, x) => { if (stats[i]) stats[i][k] = (stats[i][k] || 0) + (x == null ? 1 : x); };
  const most = (i, k, x) => { if (stats[i] && x > (stats[i][k] || 0)) stats[i][k] = x; };
  tally(s0, r.state, p, a, r.events || [], stats, add, most);
  return { state: Object.assign({}, r.state, { stats }), events: r.events };
}
function prizes(s) {
  const st = s.stats || [], out = [];
  return { out, top(key, least, title, detail) { const m = Math.max(0, ...st.map(x => x[key] || 0)); if (m >= least) st.forEach((x, i) => { if ((x[key] || 0) === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); } };
}
function tally(s0, s, p, a, ev, st, add, most) {
  ev.forEach(e => {
    if (e.type === "treasureTaken") add(e.player, "taken");
    if (e.type === "treasureDropped") add(e.player, "dropped");
    if (e.type === "diveEnded") e.gained.forEach((g, i) => { most(i, "haul", g); if ((s.lastSummary.drownedDivers || []).includes(i)) add(i, "drowned"); else add(i, "home"); });
  });
}
function awards(s) {
  const z = prizes(s);
  z.top("haul", 8, "Best dive", "Brought up {n} points in one dive");
  z.top("home", 3, "Always makes it", "Got back to the sub {n} times out of 3");
  z.top("taken", 4, "Magpie", "Picked up {n} treasures");
  z.top("dropped", 2, "Travels light", "Put {n} treasures back");
  z.top("drowned", 2, "Just one more", "Ran out of air {n} times");
  return z.out;
}
const autoNext = s => (s.phase === "diveEnd" ? { key: "dive" + s.dive, seat: 0, action: { type: "nextDive" }, after: 2000 } : null);

const GameEngine = {
  id: "deepsea",
  minPlayers: 2,
  maxPlayers: 6,
  newGame,
  view,
  actions,
  act: counted,
  awards,
  autoNext,
  isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.divers.map(d => d.banked);                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn,
  autoplay,
  onlineOptions: ["dives", "maxOxygen"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
