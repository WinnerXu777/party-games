/* Bump Island: rules engine. Contract: games/bumpisland/BRIEF.md and docs/superpowers/specs/2026-12-15-bump-island-design.md.
   Pure functions: no DOM, no Math.random, no Date.now. Everyone secretly plans one push (heading 0..15, strength 1..3);
   when the last live player has planned, the shared sim.js plays all pushes at once and the result is public. The floe then shrinks.
   A player has 1 to 3 characters ("each"); blob i belongs to seat i % n. The last player with anyone on the ice wins, and when the last ones
   fall in the same round, whoever fell last; if that was within a tenth of a second, they play one more push on a small floe (sudden death).
   mode "party" (the usual one): every round has one surprise that everyone sees before choosing (see sim.js), and players who are out throw one snowball
   a round. mode "classic": neither. In a room the server's clock gives ten seconds to choose (deadline); without one nobody is hurried. */
(function (root) {
"use strict";
const Sim = root.BumpSim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Bump Island needs sim.js");

const MAX_SEATS = 8;
const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const r2 = v => Math.round(v * 100) / 100;

const MODES = ["party", "classic"], KINDS = ["fish", "snow", "crack", "seal"];
const CLOSE = 6;                            // steps of the simulation, 60 a second: falls this close together are too close to call
const CHOOSE = 10000, FIRST = 10000, PER_BLOB = 5000, BALLS = 8000, SHOWN = 6000;      // the clock, in ms: to choose (more in round 1 and with a team), for the last snowballs; and how long the phones take to show a bump
const MAX_BLOBS = 8;                        // the starting ring has eight spots
const eachFor = (n, want) => Math.max(1, Math.min(3, Math.floor(MAX_BLOBS / n), Math.floor(+want) || 1));
function newGame(config, rng) {
  const n = Math.max(2, Math.min(MAX_SEATS, (config && config.players | 0) || 2)), o = (config && config.options) || {};
  const names = ((config && config.names) || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const rnd = typeof rng === "function" ? rng : () => 0, each = eachFor(n, o.each), m = n * each;
  const map = Sim.MAPS.includes(o.map) ? o.map : Sim.MAPS[Math.floor(rnd() * Sim.MAPS.length)];         // anything else is a surprise
  const turn = map === "long" || map === "twin" ? Math.floor(rnd() * m) : 0;                            // the ends of the long floe are safer: draw who gets them
  const mode = MODES.includes(o.mode) ? o.mode : "party";
  const s = { n, each, map, mode, names, options: { each, map, mode }, seed: 1 + Math.floor(rnd() * 2147483645), cuts: [], surprise: null, strong: [], snow: Array(n).fill(null), idle: Array(n).fill(false), sudden: null, best: null, stats: names.map(() => ({ kos: 0, balls: 0, fish: 0, pile: 0, seal: 0, alone: 0, melt: 0, bumps: 0, rounds: 0, big: 0, soft: 0, still: 0 })), phase: "plan", round: 1, radius: Sim.radiusFor(1), blobs: Sim.startBlobs(m, map, turn),
    plans: Array(n).fill(null), acks: Array(n).fill(false), outRound: Array(m).fill(null), outAt: Array(m).fill(null), last: null, winner: null };
  s.surprise = nextSurprise(s, null); return s;
}

/* the game's own dice, so that the same seed and the same moves give the same game on every machine */
function draw(s) { s.seed = s.seed * 48271 % 2147483647; return (s.seed - 1) / 2147483646; }
const SCALE = m => Sim.SHAPE[m] || Sim.SHAPE.round;
/* a dry spot for a fish or a snow pile: well on the ice, still there after the melt, clear of the posts and not on top of anyone */
function spotOnIce(s, middle) {
  const next = Math.max(20, s.radius - Sim.SHRINK), k = SCALE(s.map), posts = Sim.postsFor(s.map, s.blobs.length, s.radius);
  const fine = (x, y) => [[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9]].every(d => Sim.onIce({ x: x + d[0], y: y + d[1] }, next, s.map, s.cuts)) && posts.every(p => (x - p[0]) * (x - p[0]) + (y - p[1]) * (y - p[1]) > (p[2] + 9) * (p[2] + 9)) && s.blobs.every(b => !b.alive || (b.x - x) * (b.x - x) + (b.y - y) * (b.y - y) > 529);
  if (middle && fine(0, 0)) return { x: 0, y: 0 };
  for (let i = 0; i < 40; i++) { const h = Sim.HEADINGS[Math.floor(draw(s) * 16)], d = (middle ? 0.15 + 0.4 * draw(s) : 0.2 + 0.6 * draw(s)) * next, x = r2(h[0] * d * k[0]), y = r2(h[1] * d * k[1]); if (fine(x, y)) return { x, y }; }
  return null;
}
function nextSurprise(s, before) {
  if (s.mode !== "party" || s.sudden) return null;
  const list = KINDS.filter(k => k !== before), kind = list[Math.floor(draw(s) * list.length)], k = SCALE(s.map);
  if (kind === "crack") { const side = Math.floor(draw(s) * 4); return { kind, side, at: r2(0.5 * s.radius * k[side % 2 ? 0 : 1]) }; }
  if (kind === "seal") {
    const h = Sim.HEADINGS[Math.floor(draw(s) * 16)], off = (draw(s) * 2 - 1) * 0.35 * s.radius, a = Math.abs(h[0]) * k[0], b = Math.abs(h[1]) * k[1], L = s.radius * Math.sqrt(a * a + b * b) + 18, v = 2 * L / 165;
    return { kind, x: r2(-h[0] * L - h[1] * off * k[0]), y: r2(-h[1] * L + h[0] * off * k[1]), vx: r2(h[0] * v), vy: r2(h[1] * v) };
  }
  const at = spotOnIce(s, kind === "fish"); return at ? Object.assign({ kind }, at) : null;
}

const mine = (s, p) => s.blobs.map((_, i) => i).filter(i => i % s.n === p && s.blobs[i].alive);         // a player's characters still on the ice
const alive = (s, p) => mine(s, p).length > 0;
const canThrow = (s, p) => s.mode === "party" && s.phase === "plan" && !s.sudden && !alive(s, p) && s.snow[p] === null;      // out, and this round's snowball is still in hand
const liveSeats = s => Array.from({ length: s.n }, (_, p) => p).filter(p => alive(s, p));

function resolveRound(s, events) {
  const before = s.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive }));
  const pushes = s.blobs.map((b, i) => { const m = b.alive && (s.plans[i % s.n] || []).find(q => q.blob === i); return m ? { dir: m.dir, strength: m.strength } : null; });
  const snow = s.snow.map((spot, seat) => ({ seat, spot })).filter(q => q.spot !== null), was = liveSeats(s);
  const res = Sim.resolve(s.blobs, pushes, s.radius, s.map, { cuts: s.cuts, surprise: s.surprise, snow, strong: s.strong });
  const nextRadius = s.round >= Sim.MAX_ROUNDS || s.sudden ? s.radius : Sim.radiusFor(s.round + 1), nextCuts = Sim.cutsAfter(s.cuts, s.surprise);
  const fall = (i, at) => { s.outRound[i] = s.round; s.outAt[i] = [s.round].concat(at); };
  const outs = res.outs.map(o => { fall(o.blob, [0, o.step]); return { blob: o.blob, seat: o.blob % s.n, step: o.step, shrunk: false }; });
  Sim.shrink(res.blobs, nextRadius, s.map, nextCuts).forEach(o => { fall(o.blob, [1, -o.depth]); outs.push({ blob: o.blob, seat: o.blob % s.n, step: null, shrunk: true }); });
  s.last = { round: s.round, map: s.map, sudden: !!s.sudden, radius: s.radius, nextRadius, cuts: s.cuts, nextCuts, surprise: s.surprise, got: res.got, balls: res.balls, strong: s.strong, start: before, plans: pushes, frames: res.frames, hits: res.hits, outs, end: res.blobs.map(b => ({ x: b.x, y: b.y, alive: b.alive })) };
  keepBest(s); tally(s, was); s.blobs = res.blobs; s.cuts = nextCuts;
  s.strong = s.surprise && s.surprise.kind === "fish" && res.got && s.blobs[res.got.blob].alive ? [res.got.blob] : [];
  s.plans = Array(s.n).fill(null); s.acks = Array(s.n).fill(false); s.snow = Array(s.n).fill(null);
  events.push({ type: "bump", round: s.round, plans: pushes, outs: outs.map(o => o.blob) });
  s.radius = nextRadius;
  const tied = s.sudden ? [] : tooClose(s, was);
  if (tied.length > 1) { s.phase = "bump"; s.sudden = { seats: tied, on: false }; events.push({ type: "sudden", seats: tied }); }
  else if (s.sudden || liveSeats(s).length <= 1 || s.round >= Sim.MAX_ROUNDS) {
    const first = ranking(s)[0]; s.phase = "over"; s.winner = first.length === 1 ? first[0] : null; events.push({ type: "over", winner: s.winner });
  } else s.phase = "bump";
}
/* who has to play one more push. Everyone fell in this round, the last ones within a tenth of a second; or the last round ended level;
   or the bridge between the twin floes is gone and nobody can reach a rival any more. Otherwise nobody. */
