/* Caption Clash: rules engine. Contract: games/caption/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Everyone except the judge writes a caption simultaneously; answers are shuffled and shown
   anonymously in `judging` (no author in view until `roundResult` / `over`).
   Social/creative party game: bots write from a canned pool of original quips; easy/medium
   judge at random, hard judges with a simple punchiness/keyword score. */
(function (root) {
"use strict";

const PROMPT_DATA = typeof require === "function"
  ? require("./content/prompts.json")
  : (root.GameContent || {})["caption/prompts"] || { prompts: [] };

const BOT_QUIPS = [
  "A raccoon wearing a tiny high-vis vest and holding a clipboard",
  "Three penguins stacked inside a trench coat pretending to be the manager",
  "An aggressively polite voicemail from my houseplant",
  "Lukewarm soup served in a commemorative mug",
  "Proof that gravity works twice as hard on Mondays",
  "A spreadsheet titled FINAL_v7_REALLY_FINAL",
  "Five minutes of awkward eye contact in an elevator",
  "Someone microwaving leftover fish at 8:05 AM",
  "A marching band practicing right outside the window",
  "My browser with 94 open tabs and zero regrets",
  "A suspiciously confident golden retriever in sunglasses",
  "The mystery Tupperware that has been in the fridge since last autumn",
  "A dramatic slow-motion sprint for the closing bus doors",
  "An emergency stash of emergency snacks",
  "A motivational poster that just says 'Good luck with that'",
  "Two squirrels negotiating over half a bagel",
  "An alarm clock set for 6:01, 6:02, and 6:03",
  "A freshly ironed cape for a completely ordinary errand",
  "The Wi-Fi dropping out right before the good part",
  "A trophy for 'Most Enthusiasm Without Reading the Instructions'",
  "A cat sitting directly on the keyboard during a video call",
  "Unexplained glitter on every surface in the kitchen",
  "A polite note saying 'I borrowed your charger forever'",
  "A dramatic drumroll followed by absolutely nothing"
];

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

const allPrompts = () => (Array.isArray(PROMPT_DATA.prompts) ? PROMPT_DATA.prompts : []);

function buildPrompts(packs, rng, avoid) {
  const all = allPrompts(), skip = new Set(Array.isArray(avoid) ? avoid : []);
  const pks = Array.isArray(packs) && packs.length ? packs : ["everyday", "work", "school"];
  const filtered = all.filter(p => pks.includes(p.pack)).map(p => p.text);
  let pool = filtered.length ? filtered : all.map(p => p.text);
  const gone = new Set(all.filter((p, i) => skip.has(i)).map(p => p.text)), fresh = pool.filter(t => !gone.has(t));
  if (fresh.length >= 12) pool = fresh;                                   // fewer than a game's worth left: start over
  return shuffle(pool.length ? pool : ["The weirdest thing to find in your pocket: ____."], rng);
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(10, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ targetScore: 5, answerChars: 80, packs: ["everyday", "work", "school"] }, config && config.options);
  const targetScore = Math.max(1, Math.min(12, Number(o.targetScore) || 5));
  const answerChars = Math.max(20, Math.min(140, Number(o.answerChars) || 80));
  const packs = Array.isArray(o.packs) && o.packs.length ? o.packs.slice() : ["everyday", "work", "school"];
  const voting = o.voting === "all" ? "all" : "judge";
  const deck = buildPrompts(packs, rng, o.avoid);
  const prompt = deck.pop();

  return {
    n,
    names,
    options: { targetScore, answerChars, packs, voting },
    shown: [prompt],
    history: [],
    picks: Array(n).fill(null),
    phase: "prompt",
    round: 1,
    judge: 0,
    prompt,
    deck,
    submissions: Array(n).fill(null),
    shuffled: [],
    pick: null,
    winnerAuthor: null,
    scores: Array(n).fill(0)
  };
}

function view(s, p) {
  const isJudging = s.phase === "judging";
  const isResult = s.phase === "roundResult" || s.phase === "over";
  const v = {
    phase: s.phase,
    round: s.round,
    me: typeof p === "number" ? p : null,
    judge: s.judge,
    turn: (s.phase === "prompt" || s.phase === "judging" || s.phase === "roundResult") ? s.judge : null,
    prompt: s.prompt,
    submitted: s.submissions.map((sub, i) => i !== s.judge && sub !== null),
    answers: (isJudging || isResult) ? s.shuffled.map(x => ({ id: x.id, text: x.text })) : [],
    scores: s.scores.slice(),
    voting: s.options.voting || "judge",
    double: isDouble(s)
  };
  if (v.voting === "all") {
    if (s.phase === "writing") v.submitted = s.submissions.map(sub => sub !== null);
    if (s.phase === "judging") {
      v.turn = null;
      v.voted = s.picks.map(x => x !== null);
      if (typeof p === "number") {
        v.myVote = s.picks[p];
        const own = s.shuffled.find(x => x.author === p);
        v.myAnswer = own ? own.id : null;
      }
    }
  }
  if (isResult) {
    const last = (s.history || [])[(s.history || []).length - 1];
    v.winners = last ? last.winners.slice() : [];
    v.answers = s.shuffled.map(x => ({ id: x.id, text: x.text, by: x.author, votes: (s.picks || []).filter(y => y === x.id).length }));
    v.pick = s.pick;
    v.winnerAuthor = s.winnerAuthor;
  }
  return v;
}

/* the round somebody can win the match in counts double */
function isDouble(s) {
  const t = s.options.targetScore;
  if (t < 3) return false;
  if (s.phase === "roundResult" || s.phase === "over") { const last = (s.history || [])[(s.history || []).length - 1]; return !!last && last.points === 2; }
  return Math.max(...s.scores) >= t - 1;
}

const everyone = s => s.options.voting === "all";
const writes = (s, i) => everyone(s) || i !== s.judge;

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "judging" && everyone(s)) return s.picks.map((x, i) => (x === null ? i : -1)).filter(i => i >= 0);
  if (s.phase === "prompt" || s.phase === "judging" || s.phase === "roundResult") return [s.judge];
  if (s.phase === "writing") {
    const out = [];
    for (let i = 0; i < s.n; i++) {
      if (writes(s, i) && s.submissions[i] === null) out.push(i);
    }
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "prompt" || s.phase === "roundResult") return p === s.judge ? [{ type: "next" }] : [];
  if (s.phase === "writing") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || !writes(s, p) || s.submissions[p] !== null) return [];
    return [{ type: "submit", text: BOT_QUIPS[p % BOT_QUIPS.length] }];
  }
  if (s.phase === "judging" && everyone(s)) {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || s.picks[p] !== null) return [];
    return s.shuffled.filter(x => x.author !== p).map(x => ({ type: "pick", answerId: x.id }));
  }
  if (s.phase === "judging") {
    if (p !== s.judge) return [];
    return s.shuffled.map(x => ({ type: "pick", answerId: x.id }));
  }
  return [];
}

