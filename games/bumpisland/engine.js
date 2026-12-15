/* Bump Island: rules engine. Contract: games/bumpisland/BRIEF.md and docs/superpowers/specs/2026-12-15-bump-island-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Everyone secretly plans one push (heading 0..15, strength 1..3);
   when the last live player has planned, the shared sim.js plays all pushes at once and the result is public. The floe then shrinks.
   Last blob on the ice wins. No server clock and no endpoints: the usual waitingOn / autoplay / bot hooks are enough. */
(function (root) {
"use strict";
const Sim = root.BumpSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Bump Island needs sim.js");

const MAX_SEATS = 8;
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const r2 = v => Math.round(v * 100) / 100;

function newGame(config, rng) {
  const n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2));
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  return { n, names, options: {}, phase: "plan", round: 1, radius: Sim.radiusFor(1), blobs: Sim.startBlobs(n), plans: Array(n).fill(null), acks: Array(n).fill(false), outRound: Array(n).fill(null), last: null, winner: null };
}

const alive = (s, i) => !!s.blobs[i].alive;
const liveSeats = s => s.blobs.map((_, i) => i).filter(i => alive(s, i));

function resolveRound(s, events) {
  const before = s.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive }));
  const res = Sim.resolve(s.blobs, s.plans, s.radius);
  const nextRadius = s.round >= Sim.MAX_ROUNDS ? s.radius : Sim.radiusFor(s.round + 1);
  const outs = res.outs.map(o => ({ seat: o.seat, step: o.step, shrunk: false }));
  res.outs.forEach(o => { s.outRound[o.seat] = s.round; });
  Sim.shrink(res.blobs, nextRadius).forEach(o => { s.outRound[o.seat] = s.round; outs.push({ seat: o.seat, step: null, shrunk: true }); });
  s.last = { round: s.round, radius: s.radius, nextRadius, start: before, plans: s.plans.map((p, i) => before[i].alive && p ? { dir: p.dir, strength: p.strength } : null), frames: res.frames, outs, end: res.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive })) };
  s.blobs = res.blobs;
  s.plans = Array(s.n).fill(null); s.acks = Array(s.n).fill(false);
  const left = liveSeats(s);
  events.push({ type: "bump", round: s.round, plans: s.last.plans, outs: outs.map(o => o.seat) });
  if (left.length <= 1 || s.round >= Sim.MAX_ROUNDS) {
    s.phase = "over"; s.winner = left.length === 1 ? left[0] : null; s.radius = nextRadius; events.push({ type: "over", winner: s.winner });
  } else { s.phase = "bump"; s.radius = nextRadius; }
}

function act(state, p, action) {
  const s = clone(state), events = [];
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("That is not a seat in this game.");
  if (!action || typeof action !== "object") throw new Error("Choose a push first.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (!alive(s, p)) throw new Error("You are out of this game. Watch the rest from the shore.");
  if (action.type === "plan") {
    if (s.phase !== "plan") throw new Error("Wait for the bump to finish before you plan the next push.");
    if (s.plans[p]) throw new Error("You already locked in your push this round.");
    if (!isInt(action.dir) || action.dir < 0 || action.dir > 15) throw new Error("Pick one of the 16 directions.");
    if (!isInt(action.strength) || action.strength < 1 || action.strength > 3) throw new Error("Push strength is 1, 2 or 3.");
    s.plans[p] = { dir: action.dir, strength: action.strength };
    events.push({ type: "locked", seat: p });
    if (liveSeats(s).every(i => s.plans[i])) resolveRound(s, events);
  } else if (action.type === "next") {
    if (s.phase !== "bump") throw new Error("There is no bump to watch right now.");
    s.acks[p] = true;
    if (liveSeats(s).every(i => s.acks[i])) { s.round += 1; s.phase = "plan"; s.acks = Array(s.n).fill(false); events.push({ type: "round", round: s.round, radius: s.radius }); }
  } else throw new Error("Plan a push, or tap Next.");
  return { state: s, events };
}

const pt = b => ({ x: r2(b.x), y: r2(b.y), alive: !!b.alive });
function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null;
  const v = { phase: s.phase, round: s.round, rounds: Sim.MAX_ROUNDS, radius: s.radius, me, names: s.names.slice(), blobs: s.blobs.map((b, i) => Object.assign({ seat: i, outRound: s.outRound[i] }, pt(b))) };
  v.planned = s.phase === "plan" ? s.plans.map((q, i) => alive(s, i) && !!q) : s.phase === "bump" ? s.acks.slice() : Array(s.n).fill(false);
  v.mine = s.phase === "plan" && me !== null && s.plans[me] ? { dir: s.plans[me].dir, strength: s.plans[me].strength } : null;
  if (s.last) v.last = { round: s.last.round, radius: s.last.radius, nextRadius: s.last.nextRadius, start: s.last.start.map(pt), end: s.last.end.map(pt), plans: s.last.plans, outs: s.last.outs, frames: s.last.frames.map(f => f.map(q => [r2(q[0]), r2(q[1])])) };
  if (s.phase === "over") { v.winner = s.winner; v.ranking = ranking(s); }
  return v;
}

