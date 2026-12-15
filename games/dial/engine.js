/* Spectrum Dial: rules engine. Contract: games/dial/BRIEF.md.
   Pure functions, no DOM, no Math.random.
   Scoring bands by distance |dial - target|:
     - <= 3  : 4 points (bullseye)
     - <= 9  : 3 points
     - <= 16 : 2 points
     - > 16  : 0 points
   Modes: "team" (2 alternating teams, first to targetScore wins) and "coop" (shared score, 10 rounds or targetScore). */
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

function guesserFor(n, psychic, mode) {
  if (mode === "team") {
    for (let step = 1; step < n; step++) {
      const seat = (psychic + step) % n;
      if (seat % 2 === psychic % 2) return seat;
    }
  }
  return (psychic + 1) % n;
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
  const deck = shuffle(SPECTRUMS.length ? SPECTRUMS : [["Hot", "Cold"]], rng).map(p => [String(p[0]), String(p[1])]);
  const poles = deck.pop();
  const target = Math.floor(rng() * 101);

  return {
    n,
    names,
    options: { targetScore, mode, typedClue },
    phase: "psychicPeek",
    round: 1,
    psychic: 0,
    guesser: guesserFor(n, 0, mode),
    deck,
    poles,
    target,
    clue: "",
    dial: 50,
    locked: false,
    reveal: null,
    scores: mode === "coop" ? [0] : [0, 0]
  };
}

function view(s, p) {
  const isReveal = s.phase === "reveal" || s.phase === "over";
  const isPsychic = typeof p === "number" && p === s.psychic;
  const showTarget = isReveal || (isPsychic && (s.phase === "psychicPeek" || s.phase === "clue"));
  const v = {
    phase: s.phase,
    round: s.round,
    me: typeof p === "number" ? p : null,
    psychic: s.psychic,
    guesser: s.guesser,
    turn: (s.phase === "psychicPeek" || s.phase === "clue") ? s.psychic : (s.phase === "guessing" ? s.guesser : 0),
    poles: s.poles.slice(),
    clue: s.clue,
    dial: s.dial,
    locked: s.locked,
    reveal: isReveal && s.reveal ? {
      target: s.reveal.target,
      bands: s.reveal.bands.map(b => ({ points: b.points, min: b.min, max: b.max })),
      points: s.reveal.points
    } : null,
    scores: s.scores.slice()
  };
  if (showTarget) v.target = s.target;
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "psychicPeek" || s.phase === "clue") return [s.psychic];
  if (s.phase === "guessing") return [s.guesser];
  if (s.phase === "reveal") return [0];
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "psychicPeek") return p === s.psychic ? [{ type: "seen" }] : [];
  if (s.phase === "clue") return p === s.psychic ? [{ type: "clue", text: "Right in the middle" }] : [];
  if (s.phase === "guessing") {
    if (p !== s.guesser) return [];
    return [
      { type: "setDial", value: 20 },
      { type: "setDial", value: 50 },
      { type: "setDial", value: 80 },
      { type: "lock" }
    ];
  }
  if (s.phase === "reveal") return p === 0 ? [{ type: "next" }] : [];
  return [];
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The broadcast is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "seen") {
    if (s.phase !== "psychicPeek") throw new Error("You have already seen the target.");
    if (p !== s.psychic) throw new Error("Only the psychic may peek at the target.");
    return { state: Object.assign({}, s, { phase: "clue" }), events: [] };
  }

  if (a.type === "clue") {
    if (s.phase !== "clue") throw new Error("It is not time to give a clue.");
    if (p !== s.psychic) throw new Error("Only the psychic may give the clue.");
    const text = String(a.text == null ? "" : a.text).replace(/[\x00-\x1f]/g, "").trim().slice(0, 80);
    if (s.options.typedClue && !text) throw new Error("Type a short clue for your team.");
    const ns = Object.assign({}, s, { phase: "guessing", clue: text });
    return { state: ns, events: [{ type: "clueGiven", text }] };
  }

  if (a.type === "setDial") {
    if (s.phase !== "guessing") throw new Error("You can only move the dial while guessing.");
    if (p === s.psychic) throw new Error("The psychic cannot move the dial.");
    const val = Math.round(Math.max(0, Math.min(100, Number(a.value))));
    if (!Number.isFinite(val)) throw new Error("Set the dial between 0 and 100.");
    const ns = Object.assign({}, s, { dial: val });
    return { state: ns, events: [{ type: "dialMoved", value: val }] };
  }

  if (a.type === "lock") {
    if (s.phase !== "guessing") throw new Error("You can only lock the dial during guessing.");
    if (p === s.psychic) throw new Error("The psychic cannot lock the dial.");
    const points = scoreDial(s.target, s.dial);
    const bands = makeBands(s.target);
    const scores = s.scores.slice();
    const teamIdx = s.options.mode === "coop" ? 0 : (s.psychic % 2);
    scores[teamIdx] += points;
    const reveal = { target: s.target, bands, points };
    const ns = Object.assign({}, s, {
      phase: "reveal",
      locked: true,
      reveal,
      scores
    });
    return {
      state: ns,
      events: [
        { type: "locked" },
        { type: "revealed", target: s.target, points }
      ]
    };
  }

  if (a.type === "next") {
    if (s.phase !== "reveal") throw new Error("Lock the dial before moving to the next round.");
    const reached = s.scores.some(sc => sc >= s.options.targetScore);
    const maxRounds = s.options.mode === "coop" ? 10 : 40;
    if (reached || s.round >= maxRounds || s.deck.length === 0) {
      let winner = 0;
      if (s.options.mode === "team" && s.scores[1] > s.scores[0]) winner = 1;
      const ns = Object.assign({}, s, { phase: "over" });
      return { state: ns, events: [{ type: "gameOver", winner }] };
    }
    const deck = s.deck.slice();
    const poles = deck.pop();
    const nextPsychic = (s.psychic + 1) % s.n;
    const nextGuesser = guesserFor(s.n, nextPsychic, s.options.mode);
    const target = Math.floor(rng() * 101);
    const ns = Object.assign({}, s, {
      phase: "psychicPeek",
      round: s.round + 1,
      psychic: nextPsychic,
      guesser: nextGuesser,
      deck,
      poles,
      target,
      clue: "",
      dial: 50,
      locked: false,
      reveal: null
    });
    return { state: ns, events: [{ type: "targetSet" }] };
  }

  throw new Error("Unknown action for Spectrum Dial.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "psychicPeek" && p === s.psychic) return { type: "seen" };
  if (s.phase === "clue" && p === s.psychic) return { type: "clue", text: "Somewhere in the middle" };
  if (s.phase === "guessing" && p === s.guesser) return { type: "lock" };
  if (s.phase === "reveal") return { type: "next" };
  return null;
}