function tooClose(s, was) {
  const left = liveSeats(s);
  if (left.length > 1) {
    if (s.round >= Sim.MAX_ROUNDS) return ranking(s)[0];
    return s.map === "twin" && !Sim.bridgeAt(s.radius, s.map) && [-1, 1].every(d => left.filter(p => mine(s, p).some(i => s.blobs[i].y * d > 0)).length <= 1) ? left : [];
  }
  if (left.length) return [];
  const keys = was.map(p => lastFall(s, p)), top = keys.reduce((a, b) => later(a, b) >= 0 ? a : b);
  return was.filter((p, i) => { const k = keys[i]; return k[0] === top[0] && k[1] === top[1] && (k[1] === 0 ? top[2] - k[2] <= CLOSE : Math.sqrt(-k[2]) - Math.sqrt(-top[2]) < 0.5); });
}
/* one character each, evenly round a small floe (a hair nearer or further out, so that two equal pushes do not end level again), and one push */
function startSudden(s) {
  const q = s.sudden.seats, spots = Sim.startBlobs(q.length, "round", Math.floor(draw(s) * q.length)), R = 30 + 2 * q.length, k = (R / 2 + 1) / 45;
  s.sudden.on = true; s.map = "round"; s.radius = R; s.cuts = []; s.strong = [];
  s.blobs.forEach((b, i) => { const at = q.indexOf(i); b.alive = i < s.n && at >= 0; if (b.alive) { const f = k * (1 + 0.16 * (draw(s) - 0.5)); b.x = r2(spots[at].x * f); b.y = r2(spots[at].y * f); } });
}
/* the best hit of the game: the push (or snowball) that sent the most rivals into the water, the harder one if equal. Kept whole, so that every phone can show it again. */
function keepBest(s) {
  const by = {}, L = s.last, st = s.stats || [];
  L.outs.forEach(o => {
    if (o.shrunk) return; let who = null, hard = 0, at = 0;
    L.hits.forEach(h => { if (h.step > o.step || h.b === null || (h.a !== o.blob && h.b !== o.blob)) return; const x = h.a === o.blob ? h.b : h.a; if (x % s.n !== o.seat) { who = x; hard = h.v; at = h.step; } });
    L.balls.forEach(b => { if (b.hit === o.blob && b.end > at && b.end <= o.step) { who = "s" + b.seat; hard = 0; at = b.end; } });
    if (st.length && who === null) st[o.seat][L.hits.some(h => h.seal && h.a === o.blob && h.step <= o.step) ? "seal" : "alone"] += 1;
    if (who === null) return; const t = by[who] = by[who] || { seat: typeof who === "string" ? +who.slice(1) : who % s.n, ball: typeof who === "string", victims: [], hard: 0, from: at, to: 0 };
    if (!t.victims.includes(o.seat)) t.victims.push(o.seat); t.hard = Math.max(t.hard, hard); t.from = Math.min(t.from, at); t.to = Math.max(t.to, o.step);
  });
  Object.keys(by).forEach(k => { const t = by[k]; if (st.length) st[t.seat][t.ball ? "balls" : "kos"] += t.victims.length; if (!s.best || t.victims.length > s.best.victims.length || (t.victims.length === s.best.victims.length && t.hard > s.best.hard)) s.best = Object.assign(t, { last: L }); });
}

