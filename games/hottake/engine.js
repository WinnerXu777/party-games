/* Hot Take Meter: rules engine. Contract: games/hottake/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Scoring (per BRIEF.md):
     - Count each player's secret `stance` ("agree" | "depends" | "disagree").
     - `majority` is the stance(s) with the highest count.
     - Predicting a sole majority stance awards +2 points.
     - Predicting any tied-top majority stance awards +1 point.
     - Otherwise 0 points. */
(function (root) {
"use strict";

const STANCES = ["agree", "depends", "disagree"];
const PACK_DATA = typeof require === "function"
  ? require("./content/takes.json")
  : (root.GameContent || {})["hottake/takes"] || { packs: {} };
const PACK_NAMES = Object.keys(PACK_DATA.packs || {});

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

const allTakes = () => Object.values(PACK_DATA.packs || {}).reduce((a, l) => a.concat(Array.isArray(l) ? l : []), []);

function buildDeck(pack, rng, avoid) {
  const packs = PACK_DATA.packs || {};
  const list = [];
  if (pack !== "all" && Array.isArray(packs[pack])) {
    for (const take of packs[pack]) list.push({ take, pack });
  } else {
    for (const k of Object.keys(packs)) {
      if (Array.isArray(packs[k])) {
        for (const take of packs[k]) list.push({ take, pack: k });
      }
    }
  }
  if (!list.length) list.push({ take: "Breakfast food tastes better at dinner", pack: "food" });
  const all = allTakes(), gone = new Set((Array.isArray(avoid) ? avoid : []).map(i => all[i])), fresh = list.filter(x => !gone.has(x.take));
  return shuffle(fresh.length >= 20 ? fresh : list, rng);
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(12, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ pack: "all", rounds: 8 }, config && config.options);
  const pack = (o.pack === "all" || PACK_NAMES.includes(o.pack)) ? o.pack : "all";
  const deck = buildDeck(pack, rng, o.avoid);
  const reqRounds = Number(o.rounds) || 8;
  const totalRounds = Math.max(1, Math.min(deck.length, Math.min(20, reqRounds)));
  const cards = deck.slice(0, totalRounds);

  return {
    n,
    names,
    options: { pack, rounds: totalRounds },
    phase: "take",
    round: 1,
    totalRounds,
    cards,
    picks: Array(n).fill(null),
    counts: null,
    majority: null,
    deltas: null,
    history: [],
    scores: Array(n).fill(0)
  };
}

function currentCard(s) {
  return s.cards[Math.min(s.round - 1, s.cards.length - 1)] || { take: "", pack: s.options.pack };
}

function firstUnlocked(picks) {
  const idx = picks.indexOf(null);
  return idx >= 0 ? idx : 0;
}

function view(s, p) {
  const card = currentCard(s);
  const locked = s.picks.map(pk => pk !== null);
  const v = {
    phase: s.phase,
    round: s.round,
    totalRounds: s.totalRounds,
    me: typeof p === "number" ? p : null,
    take: card.take,
    pack: card.pack,
    locked,
    scores: s.scores.slice()
  };
  if (s.phase === "take") {
    v.turn = 0;
  } else if (s.phase === "lock") {
    v.turn = firstUnlocked(s.picks);
    if (typeof p === "number" && p >= 0 && p < s.n) {
      v.myPick = s.picks[p] ? { stance: s.picks[p].stance, predict: s.picks[p].predict } : null;
    }
  } else if (s.phase === "reveal") {
    v.picks = s.picks.map(pk => ({ stance: pk.stance, predict: pk.predict }));
    v.counts = Object.assign({}, s.counts);
    v.majority = s.majority.slice();
    v.deltas = s.deltas.slice();
  }
  if (s.phase === "over") v.history = (s.history || []).map(h => ({ stances: h.stances.slice(), majority: h.majority.slice() }));
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "take" || s.phase === "reveal") return [0];
  if (s.phase === "lock") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.picks[i] === null) out.push(i);
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "take") return p === 0 ? [{ type: "startLock" }] : [];
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  if (s.phase === "lock") {
    if (typeof p !== "number" || p < 0 || p >= s.n || s.picks[p] !== null) return [];
    const out = [];
    for (const stance of STANCES) {
      for (const predict of STANCES) out.push({ type: "lock", stance, predict });
    }
    return out;
  }
  return [];
}

