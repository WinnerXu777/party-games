/* Word Grid Spies (spies): rules engine. Contract: games/spies/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   People-only (omits botDecide because word-association guessing needs human judgment).
   The secret 5x5 key is NEVER exposed to operatives or in events before reveal / game over. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const normWord = w => String(w == null ? "" : w).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

function wordList() {
  if (typeof module !== "undefined" && module.exports) { try { const w = require("./content/words.json"); return Array.isArray(w) ? w : (w.words || []); } catch (e) {} }
  const gc = root.GameContent && root.GameContent["spies/words"];
  return Array.isArray(gc) ? gc : (gc && gc.words) || [];
}

function newGame(config, rng) {
  const n = Math.max(4, Math.min(10, config.players | 0 || 4));
  const o = Object.assign({ wordPack: "general" }, config.options);
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Agent " + (names.length + 1));

  // Assign teams alternating: even -> red, odd -> blue
  const teams = Array.from({ length: n }, (_, i) => (i % 2 === 0 ? "red" : "blue"));
  const spymasters = { red: 0, blue: 1 };
  const firstTeam = rnd(rng) < 0.5 ? "red" : "blue";
  const otherTeam = firstTeam === "red" ? "blue" : "red";

  const all = wordList(), skip = new Set(o.avoid || []), fresh = all.filter((_, i) => !skip.has(i));
  const pool = shuffle(fresh.length >= 25 ? fresh : all, rng).slice(0, 25);
  while (pool.length < 25) pool.push("WORD" + (pool.length + 1));
  const roles = shuffle(
    Array(9).fill(firstTeam)
      .concat(Array(8).fill(otherTeam))
      .concat(Array(7).fill("bystander"))
      .concat(["assassin"]),
    rng
  );
  const grid = pool.map((w, i) => ({ word: String(w).toUpperCase(), key: roles[i], revealed: false }));

  return {
    n, names, options: { wordPack: o.wordPack || "general", timer: +o.timer === 90 ? 90 : 0 },
    log: [], turns: 0,
    teams, spymasters,
    phase: "teamSetup",
    turnTeam: firstTeam,
    clue: null, guessesLeft: 0,
    grid, winner: null, winReason: null
  };
}

function remainingCounts(s) {
  let red = 0, blue = 0;
  s.grid.forEach(c => {
    if (!c.revealed) {
      if (c.key === "red") red++;
      else if (c.key === "blue") blue++;
    }
  });
  return { red, blue };
}

function operativesOf(s, team) {
  const out = [];
  for (let i = 0; i < s.n; i++) {
    if (s.teams[i] === team && s.spymasters[team] !== i) out.push(i);
  }
  return out;
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const myTeam = mine ? s.teams[p] : s.turnTeam;
  const isSpymaster = mine && s.spymasters[myTeam] === p;
  const showKey = isSpymaster || s.phase === "over";
  const grid = s.phase === "teamSetup" ? [] : s.grid.map(c => {
    const cell = { word: c.word };
    if (c.revealed) cell.revealedAs = c.key;
    if (showKey) cell.key = c.key;
    return cell;
  });
  const v = {
    id: "spies", phase: s.phase, me: mine ? p : null,
    names: s.names.slice(), teams: s.teams.slice(), spymasters: clone(s.spymasters),
    team: myTeam, role: isSpymaster ? "spymaster" : "operative",
    turnTeam: s.turnTeam,
    clue: s.clue ? clone(s.clue) : null,
    guessesLeft: s.guessesLeft,
    grid, remaining: remainingCounts(s),
    log: clone(s.log || []), timer: (s.options && s.options.timer) || 0
  };
  if (s.phase === "over") { v.winner = s.winner; v.winReason = s.winReason; }
  return v;
}

/* A harmless one-word clue for the move list: the first of a few that does not match or sit inside an unrevealed grid word. */
function fillerClue(s) {
  const clashes = w => { const nw = normWord(w); return s.grid.some(c => { if (c.revealed) return false; const cw = normWord(c.word); return !!cw && (nw === cw || nw.includes(cw) || cw.includes(nw)); }); };
  return ["SIGNAL", "ZZZPASS", "QXQXQ"].find(w => !clashes(w)) || "ZZZPASS";
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "teamSetup") return p === 0 ? [{ type: "assign" }] : [];
  if (s.phase === "spymasterClue") {
    return p === s.spymasters[s.turnTeam] ? [{ type: "clue", word: fillerClue(s), count: 1 }] : [];
  }
  if (s.phase === "guessing") {
    if (s.teams[p] !== s.turnTeam || s.spymasters[s.turnTeam] === p) return [];
    const out = [{ type: "endTurn" }];
    s.grid.forEach((c, index) => { if (!c.revealed) out.push({ type: "guess", index }); });
    return out;
  }
  return [];
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The mission is already over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "teamSetup") {
    if (a.type === "chooseSpymaster") {
      if (a.team !== "red" && a.team !== "blue") throw new Error("Choose red or blue team.");
      if (!Number.isInteger(a.player) || a.player < 0 || a.player >= s.n || s.teams[a.player] !== a.team) {
        throw new Error("Pick a player on the " + a.team + " team.");
      }
      s.spymasters[a.team] = a.player;
      return { state: s, events };
    }
    if (a.type === "assign") {
      s.phase = "spymasterClue";
      return { state: s, events };
    }
    throw new Error("Start the match or choose spymasters.");
  }

  if (a.type === "timeUp") {                                   // the clock: whoever's turn it was, it passes
    if (p !== null) throw new Error("Only the clock can end a turn that way.");
    if (s.phase !== "spymasterClue" && s.phase !== "guessing") throw new Error("Nothing is timed now.");
    passTurn(s);
    events.push({ type: "turnEnded" });
    return { state: s, events };
  }
  if (p === null) throw new Error("Choose a move.");

  if (s.phase === "spymasterClue") {
    if (a.type !== "clue") throw new Error("The spymaster must give a clue.");
    if (p !== s.spymasters[s.turnTeam]) throw new Error("Only the " + s.turnTeam + " spymaster can give a clue.");
    const rawWord = String(a.word == null ? "" : a.word).trim();
    if (!rawWord || /\s/.test(rawWord)) throw new Error("Clue must be a single word with no spaces.");
    const nw = normWord(rawWord);
    if (!nw) throw new Error("Enter a valid clue word.");
    for (const cell of s.grid) {
      if (cell.revealed) continue;
      const cw = normWord(cell.word);
      if (cw && (nw === cw || nw.includes(cw) || cw.includes(nw))) {
        throw new Error("Clue cannot match or contain an unrevealed word on the grid (" + cell.word + ").");
      }
    }
    const count = Number(a.count);
    if (!Number.isInteger(count) || count < 0 || count > 9) throw new Error("Clue number must be between 0 and 9.");
    s.clue = { word: rawWord.toUpperCase(), count };
    s.guessesLeft = count === 0 ? 9 : count + 1;
    s.phase = "guessing";
    s.log.push({ team: s.turnTeam, word: s.clue.word, count, by: p, guesses: [] });
    events.push({ type: "clueGiven", team: s.turnTeam, word: s.clue.word, count });
    return { state: s, events };
  }

  if (s.phase === "guessing") {
    if (s.teams[p] !== s.turnTeam) throw new Error("It is the " + s.turnTeam + " team's turn.");
    if (s.spymasters[s.turnTeam] === p) throw new Error("Spymasters cannot guess words.");
    if (a.type === "endTurn") {
      passTurn(s);
      events.push({ type: "turnEnded" });
      return { state: s, events };
    }
    if (a.type === "guess") {
      const idx = a.index;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 25) throw new Error("Pick a word on the 5x5 grid.");
      const cell = s.grid[idx];
      if (cell.revealed) throw new Error("That word has already been revealed.");
      cell.revealed = true;
      if (s.log.length) s.log[s.log.length - 1].guesses.push({ word: cell.word, as: cell.key, by: p });
      events.push({ type: "revealed", index: idx, as: cell.key });

      if (cell.key === "assassin") {
        const opp = s.turnTeam === "red" ? "blue" : "red";
        s.winner = opp; s.winReason = "assassin"; s.phase = "over"; s.guessesLeft = 0;
        events.push({ type: "assassin", team: s.turnTeam });
        events.push({ type: "gameOver", winner: opp });
        return { state: s, events };
      }

      const rem = remainingCounts(s);
      if (rem.red === 0 || rem.blue === 0) {
        s.winner = rem.red === 0 ? "red" : "blue";
        s.winReason = "allFound"; s.phase = "over"; s.guessesLeft = 0;
        events.push({ type: "gameOver", winner: s.winner });
        return { state: s, events };
      }

      if (cell.key === s.turnTeam) {
        s.guessesLeft--;
        if (s.guessesLeft <= 0) {
          passTurn(s);
          events.push({ type: "turnEnded" });
        }
      } else {
        passTurn(s);
        events.push({ type: "turnEnded" });
      }
      return { state: s, events };
    }
    throw new Error("Tap a word or end the turn.");
  }

  throw new Error("Choose a move.");
}

