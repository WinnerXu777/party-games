/* Most Likely To...: rules engine. Contract: games/likely/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Simultaneous voting in `vote`: everyone votes secretly; ties share the crown;
   every player who voted for a crowned winner earns +1 point. */
(function (root) {
"use strict";

const PACK_DATA = typeof require === "function"
  ? require("./content/prompts.json")
  : (root.GameContent || {})["likely/prompts"] || { packs: {} };

const PACK_NAMES = Object.keys(PACK_DATA.packs || {});

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/* every prompt in one fixed order, so that "used" can be told by position (platform/seen.js) */
const allPrompts = () => Object.values(PACK_DATA.packs || {}).reduce((a, l) => a.concat(Array.isArray(l) ? l : []), []);

function buildDeck(pack, rng, avoid) {
  const packs = PACK_DATA.packs || {};
  const list = [];
  if (pack !== "all" && Array.isArray(packs[pack])) {
    for (const p of packs[pack]) list.push({ prompt: p, pack });
  } else {
    for (const k of Object.keys(packs)) {
      if (Array.isArray(packs[k])) {
        for (const p of packs[k]) list.push({ prompt: p, pack: k });
      }
    }
  }
  if (!list.length) {
    list.push({ prompt: "Most likely to laugh at their own joke", pack: "everyday" });
  }
  const all = allPrompts(), gone = new Set((Array.isArray(avoid) ? avoid : []).map(i => all[i])), fresh = list.filter(x => !gone.has(x.prompt));
  return shuffle(fresh.length >= 20 ? fresh : list, rng);
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(12, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ pack: "all", rounds: 10, allowSelfVote: true }, config && config.options);
  const pack = (o.pack === "all" || PACK_NAMES.includes(o.pack)) ? o.pack : "all";
  const allowSelfVote = o.allowSelfVote !== false && o.allowSelfVote !== "false";
  const deck = buildDeck(pack, rng, o.avoid);
  const reqRounds = Number(o.rounds) || 10;
  const totalRounds = Math.max(1, Math.min(deck.length, Math.min(20, reqRounds)));
  const cards = deck.slice(0, totalRounds);

  return {
    n,
    names,
    options: { pack, rounds: totalRounds, allowSelfVote },
    phase: "prompt",
    round: 1,
    totalRounds,
    cards,
    votes: Array(n).fill(null),
    tally: null,
    winners: null,
    deltas: null,
    history: [],
    crowns: Array.from({ length: n }, () => []),
    scores: Array(n).fill(0)
  };
}

function currentCard(s) {
  return s.cards[Math.min(s.round - 1, s.cards.length - 1)] || { prompt: "", pack: s.options.pack };
}

function firstUnvoted(votes) {
  const idx = votes.indexOf(null);
  return idx >= 0 ? idx : 0;
}

function view(s, p) {
  const card = currentCard(s);
  const voted = s.votes.map(v => v !== null);
  const v = {
    phase: s.phase,
    round: s.round,
    totalRounds: s.totalRounds,
    me: typeof p === "number" ? p : null,
    prompt: card.prompt,
    pack: card.pack,
    allowSelfVote: s.options.allowSelfVote,
    voted,
    crowns: s.crowns.map(c => c.slice()),
    scores: s.scores.slice()
  };
  if (s.phase === "prompt") {
    v.turn = 0;
  } else if (s.phase === "vote") {
    v.turn = firstUnvoted(s.votes);
    if (typeof p === "number" && p >= 0 && p < s.n) {
      v.myVote = s.votes[p];
    }
  } else if (s.phase === "reveal") {
    v.votes = s.votes.slice();
    v.tally = s.tally.slice();
    v.winners = s.winners.slice();
    v.deltas = s.deltas.slice();
  }
  if (s.phase === "over") v.history = (s.history || []).map(h => h.slice());
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "prompt" || s.phase === "reveal") return [0];
  if (s.phase === "vote") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.votes[i] === null) out.push(i);
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "prompt") return p === 0 ? [{ type: "startVote" }] : [];
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  if (s.phase === "vote") {
    if (typeof p !== "number" || p < 0 || p >= s.n || s.votes[p] !== null) return [];
    const out = [];
    for (let t = 0; t < s.n; t++) {
      if (!s.options.allowSelfVote && t === p) continue;
      out.push({ type: "vote", target: t });
    }
    return out;
  }
  return [];
}

