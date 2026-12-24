/* Ballpark Wager: rules engine. Contract: games/wager/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Two secret simultaneous phases per round:
     1. `guess`: every player enters a whole-number estimate (hidden until all submit).
     2. `bet`: guesses sort ascending into slots with odds (median 2:1, adjacent 3:1, outer 4:1/5:1,
        and "All Too High" at 6:1). Each player secretly places 1 or 2 free tokens on up to 2 slots.
     3. `reveal`: true answer revealed; winning slot is highest guess <= answer (or "low" if all over).
        Winning bets pay `amount * odds`; author(s) of the winning guess earn +3 bonus chips. */
(function (root) {
"use strict";

const QUESTIONS = typeof require === "function"
  ? require("./content/questions.json")
  : (root.GameContent || {})["wager/questions"] || [];

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(12, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ rounds: 7, startingChips: 4 }, config && config.options);
  const pool = QUESTIONS.length ? QUESTIONS : [{ q: "How many keys are on a standard grand piano?", answer: 88, unit: "keys" }];
  const avoid = new Set(o.avoid || []), fresh = pool.filter((c, i) => !avoid.has(i));
  const deck = shuffle(fresh.length >= 15 ? fresh : pool, rng);
  const reqRounds = Number(o.rounds) || 7;
  const totalRounds = Math.max(1, Math.min(deck.length, Math.min(15, reqRounds)));
  const startingChips = Math.max(0, Math.min(20, Number(o.startingChips) || 4));
  const cards = deck.slice(0, totalRounds).map(c => ({ q: c.q, answer: Number(c.answer), unit: c.unit || "" }));

  return {
    n,
    names,
    options: { rounds: totalRounds, startingChips },
    phase: "guess",
    round: 1,
    totalRounds,
    cards,
    guesses: Array(n).fill(null),
    slots: null,
    betsByPlayer: Array(n).fill(null),
    winningSlot: null,
    deltas: null,
    history: [],
    chips: Array(n).fill(startingChips)
  };
}

function currentCard(s) {
  return s.cards[Math.min(s.round - 1, s.cards.length - 1)];
}

function firstNull(arr) {
  const idx = arr.indexOf(null);
  return idx >= 0 ? idx : 0;
}

function buildSlots(guesses) {
  const map = new Map();
  guesses.forEach((val, idx) => {
    if (!map.has(val)) map.set(val, []);
    map.get(val).push(idx);
  });
  const vals = Array.from(map.keys()).sort((a, b) => a - b);
  const mid = Math.floor((vals.length - 1) / 2);
  const slots = [{ id: "low", label: "All Too High", value: null, authors: [], odds: 6 }];
  vals.forEach((val, i) => {
    const dist = Math.abs(i - mid);
    const odds = Math.min(5, 2 + dist);
    slots.push({
      id: "s" + i,
      label: String(val),
      value: val,
      authors: map.get(val).slice(),
      odds
    });
  });
  return slots;
}

function flattenBets(betsByPlayer) {
  const out = [];
  betsByPlayer.forEach((list, player) => {
    if (!Array.isArray(list)) return;
    for (const b of list) out.push({ player, slotId: b.slotId, amount: b.amount });
  });
  return out;
}

function view(s, p) {
  const card = currentCard(s);
  const isGuess = s.phase === "guess";
  const isBet = s.phase === "bet";
  const isReveal = s.phase === "reveal" || s.phase === "over";
  const submitted = isGuess
    ? s.guesses.map(g => g !== null)
    : isBet
      ? s.betsByPlayer.map(b => b !== null)
      : Array(s.n).fill(true);

  const v = {
    phase: s.phase,
    round: s.round,
    totalRounds: s.totalRounds,
    me: typeof p === "number" ? p : null,
    turn: isGuess ? firstNull(s.guesses) : isBet ? firstNull(s.betsByPlayer) : 0,
    question: { q: card.q, unit: card.unit },
    submitted,
    chips: s.chips.slice()
  };

  if (isGuess && typeof p === "number" && p >= 0 && p < s.n) {
    v.myGuess = s.guesses[p];
  }
  if (!isGuess && s.slots) {
    v.slots = s.slots.map(sl => ({
      id: sl.id,
      label: sl.label,
      value: sl.value,
      authors: sl.authors.slice(),
      odds: sl.odds
    }));
  }
  if (isBet && typeof p === "number" && p >= 0 && p < s.n) {
    v.myBets = s.betsByPlayer[p] ? s.betsByPlayer[p].map(b => ({ slotId: b.slotId, amount: b.amount })) : [];
  }
  if (isReveal) {
    v.bets = flattenBets(s.betsByPlayer);
    v.answer = card.answer;
    v.winningSlot = s.winningSlot;
    v.deltas = s.deltas ? s.deltas.slice() : Array(s.n).fill(0);
  }
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "reveal") return [0];
  if (s.phase === "guess") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.guesses[i] === null) out.push(i);
    return out;
  }
  if (s.phase === "bet") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.betsByPlayer[i] === null) out.push(i);
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  if (s.phase === "guess") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || s.guesses[p] !== null) return [];
    return [
      { type: "submitGuess", value: 25 },
      { type: "submitGuess", value: 100 },
      { type: "submitGuess", value: 300 },
      { type: "submitGuess", value: 1000 }
    ];
  }
  if (s.phase === "bet") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || s.betsByPlayer[p] !== null) return [];
    const out = [];
    for (const sl of s.slots) {
      out.push({ type: "placeBets", bets: [{ slotId: sl.id, amount: 2 }] });
    }
    return out;
  }
  return [];
}