/* the rest of what the awards are made from, counted round by round */
function tally(s, was) {
  const st = s.stats, L = s.last; if (!st) return;
  was.forEach(p => { st[p].rounds += 1; const f = L.plans.filter((q, i) => q && i % s.n === p).map(q => q.strength); if (!f.length) st[p].still += 1; else if (f.includes(3)) st[p].big += 1; else if (f.every(x => x === 1)) st[p].soft += 1; }); if (L.got) st[L.got.blob % s.n][L.surprise.kind === "fish" ? "fish" : "pile"] += 1;
  L.hits.forEach(h => { if (h.b !== null && h.a % s.n !== h.b % s.n) { st[h.a % s.n].bumps += 1; st[h.b % s.n].bumps += 1; } });
  L.outs.forEach(o => { if (o.shrunk) st[o.seat].melt += 1; });
}
/* Small prizes for the shared ending, best first (docs/game-contract.md, "Room extras") */
function awards(s) {
  const st = s.stats, out = []; if (!st) return out;
  const add = (seat, title, detail, vars) => out.push({ seat, title, detail, vars: vars || {} }), each = (key, least, title, one, many) => st.forEach((x, i) => { if (x[key] >= least) add(i, title, x[key] > 1 && many ? many : one, { n: x[key] }); });
  const top = (key, least, title, detail) => { const m = Math.max(...st.map(x => x[key])); if (m >= least) st.forEach((x, i) => { if (x[key] === m) add(i, title, detail, { n: m }); }); };
  if (s.best && s.best.victims.length > 1) add(s.best.seat, s.best.ball ? "Avalanche" : "Clean sweep", "Sent {n} into the sea at once", { n: s.best.victims.length });
  each("balls", 1, "Revenge is cold", "Knocked a rival into the sea with a snowball", "Knocked {n} into the sea with snowballs");
  const m = Math.max(...st.map(x => x.kos)); if (m) st.forEach((x, i) => { if (x.kos === m) add(i, "Icebreaker", m > 1 ? "Sent {n} rivals into the sea" : "Sent a rival into the sea", { n: m }); });
  each("seal", 1, "Seal of disapproval", "Pushed into the sea by a seal");
  each("alone", 1, "No help needed", "Slid into the sea all alone", "Slid into the sea all alone {n} times");
  each("fish", 1, "Fish thief", "Got to the fish first", "Got to the fish first {n} times");
  each("melt", 1, "Thin ice", "Stood on the ring that melted");
  each("pile", 1, "Snow angel", "Slid into the snow pile", "Slid into the snow pile {n} times");
  st.forEach((x, i) => { if (!x.bumps && x.rounds > 1) add(i, "Catch me if you can", "Never bumped into anyone"); });
  top("big", 2, "All or nothing", "Pushed as hard as possible {n} times");
  st.forEach((x, i) => { if (x.soft > 1 && x.soft === x.rounds) add(i, "Gentle soul", "Never pushed harder than Gentle"); });
  each("still", 1, "Living statue", "Stood still for a whole round", "Stood still for {n} whole rounds");
  top("bumps", 3, "Bumper car", "Bumped into others {n} times");
  const least = Math.min(...st.map(x => x.rounds)), first = st.map((x, i) => i).filter(i => st[i].rounds === least); if (s.phase === "over" && s.n > 2 && first.length === 1) add(first[0], "First to swim", "Tested the water in round {n}", { n: least });
  return out;
}
/* the result: everybody has the same Next button, and it presses itself once the slide has been shown */
const autoNext = s => s.phase === "bump" ? { key: "bump" + s.round, seat: null, action: { type: "next" }, after: SHOWN } : null;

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

