/* Fake News (fakenews): rules engine. Contract: games/fakenews/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const norm = t => String(t == null ? "" : t).normalize("NFKC").trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ");
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function allPrompts() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/prompts.json"); } catch (e) {} }
  const gc = root.GameContent && root.GameContent["fakenews/prompts"];
  return Array.isArray(gc) ? gc : (gc && gc.prompts) || [];
}

function pickPrompt(s, rng) {
  const all = allPrompts();
  const cat = s.options.category;
  const skip = new Set(s.avoid || []), inCat = p => !cat || cat === "mixed" || p.category === cat;
  let pool = all.filter((p, i) => !s.used.includes(i) && !skip.has(i) && inCat(p));
  if (!pool.length) pool = all.filter((p, i) => !s.used.includes(i) && inCat(p));
  if (!pool.length) pool = all.filter((_, i) => !s.used.includes(i));
  if (!pool.length) pool = all;
  const pick = pool[Math.floor(rnd(rng) * pool.length)];
  const idx = all.indexOf(pick);
  if (idx >= 0) s.used.push(idx);
  return clone(pick);
}

function startRound(s, rng) {
  const t = Object.assign({}, s, {
    round: s.round + 1, phase: "write",
    fakes: Array(s.n).fill(null), written: Array(s.n).fill(false),
    entries: null, votes: Array(s.n).fill(null), voted: Array(s.n).fill(false),
    deltas: null
  });
  t.current = pickPrompt(t, rng);
  return t;
}

function newGame(config, rng) {
  const n = Math.max(3, Math.min(10, config.players | 0 || 4));
  const o = Object.assign({ rounds: 6, category: "mixed" }, config.options);
  const rounds = [4, 6, 8, 10].includes(+o.rounds) ? +o.rounds : 6;
  const category = ["mixed", "words", "history", "science", "laws", "animals"].includes(o.category) ? o.category : "mixed";
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Player " + (names.length + 1));
  const base = { n, names, options: { rounds, category }, round: 0, scores: Array(n).fill(0), used: [], winner: null, history: [], avoid: Array.isArray(o.avoid) ? o.avoid.slice(0, 1000) : [] };
  return startRound(base, rng);
}

function nextPending(arr) { for (let i = 0; i < arr.length; i++) if (!arr[i]) return i; return null; }

function buildEntries(s, rng) {
  const byNorm = new Map();
  const cards = [];
  s.fakes.forEach((txt, p) => {
    const k = norm(txt);
    if (byNorm.has(k)) {
      byNorm.get(k).authors.push(p);
    } else {
      const card = { text: txt, authors: [p], isTruth: false };
      byNorm.set(k, card);
      cards.push(card);
    }
  });
  cards.push({ text: s.current.truth, authors: [], isTruth: true });
  return shuffle(cards, rng).map((c, idx) => ({ id: "e" + idx, text: c.text, authors: c.authors, isTruth: c.isTruth }));
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const revealed = s.phase === "reveal" || s.phase === "over";
  const v = {
    id: "fakenews", phase: s.phase, round: s.round, rounds: s.options.rounds,
    me: mine ? p : null,
    turn: s.phase === "write" ? nextPending(s.written) : s.phase === "vote" ? nextPending(s.voted) : 0,
    names: s.names.slice(), options: clone(s.options),
    prompt: { prompt: s.current.prompt, category: s.current.category },
    written: s.written.slice(), voted: s.voted.slice(), scores: s.scores.slice()
  };
  if (s.phase === "vote") {
    v.entries = s.entries.map(e => ({ id: e.id, text: e.text, isMine: mine ? e.authors.includes(p) : false }));
    if (mine) v.myVote = s.votes[p];
  } else if (revealed) {
    v.entries = s.entries.map(e => ({
      id: e.id, text: e.text,
      author: e.isTruth ? null : e.authors[0],
      authors: e.authors.slice(),
      isTruth: e.isTruth,
      voters: s.votes.map((eid, i) => (eid === e.id ? i : -1)).filter(i => i >= 0)
    }));
    v.truth = s.current.truth;
    v.deltas = s.deltas.slice();
  }
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "write") return !s.written[p] ? [{ type: "submit", text: "A plausible fabricated answer." }] : [];
  if (s.phase === "vote") {
    if (s.voted[p]) return [];
    return s.entries.filter(e => !e.authors.includes(p)).map(e => ({ type: "vote", entryId: e.id }));
  }
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  return [];
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "write") {
    if (a.type !== "submit" && a.type !== "submitFake") throw new Error("Write a fake answer first.");
    if (s.written[p]) throw new Error("You have already filed your answer.");
    const text = String(a.text == null ? "" : a.text).trim().slice(0, 140);
    if (!text) throw new Error("Type a fake answer first.");
    if (norm(text) === norm(s.current.truth)) throw new Error("That is the real answer, write a fake.");
    s.fakes[p] = text;
    s.written[p] = true;
    events.push({ type: "submitted", player: p });
    if (s.written.every(Boolean)) {
      s.entries = buildEntries(s, rng);
      s.phase = "vote";
    }
    return { state: s, events };
  }

  if (s.phase === "vote") {
    if (a.type !== "vote") throw new Error("Pick the headline you think is true.");
    if (s.voted[p]) throw new Error("You have already voted.");
    const entry = s.entries.find(e => e.id === a.entryId);
    if (!entry) throw new Error("Choose one of the listed answers.");
    if (entry.authors.includes(p)) throw new Error("You cannot vote for your own fake.");
    s.votes[p] = entry.id;
    s.voted[p] = true;
    events.push({ type: "voted", player: p });
    if (s.voted.every(Boolean)) {
      const deltas = Array(s.n).fill(0);
      s.votes.forEach((eid, voter) => {
        const picked = s.entries.find(e => e.id === eid);
        if (!picked) return;
        if (picked.isTruth) deltas[voter] += 2;
        else picked.authors.forEach(au => { deltas[au] += 1; });
      });
      deltas.forEach((d, i) => { s.scores[i] += d; });
      s.deltas = deltas;
      s.phase = "reveal";
      s.history = (s.history || []).concat({
        right: s.votes.map(eid => (s.entries.find(x => x.id === eid) || {}).isTruth === true),
        fooled: s.fakes.map((_, au) => s.votes.filter(eid => { const x = s.entries.find(y => y.id === eid); return x && !x.isTruth && x.authors.includes(au); }).length)
      });
      events.push({ type: "revealed", truth: s.current.truth });
      events.push({ type: "scored", deltas: deltas.slice() });
    }
    return { state: s, events };
  }

  if (s.phase === "reveal") {
    if (a.type !== "next") throw new Error("Continue to the next round.");
    if (s.round >= s.options.rounds) {
      const best = Math.max(...s.scores);
      s.winner = s.scores.indexOf(best);
      s.phase = "over";
      events.push({ type: "gameOver", winner: s.winner });
      return { state: s, events };
    }
    return { state: startRound(s, rng), events };
  }
  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "write") return s.written.map((w, i) => (!w ? i : -1)).filter(i => i >= 0);
  if (s.phase === "vote") return s.voted.map((w, i) => (!w ? i : -1)).filter(i => i >= 0);
  if (s.phase === "reveal") return [0];
  return [];
}

function autoplay(s, p) {
  if (s.phase === "write") {
    const decoys = (s.current && s.current.decoys) || ["A traditional wooden tool used in coastal workshops."];
    return { type: "submit", text: decoys[p % decoys.length] };
  }
  if (s.phase === "vote") {
    const cand = s.entries.find(e => !e.authors.includes(p)) || s.entries[0];
    return { type: "vote", entryId: cand.id };
  }
  return { type: "next" };
}

/* ---------------- computer players ----------------
   Write: bots pick a believable decoy from content/prompts.json matching the current prompt.
   Vote: easy picks randomly; medium slightly favors encyclopedic-length answers; hard scores each candidate by how distinct its
   length and phrasing are from the pack (spotting real trivia among player/bot decoys). */