function act(s, p, a) {
  if (s.phase === "over") throw new Error("The match is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "submitGuess") {
    if (s.phase !== "guess") throw new Error("Guesses are closed for this round.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.guesses[p] !== null) throw new Error("You have already submitted your guess.");
    const val = Number(a.value);
    if (!Number.isFinite(val) || val < 0) throw new Error("Enter a non-negative whole number.");
    const clean = Math.floor(val);

    const guesses = s.guesses.slice();
    guesses[p] = clean;
    const events = [{ type: "guessSubmitted", player: p }];

    if (guesses.every(g => g !== null)) {
      const slots = buildSlots(guesses);
      events.push({ type: "matSorted", slots: slots.map(sl => Object.assign({}, sl, { authors: sl.authors.slice() })) });
      const ns = Object.assign({}, s, {
        phase: "bet",
        guesses,
        slots,
        betsByPlayer: Array(s.n).fill(null)
      });
      return { state: ns, events };
    }
    return { state: Object.assign({}, s, { guesses }), events };
  }

  if (a.type === "placeBets") {
    if (s.phase !== "bet") throw new Error("Wagering is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.betsByPlayer[p] !== null) throw new Error("You have already locked in your wagers.");
    if (!Array.isArray(a.bets) || a.bets.length < 1 || a.bets.length > 2) {
      throw new Error("Place 1 or 2 wagers on the mat.");
    }
    const validIds = new Set(s.slots.map(sl => sl.id));
    const seen = new Set();
    let totalAmt = 0;
    const cleanBets = [];
    for (const b of a.bets) {
      if (!b || !validIds.has(b.slotId)) throw new Error("Pick a valid slot on the betting mat.");
      if (seen.has(b.slotId)) throw new Error("Combine wagers on the same slot.");
      const amt = Number(b.amount);
      if (!Number.isInteger(amt) || amt < 1 || amt > 2) throw new Error("Wager 1 or 2 tokens per slot.");
      seen.add(b.slotId);
      totalAmt += amt;
      cleanBets.push({ slotId: b.slotId, amount: amt });
    }
    if (totalAmt < 1 || totalAmt > 2) throw new Error("You have 2 betting tokens to place.");

    const betsByPlayer = s.betsByPlayer.slice();
    betsByPlayer[p] = cleanBets;
    const events = [{ type: "betsPlaced", player: p }];

    if (betsByPlayer.every(b => b !== null)) {
      const card = currentCard(s);
      const ans = card.answer;
      let winSlot = s.slots[0]; // "low"
      for (const sl of s.slots) {
        if (sl.value !== null && sl.value <= ans) winSlot = sl;
      }
      const deltas = Array(s.n).fill(0);
      for (const author of winSlot.authors) deltas[author] += 3;
      betsByPlayer.forEach((list, idx) => {
        for (const b of list) {
          if (b.slotId === winSlot.id) deltas[idx] += b.amount * winSlot.odds;
        }
      });
      const chips = s.chips.map((c, i) => c + deltas[i]);
      events.push({ type: "answerRevealed", answer: ans, winningSlot: winSlot.id, deltas: deltas.slice() });
      const ns = Object.assign({}, s, {
        phase: "reveal",
        betsByPlayer,
        winningSlot: winSlot.id,
        deltas,
        chips,
        history: (s.history || []).concat({ deltas: deltas.slice(), closest: winSlot.authors.slice(), won: betsByPlayer.map(list => list.some(b => b.slotId === winSlot.id)),
          odds: winSlot.odds, low: winSlot.value === null, exact: s.guesses.map(g => g === ans) })
      });
      return { state: ns, events };
    }
    return { state: Object.assign({}, s, { betsByPlayer }), events };
  }

  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Finish the round before moving on.");
    if (s.round >= s.totalRounds) {
      return { state: Object.assign({}, s, { phase: "over" }), events: [] };
    }
    const nextRound = s.round + 1;
    const card = s.cards[nextRound - 1];
    const ns = Object.assign({}, s, {
      phase: "guess",
      round: nextRound,
      guesses: Array(s.n).fill(null),
      slots: null,
      betsByPlayer: Array(s.n).fill(null),
      winningSlot: null,
      deltas: null
    });
    return { state: ns, events: [{ type: "questionDrawn", round: nextRound, question: { q: card.q, unit: card.unit } }] };
  }

  throw new Error("Unknown action for Ballpark Wager.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "reveal") return { type: "next" };
  if (s.phase === "guess" && s.guesses[p] === null) return { type: "submitGuess", value: 100 };
  if (s.phase === "bet" && s.betsByPlayer[p] === null) {
    const mid = s.slots[Math.min(s.slots.length - 1, Math.max(1, Math.floor(s.slots.length / 2)))];
    return { type: "placeBets", bets: [{ slotId: mid.id, amount: 2 }] };
  }
  return null;
}

/* ---------------- computer players ----------------
   Three distinct skill levels:
   - easy: noisy estimate (wide spread) and bets randomly across any slot on the mat.
   - medium: moderate estimate and bets on the median (or adjacent) slot.
   - hard: tighter trivia knowledge (stored in `mem.est`) and bets on the highest slot
     <= its estimate, splitting or doubling based on slot odds and proximity to median. */
function gauss(rng) {
  let u = 0, v = 0;
  while (!u) u = rng();
  while (!v) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const GUESS_SIGMA = { easy: 1.1, medium: 0.42, hard: 0.14 };

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "reveal") return { type: "next" };

  if (v.phase === "guess") {
    const known = QUESTIONS.find(x => x.q === (v.question && v.question.q));
    const base = known ? Number(known.answer) : 100;
    const sigma = GUESS_SIGMA[level] || 0.42;
    const mult = Math.exp(gauss(rng) * sigma);
    const est = Math.max(0, Math.round(base * mult));
    if (mem) mem.est = est;
    return { type: "submitGuess", value: est };
  }

  if (v.phase === "bet") {
    const slots = v.slots || [];
    if (level === "easy") {
      const pick = slots[Math.floor(rng() * slots.length)];
      return { type: "placeBets", bets: [{ slotId: pick.id, amount: 2 }] };
    }
    const numSlots = slots.filter(sl => sl.value !== null);
    const est = (mem && typeof mem.est === "number")
      ? mem.est
      : (numSlots[Math.floor(numSlots.length / 2)] || { value: 100 }).value;
    let best = slots[0]; // "low"
    for (const sl of numSlots) {
      if (sl.value <= est) best = sl;
    }
    if (level === "medium") {
      if (rng() < 0.25) {
        const pick = slots[Math.floor(rng() * slots.length)];
        return { type: "placeBets", bets: [{ slotId: pick.id, amount: 2 }] };
      }
      return { type: "placeBets", bets: [{ slotId: best.id, amount: 2 }] };
    }
    // hard: uses tighter estimate + occasional hedge on adjacent lower slot
    const bestIdx = slots.indexOf(best);
    const hedge = bestIdx > 0 && rng() < 0.2 ? slots[bestIdx - 1] : null;
    if (hedge && hedge.id !== best.id) {
      return { type: "placeBets", bets: [{ slotId: best.id, amount: 1 }, { slotId: hedge.id, amount: 1 }] };
    }
    return { type: "placeBets", bets: [{ slotId: best.id, amount: 2 }] };
  }
  return null;
}

function autoNext(s) {
  return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 4000 } : null;
}

function used(s) {
  return (s.cards || []).slice(0, s.round).map(c => QUESTIONS.findIndex(q => q.q === c.q)).filter(i => i >= 0);
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(seats.map(i => h.filter(r => r.exact[i]).length), 1, "Spot on", "Guessed the exact answer {n} times");
  top(seats.map(i => h.filter(r => r.closest.includes(i)).length), 2, "Sharp guesser", "Had the winning guess {n} times");
  top(seats.map(i => h.filter(r => r.won[i]).length), 3, "Lucky chips", "Bet on the right square {n} times");
  top(seats.map(i => Math.max(...h.map(r => r.deltas[i]))), 6, "Big payday", "Won {n} chips in one round");
  top(seats.map(i => h.filter(r => !r.won[i]).length), 4, "Heart over head", "Bet on the wrong square {n} times");
  return out;
}

const GameEngine = {
  id: "wager",
  minPlayers: 3,
  maxPlayers: 12,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.chips;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn,
  autoplay,
  onlineOptions: ["rounds", "startingChips"],
  autoNext,
  awards,
  used,
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