const allSet = s => inPlay(s).every(i => s.plans[i]);
/* who the game is about: everyone with a character on the ice, or the players of a sudden death that is about to start */
const inPlay = s => s.sudden && !s.sudden.on ? s.sudden.seats : liveSeats(s);
const throwers = s => Array.from({ length: s.n }, (_, p) => p).filter(p => canThrow(s, p) && !s.idle[p]);
function goOn(s, events) {                  // from the result to the next round
  const before = s.last && s.last.surprise ? s.last.surprise.kind : null;
  s.round += 1; s.phase = "plan"; s.acks = Array(s.n).fill(false); if (s.sudden) startSudden(s); s.surprise = nextSurprise(s, before); events.push({ type: "round", round: s.round, radius: s.radius });
}
/* the server's clock ran out: whoever has not chosen stands still, and a player who is out and did not throw is not waited for again until they do */
function timeUp(s, events) {
  throwers(s).forEach(p => { s.idle[p] = true; }); liveSeats(s).forEach(p => { if (!s.plans[p]) s.plans[p] = []; }); resolveRound(s, events);
}
function deadline(s) {
  const time = { type: "time" };
  if (s.phase !== "plan") return null;
  return allSet(s) ? { key: "balls" + s.round, ms: BALLS, action: time } : { key: "choose" + s.round, ms: CHOOSE + (s.round === 1 ? FIRST : 0) + (s.sudden ? 0 : PER_BLOB * (s.each - 1)), action: time };
}