function passTurn(s) {
  s.turnTeam = s.turnTeam === "red" ? "blue" : "red";
  s.clue = null; s.guessesLeft = 0; s.phase = "spymasterClue";
  s.turns = (s.turns || 0) + 1;
}

function deadline(s) {
  if (!s.options.timer || (s.phase !== "spymasterClue" && s.phase !== "guessing")) return null;
  return { key: s.phase + (s.turns || 0), ms: s.options.timer * 1000, action: { type: "timeUp" } };
}

function used(s) {
  const at = new Map(wordList().map((w, i) => [String(w).toUpperCase(), i]));
  return s.grid.map(c => at.get(c.word)).filter(i => i != null);
}

function awards(s) {
  const log = s.log || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const guesses = log.reduce((a, c) => a.concat(c.guesses.map(g => Object.assign({ team: c.team }, g))), []);
  top(seats.map(i => log.filter(c => c.by === i).reduce((t, c) => t + c.guesses.filter(g => g.as === c.team).length, 0)), 2, "Codemaster", "Clues that uncovered {n} agents");
  top(seats.map(i => guesses.filter(g => g.by === i && g.as === g.team).length), 2, "Field genius", "Found {n} agents");
  top(seats.map(i => Math.max(0, ...log.filter(c => c.by === i).map(c => c.count))), 3, "Big swing", "One clue for {n} words");
  top(seats.map(i => guesses.filter(g => g.by === i && g.as !== g.team && g.as !== "bystander" && g.as !== "assassin").length), 1, "Friendly fire", "Handed the other side {n} agents");
  seats.forEach(i => { if (guesses.some(g => g.by === i && g.as === "assassin")) out.push({ seat: i, title: "Tripped the wire", detail: "Found the assassin", vars: {} }); });
  return out;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "teamSetup") return [0];
  if (s.phase === "spymasterClue") return [s.spymasters[s.turnTeam]];
  if (s.phase === "guessing") return operativesOf(s, s.turnTeam);
  return [];
}

function autoplay(s) {
  if (s.phase === "teamSetup") return { type: "assign" };
  if (s.phase === "spymasterClue") return { type: "clue", word: "ZZZPASS", count: 1 };
  return { type: "endTurn" };
}

const GameEngine = {
  id: "spies", minPlayers: 4, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const win = s.teams.map((t, i) => (t === s.winner ? i : -1)).filter(i => i >= 0), lose = s.teams.map((_, i) => i).filter(i => !win.includes(i));
    return lose.length && win.length ? [win, lose] : [s.teams.map((_, i) => i)];
  },
  waitingOn, autoplay, deadline, used, awards, onlineOptions: ["wordPack", "timer"]
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
