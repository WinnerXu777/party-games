/* Bump Island: rules engine. Contract: games/bumpisland/BRIEF.md and docs/superpowers/specs/2026-12-15-bump-island-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Everyone secretly plans one push (heading 0..15, strength 1..3);
   when the last live player has planned, the shared sim.js plays all pushes at once and the result is public. The floe then shrinks.
   A player has 1 to 3 characters ("each"); blob i belongs to seat i % n. The last player with anyone on the ice wins, and when the last ones
   fall in the same round, whoever fell last. No server clock and no endpoints: the usual waitingOn / autoplay / bot hooks are enough. */
(function (root) {
"use strict";
const Sim = root.BumpSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Bump Island needs sim.js");

const MAX_SEATS = 8;
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const r2 = v => Math.round(v * 100) / 100;

const MAX_BLOBS = 8;                        // the starting ring has eight spots
const eachFor = (n, want) => Math.max(1, Math.min(3, Math.floor(MAX_BLOBS / n), Math.floor(+want) || 1));
function newGame(config, rng) {
  const n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2)), o = (config && config.options) || {};
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const rnd = typeof rng === "function" ? rng : () => 0, each = eachFor(n, o.each), m = n * each;
  const map = Sim.MAPS.includes(o.map) ? o.map : Sim.MAPS[Math.floor(rnd() * Sim.MAPS.length)];         // anything else is a surprise
  const turn = map === "long" ? Math.floor(rnd() * m) : 0;                                              // the ends of the long floe are safer: draw who gets them
  return { n, each, map, names, options: { each, map }, phase: "plan", round: 1, radius: Sim.radiusFor(1), blobs: Sim.startBlobs(m, map, turn),
    plans: Array(n).fill(null), acks: Array(n).fill(false), outRound: Array(m).fill(null), outAt: Array(m).fill(null), last: null, winner: null };
}

const mine = (s, p) => s.blobs.map((_, i) => i).filter(i => i % s.n === p && s.blobs[i].alive);         // a player's characters still on the ice
const alive = (s, p) => mine(s, p).length > 0;
const liveSeats = s => Array.from({ length: s.n }, (_, p) => p).filter(p => alive(s, p));

function resolveRound(s, events) {
  const before = s.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive }));
  const pushes = s.blobs.map((b, i) => { const m = b.alive && (s.plans[i % s.n] || []).find(q => q.blob === i); return m ? { dir: m.dir, strength: m.strength } : null; });
  const res = Sim.resolve(s.blobs, pushes, s.radius, s.map);
  const nextRadius = s.round >= Sim.MAX_ROUNDS ? s.radius : Sim.radiusFor(s.round + 1);
  const fall = (i, at) => { s.outRound[i] = s.round; s.outAt[i] = [s.round].concat(at); };
  const outs = res.outs.map(o => { fall(o.blob, [0, o.step]); return { blob: o.blob, seat: o.blob % s.n, step: o.step, shrunk: false }; });
  Sim.shrink(res.blobs, nextRadius, s.map).forEach(o => { fall(o.blob, [1, -o.depth]); outs.push({ blob: o.blob, seat: o.blob % s.n, step: null, shrunk: true }); });
  s.last = { round: s.round, radius: s.radius, nextRadius, start: before, plans: pushes, frames: res.frames, hits: res.hits, outs, end: res.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive })) };
  s.blobs = res.blobs;
  s.plans = Array(s.n).fill(null); s.acks = Array(s.n).fill(false);
  events.push({ type: "bump", round: s.round, plans: pushes, outs: outs.map(o => o.blob) });
  s.radius = nextRadius;
  if (liveSeats(s).length <= 1 || s.round >= Sim.MAX_ROUNDS) {
    const first = ranking(s)[0]; s.phase = "over"; s.winner = first.length === 1 ? first[0] : null; events.push({ type: "over", winner: s.winner });
  } else s.phase = "bump";
}

/* a plan is { moves: [{ blob, dir, strength }] }, one entry for each character that pushes (the others stand still), or the short form
   { dir, strength } for a player with one character left. Returns the checked moves in blob order. */