function act(state, p, action) {
  const s = clone(state), events = [];
  if (p === null && action && action.type === "time" && s.phase === "plan") { timeUp(s, events); return { state: s, events }; }
  if (p === null && action && action.type === "next") { if (s.phase !== "bump") throw new Error("There is no bump to watch right now."); goOn(s, events); return { state: s, events }; }
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("That is not a seat in this game.");
  if (!action || typeof action !== "object") throw new Error("Choose a push first.");
  if (s.phase === "over") throw new Error("The game is over.");
  if (action.type === "snow") {
    if (alive(s, p)) throw new Error("Only a player who is out throws snowballs.");
    if (s.mode !== "party") throw new Error("There are no snowballs in a Classic game.");
    if (!canThrow(s, p)) throw new Error("One snowball a round. Wait for the next round.");
    if (!isInt(action.spot) || action.spot < 0 || action.spot > 7) throw new Error("Pick one of the 8 places on the rim.");
    s.snow[p] = action.spot; s.idle[p] = false; events.push({ type: "locked", seat: p }); if (allSet(s) && !throwers(s).length) resolveRound(s, events);
    return { state: s, events };
  }
  if (!inPlay(s).includes(p)) throw new Error("You are out of this game. Watch the rest from the shore.");
  if (action.type === "plan") {
    if (s.phase !== "plan") throw new Error("Wait for the bump to finish before you plan the next push.");
    if (s.plans[p]) throw new Error("You already locked in your push this round.");
    s.plans[p] = readPlan(s, p, action);
    events.push({ type: "locked", seat: p });
    if (allSet(s) && !throwers(s).length) resolveRound(s, events);
  } else if (action.type === "next") {
    if (s.phase !== "bump") throw new Error("There is no bump to watch right now.");
    s.acks[p] = true;
    if (inPlay(s).every(i => s.acks[i])) goOn(s, events);
  } else throw new Error("Plan a push, or tap Next.");
  return { state: s, events };
}

const pt = b => ({ x: r2(b.x), y: r2(b.y), alive: !!b.alive });
const xy = q => q && [r2(q[0]), r2(q[1])];
const lastView = L => Object.assign({}, L, { start: L.start.map(pt), end: L.end.map(pt), frames: L.frames.map(f => f.map(xy)), balls: L.balls.map(b => Object.assign({}, b, { x: r2(b.x), y: r2(b.y) })),
  hits: L.hits.map(h => Object.assign({}, h, { v: r2(h.v), spin: r2(h.spin), pa: xy(h.pa), pb: xy(h.pb) }, h.seal ? { seal: xy(h.seal) } : null)) });
