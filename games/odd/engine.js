/* Odd One Out: rules engine. Contract: games/odd/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   - Everyone gets the same secret word except one Odd One, who gets a closely related word.
   - The odd player's view NEVER reveals that they are odd until `result` / `over`.
   - Spoken clue turns -> discuss -> simultaneous secret vote (no self-votes).
   - If the odd one has strictly the most votes (ties = not caught), they get one guess at the
     table word. Odd survives or guesses right: odd +3; odd caught & wrong: correct voters +1.
   - First to `targetScore` (default 10) wins. */
(function (root) {
"use strict";

const WORD_DATA = {                                    // the word pairs per language; a game picks one with options.lang
  en: typeof require === "function" ? require("./content/words.json") : (root.GameContent || {})["odd/words"] || { packs: {} },
  zh: typeof require === "function" ? require("./content/words-zh.json") : (root.GameContent || {})["odd/words-zh"] || { packs: {} }
};
const LANGS = ["en", "zh"], dataFor = lang => WORD_DATA[lang] || WORD_DATA.en;
const FALLBACK = { en: [["Coffee", "Tea"], ["Pancake", "Waffle"]], zh: [["咖啡", "茶"], ["包子", "饺子"]] };

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/* every pair of a language in one list: the positions that used() and options.avoid speak of */
const allPairs = lang => { const packs = dataFor(lang).packs || {}; return Object.keys(packs).reduce((a, k) => a.concat(Array.isArray(packs[k]) ? packs[k] : []), []); };
const pairKey = (a, b) => [String(a), String(b)].sort().join("|");

function buildDeck(wordPack, rng, lang, avoid) {
  const packs = dataFor(lang).packs || {};
  const list = [];
  if (wordPack && wordPack !== "general" && Array.isArray(packs[wordPack])) {
    for (const pair of packs[wordPack]) list.push([String(pair[0]), String(pair[1])]);
  } else {
    for (const k of Object.keys(packs)) {
      if (Array.isArray(packs[k])) {
        for (const pair of packs[k]) list.push([String(pair[0]), String(pair[1])]);
      }
    }
  }
  if (!list.length) list.push(...(FALLBACK[lang] || FALLBACK.en));
  const all = allPairs(lang), skip = new Set((avoid || []).map(i => all[i]).filter(Boolean).map(p => pairKey(p[0], p[1])));
  const fresh = list.filter(p => !skip.has(pairKey(p[0], p[1])));
  return shuffle(fresh.length >= 10 ? fresh : list, rng);
}

function normWord(w) {
  return String(w == null ? "" : w).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");     // letters and digits of any language (Chinese words included)
}

function dealRound(n, deck, wordPack, rng, lang) {
  let d = deck.slice();
  if (!d.length) d = buildDeck(wordPack, rng, lang);
  const pair = d.pop();
  const flip = rng() < 0.5;
  const tableWord = flip ? pair[1] : pair[0];
  const oddWord = flip ? pair[0] : pair[1];
  const odd = Math.floor(rng() * n);
  return { deck: d, tableWord, oddWord, odd };
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(10, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ wordPack: "general", targetScore: 5, clueRounds: 2, lang: "en" }, config && config.options);
  const lang = LANGS.includes(o.lang) ? o.lang : "en";
  const packs = dataFor(lang).packs || {};
  const wordPack = (o.wordPack === "general" || Array.isArray(packs[o.wordPack])) ? o.wordPack : "general";
  const targetScore = Math.max(3, Math.min(25, Number(o.targetScore) || 5));
  const clueRounds = Math.max(1, Math.min(3, Number(o.clueRounds) || 2));

  const dealt = dealRound(n, buildDeck(wordPack, rng, lang, config && config.options && config.options.avoid), wordPack, rng, lang);
  return {
    n,
    names,
    options: { wordPack, targetScore, clueRounds, lang },
    phase: "deal",
    round: 1,
    deck: dealt.deck,
    tableWord: dealt.tableWord,
    oddWord: dealt.oddWord,
    odd: dealt.odd,
    seen: Array(n).fill(false),
    turn: 0,
    clueRound: 1,
    votes: Array(n).fill(null),
    scores: Array(n).fill(0),
    history: [],
    deadline: null
  };
}

function firstUnseen(seen) {
  const i = seen.indexOf(false);
  return i >= 0 ? i : 0;
}
function firstUnvoted(votes) {
  const i = votes.indexOf(null);
  return i >= 0 ? i : 0;
}

function view(s, p) {
  const isResult = s.phase === "result" || s.phase === "over";
  const v = {
    phase: s.phase,
    round: s.round,
    me: typeof p === "number" ? p : null,
    turn: s.phase === "deal"
      ? firstUnseen(s.seen)
      : s.phase === "vote"
        ? firstUnvoted(s.votes)
        : s.turn,
    clueRound: s.clueRound,
    lang: s.options.lang,
    seen: s.seen.slice(),
    voted: s.votes.map(x => x !== null),
    scores: s.scores.slice()
  };
  if (s.phase === "deal" && typeof p === "number" && p >= 0 && p < s.n) {
    v.myWord = p === s.odd ? s.oddWord : s.tableWord;
  }
  if (s.deadline != null) v.deadline = s.deadline;
  if (isResult) {
    v.votes = s.votes.slice();
    v.odd = s.odd;
    v.tableWord = s.tableWord;
  }
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "deal") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (!s.seen[i]) out.push(i);
    return out;
  }
  if (s.phase === "clues") return [s.turn];
  if (s.phase === "discuss" || s.phase === "result") return [0];
  if (s.phase === "vote") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.votes[i] === null) out.push(i);
    return out;
  }
  if (s.phase === "guess") return [s.odd];
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "deal") {
    return (Number.isInteger(p) && p >= 0 && p < s.n && !s.seen[p]) ? [{ type: "seen" }] : [];
  }
  if (s.phase === "clues") return p === s.turn ? [{ type: "clueDone" }] : [];
  if (s.phase === "discuss") return p === 0 ? [{ type: "startVote" }] : [];
  if (s.phase === "vote") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || s.votes[p] !== null) return [];
    const out = [];
    for (let t = 0; t < s.n; t++) if (t !== p) out.push({ type: "vote", target: t });
    return out;
  }
  if (s.phase === "guess") {
    if (p !== s.odd) return [];
    return s.options.lang === "zh" ? [{ type: "guess", word: "咖啡" }, { type: "guess", word: "茶" }] : [{ type: "guess", word: "Coffee" }, { type: "guess", word: "Tea" }];
  }
  if (s.phase === "result") return p === 0 ? [{ type: "next" }] : [];
  return [];
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The stakeout is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "seen") {
    if (s.phase !== "deal") throw new Error("Everyone has already seen their word.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.seen[p]) throw new Error("You have already seen your word.");
    const seen = s.seen.slice();
    seen[p] = true;
    if (seen.every(Boolean)) {
      const ns = Object.assign({}, s, { phase: "clues", seen, turn: 0, clueRound: 1, deadline: 25 });
      return { state: ns, events: [{ type: "clueTurn", player: 0 }] };
    }
    return { state: Object.assign({}, s, { seen }), events: [] };
  }

  if (a.type === "clueDone") {
    if (s.phase !== "clues") throw new Error("Clue turns are finished.");
    if (p !== s.turn) throw new Error("It is " + s.names[s.turn] + "'s turn to speak.");
    if (s.turn + 1 < s.n) {
      const nextTurn = s.turn + 1;
      return {
        state: Object.assign({}, s, { turn: nextTurn, deadline: 25 }),
        events: [{ type: "clueTurn", player: nextTurn }]
      };
    }
    if (s.clueRound < s.options.clueRounds) {
      return {
        state: Object.assign({}, s, { turn: 0, clueRound: s.clueRound + 1, deadline: 25 }),
        events: [{ type: "clueTurn", player: 0 }]
      };
    }
    return {
      state: Object.assign({}, s, { phase: "discuss", turn: 0, deadline: 60 }),
      events: []
    };
  }

  if (a.type === "startVote") {
    if (s.phase !== "discuss") throw new Error("Finish the clue rounds before voting.");
    return {
      state: Object.assign({}, s, { phase: "vote", votes: Array(s.n).fill(null), turn: 0, deadline: null }),
      events: []
    };
  }

  if (a.type === "vote") {
    if (s.phase !== "vote") throw new Error("Voting is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.votes[p] !== null) throw new Error("You have already voted this round.");
    const target = a.target;
    if (!Number.isInteger(target) || target < 0 || target >= s.n) throw new Error("Pick a valid suspect.");
    if (target === p) throw new Error("You cannot vote for yourself.");

    const votes = s.votes.slice();
    votes[p] = target;
    const events = [{ type: "voteCast", player: p }];

    if (votes.every(v => v !== null)) {
      const tally = Array(s.n).fill(0);
      for (const t of votes) tally[t]++;
      const maxV = Math.max(...tally);
      const top = [];
      for (let i = 0; i < s.n; i++) if (tally[i] === maxV) top.push(i);
      const caught = top.length === 1 && top[0] === s.odd;
      if (caught) {
        return {
          state: Object.assign({}, s, { phase: "guess", votes, turn: s.odd, deadline: 20 }),
          events
        };
      }
      // Odd escaped (wrong target or tie)
      const deltas = Array(s.n).fill(0);
      deltas[s.odd] = 3;
      const scores = s.scores.map((sc, i) => sc + deltas[i]);
      events.push({ type: "revealed", odd: s.odd, votes: votes.slice() });
      events.push({ type: "scored", deltas: deltas.slice() });
      return {
        state: Object.assign({}, s, { phase: "result", votes, scores, turn: 0, deadline: null, history: record(s, votes, false, null) }),
        events
      };
    }
    return { state: Object.assign({}, s, { votes }), events };
  }

  if (a.type === "guess") {
    if (s.phase !== "guess") throw new Error("It is not time to guess the table word.");
    if (p !== s.odd) throw new Error("Only the caught Odd One can guess the table word.");
    const word = String(a.word == null ? "" : a.word).trim().slice(0, 40);
    if (!word) throw new Error("Enter a guess for the table's word.");
    const correct = normWord(word) === normWord(s.tableWord);
    const deltas = Array(s.n).fill(0);
    if (correct) {
      deltas[s.odd] = 3;
    } else {
      s.votes.forEach((t, idx) => { if (t === s.odd) deltas[idx] = 1; });
    }
    const scores = s.scores.map((sc, i) => sc + deltas[i]);
    return {
      state: Object.assign({}, s, { phase: "result", scores, turn: 0, deadline: null, history: record(s, s.votes, true, correct) }),
      events: [
        { type: "guessResult", correct },
        { type: "revealed", odd: s.odd, votes: s.votes.slice() },
        { type: "scored", deltas: deltas.slice() }
      ]
    };
  }

  if (a.type === "next") {
    if (s.phase !== "result") throw new Error("Finish the round before advancing.");
    if (s.scores.some(sc => sc >= s.options.targetScore)) {
      return { state: Object.assign({}, s, { phase: "over", deadline: null }), events: [] };
    }
    const dealt = dealRound(s.n, s.deck, s.options.wordPack, rng, s.options.lang);
    const ns = Object.assign({}, s, {
      phase: "deal",
      round: s.round + 1,
      deck: dealt.deck,
      tableWord: dealt.tableWord,
      oddWord: dealt.oddWord,
      odd: dealt.odd,
      seen: Array(s.n).fill(false),
      turn: 0,
      clueRound: 1,
      votes: Array(s.n).fill(null),
      deadline: null
    });
    return { state: ns, events: [{ type: "dealt" }] };
  }

  throw new Error("Unknown action for Odd One Out.");
}

const record = (s, votes, caught, guessed) => (s.history || []).concat([{ round: s.round, odd: s.odd, words: pairKey(s.tableWord, s.oddWord), votes: votes.slice(), caught, guessed }]);

function autoNext(s) {
  return s.phase === "result" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 3200 } : null;
}