function readPlan(s, p, action) {
  const own = mine(s, p); let moves = action.moves;
  if (moves === undefined) { if (own.length > 1) throw new Error("Say which character makes that push."); moves = [{ blob: own[0], dir: action.dir, strength: action.strength }]; }
  if (!Array.isArray(moves) || !moves.length) throw new Error("Push at least one of your characters.");
  const seen = {};
  moves.forEach(m => {
    if (!m || typeof m !== "object" || !isInt(m.blob) || m.blob < 0 || m.blob >= s.blobs.length || m.blob % s.n !== p) throw new Error("You can only push your own characters.");
    if (!s.blobs[m.blob].alive) throw new Error("That character is no longer on the ice.");
    if (seen[m.blob]) throw new Error("Each character gets one push a round."); seen[m.blob] = true;
    if (!isInt(m.dir) || m.dir < 0 || m.dir > 15) throw new Error("Pick one of the 16 directions.");
    if (!isInt(m.strength) || m.strength < 1 || m.strength > 3) throw new Error("Push strength is 1, 2 or 3.");
  });
  return moves.map(m => ({ blob: m.blob, dir: m.dir, strength: m.strength })).sort((a, b) => a.blob - b.blob);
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
    s.plans[p] = readPlan(s, p, action);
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
const xy = q => q && [r2(q[0]), r2(q[1])];
function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null;
  const v = { phase: s.phase, round: s.round, rounds: Sim.MAX_ROUNDS, radius: s.radius, map: s.map, each: s.each, posts: Sim.postsFor(s.map, s.blobs.length, s.radius), me, names: s.names.slice(),
    blobs: s.blobs.map((b, i) => Object.assign({ blob: i, seat: i % s.n, num: Math.floor(i / s.n) + 1, outRound: s.outRound[i] }, pt(b))) };
  v.planned = s.phase === "plan" ? s.plans.map((q, i) => alive(s, i) && !!q) : s.phase === "bump" ? s.acks.slice() : Array(s.n).fill(false);
  v.mine = s.phase === "plan" && me !== null && s.plans[me] ? clone(s.plans[me]) : null;
  if (s.last) v.last = { round: s.last.round, radius: s.last.radius, nextRadius: s.last.nextRadius, start: s.last.start.map(pt), end: s.last.end.map(pt), plans: s.last.plans, outs: s.last.outs, frames: s.last.frames.map(f => f.map(xy)),
    hits: s.last.hits.map(h => Object.assign({}, h, { v: r2(h.v), spin: r2(h.spin), pa: xy(h.pa), pb: xy(h.pb) })) };
  if (s.phase === "over") { v.winner = s.winner; v.ranking = ranking(s); }
  return v;
}

/* every single-character push. A player with a team may also send several in one plan (see readPlan). */
function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over" || !alive(s, p)) return [];
  if (s.phase !== "plan") return s.acks[p] ? [] : [{ type: "next" }];
  if (s.plans[p]) return [];
  const out = [];
  mine(s, p).forEach(blob => { for (let dir = 0; dir < 16; dir++) for (let strength = 1; strength <= 3; strength++) out.push({ type: "plan", moves: [{ blob, dir, strength }] }); });
  return out;
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return liveSeats(s).filter(i => s.phase === "plan" ? !s.plans[i] : !s.acks[i]);
}
function autoplay(s, p) {                   // someone who is away: their outermost character takes one step toward the middle
  if (s.phase === "plan") {
    if (!alive(s, p) || s.plans[p]) return null;
    const far = mine(s, p).reduce((a, i) => Sim.depth(s.blobs[i], s.map) > Sim.depth(s.blobs[a], s.map) ? i : a);
    return { type: "plan", moves: [{ blob: far, dir: Sim.towardCentre(s.blobs[far]), strength: 1 }] };
  }
  return s.phase === "bump" ? { type: "next" } : null;
}
/* Best first. Players with someone on the ice (more characters is better), then whoever lost their last character later: by round, then slides before
   the melt, then the step of the fall (the melt takes the outermost first). Falling at exactly the same moment is a tie. */
function ranking(s) {
  const m = s.blobs.length, own = p => Array.from({ length: m }, (_, i) => i).filter(i => i % s.n === p);
  const cmp = (a, b) => { for (let k = 0; k < 3; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; };
  const keys = Array.from({ length: s.n }, (_, p) => {
    const left = own(p).filter(i => s.blobs[i].alive).length;
    return left ? [Infinity, left, 0] : own(p).map(i => s.outAt[i]).reduce((a, b) => cmp(a, b) >= 0 ? a : b);
  });
  const order = keys.map((_, i) => i).sort((a, b) => cmp(keys[b], keys[a]) || a - b), groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && cmp(keys[g[0]], keys[i]) === 0) g.push(i); else groups.push([i]); });
  return groups;
}

/* ---------------- computer players ----------------
   A bot only sees view(state, seat). Easy: mostly random. Medium: aims each character at the nearest rival and checks it would not slide off itself,
   whether the rivals stand still or come at it; it takes a push that knocks someone off, or else the boldest.
   Hard: tries all 48 pushes of each character in turn through the shared sim, against two guesses at what rivals do (aim at their nearest rival,
   Firm or Big), and picks at random among the pushes that are nearly as good as the best, so that two of them do not mirror each other. */
