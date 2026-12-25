/* Know It All — deterministic bilingual fast-quiz engine with hidden answers & 3-level bots */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const TIME_LIMIT_MS = 15000;
  const VALID_ROUNDS = [5, 10, 15];
  const VALID_LANGS = ["en", "zh", "both"];

  function loadBank() {
    if (typeof require === "function") {
      try { return require("./content/questions.json"); } catch (e) {}
    }
    if (root && root.GameContent && Array.isArray(root.GameContent["quiz/questions"])) {
      return root.GameContent["quiz/questions"];
    }
    return [];
  }

  const BANK = loadBank();
  const BY_ID = {};
  for (let i = 0; i < BANK.length; i++) BY_ID[BANK[i].id] = BANK[i];

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function newGame(config, rng) {
    const n = Math.max(2, Math.min(8, (config && config.players) | 0 || 2));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqRounds = config && config.options ? Number(config.options.rounds) : 10;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 10;
    const reqLang = config && config.options ? String(config.options.lang || "both") : "both";
    const lang = VALID_LANGS.includes(reqLang) ? reqLang : "both";

    const bank = BANK.length ? BANK : loadBank();
    const avoid = new Set((config && config.options && config.options.avoid) || []), fresh = bank.filter((q, i) => !avoid.has(i));
    const deck = shuffle(fresh.length >= totalRounds ? fresh : bank, rng).slice(0, Math.min(totalRounds, bank.length)).map(q => {   // shuffle each question's four choices too, so the right answer is not always in the same place
      const order = shuffle([0, 1, 2, 3], rng);
      return Object.assign({}, q, { choicesEn: order.map(i => q.choicesEn[i]), choicesZh: order.map(i => q.choicesZh[i]), answer: order.indexOf(q.answer) });
    });

    return {
      n,
      names,
      options: { rounds: totalRounds, lang },
      lang,
      totalRounds: deck.length,
      round: 0,
      deck, // private: contains .answer
      scores: new Array(n).fill(0),
      history: [],   // one entry per question: who was right, and how fast
      streak: new Array(n).fill(0),
      phase: "question", // question | reveal | over
      answers: new Array(n).fill(null), // { choice, ms } | null
      lastReveal: null,
      winner: null,
      winners: []
    };
  }

  function computePoints(correct, ms) {
    if (!correct) return 0;
    const clamped = Math.max(0, Math.min(TIME_LIMIT_MS, Math.round(ms)));
    return 500 + Math.round(500 * (1 - clamped / TIME_LIMIT_MS));
  }

  // every few questions the scoring changes: only the fastest right answer counts, or right answers steal from the leader
  const roundKind = i => (i % 6 === 2 ? "fastest" : i % 6 === 5 ? "steal" : "");
  const STEAL = 250;

  function resolveRound(s, events) {
    const q = s.deck[s.round];
    const picks = new Array(s.n).fill(null);
    const times = new Array(s.n).fill(null);
    const gained = new Array(s.n).fill(0);
    for (let i = 0; i < s.n; i++) {
      const a = s.answers[i];
      if (a != null) {
        picks[i] = a.choice;
        times[i] = a.ms;
        const pts = computePoints(a.choice === q.answer, a.ms);
        gained[i] = pts;
        s.scores[i] += pts;
      }
    }
    const kind = roundKind(s.round);
    if (kind === "fastest") {
      let first = -1;
      for (let i = 0; i < s.n; i++) if (gained[i] > 0 && (first < 0 || times[i] < times[first])) first = i;
      for (let i = 0; i < s.n; i++) { const pts = i === first ? 1500 : 0; s.scores[i] += pts - gained[i]; gained[i] = pts; }
    } else if (kind === "steal") {
      const before = s.scores.map((x, i) => x - gained[i]), top = Math.max(...before);
      const leader = top > 0 ? before.indexOf(top) : -1;
      for (let i = 0; i < s.n; i++) {
        if (leader < 0 || i === leader || gained[i] <= 0) continue;
        const take = Math.min(STEAL, s.scores[leader]);
        s.scores[leader] -= take; s.scores[i] += take; gained[leader] -= take; gained[i] += take;
      }
    }
    const right = picks.map(c => c === q.answer);
    s.streak = right.map((r, i) => (r ? ((s.streak || [])[i] || 0) + 1 : 0));
    s.history = (s.history || []).concat({ right, times: times.slice(), streak: s.streak.slice() });
    s.lastReveal = { answer: q.answer, picks, times, gained };
    s.phase = "reveal";
    events.push({ type: "revealed", round: s.round + 1, answer: q.answer, gained: gained.slice() });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) {
      if (state.answers[i] === null) out.push(i);
    }
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") {
      return p === 0 ? [{ type: "next" }] : [];
    }
    if (state.phase === "question") {
      if (state.answers[p] !== null) return [];
      return [
        { type: "answer", choice: 0, ms: 4000 },
        { type: "answer", choice: 1, ms: 4000 },
        { type: "answer", choice: 2, ms: 4000 },
        { type: "answer", choice: 3, ms: 4000 }
      ];
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The quiz is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");
    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    const s = {
      ...state,
      scores: state.scores.slice(),
      answers: state.answers.map(a => a ? { ...a } : null),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "answer") {
      if (s.phase !== "question") throw new Error("Answers are closed for this round.");
      if (s.answers[p] !== null) throw new Error("You have already locked in your answer for this question.");
      const ch = Number(action.choice);
      if (!Number.isInteger(ch) || ch < 0 || ch > 3) throw new Error("Pick one of the four answer choices.");
      const msRaw = Number(action.ms);
      const ms = Number.isFinite(msRaw) ? Math.max(0, Math.min(TIME_LIMIT_MS, Math.round(msRaw))) : TIME_LIMIT_MS;
      s.answers[p] = { choice: ch, ms };
      events.push({ type: "answered", player: p });

      let allIn = true;
      for (let i = 0; i < s.n; i++) {
        if (s.answers[i] === null) { allIn = false; break; }
      }
      if (allIn) resolveRound(s, events);
      return { state: s, events };
    }

    if (action.type === "timeUp") {
      if (s.phase !== "question") throw new Error("The clock is not running right now.");
      resolveRound(s, events);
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
        s.winner = winners[0];
        events.push({ type: "gameOver", winner: s.winner, winners: winners.slice(), scores: s.scores.slice() });
      } else {
        s.round++;
        s.phase = "question";
        s.answers = new Array(s.n).fill(null);
        s.lastReveal = null;
      }
      return { state: s, events };
    }

    throw new Error("Unknown action: " + action.type);
  }

  function view(state, p) {
    const seat = typeof p === "number" ? p : null;
    const q = state.deck[state.round];
    // NEVER include q.answer in view.question!
    const publicQ = q ? {
      id: q.id,
      category: q.category,
      difficulty: q.difficulty,
      en: q.en,
      zh: q.zh,
      choicesEn: q.choicesEn.slice(),
      choicesZh: q.choicesZh.slice()
    } : null;

    const v = {
      id: "quiz",
      phase: state.phase,
      me: seat,
      names: state.names.slice(),
      round: state.round + 1,
      totalRounds: state.totalRounds,
      lang: state.lang,
      scores: state.scores.slice(),
      question: publicQ,
      kind: roundKind(state.round),
      answered: state.answers.map(a => a !== null),
      myChoice: (seat != null && state.answers[seat] != null) ? state.answers[seat].choice : null,
      winner: state.winner,
      winners: state.winners.slice(),
      streak: (state.streak || []).slice()
    };

    if (state.phase === "reveal" || state.phase === "over") {
      v.reveal = state.lastReveal ? {
        answer: state.lastReveal.answer,
        picks: state.lastReveal.picks.slice(),
        times: state.lastReveal.times.slice(),
        gained: state.lastReveal.gained.slice()
      } : null;
    }

    return v;
  }

  function isOver(state) {
    return state.phase === "over";
  }

  /* Accuracy table by bot level & question difficulty (avg: easy ~45%, medium ~70%, hard ~88%) */
  const ACC = {
    easy:   { 1: 0.55, 2: 0.45, 3: 0.35 },
    medium: { 1: 0.80, 2: 0.70, 3: 0.60 },
    hard:   { 1: 0.94, 2: 0.88, 3: 0.82 }
  };

  function botDecide(v, level, mem, rng) {
    const lv = level || "medium";
    const rand = typeof rng === "function" ? rng : (() => 0.5);
    if (v.phase === "reveal") return { type: "next" };
    if (v.phase !== "question" || !v.question) return null;

    const qFull = BY_ID[v.question.id];
    const trueAns = qFull ? Math.max(0, v.question.choicesEn.indexOf(qFull.choicesEn[qFull.answer])) : 0;   // the choices are shuffled per game: find the right one by its text
    const diff = v.question.difficulty || 2;
    const pCorrect = (ACC[lv] && ACC[lv][diff]) || 0.7;

    let choice;
    if (rand() < pCorrect) {
      choice = trueAns;
    } else {
      const wrong = [0, 1, 2, 3].filter(i => i !== trueAns);
      choice = wrong[Math.floor(rand() * wrong.length)];
    }

    // Believable answer time in ms
    let ms;
    if (lv === "hard") ms = Math.round(2000 + rand() * 4500);
    else if (lv === "easy") ms = Math.round(4500 + rand() * 8000);
    else ms = Math.round(3200 + rand() * 6200);

    return { type: "answer", choice, ms };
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

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  function autoNext(state) {
    return state.phase === "reveal" ? { key: "r" + state.round, seat: 0, action: { type: "next" }, after: 2600 } : null;
  }

  function used(state) {
    const bank = BANK.length ? BANK : loadBank(), at = new Map(bank.map((q, i) => [q.id, i]));
    return (state.deck || []).slice(0, state.round + 1).map(q => at.get(q.id)).filter(i => i != null);
  }

  function awards(state) {
    const out = [], h = state.history || [], seats = Array.from({ length: state.n }, (_, i) => i);
    if (!h.length) return out;
    const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    top(seats.map(i => Math.max(...h.map(r => r.streak[i]))), 3, "On fire", "{n} right answers in a row");
    top(seats.map(i => h.filter(r => r.right[i]).length), 2, "Walking encyclopedia", "Got {n} questions right");
    let best = null;
    h.forEach(r => seats.forEach(i => { if (r.right[i] && (!best || r.times[i] < best.ms)) best = { i, ms: r.times[i] }; }));
    if (best) out.push({ seat: best.i, title: "Lightning fingers", detail: "Right in {s} seconds", vars: { s: (best.ms / 1000).toFixed(1) } });
    top(seats.map(i => h.filter(r => r.times[i] != null && !r.right[i]).length), 3, "Confidently wrong", "Locked in {n} wrong answers");
    const back = seats.filter(i => h.length >= 4 && !h[0].right[i] && !h[1].right[i] && h[h.length - 1].right[i]);
    back.forEach(i => out.push({ seat: i, title: "Strong finish", detail: "Slow start, right at the end", vars: {} }));
    return out;
  }

  return {
    id: "quiz",
    minPlayers: 2,
    maxPlayers: 8,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: ["rounds", "lang"],
    autoNext,
    awards,
    used,
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
