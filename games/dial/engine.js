/* Spectrum Dial: rules engine. Contract: games/dial/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Scoring bands by distance |dial - target|:
     - <= 3  : 4 points (bullseye)
     - <= 9  : 3 points
     - <= 16 : 2 points
     - > 16  : 0 points
   Modes: "team" (seats 0, 2, 4... against 1, 3, 5...; the teams take turns, and the game only ends after both had equally many) and "coop" (shared score, 10 rounds or targetScore).
   While guessing, every teammate of the psychic has a pointer of their own (`dials[seat]`, null until they touch it) and the needle (`dial`) stands at the middle of them all.
   Everybody locks; the last lock opens the shutter. Moving a pointer again undoes that player's lock. { onePhone: true } (set by the page when one phone goes round) keeps
   one shared needle and one lock. */
(function (root) {
"use strict";

const SPECTRUMS = typeof require === "function"
  ? require("./content/spectrums.json")
  : (root.GameContent || {})["dial/spectrums"] || [["Hot", "Cold"], ["Ordinary", "Extraordinary"]];

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

const DECK = SPECTRUMS.length ? SPECTRUMS : [["Hot", "Cold"]];
const polesOf = i => { const q = DECK[i % DECK.length]; return [String(q[0]), String(q[1])]; };

function makeBands(target) {
  const clamp = x => Math.max(0, Math.min(100, x));
  return [
    { points: 2, min: clamp(target - 16), max: clamp(target + 16) },
    { points: 3, min: clamp(target - 9), max: clamp(target + 9) },
    { points: 4, min: clamp(target - 3), max: clamp(target + 3) }
  ];
}

function scoreDial(target, dial) {
  const d = Math.abs(dial - target);
  if (d <= 3) return 4;
  if (d <= 9) return 3;
  if (d <= 16) return 2;
  return 0;
}

const clampDial = x => Math.round(Math.max(0, Math.min(100, x)));
/* Teams take turns, and inside a team everybody is psychic once before anybody is twice. */
function psychicAt(n, mode, round) {
  if (mode === "coop") return (round - 1) % n;
  const t = (round - 1) % 2, size = Math.floor((n + (t ? 0 : 1)) / 2);
  return t + 2 * (Math.floor((round - 1) / 2) % size);
}
function teamOf(n, mode, psychic) { return Array.from({ length: n }, (_, k) => (psychic + 1 + k) % n).filter(i => i !== psychic && (mode === "coop" || i % 2 === psychic % 2)); }
const guessersOf = s => (s.options.onePhone ? [s.guesser] : teamOf(s.n, s.options.mode, s.psychic));
function needle(s) { const on = s.dials.filter(x => x != null); return on.length ? Math.round(on.reduce((a, b) => a + b, 0) / on.length) : 50; }

function startRound(s, round, rng) {
  const deck = s.deck.slice(), card = deck.pop(), psychic = psychicAt(s.n, s.options.mode, round);
  return Object.assign({}, s, {
    phase: "psychicPeek", round, psychic, guesser: teamOf(s.n, s.options.mode, psychic)[0], deck, shown: s.shown.concat(card), poles: polesOf(card), target: Math.floor(rng() * 101),
    clue: "", dial: 50, dials: Array(s.n).fill(null), locks: Array(s.n).fill(false), locked: false, reveal: null
  });
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(4, Math.min(12, (config && config.players) | 0 || 4));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ targetScore: 10, mode: "team", typedClue: false }, config && config.options);
  const mode = o.mode === "coop" ? "coop" : "team";
  const targetScore = Math.max(4, Math.min(30, Number(o.targetScore) || 10));
  const typedClue = o.typedClue === true || o.typedClue === "true";
  const avoid = new Set(Array.isArray(o.avoid) ? o.avoid : []), all = shuffle(DECK.map((_, i) => i), rng);
  const deck = all.filter(i => avoid.has(i)).concat(all.filter(i => !avoid.has(i)));                          // drawn from the end: the ones this phone has seen come last
  return startRound({ n, names, options: { targetScore, mode, typedClue, onePhone: o.onePhone === true }, deck, shown: [], log: [], scores: mode === "coop" ? [0] : [0, 0] }, 1, rng);
}

