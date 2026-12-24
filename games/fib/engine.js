/* Two Truths & a Fib (fib): rules engine. Contract: games/fib/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const norm = t => String(t == null ? "" : t).trim().toLowerCase().replace(/\s+/g, " ");
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function triplets() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/triplets.json").triplets; } catch (e) {} }
  return (root.GameContent && root.GameContent["fib/triplets"] && root.GameContent["fib/triplets"].triplets) || [];
}

function newGame(config, rng) {
  const n = Math.max(3, Math.min(10, config.players | 0 || 4));
  const o = Object.assign({ rotations: 1 }, config.options);
  const rotations = [1, 2, 3].includes(+o.rotations) ? +o.rotations : 1;
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Player " + (names.length + 1));
  const s = {
    n, names, options: { rotations },
    round: 1, totalRounds: n * rotations, teller: 0,
    phase: "write", statements: null, fibIndex: null,
    votes: Array(n).fill(null), voted: Array.from({ length: n }, (_, i) => i === 0),
    deltas: null, fooledCount: null, scores: Array(n).fill(0),
    winner: null, usedTriplets: [], history: [], scratch: [0, 0, 0]
  };
  return s;
}

function votersOf(s) { return Array.from({ length: s.n }, (_, i) => i).filter(i => i !== s.teller); }
function nextUnvoted(s) { for (let i = 0; i < s.n; i++) if (i !== s.teller && !s.voted[i]) return i; return null; }

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const v = {
    id: "fib", phase: s.phase, round: s.round, totalRounds: s.totalRounds,
    me: mine ? p : null, teller: s.teller, names: s.names.slice(), options: clone(s.options),
    voted: s.voted.slice(), scores: s.scores.slice()
  };
  if (s.phase === "discuss" || s.phase === "vote" || s.phase === "reveal") {
    v.statements = s.statements.slice();
  }
  if (s.phase === "vote") {
    v.turn = nextUnvoted(s);
    if (mine) v.myVote = s.votes[p];
  }
  if (s.phase === "reveal") {
    v.votes = s.votes.slice();
    v.fibIndex = s.fibIndex;
    v.fooledCount = s.fooledCount;
    v.deltas = s.deltas.slice();
    v.scratch = (s.scratch || [0, 0, 0]).slice();
  }
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "write") return p === s.teller ? [{ type: "submit", truths: ["Truth one here", "Truth two here"], fib: "Believable fib here" }] : [];
  if (s.phase === "discuss") return p === s.teller ? [{ type: "startVote" }] : [];
  if (s.phase === "vote") return (p !== s.teller && !s.voted[p]) ? [{ type: "vote", card: 0 }, { type: "vote", card: 1 }, { type: "vote", card: 2 }] : [];
  if (s.phase === "reveal") return p === s.teller ? [{ type: "next" }] : [];
  return [];
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "write") {
    if (p !== s.teller) throw new Error("Only " + s.names[s.teller] + " writes this round.");
    if (a.type !== "submit") throw new Error("Submit two truths and one fib.");
    if (!Array.isArray(a.truths) || a.truths.length !== 2) throw new Error("Enter two truths and one fib.");
    const t0 = String(a.truths[0] == null ? "" : a.truths[0]).trim();
    const t1 = String(a.truths[1] == null ? "" : a.truths[1]).trim();
    const fb = String(a.fib == null ? "" : a.fib).trim();
    if (!t0 || !t1 || !fb) throw new Error("All three statements must be filled in.");
    if (t0.length > 140 || t1.length > 140 || fb.length > 140) throw new Error("Keep each statement to 140 characters or fewer.");
    const n0 = norm(t0), n1 = norm(t1), nf = norm(fb);
    if (n0 === n1 || n0 === nf || n1 === nf) throw new Error("All three statements must be different.");
    const items = shuffle([{ text: t0, fib: false }, { text: t1, fib: false }, { text: fb, fib: true }], rng);
    s.statements = items.map(x => x.text);
    s.fibIndex = items.findIndex(x => x.fib);
    s.phase = "discuss";
    events.push({ type: "submitted", teller: p });
    return { state: s, events };
  }

  if (s.phase === "discuss") {
    if (a.type !== "startVote") throw new Error("Start voting when ready.");
    if (p !== s.teller && p !== 0) throw new Error("Waiting for " + s.names[s.teller] + " to start voting.");
    s.phase = "vote";
    s.votes = Array(s.n).fill(null);
    s.voted = Array.from({ length: s.n }, (_, i) => i === s.teller);
    return { state: s, events };
  }

  if (s.phase === "vote") {
    if (a.type !== "vote") throw new Error("Pick which card is the fib.");
    if (p === s.teller) throw new Error("The Storyteller does not vote.");
    if (s.voted[p]) throw new Error("You have already voted.");
    if (![0, 1, 2].includes(a.card)) throw new Error("Pick card A, B, or C.");
    s.votes[p] = a.card;
    s.voted[p] = true;
    events.push({ type: "voteCast", player: p });
    if (votersOf(s).every(i => s.voted[i])) {
      const deltas = Array(s.n).fill(0);
      let fooled = 0;
      votersOf(s).forEach(i => {
        if (s.votes[i] === s.fibIndex) deltas[i] += 1;
        else fooled++;
      });
      deltas[s.teller] += fooled;
      deltas.forEach((d, i) => { s.scores[i] += d; });
      s.deltas = deltas;
      s.fooledCount = fooled;
      s.phase = "reveal";
      s.scratch = [0, 0, 0];
      s.history = (s.history || []).concat({ teller: s.teller, fooled, voters: s.n - 1, right: s.votes.map((c, i) => i !== s.teller && c === s.fibIndex) });
      events.push({ type: "revealed", fibIndex: s.fibIndex, votes: s.votes.slice(), fooledCount: fooled });
      events.push({ type: "scored", deltas: deltas.slice() });
    }
    return { state: s, events };
  }

  if (s.phase === "reveal") {
    if (a.type === "scratch") {                                        // the storyteller rubs the foil off, and every phone shows it
      if (p !== s.teller) throw new Error("Only " + s.names[s.teller] + " scratches.");
      const x = Number(a.amount);
      if (![0, 1, 2].includes(a.card) || !(x >= 0 && x <= 1)) throw new Error("Pick card A, B, or C.");
      s.scratch = (s.scratch || [0, 0, 0]).slice();
      s.scratch[a.card] = Math.max(s.scratch[a.card], x);
      return { state: s, events };
    }
    if (a.type !== "next") throw new Error("Continue to the next round.");
    if (s.round >= s.totalRounds) {
      const best = Math.max(...s.scores);
      s.winner = s.scores.indexOf(best);
      s.phase = "over";
      events.push({ type: "gameOver", winner: s.winner });
      return { state: s, events };
    }
    s.round++;
    s.teller = (s.teller + 1) % s.n;
    s.phase = "write";
    s.statements = null;
    s.fibIndex = null;
    s.votes = Array(s.n).fill(null);
    s.voted = Array.from({ length: s.n }, (_, i) => i === s.teller);
    s.deltas = null;
    s.fooledCount = null;
    return { state: s, events };
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "write" || s.phase === "discuss" || s.phase === "reveal") return [s.teller];
  if (s.phase === "vote") return votersOf(s).filter(i => !s.voted[i]);
  return [];
}

function autoplay(s, p) {
  if (s.phase === "write") {
    const list = triplets();
    const pick = list.length ? list[(s.round - 1) % list.length] : { truths: ["I enjoy stargazing.", "I have baked bread."], fib: "I own a submarine." };
    return { type: "submit", truths: pick.truths.slice(), fib: pick.fib };
  }
  if (s.phase === "discuss") return { type: "startVote" };
  if (s.phase === "vote") return { type: "vote", card: (p + s.round) % 3 };
  return { type: "next" };
}

/* ---------------- computer players ----------------
   Storyteller bots pick an unused triplet from content/triplets.json.
   Voter bots: easy guesses mostly randomly with a slight length bias; medium checks outlier length & wording cues;
   hard also tracks each teller's slot history in mem and combines wording/outlier heuristics. */
