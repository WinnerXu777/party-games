/* One Word Clue: rules engine. Contract: games/clue/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Co-op word guessing:
     - Everyone except the guesser sees the mystery word and writes ONE single-word clue.
     - Duplicate/same-root clues (and clues matching the mystery word) cancel out in `review`.
     - Guesser sees only surviving clues (no mystery word, no authors until `result`).
     - Correct guess: +1 point; wrong guess: loses an extra card from the deck; pass: 0 change. */
(function (root) {
"use strict";

const WORD_DATA = typeof require === "function"
  ? require("./content/words.json")
  : (root.GameContent || {})["clue/words"] || { words: [] };

const FALLBACK_CLUES = [
  "Bright", "Shadow", "Motion", "Timber", "Velvet", "Spark", "Horizon", "Signal",
  "Canyon", "Drift", "Marble", "Copper", "Breeze", "Lantern", "Summit", "Harbor"
];
/* the computer players' clue words for each mystery word (content/words.json) */
const cluesFor = word => {
  const own = WORD_DATA.clues && WORD_DATA.clues[word];
  const list = (own && own.length ? own : FALLBACK_CLUES).filter(c => normWord(c) !== normWord(word));
  return list.length ? list : FALLBACK_CLUES;
};

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function normWord(w) {
  let s = String(w == null ? "" : w).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (s.length > 5 && s.endsWith("ing")) s = s.slice(0, -3);
  else if (s.length > 4 && s.endsWith("ies")) s = s.slice(0, -3) + "y";
  else if (s.length > 4 && /(sh|ch|x|z|ss|o)es$/.test(s)) s = s.slice(0, -2);
  else if (s.length > 4 && s.endsWith("ed")) s = s.slice(0, -2);
  else if (s.length > 3 && s.endsWith("s")) s = s.slice(0, -1);
  return s;
}

function buildDeck(rng, avoid) {
  const list = Array.isArray(WORD_DATA.words) && WORD_DATA.words.length
    ? WORD_DATA.words
    : ["Lighthouse", "Compass", "Volcano", "Anchor", "Hammock", "Umbrella", "Telescope", "Cactus"];
  const skip = new Set(avoid || []), fresh = list.filter((_, i) => !skip.has(i));
  return shuffle(fresh.length >= 30 ? fresh : list, rng);
}

function firstNonGuesser(n, guesser) {
  return (guesser + 1) % n;
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(8, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ rounds: 13, wordPack: "general" }, config && config.options);
  const totalRounds = Math.max(1, Math.min(20, Number(o.rounds) || 13));
  const deck = buildDeck(rng, config && config.options && config.options.avoid);
  const word = deck.pop();

  return {
    n,
    names,
    options: { rounds: totalRounds, wordPack: o.wordPack || "general" },
    phase: "pickGuesser",
    round: 1,
    totalRounds,
    cardsLeft: totalRounds - 1,
    guesser: 0,
    word,
    deck,
    submissions: Array(n).fill(null),
    clues: [],
    guess: null,
    correct: null,
    score: 0,
    history: []
  };
}

function view(s, p) {
  const isResult = s.phase === "result" || s.phase === "over";
  const isReviewOrGuess = s.phase === "review" || s.phase === "guess";
  const isGuesser = typeof p === "number" && p === s.guesser;
  const canSeeWord = isResult || ((s.phase === "writeClues" || s.phase === "review") && typeof p === "number" && !isGuesser);

  const v = {
    phase: s.phase,
    round: s.round,
    totalRounds: s.totalRounds,
    me: typeof p === "number" ? p : null,
    guesser: s.guesser,
    turn: (s.phase === "pickGuesser" || s.phase === "guess" || s.phase === "result")
      ? s.guesser
      : s.phase === "review"
        ? firstNonGuesser(s.n, s.guesser)
        : null,
    submitted: s.submissions.map((sub, i) => i !== s.guesser && sub !== null),
    clues: (isReviewOrGuess || isResult)
      ? s.clues.map(c => (isResult ? { text: c.text, crossedOut: c.crossedOut, by: c.by } : { text: c.text, crossedOut: c.crossedOut }))
      : [],
    guess: s.guess,
    score: s.score
  };
  if (canSeeWord) v.word = s.word;
  if (isResult) v.correct = s.correct;
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "pickGuesser" || s.phase === "guess" || s.phase === "result") return [s.guesser];
  if (s.phase === "review") return [firstNonGuesser(s.n, s.guesser)];
  if (s.phase === "writeClues") {
    const out = [];
    for (let i = 0; i < s.n; i++) {
      if (i !== s.guesser && s.submissions[i] === null) out.push(i);
    }
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "pickGuesser") return p === s.guesser ? [{ type: "seen" }] : [];
  if (s.phase === "writeClues") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || p === s.guesser || s.submissions[p] !== null) return [];
    return [{ type: "clue", word: cluesFor(s.word)[(s.round + p) % cluesFor(s.word).length] }];
  }
  if (s.phase === "review") {
    if (p !== firstNonGuesser(s.n, s.guesser)) return [];
    return [{ type: "confirmReview" }];
  }
  if (s.phase === "guess") {
    if (p !== s.guesser) return [];
    return [{ type: "guess", word: "Lighthouse" }, { type: "pass" }];
  }
  if (s.phase === "result") return p === s.guesser ? [{ type: "next" }] : [];
  return [];
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The game is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "seen") {
    if (s.phase !== "pickGuesser") throw new Error("Clue writing has already started.");
    return {
      state: Object.assign({}, s, { phase: "writeClues", submissions: Array(s.n).fill(null), clues: [] }),
      events: []
    };
  }

  if (a.type === "clue") {
    if (s.phase !== "writeClues") throw new Error("Clue writing is closed right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (p === s.guesser) throw new Error("The guesser does not write a clue.");
    if (s.submissions[p] !== null) throw new Error("You have already submitted your clue.");
    const raw = String(a.word == null ? "" : a.word).trim();
    if (!raw || !/^[A-Za-z0-9']+$/.test(raw) || raw.length > 28) {
      throw new Error("Write ONE single word using letters or numbers (no spaces).");
    }

    const submissions = s.submissions.slice();
    submissions[p] = raw;
    const events = [{ type: "clueIn", player: p }];

    let allIn = true;
    for (let i = 0; i < s.n; i++) {
      if (i !== s.guesser && submissions[i] === null) { allIn = false; break; }
    }
    if (allIn) {
      const targetNorm = normWord(s.word);
      const rawClues = [];
      for (let i = 0; i < s.n; i++) {
        if (i !== s.guesser) rawClues.push({ text: submissions[i], by: i, norm: normWord(submissions[i]) });
      }
      const counts = {};
      for (const c of rawClues) counts[c.norm] = (counts[c.norm] || 0) + 1;
      const clues = rawClues.map((c, idx) => {
        const dup = counts[c.norm] > 1;
        const sameAsWord = c.norm === targetNorm;
        const crossedOut = dup || sameAsWord;
        if (crossedOut) events.push({ type: "crossedOut", index: idx, reason: sameAsWord ? "matches word" : "duplicate" });
        return { text: c.text, by: c.by, crossedOut };
      });
      return { state: Object.assign({}, s, { phase: "review", submissions, clues }), events };
    }
    return { state: Object.assign({}, s, { submissions }), events };
  }

  if (a.type === "flag") {
    if (s.phase !== "review") throw new Error("Duplicate review is not open right now.");
    if (p === s.guesser) throw new Error("The guesser cannot review clues.");
    const idx = a.index;
    if (!Number.isInteger(idx) || idx < 0 || idx >= s.clues.length) throw new Error("Invalid clue index.");
    const clues = s.clues.map((c, i) => (i === idx ? Object.assign({}, c, { crossedOut: !c.crossedOut }) : Object.assign({}, c)));
    return { state: Object.assign({}, s, { clues }), events: [{ type: "crossedOut", index: idx, reason: "manual" }] };
  }

  if (a.type === "confirmReview") {
    if (s.phase !== "review") throw new Error("Review is not open right now.");
    if (p === s.guesser) throw new Error("The guesser cannot confirm review.");
    return { state: Object.assign({}, s, { phase: "guess" }), events: [] };
  }

  if (a.type === "guess") {
    if (s.phase !== "guess") throw new Error("It is not time to guess.");
    if (p !== s.guesser) throw new Error("Only the guesser may submit a guess.");
    const raw = String(a.word == null ? "" : a.word).trim().slice(0, 40);
    if (!raw) throw new Error("Type a guess or tap Pass.");
    const correct = normWord(raw) === normWord(s.word);
    const score = s.score + (correct ? 1 : 0);
    // Wrong guess costs 1 extra card from the deck
    const cardsLeft = correct ? s.cardsLeft : Math.max(0, s.cardsLeft - 1);
    return {
      state: Object.assign({}, s, { phase: "result", guess: raw, correct, score, cardsLeft, history: record(s, raw, correct) }),
      events: [{ type: "guessMade", word: raw }, { type: "result", correct }]
    };
  }

  if (a.type === "pass") {
    if (s.phase !== "guess") throw new Error("You can only pass during the guess phase.");
    if (p !== s.guesser) throw new Error("Only the guesser may pass.");
    return {
      state: Object.assign({}, s, { phase: "result", guess: null, correct: false, history: record(s, null, false) }),
      events: [{ type: "result", correct: false }]
    };
  }

  if (a.type === "next") {
    if (s.phase !== "result") throw new Error("Finish the round before advancing.");
    if (s.cardsLeft <= 0) {
      return { state: Object.assign({}, s, { phase: "over" }), events: [{ type: "gameOver", score: s.score }] };
    }
    let deck = s.deck.slice();
    if (!deck.length) deck = buildDeck(rng);
    const word = deck.pop();
    const nextGuesser = (s.guesser + 1) % s.n;
    return {
      state: Object.assign({}, s, {
        phase: "pickGuesser",
        round: s.round + 1,
        cardsLeft: s.cardsLeft - 1,
        guesser: nextGuesser,
        word,
        deck,
        submissions: Array(s.n).fill(null),
        clues: [],
        guess: null,
        correct: null
      }),
      events: []
    };
  }

  throw new Error("Unknown action for One Word Clue.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "pickGuesser") return { type: "seen" };
  if (s.phase === "writeClues" && p !== s.guesser && s.submissions[p] === null) {
    return { type: "clue", word: cluesFor(s.word)[(s.round + p) % cluesFor(s.word).length] };
  }
  if (s.phase === "review") return { type: "confirmReview" };
  if (s.phase === "guess") return { type: "pass" };
  if (s.phase === "result") return { type: "next" };
  return null;
}

const record = (s, guess, correct) => (s.history || []).concat([{ round: s.round, word: s.word, guesser: s.guesser, clues: s.clues, guess, correct }]);

function autoNext(s) {
  return s.phase === "result" ? { key: "r" + s.round, seat: s.guesser, action: { type: "next" }, after: 2600 } : null;
}

function used(s) {
  const at = new Map((WORD_DATA.words || []).map((w, i) => [w, i]));
  return (s.history || []).map(r => r.word).concat(s.word).map(w => at.get(w)).filter((i, k, a) => i != null && a.indexOf(i) === k);
}

function awards(s) {
  const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const mine = (i, fn) => h.reduce((t, r) => t + r.clues.filter(c => c.by === i && fn(c, r)).length, 0);
  top(seats.map(i => h.filter(r => r.guesser === i && r.correct).length), 1, "Mind reader", "Words guessed right: {n}");
  top(seats.map(i => mine(i, (c, r) => !c.crossedOut && r.correct)), 1, "Signal flare", "{n} clues led to the answer");
  top(seats.map(i => mine(i, c => !c.crossedOut)), 2, "One of a kind", "Kept {n} clues on the board");
  top(seats.map(i => mine(i, c => c.crossedOut)), 1, "Great minds", "Clues cancelled out: {n}");
  return out;
}

/* ---------------- computer players ----------------
   Co-op word game: bots pick a single-word clue from a deterministic pool seeded by the
   mystery word (easy picks index 0 so bots often clash; hard offsets by seat to avoid
   duplicates). As guesser, bots pass if all clues cancelled out, else guess a word. */
function hashWord(w) {
  let h = 0;
  const s = String(w || "").toLowerCase();
  for (let i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0;
  return h;
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "pickGuesser") return { type: "seen" };
  if (v.phase === "review") return { type: "confirmReview" };
  if (v.phase === "result") return { type: "next" };
  if (v.phase === "writeClues") {
    const list = cluesFor(v.word), me = typeof v.me === "number" ? v.me : 0;
    /* easy players reach for the obvious words and often clash; hard ones spread out by seat */
    const idx = level === "easy" ? Math.floor(rng() * Math.min(3, list.length)) : level === "medium" ? Math.floor(rng() * list.length) : (hashWord(v.word) + me) % list.length;
    return { type: "clue", word: list[idx] };
  }
  if (v.phase === "guess") {
    const alive = (v.clues || []).filter(c => !c.crossedOut).map(c => normWord(c.text));
    if (!alive.length) return { type: "pass" };
    let best = [], top = 0;
    for (const w of WORD_DATA.words || []) {
      const own = (WORD_DATA.clues && WORD_DATA.clues[w] || []).map(normWord);
      const hits = alive.filter(c => own.includes(c)).length;
      if (hits > top) { top = hits; best = [w]; } else if (hits === top && hits) best.push(w);
    }
    const skill = level === "easy" ? 0.45 : level === "medium" ? 0.7 : 0.92;
    if (best.length && rng() < skill) return { type: "guess", word: best[Math.floor(rng() * best.length)] };
    if (!best.length || rng() < 0.5) return { type: "pass" };
    const words = WORD_DATA.words;
    return { type: "guess", word: words[Math.floor(rng() * words.length)] };
  }
  return null;
}

const GameEngine = {
  id: "clue",
  minPlayers: 3,
  maxPlayers: 8,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  series: false,
  waitingOn,
  autoplay,
  onlineOptions: ["rounds"],
  autoNext,
  used,
  awards,
  botLevels: ["easy", "medium", "hard"],
  botDecide,
  _normWord: normWord
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