const BOT_LEVELS = ["easy", "medium", "hard"];
const NEARLY = 12;                          // how much worse than the best a Hard push may be and still be picked
function headingToward(dx, dy) {
  let best = 0, bd = -Infinity;
  for (let k = 0; k < 16; k++) { const d = dx * Sim.HEADINGS[k][0] + dy * Sim.HEADINGS[k][1]; if (d > bd + 1e-9) { bd = d; best = k; } }
  return best;
}
/* The nearest rival; rivals within 1 unit of it count as just as near and one is picked at random (at the start several are, and always taking
   the first in the list ganged every computer up on the first two players). */
function nearestRival(blobs, i, rnd) {
  const d = blobs.map(b => b.seat === blobs[i].seat || !b.alive ? Infinity : Math.sqrt((b.x - blobs[i].x) * (b.x - blobs[i].x) + (b.y - blobs[i].y) * (b.y - blobs[i].y)));
  const least = d.reduce((a, x) => Math.min(a, x), Infinity); if (least === Infinity) return -1;
  const near = d.map((_, j) => j).filter(j => d[j] <= least + 1);
  return near[Math.min(near.length - 1, Math.floor(rnd() * near.length))];
}
function aimPlan(blobs, i, strength, target) {
  const j = target[i];
  return j < 0 ? { dir: Sim.towardCentre(blobs[i]), strength: 1 } : { dir: headingToward(blobs[j].x - blobs[i].x, blobs[j].y - blobs[i].y), strength };
}
function botDecide(v, level, mem, rng) {
  if (v.phase !== "plan") return { type: "next" };
  const blobs = v.blobs.map(b => ({ seat: b.seat, x: b.x, y: b.y, alive: b.alive })), own = blobs.map((_, i) => i).filter(i => blobs[i].seat === v.me && blobs[i].alive);
  const R = Math.max(0, v.radius - (v.round >= Sim.MAX_ROUNDS ? 0 : Sim.SHRINK)), safe = b => Sim.inside(b, R, v.map);
  const rnd = typeof rng === "function" ? rng : () => 0.5;
  const pl = plans => ({ type: "plan", moves: own.map(i => ({ blob: i, dir: plans[i].dir, strength: plans[i].strength })) });
  const run = plans => Sim.resolve(blobs, plans, v.radius, v.map).blobs;
  const plans = blobs.map(() => null);
  if (level === "easy") {
    own.forEach(i => { plans[i] = rnd() < 0.35 ? { dir: Sim.towardCentre(blobs[i]), strength: 1 } : { dir: Math.floor(rnd() * 16), strength: 1 + Math.floor(rnd() * 2) }; });
    return pl(plans);
  }
  const target = blobs.map((_, i) => nearestRival(blobs, i, rnd));   // one choice per character for this decision
  if (level === "medium") {
    own.forEach(i => {
      const home = { dir: Sim.towardCentre(blobs[i]), strength: 1 }, tries = [aimPlan(blobs, i, rnd() < 0.5 ? 3 : 2, target), aimPlan(blobs, i, 1, target), home];
      const fine = tries.map(p => {
        const still = run(blobs.map((_, k) => k === i ? p : null)), back = run(blobs.map((b, k) => k === i ? p : b.alive && b.seat !== v.me ? aimPlan(blobs, k, 2, target) : null));
        return { p, ok: safe(still[i]) && safe(back[i]), kills: still.some((b, k) => blobs[k].alive && blobs[k].seat !== v.me && !safe(b)) };
      }).filter(t => t.ok);
      const best = fine.find(t => t.kills) || fine[0]; plans[i] = best ? best.p : home;
    });
    return pl(plans);
  }
  const guesses = [2, 3].map(st => blobs.map((b, i) => b.alive && b.seat !== v.me ? aimPlan(blobs, i, st, target) : null));
  own.forEach(i => {
    const tried = [];
    for (let dir = 0; dir < 16; dir++) for (let strength = 1; strength <= 3; strength++) {
      const plan = { dir, strength }; let sc = 0;
      guesses.forEach(guess => run(guess.map((g, k) => k === i ? plan : g || plans[k])).forEach((b, k) => { if (!blobs[k].alive) return; const ok = safe(b); if (blobs[k].seat === v.me) sc += ok ? 1000 - Math.sqrt(Sim.depth(b, v.map)) * 0.5 : 0; else if (!ok) sc += 120; }));
      tried.push({ sc: sc / guesses.length, plan });
    }
    const top = tried.reduce((a, t) => Math.max(a, t.sc), -Infinity), good = tried.filter(t => t.sc >= top - NEARLY);
    plans[i] = good[Math.min(good.length - 1, Math.floor(rnd() * good.length))].plan;
  });
  return pl(plans);
}

const E = { id: "bumpisland", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["each", "map"], botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
