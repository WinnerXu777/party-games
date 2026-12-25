/* Operation Redact (missions): rules engine. Contract: games/missions/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   Secret teams: Loyal Agents vs Saboteurs. Best of 5 missions; 5 rejected crews in a row = Saboteurs win.
   Mission 4 with 7+ players requires 2 sabotage cards to fail (exposed as view().failsNeeded). */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const CREW_TABLE = {
  5: [2, 3, 2, 3, 3],
  6: [2, 3, 4, 3, 4],
  7: [2, 3, 3, 4, 4],
  8: [3, 4, 4, 5, 5],
  9: [3, 4, 4, 5, 5],
  10: [3, 4, 4, 5, 5]
};
const SAB_COUNT = { 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4 };

function newGame(config, rng) {
  const n = Math.max(5, Math.min(10, config.players | 0 || 5));
  const o = Object.assign({ assassinTwist: false }, config.options);
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Agent " + (names.length + 1));

  const sabs = SAB_COUNT[n] || 2;
  const roles = shuffle(Array(sabs).fill("saboteur").concat(Array(n - sabs).fill("loyal")), rng);
  const leader = Math.floor(rnd(rng) * n);

  return {
    n, names, options: { assassinTwist: !!o.assassinTwist },
    roles, phase: "roleReveal",
    seen: Array(n).fill(false),
    leader, missionNo: 1,
    crew: [], votes: Array(n).fill(null), voted: Array(n).fill(false),
    voteApproved: null,
    missionPlays: {}, missionResults: [], failVotes: null,
    rejections: 0, winner: null, winReason: null,
    log: []
  };
}