function view(s, p) {
  const me = isInt(p) && p >= 0 && p < s.n ? p : null;
  const v = { phase: s.phase, round: s.round, rounds: Sim.MAX_ROUNDS, radius: s.radius, map: s.map, mode: s.mode, each: s.each, cuts: s.cuts, surprise: s.phase === "plan" ? s.surprise : null, strong: s.strong, sudden: s.sudden ? s.sudden.seats : null, posts: Sim.postsFor(s.map, s.blobs.length, s.radius), me, names: s.names.slice(),
    blobs: s.blobs.map((b, i) => Object.assign({ blob: i, seat: i % s.n, num: Math.floor(i / s.n) + 1, outRound: s.outRound[i] }, pt(b))) };
  v.planned = s.phase === "plan" ? s.plans.map((q, i) => alive(s, i) ? !!q : s.snow[i] !== null) : s.phase === "bump" ? s.acks.slice() : Array(s.n).fill(false);
  v.mine = s.phase === "plan" && me !== null && s.plans[me] ? clone(s.plans[me]) : null;
  v.canThrow = me !== null && canThrow(s, me); v.thrown = s.phase === "plan" && me !== null ? s.snow[me] : null;
  if (s.last) v.last = lastView(s.last);
  if (s.phase === "over") { v.winner = s.winner; v.ranking = ranking(s); if (s.best) v.best = Object.assign({}, s.best, { last: lastView(s.best.last) }); }
  return v;
}

/* every single-character push. A player with a team may also send several in one plan (see readPlan). */
function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n || s.phase === "over") return [];
  if (canThrow(s, p)) return Array.from({ length: 8 }, (_, spot) => ({ type: "snow", spot }));
  if (!inPlay(s).includes(p)) return [];
  if (s.phase !== "plan") return s.acks[p] ? [] : [{ type: "next" }];
  if (s.plans[p]) return [];
  const out = [];
  mine(s, p).forEach(blob => { for (let dir = 0; dir < 16; dir++) for (let strength = 1; strength <= 3; strength++) out.push({ type: "plan", moves: [{ blob, dir, strength }] }); });
  return out;
}
function waitingOn(s) {
  if (s.phase === "over") return [];
  return s.phase === "plan" ? liveSeats(s).filter(i => !s.plans[i]).concat(throwers(s)).sort((a, b) => a - b) : inPlay(s).filter(i => !s.acks[i]);
}
function autoplay(s, p) {                   // someone who is away: their outermost character takes one step toward the safest ice
  if (canThrow(s, p)) return { type: "snow", spot: (p + 3 * s.round) % 8 };
  if (s.phase === "plan") {
    if (!alive(s, p) || s.plans[p]) return null;
    const far = mine(s, p).reduce((a, i) => Sim.depth(s.blobs[i], s.map) > Sim.depth(s.blobs[a], s.map) ? i : a);
    return { type: "plan", moves: [{ blob: far, dir: Sim.safest(s.blobs[far], s.sudden ? s.radius : Math.max(16, s.radius - Sim.SHRINK), s.map, Sim.cutsAfter(s.cuts, s.surprise)), strength: 1 }] };
  }
  return s.phase === "bump" ? { type: "next" } : null;
}
/* Best first. Players with someone on the ice (more characters is better), then whoever lost their last character later: by round, then slides before
   the melt, then the step of the fall (the melt takes the outermost first). Falling at exactly the same moment is a tie.
   After a sudden death, whoever stayed on the small floe nearest its middle is first. */
