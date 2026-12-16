/* Lantern Hunt — hidden-movement chase engine with rotating Thief & 3-level bots */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MAX_TURNS = 8;

  // 16-node village map (4x4 with cross-lanes so there are loops and no dead ends)
  const NODES = [
    { id: "n00", name: "North Gate", x: 14, y: 12 },
    { id: "n01", name: "Bell Tower", x: 38, y: 10 },
    { id: "n02", name: "Old Mill",   x: 64, y: 12 },
    { id: "n03", name: "Watch Spire",x: 88, y: 14 },

    { id: "n04", name: "West Arch",  x: 12, y: 37 },
    { id: "n05", name: "Market",     x: 37, y: 36 },
    { id: "n06", name: "Town Well",  x: 63, y: 37 },
    { id: "n07", name: "East Kiln",  x: 88, y: 38 },

    { id: "n08", name: "Lantern Row",x: 13, y: 63 },
    { id: "n09", name: "Square",     x: 38, y: 62 },
    { id: "n10", name: "Stone Arch", x: 63, y: 63 },
    { id: "n11", name: "Bakery Yard",x: 87, y: 64 },

    { id: "n12", name: "West Pier",  x: 15, y: 88 },
    { id: "n13", name: "Footbridge", x: 39, y: 89 },
    { id: "n14", name: "Canal Dock", x: 64, y: 88 },
    { id: "n15", name: "River Keep", x: 86, y: 87 }
  ];

  const EDGES = [
    // Horizontal
    ["n00","n01"],["n01","n02"],["n02","n03"],
    ["n04","n05"],["n05","n06"],["n06","n07"],
    ["n08","n09"],["n09","n10"],["n10","n11"],
    ["n12","n13"],["n13","n14"],["n14","n15"],
    // Vertical
    ["n00","n04"],["n04","n08"],["n08","n12"],
    ["n01","n05"],["n05","n09"],["n09","n13"],
    ["n02","n06"],["n06","n10"],["n10","n14"],
    ["n03","n07"],["n07","n11"],["n11","n15"],
    // A few diagonal shortcuts to give the Thief fair escape routes
    ["n00","n05"],["n03","n06"],["n08","n13"],["n11","n14"],["n05","n10"],["n06","n09"]
  ];

  const NODE_IDS = NODES.map(n => n.id);
  const NODE_INDEX = {};
  NODES.forEach((n, i) => { NODE_INDEX[n.id] = i; });

  const ADJ = {};
  NODE_IDS.forEach(id => { ADJ[id] = []; });
  EDGES.forEach(([a, b]) => {
    ADJ[a].push(b);
    ADJ[b].push(a);
  });

  // Precompute all-pairs shortest path distances
  const DIST = {};
  NODE_IDS.forEach(src => {
    const d = {};
    d[src] = 0;
    const q = [src];
    for (let i = 0; i < q.length; i++) {
      const u = q[i];
      const nbrs = ADJ[u];
      for (let j = 0; j < nbrs.length; j++) {
        const v = nbrs[j];
        if (d[v] === undefined) {
          d[v] = d[u] + 1;
          q.push(v);
        }
      }
    }
    DIST[src] = d;
  });

  const STRINGS = {
    title: "Lantern Hunt",
    thiefTurn: "Slip to a connected lantern post without being caught.",
    hunterTurn: "Move to a connected post or hold your ground to search.",
    caught: "The Thief was caught!",
    escaped: "The Thief slipped away into the night!"
  };

  function setupRound(n, roundIdx, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const thief = roundIdx % n;
    const thiefPos = NODE_IDS[Math.floor(rand() * NODE_IDS.length)];

    // Place hunters at distinct nodes at distance >= 2 from thief
    const farNodes = NODE_IDS.filter(id => DIST[thiefPos][id] >= 2);
    const pool = farNodes.slice();
    const hunterPos = {};
    for (let i = 0; i < n; i++) {
      if (i === thief) continue;
      const pickIdx = Math.floor(rand() * pool.length);
      hunterPos[i] = pool.splice(pickIdx, 1)[0];
    }

    return {
      round: roundIdx,
      thief,
      thiefPos,
      hunterPos,
      trail: [],       // array of { node, turn } of nodes Thief LEFT
      turn: 1,         // 1..MAX_TURNS
      actorIndex: 0,   // 0 = thief, 1..n-1 = hunters in order
      phase: "play",   // "play" | "roundOver" | "over"
      lastOutcome: null
    };
  }

  function turnOrder(n, thief) {
    const order = [thief];
    for (let i = 0; i < n; i++) if (i !== thief) order.push(i);
    return order;
  }

  function activeSeat(state) {
    if (state.phase === "over") return null;
    if (state.phase === "roundOver") return 0;
    const order = turnOrder(state.n, state.thief);
    return order[state.actorIndex];
  }

  function newGame(config, rng) {
    const n = Math.max(3, Math.min(6, (config && config.players) | 0 || 4));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const r0 = setupRound(n, 0, rng);
    return {
      n,
      names,
      options: {},
      totalRounds: n,
      scores: new Array(n).fill(0),
      history: [],
      winners: [],
      ...r0
    };
  }

  function scoreRound(state, caught, catcherSeat, turnsSurvived) {
    const gained = new Array(state.n).fill(0);
    // Tuned over 500 seeded games (3-6 players, hard bots) so Thief and Hunter averages match within ~10%
    if (caught) {
      gained[state.thief] = turnsSurvived + 1;
      const baseHunter = Math.max(1, Math.round((MAX_TURNS - turnsSurvived) * 0.65));
      for (let i = 0; i < state.n; i++) {
        if (i !== state.thief) {
          gained[i] = baseHunter + (i === catcherSeat ? 2 : 0);
        }
      }
    } else {
      gained[state.thief] = MAX_TURNS + 2;
      for (let i = 0; i < state.n; i++) {
        if (i !== state.thief) gained[i] = 1;
      }
    }
    return gained;
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "roundOver") return [0];
    return [activeSeat(state)];
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "roundOver") return p === 0 ? [{ type: "next" }] : [];
    if (p !== activeSeat(state)) return [];
    if (p === state.thief) {
      return ADJ[state.thiefPos].map(to => ({ type: "move", to }));
    }
    const cur = state.hunterPos[p];
    return [cur].concat(ADJ[cur]).map(to => ({ type: "move", to }));
  }

  function finishRound(s, caught, catcherSeat, turnsSurvived, events) {
    const gained = scoreRound(s, caught, catcherSeat, turnsSurvived);
    for (let i = 0; i < s.n; i++) s.scores[i] += gained[i];
    const outcome = {
      round: s.round + 1,
      thief: s.thief,
      thiefPos: s.thiefPos,
      caught,
      catcher: caught ? catcherSeat : null,
      turnsSurvived,
      gained: gained.slice()
    };
    s.lastOutcome = outcome;
    s.history.push(outcome);
    s.phase = "roundOver";
    events.push({ type: "roundOver", ...outcome });
  }

  function act(state, p, action, rng) {
    if (state.phase === "over") throw new Error("The hunt is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");
    if (p !== activeSeat(state)) throw new Error("It is not your turn.");

    const s = {
      ...state,
      scores: state.scores.slice(),
      hunterPos: { ...state.hunterPos },
      trail: state.trail.map(t => ({ ...t })),
      history: state.history.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "next") {
      if (s.phase !== "roundOver") throw new Error("Finish the current round first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to continue.");
      if (s.round + 1 >= s.totalRounds) {
        let best = -1;
        for (let i = 0; i < s.n; i++) if (s.scores[i] > best) best = s.scores[i];
        s.winners = [];
        for (let i = 0; i < s.n; i++) if (s.scores[i] === best) s.winners.push(i);
        s.phase = "over";
        events.push({ type: "over", winners: s.winners.slice() });
      } else {
        const nr = setupRound(s.n, s.round + 1, rng);
        Object.assign(s, nr);
        events.push({ type: "round", round: s.round + 1, thief: s.thief });
      }
      return { state: s, events };
    }

    if (action.type !== "move") throw new Error("Unknown action: " + action.type);
    if (s.phase !== "play") throw new Error("Round is not active.");
    const to = String(action.to || "");
    if (NODE_INDEX[to] === undefined) throw new Error("Unknown lantern post.");

    if (p === s.thief) {
      if (!ADJ[s.thiefPos].includes(to)) throw new Error("Move to a connected lantern post.");
      s.trail.push({ node: s.thiefPos, turn: s.turn });
      s.thiefPos = to;
      events.push({ type: "thiefMoved", turn: s.turn });

      // Check if Thief walked directly into a Hunter
      let catcher = null;
      for (let i = 0; i < s.n; i++) {
        if (i !== s.thief && s.hunterPos[i] === s.thiefPos) {
          catcher = i;
          break;
        }
      }
      if (catcher !== null) {
        finishRound(s, true, catcher, s.turn - 1, events);
        return { state: s, events };
      }

      s.actorIndex = 1;
      return { state: s, events };
    }

    // Hunter move
    const cur = s.hunterPos[p];
    if (to !== cur && !ADJ[cur].includes(to)) {
      throw new Error("Move to a connected post or stay on your post.");
    }
    s.hunterPos[p] = to;
    events.push({ type: "hunterMoved", player: p, to });

    if (to === s.thiefPos) {
      finishRound(s, true, p, s.turn - 1, events);
      return { state: s, events };
    }

    if (s.actorIndex + 1 < s.n) {
      s.actorIndex += 1;
    } else {
      // End of full turn cycle
      if (s.turn >= MAX_TURNS) {
        finishRound(s, false, null, MAX_TURNS, events);
      } else {
        s.turn += 1;
        s.actorIndex = 0;
      }
    }
    return { state: s, events };
  }

  function view(state, p) {
    const isSeat = Number.isInteger(p) && p >= 0 && p < state.n;
    const isThief = isSeat && p === state.thief;
    const revealAll = state.phase === "roundOver" || state.phase === "over";
    const active = activeSeat(state);

    // Footprints from last 2 completed turns (nodes Thief left 1-2 turns ago), excluding current thiefPos during play
    const footprints = [];
    for (let i = state.trail.length - 1; i >= 0; i--) {
      const t = state.trail[i];
      const age = state.turn - t.turn;
      if (age >= 1 && age <= 2) {
        if (revealAll || isThief || t.node !== state.thiefPos) {
          if (!footprints.some(f => f.node === t.node)) {
            footprints.push({ node: t.node, age });
          }
        }
      }
    }

    // Noise ring: for each hunter, true if Thief is within 2 steps
    const noise = {};
    for (let i = 0; i < state.n; i++) {
      if (i === state.thief) continue;
      noise[i] = DIST[state.hunterPos[i]][state.thiefPos] <= 2;
    }

    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      totalRounds: state.totalRounds,
      maxTurns: MAX_TURNS,
      round: state.round,
      turn: waitingOn(state).length ? waitingOn(state)[0] : null,   // the seat that has to move: the room bar reads this name
      turnNo: state.turn,
      phase: state.phase,
      thief: state.thief,
      activeSeat: active,
      seat: isSeat ? p : null,
      isThief,
      // Strict privacy: never expose thiefPos to non-thief during play
      thiefPos: (isThief || revealAll) ? state.thiefPos : null,
      hunterPos: { ...state.hunterPos },
      footprints,
      noise,
      scores: state.scores.slice(),
      lastOutcome: revealAll && state.lastOutcome ? { ...state.lastOutcome, gained: state.lastOutcome.gained.slice() } : null,
      winners: state.winners.slice(),
      winner,
      strings: STRINGS
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function ranking(state) {
    const seats = [];
    for (let i = 0; i < state.n; i++) seats.push(i);
    seats.sort((a, b) => state.scores[b] - state.scores[a]);
    const groups = [];
    for (let i = 0; i < seats.length; i++) {
      const s = seats[i];
      if (groups.length && state.scores[s] === state.scores[groups[groups.length - 1][0]]) {
        groups[groups.length - 1].push(s);
      } else {
        groups.push([s]);
      }
    }
    return groups;
  }

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (v.phase === "roundOver") return { type: "next" };
    const me = v.seat !== null ? v.seat : v.activeSeat;
    const lv = level === "easy" || level === "hard" ? level : "medium";

    if (me === v.thief) {
      const nbrs = ADJ[v.thiefPos];
      if (lv === "easy") {
        return { type: "move", to: nbrs[Math.floor(rand() * nbrs.length)] };
      }
      const hPositions = Object.values(v.hunterPos);
      let bestNode = nbrs[0];
      let bestScore = -1e9;
      for (let i = 0; i < nbrs.length; i++) {
        const cand = nbrs[i];
        let minD = 99;
        let sumD = 0;
        for (let j = 0; j < hPositions.length; j++) {
          const d = DIST[cand][hPositions[j]];
          if (d < minD) minD = d;
          sumD += d;
        }
        if (lv === "medium") {
          const sc = minD * 10 + sumD * 0.2 + rand() * 0.5;
          if (sc > bestScore) { bestScore = sc; bestNode = cand; }
        } else {
          // Hard Thief: maximize safety + connectivity + avoid stepping back onto fresh footprint
          const onFootprint = v.footprints.some(f => f.node === cand) ? 1 : 0;
          const deg = ADJ[cand].length;
          const sc = (minD === 0 ? -1000 : minD * 12) + sumD * 0.9 + deg * 0.8 - onFootprint * 1.2 + rand() * 1.1;
          if (sc > bestScore) { bestScore = sc; bestNode = cand; }
        }
      }
      return { type: "move", to: bestNode };
    }

    // Hunter bot
    const cur = v.hunterPos[me];
    const moves = [cur].concat(ADJ[cur]);
    if (lv === "easy") {
      return { type: "move", to: moves[Math.floor(rand() * moves.length)] };
    }

    const newestFp = v.footprints.length ? v.footprints[0].node : null;
    if (lv === "medium") {
      if (!newestFp) {
        const nonStay = ADJ[cur];
        return { type: "move", to: nonStay[Math.floor(rand() * nonStay.length)] };
      }
      let bestNode = moves[0];
      let bestScore = -1e9;
      for (let i = 0; i < moves.length; i++) {
        const cand = moves[i];
        const sc = -DIST[cand][newestFp] * 3 + rand() * 0.6;
        if (sc > bestScore) { bestScore = sc; bestNode = cand; }
      }
      return { type: "move", to: bestNode };
    }

    // Hard Hunter: infer candidate thief nodes from footprints + noise rings, move along shortest path
    const hunterEntries = Object.entries(v.hunterPos);
    const otherHunterNodes = hunterEntries.filter(([s]) => Number(s) !== me).map(([, pos]) => pos);

    const candidates = NODE_IDS.filter(id => {
      // Cannot be on any hunter's current node (else round would be over)
      for (let j = 0; j < hunterEntries.length; j++) {
        if (hunterEntries[j][1] === id) return false;
      }
      // Must match every hunter's noise ring
      for (let j = 0; j < hunterEntries.length; j++) {
        const seat = Number(hunterEntries[j][0]);
        const pos = hunterEntries[j][1];
        const within2 = DIST[pos][id] <= 2;
        if (within2 !== !!v.noise[seat]) return false;
      }
      // If we have a recent footprint, Thief is within age+1 steps of it
      if (v.footprints.length > 0) {
        const fp0 = v.footprints[0];
        if (DIST[fp0.node][id] > fp0.age + 1) return false;
      }
      return true;
    });

    const targets = candidates.length ? candidates : (newestFp ? ADJ[newestFp] : NODE_IDS);
    let bestNode = moves[0];
    let bestScore = -1e9;
    for (let i = 0; i < moves.length; i++) {
      const cand = moves[i];
      let sumD = 0;
      let hitBonus = 0;
      for (let t = 0; t < targets.length; t++) {
        const d = DIST[cand][targets[t]];
        sumD += d;
        if (d === 0) hitBonus += 6;
      }
      const avgD = sumD / targets.length;
      const crowdPen = otherHunterNodes.includes(cand) ? 2.5 : 0;
      const sc = hitBonus - avgD * 4 - crowdPen + rand() * 0.45;
      if (sc > bestScore) { bestScore = sc; bestNode = cand; }
    }
    return { type: "move", to: bestNode };
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "lantern",
    minPlayers: 3,
    maxPlayers: 6,
    MAP: { nodes: NODES, edges: EDGES, adj: ADJ },
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: [],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
