/* Lantern Hunt — hidden-movement chase engine with rotating Thief, four maps & 3-level bots */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MAX_TURNS = 8;

  /* Every map has 16 posts, so a round is the same length everywhere. An edge is a street both ways, except:
       stairs: [top, bottom]  can only be taken downhill (hill town)
       ferry:  [dock, dock]   crosses on even turns only (harbour)
       crowds: how many posts fill with people each round; leaving one of them leaves no footprints (night market) */
  const VALID_MAPS = ["surprise", "village", "harbour", "hill", "market"];
  const FERRY_EVERY = 2;
  const nodes = list => list.map(([name, x, y], i) => ({ id: "n" + String(i).padStart(2, "0"), name, x, y }));
  const pairs = text => text.trim().split(/\s+/).map(e => e.split("-").map(i => "n" + i.padStart(2, "0")));
  const MAPS = {
    village: {
      name: "Village", note: "Streets and shortcuts, no surprises.",
      nodes: nodes([
        ["North Gate", 14, 12], ["Bell Tower", 38, 10], ["Old Mill", 64, 12], ["Watch Spire", 88, 14],
        ["West Arch", 12, 37], ["Market", 37, 36], ["Town Well", 63, 37], ["East Kiln", 88, 38],
        ["Lantern Row", 13, 63], ["Square", 38, 62], ["Stone Arch", 63, 63], ["Bakery Yard", 87, 64],
        ["West Pier", 15, 88], ["Footbridge", 39, 89], ["Canal Dock", 64, 88], ["River Keep", 86, 87]
      ]),
      edges: pairs(`0-1 1-2 2-3  4-5 5-6 6-7  8-9 9-10 10-11  12-13 13-14 14-15
        0-4 4-8 8-12  1-5 5-9 9-13  2-6 6-10 10-14  3-7 7-11 11-15
        0-5 3-6 8-13 11-14 5-10 6-9`)
    },
    harbour: {
      name: "Harbour", note: "The ferry crosses on even turns. Sound does not carry over the water.",
      nodes: nodes([
        ["Customs", 11, 12], ["Rope Walk", 36, 10], ["Fish Hall", 64, 10], ["Signal Hill", 89, 12],
        ["Sail Loft", 10, 37], ["West Quay", 31, 35], ["East Quay", 69, 35], ["Cooperage", 90, 37],
        ["Net Yard", 10, 62], ["West Ferry", 31, 61], ["East Ferry", 69, 61], ["Tar House", 90, 62],
        ["Old Inn", 11, 88], ["Breakwater", 32, 87], ["Boat Shed", 68, 87], ["Lighthouse", 89, 88]
      ]),
      edges: pairs(`0-1 1-2 2-3  4-5 6-7  8-9 10-11  12-13 14-15
        0-4 4-8 8-12  1-5 5-9 9-13  2-6 6-10 10-14  3-7 7-11 11-15
        0-5 3-6 5-8 6-11 8-13 11-14`),
      ferry: ["n09", "n10"]
    },
    hill: {
      name: "Hill Town", note: "Stairs only go down. Take a lane to climb.",
      nodes: nodes([
        ["Chapel", 35, 11], ["Beacon", 66, 11],
        ["Goat Gate", 17, 30], ["High Court", 50, 32], ["Vineyard", 84, 30],
        ["Well Yard", 10, 51], ["Smithy", 37, 52], ["Baker", 64, 52], ["East Wall", 90, 51],
        ["Olive Press", 11, 71], ["Fountain", 37, 72], ["Tannery", 64, 72], ["Stables", 89, 71],
        ["Low Gate", 23, 90], ["Bridge", 50, 91], ["Mill Pond", 78, 90]
      ]),
      edges: pairs(`0-1  2-3 3-4  5-6 6-7 7-8  9-10 10-11 11-12  13-14 14-15
        0-2 1-4  2-5 4-8  5-9 8-12  9-13 12-15  6-10`),
      stairs: pairs("0-3 1-3 3-6 3-7 2-6 4-7 7-11 6-9 7-12 10-13 11-14 10-14 11-15")
    },
    market: {
      name: "Night Market", note: "No footprints are left in a crowd. The crowds move every round.",
      nodes: nodes([
        ["Drum Stage", 50, 51],
        ["Tea Stall", 50, 29], ["Silk Stall", 73, 44], ["Noodle Bar", 64, 70], ["Puppet Tent", 36, 70], ["Spice Stall", 27, 44],
        ["Moon Gate", 36, 11], ["Paper Row", 64, 11], ["Kite Seller", 86, 25], ["Candle Row", 91, 50], ["Fortune Tent", 84, 73],
        ["Fish Pond", 64, 91], ["Low Steps", 36, 91], ["Mask Maker", 16, 73], ["Cider Cart", 9, 50], ["Toy Cart", 14, 25]
      ]),
      edges: pairs(`0-1 0-2 0-3 0-4 0-5  1-2 2-3 3-4 4-5 5-1
        6-7 8-9 9-10 11-12 12-13 14-15 15-6
        1-6 1-7 1-15  2-7 2-8 2-9 2-10  3-10 3-11 3-12  4-12 4-13  5-13 5-14 5-15`),
      crowds: 4
    }
  };
  const NODE_IDS = MAPS.village.nodes.map(n => n.id);

  // for each map: adj[from] = posts one move away (the ferry counts), step[from][to] = moves needed, hear[a][b] = steps that sound travels
  Object.keys(MAPS).forEach(key => {
    const m = MAPS[key];
    m.stairs = m.stairs || []; m.ferry = m.ferry || null; m.crowds = m.crowds || 0;
    const adj = {}, sound = {};
    NODE_IDS.forEach(id => { adj[id] = []; sound[id] = []; });
    const link = (g, a, b) => { if (!g[a].includes(b)) g[a].push(b); };
    m.edges.forEach(([a, b]) => { link(adj, a, b); link(adj, b, a); link(sound, a, b); link(sound, b, a); });
    m.stairs.forEach(([a, b]) => { link(adj, a, b); link(sound, a, b); link(sound, b, a); });
    if (m.ferry) { link(adj, m.ferry[0], m.ferry[1]); link(adj, m.ferry[1], m.ferry[0]); }
    m.adj = adj;
    m.step = distances(adj);
    m.hear = distances(sound);
  });

  function distances(graph) {
    const all = {};
    NODE_IDS.forEach(src => {
      const d = { [src]: 0 }, q = [src];
      for (let i = 0; i < q.length; i++) graph[q[i]].forEach(v => { if (d[v] === undefined) { d[v] = d[q[i]] + 1; q.push(v); } });
      all[src] = d;
    });
    return all;
  }

  const mapOf = key => MAPS[key] || MAPS.village;
  const ferrySails = (key, turn) => !!mapOf(key).ferry && turn % FERRY_EVERY === 0;

  // the posts someone standing on `pos` can move to on this turn
  function movesFrom(key, pos, turn) {
    const m = mapOf(key), f = m.ferry;
    if (!f || !f.includes(pos) || ferrySails(key, turn)) return m.adj[pos].slice();
    return m.adj[pos].filter(to => !f.includes(to) || m.edges.some(e => e.includes(pos) && e.includes(to)));
  }

  const STRINGS = {
    title: "Lantern Hunt",
    thiefTurn: "Slip to a connected lantern post without being caught.",
    hunterTurn: "Move to a connected post or hold your ground to search.",
    caught: "The Thief was caught!",
    escaped: "The Thief slipped away into the night!"
  };

  function setupRound(n, roundIdx, rng, map) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const thief = roundIdx % n;
    const thiefPos = NODE_IDS[Math.floor(rand() * NODE_IDS.length)];

    // Place hunters at distinct nodes at distance >= 2 from thief (by foot, by ferry and by ear)
    const m = mapOf(map);
    const farNodes = NODE_IDS.filter(id => m.hear[thiefPos][id] >= 2 && m.step[id][thiefPos] >= 2);
    const pool = farNodes.slice();
    const hunterPos = {};
    for (let i = 0; i < n; i++) {
      if (i === thief) continue;
      const pickIdx = Math.floor(rand() * pool.length);
      hunterPos[i] = pool.splice(pickIdx, 1)[0];
    }

    // Night market: people gather at different posts every round
    const crowd = [];
    const posts = m.crowds ? NODE_IDS.slice() : [];
    while (crowd.length < m.crowds) crowd.push(posts.splice(Math.floor(rand() * posts.length), 1)[0]);
    crowd.sort();

    return {
      round: roundIdx,
      crowd,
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
    const asked = config && config.options ? String(config.options.map || "surprise") : "surprise";
    const mapOpt = VALID_MAPS.includes(asked) ? asked : "surprise";
    const rand = typeof rng === "function" ? rng : Math.random;
    // one map for the whole game, so everyone plays Thief on the same streets
    const keys = Object.keys(MAPS);
    const map = mapOpt === "surprise" ? keys[Math.floor(rand() * keys.length)] : mapOpt;
    const r0 = setupRound(n, 0, rng, map);
    return {
      n,
      names,
      options: { map: mapOpt },
      map,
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
      return movesFrom(state.map, state.thiefPos, state.turn).map(to => ({ type: "move", to }));
    }
    const cur = state.hunterPos[p];
    return [cur].concat(movesFrom(state.map, cur, state.turn)).map(to => ({ type: "move", to }));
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
        const nr = setupRound(s.n, s.round + 1, rng, s.map);
        Object.assign(s, nr);
        events.push({ type: "round", round: s.round + 1, thief: s.thief });
      }
      return { state: s, events };
    }

    if (action.type !== "move") throw new Error("Unknown action: " + action.type);
    if (s.phase !== "play") throw new Error("Round is not active.");
    const to = String(action.to || "");
    if (!NODE_IDS.includes(to)) throw new Error("Unknown lantern post.");

    if (p === s.thief) {
      if (!movesFrom(s.map, s.thiefPos, s.turn).includes(to)) throw new Error(whyNot(s, s.thiefPos, to));
      if (!s.crowd.includes(s.thiefPos)) s.trail.push({ node: s.thiefPos, turn: s.turn });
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
    if (to !== cur && !movesFrom(s.map, cur, s.turn).includes(to)) throw new Error(whyNot(s, cur, to));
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

  function whyNot(s, from, to) {
    const m = mapOf(s.map);
    if (m.adj[from].includes(to)) return "The ferry only crosses on even turns.";
    if (m.stairs.some(([top, foot]) => top === to && foot === from)) return "Those stairs only go down.";
    return "Move to a connected lantern post.";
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
      noise[i] = mapOf(state.map).hear[state.hunterPos[i]][state.thiefPos] <= 2;
    }

    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      map: state.map,
      crowd: state.crowd.slice(),
      ferrySails: ferrySails(state.map, state.turn),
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
    const m = mapOf(v.map);
    const STEP = m.step;

    if (me === v.thief) {
      const nbrs = movesFrom(v.map, v.thiefPos, v.turnNo);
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
          const d = STEP[hPositions[j]][cand];
          if (d < minD) minD = d;
          sumD += d;
        }
        if (lv === "medium") {
          const sc = minD * 10 + sumD * 0.2 + rand() * 0.5;
          if (sc > bestScore) { bestScore = sc; bestNode = cand; }
        } else {
          // Hard Thief: maximize safety + connectivity + avoid stepping back onto fresh footprint
          const onFootprint = v.footprints.some(f => f.node === cand) ? 1 : 0;
          const deg = m.adj[cand].length;
          const sc = (minD === 0 ? -1000 : minD * 12) + sumD * 0.9 + deg * 0.8 - onFootprint * 1.2 + rand() * 1.1;
          if (sc > bestScore) { bestScore = sc; bestNode = cand; }
        }
      }
      return { type: "move", to: bestNode };
    }

    // Hunter bot
    const cur = v.hunterPos[me];
    const near = movesFrom(v.map, cur, v.turnNo);
    const moves = [cur].concat(near);
    if (lv === "easy") {
      return { type: "move", to: moves[Math.floor(rand() * moves.length)] };
    }

    const newestFp = v.footprints.length ? v.footprints[0].node : null;
    if (lv === "medium") {
      if (!newestFp) {
        return { type: "move", to: near[Math.floor(rand() * near.length)] };
      }
      let bestNode = moves[0];
      let bestScore = -1e9;
      for (let i = 0; i < moves.length; i++) {
        const cand = moves[i];
        const sc = -STEP[cand][newestFp] * 3 + rand() * 0.6;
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
        const within2 = m.hear[pos][id] <= 2;
        if (within2 !== !!v.noise[seat]) return false;
      }
      // If we have a recent footprint, Thief is within age+1 steps of it
      if (v.footprints.length > 0) {
        const fp0 = v.footprints[0];
        if (STEP[fp0.node][id] > fp0.age + 1) return false;
      }
      return true;
    });

    const targets = candidates.length ? candidates : (newestFp ? m.adj[newestFp] : NODE_IDS);
    let bestNode = moves[0];
    let bestScore = -1e9;
    for (let i = 0; i < moves.length; i++) {
      const cand = moves[i];
      let sumD = 0;
      let hitBonus = 0;
      for (let t = 0; t < targets.length; t++) {
        const d = STEP[cand][targets[t]];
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
      if (e.type !== "roundOver") return;
      if (e.caught) { add(e.catcher, "catches"); most(e.thief, "evaded", e.turnsSurvived); } else { add(e.thief, "escapes"); most(e.thief, "evaded", e.turnsSurvived); }
    });
  }
  function awards(s) {
    const z = prizes(s);
    z.top("escapes", 1, "Gone like smoke", "Got away {n} times as the thief");
    z.top("catches", 1, "Sharp eyes", "Caught the thief {n} times");
    z.top("evaded", 3, "Slippery", "Stayed hidden for {n} turns");
    return z.out;
  }
  const autoNext = s => (s.phase === "roundOver" ? { key: "round" + s.round, seat: 0, action: { type: "next" }, after: 1800 } : null);

  return {
    id: "lantern",
    minPlayers: 3,
    maxPlayers: 6,
    MAPS,
    movesFrom,
    newGame,
    actions,
    act: counted,
    awards,
    autoNext,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: ["map"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
