/* Moonlit Village (wolf): rules engine. Contract: games/wolf/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   Night actions are concurrent: living wolves, seer, and doctor submit independently; once all owe-action roles submit, night resolves.
   Roles, night picks, and seer results are strictly private until game over (or revealRoleOnDeath on elimination). */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function defaultWolves(n) {
  if (n <= 7) return 2;
  if (n <= 11) return 3;
  return 4;
}

/* what the fallen may say to the living, once a night */
const WHISPERS = ["doubt", "trust", "left", "right"];
const mayWhisper = (s, p) => s.phase === "night" && p != null && p >= 0 && p < s.n && !s.alive[p] && !(s.whispers || []).some(w => w.day === s.day && w.seat === p);

function newGame(config, rng) {
  const n = Math.max(6, Math.min(15, config.players | 0 || 6));
  const o = Object.assign({ wolves: "auto", seer: true, doctor: true, revealRoleOnDeath: true }, config.options);
  const wCount = o.wolves === "auto" || !Number.isInteger(+o.wolves) ? defaultWolves(n) : Math.max(1, Math.min(Math.floor((n - 1) / 2), +o.wolves));
  const hasSeer = o.seer !== false;
  const hasDoctor = o.doctor !== false;
  const revealRoleOnDeath = o.revealRoleOnDeath !== false;
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Villager " + (names.length + 1));

  const deck = Array(wCount).fill("wolf");
  if (hasSeer && deck.length < n) deck.push("seer");
  if (hasDoctor && deck.length < n) deck.push("doctor");
  while (deck.length < n) deck.push("villager");
  const roles = shuffle(deck, rng);

  return {
    n, names, options: { wolves: wCount, seer: hasSeer, doctor: hasDoctor, revealRoleOnDeath },
    roles, alive: Array(n).fill(true),
    phase: "roleReveal", day: 0,
    seen: Array(n).fill(false),
    nightPicks: {}, seerResult: null, seerChecks: {},
    dawn: null,
    votes: {}, voted: Array(n).fill(false),
    voteResult: null,
    winner: null,
    whispers: [], log: []
  };
}

const aliveIdx = s => s.alive.map((a, i) => (a ? i : -1)).filter(i => i >= 0);
const aliveWolves = s => aliveIdx(s).filter(i => s.roles[i] === "wolf");
const aliveVillagers = s => aliveIdx(s).filter(i => s.roles[i] !== "wolf");
const nightActors = s => aliveIdx(s).filter(i => s.roles[i] === "wolf" || s.roles[i] === "seer" || s.roles[i] === "doctor");
const firstAlive = s => { const a = aliveIdx(s); return a.length ? a[0] : 0; };

function checkWin(s, events) {
  const w = aliveWolves(s).length;
  const v = aliveVillagers(s).length;
  if (w === 0) { s.winner = "villagers"; s.phase = "over"; events.push({ type: "gameOver", winner: "villagers" }); return true; }
  if (w >= v) { s.winner = "wolves"; s.phase = "over"; events.push({ type: "gameOver", winner: "wolves" }); return true; }
  return false;
}

function nightOptionsFor(s, p) {
  const role = s.roles[p];
  if (!s.alive[p]) return [];
  if (role === "wolf") return aliveIdx(s).filter(i => s.roles[i] !== "wolf");
  if (role === "seer") return aliveIdx(s).filter(i => i !== p);
  if (role === "doctor") return aliveIdx(s);
  return [];
}

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const role = mine ? s.roles[p] : null;
  const v = {
    id: "wolf", phase: s.phase, day: s.day, me: mine ? p : null,
    names: s.names.slice(), options: clone(s.options),
    alive: s.alive.slice(), seen: s.seen.slice(),
    leadSeat: firstAlive(s),
    night: null, dawn: s.dawn ? clone(s.dawn) : null,
    vote: null, voteResult: s.voteResult ? clone(s.voteResult) : null
  };
  if (mine) {
    v.myRole = role;
    if (role === "wolf") v.myTeammates = s.roles.map((r, i) => (r === "wolf" ? i : -1)).filter(i => i >= 0);
    if (role === "seer") v.seerChecks = clone(s.seerChecks);
  }
  if (s.phase === "night") {
    const canAct = mine && nightActors(s).includes(p) && !Object.prototype.hasOwnProperty.call(s.nightPicks, p);
    const step = mine ? (role === "wolf" ? "wolves" : role === "seer" ? "seer" : role === "doctor" ? "doctor" : "sleep") : "night";
    v.night = {
      step, youActNow: canAct,
      options: canAct ? nightOptionsFor(s, p) : [],
      seerResult: (mine && role === "seer" && s.seerResult) ? clone(s.seerResult) : null
    };
  }
  if (s.phase === "vote") {
    v.vote = { voted: s.voted.slice() };
  }
  /* whispers are not signed, and tonight's are heard at dawn */
  v.whispers = (s.whispers || []).filter(w => w.day === s.day && s.phase !== "night").map(w => w.word).sort();
  v.canWhisper = mayWhisper(s, p);
  v.whisperSent = mine && (s.whispers || []).some(w => w.day === s.day && w.seat === p);
  if (s.phase === "over") {
    v.winner = s.winner;
    v.rolesRevealed = s.roles.slice();
  }
  return v;
}