const crewSizeFor = s => (CREW_TABLE[s.n] || CREW_TABLE[5])[Math.min(4, s.missionNo - 1)];
const failsNeededFor = s => (s.n >= 7 && s.missionNo === 4 ? 2 : 1);

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const isSab = mine && s.roles[p] === "saboteur";
  const v = {
    id: "missions", phase: s.phase, me: mine ? p : null,
    names: s.names.slice(), options: clone(s.options),
    leader: s.leader, missionNo: s.missionNo,
    crewSize: crewSizeFor(s), failsNeeded: failsNeededFor(s),
    crew: s.crew.slice(),
    votes: (s.phase === "voteResult") ? s.votes.slice() : null,
    voteApproved: s.phase === "voteResult" ? s.voteApproved : null,
    seen: s.seen.slice(), voted: s.voted.slice(),
    missionPlayedBy: s.crew.map(c => Object.prototype.hasOwnProperty.call(s.missionPlays, c)),
    missionResults: s.missionResults.slice(),
    failVotes: s.phase === "missionResult" || s.phase === "over" ? s.failVotes : null,
    rejections: s.rejections
  };
  if (mine) {
    v.myRole = s.roles[p];
    if (isSab) v.knownSaboteurs = s.roles.map((r, i) => (r === "saboteur" ? i : -1)).filter(i => i >= 0);
  }
  if (s.phase === "over") {
    v.winner = s.winner;
    v.winReason = s.winReason;
    v.rolesRevealed = s.roles.slice();
  }
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "roleReveal") return !s.seen[p] ? [{ type: "seen" }] : [];
  if (s.phase === "propose") {
    if (p !== s.leader) return [];
    const k = crewSizeFor(s), crew = [];
    for (let i = 0; i < k; i++) crew.push((p + i) % s.n);
    return [{ type: "propose", crew }];
  }
  if (s.phase === "vote") return !s.voted[p] ? [{ type: "vote", approve: true }, { type: "vote", approve: false }] : [];
  if (s.phase === "voteResult" || s.phase === "missionResult") return p === s.leader ? [{ type: "next" }] : [];
  if (s.phase === "mission") {
    if (!s.crew.includes(p) || Object.prototype.hasOwnProperty.call(s.missionPlays, p)) return [];
    const out = [{ type: "mission", success: true }];
    if (s.roles[p] === "saboteur") out.push({ type: "mission", success: false });
    return out;
  }
  return [];
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The operation is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "roleReveal") {
    if (a.type !== "seen") throw new Error("Confirm you have read your dossier.");
    if (s.seen[p]) throw new Error("You already confirmed your dossier.");
    s.seen[p] = true;
    events.push({ type: "roleDealt", player: p });
    if (s.seen.every(Boolean)) s.phase = "propose";
    return { state: s, events };
  }

  if (s.phase === "propose") {
    if (p !== s.leader) throw new Error("Only " + s.names[s.leader] + " can propose the crew.");
    if (a.type !== "propose") throw new Error("Propose a crew for the mission.");
    const k = crewSizeFor(s);
    if (!Array.isArray(a.crew) || a.crew.length !== k) throw new Error("Select exactly " + k + " agents for this mission.");
    const uniq = Array.from(new Set(a.crew));
    if (uniq.length !== k || uniq.some(i => !Number.isInteger(i) || i < 0 || i >= s.n)) throw new Error("Invalid crew selection.");
    s.crew = uniq.sort((x, y) => x - y);
    s.votes = Array(s.n).fill(null);
    s.voted = Array(s.n).fill(false);
    s.phase = "vote";
    events.push({ type: "crewProposed", leader: s.leader, crew: s.crew.slice() });
    return { state: s, events };
  }

  if (s.phase === "vote") {
    if (a.type !== "vote" || typeof a.approve !== "boolean") throw new Error("Vote Approve or Reject.");
    if (s.voted[p]) throw new Error("You have already voted.");
    s.votes[p] = a.approve;
    s.voted[p] = true;
    if (s.voted.every(Boolean)) {
      const yes = s.votes.filter(Boolean).length;
      s.voteApproved = yes > s.n / 2;
      events.push({ type: "voteRevealed", votes: s.votes.slice(), approved: s.voteApproved });
      s.log.push({ type: "vote", leader: s.leader, crew: s.crew.slice(), votes: s.votes.slice(), approved: s.voteApproved });
      if (!s.voteApproved) {
        s.rejections++;
        if (s.rejections >= 5) {
          s.winner = "saboteurs";
          s.winReason = "rejections";
          s.phase = "over";
          events.push({ type: "gameOver", winner: "saboteurs" });
          return { state: s, events };
        }
      } else {
        s.rejections = 0;
      }
      s.phase = "voteResult";
    }
    return { state: s, events };
  }

  if (s.phase === "voteResult") {
    if (a.type !== "next") throw new Error("Continue to the next step.");
    if (s.voteApproved) {
      s.missionPlays = {};
      s.phase = "mission";
    } else {
      s.leader = (s.leader + 1) % s.n;
      s.crew = [];
      s.phase = "propose";
      events.push({ type: "leaderChanged", leader: s.leader });
    }
    return { state: s, events };
  }

  if (s.phase === "mission") {
    if (a.type !== "mission" || typeof a.success !== "boolean") throw new Error("Play Success or Sabotage.");
    if (!s.crew.includes(p)) throw new Error("You are not on this mission crew.");
    if (Object.prototype.hasOwnProperty.call(s.missionPlays, p)) throw new Error("You already played your mission card.");
    if (!a.success && s.roles[p] !== "saboteur") throw new Error("Loyal agents can only play Success.");
    s.missionPlays[p] = a.success;
    events.push({ type: "missionPlayed" });
    if (s.crew.every(c => Object.prototype.hasOwnProperty.call(s.missionPlays, c))) {
      const fails = s.crew.filter(c => s.missionPlays[c] === false).length;
      const needed = failsNeededFor(s);
      const passed = fails < needed;
      s.failVotes = fails;
      s.missionResults.push(passed ? "success" : "fail");
      s.log.push({ type: "mission", crew: s.crew.slice(), sabotaged: s.crew.filter(c => s.missionPlays[c] === false) });
      events.push({ type: "missionResult", success: passed, fails });
      const winsLoyal = s.missionResults.filter(r => r === "success").length;
      const winsSab = s.missionResults.filter(r => r === "fail").length;
      if (winsLoyal >= 3 || winsSab >= 3) {
        s.winner = winsLoyal >= 3 ? "loyals" : "saboteurs";
        s.winReason = "missions";
        s.phase = "over";
        events.push({ type: "gameOver", winner: s.winner });
      } else {
        s.phase = "missionResult";
      }
    }
    return { state: s, events };
  }

  if (s.phase === "missionResult") {
    if (a.type !== "next") throw new Error("Continue to the next mission.");
    s.missionNo++;
    s.leader = (s.leader + 1) % s.n;
    s.crew = [];
    s.failVotes = null;
    s.phase = "propose";
    events.push({ type: "leaderChanged", leader: s.leader });
    return { state: s, events };
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "roleReveal") return s.seen.map((x, i) => (!x ? i : -1)).filter(i => i >= 0);
  if (s.phase === "propose" || s.phase === "voteResult" || s.phase === "missionResult") return [s.leader];
  if (s.phase === "vote") return s.voted.map((x, i) => (!x ? i : -1)).filter(i => i >= 0);
  if (s.phase === "mission") return s.crew.filter(c => !Object.prototype.hasOwnProperty.call(s.missionPlays, c));
  return [];
}