function botDecide(v, level, mem, rng) {
  if (v.phase === "reveal") return { type: "next" };
  if (v.phase === "write") {
    const all = allPrompts();
    const match = all.find(x => x.prompt === v.prompt.prompt);
    const decoys = (match && match.decoys && match.decoys.length) ? match.decoys : ["A painted wooden token traded at winter fairs."];
    const pick = decoys[(v.me + Math.floor(rnd(rng) * decoys.length)) % decoys.length];
    return { type: "submit", text: pick };
  }
  const cands = (v.entries || []).filter(e => !e.isMine);
  if (!cands.length) return { type: "vote", entryId: v.entries[0].id };
  if (level === "easy") return { type: "vote", entryId: cands[Math.floor(rnd(rng) * cands.length)].id };
  const avgLen = cands.reduce((a, c) => a + c.text.length, 0) / cands.length;
  let best = cands[0], bs = -Infinity;
  cands.forEach(c => {
    const sc = Math.abs(c.text.length - avgLen) * (level === "hard" ? 0.04 : 0.02) + rnd(rng) * (level === "hard" ? 0.2 : 0.7);
    if (sc > bs) { bs = sc; best = c; }
  });
  return { type: "vote", entryId: best.id };
}

function autoNext(s) {
  return s.phase === "reveal" ? { key: "r" + s.round, seat: 0, action: { type: "next" }, after: 2200 * (s.entries || []).length } : null;
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const fooled = seats.map(i => h.reduce((t, r) => t + r.fooled[i], 0)), right = seats.map(i => h.filter(r => r.right[i]).length);
  top(fooled, 2, "Master of spin", "Fooled rivals {n} times");
  top(right, 2, "Fact checker", "Found the truth {n} times");
  top(seats.map(i => Math.max(...h.map(r => r.fooled[i]))), 3, "Front page scoop", "One story fooled {n} people");
  top(seats.map(i => h.filter(r => !r.right[i]).length), 3, "Believes anything", "Fell for {n} fakes");
  return out;
}

const GameEngine = {
  autoNext, awards, used: s => (s.used || []).slice(),
  id: "fakenews", minPlayers: 3, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn, autoplay, onlineOptions: ["rounds", "category"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