function resolveNight(s, events) {
  // Wolves' target: plurality among living wolves who picked a target
  const tally = {};
  aliveWolves(s).forEach(w => {
    const t = s.nightPicks[w];
    if (typeof t === "number" && s.alive[t]) tally[t] = (tally[t] || 0) + 1;
  });
  let victim = null, best = 0;
  Object.keys(tally).map(Number).sort((a, b) => a - b).forEach(t => {
    if (tally[t] > best) { best = tally[t]; victim = t; }
  });

  // Doctor protection
  const doc = aliveIdx(s).find(i => s.roles[i] === "doctor");
  const protectedTarget = doc != null ? s.nightPicks[doc] : null;

  // Seer inspection
  const seer = aliveIdx(s).find(i => s.roles[i] === "seer");
  if (seer != null && typeof s.nightPicks[seer] === "number") {
    const tgt = s.nightPicks[seer];
    const isWolf = s.roles[tgt] === "wolf";
    s.seerResult = { player: tgt, target: tgt, isWolf };
    s.seerChecks[tgt] = isWolf;
  } else {
    s.seerResult = null;
  }

  let died = [], saved = false;
  if (victim != null) {
    if (victim === protectedTarget) {
      saved = true;
      events.push({ type: "saved" });
    } else {
      s.alive[victim] = false;
      died = [victim];
      events.push({ type: "died", player: victim });
    }
  }
  s.dawn = { died, saved };
  const seerPick = seer != null ? s.nightPicks[seer] : null;
  s.log.push({ type: "night", day: s.day, died, savedBy: saved ? doc : null, seerFound: typeof seerPick === "number" && s.roles[seerPick] === "wolf" ? seer : null });
  s.nightPicks = {};
  if (!checkWin(s, events)) s.phase = "dawn";
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "roleReveal") return !s.seen[p] ? [{ type: "seen" }] : [];
  if (s.phase === "night") {
    if (mayWhisper(s, p)) return WHISPERS.map(word => ({ type: "whisper", word }));
    if (!nightActors(s).includes(p) || Object.prototype.hasOwnProperty.call(s.nightPicks, p)) return [];
    const opts = nightOptionsFor(s, p).map(target => ({ type: "nightPick", target }));
    opts.push({ type: "nightSkip" });
    return opts;
  }
  if (s.phase === "dawn" || s.phase === "voteResult") return p === firstAlive(s) ? [{ type: "advance" }] : [];
  if (s.phase === "discuss") return p === firstAlive(s) ? [{ type: "startVote" }] : [];
  if (s.phase === "vote") {
    if (!s.alive[p] || s.voted[p]) return [];
    return aliveIdx(s).filter(i => i !== p).map(target => ({ type: "vote", target }));
  }
  return [];
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "roleReveal") {
    if (a.type !== "seen") throw new Error("Confirm you have seen your role.");
    if (s.seen[p]) throw new Error("You already viewed your role.");
    s.seen[p] = true;
    events.push({ type: "roleDealt", player: p });
    if (s.seen.every(Boolean)) {
      s.phase = "night";
      s.day = 1;
      s.nightPicks = {};
      events.push({ type: "nightStep", step: "night" });
    }
    return { state: s, events };
  }

  if (s.phase === "night") {
    if (a.type === "whisper") {
      if (!mayWhisper(s, p)) throw new Error("Only the fallen may whisper, once a night.");
      if (!WHISPERS.includes(a.word)) throw new Error("Choose one of the four words.");
      s.whispers.push({ day: s.day, seat: p, word: a.word });
      return { state: s, events };
    }
    if (!nightActors(s).includes(p)) throw new Error("You sleep peacefully through the night.");
    if (Object.prototype.hasOwnProperty.call(s.nightPicks, p)) throw new Error("You have already acted tonight.");
    if (a.type === "nightSkip") {
      s.nightPicks[p] = null;
    } else if (a.type === "nightPick") {
      const opts = nightOptionsFor(s, p);
      if (!opts.includes(a.target)) throw new Error("Choose a valid player.");
      s.nightPicks[p] = a.target;
    } else {
      throw new Error("Pick a target or skip.");
    }
    if (nightActors(s).every(i => Object.prototype.hasOwnProperty.call(s.nightPicks, i))) {
      resolveNight(s, events);
    }
    return { state: s, events };
  }

  if (s.phase === "dawn") {
    if (a.type !== "advance") throw new Error("Continue to day discussion.");
    s.phase = "discuss";
    return { state: s, events };
  }

  if (s.phase === "discuss") {
    if (a.type !== "startVote" && a.type !== "endDiscussion") throw new Error("Start the village vote when ready.");
    s.phase = "vote";
    s.votes = {};
    s.voted = s.alive.map(al => !al);
    return { state: s, events };
  }

  if (s.phase === "vote") {
    if (a.type !== "vote") throw new Error("Vote for a player to eliminate.");
    if (!s.alive[p]) throw new Error("Eliminated players cannot vote.");
    if (s.voted[p]) throw new Error("You have already voted.");
    if (!Number.isInteger(a.target) || !s.alive[a.target] || a.target === p) throw new Error("Vote for another living villager.");
    s.votes[p] = a.target;
    s.voted[p] = true;
    events.push({ type: "voteCast", player: p });
    if (aliveIdx(s).every(i => s.voted[i])) {
      const tally = {};
      Object.values(s.votes).forEach(t => { tally[t] = (tally[t] || 0) + 1; });
      let maxV = 0, tops = [];
      Object.keys(tally).map(Number).forEach(t => {
        if (tally[t] > maxV) { maxV = tally[t]; tops = [t]; }
        else if (tally[t] === maxV) tops.push(t);
      });
      const eliminated = tops.length === 1 ? tops[0] : null;
      let role = null;
      if (eliminated != null) {
        s.alive[eliminated] = false;
        role = s.options.revealRoleOnDeath ? s.roles[eliminated] : null;
        events.push({ type: "eliminated", player: eliminated, role });
      }
      s.voteResult = { votes: clone(s.votes), eliminated, role };
      s.log.push({ type: "vote", day: s.day, votes: clone(s.votes), eliminated });
      if (!checkWin(s, events)) s.phase = "voteResult";
    }
    return { state: s, events };
  }

  if (s.phase === "voteResult") {
    if (a.type !== "advance") throw new Error("Continue to nightfall.");
    s.day++;
    s.phase = "night";
    s.nightPicks = {};
    s.dawn = null;
    s.voteResult = null;
    events.push({ type: "nightStep", step: "night" });
    return { state: s, events };
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "roleReveal") return s.seen.map((x, i) => (!x ? i : -1)).filter(i => i >= 0);
  if (s.phase === "night") return nightActors(s).filter(i => !Object.prototype.hasOwnProperty.call(s.nightPicks, i));
  if (s.phase === "dawn" || s.phase === "discuss" || s.phase === "voteResult") return [firstAlive(s)];
  if (s.phase === "vote") return aliveIdx(s).filter(i => !s.voted[i]);
  return [];
}

