/* Scramble Sprint — simultaneous 7-letter unique-word sprint with server deadline */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const VALID_ROUNDS = [3, 5];
  const ROUND_MS = 45000;
  const POINTS_BY_LEN = { 3: 1, 4: 2, 5: 3, 6: 5, 7: 8 };

  const STRINGS = {
    title: "Scramble Sprint",
    prompt: "Find words using these 7 letters. Only unique words score!",
    overTitle: "Final Tally"
  };

  function loadRacks() {
    if (typeof require === "function") {
      try { return require("./content/racks.json"); } catch (e) {}
    }
    if (root && root.GameContent && Array.isArray(root.GameContent["scramble/racks"])) {
      return root.GameContent["scramble/racks"];
    }
    return [{ letters: ["S","T","A","R","E","D","N"], words: ["star","stare","stand","sand","rate","tear","near","read","date","east","rest","seat"] }];
  }

  function buildGlobalDict(racks) {
    const set = new Set();
    for (let i = 0; i < racks.length; i++) {
      for (let j = 0; j < racks[i].words.length; j++) set.add(racks[i].words[j]);
    }
    return set;
  }

  function canForm(word, letters) {
    if (word.length < 3 || word.length > 7) return false;
    const bag = {};
    for (let i = 0; i < letters.length; i++) {
      const ch = letters[i].toLowerCase();
      bag[ch] = (bag[ch] || 0) + 1;
    }
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      if (!bag[ch]) return false;
      bag[ch]--;
    }
    return true;
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function wordPoints(w) {
    return POINTS_BY_LEN[w.length] || 1;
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
    const reqRounds = config && config.options ? Number(config.options.rounds) : 3;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 3;

    const all = loadRacks(), skip = new Set((config && config.options && config.options.avoid) || []), fresh = all.filter((_, i) => !skip.has(i));
    const racks = shuffle(fresh.length >= totalRounds ? fresh : all, rand).slice(0, totalRounds).map(r => ({
      letters: shuffle(r.letters, rand),
      rackKey: r.letters.slice().sort().join(""),
      gold: r.letters[Math.floor(rand() * r.letters.length)]     // words that use this letter score double
    }));

    return {
      n,
      names,
      options: { rounds: totalRounds },
      totalRounds: racks.length,
      racks,
      round: 0,
      phase: "sprint", // "sprint" | "reveal" | "over"
      found: Array.from({ length: n }, () => []),
      done: new Array(n).fill(false),
      scores: new Array(n).fill(0),
      lastReveal: null,
      history: [],
      winners: []
    };
  }

  function deadline(state) {
    if (state.phase === "sprint") {
      return { key: "r" + state.round + ":sprint", ms: ROUND_MS, action: { type: "timeUp" } };
    }
    return null;
  }

  /* the highest scoring word of this rack that no one printed */
  function bestMissed(rack, counts) {
    const rk = rack.rackKey, gold = String(rack.gold || "").toLowerCase();
    const src = loadRacks().find(r => r.letters.slice().sort().join("") === rk);
    const worth = w => wordPoints(w) * (gold && w.includes(gold) ? 2 : 1);
    const left = (src ? src.words : []).filter(w => !counts[w]).sort((a, b) => worth(b) - worth(a) || b.length - a.length || a.localeCompare(b));
    return left.length ? { word: left[0], pts: worth(left[0]) } : null;
  }
  function autoNext(s) {
    return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 8000 } : null;
  }
  function used(s) {
    const keys = s.racks.slice(0, s.round + 1).map(r => r.rackKey);
    return loadRacks().map((r, i) => (keys.includes(r.letters.slice().sort().join("")) ? i : -1)).filter(i => i >= 0);
  }
  function awards(s) {
    const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
    if (!h.length) return out;
    const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    const all = i => h.reduce((a, r) => a.concat(r.perPlayer[i]), []);
    top(seats.map(i => Math.max(0, ...all(i).map(x => x.word.length))), 5, "Longest word", "Printed a {n}-letter word");
    top(seats.map(i => all(i).length), 4, "Busy press", "Printed {n} words");
    top(seats.map(i => all(i).filter(x => x.unique).length), 3, "One of a kind", "{n} words nobody else found");
    top(seats.map(i => all(i).filter(x => !x.unique).length), 3, "Great minds", "{n} words someone else had too");
    return out;
  }
  function resolveRound(s, events) {
    const counts = {};
    for (let i = 0; i < s.n; i++) {
      for (let j = 0; j < s.found[i].length; j++) {
        const w = s.found[i][j];
        counts[w] = (counts[w] || 0) + 1;
      }
    }

    const gained = new Array(s.n).fill(0);
    const perPlayer = [];
    for (let i = 0; i < s.n; i++) {
      const items = s.found[i].map(w => {
        const unique = counts[w] === 1;
        const gold = (s.racks[s.round].gold || "").toLowerCase();
        const pts = unique ? wordPoints(w) * (gold && w.includes(gold) ? 2 : 1) : 0;
        gained[i] += pts;
        return { word: w, unique, pts };
      });
      items.sort((a, b) => (b.unique - a.unique) || (b.pts - a.pts) || a.word.localeCompare(b.word));
      perPlayer.push(items);
    }

    for (let i = 0; i < s.n; i++) s.scores[i] += gained[i];

    s.history = (s.history || []).concat([{ perPlayer, gained: gained.slice() }]);
    s.lastReveal = {
      missed: bestMissed(s.racks[s.round], counts),
      round: s.round + 1,
      letters: s.racks[s.round].letters.slice(),
      perPlayer,
      gained: gained.slice()
    };
    s.phase = "reveal";
    events.push({ type: "revealed", round: s.round + 1, gained: gained.slice() });
  }

  function validateWord(raw, letters, dict) {
    const w = String(raw || "").trim().toLowerCase();
    if (!/^[a-z]{3,7}$/.test(w)) throw new Error("Words must be 3 to 7 letters.");
    if (!canForm(w, letters)) throw new Error("Use only the 7 letters on the tray.");
    if (!dict.has(w)) throw new Error(`"${w.toUpperCase()}" is not in the word list.`);
    return w;
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    const out = [];
    for (let i = 0; i < state.n; i++) if (!state.done[i]) out.push(i);
    return out;
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "sprint") {
      if (!Number.isInteger(p) || p < 0 || p >= state.n || state.done[p]) return [];
      return [{ type: "done" }];
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The sprint is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");

    const s = {
      ...state,
      found: state.found.map(arr => arr.slice()),
      done: state.done.slice(),
      scores: state.scores.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "timeUp") {
      if (p !== null) throw new Error("Only the round clock can trigger timeUp.");
      if (s.phase !== "sprint") throw new Error("No timer is running right now.");
      resolveRound(s, events);
      return { state: s, events };
    }

    if (!Number.isInteger(p) || p < 0 || p >= state.n) throw new Error("Unknown player.");

    if (action.type === "word") {
      if (s.phase !== "sprint") throw new Error("Word entry is closed.");
      if (s.done[p]) throw new Error("You already finished this round.");
      const dict = buildGlobalDict(loadRacks());
      const w = validateWord(action.word, s.racks[s.round].letters, dict);
      if (s.found[p].includes(w)) throw new Error("You already found " + w.toUpperCase() + ".");
      s.found[p].push(w);
      events.push({ type: "word", player: p, count: s.found[p].length });
      return { state: s, events };
    }

    if (action.type === "submit") {
      if (s.phase !== "sprint") throw new Error("Word entry is closed.");
      if (s.done[p]) throw new Error("You already finished this round.");
      const dict = buildGlobalDict(loadRacks());
      const letters = s.racks[s.round].letters;
      const list = Array.isArray(action.words) ? action.words : [];
      for (let i = 0; i < list.length; i++) {
        const w = String(list[i] || "").trim().toLowerCase();
        if (/^[a-z]{3,7}$/.test(w) && canForm(w, letters) && dict.has(w) && !s.found[p].includes(w)) {
          s.found[p].push(w);
        }
      }
      s.done[p] = true;
      events.push({ type: "done", player: p });
      if (s.done.every(Boolean)) resolveRound(s, events);
      return { state: s, events };
    }

    if (action.type === "done") {
      if (s.phase !== "sprint") throw new Error("Sprint is not active.");
      if (s.done[p]) throw new Error("You already finished this round.");
      s.done[p] = true;
      events.push({ type: "done", player: p });
      if (s.done.every(Boolean)) resolveRound(s, events);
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
        s.phase = "sprint";
        s.found = Array.from({ length: s.n }, () => []);
        s.done = new Array(s.n).fill(false);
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
      round: state.round,
      phase: state.phase,
      letters: state.racks[state.round].letters.slice(),
      gold: state.racks[state.round].gold,
      wordCounts: state.found.map(arr => arr.length),
      done: state.done.slice(),
      myWords: isSeat ? state.found[p].slice() : [],
      myDone: isSeat ? state.done[p] : false,
      scores: state.scores.slice(),
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? {
            round: state.lastReveal.round,
            letters: state.lastReveal.letters.slice(),
            perPlayer: state.lastReveal.perPlayer.map(list => list.map(x => ({ ...x }))),
            gained: state.lastReveal.gained.slice(),
            missed: state.lastReveal.missed || null
          }
        : null,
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
    if (v.phase === "reveal") return { type: "next" };
    const lv = level === "easy" || level === "hard" ? level : "medium";

    const racks = loadRacks();
    const key = v.letters.slice().sort().join("");
    const matchRack = racks.find(r => r.letters.slice().sort().join("") === key);
    const pool = matchRack ? matchRack.words.slice() : [];

    let picked = [];
    if (lv === "easy") {
      const short = shuffle(pool.filter(w => w.length <= 4), rand);
      picked = short.slice(0, 3 + Math.floor(rand() * 2));
    } else if (lv === "medium") {
      const mixed = shuffle(pool.filter(w => w.length <= 5), rand);
      picked = mixed.slice(0, 6 + Math.floor(rand() * 3));
    } else {
      // Hard prefers longer, rarer words (5-7 letters) to avoid duplicates and score big
      const longW = shuffle(pool.filter(w => w.length >= 5), rand);
      const medW = shuffle(pool.filter(w => w.length === 4), rand);
      picked = longW.slice(0, 9).concat(medW.slice(0, 3));
    }
    return { type: "submit", words: picked };
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "scramble",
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
    autoNext,
    used,
    awards,
    onlineOptions: ["rounds"],
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