function cleanText(raw, maxLen) {
  return String(raw == null ? "" : raw).replace(/[\x00-\x1f\x7f]/g, "").trim().slice(0, maxLen);
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The match is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "next") {
    if (s.phase === "prompt") {
      const ns = Object.assign({}, s, {
        phase: "writing",
        submissions: Array(s.n).fill(null),
        shuffled: [],
        pick: null,
        winnerAuthor: null,
        picks: Array(s.n).fill(null)
      });
      return { state: ns, events: [{ type: "promptShown" }] };
    }
    if (s.phase === "roundResult") {
      let deck = s.deck.slice();
      if (!deck.length) deck = buildPrompts(s.options.packs, rng);
      const prompt = deck.pop();
      const nextJudge = (s.judge + 1) % s.n;
      const ns = Object.assign({}, s, {
        phase: "prompt",
        round: s.round + 1,
        judge: nextJudge,
        prompt,
        deck,
        shown: (s.shown || []).concat(prompt),
        submissions: Array(s.n).fill(null),
        shuffled: [],
        pick: null,
        winnerAuthor: null,
        picks: Array(s.n).fill(null)
      });
      return { state: ns, events: [] };
    }
    throw new Error("Finish the current step before advancing.");
  }

  if (a.type === "submit") {
    if (s.phase !== "writing") throw new Error("Writing is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (!writes(s, p)) throw new Error("The judge does not submit a caption this round.");
    if (s.submissions[p] !== null) throw new Error("You have already submitted your caption.");
    const text = cleanText(a.text, s.options.answerChars);
    if (!text) throw new Error("Write a funny caption before locking it in.");

    const submissions = s.submissions.slice();
    submissions[p] = text;
    const events = [{ type: "submitted", player: p }];

    let allIn = true;
    for (let i = 0; i < s.n; i++) {
      if (writes(s, i) && submissions[i] === null) { allIn = false; break; }
    }

    if (allIn) {
      const entries = [];
      for (let i = 0; i < s.n; i++) {
        if (writes(s, i)) entries.push({ author: i, text: submissions[i] });
      }
      const order = shuffle(entries, rng);
      const shuffled = order.map((e, idx) => ({ id: "a" + (idx + 1), author: e.author, text: e.text }));
      events.push({ type: "judgingStarted" });
      return {
        state: Object.assign({}, s, { phase: "judging", submissions, shuffled }),
        events
      };
    }
    return { state: Object.assign({}, s, { submissions }), events };
  }

  if (a.type === "pick") {
    if (s.phase !== "judging") throw new Error("Wait for all captions before picking a winner.");
    const all = everyone(s);
    if (all) {
      if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
      if (s.picks[p] !== null) throw new Error("You have already voted this round.");
    } else if (p !== s.judge) throw new Error("Only the judge can pick the winning caption.");
    const chosen = s.shuffled.find(x => x.id === a.answerId);
    if (!chosen) throw new Error("Tap one of the speech bubbles to pick a winner.");
    if (all && chosen.author === p) throw new Error("You cannot vote for your own caption.");

    const picks = (s.picks || Array(s.n).fill(null)).slice(), events = [];
    picks[p] = chosen.id;
    let winners = [chosen];
    if (all) {
      events.push({ type: "voteCast", player: p });
      if (picks.some(x => x === null)) return { state: Object.assign({}, s, { picks }), events };
      const count = x => picks.filter(y => y === x.id).length, most = Math.max(...s.shuffled.map(count));
      winners = s.shuffled.filter(x => count(x) === most);
    }
    const points = isDouble(s) ? 2 : 1, scores = s.scores.slice();
    winners.forEach(w => { scores[w.author] += points; });
    const top = winners[0];
    events.push({ type: "picked", author: top.author, text: top.text }, { type: "scored" });
    const reached = winners.some(w => scores[w.author] >= s.options.targetScore);
    if (reached) events.push({ type: "gameOver", winner: top.author });
    const round = { round: s.round, judge: all ? null : s.judge, points, winners: winners.map(w => w.id),
      authors: winners.map(w => w.author), lengths: s.shuffled.map(x => ({ by: x.author, len: x.text.length, votes: picks.filter(y => y === x.id).length })) };

    return {
      state: Object.assign({}, s, {
        phase: reached ? "over" : "roundResult",
        picks,
        pick: top.id,
        winnerAuthor: top.author,
        scores,
        history: (s.history || []).concat(round)
      }),
      events
    };
  }

  throw new Error("Unknown action for Caption Clash.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "prompt" || s.phase === "roundResult") return { type: "next" };
  if (s.phase === "writing" && writes(s, p) && s.submissions[p] === null) {
    return { type: "submit", text: BOT_QUIPS[(s.round + p) % BOT_QUIPS.length] };
  }
  if (s.phase === "judging") {
    const first = actions(s, p)[0];
    return first || null;
  }
  return null;
}

/* ---------------- computer players ---------------- */
function quipScore(text) {
  const len = text.length;
  let sc = (len >= 20 && len <= 65) ? 3 : 1;
  if (/[!?]/.test(text)) sc += 1;
  if (/raccoon|penguin|cat|dog|squirrel|gravity|monday|wifi|wi-fi|snack|cape/i.test(text)) sc += 2;
  return sc;
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "prompt" || v.phase === "roundResult") return { type: "next" };
  if (v.phase === "writing") {
    const used = (mem && mem.used) || [];
    const avail = BOT_QUIPS.filter(q => !used.includes(q));
    const pool = avail.length ? avail : BOT_QUIPS;
    const text = pool[Math.floor(rng() * pool.length)];
    if (mem) mem.used = used.concat([text]).slice(-12);
    return { type: "submit", text };
  }
  if (v.phase === "judging") {
    const answers = (v.answers || []).filter(x => x.id !== v.myAnswer);
    if (!answers.length || (v.voting === "all" && v.myVote != null)) return null;
    if (level === "hard" && rng() < 0.8) {
      let best = answers[0], bestSc = -1;
      for (const ans of answers) {
        const sc = quipScore(ans.text) + rng() * 0.5;
        if (sc > bestSc) { bestSc = sc; best = ans; }
      }
      return { type: "pick", answerId: best.id };
    }
    return { type: "pick", answerId: answers[Math.floor(rng() * answers.length)].id };
  }
  return null;
}

