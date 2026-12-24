/* Bank or Bust — pure deterministic 6-dice push-your-luck engine */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TARGETS = [2000, 3000, 5000];

  /* Score a multiset of dice (array of 1..6). Returns { score, valid }.
     valid is true iff EVERY die in `dice` contributes to the score. */
  function scoreSelection(dice) {
    if (!Array.isArray(dice) || dice.length === 0 || dice.length > 6) {
      return { score: 0, valid: false };
    }
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < dice.length; i++) {
      const f = dice[i];
      if (!Number.isInteger(f) || f < 1 || f > 6) return { score: 0, valid: false };
      counts[f]++;
    }

    // 6-dice specials
    if (dice.length === 6) {
      // Full Run 1-2-3-4-5-6
      if (counts[1] === 1 && counts[2] === 1 && counts[3] === 1 &&
          counts[4] === 1 && counts[5] === 1 && counts[6] === 1) {
        return { score: 1500, valid: true };
      }
      // Three Pairs (three distinct pairs, OR a quad + a pair)
      let pairs = 0;
      let quads = 0;
      for (let f = 1; f <= 6; f++) {
        if (counts[f] === 2) pairs++;
        else if (counts[f] === 4) quads++;
      }
      if (pairs === 3) {
        return { score: 750, valid: true };
      }
      if (quads === 1 && pairs === 1) {
        // Compare 3-pairs (750) vs quad + singles if higher
        let std = 0;
        let stdValid = true;
        for (let f = 1; f <= 6; f++) {
          const c = counts[f];
          if (c === 4) std += (f === 1 ? 2000 : f * 200);
          else if (c === 2) {
            if (f === 1) std += 200;
            else if (f === 5) std += 100;
            else stdValid = false;
          }
        }
        if (stdValid && std > 750) return { score: std, valid: true };
        return { score: 750, valid: true };
      }
    }

    // Standard scoring: 3+ of a kind, single 1s (100), single 5s (50)
    let total = 0;
    for (let f = 1; f <= 6; f++) {
      const c = counts[f];
      if (c === 0) continue;
      if (c >= 3) {
        const base = f === 1 ? 1000 : f * 100;
        total += base * (c - 2); // 3=>1x, 4=>2x, 5=>3x, 6=>4x
      } else {
        if (f === 1) total += c * 100;
        else if (f === 5) total += c * 50;
        else return { score: 0, valid: false };
      }
    }
    return { score: total, valid: total > 0 };
  }

  /* Enumerate all distinct valid keep index-sets from a tray (canonicalized by face counts so
     duplicate face combinations aren't repeated). */
  function validKeepOptions(tray) {
    const n = tray.length;
    const out = [];
    const seenSig = new Set();
    const limit = 1 << n;
    for (let mask = 1; mask < limit; mask++) {
      const indices = [];
      const faces = [];
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          indices.push(i);
          faces.push(tray[i]);
        }
      }
      const res = scoreSelection(faces);
      if (!res.valid) continue;
      const sig = faces.slice().sort((a, b) => a - b).join(",");
      if (seenSig.has(sig)) continue;
      seenSig.add(sig);
      out.push({ indices, faces, score: res.score });
    }
    out.sort((a, b) => b.score - a.score || b.indices.length - a.indices.length);
    return out;
  }

  function rollDice(rng, count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(Math.floor(rng() * 6) + 1);
    }
    return out;
  }

  function newGame(config, rng) {
    const n = Math.max(2, Math.min(6, (config && config.players) | 0 || 2));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqTarget = config && config.options ? Number(config.options.target) : 3000;
    const target = TARGETS.includes(reqTarget) ? reqTarget : 3000;

    return {
      n,
      names,
      options: { target },
      target,
      scores: new Array(n).fill(0),
      turn: 0,
      phase: "ready", // ready | picking | choice | busted | over
      turnPoints: 0,
      diceLeft: 6,
      tray: [],
      keptThisTurn: [],
      finalRound: false,
      finalTriggeredBy: null,
      finalTurnsLeft: 0,
      stats: names.map(() => ({ best: 0, lost: 0, worst: 0, busts: 0, turns: 0, hot: 0, brave: 0 })),      // for the awards: biggest bank, points lost to busts, the worst single loss, hot trays, points kept safe on a roll of one or two dice
      lastEvent: names[0] + " steps up to the vault.",
      winner: null,
      winners: []
    };
  }

  function advanceTurn(s, events) {
    s.turnPoints = 0;
    s.diceLeft = 6;
    s.tray = [];
    s.keptThisTurn = [];

    if (s.finalRound) {
      s.finalTurnsLeft--;
      if (s.finalTurnsLeft <= 0) {
        let best = -1;
        for (let i = 0; i < s.n; i++) {
          if (s.scores[i] > best) best = s.scores[i];
        }
        const winners = [];
        for (let i = 0; i < s.n; i++) {
          if (s.scores[i] === best) winners.push(i);
        }
        s.phase = "over";
        s.winners = winners;
        s.winner = winners[0];
        s.lastEvent = (winners.length === 1
          ? s.names[winners[0]] + " wins the vault with " + best + "!"
          : winners.map(i => s.names[i]).join(" & ") + " tie for the vault at " + best + "!");
        events.push({ type: "gameOver", winner: s.winner, winners: winners.slice(), scores: s.scores.slice() });
        return;
      }
    }

    s.turn = (s.turn + 1) % s.n;
    s.phase = "ready";
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (p !== state.turn) return [];
    if (state.phase === "ready") return [{ type: "roll" }];
    if (state.phase === "busted") return [{ type: "next" }];
    if (state.phase === "choice") return [{ type: "roll" }, { type: "bank" }];
    if (state.phase === "picking") {
      return validKeepOptions(state.tray).map(opt => ({ type: "keep", indices: opt.indices.slice() }));
    }
    return [];
  }

  function act(state, p, action, rng) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (p !== state.turn) throw new Error("It is " + state.names[state.turn] + "'s turn.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid move.");

    const s = JSON.parse(JSON.stringify(state));
    const events = [], me = (s.stats || [])[p] || {};                     // a game saved before the awards existed has no stats

    if (action.type === "roll") {
      if (s.phase !== "ready" && s.phase !== "choice") {
        throw new Error("You cannot roll right now.");
      }
      const count = s.diceLeft > 0 ? s.diceLeft : 6;
      const tray = rollDice(rng, count);
      s.tray = tray;
      const opts = validKeepOptions(tray);
      if (opts.length === 0) {
        const lost = s.turnPoints;
        me.busts++; me.turns++; me.lost += lost; me.worst = Math.max(me.worst, lost);
        s.turnPoints = 0;
        s.phase = "busted";
        s.lastEvent = s.names[p] + " rolled a bust" + (lost > 0 ? " and lost " + lost + " unbanked points!" : "!");
        events.push({ type: "rolled", player: p, tray: tray.slice(), busted: true });
        events.push({ type: "busted", player: p, lost });
      } else {
        s.phase = "picking";
        if (count <= 2) me.brave = Math.max(me.brave, s.turnPoints);
        s.lastEvent = s.names[p] + " rolled " + count + " " + (count === 1 ? "die" : "dice") + ". Pick scoring dice to keep.";
        events.push({ type: "rolled", player: p, tray: tray.slice(), busted: false });
      }
      return { state: s, events };
    }

    if (action.type === "keep") {
      if (s.phase !== "picking") throw new Error("Roll first before setting aside dice.");
      const idxRaw = action.indices;
      if (!Array.isArray(idxRaw) || idxRaw.length === 0) {
        throw new Error("Select at least one scoring die to keep.");
      }
      const unique = [];
      const seen = new Set();
      for (let i = 0; i < idxRaw.length; i++) {
        const idx = idxRaw[i];
        if (!Number.isInteger(idx) || idx < 0 || idx >= s.tray.length) {
          throw new Error("One of the selected dice is out of range.");
        }
        if (seen.has(idx)) throw new Error("You cannot select the same die twice.");
        seen.add(idx);
        unique.push(idx);
      }
      const chosen = unique.map(i => s.tray[i]);
      const scored = scoreSelection(chosen);
      if (!scored.valid) {
        throw new Error("Every selected die must be part of a scoring combination.");
      }
      s.turnPoints += scored.score;
      s.keptThisTurn.push(chosen.slice());
      const remaining = s.tray.length - unique.length;
      const hotTray = remaining === 0;
      s.diceLeft = hotTray ? 6 : remaining;
      if (hotTray) me.hot++;
      s.tray = [];
      s.phase = "choice";
      s.lastEvent = s.names[p] + " locked +" + scored.score + " (" + s.turnPoints + " in haul)" +
        (hotTray ? " — Hot Tray! All 6 dice refreshed." : ".");
      events.push({
        type: "kept",
        player: p,
        dice: chosen.slice(),
        points: scored.score,
        turnPoints: s.turnPoints,
        hotTray
      });
      return { state: s, events };
    }

    if (action.type === "bank") {
      if (s.phase !== "choice") throw new Error("Lock scoring dice before banking.");
      if (s.turnPoints <= 0) throw new Error("You have no points to bank.");
      const gained = s.turnPoints;
      s.scores[p] += gained;
      me.turns++; me.best = Math.max(me.best, gained);
      const total = s.scores[p];
      let triggered = false;
      if (!s.finalRound && total >= s.target) {
        s.finalRound = true;
        s.finalTriggeredBy = p;
        s.finalTurnsLeft = s.n; // advanceTurn decrements once for p, leaving n-1 turns for others
        triggered = true;
      }
      s.lastEvent = s.names[p] + " banked +" + gained + " (total " + total + ")" +
        (triggered ? " — Final Round triggered!" : ".");
      events.push({ type: "banked", player: p, gained, total, finalRound: s.finalRound });
      advanceTurn(s, events);
      return { state: s, events };
    }

    if (action.type === "next") {
      if (s.phase !== "busted") throw new Error("Only advance after a bust.");
      advanceTurn(s, events);
      return { state: s, events };
    }

    throw new Error("Unknown move: " + action.type);
  }

  function view(state, p) {
    return {
      id: "bank",
      phase: state.phase,
      me: typeof p === "number" ? p : null,
      turn: state.turn,
      names: state.names.slice(),
      target: state.target,
      scores: state.scores.slice(),
      turnPoints: state.turnPoints,
      diceLeft: state.diceLeft,
      tray: state.tray.slice(),
      keptThisTurn: state.keptThisTurn.map(g => g.slice()),
      finalRound: state.finalRound,
      finalTriggeredBy: state.finalTriggeredBy,
      lastEvent: state.lastEvent,
      winner: state.winner,
      winners: state.winners.slice()
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function waitingOn(state) {
    return state.phase === "over" ? [] : [state.turn];
  }

  /* Expected value tables for rolling k dice (1..6) under this scoring table */
  const BUST_PROB = [0, 0.667, 0.444, 0.278, 0.157, 0.077, 0.023];
  const AVG_GAIN  = [0, 25,    55,    105,   185,   295,   460];

  function maxOpponentScore(v, p) {
    let best = 0;
    const scores = v.scores || [];
    for (let i = 0; i < scores.length; i++) {
      if (i !== p && scores[i] > best) best = scores[i];
    }
    return best;
  }

  function botDecide(v, level, mem, rng) {
    const lv = level || "medium";
    const rand = typeof rng === "function" ? rng : (() => 0.5);
    const p = typeof v.me === "number" ? v.me : v.turn;
    if (v.phase === "ready") return { type: "roll" };
    if (v.phase === "busted") return { type: "next" };

    if (v.phase === "choice") {
      const k = v.diceLeft;
      const haul = v.turnPoints;
      const myTotal = v.scores[p] + haul;
      const oppMax = maxOpponentScore(v, p);

      if (lv === "easy") {
        if (k <= 3 || haul >= 250) return { type: "bank" };
        return rand() < 0.45 ? { type: "bank" } : { type: "roll" };
      }

      if (lv === "hard") {
        if (v.finalRound && myTotal <= oppMax) return { type: "roll" };
        if (!v.finalRound && myTotal >= v.target && myTotal >= oppMax + 350) return { type: "bank" };
        if (k === 6 && haul < 1800) return { type: "roll" };
        const gap = oppMax - v.scores[p];
        const aggression = gap > 700 ? 1.25 : (gap < -600 ? 0.85 : 1.0);
        const evRoll = (1 - BUST_PROB[k]) * (haul + AVG_GAIN[k] * aggression);
        return evRoll > haul ? { type: "roll" } : { type: "bank" };
      }

      if (v.finalRound && myTotal <= oppMax) return { type: "roll" };
      const evRoll = (1 - BUST_PROB[k]) * (haul + AVG_GAIN[k]);
      return evRoll > haul ? { type: "roll" } : { type: "bank" };
    }

    if (v.phase === "picking") {
      const opts = validKeepOptions(v.tray);
      if (opts.length === 0) return { type: "next" };
      if (lv === "easy") {
        return { type: "keep", indices: opts[0].indices.slice() };
      }
      let bestOpt = opts[0];
      let bestVal = -Infinity;
      const oppMax = maxOpponentScore(v, p);
      for (let i = 0; i < opts.length; i++) {
        const o = opts[i];
        const rem = v.tray.length - o.indices.length;
        const nextK = rem === 0 ? 6 : rem;
        const nextHaul = v.turnPoints + o.score;
        const bankVal = (v.finalRound && v.scores[p] + nextHaul <= oppMax) ? -1000 : nextHaul;
        const rollVal = (1 - BUST_PROB[nextK]) * (nextHaul + AVG_GAIN[nextK]);
        const val = Math.max(bankVal, rollVal) + (rem === 0 ? 120 : 0);
        if (val > bestVal) {
          bestVal = val;
          bestOpt = o;
        }
      }
      return { type: "keep", indices: bestOpt.indices.slice() };
    }

    return actions(v, p)[0];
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

  /* A bust: everybody has the same Next button, and it presses itself (docs/game-contract.md, "Room extras"). */
  function autoNext(state) {
    return state.phase === "busted" ? { key: "bust" + state.turn + ":" + state.scores.join(), seat: state.turn, action: { type: "next" }, after: 1600 } : null;
  }

  /* Small prizes for the ending, best first. */
  function awards(state) {
    const st = state.stats, out = []; if (!st) return out;
    const top = (key, least, title, detail) => { const m = Math.max(...st.map(x => x[key])); if (m >= least) st.forEach((x, i) => { if (x[key] === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    top("best", 600, "Biggest haul", "Banked {n} in one turn");
    top("worst", 400, "It hurt to watch", "Lost {n} points in one bust");
    top("brave", 300, "Nerves of steel", "Risked {n} points on one or two dice, and got away with it");
    top("hot", 2, "Hot hands", "Cleared all six dice {n} times");
    st.forEach((x, i) => { if (!x.busts && x.turns > 2) out.push({ seat: i, title: "Safe hands", detail: "Never went bust", vars: {} }); });
    top("busts", 3, "One roll too many", "Went bust {n} times");
    return out;
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "bank",
    minPlayers: 2,
    maxPlayers: 6,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    autoNext,
    awards,
    ranking,
    onlineOptions: ["target"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide,
    // Helpers exported for tests & UI preview
    scoreSelection,
    validKeepOptions
  };
});
