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

function buildPrompts(packs, rng) {
  const all = Array.isArray(PROMPT_DATA.prompts) ? PROMPT_DATA.prompts : [];
  const pks = Array.isArray(packs) && packs.length ? packs : ["everyday", "work", "school"];
  const filtered = all.filter(p => pks.includes(p.pack)).map(p => p.text);
  const pool = filtered.length ? filtered : all.map(p => p.text);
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
  const deck = buildPrompts(packs, rng);
  const prompt = deck.pop();

  return {
    n,
    names,
    options: { targetScore, answerChars, packs },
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
    scores: s.scores.slice()
  };
  if (isResult) {
    v.pick = s.pick;
    v.winnerAuthor = s.winnerAuthor;
  }
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "prompt" || s.phase === "judging" || s.phase === "roundResult") return [s.judge];
  if (s.phase === "writing") {
    const out = [];
    for (let i = 0; i < s.n; i++) {
      if (i !== s.judge && s.submissions[i] === null) out.push(i);
    }
    return out;
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "prompt" || s.phase === "roundResult") return p === s.judge ? [{ type: "next" }] : [];
  if (s.phase === "writing") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n || p === s.judge || s.submissions[p] !== null) return [];
    return [{ type: "submit", text: BOT_QUIPS[p % BOT_QUIPS.length] }];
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
        winnerAuthor: null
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
        submissions: Array(s.n).fill(null),
        shuffled: [],
        pick: null,
        winnerAuthor: null
      });
      return { state: ns, events: [] };
    }
    throw new Error("Finish the current step before advancing.");
  }

  if (a.type === "submit") {
    if (s.phase !== "writing") throw new Error("Writing is not open right now.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (p === s.judge) throw new Error("The judge does not submit a caption this round.");
    if (s.submissions[p] !== null) throw new Error("You have already submitted your caption.");
    const text = cleanText(a.text, s.options.answerChars);
    if (!text) throw new Error("Write a funny caption before locking it in.");

    const submissions = s.submissions.slice();
    submissions[p] = text;
    const events = [{ type: "submitted", player: p }];

    let allIn = true;
    for (let i = 0; i < s.n; i++) {
      if (i !== s.judge && submissions[i] === null) { allIn = false; break; }
    }

    if (allIn) {
      const entries = [];
      for (let i = 0; i < s.n; i++) {
        if (i !== s.judge) entries.push({ author: i, text: submissions[i] });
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
    if (p !== s.judge) throw new Error("Only the judge can pick the winning caption.");
    const chosen = s.shuffled.find(x => x.id === a.answerId);
    if (!chosen) throw new Error("Tap one of the speech bubbles to pick a winner.");

    const scores = s.scores.slice();
    scores[chosen.author]++;
    const events = [
      { type: "picked", author: chosen.author, text: chosen.text },
      { type: "scored" }
    ];
    const reached = scores[chosen.author] >= s.options.targetScore;
    if (reached) events.push({ type: "gameOver", winner: chosen.author });

    return {
      state: Object.assign({}, s, {
        phase: reached ? "over" : "roundResult",
        pick: chosen.id,
        winnerAuthor: chosen.author,
        scores
      }),
      events
    };
  }

  throw new Error("Unknown action for Caption Clash.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "prompt" || s.phase === "roundResult") return { type: "next" };
  if (s.phase === "writing" && p !== s.judge && s.submissions[p] === null) {
    return { type: "submit", text: BOT_QUIPS[(s.round + p) % BOT_QUIPS.length] };
  }
  if (s.phase === "judging" && p === s.judge && s.shuffled.length) {
    return { type: "pick", answerId: s.shuffled[0].id };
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
    const answers = v.answers || [];
    if (!answers.length) return null;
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
  waitingOn,
  autoplay,
  onlineOptions: ["targetScore", "answerChars", "packs"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
