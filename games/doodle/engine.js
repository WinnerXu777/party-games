/* Telephone Doodle (doodle): rules engine. Contract: games/doodle/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   Every player starts a chain and passes it along alternating write -> draw -> describe -> draw.
   No numeric `turn` key in view() (uses `stepNo`) because everyone submits concurrently. People-only: no botDecide. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const MAX_STROKES = 150, MAX_POINTS = 400;
const COLORS = /^#[0-9a-fA-F]{6}$/;

function phrases() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/phrases.json"); } catch (e) {} }
  const gc = root.GameContent && root.GameContent["doodle/phrases"];
  return Array.isArray(gc) ? gc : (gc && gc.phrases) || [];
}

function cleanStrokes(raw) {
  if (!Array.isArray(raw)) throw new Error("Drawing must be a list of strokes.");
  if (raw.length > MAX_STROKES) throw new Error("Too many strokes (max " + MAX_STROKES + ").");
  return raw.map(st => {
    if (!st || !Array.isArray(st.points) || !st.points.length) throw new Error("Empty stroke.");
    if (st.points.length > MAX_POINTS) throw new Error("Stroke is too long (max " + MAX_POINTS + " points).");
    const color = COLORS.test(st.color) ? st.color.toLowerCase() : "#26211d";
    const isNorm = st.points.every(q => Array.isArray(q) && q.length === 2 && isFinite(q[0]) && isFinite(q[1]) && q[0] >= 0 && q[0] <= 1.05 && q[1] >= 0 && q[1] <= 1.05);
    const width = isNorm ? Math.max(0.002, Math.min(0.15, +st.width || 0.016)) : Math.max(2, Math.min(40, Math.round(+st.width || 6)));
    const pts = st.points.map(q => {
      if (!Array.isArray(q) || q.length !== 2 || !isFinite(q[0]) || !isFinite(q[1])) throw new Error("Bad stroke point.");
      if (isNorm) return [Math.max(0, Math.min(1, Math.round(q[0] * 1000) / 1000)), Math.max(0, Math.min(1, Math.round(q[1] * 1000) / 1000))];
      return [Math.max(0, Math.min(1000, Math.round(q[0]))), Math.max(0, Math.min(750, Math.round(q[1])))];
    });
    return { color, width, points: pts };
  });
}

function newGame(config, rng) {
  const n = Math.max(4, Math.min(10, config.players | 0 || 4));
  const o = Object.assign({ drawSeconds: 60, writeSeconds: 40, promptSeed: "free" }, config.options);
  const drawSeconds = [45, 60, 90].includes(+o.drawSeconds) ? +o.drawSeconds : 60;
  const writeSeconds = [30, 40, 60].includes(+o.writeSeconds) ? +o.writeSeconds : 40;
  const promptSeed = ["free", "suggested"].includes(o.promptSeed) ? o.promptSeed : "free";
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Player " + (names.length + 1));

  // Total steps = n (step 0: write, step 1: draw, step 2: describe, ...)
  const s = {
    n, names, options: { drawSeconds, writeSeconds, promptSeed },
    phase: "write", round: 0, totalSteps: n,
    chains: Array.from({ length: n }, () => []),
    submitted: Array(n).fill(false),
    revealChain: 0, revealIndex: 0,
    crowns: Array(n).fill(0), crownedBy: Array(n).fill(null)
  };
  return s;
}

const taskForRound = r => (r === 0 ? "write" : (r % 2 === 1 ? "draw" : "describe"));
const chainOwnerFor = (s, p) => ((p - s.round) % s.n + s.n) % s.n;

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const task = taskForRound(s.round);
  let input = null;
  if (mine && s.phase === "round" && !s.submitted[p]) {
    const owner = chainOwnerFor(s, p);
    const prev = s.chains[owner][s.round - 1];
    input = prev ? clone(prev.data) : null;
  }
  let reveal = null;
  if (s.phase === "reveal" || s.phase === "over") {
    const items = s.chains[s.revealChain] || [];
    reveal = {
      chainOwner: s.revealChain,
      index: s.phase === "over" ? items.length : s.revealIndex,
      items: clone(items.slice(0, s.phase === "over" ? items.length : s.revealIndex + 1)),
      totalItems: items.length,
      totalChains: s.n
    };
  }
  const v = {
    id: "doodle", phase: s.phase, round: s.round, stepNo: s.round + 1, totalSteps: s.totalSteps,
    me: mine ? p : null, names: s.names.slice(), options: clone(s.options),
    task, input, submitted: s.submitted.slice(), reveal,
    deadline: task === "draw" ? s.options.drawSeconds : s.options.writeSeconds,
    clockGraceMs: GRACE_MS,
    crowns: s.crowns.slice()
  };
  if (s.phase === "over") {
    v.chains = clone(s.chains);
    const best = Math.max(...s.crowns);
    v.winner = best > 0 ? s.crowns.indexOf(best) : 0;
  }
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "write" || s.phase === "round") {
    if (s.submitted[p]) return [];
    const task = taskForRound(s.round);
    if (task === "draw") return [{ type: "submitDrawing", strokes: [{ color: "#26211d", width: 0.016, points: [[0.2, 0.2], [0.8, 0.8]] }] }];
    return [{ type: "submitText", text: "A smiling cat" }];
  }
  if (s.phase === "reveal") return p === 0 ? [{ type: "revealNext" }] : [];
  return [];
}

function advanceIfAllSubmitted(s, events) {
  if (!s.submitted.every(Boolean)) return;
  if (s.round + 1 >= s.totalSteps) {
    s.phase = "reveal";
    s.revealChain = 0;
    s.revealIndex = 0;
    events.push({ type: "roundAdvanced", phase: "reveal" });
    events.push({ type: "revealStep", chain: 0, index: 0 });
  } else {
    s.round++;
    s.phase = "round";
    s.submitted = Array(s.n).fill(false);
    events.push({ type: "roundAdvanced", round: s.round, task: taskForRound(s.round) });
  }
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The storybook is finished.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "write" || s.phase === "round") {
    if (a.type === "timeUp") {                                       // the room server's clock (seat null): fill in for everyone still drawing or writing
      if (p !== null) throw new Error("The step ends when the clock runs out.");
      for (let q = 0; q < s.n; q++) if (!s.submitted[q]) {
        const auto = autoplay(s, q), owner = chainOwnerFor(s, q);
        s.chains[owner].push(auto.type === "submitDrawing" ? { by: q, kind: "drawing", data: [] } : { by: q, kind: "text", data: auto.text });
        s.submitted[q] = true;
        events.push({ type: "submitted", player: q, timedOut: true });
      }
      advanceIfAllSubmitted(s, events);
      return { state: s, events };
    }
    if (p == null || p < 0 || p >= s.n) throw new Error("Unknown player.");
    if (s.submitted[p]) throw new Error("You have already submitted this step.");
    const task = taskForRound(s.round);
    const owner = chainOwnerFor(s, p);
    if (task === "draw") {
      if (a.type !== "submitDrawing") throw new Error("Submit your drawing for this step.");
      const strokes = cleanStrokes(a.strokes || []);
      s.chains[owner].push({ by: p, kind: "drawing", data: strokes });
    } else {
      if (a.type !== "submitText") throw new Error("Write a short phrase for this step.");
      const text = String(a.text == null ? "" : a.text).trim().slice(0, 120);
      if (!text) throw new Error("Type a phrase before submitting.");
      s.chains[owner].push({ by: p, kind: "text", data: text });
    }
    s.submitted[p] = true;
    events.push({ type: "submitted", player: p });
    advanceIfAllSubmitted(s, events);
    return { state: s, events };
  }

  if (s.phase === "reveal") {
    if (a.type === "crown") {
      const c = a.chain;
      if (!Number.isInteger(c) || c < 0 || c >= s.n) throw new Error("Pick a valid chain.");
      if (s.crownedBy[p] != null) s.crowns[s.crownedBy[p]]--;
      s.crownedBy[p] = c;
      s.crowns[c]++;
      events.push({ type: "crowned", chain: c, player: p });
      return { state: s, events };
    }
    if (a.type === "revealNext" || a.type === "next") {
      const chainLen = (s.chains[s.revealChain] || []).length;
      if (s.revealIndex + 1 < chainLen) {
        s.revealIndex++;
      } else if (s.revealChain + 1 < s.n) {
        s.revealChain++;
        s.revealIndex = 0;
      } else {
        s.phase = "over";
        const best = Math.max(...s.crowns);
        events.push({ type: "gameOver", winner: best > 0 ? s.crowns.indexOf(best) : 0 });
        return { state: s, events };
      }
      events.push({ type: "revealStep", chain: s.revealChain, index: s.revealIndex });
      return { state: s, events };
    }
    throw new Error("Advance the storybook or crown a chain.");
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "write" || s.phase === "round") return s.submitted.map((d, i) => (!d ? i : -1)).filter(i => i >= 0);
  if (s.phase === "reveal") return [0];
  return [];
}

function autoplay(s, p) {
  if (s.phase === "reveal") return { type: "revealNext" };
  const task = taskForRound(s.round);
  if (task === "draw") return { type: "submitDrawing", strokes: [] };
  const list = phrases();
  const pick = list.length ? list[(p + s.round * 7) % list.length] : "A mysterious doodle";
  return { type: "submitText", text: pick };
}

/* The room server's clock (docs/game-contract.md): each step lasts its draw or write time plus GRACE_MS, then { type: "timeUp" }
   plays as seat null and fills in for anyone who has not submitted. Phones count down to the step time without the grace and
   submit what they have at zero, so the grace lets that last submission arrive before the clock fills in. */
const GRACE_MS = 3000;
function deadline(s) {
  if (s.phase !== "write" && s.phase !== "round") return null;
  const sec = taskForRound(s.round) === "draw" ? s.options.drawSeconds : s.options.writeSeconds;
  return { key: "step" + s.round, ms: sec * 1000 + GRACE_MS, action: { type: "timeUp" } };
}

const GameEngine = {
  id: "doodle", deadline, minPlayers: 4, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn, autoplay, onlineOptions: ["drawSeconds", "writeSeconds", "promptSeed"]
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