const later = (a, b) => { for (let k = 0; k < 3; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; };
const lastFall = (s, p) => s.blobs.map((_, i) => i).filter(i => i % s.n === p).map(i => s.outAt[i]).reduce((a, b) => !a ? b : !b || later(a, b) >= 0 ? a : b);
function ranking(s) {
  const cmp = later, on = s.sudden && s.sudden.on;
  const keys = Array.from({ length: s.n }, (_, p) => { const up = mine(s, p); return up.length ? [Infinity, on ? 1 : up.length, on ? -Math.round(Sim.depth(s.blobs[up[0]], "round")) : 0] : lastFall(s, p); });
  const order = keys.map((_, i) => i).sort((a, b) => cmp(keys[b], keys[a]) || a - b), groups = [];
  order.forEach(i => { const g = groups[groups.length - 1]; if (g && cmp(keys[g[0]], keys[i]) === 0) g.push(i); else groups.push([i]); });
  return groups;
}

/* ---------------- computer players ----------------
   A bot only sees view(state, seat), and reckons with the surprise of the round. Easy: mostly random. Medium: aims each character at the nearest rival and checks it would not slide off itself,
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
  const cuts = Sim.cutsAfter(v.cuts, v.surprise), more = { cuts: v.cuts, surprise: v.surprise, strong: v.strong };
  const R = Math.max(0, v.radius - (v.round >= Sim.MAX_ROUNDS || v.sudden ? 0 : Sim.SHRINK)), safe = b => Sim.inside(b, R, v.map, cuts);
  const homeward = b => v.map === "ring" || v.map === "twin" ? Sim.safest(b, R, v.map, cuts) : Sim.towardCentre(b), rnd = typeof rng === "function" ? rng : () => 0.5;
  const pl = plans => ({ type: "plan", moves: own.map(i => ({ blob: i, dir: plans[i].dir, strength: plans[i].strength })) });
  const run = plans => Sim.resolve(blobs, plans, v.radius, v.map, more).blobs;
  const target = blobs.map((_, i) => nearestRival(blobs, i, rnd));   // one choice per character for this decision
  if (v.canThrow) {                          // out of the game: Easy throws anywhere, the others where most rivals go under if everyone aims at their neighbour
    const all = blobs.map((b, i) => b.alive ? aimPlan(blobs, i, 2, target) : null), off = [0, 1, 2, 3, 4, 5, 6, 7].map(spot => level === "easy" ? 0 : Sim.resolve(blobs, all, v.radius, v.map, Object.assign({ snow: [{ seat: v.me, spot }] }, more)).blobs.filter((b, i) => blobs[i].alive && !safe(b)).length), top = Math.max(...off), good = off.map((k, i) => i).filter(i => off[i] === top);
    return { type: "snow", spot: good[Math.min(good.length - 1, Math.floor(rnd() * good.length))] };
  }
  const plans = blobs.map(() => null);
  if (level === "easy") {
    own.forEach(i => { plans[i] = rnd() < 0.35 ? { dir: homeward(blobs[i]), strength: 1 } : { dir: Math.floor(rnd() * 16), strength: 1 + Math.floor(rnd() * 2) }; });
    return pl(plans);
  }
  if (level === "medium") {
    own.forEach(i => {
      const home = { dir: homeward(blobs[i]), strength: 1 }, tries = [aimPlan(blobs, i, rnd() < 0.5 ? 3 : 2, target), aimPlan(blobs, i, 1, target), home];
      const fine = tries.map(p => {
        const still = run(blobs.map((_, k) => k === i ? p : null)), back = run(blobs.map((b, k) => k === i ? p : b.alive && b.seat !== v.me ? aimPlan(blobs, k, 2, target) : null));
        return { p, ok: safe(still[i]) && safe(back[i]), kills: still.some((b, k) => blobs[k].alive && blobs[k].seat !== v.me && !safe(b)) };
      }).filter(t => t.ok);
      const best = fine.find(t => t.kills) || fine[0]; plans[i] = best ? best.p : home;
    });
    return pl(plans);
  }
  // Hard weighs four guesses at what the rivals do; each guess draws its own targets, because nobody knows which of two equally near players a rival picks
  const guesses = [2, 3, 2, 3].map(st => { const at = blobs.map((_, i) => nearestRival(blobs, i, rnd)); return blobs.map((b, i) => b.alive && b.seat !== v.me ? aimPlan(blobs, i, st, at) : null); });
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

const E = { id: "bumpisland", minPlayers: 2, maxPlayers: MAX_SEATS, onlineOptions: ["each", "map", "mode"], deadline, autoNext, awards, botLevels: BOT_LEVELS, botDecide, newGame, view, actions, act, isOver: s => s.phase === "over", waitingOn, autoplay, ranking };
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : this);