function act(s, p, a) {
  if (s.phase === "over") throw new Error("The game is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "startVote") {
    if (s.phase !== "prompt") throw new Error("Voting can only start from the prompt screen.");
    const ns = Object.assign({}, s, { phase: "vote", votes: Array(s.n).fill(null) });
    return { state: ns, events: [] };
  }

  if (a.type === "vote") {
    if (s.phase !== "vote") throw new Error("Voting is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.votes[p] !== null) throw new Error("You have already voted this round.");
    const target = a.target;
    if (!Number.isInteger(target) || target < 0 || target >= s.n) throw new Error("Pick a valid player to vote for.");
    if (!s.options.allowSelfVote && target === p) throw new Error("You cannot vote for yourself in this game.");

    const votes = s.votes.slice();
    votes[p] = target;
    const events = [{ type: "voteCast", player: p }];

    if (votes.every(v => v !== null)) {
      const tally = Array(s.n).fill(0);
      for (const t of votes) tally[t]++;
      const maxVotes = Math.max(...tally);
      const winners = [];
      for (let i = 0; i < s.n; i++) if (tally[i] === maxVotes) winners.push(i);

      const deltas = votes.map(t => (winners.includes(t) ? 1 : 0));
      const scores = s.scores.map((sc, i) => sc + deltas[i]);
      const card = currentCard(s);
      const crowns = s.crowns.map((c, i) => (winners.includes(i) ? c.concat([card.prompt]) : c.slice()));

      events.push({ type: "revealed", tally: tally.slice(), winners: winners.slice(), votes: votes.slice() });
      events.push({ type: "scored", deltas: deltas.slice() });

      const ns = Object.assign({}, s, {
        phase: "reveal",
        votes,
        tally,
        winners,
        deltas,
        crowns,
        scores,
        history: (s.history || []).concat([votes.slice()])
      });
      return { state: ns, events };
    }

    const ns = Object.assign({}, s, { votes });
    return { state: ns, events };
  }

  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Finish voting before moving on.");
    if (s.round >= s.totalRounds) {
      const ns = Object.assign({}, s, { phase: "over" });
      return { state: ns, events: [] };
    }
    const nextRound = s.round + 1;
    const card = s.cards[nextRound - 1];
    const ns = Object.assign({}, s, {
      phase: "prompt",
      round: nextRound,
      votes: Array(s.n).fill(null),
      tally: null,
      winners: null,
      deltas: null
    });
    return { state: ns, events: [{ type: "promptShown", prompt: card.prompt, round: nextRound }] };
  }

  throw new Error("Unknown action for Most Likely To.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "prompt") return { type: "startVote" };
  if (s.phase === "reveal") return { type: "next" };
  if (s.phase === "vote" && s.votes[p] === null) {
    const target = s.options.allowSelfVote ? p : (p + 1) % s.n;
    return { type: "vote", target };
  }
  return null;
}

/* ---------------- computer players ----------------
   Social party game: easy and medium vote at random; hard uses simple memory
   of prior-round crown winners (plus current crowns in view) to vote with the room trend. */
function botObserve(v, events, level, mem) {
  if (!mem) return;
  for (const ev of events || []) {
    if (ev.type === "revealed" && Array.isArray(ev.winners)) {
      mem.priorWinners = mem.priorWinners || {};
      for (const w of ev.winners) mem.priorWinners[w] = (mem.priorWinners[w] || 0) + 1;
    }
  }
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "prompt") return { type: "startVote" };
  if (v.phase === "reveal") return { type: "next" };
  if (v.phase === "vote") {
    const n = v.scores.length;
    const legal = [];
    for (let i = 0; i < n; i++) {
      if (!v.allowSelfVote && i === v.me) continue;
      legal.push(i);
    }
    if (level === "hard" && rng() < 0.75) {
      const weights = legal.map(i => {
        const memHits = (mem && mem.priorWinners && mem.priorWinners[i]) || 0;
        const crownHits = (v.crowns && v.crowns[i] ? v.crowns[i].length : 0);
        return 1 + memHits * 2 + crownHits;
      });
      const total = weights.reduce((a, b) => a + b, 0);
      let r = rng() * total;
      for (let k = 0; k < legal.length; k++) {
        r -= weights[k];
        if (r <= 0) return { type: "vote", target: legal[k] };
      }
    }
    return { type: "vote", target: legal[Math.floor(rng() * legal.length)] };
  }
  return null;
}

function autoNext(s) {
  return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 1600 + s.n * 340 } : null;
}

function used(s) {
  const all = allPrompts();
  return (s.cards || []).slice(0, s.round).map(c => all.indexOf(c.prompt)).filter(i => i >= 0);
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const got = seats.map(i => h.reduce((t, r) => t + r.filter(x => x === i).length, 0));
  const self = seats.map(i => h.filter(r => r[i] === i).length);
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(s.scores.slice(), 1, "Mind reader", "Voted with the room {n} times");
  top(s.crowns.map(c => c.length), 2, "Main character", "Crowned {n} times");
  top(got, 3, "Talk of the table", "Collected {n} votes");
  top(self, 2, "Self-nominated", "Voted for themselves {n} times");
  got.forEach((x, i) => { if (!x) out.push({ seat: i, title: "Under the radar", detail: "Not one vote all game", vars: {} }); });
  seats.forEach(i => { const c = {}; h.forEach(r => { if (r[i] != null && r[i] !== i) c[r[i]] = (c[r[i]] || 0) + 1; }); const m = Math.max(0, ...Object.values(c)); if (m >= 3) out.push({ seat: i, title: "Has a favourite", detail: "Picked the same person {n} times", vars: { n: m } }); });
  return out;
}

const GameEngine = {
  id: "likely",
  minPlayers: 3,
  maxPlayers: 12,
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
  onlineOptions: ["pack", "rounds", "allowSelfVote"],
  autoNext,
  awards,
  used,
  botLevels: ["easy", "medium", "hard"],
  botDecide,
  botObserve
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
