/* Lonely Number — simultaneous lowest-unique-number game engine */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VALID_ROUNDS = [5, 8, 12];
  const ROUND_POINTS = 3;

  const STRINGS = {
    title: "Lonely Number",
    pickPrompt: "Pick a secret number, then lock it in.",
    lockedWait: "Locked in. Waiting for the rest of the room.",
    revealWin: "won with the lowest unique number",
    revealNone: "No unique number this round — nobody scores.",
    overTitle: "Final Standings"
  };

  function newGame(config, rng) {
    const n = Math.max(3, Math.min(8, (config && config.players) | 0 || 3));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqRounds = config && config.options ? Number(config.options.rounds) : 8;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 8;
    const maxNum = n + 3;

    return {
      n,
      names,
      options: { rounds: totalRounds },
      totalRounds,
      maxNum,
      round: 0,
      phase: "pick", // "pick" | "reveal" | "over"
      picks: new Array(n).fill(null),
      locked: new Array(n).fill(false),
      scores: new Array(n).fill(0),
      history: [],
      lastReveal: null,
      winners: []
    };
  }

  // every third round turns over: the highest number nobody else picked wins
  const ruleFor = round => (round % 3 === 2 ? "high" : "low");

  function resolveRound(s, events) {
    const counts = {};
    for (let i = 0; i < s.n; i++) {
      const v = s.picks[i];
      if (v != null) counts[v] = (counts[v] || 0) + 1;
    }
    let winningNumber = null;
    let roundWinner = null;
    const high = ruleFor(s.round) === "high";
    for (let k = 1; k <= s.maxNum; k++) {
      const num = high ? s.maxNum + 1 - k : k;
      if (counts[num] === 1) {
        winningNumber = num;
        roundWinner = s.picks.indexOf(num);
        break;
      }
    }
    const gained = new Array(s.n).fill(0);
    if (roundWinner !== null && roundWinner >= 0) {
      s.scores[roundWinner] += ROUND_POINTS;
      gained[roundWinner] = ROUND_POINTS;
    }
    const record = {
      round: s.round + 1,
      picks: s.picks.slice(),
      winningNumber,
      winner: roundWinner,
      gained
    };
    s.history.push(record);
    s.lastReveal = record;
    s.phase = "reveal";
    events.push({
      type: "revealed",
      round: record.round,
      winningNumber,
      winner: roundWinner,
      gained: gained.slice()
    });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) {
      if (!state.locked[i]) out.push(i);
    }
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (!Number.isInteger(p) || p < 0 || p >= state.n) return [];
    if (state.phase === "reveal") {
      return p === 0 ? [{ type: "next" }] : [];
    }
    if (state.phase === "pick") {
      if (state.locked[p]) return [];
      const out = [];
      for (let num = 1; num <= state.maxNum; num++) {
        out.push({ type: "lock", n: num });
      }
      if (state.picks[p] !== null) {
        out.push({ type: "lock" });
      }
      return out;
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");
    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    const s = {
      ...state,
      picks: state.picks.slice(),
      locked: state.locked.slice(),
      scores: state.scores.slice(),
      history: state.history.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "pick") {
      if (s.phase !== "pick") throw new Error("Numbers are closed for this round.");
      if (s.locked[p]) throw new Error("You have already locked in your number.");
      const num = Number(action.n);
      if (!Number.isInteger(num) || num < 1 || num > s.maxNum) {
        throw new Error("Pick a whole number from 1 to " + s.maxNum + ".");
      }
      s.picks[p] = num;
      events.push({ type: "picked", player: p });
      return { state: s, events };
    }

    if (action.type === "lock") {
      if (s.phase !== "pick") throw new Error("Numbers are closed for this round.");
      if (s.locked[p]) throw new Error("You have already locked in your number.");
      if (action.n !== undefined && action.n !== null) {
        const num = Number(action.n);
        if (!Number.isInteger(num) || num < 1 || num > s.maxNum) {
          throw new Error("Pick a whole number from 1 to " + s.maxNum + ".");
        }
        s.picks[p] = num;
      }
      if (s.picks[p] === null) throw new Error("Pick a number before locking in.");
      s.locked[p] = true;
      events.push({ type: "locked", player: p });

      let allLocked = true;
      for (let i = 0; i < s.n; i++) {
        if (!s.locked[i]) { allLocked = false; break; }
      }
      if (allLocked) resolveRound(s, events);
      return { state: s, events };
    }

    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the round to be revealed first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to advance.");
      if (s.round + 1 >= s.totalRounds) {
        let best = -1;
        for (let i = 0; i < s.n; i++) if (s.scores[i] > best) best = s.scores[i];
        const winners = [];
        for (let i = 0; i < s.n; i++) if (s.scores[i] === best) winners.push(i);
        s.phase = "over";
        s.winners = winners;
        events.push({ type: "over", winners: winners.slice() });
      } else {
        s.round += 1;
        s.phase = "pick";
        s.picks = new Array(s.n).fill(null);
        s.locked = new Array(s.n).fill(false);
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
      totalRounds: state.totalRounds,
      maxNum: state.maxNum,
      rule: ruleFor(state.round),
      round: state.round,
      phase: state.phase,
      scores: state.scores.slice(),
      locked: state.locked.slice(),
      myPick: isSeat ? state.picks[p] : null,
      myLocked: isSeat ? state.locked[p] : false,
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? {
            round: state.lastReveal.round,
            picks: state.lastReveal.picks.slice(),
            winningNumber: state.lastReveal.winningNumber,
            winner: state.lastReveal.winner,
            gained: state.lastReveal.gained.slice()
          }
        : null,
      history: state.history.map(h => ({
        round: h.round,
        picks: h.picks.slice(),
        winningNumber: h.winningNumber,
        winner: h.winner,
        gained: h.gained.slice()
      })),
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

  /* The reveal: everybody has the same Next button, and it presses itself once the numbers have landed (docs/game-contract.md, "Room extras"). */
  function autoNext(state) {
    if (state.phase !== "reveal") return null;
    const counts = {}; state.picks.forEach(v => { if (v != null) counts[v] = (counts[v] || 0) + 1; });
    const clashes = Object.values(counts).filter(c => c > 1).length;
    return { key: "reveal" + state.round, seat: 0, action: { type: "next" }, after: 1000 + state.n * 380 + clashes * 320 };
  }

  /* Small prizes for the ending, best first. Everything comes from the rounds that were played, so an old save works too. */
  function awards(state) {
    const out = [], hist = state.history, seats = Array.from({ length: state.n }, (_, i) => i);
    const add = (seat, title, detail, vars) => out.push({ seat, title, detail, vars: vars || {} });
    const picks = i => hist.map(h => h.picks[i]), clash = i => hist.filter(h => h.picks[i] != null && h.picks.filter(x => x === h.picks[i]).length > 1).length;
    const top = (score, least) => { const v = seats.map(score), m = Math.max(...v); return m >= least ? seats.filter(i => v[i] === m).map(i => [i, m]) : []; };
    const most = arr => { const c = {}; let n = 0, w = null; arr.forEach(x => { if (x == null) return; c[x] = (c[x] || 0) + 1; if (c[x] > n) { n = c[x]; w = x; } }); return [w, n]; };
    const wins = hist.filter(h => h.winner != null);
    if (hist.length < 3) return out;
    const streak = i => { let b = 0, r = 0; hist.forEach(h => { r = h.winner === i ? r + 1 : 0; b = Math.max(b, r); }); return b; };
    top(streak, 2).forEach(([i, m]) => add(i, "On a roll", "Won {n} rounds in a row", { n: m }));
    top(clash, 2).forEach(([i, m]) => add(i, "Never alone", "Same number as somebody else {n} times", { n: m }));
    seats.filter(i => clash(i) === 0).forEach(i => add(i, "Lone wolf", "Nobody ever picked the same number"));
    seats.map(i => [i, most(picks(i))]).filter(x => x[1][1] >= Math.max(3, Math.ceil(hist.length / 2))).sort((a, b) => b[1][1] - a[1][1]).forEach(([i, m]) => add(i, "Creature of habit", "Chose {num} in {n} rounds", { num: m[0], n: m[1] }));
    const bold = wins.filter(h => ruleFor(h.round - 1) === "low").sort((a, b) => b.winningNumber - a.winningNumber)[0];
    if (bold && bold.winningNumber > 2) add(bold.winner, "Brave and right", "Won a lowest round with {num}", { num: bold.winningNumber });
    seats.filter(i => new Set(picks(i)).size >= Math.min(hist.length, state.maxNum) - 1).forEach(i => add(i, "Hard to read", "Used {n} different numbers", { n: new Set(picks(i)).size }));
    /* One off: the round went to a neighbouring number that was picked by somebody else. */
    top(i => wins.filter(h => h.winner !== i && Math.abs(h.picks[i] - h.winningNumber) === 1).length, 2).forEach(([i, m]) => add(i, "So close", "One number away {n} times", { n: m }));
    return out;
  }

  function botDecide(v, ...rest) {
    const a = lowDecide(v, ...rest);
    return v.rule === "high" && v.phase === "pick" && a && a.n != null ? { ...a, n: v.maxNum + 1 - a.n } : a;
  }

  function lowDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (v.phase === "reveal") return { type: "next" };
    if (v.phase !== "pick") return { type: "lock", n: 1 };

    const lv = level === "easy" || level === "hard" ? level : "medium";
    const maxNum = v.maxNum;

    if (lv === "easy") {
      const num = 1 + Math.floor(rand() * maxNum);
      return { type: "lock", n: num };
    }

    if (lv === "medium") {
      // Avoids 1 and 2 most of the time (85%), prefers 3..ceil(maxNum/2)
      const midTop = Math.max(3, Math.ceil(maxNum / 2));
      const r = rand();
      let num;
      if (r < 0.15) {
        num = 1 + Math.floor(rand() * Math.min(2, maxNum));
      } else if (r < 0.82 && midTop >= 3) {
        num = 3 + Math.floor(rand() * (midTop - 3 + 1));
      } else {
        const hiStart = Math.min(maxNum, midTop + 1);
        num = hiStart + Math.floor(rand() * (maxNum - hiStart + 1));
      }
      return { type: "lock", n: Math.max(1, Math.min(maxNum, num)) };
    }

    // Hard: track each opponent's past picks from revealed history and pick the
    // lowest number with the highest estimated probability of being uniquely lowest.
    const me = v.seat;
    const hist = Array.isArray(v.history) ? v.history : [];
    const oppSeats = [];
    for (let i = 0; i < v.n; i++) {
      if (i !== me) oppSeats.push(i);
    }

    // Build Laplace-smoothed probability table p[oppIdx][num]
    const prior = 1.0;
    const denom = hist.length + prior * maxNum;
    const probs = oppSeats.map(seat => {
      const arr = new Array(maxNum + 1).fill(prior);
      for (let h = 0; h < hist.length; h++) {
        const pk = hist[h].picks[seat];
        if (pk >= 1 && pk <= maxNum) arr[pk] += 1;
      }
      for (let num = 1; num <= maxNum; num++) arr[num] /= denom;
      return arr;
    });

    // Save counts in mem for inspection/continuity
    if (mem && typeof mem === "object") {
      mem.seenRounds = hist.length;
    }

    // Probability that number y is uniquely chosen by some opponent
    const pOppUnique = new Array(maxNum + 1).fill(0);
    const pNoOpp = new Array(maxNum + 1).fill(1);
    for (let num = 1; num <= maxNum; num++) {
      let none = 1;
      for (let j = 0; j < probs.length; j++) none *= (1 - probs[j][num]);
      pNoOpp[num] = none;
      let uniq = 0;
      for (let j = 0; j < probs.length; j++) {
        let othersNone = 1;
        for (let k = 0; k < probs.length; k++) {
          if (k !== j) othersNone *= (1 - probs[k][num]);
        }
        uniq += probs[j][num] * othersNone;
      }
      pOppUnique[num] = uniq;
    }

    let bestNum = 1;
    let bestScore = -1;
    let noLowerWin = 1;
    for (let num = 1; num <= maxNum; num++) {
      // Win prob = nobody else picks num AND no smaller number was uniquely won by an opponent
      const winProb = pNoOpp[num] * noLowerWin;
      // Slight preference for lower numbers on near-ties, plus tiny jitter to avoid deterministic lockstep
      const score = winProb - num * 1e-4 + rand() * 5e-4;
      if (score > bestScore) {
        bestScore = score;
        bestNum = num;
      }
      noLowerWin *= Math.max(0, 1 - pOppUnique[num]);
    }

    return { type: "lock", n: bestNum };
  }

  function autoplay(state, p, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (state.phase === "reveal") return { type: "next" };
    const num = 1 + Math.floor(rand() * state.maxNum);
    return { type: "lock", n: num };
  }

  return {
    id: "lonely",
    minPlayers: 3,
    maxPlayers: 8,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    autoNext,
    awards,
    ranking,
    onlineOptions: ["rounds"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