function used(s) {
  const at = new Map(allPairs(s.options.lang).map((p, i) => [pairKey(p[0], p[1]), i]));
  return (s.history || []).map(r => r.words).concat(pairKey(s.tableWord, s.oddWord)).map(k => at.get(k)).filter((i, k, a) => i != null && a.indexOf(i) === k);
}

function awards(s) {
  const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(seats.map(i => h.filter(r => r.odd !== i && r.votes[i] === r.odd).length), 1, "Sharp eye", "Voted for the odd one {n} times");
  top(seats.map(i => h.filter(r => r.odd === i && !r.caught).length), 1, "Deep cover", "Slipped away as the odd one");
  top(seats.map(i => h.filter(r => r.odd === i && r.guessed).length), 1, "Last-second escape", "Guessed the word after being caught");
  top(seats.map(i => h.reduce((t, r) => t + (r.odd === i ? 0 : r.votes.filter(x => x === i).length), 0)), 2, "Usual suspect", "Took {n} votes while innocent");
  return out;
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "deal" && !s.seen[p]) return { type: "seen" };
  if (s.phase === "clues" && p === s.turn) return { type: "clueDone" };
  if (s.phase === "discuss") return { type: "startVote" };
  if (s.phase === "vote" && s.votes[p] === null) return { type: "vote", target: (p + 1) % s.n };
  if (s.phase === "guess" && p === s.odd) return { type: "guess", word: s.options.lang === "zh" ? "咖啡" : "Coffee" };
  if (s.phase === "result") return { type: "next" };
  return null;
}