function autoNext(s) {
  if (s.phase !== "voteResult" && s.phase !== "missionResult") return null;
  return { key: s.phase + s.missionNo + "." + s.rejections + "." + s.leader, seat: s.leader, action: { type: "next" }, after: s.phase === "voteResult" ? 3500 : 6500 };
}

function awards(s) {
  const log = s.log || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i), votes = log.filter(r => r.type === "vote"), runs = log.filter(r => r.type === "mission");
  const sab = i => s.roles[i] === "saboteur";
  const top = (val, least, title, detail) => { const m = Math.max(...val); if (m >= least) val.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  top(seats.map(i => runs.filter(r => r.sabotaged.includes(i)).length), 1, "Chief wrecker", "Played {n} sabotage cards");
  seats.forEach(i => { if (sab(i) && runs.some(r => r.crew.includes(i)) && !runs.some(r => r.sabotaged.includes(i))) out.push({ seat: i, title: "Deep sleeper", detail: "A saboteur who never once sabotaged", vars: {} }); });
  top(seats.map(i => sab(i) ? 0 : votes.filter(r => !r.votes[i] && r.crew.some(sab)).length), 1, "Sharp nose", "Rejected {n} crews with a saboteur on board");
  top(seats.map(i => runs.filter(r => r.crew.includes(i)).length), 2, "Field agent", "Went on {n} missions");
  top(seats.map(i => votes.filter(r => r.votes[i]).length), 3, "Team player", "Approved {n} crews");
  return out;
}

function autoplay(s, p) {
  if (s.phase === "roleReveal") return { type: "seen" };
  if (s.phase === "propose") return actions(s, p)[0];
  if (s.phase === "vote") return { type: "vote", approve: true };
  if (s.phase === "mission") return { type: "mission", success: true };
  return { type: "next" };
}

/* ---------------- computer players ----------------
   Loyal bots track suspicion per player from failed missions in mem.susp; they propose themselves + lowest-suspicion players,
   approve crews containing themselves (and reject crews containing suspected players unless rejections === 4), and always play success.
   Saboteur bots propose crews with enough saboteurs to fail, approve crews with a saboteur, and sabotage smartly (on hard,
   coordinating so only the lowest-index saboteur on a 1-fail mission sabotages, or all sabotage when 2 fails are needed). */
function botObserve(v, events, level, mem) {
  mem.susp = mem.susp || Array(v.names.length).fill(0);
  mem.failedCrews = mem.failedCrews || [];
  (events || []).forEach(ev => {
    if (ev.type === "voteRevealed" && ev.approved) {
      mem.lastApprovers = ev.votes.map((yes, i) => (yes ? i : -1)).filter(i => i >= 0);
    }
    if (ev.type === "missionResult" && !ev.success && v.crew && v.crew.length) {
      mem.failedCrews.push(v.crew.slice());
      const add = (ev.fails || 1) / v.crew.length;
      v.crew.forEach(c => { if (c !== v.me) mem.susp[c] = (mem.susp[c] || 0) + add * 2.0; });
      (mem.lastApprovers || []).forEach(a => { if (a !== v.me) mem.susp[a] = (mem.susp[a] || 0) + 0.25; });
    }
    if (ev.type === "missionResult" && ev.success && v.crew && v.crew.length) {
      v.crew.forEach(c => { if (c !== v.me) mem.susp[c] = Math.max(-0.5, (mem.susp[c] || 0) - 0.35); });
    }
  });
}

