/* Once Upon a Chain — simultaneous 3-word storytelling & anonymous voting engine */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GameEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const VALID_ROUNDS = [3, 5, 8];
  const MAX_LEN = 140;

  const TEMPLATES = [
    (a, b, c) => `At dawn, the ${a} rolled past the ${b} carrying a tiny ${c}.`,
    (a, b, c) => `Nobody expected a ${a} to trade its ${b} for a shiny ${c}.`,
    (a, b, c) => `Hidden under the ${b} was a ${a} guarding the last ${c} in town.`,
    (a, b, c) => `Our brave ${a} balanced a ${b} on top of a wobbly ${c}.`,
    (a, b, c) => `Whenever the ${a} hums near a ${b}, a mysterious ${c} appears.`,
    (a, b, c) => `She packed a ${a}, borrowed a ${b}, and sailed away on a ${c}.`,
    (a, b, c) => `The mayor declared today the festival of the ${a}, the ${b}, and the ${c}.`,
    (a, b, c) => `Inside the old ${b}, we found a ${a} writing letters to a ${c}.`,
    (a, b, c) => `A sleepy ${a} mistook the ${b} for a brand-new ${c}.`,
    (a, b, c) => `Before breakfast, the ${a} painted a ${b} right beside the ${c}.`,
    (a, b, c) => `Every winter, the ${a} invites the ${b} to a tea party with a ${c}.`,
    (a, b, c) => `Legend says whoever finds the ${a} and the ${b} will unlock the golden ${c}.`,
    (a, b, c) => `A clumsy ${a} tripped over a ${b} and landed neatly in a ${c}.`,
    (a, b, c) => `The map led past the ${b}, through a giant ${c}, straight to a singing ${a}.`,
    (a, b, c) => `Grandpa swore he saw a ${a} juggling a ${b} and a ${c} on the roof.`,
    (a, b, c) => `Out of nowhere, a ${c} bounced off the ${b} and startled the ${a}.`,
    (a, b, c) => `All summer long, the ${a} tried to teach the ${b} how to build a ${c}.`,
    (a, b, c) => `In the quietest corner of the ${b}, a ${a} kept a secret ${c}.`
  ];

  const STRINGS = {
    title: "Once Upon a Chain",
    writePrompt: "Write one sentence (max 140 chars) using at least one word below.",
    votePrompt: "Vote for your favourite sentence (not your own).",
    noSentence: "(no sentence)",
    overTitle: "Story Complete"
  };

  function loadWords() {
    if (typeof require === "function") {
      try { return require("./content/words.json"); } catch (e) {}
    }
    if (root && root.GameContent && Array.isArray(root.GameContent["chain/words"])) {
      return root.GameContent["chain/words"];
    }
    return ["lantern", "bridge", "kettle", "compass", "island", "feather", "garden", "clock", "castle"];
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function containsWord(text, word) {
    return String(text).toLowerCase().includes(String(word).toLowerCase());
  }

  function countWordsUsed(text, words) {
    let cnt = 0;
    for (let i = 0; i < words.length; i++) {
      if (containsWord(text, words[i])) cnt++;
    }
    return cnt;
  }

  function newGame(config, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const n = Math.max(3, Math.min(8, (config && config.players) | 0 || 4));
    const rawNames = (config && Array.isArray(config.names)) ? config.names : [];
    const names = [];
    for (let i = 0; i < n; i++) {
      const nm = rawNames[i] && String(rawNames[i]).trim();
      names.push(nm || ("Player " + (i + 1)));
    }
    const reqRounds = config && config.options ? Number(config.options.rounds) : 5;
    const totalRounds = VALID_ROUNDS.includes(reqRounds) ? reqRounds : 5;

    const words = loadWords(), skip = new Set((config && config.options && config.options.avoid) || []), fresh = words.filter((_, i) => !skip.has(i));
    const bank = shuffle(fresh.length >= 60 ? fresh : words, rand);
    const roundWords = [];
    const roundOrders = [];
    for (let r = 0; r < totalRounds; r++) {
      const w = [];
      for (let k = 0; k < 3; k++) w.push(bank[(r * 3 + k) % bank.length]);
      roundWords.push(w);
      const seatIndices = Array.from({ length: n }, (_, i) => i);
      roundOrders.push(shuffle(seatIndices, rand));
    }

    return {
      n,
      names,
      options: { rounds: totalRounds },
      totalRounds,
      roundWords,
      roundOrders,
      round: 0,
      phase: "write", // "write" | "vote" | "reveal" | "over"
      submissions: new Array(n).fill(null), // string or null
      submitted: new Array(n).fill(false),
      ballot: [],     // [{ id, author, text }]
      votes: new Array(n).fill(null),       // ballot id or null
      voted: new Array(n).fill(false),
      scores: new Array(n).fill(0),
      lastReveal: null,
      history: [],
      winners: []
    };
  }

  function eligibleVoters(state) {
    if (state.phase !== "vote") return [];
    const out = [];
    for (let i = 0; i < state.n; i++) {
      // Can vote if there is at least one ballot entry not authored by i
      if (state.ballot.some(b => b.author !== i)) out.push(i);
    }
    return out;
  }

  function beginVoteOrReveal(s, events) {
    const order = s.roundOrders[s.round];
    const ballot = [];
    let bIdx = 0;
    for (let i = 0; i < order.length; i++) {
      const seat = order[i];
      if (s.submissions[seat] !== null) {
        ballot.push({ id: "b" + bIdx, author: seat, text: s.submissions[seat] });
        bIdx++;
      }
    }
    s.ballot = ballot;
    s.votes = new Array(s.n).fill(null);
    s.voted = new Array(s.n).fill(false);

    if (ballot.length === 0) {
      resolveReveal(s, events);
      return;
    }
    s.phase = "vote";
    events.push({ type: "voteStarted", round: s.round + 1, count: ballot.length });
  }

  function resolveReveal(s, events) {
    const voteCounts = {};
    for (let i = 0; i < s.ballot.length; i++) voteCounts[s.ballot[i].id] = 0;
    for (let i = 0; i < s.n; i++) {
      const vid = s.votes[i];
      if (vid !== null && voteCounts[vid] !== undefined) {
        voteCounts[vid] += 1;
      }
    }

    let maxVotes = 0;
    for (let i = 0; i < s.ballot.length; i++) {
      const c = voteCounts[s.ballot[i].id];
      if (c > maxVotes) maxVotes = c;
    }

    const gained = new Array(s.n).fill(0);
    const entries = s.ballot.map(b => {
      const vc = voteCounts[b.id] || 0;
      const isWinner = maxVotes > 0 && vc === maxVotes;
      const pts = vc + (isWinner ? 1 : 0);
      gained[b.author] += pts;
      return {
        id: b.id,
        author: b.author,
        text: b.text,
        votes: vc,
        isWinner,
        points: pts
      };
    });

    // Include missing authors for display as "(no sentence)"
    const missing = [];
    for (let i = 0; i < s.n; i++) {
      if (s.submissions[i] === null) missing.push(i);
    }

    for (let i = 0; i < s.n; i++) s.scores[i] += gained[i];

    const record = {
      round: s.round + 1,
      words: s.roundWords[s.round].slice(),
      entries,
      missing,
      gained: gained.slice()
    };
    s.lastReveal = record;
    s.history.push(record);
    s.phase = "reveal";
    events.push({ type: "revealed", round: record.round, gained: gained.slice() });
  }

  function waitingOn(state) {
    if (state.phase === "over") return [];
    if (state.phase === "reveal") return [0];
    if (state.phase === "write") {
      const out = [];
      for (let i = 0; i < state.n; i++) if (!state.submitted[i]) out.push(i);
      return out;
    }
    if (state.phase === "vote") {
      return eligibleVoters(state).filter(i => !state.voted[i]);
    }
    return [];
  }

  function actions(state, p) {
    if (state.phase === "over") return [];
    if (!Number.isInteger(p) || p < 0 || p >= state.n) return [];
    if (state.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
    if (state.phase === "write") {
      if (state.submitted[p]) return [];
      const w = state.roundWords[state.round];
      return [{ type: "submit", text: `The ${w[0]} met a ${w[1]} beside the ${w[2]}.` }];
    }
    if (state.phase === "vote") {
      if (state.voted[p]) return [];
      return state.ballot.filter(b => b.author !== p).map(b => ({ type: "vote", id: b.id }));
    }
    return [];
  }

  function act(state, p, action) {
    if (state.phase === "over") throw new Error("The story is already over.");
    if (!action || typeof action.type !== "string") throw new Error("Choose a valid action.");
    const clockTick = p === null && action && action.type === "timeUp";            // the room server's clock (deadline below)
    if (!clockTick && (!Number.isInteger(p) || p < 0 || p >= state.n)) throw new Error("Unknown player.");

    const s = {
      ...state,
      submissions: state.submissions.slice(),
      submitted: state.submitted.slice(),
      ballot: state.ballot.map(b => ({ ...b })),
      votes: state.votes.slice(),
      voted: state.voted.slice(),
      scores: state.scores.slice(),
      history: state.history.slice(),
      winners: state.winners.slice()
    };
    const events = [];

    if (action.type === "submit") {
      if (s.phase !== "write") throw new Error("Writing is closed for this round.");
      if (s.submitted[p]) throw new Error("You already submitted your sentence.");
      const raw = typeof action.text === "string" ? action.text.trim() : "";
      if (!raw) throw new Error("Write a sentence before submitting.");
      if (raw.length > MAX_LEN) throw new Error("Keep your sentence to 140 characters or fewer.");
      const words = s.roundWords[s.round];
      if (countWordsUsed(raw, words) === 0) {
        throw new Error("Use at least one of the three words: " + words.join(", ") + ".");
      }
      s.submissions[p] = raw;
      s.submitted[p] = true;
      events.push({ type: "submitted", player: p });

      if (s.submitted.every(Boolean)) beginVoteOrReveal(s, events);
      return { state: s, events };
    }

    if (action.type === "vote") {
      if (s.phase !== "vote") throw new Error("Voting is not open right now.");
      if (s.voted[p]) throw new Error("You have already voted this round.");
      const id = String(action.id || "");
      const entry = s.ballot.find(b => b.id === id);
      if (!entry) throw new Error("Choose a sentence that exists on the ballot.");
      if (entry.author === p) throw new Error("You cannot vote for your own sentence.");

      s.votes[p] = id;
      s.voted[p] = true;
      events.push({ type: "voted", player: p });

      const elig = eligibleVoters(s);
      if (elig.every(i => s.voted[i])) resolveReveal(s, events);
      return { state: s, events };
    }

    if (action.type === "timeUp") {
      if (s.phase === "write") {
        // Missing submissions stay null ("(no sentence)")
        beginVoteOrReveal(s, events);
        return { state: s, events };
      }
      if (s.phase === "vote") {
        // Missing votes are skipped
        resolveReveal(s, events);
        return { state: s, events };
      }
      throw new Error("No timer is running right now.");
    }

    if (action.type === "next") {
      if (s.phase !== "reveal") throw new Error("Wait for the round reveal first.");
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
        s.phase = "write";
        s.submissions = new Array(s.n).fill(null);
        s.submitted = new Array(s.n).fill(false);
        s.ballot = [];
        s.votes = new Array(s.n).fill(null);
        s.voted = new Array(s.n).fill(false);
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

    // During "vote", NEVER expose author seat or author names on ballot entries
    const ballot = state.phase === "vote"
      ? state.ballot.map(b => ({
          id: b.id,
          text: b.text,
          isMine: isSeat && b.author === p
        }))
      : [];

    return {
      n: state.n,
      names: state.names.slice(),
      options: { ...state.options },
      totalRounds: state.totalRounds,
      round: state.round,
      phase: state.phase,
      clockGraceMs: GRACE_MS,
      words: state.roundWords[state.round].slice(),
      submitted: state.submitted.slice(),
      voted: state.voted.slice(),
      mySubmitted: isSeat ? state.submitted[p] : false,
      mySubmission: isSeat ? state.submissions[p] : null,
      myVoted: isSeat ? state.voted[p] : false,
      myVote: isSeat ? state.votes[p] : null,
      ballot,
      scores: state.scores.slice(),
      seat: isSeat ? p : null,
      lastReveal: isRevealOrOver && state.lastReveal
        ? {
            round: state.lastReveal.round,
            words: state.lastReveal.words.slice(),
            entries: state.lastReveal.entries.map(e => ({ ...e })),
            missing: state.lastReveal.missing.slice(),
            gained: state.lastReveal.gained.slice()
          }
        : null,
      winners: state.winners.slice(),
      winner,
      story: state.phase === "over" ? state.history.map(r => ({ round: r.round, lines: r.entries.filter(x => x.isWinner).map(x => ({ author: x.author, text: x.text })) })) : null,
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

  function autoNext(state) {
    return state.phase === "reveal" ? { key: "r" + state.round, seat: 0, action: { type: "next" }, after: 2600 } : null;
  }

  function used(state) {
    const at = new Map(loadWords().map((w, i) => [w, i]));
    return state.roundWords.slice(0, state.round + 1).reduce((a, x) => a.concat(x), []).map(w => at.get(w)).filter(i => i != null);
  }

  function awards(state) {
    const out = [], h = state.history, seats = Array.from({ length: state.n }, (_, i) => i);
    if (!h.length) return out;
    const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
    const mine = i => h.map(r => r.entries.find(x => x.author === i)).filter(Boolean);
    top(seats.map(i => mine(i).filter(x => x.isWinner).length), 1, "Laureate", "Wrote {n} lines of the tale");
    top(seats.map(i => mine(i).reduce((t, x) => t + x.votes, 0)), 2, "Readers' favourite", "Collected {n} votes");
    top(seats.map(i => Math.max(0, ...mine(i).map(x => x.text.length))), 60, "Long-winded", "One sentence ran to {n} letters");
    top(seats.map(i => h.filter(r => r.missing.includes(i)).length), 1, "Writer's block", "Left {n} pages blank");
    seats.forEach(i => { const m = mine(i); if (m.length >= 3 && m.every(x => !x.isWinner)) out.push({ seat: i, title: "Cult classic", detail: "Wrote every time, ahead of their time", vars: {} }); });
    return out;
  }

  function botDecide(v, level, mem, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    if (v.phase === "reveal") return { type: "next" };

    const lv = level === "easy" || level === "hard" ? level : "medium";
    if (v.phase === "write") {
      const [a, b, c] = v.words;
      const tpl = TEMPLATES[Math.floor(rand() * TEMPLATES.length)];
      let text = tpl(a, b, c);
      if (lv === "easy" && rand() < 0.5) {
        text = `I spotted a ${a} right next to the ${b}.`;
      }
      if (text.length > MAX_LEN) text = text.slice(0, MAX_LEN);
      return { type: "submit", text };
    }

    if (v.phase === "vote") {
      const choices = v.ballot.filter(b => !b.isMine);
      if (!choices.length) return { type: "timeUp" };
      if (lv === "easy") {
        return { type: "vote", id: choices[Math.floor(rand() * choices.length)].id };
      }
      // Prefer longest sentence containing all 3 words, else random
      const allThree = choices.filter(b => countWordsUsed(b.text, v.words) === 3);
      if (allThree.length) {
        allThree.sort((x, y) => y.text.length - x.text.length);
        return { type: "vote", id: allThree[0].id };
      }
      return { type: "vote", id: choices[Math.floor(rand() * choices.length)].id };
    }

    return { type: "next" };
  }

  /* The room server's clock (docs/game-contract.md): writing lasts 60 s and voting 30 s, plus GRACE_MS so a last-second
     submission from a phone that counts down to the shown time still arrives; then { type: "timeUp" } closes the phase. */
  const GRACE_MS = 2000;
  function deadline(state) {
    if (state.phase === "write") return { key: "r" + state.round + ":write", ms: 60000 + GRACE_MS, action: { type: "timeUp" } };
    if (state.phase === "vote") return { key: "r" + state.round + ":vote", ms: 30000 + GRACE_MS, action: { type: "timeUp" } };
    return null;
  }

  function autoplay(state, p, rng) {
    return botDecide(view(state, p), "medium", {}, rng);
  }

  return {
    id: "chain",
    deadline,
    minPlayers: 3,
    maxPlayers: 8,
    TEMPLATES_COUNT: TEMPLATES.length,
    newGame,
    actions,
    act,
    view,
    isOver,
    waitingOn,
    ranking,
    onlineOptions: ["rounds"],
    autoNext,
    awards,
    used,
    autoplay,
    botLevels: ["easy", "medium", "hard"],
    botDecide
  };
});
