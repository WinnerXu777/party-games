/* Ballpark — simultaneous numeric estimation trivia with server deadline & 3-level bots */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const VALID_ROUNDS = [5, 8, 12];
  const ROUND_MS = 20000;

  const STRINGS = {
    title: "Ballpark",
    prompt: "Enter your best estimate before time runs out.",
    overTitle: "Final Scoreboard"
  };

  function loadBank() {
    if (typeof require === "function") {
      try { return require("./content/questions.json"); } catch (e) {}
    }
    if (root && root.GameContent && Array.isArray(root.GameContent["ballpark/questions"])) {
      return root.GameContent["ballpark/questions"];
    }
    return [];
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function newGame(config, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const n = Math.max(2, Math.min(8, (config && config.players) | 0 || 4));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqRounds = config && config.options ? Number(config.options.rounds) : 5;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 5;
    const bank = loadBank();
    const avoid = new Set((config && config.options && config.options.avoid) || []), fresh = bank.filter((q, i) => !avoid.has(i));
    const deck = shuffle(fresh.length >= totalRounds ? fresh : bank, rand).slice(0, Math.min(totalRounds, bank.length));

    return {
      n,
      names,
      options: { rounds: totalRounds },
      totalRounds: deck.length,
      deck,
      round: 0,
      phase: "guess", // "guess" | "reveal" | "over"
      guesses: new Array(n).fill(null),
      scores: new Array(n).fill(0),
      streak: new Array(n).fill(0),
      history: [],
      lastReveal: null,
      winners: []
    };
  }

  function deadline(state) {
    if (state.phase === "guess") {
      return { key: "r" + state.round + ":guess", ms: ROUND_MS, action: { type: "timeUp" } };
    }
    return null;
  }

  function resolveRound(s, events) {
    const q = s.deck[s.round];
    const dists = [];
    for (let i = 0; i < s.n; i++) {
      if (s.guesses[i] !== null) {
        dists.push({ seat: i, guess: s.guesses[i], diff: Math.abs(s.guesses[i] - q.answer) });
      }
    }
    dists.sort((a, b) => a.diff - b.diff);

    const gained = new Array(s.n).fill(0);
    if (dists.length > 0) {
      const bestDiff = dists[0].diff;
      for (let i = 0; i < dists.length; i++) {
        if (dists[i].diff === bestDiff) gained[dists[i].seat] += 3;
      }
      if (s.n >= 3) {
        const secondEntry = dists.find(d => d.diff > bestDiff);
        if (secondEntry) {
          for (let i = 0; i < dists.length; i++) {
            if (dists[i].diff === secondEntry.diff) gained[dists[i].seat] += 1;
          }
        }
      }
      for (let i = 0; i < dists.length; i++) {
        if (dists[i].diff === 0) gained[dists[i].seat] += 2; // exact bullseye bonus
      }
    }

    for (let i = 0; i < s.n; i++) s.scores[i] += gained[i];
    s.streak = gained.map((g, i) => (g > 0 ? ((s.streak || [])[i] || 0) + 1 : 0));
    const span = Math.max(1, q.max - q.min);
    s.history = (s.history || []).concat({ gained: gained.slice(), streak: s.streak.slice(), off: s.guesses.map(g => (g === null ? null : Math.abs(g - q.answer) / span)), over: s.guesses.map(g => (g === null ? 0 : Math.sign(g - q.answer))) });

    s.lastReveal = {
      round: s.round + 1,
      q: q.q,
      unit: q.unit,
      min: q.min,
      max: q.max,
      answer: q.answer,
      note: q.note,
      guesses: s.guesses.slice(),
      gained: gained.slice()
    };
    s.phase = "reveal";
    events.push({ type: "revealed", round: s.round + 1, answer: q.answer, gained: gained.slice() });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) if (state.guesses[i] === null) out.push(i);
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "guess") {
      if (!Number.isInteger(p) || p < 0 || p >= state.n || state.guesses[p] !== null) return [];
      const q = state.deck[state.round];
      const mid = Math.round((q.min + q.max) / 2);
      return [
        { type: "guess", value: q.min },
        { type: "guess", value: mid },
        { type: "guess", value: q.max }
      ];
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");

    const s = {
      ...state,
      guesses: state.guesses.slice(),
      scores: state.scores.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "timeUp") {
      if (p !== null) throw new Error("Only the round clock can trigger timeUp.");
      if (s.phase !== "guess") throw new Error("No timer is running right now.");
      resolveRound(s, events);
      return { state: s, events };
    }

    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    if (action.type === "guess") {
      if (s.phase !== "guess") throw new Error("Guesses are closed for this round.");
      if (s.guesses[p] !== null) throw new Error("You have already locked in your guess.");
      const q = s.deck[s.round];
      const val = Number(action.value);
      if (!Number.isFinite(val)) throw new Error("Enter a valid number.");
      const clamped = Math.round(val);
      if (clamped < q.min || clamped > q.max) {
        throw new Error(`Enter a number between ${q.min} and ${q.max}.`);
      }
      s.guesses[p] = clamped;
      events.push({ type: "guessed", player: p });

      if (s.guesses.every(g => g !== null)) resolveRound(s, events);
      return { state: s, events };
    }

    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the reveal first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to continue.");
      if (s.round + 1 >= s.totalRounds) {
        let best = -1;
        for (let i = 0; i < s.n; i++) if (s.scores[i] > best) best = s.scores[i];
        s.winners = [];
        for (let i = 0; i < s.n; i++) if (s.scores[i] === best) s.winners.push(i);
        s.phase = "over";
        events.push({ type: "over", winners: s.winners.slice() });
      } else {
        s.round += 1;
        s.phase = "guess";
        s.guesses = new Array(s.n).fill(null);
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
    const q = state.deck[state.round];
    const winner = state.phase === "over"
      ? (state.winners.length === 1 ? state.winners[0] : "draw")
      : null;

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      totalRounds: state.totalRounds,
      round: state.round,
      phase: state.phase,
      question: q ? { id: q.id, q: q.q, unit: q.unit, min: q.min, max: q.max } : null,
      answered: state.guesses.map(g => g !== null),
      myGuess: isSeat ? state.guesses[p] : null,
      scores: state.scores.slice(),
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? { ...state.lastReveal, guesses: state.lastReveal.guesses.slice(), gained: state.lastReveal.gained.slice() }
        : null,
      winners: state.winners.slice(),
      streak: (state.streak || []).slice(),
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

  function autoNext(state) {
    return state.phase === "reveal" ? { key: "r" + state.round, seat: 0, action: { type: "next" }, after: 2000 + state.n * 280 } : null;
  }

  function used(state) {
    const bank = loadBank(), at = new Map(bank.map((q, i) => [q.id, i]));
    return (state.deck || []).slice(0, state.round + 1).map(q => at.get(q.id)).filter(i => i != null);
  }

  function awards(state) {
    const out = [], h = state.history || [], seats = Array.from({ length: state.n }, (_, i) => i);
    if (!h.length) return out;
    const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    top(seats.map(i => h.filter(r => r.off[i] === 0).length), 1, "Bullseye", "Exactly right answers: {n}");
    top(seats.map(i => Math.max(...h.map(r => r.streak[i]))), 3, "Hot streak", "Scored {n} rounds in a row");
    top(seats.map(i => h.filter(r => r.over[i] > 0).length), 3, "Big thinker", "Guessed too high {n} times");
    top(seats.map(i => h.filter(r => r.over[i] < 0).length), 3, "Playing it small", "Guessed too low {n} times");
    let wild = null;
    h.forEach(r => seats.forEach(i => { if (r.off[i] != null && (!wild || r.off[i] > wild.off)) wild = { i, off: r.off[i] }; }));
    if (wild && wild.off > 0.4) out.push({ seat: wild.i, title: "Moon shot", detail: "The boldest miss of the night", vars: {} });
    return out;
  }

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (v.phase === "reveal") return { type: "next" };
    if (!v.question) return { type: "next" };

    const bank = loadBank();
    const full = bank.find(x => x.id === v.question.id);
    const min = v.question.min;
    const max = v.question.max;
    const ans = full ? full.answer : Math.round((min + max) / 2);
    const span = max - min;
    const lv = level === "easy" || level === "hard" ? level : "medium";

    // Symmetric noise around true answer: easy ±35% span, medium ±16% span, hard ±4% span
    const spread = lv === "hard" ? 0.04 : lv === "medium" ? 0.16 : 0.35;
    const offset = (rand() * 2 - 1) * span * spread;
    const val = Math.max(min, Math.min(max, Math.round(ans + offset)));
    return { type: "guess", value: val };
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "ballpark",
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
    onlineOptions: ["rounds"],
    autoNext,
    awards,
    used,
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
