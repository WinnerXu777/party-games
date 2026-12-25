/* Muse: a picture-and-clue game for 3 to 8 people.
   Each round one player is the Storyteller. They secretly choose a picture from their hand and say a short clue about it.
   Everyone else slips in the picture from their own hand that fits the clue best. The pictures are shuffled face up and
   everyone but the Storyteller votes for the one they think was the Storyteller's.
   Scoring: if everyone or nobody found the Storyteller's picture, the Storyteller scores 0 and the others 2. Otherwise the
   Storyteller and everyone who found it score 3. Every other player also scores 1 for each vote that landed on their own
   picture (at most 3). A game is one turn as Storyteller for each player (option laps: 2 for two turns each).
   Pure rules, no DOM. Randomness is kept in the state (a seed that advances), so a saved game replays the same. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const CARDS = (typeof module === "object" && module.exports) ? require("./content/cards.js") : root.MuseCards;
  const BY_ID = {}; CARDS.forEach(c => { BY_ID[c.id] = c; });
  const HAND = 6, MIN = 3, MAX = 8, LAPS = [1, 2], CLUE_MAX = 60;
  const MS = { clue: 90000, play: 45000, vote: 45000 };

  /* ---------- small helpers ---------- */
  function next(s) {                              // mulberry32 stepped on a seed kept in the state
    s.rs = (s.rs + 0x6D2B79F5) | 0;
    let t = Math.imul(s.rs ^ (s.rs >>> 15), 1 | s.rs);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function shuffle(arr, s) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next(s) * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function draw(s, k) {                           // k cards from the deck; when it runs out, the discard pile is shuffled back in
    const out = [];
    for (let i = 0; i < k; i++) {
      if (!s.deck.length) { if (!s.discard.length) break; s.deck = shuffle(s.discard, s); s.discard = []; }
      out.push(s.deck.pop());
    }
    return out;
  }
  const cleanClue = t => String(t == null ? "" : t).replace(/\s+/g, " ").trim().slice(0, CLUE_MAX);
  const tellerOf = (s, round) => (s.first + round) % s.n;
  const nonTellers = s => Array.from({ length: s.n }, (_, i) => i).filter(i => i !== s.teller);

  /* ---------- setup ---------- */
  function newGame(config, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const n = Math.max(MIN, Math.min(MAX, ((config && config.players) | 0) || 4));
    const raw = (config && Array.isArray(config.names)) ? config.names : [];
    const names = Array.from({ length: n }, (_, i) => (raw[i] && String(raw[i]).trim()) || ("Player " + (i + 1)));
    const laps = config && config.options ? Number(config.options.laps) : 1;
    const s = {
      n, names, options: { laps: LAPS.includes(laps) ? laps : 1 },
      rs: Math.floor(rand() * 4294967296) | 0, deck: [], discard: [], hands: [], first: 0,
      totalRounds: 0, round: 0, teller: 0, phase: "clue", clue: null, tellerCard: null,
      played: new Array(n).fill(null), table: [], votes: new Array(n).fill(null),
      scores: new Array(n).fill(0), lastResult: null, winners: []
    };
    s.deck = shuffle(CARDS.map(c => c.id), s);
    /* pictures seen in recent games go to the bottom of the deck (cards are drawn from the end) */
    const avoid = new Set(((config && config.options && config.options.avoid) || []).map(i => CARDS[i] && CARDS[i].id));
    s.deck = s.deck.filter(id => avoid.has(id)).concat(s.deck.filter(id => !avoid.has(id)));
    s.history = [];
    s.hands = Array.from({ length: n }, () => draw(s, HAND));
    s.first = Math.floor(rand() * n);
    s.teller = tellerOf(s, 0);
    s.totalRounds = n * s.options.laps;
    return s;
  }

  /* ---------- who has to move, what is legal ---------- */
  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    if (state.phase === "clue") return [state.teller];
    const key = state.phase === "play" ? "played" : "votes";
    return nonTellers(state).filter(i => state[key][i] === null);
  }
  function deadline(state) {
    if (state.phase === "over" || state.phase === "reveal") return null;
    return { key: "r" + state.round + ":" + state.phase, ms: MS[state.phase], action: { type: "timeUp" } };
  }
  function actions(state, p) {
    if (state.phase === "over" || !Number.isInteger(p) || p < 0 || p >= state.n) return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "clue") return p === state.teller ? state.hands[p].map(card => ({ type: "clue", card, text: BY_ID[card].tags[0] })) : [];
    if (p === state.teller) return [];
    if (state.phase === "play") return state.played[p] === null ? state.hands[p].map(card => ({ type: "play", card })) : [];
    if (state.votes[p] !== null) return [];
    return state.table.filter(c => c !== state.played[p]).map(card => ({ type: "vote", card }));
  }

  /* ---------- moves ---------- */
  function toVote(s, events) {
    s.table = shuffle(s.played.slice(), s);
    s.phase = "vote";
    events.push({ type: "table" });
  }
  function score(s, events) {
    const voters = nonTellers(s).filter(i => s.votes[i] !== null);
    const found = voters.filter(i => s.votes[i] === s.tellerCard);
    const delta = new Array(s.n).fill(0);
    let outcome;
    if (!voters.length) outcome = "nobody";
    else if (found.length === 0) outcome = "none";
    else if (found.length === voters.length) outcome = "all";
    else outcome = "mixed";
    if (outcome === "all" || outcome === "none") nonTellers(s).forEach(i => { delta[i] += 2; });
    else if (outcome === "mixed") { delta[s.teller] += 3; found.forEach(i => { delta[i] += 3; }); }
    const cards = s.table.map(card => {
      const owner = s.played.indexOf(card);
      return { card, owner, voters: voters.filter(i => s.votes[i] === card) };
    });
    cards.forEach(c => { if (c.owner !== s.teller && outcome !== "nobody") delta[c.owner] += Math.min(3, c.voters.length); });
    delta.forEach((d, i) => { s.scores[i] += d; });
    s.lastResult = { teller: s.teller, clue: s.clue, tellerCard: s.tellerCard, outcome, cards, delta };
    s.phase = "reveal";
    (s.history = s.history || []).push({ teller: s.teller, outcome, delta: delta.slice(), cards: cards.map(c => ({ card: c.card, owner: c.owner, voters: c.voters.slice() })), tellerCard: s.tellerCard });
    events.push({ type: "reveal", outcome });
  }
  function finishRound(s, events) {
    s.discard = s.discard.concat(s.table);
    s.table = []; s.played = new Array(s.n).fill(null); s.votes = new Array(s.n).fill(null);
    s.clue = null; s.tellerCard = null;
    s.round += 1;
    if (s.round >= s.totalRounds) {
      const best = Math.max.apply(null, s.scores);
      s.winners = s.scores.map((v, i) => v === best ? i : -1).filter(i => i >= 0);
      s.phase = "over";
      events.push({ type: "over", winners: s.winners.slice() });
      return;
    }
    for (let i = 0; i < s.n; i++) s.hands[i] = s.hands[i].concat(draw(s, HAND - s.hands[i].length));
    s.teller = tellerOf(s, s.round);
    s.phase = "clue";
    events.push({ type: "round", round: s.round + 1 });
  }
  function takeFromHand(s, p, card) {
    const i = s.hands[p].indexOf(card);
    if (i < 0) throw new Error("That picture is not in your hand.");
    s.hands[p].splice(i, 1);
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The game is over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid move.");
    const s = JSON.parse(JSON.stringify(state)), events = [];

    if (action.type === "timeUp") {
      if (p !== null) throw new Error("Only the round clock can end the round.");
      if (s.phase === "clue") {                                   // the Storyteller ran out of time: a picture and a one-word clue are chosen for them
        const card = s.hands[s.teller][Math.floor(next(s) * s.hands[s.teller].length)];
        takeFromHand(s, s.teller, card);
        s.tellerCard = card; s.played[s.teller] = card; s.clue = BY_ID[card].tags[Math.floor(next(s) * 3)]; s.phase = "play";
        events.push({ type: "clue", auto: true });
      } else if (s.phase === "play") {                            // players who did not choose a picture get a random one
        nonTellers(s).forEach(i => { if (s.played[i] === null) { const c = s.hands[i][Math.floor(next(s) * s.hands[i].length)]; takeFromHand(s, i, c); s.played[i] = c; } });
        toVote(s, events);
      } else if (s.phase === "vote") score(s, events);            // players who did not vote simply score nothing for finding it
      else throw new Error("No timer is running right now.");
      return { state: s, events };
    }
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player.");

    if (action.type === "clue") {
      if (s.phase !== "clue") throw new Error("The clue is already given.");
      if (p !== s.teller) throw new Error("Waiting for " + s.names[s.teller] + " to give a clue.");
      const text = cleanClue(action.text);
      if (!text) throw new Error("Write a short clue first.");
      takeFromHand(s, p, action.card);
      s.tellerCard = action.card; s.played[p] = action.card; s.clue = text; s.phase = "play";
      events.push({ type: "clue" });
      return { state: s, events };
    }
    if (action.type === "play") {
      if (s.phase !== "play") throw new Error("It is not time to choose a picture.");
      if (p === s.teller) throw new Error("You already chose yours: you are the Storyteller.");
      if (s.played[p] !== null) throw new Error("You already chose a picture.");
      takeFromHand(s, p, action.card);
      s.played[p] = action.card;
      events.push({ type: "played", player: p });
      if (nonTellers(s).every(i => s.played[i] !== null)) toVote(s, events);
      return { state: s, events };
    }
    if (action.type === "vote") {
      if (s.phase !== "vote") throw new Error("It is not time to vote.");
      if (p === s.teller) throw new Error("The Storyteller does not vote.");
      if (s.votes[p] !== null) throw new Error("You already voted.");
      if (!s.table.includes(action.card)) throw new Error("Pick one of the pictures on the table.");
      if (action.card === s.played[p]) throw new Error("You cannot vote for your own picture.");
      s.votes[p] = action.card;
      events.push({ type: "voted", player: p });
      if (nonTellers(s).every(i => s.votes[i] !== null)) score(s, events);
      return { state: s, events };
    }
    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the reveal first.");
      if (p !== 0) throw new Error("Waiting for " + s.names[0] + " to continue.");
      finishRound(s, events);
      return { state: s, events };
    }
    throw new Error("Unknown move: " + action.type);
  }

  const isOver = state => state.phase === "over";

  /* ---------- what each phone may see ---------- */
  function view(state, p) {
    const seat = Number.isInteger(p) && p >= 0 && p < state.n ? p : null, s = state, wait = waitingOn(s);
    const v = {
      n: s.n, names: s.names.slice(), me: seat, seat, options: { laps: s.options.laps },
      phase: s.phase, round: s.round, totalRounds: s.totalRounds, teller: s.teller,
      scores: s.scores.slice(), clue: s.phase === "clue" ? null : s.clue,
      turn: wait.length === 1 ? wait[0] : null,
      answered: s.phase === "play" ? s.played.map((c, i) => i === s.teller || c !== null)
        : s.phase === "vote" ? s.votes.map((c, i) => i === s.teller || c !== null) : null,
      hand: seat === null ? null : s.hands[seat].slice(),
      myCard: null, myVote: null, table: null, result: null, winners: s.winners.slice(),
      cardCount: CARDS.length
    };
    if (s.phase === "play" && seat !== null) v.myCard = s.played[seat];
    if (s.phase === "vote") {
      v.table = s.table.slice();
      if (seat !== null) { v.myCard = s.played[seat]; v.myVote = s.votes[seat]; }
    }
    if (s.phase === "reveal" || s.phase === "over") v.result = s.lastResult && JSON.parse(JSON.stringify(s.lastResult));
    return v;
  }

  function ranking(state) {
    const order = Array.from({ length: state.n }, (_, i) => i).sort((a, b) => state.scores[b] - state.scores[a]);
    const groups = [];
    order.forEach(i => { const g = groups[groups.length - 1]; if (g && state.scores[g[0]] === state.scores[i]) g.push(i); else groups.push([i]); });
    return groups;
  }

  function autoNext(s) {
    return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 7000 } : null;
  }
  function used(s) {
    const seen = new Set((s.history || []).reduce((a, r) => a.concat(r.cards.map(c => c.card)), []));
    return CARDS.map((c, i) => (seen.has(c.id) ? i : -1)).filter(i => i >= 0);
  }
  function awards(s) {
    const h = s.history || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
    const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    top(seats.map(i => h.filter(r => r.teller === i && r.outcome === "mixed").length), 1, "Perfect pitch", "Gave a clue that was just right");
    top(seats.map(i => h.reduce((t, r) => t + r.cards.filter(c => c.owner === i && r.teller !== i).reduce((a, c) => a + c.voters.length, 0), 0)), 2, "Master forger", "Fooled {n} votes onto their picture");
    top(seats.map(i => h.filter(r => r.teller !== i && r.cards.some(c => c.card === r.tellerCard && c.voters.includes(i))).length), 2, "Mind reader", "Found the Storyteller's picture {n} times");
    top(seats.map(i => h.filter(r => r.teller === i && r.outcome === "none").length), 1, "Deep mystery", "A clue nobody could crack");
    return out;
  }

  /* ---------- computer players ----------
     A computer cannot look at a picture. It knows each picture's three secret tags and recognises a clue only when a word of the
     clue matches a tag, so it plays best against short single-word clues and guesses when the clue is poetic. */
  const words = text => String(text || "").toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 3);
  function overlap(card, clueWords) {
    const tags = BY_ID[card] ? BY_ID[card].tags : [];
    let n = 0;
    tags.forEach(t => { if (clueWords.some(w => w === t || (w.length >= 4 && (t.startsWith(w) || w.startsWith(t))))) n++; });
    return n;
  }
  const tagFreq = (() => { const f = {}; CARDS.forEach(c => c.tags.forEach(t => { f[t] = (f[t] || 0) + 1; })); return f; })();
  const pickRand = (a, rng) => a[Math.floor((rng || Math.random)() * a.length)];
  function best(cards, score, rng) {
    let top = -1, pool = [];
    cards.forEach(c => { const sc = score(c); if (sc > top) { top = sc; pool = [c]; } else if (sc === top) pool.push(c); });
    return pickRand(pool, rng);
  }
  function botDecide(v, level, mem, rng) {
    const r = rng || Math.random, smart = { easy: 0.35, medium: 0.65, hard: 0.9 }[level] || 0.5;
    if (v.phase === "reveal") return { type: "next" };
    if (v.phase === "clue") {
      const hand = v.hand;
      if (level === "easy") { const card = pickRand(hand, r); return { type: "clue", card, text: pickRand(BY_ID[card].tags, r) }; }
      // a clue should fit its picture without fitting too many others: prefer a tag that a handful of cards share
      let top = null, topScore = -1;
      hand.forEach(card => BY_ID[card].tags.forEach(tag => {
        const f = tagFreq[tag], sc = -Math.abs(f - (level === "hard" ? 5 : 3)) + r() * 0.5;
        if (sc > topScore) { topScore = sc; top = { card, tag }; }
      }));
      return { type: "clue", card: top.card, text: top.tag };
    }
    if (v.phase === "play") {
      const cw = words(v.clue);
      const card = r() < smart ? best(v.hand, c => overlap(c, cw), r) : pickRand(v.hand, r);
      return { type: "play", card };
    }
    const cw = words(v.clue), options = v.table.filter(c => c !== v.myCard);
    const card = r() < smart ? best(options, c => overlap(c, cw), r) : pickRand(options, r);
    return { type: "vote", card };
  }
  function autoplay(state, p, rng) {
    if (state.phase === "reveal") return { type: "next" };
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "muse", minPlayers: MIN, maxPlayers: MAX, newGame, actions, act, view, isOver, waitingOn, deadline, ranking, autoNext, used, awards,
    onlineOptions: ["laps"], autoplay, botLevels: ["easy", "medium", "hard"], botDecide, cards: CARDS
  };
});