function botDecide(v, level, mem, rng) {
  if (v.phase === "roleReveal") return { type: "seen" };
  if (v.phase === "voteResult" || v.phase === "missionResult") return { type: "next" };
  const me = v.me, n = v.names.length, isSab = v.myRole === "saboteur";
  const sabs = v.knownSaboteurs || [];
  const susp = mem.susp || Array(n).fill(0);

  if (v.phase === "propose") {
    const k = v.crewSize;
    const pool = Array.from({ length: n }, (_, i) => i).filter(i => i !== me);
    if (level === "easy") {
      return { type: "propose", crew: [me].concat(shuffle(pool, rng).slice(0, k - 1)) };
    }
    if (isSab) {
      const loyals = shuffle(pool.filter(i => !sabs.includes(i)), rng);
      const otherSabs = pool.filter(i => sabs.includes(i));
      const wantSabs = v.failsNeeded >= 2 ? Math.min(otherSabs.length, 1) : 0;
      const crew = [me].concat(otherSabs.slice(0, wantSabs)).concat(loyals).slice(0, k);
      return { type: "propose", crew };
    }
    pool.sort((a, b) => (susp[a] || 0) - (susp[b] || 0) || (rnd(rng) - 0.5));
    return { type: "propose", crew: [me].concat(pool.slice(0, k - 1)) };
  }

  if (v.phase === "vote") {
    if (v.rejections >= 4) return { type: "vote", approve: !isSab };
    if (level === "easy") return { type: "vote", approve: rnd(rng) < 0.65 };
    if (isSab) {
      const sabsOn = v.crew.filter(c => sabs.includes(c)).length;
      if (v.missionNo === 1 && sabsOn === 0 && rnd(rng) < 0.4) return { type: "vote", approve: true };
      return { type: "vote", approve: sabsOn >= v.failsNeeded };
    }
    const maxSusp = Math.max(0, ...v.crew.map(c => susp[c] || 0));
    const hasFailedOverlap = (mem.failedCrews || []).some(fc => fc.every(x => v.crew.includes(x)));
    if (hasFailedOverlap || maxSusp > (level === "hard" ? 0.5 : 0.9)) return { type: "vote", approve: false };
    if (v.crew.includes(me)) return { type: "vote", approve: true };
    if (level === "hard" && v.rejections < 2 && v.missionNo >= 2) return { type: "vote", approve: false };
    return { type: "vote", approve: v.missionNo === 1 || maxSusp <= 0 };
  }

  if (v.phase === "mission") {
    if (!isSab) return { type: "mission", success: true };
    const sabsOn = v.crew.filter(c => sabs.includes(c)).sort((a, b) => a - b);
    const sabWins = v.missionResults.filter(r => r === "fail").length;
    if (sabWins === 2) return { type: "mission", success: false };
    if (level === "easy") return { type: "mission", success: rnd(rng) < 0.35 };
    if (v.failsNeeded >= 2) return { type: "mission", success: sabsOn.length < 2 };
    if (level === "hard" && v.missionNo === 1 && v.crew.length <= 2 && rnd(rng) < 0.35) return { type: "mission", success: true };
    if (level === "hard" && sabsOn.length >= 2) {
      return { type: "mission", success: sabsOn[0] !== me };
    }
    return { type: "mission", success: false };
  }

  return { type: "next" };
}

const GameEngine = {
  id: "missions", minPlayers: 5, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const win = s.roles.map((r, i) => ((r === "saboteur") === (s.winner === "saboteurs")) ? i : -1).filter(i => i >= 0), lose = s.roles.map((_, i) => i).filter(i => !win.includes(i));
    return lose.length && win.length ? [win, lose] : [s.roles.map((_, i) => i)];
  },
  hideWaiting: s => s.phase === "mission", autoNext, awards,
  waitingOn, autoplay, onlineOptions: [],   // assassinTwist is stored but not played yet (no Commander role): not offered until it is
  botLevels: ["easy", "medium", "hard"], botDecide, botObserve
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