function autoNext(s) {
  if (s.phase !== "dawn" && s.phase !== "voteResult") return null;
  return { key: s.phase + s.day, seat: firstAlive(s), action: { type: "advance" }, after: s.phase === "dawn" ? 4000 : 6000 };
}

function awards(s) {
  const log = s.log || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i), votes = log.filter(r => r.type === "vote"), nights = log.filter(r => r.type === "night");
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(seats.map(i => nights.filter(r => r.savedBy === i).length), 1, "Guardian angel", "Saved a life in the night");
  top(seats.map(i => nights.filter(r => r.seerFound === i).length), 1, "Second sight", "Saw through a werewolf");
  top(seats.map(i => s.roles[i] === "wolf" ? 0 : votes.filter(r => r.votes[i] != null && s.roles[r.votes[i]] === "wolf").length), 1, "Wolf hunter", "Voted against a wolf {n} times");
  seats.forEach(i => { if (s.roles[i] === "wolf" && s.alive[i]) out.push({ seat: i, title: "Sheep's clothing", detail: "A wolf who was never caught", vars: {} }); });
  top(seats.map(i => s.roles[i] === "wolf" ? 0 : votes.reduce((t, r) => t + Object.values(r.votes).filter(x => x === i).length, 0)), 3, "Wrongly suspected", "Took {n} votes while innocent");
  top(seats.map(i => (s.whispers || []).filter(w => w.seat === i).length), 2, "Restless spirit", "Whispered {n} times from beyond");
  return out;
}

function autoplay(s, p) {
  if (s.phase === "roleReveal") return { type: "seen" };
  if (s.phase === "night") {
    const opts = nightOptionsFor(s, p);
    return opts.length ? { type: "nightPick", target: opts[0] } : { type: "nightSkip" };
  }
  if (s.phase === "dawn" || s.phase === "voteResult") return { type: "advance" };
  if (s.phase === "discuss") return { type: "startVote" };
  const cands = aliveIdx(s).filter(i => i !== p);
  return { type: "vote", target: cands[0] };
}

