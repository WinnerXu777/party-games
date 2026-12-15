/* Bullseye Breeze: rules engine. Contract: games/breeze/BRIEF.md and docs/superpowers/specs/2026-12-15-bullseye-breeze-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Everyone secretly aims at the same target in a public wind; when the last player has
   planned, every arrow lands at once (aim + wind + drop + a hidden wobble, all integers from sim.js) and the points are public.
   Same plumbing as Bump Island: several seats waited on at once, a Next tap after each reveal, no server clock, no endpoints. */
(function (root) {
"use strict";
const Sim = root.BreezeSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Bullseye Breeze needs sim.js");

const MAX_SEATS = 8, STYLES = ["steady", "bold"];
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const roundsOf = o => Math.max(1, Math.min(9, Math.floor(+(o && o.rounds) || 5)));

function newGame(config, rng) {
  const n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2)), r = typeof rng === "function" ? rng : () => 0.5;
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const rounds = roundsOf(config && config.options);
  return { n, names, options: { rounds }, phase: "plan", round: 1, rounds, schedule: Sim.makeRounds(rounds, r), wobbles: Sim.makeWobbles(rounds, n, r),
    plans: Array(n).fill(null), acks: Array(n).fill(false), history: [], totals: Array(n).fill(0), last: null };
}

function resolveRound(s, events) {
  const sc = s.schedule[s.round - 1], shots = s.plans.map((p, seat) => {
    const l = Sim.landing({ x: p.x, y: p.y }, sc.range, sc, s.wobbles[s.round - 1][seat], p.style), pts = Sim.points(l, p.style);
    s.totals[seat] += pts; return { seat, x: p.x, y: p.y, style: p.style, lx: l.x, ly: l.y, pts };
  });
  s.last = { round: s.round, range: sc.range, wx: sc.wx, wy: sc.wy, shots }; s.history.push(s.last);
  s.plans = Array(s.n).fill(null); s.acks = Array(s.n).fill(false);
  events.push({ type: "shots", round: s.round, shots: shots.map(q => ({ seat: q.seat, lx: q.lx, ly: q.ly, pts: q.pts })) });
  if (s.round >= s.rounds) { s.phase = "over"; events.push({ type: "over" }); } else s.phase = "reveal";
}

function act(state, p, action) {
  const s = clone(state), events = [];
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("That is not a seat in this game.");
  if (!action || typeof action !== "object") throw new Error("Aim first.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (action.type === "plan") {
    if (s.phase !== "plan") throw new Error("Wait for the arrows to land before you aim the next shot.");
    if (s.plans[p]) throw new Error("You already loosed your arrow this round.");
    if (!isInt(action.x) || !isInt(action.y) || Math.abs(action.x) > Sim.AIM_MAX || Math.abs(action.y) > Sim.AIM_MAX) throw new Error("Aim somewhere on the range.");
    if (!STYLES.includes(action.style)) throw new Error("Choose a steady or a bold shot.");
    s.plans[p] = { x: action.x, y: action.y, style: action.style };
    events.push({ type: "locked", seat: p });
    if (s.plans.every(Boolean)) resolveRound(s, events);
  } else if (action.type === "next") {
    if (s.phase !== "reveal") throw new Error("There is nothing to continue right now.");
    s.acks[p] = true;
    if (s.acks.every(Boolean)) { s.round += 1; s.phase = "plan"; s.acks = Array(s.n).fill(false); events.push({ type: "round", round: s.round }); }
  } else throw new Error("Aim a shot, or tap Next.");
  return { state: s, events };
}

function ranking(s) {                       // highest total first; equal totals share a place
  const order = Array.from({ length: s.n }, (_, i) => i).sort((a, b) => s.totals[b] - s.totals[a] || a - b), groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && s.totals[g[0]] === s.totals[i]) g.push(i); else groups.push([i]); });
  return groups;
}

function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null, cur = s.schedule[s.round - 1];
  const v = { phase: s.phase, round: s.round, rounds: s.rounds, me, names: s.names.slice(), totals: s.totals.slice(),
    planned: s.phase === "plan" ? s.plans.map(Boolean) : s.phase === "reveal" ? s.acks.slice() : Array(s.n).fill(true),
    mine: s.phase === "plan" && me !== null && s.plans[me] ? clone(s.plans[me]) : null, history: clone(s.history) };
  if (s.phase === "plan") { v.range = cur.range; v.wx = cur.wx; v.wy = cur.wy; }
  if (s.last) v.last = clone(s.last);
  if (s.phase === "over") v.ranking = ranking(s);
  return v;
}

function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over") return [];
  if (s.phase === "plan") { if (s.plans[p]) return []; const out = []; for (const style of STYLES) for (let x = -Sim.AIM_MAX; x <= Sim.AIM_MAX; x += 5) for (let y = -Sim.AIM_MAX; y <= Sim.AIM_MAX; y += 5) out.push({ type: "plan", x, y, style }); return out; }
  return s.acks[p] ? [] : [{ type: "next" }];
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return s.plans.map((_, i) => i).filter(i => s.phase === "plan" ? !s.plans[i] : !s.acks[i]);
}
function autoplay(s, p) {
  if (s.phase === "plan") { if (s.plans[p]) return null; const c = Sim.cancel(s.schedule[s.round - 1].range, s.schedule[s.round - 1]); return { type: "plan", x: c.x, y: c.y, style: "steady" }; }   // the default shot compensates for the wind
  return s.phase === "reveal" ? { type: "next" } : null;
}

/* ---------------- computer players ----------------
   Easy ignores the wind. Medium cancels wind and drop with a small error. Hard cancels exactly, and goes bold only when it is well behind late in the game. */
const BOT_LEVELS = ["easy", "medium", "hard"];
function botDecide(v, level, mem, rng) {
  if (v.phase !== "plan") return { type: "next" };
  const rnd = typeof rng === "function" ? rng : () => 0.5, noise = k => Math.floor(rnd() * (2 * k + 1)) - k;
  const c = Sim.cancel(v.range, v), clamp = x => Math.max(-Sim.AIM_MAX, Math.min(Sim.AIM_MAX, x));
  if (level === "easy") return { type: "plan", x: clamp(noise(10)), y: clamp(-Sim.drop(v.range) * (rnd() < 0.5 ? 1 : 0) + noise(8)), style: "steady" };
  if (level === "medium") return { type: "plan", x: clamp(c.x + noise(7)), y: clamp(c.y + noise(7)), style: "steady" };
  const lead = Math.max.apply(null, v.totals), behind = lead - v.totals[v.me], left = v.rounds - v.round;
  return { type: "plan", x: clamp(c.x), y: clamp(c.y), style: behind >= 8 && left <= 2 ? "bold" : "steady" };
}

const E = { id: "breeze", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["rounds"], botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