function act(s, p, a) {
  if (s.phase === "over") throw new Error("The broadcast is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "startLock") {
    if (s.phase !== "take") throw new Error("You can only open voting from the Hot Take screen.");
    const ns = Object.assign({}, s, { phase: "lock", picks: Array(s.n).fill(null) });
    return { state: ns, events: [] };
  }

  if (a.type === "lock") {
    if (s.phase !== "lock") throw new Error("Locking in is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.picks[p] !== null) throw new Error("You have already locked in your pick.");
    if (!STANCES.includes(a.stance)) throw new Error("Choose Agree, Depends, or Disagree for your stance.");
    if (!STANCES.includes(a.predict)) throw new Error("Choose Agree, Depends, or Disagree for your majority prediction.");

    const picks = s.picks.slice();
    picks[p] = { stance: a.stance, predict: a.predict };
    const events = [{ type: "locked", player: p }];

    if (picks.every(pk => pk !== null)) {
      const counts = { agree: 0, depends: 0, disagree: 0 };
      for (const pk of picks) counts[pk.stance]++;
      const top = Math.max(counts.agree, counts.depends, counts.disagree);
      const majority = STANCES.filter(st => counts[st] === top);
      const pts = majority.length === 1 ? 2 : 1;
      const deltas = picks.map(pk => (majority.includes(pk.predict) ? pts : 0));
      const scores = s.scores.map((sc, i) => sc + deltas[i]);

      events.push({
        type: "revealed",
        counts: Object.assign({}, counts),
        majority: majority.slice(),
        picks: picks.map(pk => ({ stance: pk.stance, predict: pk.predict }))
      });
      events.push({ type: "scored", deltas: deltas.slice() });

      const ns = Object.assign({}, s, {
        phase: "reveal",
        picks,
        counts,
        majority,
        deltas,
        scores,
        history: (s.history || []).concat({ stances: picks.map(pk => pk.stance), majority: majority.slice() })
      });
      return { state: ns, events };
    }

    return { state: Object.assign({}, s, { picks }), events };
  }

  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Finish locking in before moving on.");
    if (s.round >= s.totalRounds) {
      return { state: Object.assign({}, s, { phase: "over" }), events: [] };
    }
    const nextRound = s.round + 1;
    const card = s.cards[nextRound - 1];
    const ns = Object.assign({}, s, {
      phase: "take",
      round: nextRound,
      picks: Array(s.n).fill(null),
      counts: null,
      majority: null,
      deltas: null
    });
    return { state: ns, events: [{ type: "takeShown", take: card.take, round: nextRound }] };
  }

  throw new Error("Unknown action for Hot Take Meter.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "take") return { type: "startLock" };
  if (s.phase === "reveal") return { type: "next" };
  if (s.phase === "lock" && s.picks[p] === null) return { type: "lock", stance: "depends", predict: "depends" };
  return null;
}

/* ---------------- computer players ----------------
   Simple social-party bots:
   - easy: random stance and prediction.
   - medium: uses a lightweight statement-text lean (e.g. "always"/"never"/"officially" leans disagree/agree).
   - hard: combines statement lean with observed table stance tendencies stored in `mem`. */
function statementLean(text) {
  const t = String(text || "").toLowerCase();
  if (/always|never|officially|definitely|every/.test(t)) return "disagree";
  if (/better|best|good|love|great|fun/.test(t)) return "agree";
  return "depends";
}

function botObserve(v, events, level, mem) {
  if (!mem) return;
  for (const ev of events || []) {
    if (ev.type === "revealed" && ev.counts) {
      mem.seen = mem.seen || { agree: 0, depends: 0, disagree: 0 };
      for (const st of STANCES) mem.seen[st] += ev.counts[st] || 0;
    }
  }
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "take") return { type: "startLock" };
  if (v.phase === "reveal") return { type: "next" };
  if (v.phase === "lock") {
    const pickRand = () => STANCES[Math.floor(rng() * STANCES.length)];
    if (level === "easy") {
      return { type: "lock", stance: pickRand(), predict: pickRand() };
    }
    const lean = statementLean(v.take);
    const stance = rng() < 0.65 ? lean : pickRand();
    if (level === "medium") {
      return { type: "lock", stance, predict: rng() < 0.75 ? lean : pickRand() };
    }
    // hard: blend statement lean with observed room bias in mem
    const seen = (mem && mem.seen) || { agree: 0, depends: 0, disagree: 0 };
    const weights = {
      agree: (seen.agree || 0) + (lean === "agree" ? 3 : 1),
      depends: (seen.depends || 0) + (lean === "depends" ? 3 : 1),
      disagree: (seen.disagree || 0) + (lean === "disagree" ? 3 : 1)
    };
    let best = STANCES[0];
    for (const st of STANCES) if (weights[st] > weights[best]) best = st;
    return { type: "lock", stance, predict: rng() < 0.85 ? best : lean };
  }
  return null;
}

function autoNext(s) {
  return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 2400 } : null;
}

function used(s) {
  const all = allTakes();
  return (s.cards || []).slice(0, s.round).map(c => all.indexOf(c.take)).filter(i => i >= 0);
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const count = f => seats.map(i => h.filter(r => f(r, i)).length);
  top(s.scores.slice(), 2, "Room reader", "Scored {n} points guessing the room");
  top(count((r, i) => r.stances.filter(x => x === r.stances[i]).length === 1), 2, "Lone voice", "Stood alone on {n} takes");
  top(count((r, i) => r.stances[i] === "depends"), 3, "Fence sitter", "Said Depends {n} times");
  top(count((r, i) => r.majority.includes(r.stances[i])), 3, "Voice of the people", "Sided with the majority {n} times");
  if (h.length >= 4) seats.forEach(i => { if (h.every(r => r.stances[i] !== "depends")) out.push({ seat: i, title: "Strong opinions", detail: "Never once said Depends", vars: {} }); });
  return out;
}

const GameEngine = {
  id: "hottake",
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
  onlineOptions: ["pack", "rounds"],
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
