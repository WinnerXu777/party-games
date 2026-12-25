/* Echo Chamber — simultaneous growing memory-sequence survival with server deadline */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VALID_MAX_ROUNDS = [6, 8, 10];
  const START_LEN = 3;

  const STRINGS = {
    title: "Echo Chamber",
    watch: "Watch the glowing sequence, then tap it back in order.",
    overTitle: "Final Echoes"
  };

  function newGame(config, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const n = Math.max(2, Math.min(8, (config && config.players) | 0 || 4));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqMax = config && config.options ? Number(config.options.maxRounds) : 8;
    const maxRounds = VALID_MAX_ROUNDS.includes(reqMax) ? reqMax : 8;

    // Generate one master sequence of length START_LEN + maxRounds - 1
    // Each round r reveals master.slice(0, START_LEN + r) so it truly grows by +1!
    const master = [];
    const totalLen = START_LEN + maxRounds - 1;
    for (let i = 0; i < totalLen; i++) {
      master.push(Math.floor(rand() * 4));
    }

    return {
      n,
      names,
      options: { maxRounds },
      maxRounds,
      master,
      round: 0,
      phase: "echo", // "echo" | "reveal" | "over"
      alive: new Array(n).fill(true),
      submitted: new Array(n).fill(false),
      attempts: new Array(n).fill(null), // boolean (matched) or null
      streaks: new Array(n).fill(0),
      scores: new Array(n).fill(0),
      still: new Array(n).fill(0),
      ghostRound: new Array(n).fill(-1),
      lastReveal: null,
      winners: []
    };
  }

  function currentPattern(state) {
    return state.master.slice(0, START_LEN + state.round);
  }

  // Echo Chamber bends the rule so it is not Beat Echo again: normal, then the pads swap places, then echo it backwards.
  const RULES = ["", "swap", "reverse"];
  const ruleFor = round => RULES[round % RULES.length];
  function answerFor(state) { const p = currentPattern(state); return ruleFor(state.round) === "reverse" ? p.reverse() : p; }

  function deadline(state) {
    if (state.phase === "echo") {
      const len = START_LEN + state.round;
      return { key: "r" + state.round + ":echo", ms: 15000 + len * 1800, action: { type: "timeUp" } };
    }
    return null;
  }

  function resolveRound(s, events) {
    const len = START_LEN + s.round;
    const results = [];
    for (let i = 0; i < s.n; i++) {
      if (!s.alive[i]) {
        const still = (s.ghostRound || [])[i] === s.round && (s.still || [])[i] > 0;
        results.push({ seat: i, status: still ? "still" : "out", pts: 0 });
        continue;
      }
      if (s.attempts[i] === true) {
        s.streaks[i] += 1;
        s.scores[i] += len;
        results.push({ seat: i, status: "pass", pts: len });
      } else {
        s.alive[i] = false;
        results.push({ seat: i, status: "miss", pts: 0 });
      }
    }
    const aliveCount = s.alive.filter(Boolean).length;
    const willEnd = aliveCount <= 1 || s.round + 1 >= s.maxRounds;

    s.lastReveal = {
      round: s.round + 1,
      length: len,
      results,
      aliveCount,
      willEnd
    };
    s.phase = "reveal";
    events.push({ type: "revealed", round: s.round + 1, aliveCount });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) {
      if (state.alive[i] && !state.submitted[i]) out.push(i);
    }
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "echo") {
      if (!Number.isInteger(p) || p < 0 || p >= state.n || !state.alive[p] || state.submitted[p]) return [];
      const pat = answerFor(state);
      const wrong = pat.slice();
      wrong[0] = (wrong[0] + 1) % 4;
      return [
        { type: "echo", seq: pat },
        { type: "echo", seq: wrong }
      ];
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");

    const s = {
      ...state,
      alive: state.alive.slice(),
      submitted: state.submitted.slice(),
      attempts: state.attempts.slice(),
      streaks: state.streaks.slice(),
      scores: state.scores.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "timeUp") {
      if (p !== null) throw new Error("Only the round clock can trigger timeUp.");
      if (s.phase !== "echo") throw new Error("No timer is running right now.");
      resolveRound(s, events);
      return { state: s, events };
    }

    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    /* a player who is out may echo along for themselves: a perfect row counts "still got it" and changes nothing else */
    if (action.type === "ghost") {
      if (s.alive[p]) throw new Error("Only players who are out tap along.");
      if (s.phase !== "echo" && s.phase !== "reveal") throw new Error("Wait for the next round.");
      s.ghostRound = (s.ghostRound || new Array(s.n).fill(-1)).slice();
      s.still = (s.still || new Array(s.n).fill(0)).slice();
      if (s.ghostRound[p] === s.round) throw new Error("This round is already counted.");
      s.ghostRound[p] = s.round;
      const pat = answerFor(s);
      if (Array.isArray(action.seq) && action.seq.length === pat.length && pat.every((x, i) => Number(action.seq[i]) === x)) {
        s.still[p]++;
        if (s.phase === "reveal" && s.lastReveal) s.lastReveal = { ...s.lastReveal, results: s.lastReveal.results.map(r => (r.seat === p ? { ...r, status: "still" } : r)) };
        events.push({ type: "stillGotIt", player: p });
      }
      return { state: s, events };
    }

    if (action.type === "echo") {
      if (s.phase !== "echo") throw new Error("Echo entry is closed.");
      if (!s.alive[p]) throw new Error("You have been eliminated.");
      if (s.submitted[p]) throw new Error("You already echoed this round.");
      if (!Array.isArray(action.seq)) throw new Error("Provide a sequence of pad taps.");
      const pat = answerFor(s);
      let ok = action.seq.length === pat.length;
      if (ok) {
        for (let i = 0; i < pat.length; i++) {
          if (Number(action.seq[i]) !== pat[i]) { ok = false; break; }
        }
      }
      s.attempts[p] = ok;
      s.submitted[p] = true;
      events.push({ type: "echoed", player: p });

      let allIn = true;
      for (let i = 0; i < s.n; i++) {
        if (s.alive[i] && !s.submitted[i]) { allIn = false; break; }
      }
      if (allIn) resolveRound(s, events);
      return { state: s, events };
    }

    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the reveal first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to continue.");
      const aliveCount = s.alive.filter(Boolean).length;
      if (aliveCount <= 1 || s.round + 1 >= s.maxRounds) {
        let best = -1;
        for (let i = 0; i < s.n; i++) if (s.scores[i] > best) best = s.scores[i];
        s.winners = [];
        for (let i = 0; i < s.n; i++) if (s.scores[i] === best) s.winners.push(i);
        s.phase = "over";
        events.push({ type: "over", winners: s.winners.slice() });
      } else {
        s.round += 1;
        s.phase = "echo";
        s.submitted = new Array(s.n).fill(false);
        s.attempts = new Array(s.n).fill(null);
        s.lastReveal = null;
        events.push({ type: "round", round: s.round + 1 });
      }
      return { state: s, events };
    }

    throw new Error("Unknown action: " + action.type);
  }

  function view(state, p) {
    const isSeat = Number.isInteger(p) && p >= 0 && p < state.n;
    const isRevealOrOver = state.phase === "reveal" || state.phase === "over";
    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      maxRounds: state.maxRounds,
      round: state.round,
      phase: state.phase,
      pattern: currentPattern(state),
      rule: ruleFor(state.round),
      answer: answerFor(state),
      alive: state.alive.slice(),
      submitted: state.submitted.slice(),
      myAlive: isSeat ? state.alive[p] : false,
      mySubmitted: isSeat ? state.submitted[p] : false,
      streaks: state.streaks.slice(),
      scores: state.scores.slice(),
      still: (state.still || []).slice(),
      ghostDone: isSeat ? (state.ghostRound || [])[p] === state.round : false,
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? { ...state.lastReveal, results: state.lastReveal.results.map(r => ({ ...r })) }
        : null,
      winners: state.winners.slice(),
      winner,
      strings: STRINGS
    };
  }

  function isOver(state) {
    return state.phase === "over";
  }

  function autoNext(state) {
    return state.phase === "reveal" ? { key: "r" + state.round, seat: 0, action: { type: "next" }, after: 3000 } : null;
  }
  function awards(state) {
    const out = [], seats = Array.from({ length: state.n }, (_, i) => i);
    const give = (vals, least, title, detail) => { const m = Math.max(...vals); if (m >= least) vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    give(seats.map(i => (state.streaks[i] ? START_LEN + state.streaks[i] - 1 : 0)), START_LEN + 1, "Elephant memory", "Echoed {n} pads in a row");
    give(seats.map(i => (state.still || [])[i] || 0), 1, "Still got it", "Perfect rows after going out: {n}");
    give(seats.map(i => state.streaks[i] || 0), 2, "Survivor", "Rounds matched: {n}");
    return out;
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
    if (v.phase === "reveal") return { type: "next" };
    const lv = level === "easy" || level === "hard" ? level : "medium";
    const errRate = lv === "hard" ? 0.02 : lv === "medium" ? 0.09 : 0.22;
    const seq = v.answer.map(pad => rand() < errRate ? (pad + 1 + Math.floor(rand() * 3)) % 4 : pad);
    return { type: "echo", seq };
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "echo",
    minPlayers: 2,
    maxPlayers: 8,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    deadline,
    ranking,
    onlineOptions: ["maxRounds"],
    autoNext,
    awards,
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
