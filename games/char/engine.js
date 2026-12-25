/* Pass the Charades (char): rules engine. Contract: games/char/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   People-only game (a bot cannot physically act out prompts), so botDecide is omitted. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function allPrompts() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/prompts.json").prompts; } catch (e) {} }
  const gc = root.GameContent && root.GameContent["char/prompts"];
  return (gc && gc.prompts) || [];
}

function drawPrompt(s, rng) {
  const all = allPrompts();
  const cats = s.options.categories;
  let pool = all.filter((x, i) => !s.used.includes(i) && (!cats || !cats.length || cats.includes(x.category)));
  if (!pool.length) pool = all.filter((_, i) => !s.used.includes(i));
  if (!pool.length) { s.used = []; pool = all; }
  const pick = pool[Math.floor(rnd(rng) * pool.length)];
  const idx = all.indexOf(pick);
  if (idx >= 0) { s.used.push(idx); (s.drawn = s.drawn || []).push(idx); }
  return pick || { prompt: "Walking a giant invisible dog", category: "actions", difficulty: "easy" };
}

function newGame(config, rng) {
  const n = Math.max(4, Math.min(20, config.players | 0 || 4));
  const o = Object.assign({ teams: 2, turnSeconds: 60, rounds: 2, categories: [], skips: 3 }, config.options);
  const teams = Math.max(2, Math.min(4, Math.min(Math.floor(n / 2), +o.teams || 2)));
  const turnSeconds = [30, 45, 60, 90].includes(+o.turnSeconds) ? +o.turnSeconds : 60;
  const rounds = [1, 2, 3].includes(+o.rounds) ? +o.rounds : 2;
  const skips = [1, 2, 3, 5].includes(+o.skips) ? +o.skips : 3;
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Player " + (names.length + 1));

  // Alternate seats across teams
  const teamRosters = Array.from({ length: teams }, () => []);
  for (let i = 0; i < n; i++) teamRosters[i % teams].push(i);
  const turnOrder = [];
  const maxLen = Math.max(...teamRosters.map(r => r.length));
  for (let r = 0; r < rounds; r++) {
    for (let k = 0; k < maxLen; k++) {
      for (let t = 0; t < teams; t++) {
        if (teamRosters[t].length) {
          turnOrder.push({ team: t, actor: teamRosters[t][k % teamRosters[t].length] });
        }
      }
    }
  }

  const s = {
    n, names, options: { teams, turnSeconds, rounds, categories: Array.isArray(o.categories) ? o.categories.slice() : [], skips },
    teamRosters, turnOrder, turnIndex: 0,
    phase: "teamSetup",
    team: turnOrder[0].team, actor: turnOrder[0].actor,
    currentPrompt: null, skipsLeft: skips, turnScore: 0,
    guessedPrompts: [], scores: Array(teams).fill(0),
    used: Array.isArray(o.avoid) ? o.avoid.filter(Number.isInteger) : [], drawn: [], log: [], winner: null
  };
  return s;
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const isActor = mine && p === s.actor;
  const turnsLeft = Math.max(0, s.turnOrder.length - s.turnIndex - (s.phase === "turnResult" || s.phase === "over" ? 1 : 0));
  const v = {
    id: "char", phase: s.phase, me: mine ? p : null,
    team: s.team, actor: s.actor, turn: s.phase === "teamSetup" ? 0 : s.actor,
    names: s.names.slice(), teamRosters: clone(s.teamRosters), options: clone(s.options),
    category: s.currentPrompt ? s.currentPrompt.category : (s.options.categories[0] || "mixed"),
    secondsLeft: s.phase === "acting" || s.phase === "ready" || s.phase === "teamSetup" ? s.options.turnSeconds : 0,
    deadline: s.options.turnSeconds,
    skipsLeft: s.skipsLeft, turnScore: s.turnScore,
    scores: s.scores.slice(), turnsLeft
  };
  if (s.phase === "acting" && isActor && s.currentPrompt) {
    v.prompt = s.currentPrompt.prompt;
  }
  if (s.phase === "turnResult") {
    v.guessedPrompts = s.guessedPrompts.slice();
  }
  if (s.phase === "over") v.winner = s.winner;
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "teamSetup") return p === 0 ? [{ type: "next" }] : [];
  if (s.phase === "ready") return p === s.actor ? [{ type: "start" }] : [];
  if (s.phase === "acting") {
    if (p !== s.actor) return [];
    const out = [{ type: "correct" }, { type: "timeUp" }];
    if (s.skipsLeft > 0) out.push({ type: "skip" });
    return out;
  }
  if (s.phase === "turnResult") return p === s.actor ? [{ type: "next" }] : [];
  return [];
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "teamSetup") {
    if (a.type !== "next") throw new Error("Continue to the first actor.");
    s.phase = "ready";
    return { state: s, events };
  }

  if (s.phase === "ready") {
    if (p !== s.actor) throw new Error("Only " + s.names[s.actor] + " can start the turn.");
    if (a.type !== "start") throw new Error("Tap start when the actor is ready.");
    s.phase = "acting";
    s.skipsLeft = s.options.skips;
    s.turnScore = 0;
    s.guessedPrompts = [];
    s.currentPrompt = drawPrompt(s, rng);
    events.push({ type: "turnStarted", actor: s.actor, team: s.team });
    return { state: s, events };
  }

  if (s.phase === "acting") {
    if (p === null && a.type === "timeUp") p = s.actor;              // the room server's clock ran out (deadline below)
    if (p !== s.actor) throw new Error("Only " + s.names[s.actor] + " controls the acting phone.");
    if (a.type === "correct" || a.type === "got") {
      const donePrompt = s.currentPrompt.prompt;
      s.turnScore++;
      s.scores[s.team]++;
      s.guessedPrompts.push(donePrompt);
      events.push({ type: "correct", prompt: donePrompt });
      s.currentPrompt = drawPrompt(s, rng);
      return { state: s, events };
    }
    if (a.type === "skip") {
      if (s.skipsLeft <= 0) throw new Error("No skips remaining this turn.");
      s.skipsLeft--;
      events.push({ type: "skipped" });
      s.currentPrompt = drawPrompt(s, rng);
      return { state: s, events };
    }
    if (a.type === "timeUp") {
      (s.log = s.log || []).push({ actor: s.actor, team: s.team, score: s.turnScore, skips: s.options.skips - s.skipsLeft });
      s.phase = "turnResult";
      s.currentPrompt = null;
      events.push({ type: "turnEnded", score: s.turnScore });
      return { state: s, events };
    }
    throw new Error("Choose Correct, Skip, or Time Up.");
  }

  if (s.phase === "turnResult") {
    if (a.type !== "next") throw new Error("Continue to the next turn.");
    s.turnIndex++;
    if (s.turnIndex >= s.turnOrder.length) {
      const best = Math.max(...s.scores);
      s.winner = s.scores.indexOf(best);
      s.phase = "over";
      events.push({ type: "gameOver", winner: s.winner });
      return { state: s, events };
    }
    s.team = s.turnOrder[s.turnIndex].team;
    s.actor = s.turnOrder[s.turnIndex].actor;
    s.turnScore = 0;
    s.skipsLeft = s.options.skips;
    s.guessedPrompts = [];
    s.phase = "ready";
    return { state: s, events };
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "teamSetup") return [0];
  return [s.actor];
}

function autoNext(s) {
  return s.phase === "turnResult" ? { key: "t" + s.turnIndex, seat: s.actor, action: { type: "next" }, after: 5000 } : null;
}

const used = s => (s.drawn || []).slice();

function ranking(s) {
  const out = [], order = s.scores.map((_, t) => t).sort((a, b) => s.scores[b] - s.scores[a] || a - b);
  order.forEach(t => { const g = out[out.length - 1]; if (g && s.scores[g.team] === s.scores[t]) g.seats.push(...s.teamRosters[t]); else out.push({ team: t, seats: s.teamRosters[t].slice() }); });
  return out.map(g => g.seats.sort((a, b) => a - b));
}

function awards(s) {
  const log = s.log || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const sum = (i, k) => log.filter(r => r.actor === i).reduce((t, r) => t + r[k], 0);
  top(seats.map(i => sum(i, "score")), 2, "Scene stealer", "Got {n} prompts across");
  top(seats.map(i => Math.max(0, ...log.filter(r => r.actor === i).map(r => r.score))), 3, "Hot streak", "{n} in a single turn");
  top(seats.map(i => sum(i, "skips")), 3, "Picky performer", "Skipped {n} prompts");
  return out;
}

function autoplay(s) {
  if (s.phase === "teamSetup" || s.phase === "turnResult") return { type: "next" };
  if (s.phase === "ready") return { type: "start" };
  return { type: "timeUp" };
}

/* The room server's clock (docs/game-contract.md): each acting turn lasts turnSeconds, then { type: "timeUp" } plays as seat null.
   Every phone in the room counts down from the same server time; pass-the-phone play times the turn on the actor's phone. */
function deadline(s) {
  if (s.phase !== "acting") return null;
  return { key: "turn" + s.turnIndex, ms: s.options.turnSeconds * 1000, action: { type: "timeUp" } };
}

const GameEngine = {
  id: "char", deadline, minPlayers: 4, maxPlayers: 20,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn, autoplay, autoNext, used, ranking, awards, onlineOptions: ["teams", "turnSeconds", "rounds", "skips"]
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