/* ---------------- computer players ----------------
   Spoken-clue social deduction game: bots pass their spoken turn with `clueDone`.
   In `vote`, easy/medium pick a random suspect; hard tracks prior-round odd frequencies
   in `mem` to weight suspicion. If caught as odd, bots remember `myWord` from `deal`
   and guess its paired word from the word pack (hard 70%, medium 40%, easy 15%). */
function findPartnerWord(word, lang) {
  const packs = dataFor(lang).packs || {};
  const target = normWord(word);
  for (const k of Object.keys(packs)) {
    for (const pair of packs[k] || []) {
      if (normWord(pair[0]) === target) return pair[1];
      if (normWord(pair[1]) === target) return pair[0];
    }
  }
  return null;
}

function botObserve(v, events, level, mem) {
  if (!mem) return;
  for (const ev of events || []) {
    if (ev.type === "revealed" && typeof ev.odd === "number") {
      mem.oddHits = mem.oddHits || {};
      mem.oddHits[ev.odd] = (mem.oddHits[ev.odd] || 0) + 1;
    }
  }
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "deal") {
    if (mem && v.myWord) mem.myWord = v.myWord;
    return { type: "seen" };
  }
  if (v.phase === "clues") return { type: "clueDone" };
  if (v.phase === "discuss") return { type: "startVote" };
  if (v.phase === "result") return { type: "next" };
  if (v.phase === "vote") {
    const n = v.scores.length;
    const me = typeof v.me === "number" ? v.me : 0;
    const legal = [];
    for (let i = 0; i < n; i++) if (i !== me) legal.push(i);
    if (level === "hard" && mem && mem.oddHits && rng() < 0.65) {
      // Slightly favor suspects who haven't been odd recently or have high scores
      legal.sort((a, b) => (v.scores[b] || 0) - (v.scores[a] || 0));
      return { type: "vote", target: legal[0] };
    }
    return { type: "vote", target: legal[Math.floor(rng() * legal.length)] };
  }
  if (v.phase === "guess") {
    const partner = mem && mem.myWord ? findPartnerWord(mem.myWord, v.lang) : null;
    const prob = level === "hard" ? 0.7 : level === "medium" ? 0.4 : 0.15;
    if (partner && rng() < prob) return { type: "guess", word: partner };
    return { type: "guess", word: v.lang === "zh" ? "未知" : "Mystery" };
  }
  return null;
}

const GameEngine = {
  id: "odd",
  minPlayers: 3,
  maxPlayers: 10,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn,
  autoplay,
  onlineOptions: ["wordPack", "targetScore", "clueRounds", "lang"],
  autoNext,
  used,
  awards,
  botLevels: ["easy", "medium", "hard"],
  botDecide,
  botObserve
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