/* ---------------- computer players ----------------
   Psychic bots describe the target region using the two poles (no raw numbers).
   Guesser bots read only `v.clue` and `v.poles` (never hidden target):
   - easy: random dial position (0..100).
   - medium: guesses near the middle (30..70) or loosely reads clue polarity with wide noise.
   - hard: interprets the clue's pole alignment ("Very"/"Mostly"/"middle") and tunes tightly. */
function makeClue(poles, target) {
  const left = poles[0] || "Left", right = poles[1] || "Right";
  if (target < 18) return "Very " + left;
  if (target < 38) return "Mostly " + left;
  if (target <= 62) return "Right in the middle";
  if (target <= 82) return "Mostly " + right;
  return "Very " + right;
}

function interpretClue(clue, poles) {
  const c = String(clue || "").toLowerCase();
  const left = String(poles[0] || "").toLowerCase();
  const right = String(poles[1] || "").toLowerCase();
  if (!c || c.includes("middle")) return 50;
  if (left && c.includes(left)) return c.includes("very") ? 10 : 28;
  if (right && c.includes(right)) return c.includes("very") ? 90 : 72;
  return 50;
}

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "psychicPeek") return { type: "seen" };
  if (v.phase === "clue") {
    const t = typeof v.target === "number" ? v.target : 50;
    return { type: "clue", text: makeClue(v.poles || [], t) };
  }
  if (v.phase === "reveal") return { type: "next" };
  if (v.phase === "guessing") {
    if (mem && mem.dialedRound === v.round) return { type: "lock" };
    let val;
    if (level === "easy") {
      val = Math.floor(rng() * 101);
    } else if (level === "medium") {
      const center = rng() < 0.55 ? interpretClue(v.clue, v.poles || []) : 50;
      val = Math.round(Math.max(0, Math.min(100, center + (rng() - 0.5) * 44)));
    } else {
      const center = interpretClue(v.clue, v.poles || []);
      val = Math.round(Math.max(0, Math.min(100, center + (rng() - 0.5) * 14)));
    }
    if (mem) mem.dialedRound = v.round;
    return { type: "setDial", value: val };
  }
  return null;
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
  onlineOptions: ["targetScore", "mode", "typedClue"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