function view(s, p) {
  const isReveal = s.phase === "reveal" || s.phase === "over", me = typeof p === "number" ? p : null;
  const isPsychic = me != null && me === s.psychic, team = guessersOf(s);
  const v = {
    phase: s.phase, round: s.round, me, psychic: s.psychic, guesser: s.guesser, guessers: team, mode: s.options.mode, targetScore: s.options.targetScore, typedClue: s.options.typedClue,
    /* one person's turn: the psychic's, or the only teammate's */
    turn: s.phase === "psychicPeek" || s.phase === "clue" ? s.psychic : s.phase === "guessing" && team.length === 1 ? team[0] : null,
    poles: s.poles.slice(), clue: s.clue, dial: s.dial, dials: s.dials.slice(), locks: s.locks.slice(), locked: s.locked,
    reveal: isReveal && s.reveal ? { target: s.reveal.target, bands: s.reveal.bands.map(b => ({ points: b.points, min: b.min, max: b.max })), points: s.reveal.points, team: s.options.mode === "coop" ? 0 : s.psychic % 2 } : null,
    scores: s.scores.slice()
  };
  if (isReveal || (isPsychic && (s.phase === "psychicPeek" || s.phase === "clue"))) v.target = s.target;
  if (s.phase === "over") v.log = s.log.map(r => Object.assign({}, r, { dials: r.dials.slice(), poles: r.poles.slice() }));
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "psychicPeek" || s.phase === "clue") return [s.psychic];
  if (s.phase === "guessing") return guessersOf(s).filter(i => !s.locks[i]);
  return [0];
}

function actions(s, p) {
  if (s.phase === "psychicPeek") return p === s.psychic ? [{ type: "seen" }, { type: "clue", text: "Right in the middle" }] : [];
  if (s.phase === "clue") return p === s.psychic ? [{ type: "clue", text: "Right in the middle" }] : [];
  if (s.phase === "guessing") {
    if (!guessersOf(s).includes(p)) return [];
    return [20, 50, 80].map(value => ({ type: "setDial", value })).concat(s.locks[p] ? [] : [{ type: "lock" }]);
  }
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  return [];
}

const over = s => {                                            // after "next": has somebody done it?
  const pair = s.options.mode === "coop" || s.round % 2 === 0, top = Math.max(...s.scores), tie = s.options.mode === "team" && s.scores[0] === s.scores[1];
  return (pair && top >= s.options.targetScore && !tie) || s.round >= (s.options.mode === "coop" ? 10 : 40) || !s.deck.length;
};

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The broadcast is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "seen") {
    if (s.phase !== "psychicPeek") throw new Error("You have already seen the target.");
    if (p !== s.psychic) throw new Error("Only the psychic may peek at the target.");
    return { state: Object.assign({}, s, { phase: "clue" }), events: [] };
  }

  if (a.type === "clue") {                                     // on their own phone the psychic sees the target while writing, so there is no "seen" before it
    if (s.phase !== "clue" && s.phase !== "psychicPeek") throw new Error("It is not time to give a clue.");
    if (p !== s.psychic) throw new Error("Only the psychic may give the clue.");
    const text = String(a.text == null ? "" : a.text).replace(/[\x00-\x1f]/g, "").trim().slice(0, 80);
    if (s.options.typedClue && !text) throw new Error("Type a short clue for your team.");
    return { state: Object.assign({}, s, { phase: "guessing", clue: text }), events: [{ type: "clueGiven", text }] };
  }

  if (a.type === "setDial" || a.type === "lock") {
    if (s.phase !== "guessing") throw new Error(a.type === "lock" ? "You can only lock the dial during guessing." : "You can only move the dial while guessing.");
    if (p === s.psychic) throw new Error("The psychic cannot " + (a.type === "lock" ? "lock" : "move") + " the dial.");
    const team = guessersOf(s); if (!team.includes(p)) throw new Error("The other team is on the air. You are next.");
    const ns = Object.assign({}, s), events = [];
    if (a.type === "setDial" || a.value != null) {              // { type: "lock", value } moves and locks in one go
      const val = clampDial(Number(a.value)); if (a.value == null || !Number.isFinite(val)) throw new Error("Set the dial between 0 and 100.");
      ns.dials = s.dials.slice(); ns.dials[p] = val; ns.dial = needle(ns); events.push({ type: "dialMoved", seat: p, value: val });
    }
    ns.locks = s.locks.slice(); ns.locks[p] = a.type === "lock";
    if (a.type === "setDial") return { state: ns, events };
    events.push({ type: "locked", seat: p });
    if (team.some(i => !ns.locks[i])) return { state: ns, events };
    const points = scoreDial(s.target, ns.dial), t = s.options.mode === "coop" ? 0 : s.psychic % 2;
    ns.scores = s.scores.slice(); ns.scores[t] += points; ns.phase = "reveal"; ns.locked = true;
    ns.reveal = { target: s.target, bands: makeBands(s.target), points };
    ns.log = s.log.concat({ round: s.round, psychic: s.psychic, poles: s.poles, clue: s.clue, target: s.target, dial: ns.dial, dials: ns.dials, points });
    events.push({ type: "revealed", target: s.target, points });
    return { state: ns, events };
  }

  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Lock the dial before moving to the next round.");
    if (over(s)) return { state: Object.assign({}, s, { phase: "over" }), events: [{ type: "gameOver", winner: s.options.mode === "team" && s.scores[1] > s.scores[0] ? 1 : 0 }] };
    return { state: startRound(s, s.round + 1, rng), events: [{ type: "targetSet" }] };
  }

  throw new Error("Unknown action for Spectrum Dial.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if ((s.phase === "clue" || s.phase === "psychicPeek") && p === s.psychic) return { type: "clue", text: clueFor(s.poles, s.target, "medium") };
  if (s.phase === "guessing" && guessersOf(s).includes(p)) return { type: "lock" };   // without a pointer: the others decide
  if (s.phase === "reveal") return { type: "next" };
  return null;
}

