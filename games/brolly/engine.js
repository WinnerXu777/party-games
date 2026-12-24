/* Brolly Dash: rules engine for a real-time race that every phone runs at the same time. Contract: games/brolly/BRIEF.md and docs/arcade-contract.md.
   Pure functions: no DOM, no Math.random, no Date.now. The engine never trusts a result: a phone sends the INPUTS it pressed
   ({type:"tick", from, upTo, log:[[frame, code], ...]}) and the engine replays them through the same sim.js the phone ran, so the
   seconds, coins and raincoats it ranks are the ones the replay produced. The server (server/arcade.js) stamps action.t = milliseconds since
   the race started, which is how the engine knows a phone cannot be ahead of the clock without ever reading a clock itself.
   Also works with no server: pass-the-phone sends the same ticks without t, one player after another. */
(function (root) {
"use strict";
const Sim = root.BrollySim || (typeof require === "function" ? require("./sim.js") : null);
if (!Sim) throw new Error("Brolly Dash needs sim.js");

const SLACK_FRAMES = 45;                 // a phone's clock may run this far ahead of the server's (0.75 s)
const MAX_LOG = 1500;                    // inputs in one tick
const MAX_SEATS = 8;

const clone = o => JSON.parse(JSON.stringify(o));
const isInt = x => typeof x === "number" && Number.isInteger(x);
const lengthOf = o => Math.max(5, Math.min(90, Math.floor(+(o && o.length) || 60)));

function newGame(config, rng) {
  const n = Math.max(1, Math.min(MAX_SEATS, (config.players | 0) || 1));
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const length = lengthOf(config.options), frames = length * Sim.FPS;
  const seed = Math.floor((typeof rng === "function" ? rng() : 0.5) * 4294967296) >>> 0;
  return { n, names, options: { length }, frames, seed, phase: "ready", ready: Array(n).fill(false), runs: Array.from({ length: n }, () => Sim.startRun(frames)), done: Array(n).fill(false), dnf: Array(n).fill(false) };
}

const finalScore = (s, i) => Sim.score(s.runs[i]);
function runner(s, i) {
  const r = s.runs[i];
  return { seat: i, name: s.names[i], secs: Math.floor(r.f / Sim.FPS), score: finalScore(s, i), coins: r.coins, cats: r.cats || 0, lives: r.lives, hits: r.hits, f: r.f, x: Math.round(r.u * 100) / 100, done: s.done[i], dnf: s.dnf[i], out: r.end === 2 };
}

function ranking(s) {                    // best score first; equal scores share a place
  const order = s.runs.map((_, i) => i).sort((a, b) => finalScore(s, b) - finalScore(s, a) || a - b);
  const groups = [];
  order.forEach(i => { const last = groups[groups.length - 1]; if (last && finalScore(s, last[0]) === finalScore(s, i)) last.push(i); else groups.push([i]); });
  return groups;
}

function view(s, p) {
  const seat = isInt(p) && p >= 0 && p < s.n ? p : null;
  const v = {
    id: "brolly", phase: s.phase, me: seat, n: s.n, names: s.names.slice(), fps: Sim.FPS, frames: s.frames, length: s.options.length,
    seed: s.phase === "ready" ? null : s.seed,           // the schedule stays secret until the race is on
    ready: s.ready.slice(), runners: s.runs.map((_, i) => runner(s, i)), mine: null
  };
  if (seat != null && s.phase !== "ready") v.mine = clone(s.runs[seat]);        // where the server has verified you to be: a reloaded phone can carry on from here
  if (s.phase === "over") { v.ranking = ranking(s); v.scores = s.runs.map((_, i) => finalScore(s, i)); }
  return v;
}

function actions(s, p) {
  if (!isInt(p) || p < 0 || p >= s.n) return [];
  if (s.phase === "ready") return s.ready[p] ? [] : [{ type: "ready" }];
  if (s.phase === "running" && !s.done[p]) { const f = s.runs[p].f; return [{ type: "tick", from: f, upTo: Math.min(s.frames, f + 60), log: [] }]; }
  return [];
}
function waitingOn(s) {
  if (s.phase === "ready") return s.ready.map((r, i) => (r ? -1 : i)).filter(i => i >= 0);
  if (s.phase === "running") return s.done.map((d, i) => (d ? -1 : i)).filter(i => i >= 0);
  return [];
}
const autoplay = (s, seat) => (s.phase === "ready" ? { type: "ready" } : s.phase === "running" && s.runs[seat] ? { type: "tick", from: s.runs[seat].f, upTo: s.runs[seat].f, log: [] } : null);   // a missing phone: ready for it, then a tick that changes nothing (the race ends by the clock)

function checkLog(log, upTo) {
  if (!Array.isArray(log)) throw new Error("Your phone sent its moves in a way the game cannot read.");
  if (log.length > MAX_LOG) throw new Error("Too many moves in one message.");
  let prev = -1, same = 0; const out = [];
  for (const e of log) {
    if (!Array.isArray(e) || !isInt(e[0]) || !isInt(e[1]) || e[0] < 0 || !(e[1] === Sim.CODE.SHIELD || (e[1] >= Sim.CODE.MOVE && e[1] < Sim.CODE.MOVE + Sim.POSITIONS))) throw new Error("Your phone sent a move the game cannot read.");
    if (e[0] < prev) throw new Error("Your phone sent its moves out of order.");
    same = e[0] === prev ? same + 1 : 1; prev = e[0];
    if (same > 3) throw new Error("Too many moves in one instant.");
    if (e[0] < upTo) out.push(e);
  }
  return out;
}

function act(state, p, a, rng) {
  if (!a || typeof a !== "object") throw new Error("Choose a move.");
  if (state.phase === "over") throw new Error("The race is over.");
  const s = Object.assign({}, state, { ready: state.ready.slice(), runs: state.runs.slice(), done: state.done.slice(), dnf: state.dnf.slice() }), events = [];
  if (a.type === "end") {                                  // only the server's clock may end a race early (p is null for it)
    if (p !== null) throw new Error("Only the race clock can end the race.");
    if (s.phase === "ready") { s.ready = s.ready.map(() => true); s.phase = "running"; }
    s.done.forEach((d, i) => { if (!d) { s.done[i] = true; s.dnf[i] = s.runs[i].end === 0; events.push({ type: "finished", seat: i, score: finalScore(s, i), dnf: s.dnf[i] }); } });
    s.phase = "over"; events.push({ type: "over" }); return { state: s, events };
  }
  if (!isInt(p) || p < 0 || p >= s.n) throw new Error("You are not in this race.");
  if (a.type === "ready") {
    if (s.phase !== "ready") return { state: s, events };           // late or repeated: nothing to do
    s.ready[p] = true;
    if (s.ready.every(Boolean)) { s.phase = "running"; events.push({ type: "started" }); }
    return { state: s, events };
  }
  if (a.type !== "tick") throw new Error("That is not a move in this game.");
  if (s.phase !== "running") throw new Error("The race has not started yet.");
  if (s.done[p]) return { state: s, events };                       // a repeated message after your run ended
  const run0 = s.runs[p], from = a.from, upTo0 = a.upTo;
  if (!isInt(from) || !isInt(upTo0) || from < 0 || upTo0 < 0) throw new Error("Your phone sent its progress in a way the game cannot read.");
  if (from > run0.f) throw new Error("Some of your earlier moves did not arrive. Your phone will send them again.");
  let upTo = Math.min(upTo0, s.frames);
  if (typeof a.t === "number" && isFinite(a.t)) upTo = Math.min(upTo, Math.floor(a.t * Sim.FPS / 1000) + SLACK_FRAMES);    // nobody can be ahead of the race clock
  const log = checkLog(a.log === undefined ? [] : a.log, upTo);
  if (upTo <= run0.f) return { state: s, events };                 // nothing new (a retransmission, or the clock has not got there yet)
  const run = clone(run0);
  Sim.advance(run, Sim.makeCourse(s.seed), log, upTo);
  s.runs[p] = run;
  if (run.end) {
    s.done[p] = true; events.push({ type: "finished", seat: p, score: Sim.score(run), dnf: false });
    if (s.done.every(Boolean)) { s.phase = "over"; events.push({ type: "over" }); }
  } else events.push({ type: "progress", seat: p });
  return { state: s, events };
}

const isOver = s => s.phase === "over";

/* Computer players. A bot sees only its own view (the seed and where it has been verified to be, which is exactly what a phone knows) and plays
   its whole run at once: the server hands it out over the race clock (server/arcade.js), so a computer's progress on the strip is paced like a person's. */
function botDecide(v, level, mem, rng) {
  if (v.phase === "ready") return { type: "ready" };
  const c = Sim.makeCourse(v.seed), r = Sim.botRun(c, level, rng, v.frames, v.mine);
  return { type: "tick", from: v.mine.f, upTo: r.run.f, log: r.log };
}

/* Small prizes for the ending (docs/game-contract.md, "Room extras"), best first, from what each run really did. Someone who never got going gets none. */
function awards(s) {
  const out = [], runs = s.runs, ran = i => runs[i].f > 5 * Sim.FPS;
  const most = (f, least, title, detail) => { const v = runs.map((r, i) => ran(i) ? f(r) || 0 : 0), m = Math.max(...v); if (m >= least) v.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: m } }); }); };
  const each = (ok, title, detail) => runs.forEach((r, i) => { if (ran(i) && ok(r)) out.push({ seat: i, title, detail, vars: {} }); });
  each(r => r.end === 1 && !r.hits, "Dry as a bone", "Nothing got past the umbrella");
  most(r => r.cats, 1, "Kitten rescuer", "Kittens caught: {n}");
  most(r => r.loot, 2, "Window shopper", "Emptied {n} attic windows");
  most(r => r.coins, 5, "Coin catcher", "Collected {n} coins");
  most(r => r.blocked, 2, "Good shield", "Blocked {n} things with the open umbrella");
  each(r => r.end === 1 && r.lives === 1, "The last raincoat", "Made it to the end in one raincoat");
  most(r => r.hits, 2, "Rain magnet", "Got soaked {n} times");
  return out;
}

const E = {
  id: "brolly", minPlayers: 1, maxPlayers: MAX_SEATS, onlineOptions: ["length"], botLevels: ["easy", "medium", "hard"],
  /* told to server/arcade.js: this game is a real-time race (see docs/arcade-contract.md) */
  arcade: { fps: Sim.FPS, countdownMs: 4000, graceMs: 12000, tickMs: 1000 },
  newGame, view, actions, act, isOver, waitingOn, autoplay, ranking, awards, botDecide
};
if (typeof module !== "undefined" && module.exports) module.exports = E;
root.GameEngine = E;
})(typeof window !== "undefined" ? window : globalThis);