function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over" || !alive(s, p)) return [];
  if (s.phase === "plan") { if (s.plans[p]) return []; const out = []; for (let d = 0; d < 16; d++) for (let k = 1; k <= 3; k++) out.push({ type: "plan", dir: d, strength: k }); return out; }
  return s.acks[p] ? [] : [{ type: "next" }];
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return liveSeats(s).filter(i => s.phase === "plan" ? !s.plans[i] : !s.acks[i]);
}
function autoplay(s, p) {
  if (s.phase === "plan") return alive(s, p) && !s.plans[p] ? { type: "plan", dir: Sim.towardCentre(s.blobs[p]), strength: 1 } : null;
  return s.phase === "bump" ? { type: "next" } : null;
}
function ranking(s) {                       // survivors first, then whoever went out later; the same round ties
  const key = i => s.outRound[i] === null ? Infinity : s.outRound[i];
  const order = Array.from({ length: s.n }, (_, i) => i).sort((a, b) => key(b) - key(a) || a - b);
  const groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && key(g[0]) === key(i)) g.push(i); else groups.push([i]); });
  return groups;
}

/* ---------------- computer players ----------------
   A bot only sees view(state, seat). Easy: mostly random. Medium: aims at the nearest rival and checks it would not slide off itself.
   Hard: tries all 48 pushes through the shared sim against what rivals are expected to do (aim at their nearest blob, strength 2). */
const BOT_LEVELS = ["easy", "medium", "hard"];
function headingToward(dx, dy) {
  let best = 0, bd = -Infinity;
  for (let k = 0; k < 16; k++) { const d = dx * Sim.HEADINGS[k][0] + dy * Sim.HEADINGS[k][1]; if (d > bd + 1e-9) { bd = d; best = k; } }
  return best;
}
function nearestRival(blobs, i) {
  let best = -1, bd = Infinity;
  blobs.forEach((b, j) => { if (j === i || !b.alive) return; const d = (b.x - blobs[i].x) * (b.x - blobs[i].x) + (b.y - blobs[i].y) * (b.y - blobs[i].y); if (d < bd) { bd = d; best = j; } });
  return best;
}
function aimPlan(blobs, i, strength) {
  const j = nearestRival(blobs, i);
  return j < 0 ? { dir: Sim.towardCentre(blobs[i]), strength: 1 } : { dir: headingToward(blobs[j].x - blobs[i].x, blobs[j].y - blobs[i].y), strength };
}
const inside = (b, r) => b.alive && b.x * b.x + b.y * b.y <= r * r;
function botDecide(v, level, mem, rng) {
  if (v.phase !== "plan") return { type: "next" };
  const me = v.me, blobs = v.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive })), R = Math.max(0, v.radius - (v.round >= Sim.MAX_ROUNDS ? 0 : Sim.SHRINK));
  const rnd = typeof rng === "function" ? rng : () => 0.5;
  const pl = (dir, strength) => ({ type: "plan", dir, strength });
  if (level === "easy") {
    if (rnd() < 0.35) return pl(Sim.towardCentre(blobs[me]), 1);
    return pl(Math.floor(rnd() * 16), 1 + Math.floor(rnd() * 2));
  }
  const solo = p => { const plans = blobs.map(() => null); plans[me] = p; return Sim.resolve(blobs, plans, v.radius).blobs[me]; };
  if (level === "medium") {
    for (const st of [rnd() < 0.5 ? 3 : 2, 2, 1]) { const p = aimPlan(blobs, me, st); if (inside(solo(p), R)) return pl(p.dir, p.strength); }
    return pl(Sim.towardCentre(blobs[me]), 1);
  }
  let best = null, bs = -Infinity;
  const guess = blobs.map((b, i) => i !== me && b.alive ? aimPlan(blobs, i, 2) : null);
  for (let dir = 0; dir < 16; dir++) for (let st = 1; st <= 3; st++) {
    const plans = guess.slice(); plans[me] = { dir, strength: st };
    const res = Sim.resolve(blobs, plans, v.radius).blobs;
    let sc = inside(res[me], R) ? 1000 : 0;
    res.forEach((b, i) => { if (i !== me && blobs[i].alive && !inside(b, R)) sc += 120; });
    sc -= Math.sqrt(res[me].x * res[me].x + res[me].y * res[me].y) * 0.5;
    sc += rnd() * 0.01;
    if (sc > bs) { bs = sc; best = pl(dir, st); }
  }
  return best;
}

const E = { id: "bumpisland", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: [], botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