/* The shutter takes about three and a half seconds; then the next round starts by itself (docs/game-contract.md). */
const autoNext = s => (s.phase === "reveal" ? { key: "round" + s.round, seat: 0, action: { type: "next" }, after: 3900 } : null);
const used = s => s.shown.slice();

function ranking(s) {                                          // the winning team first; co-op has no places
  if (s.options.mode === "coop") return null;
  const seats = t => Array.from({ length: s.n }, (_, i) => i).filter(i => i % 2 === t), [x, y] = s.scores;
  return x === y ? [Array.from({ length: s.n }, (_, i) => i)] : x > y ? [seats(0), seats(1)] : [seats(1), seats(0)];
}

function awards(s) {
  const out = [], log = s.log, clued = log.filter(r => r.clue);
  clued.filter(r => r.points === 4).forEach(r => out.push({ seat: r.psychic, title: "Crystal clear", detail: "“{clue}” led straight to the bullseye", vars: { clue: r.clue.slice(0, 40) } }));
  const shots = []; log.forEach(r => r.dials.forEach((x, seat) => { if (x != null) shots.push({ seat, off: Math.abs(x - r.target), r }); }));
  const mates = r => r.dials.filter(x => x != null).length;
  shots.filter(x => x.off <= 1).sort((a, b) => a.off - b.off).forEach(x => out.push(x.off === 0 ? { seat: x.seat, title: "Perfect pitch", detail: "Set the pointer exactly on the target" } : { seat: x.seat, title: "Perfect pitch", detail: "Set the pointer one step from the target" }));
  shots.filter(x => mates(x.r) > 1 && x.off <= 9 && x.r.points === 0).forEach(x => out.push({ seat: x.seat, title: "Nobody listened", detail: "Was right about “{clue}”, but the team pulled the needle away", vars: { clue: (x.r.clue || "the clue").slice(0, 40) } }));
  const avg = Array.from({ length: s.n }, (_, seat) => { const l = shots.filter(x => x.seat === seat); return l.length >= 2 ? l.reduce((a, x) => a + x.off, 0) / l.length : null; }), known = avg.filter(x => x != null);
  if (known.length > 1) { const best = Math.min(...known), seat = avg.indexOf(best); if (best <= 14) out.push({ seat, title: "Steady hand", detail: "Closest pointer on average: {n} steps off", vars: { n: Math.round(best) } }); }
  const wild = shots.slice().sort((a, b) => b.off - a.off)[0]; if (wild && wild.off >= 45) out.push({ seat: wild.seat, title: "Another station", detail: "Tuned in {n} steps from the target", vars: { n: wild.off } });
  const by = seat => log.filter(r => r.psychic === seat).reduce((a, r) => a + r.points, 0), top = Math.max(...s.names.map((_, i) => by(i))); if (top >= 4) s.names.forEach((_, i) => { if (by(i) === top) out.push({ seat: i, title: "On the air", detail: "Clues worth {n} points", vars: { n: top } }); });
  return out;
}