/* ---------------- computer players ----------------
   Villagers track suspicion in mem (voting for a later-revealed villager raises suspicion; voting for a revealed wolf lowers it).
   Hard seer uses seerChecks to vote out confirmed wolves and protect innocents.
   Wolves coordinate targets at night and vote against suspicious/non-wolf players by day without outing teammates. */
function botObserve(v, events, level, mem) {
  mem.susp = mem.susp || Array(v.names.length).fill(0);
  if (v.phase === "voteResult" && v.voteResult && v.voteResult.votes) {
    const elim = v.voteResult.eliminated;
    const role = v.voteResult.role;
    if (elim != null && role) {
      Object.keys(v.voteResult.votes).forEach(voterStr => {
        const voter = +voterStr;
        const tgt = v.voteResult.votes[voterStr];
        if (tgt === elim) {
          if (role === "wolf") mem.susp[voter] = (mem.susp[voter] || 0) - 1.2;
          else mem.susp[voter] = (mem.susp[voter] || 0) + 1.0;
        }
      });
    }
  }
}

function botDecide(v, level, mem, rng) {
  if (v.phase === "roleReveal") return { type: "seen" };
  if (v.phase === "dawn" || v.phase === "voteResult") return { type: "advance" };
  if (v.phase === "discuss") return { type: "startVote" };
  const me = v.me, role = v.myRole, susp = mem.susp || Array(v.names.length).fill(0);

  if (v.phase === "night") {
    const opts = (v.night && v.night.options) || [];
    if (!opts.length) return { type: "nightSkip" };
    if (role === "seer") {
      const checks = v.seerChecks || {};
      const unchecked = opts.filter(i => !Object.prototype.hasOwnProperty.call(checks, i));
      const pool = unchecked.length ? unchecked : opts;
      if (level === "hard") pool.sort((a, b) => (susp[b] || 0) - (susp[a] || 0));
      return { type: "nightPick", target: level === "hard" ? pool[0] : pool[Math.floor(rnd(rng) * pool.length)] };
    }
    if (role === "doctor") {
      if (level === "easy") return { type: "nightPick", target: opts[Math.floor(rnd(rng) * opts.length)] };
      const trusted = opts.slice().sort((a, b) => (susp[a] || 0) - (susp[b] || 0));
      return { type: "nightPick", target: trusted[0] };
    }
    // wolf
    if (level === "easy") return { type: "nightPick", target: opts[Math.floor(rnd(rng) * opts.length)] };
    // Hard wolves pick the lowest-suspicion villager (likely trusted / seer)
    const sorted = opts.slice().sort((a, b) => (susp[a] || 0) - (susp[b] || 0));
    return { type: "nightPick", target: sorted[0] };
  }

  // vote phase
  const cands = v.alive.map((al, i) => (al && i !== me ? i : -1)).filter(i => i >= 0);
  if (role === "wolf") {
    const mates = v.myTeammates || [];
    const nonWolves = cands.filter(i => !mates.includes(i));
    const pool = nonWolves.length ? nonWolves : cands;
    if (level === "easy") return { type: "vote", target: pool[Math.floor(rnd(rng) * pool.length)] };
    // Vote with highest suspicion non-wolf to blend in
    pool.sort((a, b) => (susp[b] || 0) - (susp[a] || 0));
    return { type: "vote", target: pool[0] };
  }
  if (role === "seer" && level !== "easy") {
    const checks = v.seerChecks || {};
    const knownWolf = cands.find(i => checks[i] === true);
    if (knownWolf != null) return { type: "vote", target: knownWolf };
    const unknowns = cands.filter(i => checks[i] !== false);
    if (unknowns.length) {
      unknowns.sort((a, b) => (susp[b] || 0) - (susp[a] || 0));
      return { type: "vote", target: level === "hard" ? unknowns[0] : unknowns[Math.floor(rnd(rng) * unknowns.length)] };
    }
  }
  if (level === "easy") return { type: "vote", target: cands[Math.floor(rnd(rng) * cands.length)] };
  cands.sort((a, b) => (susp[b] || 0) - (susp[a] || 0) || (rnd(rng) - 0.5));
  return { type: "vote", target: cands[0] };
}

const GameEngine = {
  id: "wolf", minPlayers: 6, maxPlayers: 15,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const win = s.roles.map((r, i) => ((r === "wolf") === (s.winner === "wolves")) ? i : -1).filter(i => i >= 0), lose = s.roles.map((_, i) => i).filter(i => !win.includes(i));
    return lose.length && win.length ? [win, lose] : [s.roles.map((_, i) => i)];
  },
  hideWaiting: s => s.phase === "night", autoNext, awards,
  waitingOn, autoplay, onlineOptions: ["wolves", "seer", "doctor", "revealRoleOnDeath"],
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