function botObserve(v, events, level, mem) {
  mem.tellerSlots = mem.tellerSlots || {};
  (events || []).forEach(ev => {
    if (ev.type === "revealed" && typeof ev.fibIndex === "number") {
      const t = v.teller;
      mem.tellerSlots[t] = mem.tellerSlots[t] || [0, 0, 0];
      mem.tellerSlots[t][ev.fibIndex]++;
    }
  });
}

function botDecide(v, level, mem, rng) {
  if (v.phase === "discuss") return { type: "startVote" };
  if (v.phase === "reveal") {
    const left = [0, 1, 2].filter(i => v.scratch && v.scratch[i] < 1 && i !== v.fibIndex).concat(v.scratch && v.scratch[v.fibIndex] < 1 ? [v.fibIndex] : []);
    return v.me === v.teller && left.length ? { type: "scratch", card: left[0], amount: 1 } : { type: "next" };
  }
  if (v.phase === "write") {
    const list = triplets();
    mem.used = mem.used || [];
    const avail = list.filter((_, i) => !mem.used.includes(i));
    const idx = avail.length ? list.indexOf(avail[Math.floor(rnd(rng) * avail.length)]) : Math.floor(rnd(rng) * Math.max(1, list.length));
    mem.used.push(idx);
    const t = list[idx] || { truths: ["Honey never spoils.", "Venus spins backwards."], fib: "Penguins have two stomachs." };
    return { type: "submit", truths: t.truths.slice(), fib: t.fib };
  }
  // vote phase
  const st = v.statements || ["", "", ""];
  if (level === "easy") {
    return { type: "vote", card: Math.floor(rnd(rng) * 3) };
  }
  // Heuristic: outlier length + extreme/specific tell words ("only", "every", "never", "ancient", numbers)
  const lens = st.map(x => x.length);
  const avg = (lens[0] + lens[1] + lens[2]) / 3;
  const scores = st.map((txt, i) => {
    let sc = Math.abs(txt.length - avg) / 30;
    if (/\b(only|every|never|always|entire|completely|originally)\b/i.test(txt)) sc += 0.45;
    if (level === "hard" && mem.tellerSlots && mem.tellerSlots[v.teller]) {
      const hist = mem.tellerSlots[v.teller];
      const tot = hist[0] + hist[1] + hist[2] || 1;
      sc += (hist[i] / tot) * 0.6;
    }
    return sc + rnd(rng) * (level === "hard" ? 0.15 : 0.45);
  });
  let best = 0;
  if (scores[1] > scores[best]) best = 1;
  if (scores[2] > scores[best]) best = 2;
  return { type: "vote", card: best };
}

function autoNext(s) {
  return s.phase === "reveal" && (s.scratch || []).every(x => x >= 1) ? { key: "r" + s.round, seat: s.teller, action: { type: "next" }, after: 1200 } : null;
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  h.forEach(r => { if (r.fooled === r.voters) out.push({ seat: r.teller, title: "Poker face", detail: "Fooled the whole room", vars: {} }); });
  top(seats.map(i => h.filter(r => r.teller === i).reduce((t, r) => t + r.fooled, 0)), 2, "Smooth talker", "Fooled {n} players with their fibs");
  top(seats.map(i => h.filter(r => r.right[i]).length), 2, "Lie detector", "Caught the fib {n} times");
  seats.forEach(i => { const turns = h.filter(r => r.teller !== i); if (turns.length >= 2 && turns.every(r => !r.right[i])) out.push({ seat: i, title: "Trusting soul", detail: "Believed every fib", vars: {} }); });
  seats.forEach(i => { const mine = h.filter(r => r.teller === i); if (mine.length && mine.every(r => !r.fooled)) out.push({ seat: i, title: "Open book", detail: "Fooled nobody", vars: {} }); });
  return out;
}

const GameEngine = {
  autoNext, awards,
  id: "fib", minPlayers: 3, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["rotations"],
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