/* ---------------- computer players ----------------
   A computer psychic says where the target is with the names of the two poles, more finely the better it is.
   A computer guesser reads only v.clue and v.poles, never the target. It understands the pole names, words of strength ("very", "a bit"), numbers and "middle".
   A clue it does not understand ("coffee") it leaves to its teammates: it locks without a pointer, so it does not pull the needle to the middle. */
function clueFor(poles, target, level) {
  const left = target < 50, side = "“" + (left ? poles[0] : poles[1]) + "”", off = Math.abs(target - 50);   // 0 in the middle, 50 at the end
  if (level === "easy") return off <= 14 ? "Around the middle" : "On the " + side + " side";
  if (level === "medium") return off <= 9 ? "Right in the middle" : off <= 28 ? "On the " + side + " side" : "Very " + side;
  return off <= 4 ? "Right in the middle" : off <= 13 ? "A tiny bit toward " + side : off <= 23 ? "A little on the " + side + " side" : off <= 33 ? "On the " + side + " side" : off <= 42 ? "Very " + side : "Extremely " + side;
}

const GOOD = /\b(good|great|best|amazing|awesome|perfect|love|excellent|nice|cool|fantastic|wonderful)\b/, BAD = /\b(bad|worst|awful|terrible|horrible|hate|gross|poor|ugly|boring)\b/;
/* where a clue points, or null when the words mean nothing to a computer */
function readClue(clue, poles) {
  const c = " " + String(clue || "").toLowerCase().replace(/[“”"'.,!?]/g, " ").replace(/\s+/g, " ") + " ", low = poles.map(q => String(q).toLowerCase());
  const of = c.match(/(\d{1,3})\s*(?:\/|out of)\s*(\d{1,3})/); if (of && +of[2] > 0 && +of[1] <= +of[2]) return clampDial(100 * of[1] / of[2]);
  const num = c.match(/\b(\d{1,3})\s*%?/); if (num && +num[1] <= 100) return +num[1];
  const words = low.map(q => q.split(/[^a-z]+/).filter(w => w.length > 2)), own = [0, 1].map(k => words[k].filter(w => !words[1 - k].includes(w)));
  let hit = low.map((q, k) => (c.includes(" " + q + " ") ? 100 : own[k].filter(w => c.includes(" " + w + " ")).length));
  if (hit[0] === hit[1] && !hit[0]) { const kind = low.map(q => (GOOD.test(q) ? 1 : BAD.test(q) ? -1 : 0)), said = GOOD.test(c) ? 1 : BAD.test(c) ? -1 : 0; if (said) hit = kind.map(x => (x === said ? 1 : 0)); }
  if (hit[0] === hit[1]) return hit[0] || /\b(middle|half|halfway|neutral|average|both|neither|center|centre|so-so|medium|equal|50-50)\b/.test(c) ? 50 : null;
  const dir = hit[0] > hit[1] ? -1 : 1; if (/\b(not|isn t|never|opposite)\b/.test(c)) return 50 - dir * 14;
  const off = /\b(extremely|super|totally|completely|absolutely|most|ultra|pure|max|100)\b/.test(c) ? 46 : /\b(very|really|so|far|definitely|quite a lot)\b/.test(c) ? 38 : /\b(tiny|barely|hardly|hint|slightest|just past)\b/.test(c) ? 9
    : /\b(little|bit|slightly|somewhat|kinda|kind of|sort of|a touch|almost)\b/.test(c) ? 18 : /\b(mostly|quite|pretty|rather|side|fairly)\b/.test(c) ? 27 : 33;
  return 50 + dir * off;
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "psychicPeek" || v.phase === "clue") return { type: "clue", text: clueFor(v.poles, typeof v.target === "number" ? v.target : 50, level) };
  if (v.phase === "reveal") return { type: "next" };
  if (v.phase !== "guessing") return null;
  const at = readClue(v.clue, v.poles), wide = level === "easy" ? 30 : level === "medium" ? 17 : 11;
  if (at == null) {
    if (v.guessers.length > 1) return { type: "lock" };
    return { type: "lock", value: clampDial(50 + (rng() - 0.5) * 60) };
  }
  return { type: "lock", value: clampDial(at + (rng() + rng() - 1) * wide) };
}

const GameEngine = {
  id: "dial",
  minPlayers: 4,
  maxPlayers: 12,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  series: false,
  waitingOn,
  autoplay,
  autoNext, awards, used, ranking, readClue,
  onlineOptions: ["targetScore", "mode", "typedClue"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