function autoNext(s) {
  return s.phase === "roundResult" ? { key: "r" + s.round, seat: s.judge, action: { type: "next" }, after: 1800 } : null;
}

function used(s) {
  const all = allPrompts();
  return (s.shown || []).map(t => all.findIndex(p => p.text === t)).filter(i => i >= 0);
}

function awards(s) {
  const out = [], h = s.history || [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!h.length) return out;
  const wins = seats.map(i => h.filter(r => r.authors.includes(i)).length), votes = seats.map(i => h.reduce((t, r) => t + r.lengths.filter(x => x.by === i).reduce((a, x) => a + x.votes, 0), 0));
  const lens = seats.map(i => { const l = h.flatMap(r => r.lengths.filter(x => x.by === i).map(x => x.len)); return l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : 0; });
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(wins, 2, "Punchline machine", "Wrote the winning caption {n} times");
  if (s.options.voting === "all") top(votes, 3, "Crowd favourite", "Collected {n} votes");
  h.filter(r => r.points === 2).forEach(r => r.authors.forEach(i => out.push({ seat: i, title: "Big finish", detail: "Won a double round", vars: {} })));
  const written = lens.filter(Boolean), short = Math.min(...written), long = Math.max(...written);
  if (written.length > 1 && short < long) {
    lens.forEach((x, i) => { if (x === short) out.push({ seat: i, title: "Short and sweet", detail: "Captions of {n} letters on average", vars: { n: x } }); });
    lens.forEach((x, i) => { if (x === long) out.push({ seat: i, title: "The novelist", detail: "Captions of {n} letters on average", vars: { n: x } }); });
  }
  return out;
}

const GameEngine = {
  id: "caption",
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
  autoNext,
  awards,
  used,
  waitingOn,
  autoplay,
  onlineOptions: ["targetScore", "answerChars", "packs"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};
GameEngine.onlineOptions.push("voting");

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
