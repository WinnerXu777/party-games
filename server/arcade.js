"use strict";
/* Real-time race layer ("arcade" games). Design and measurements: docs/arcade-contract.md.

   A race game (an engine with an `arcade` descriptor, e.g. games/glowpath) is played by every phone at the same time on a course made from one
   seed. The engine stays pure and turn-shaped (ready, then running, then over) and verifies each phone's INPUT LOG by replaying it through the
   same sim.js the phone ran. This module is the part of the game that needs a clock and timers, which engines may not have:

     - it stamps every action with `t`, the milliseconds since the race started (a phone's own `t` is thrown away), so the engine can refuse
       progress that is ahead of the clock;
     - when the last phone is ready it sets `startAt` (server clock) a few seconds ahead, so every phone counts down to the same moment;
     - it plays the computer players over the race clock: the engine's botDecide plans a whole run, and this module hands it out in pieces;
     - it ends the race at startAt + race length + a grace period for phones that dropped (they keep the progress verified so far);
     - it serves POST /api/rooms/:code/arcade?token=...  { sync, tick }: clock samples and batched progress, with its OWN per-token limit
       instead of the 120 requests a minute per address that friends on one Wi-Fi would share.

   server.js calls: init() once; attach() when a game starts; stamp() and after() inside applyAct; drivesBots() inside pumpBots;
   publicView() in the snapshot; known() and handle() for the endpoint. Nothing else in server.js knows about races. */

let ctx = null;
const BUCKET_MAX = 30, BUCKET_PER_MS = 3 / 1000;         // a phone may send a burst of 30, then 3 requests a second (180 a minute); a half-second race feed needs 2

function init(c) { ctx = c; }

function attach(room) {
  const E = room.engine;
  if (!E || !E.arcade) return null;
  const cfg = Object.assign({ fps: 60, countdownMs: 4000, graceMs: 12000, tickMs: 1000 }, E.arcade);
  if (process.env.ARCADE_COUNTDOWN_MS != null) cfg.countdownMs = +process.env.ARCADE_COUNTDOWN_MS;      // tests shorten the countdown, the grace period and the bot feed interval
  if (process.env.ARCADE_GRACE_MS != null) cfg.graceMs = +process.env.ARCADE_GRACE_MS;
  if (process.env.ARCADE_TICK_MS != null) cfg.tickMs = +process.env.ARCADE_TICK_MS;
  return { cfg, startAt: null, bots: {}, buckets: new Map(), endTimer: null, feedTimer: null, settling: false };
}

/* Called for every action before the engine sees it. The clock is the server's: whatever `t` a phone sent is replaced. `opts.trusted` is for the
   server's own actions (computer players flushed at the end), which are not held to the race clock. */
function stamp(room, action, opts) {
  const arc = room.arcade;
  if (!arc || !action || typeof action !== "object" || Array.isArray(action)) return action;
  const a = Object.assign({}, action); delete a.t;
  if (arc.startAt != null && !(opts && opts.trusted)) a.t = ctx.now() - arc.startAt;
  return a;
}

/* Called after the engine accepted an action. Returns true when something happened that every phone should hear about at once
   (race started, someone finished, race over); plain progress ticks stay quiet, because the reply to each tick already carries the standings. */
function after(room, events) {
  const arc = room.arcade; let loud = false;
  for (const e of events || []) {
    if (e.type === "started") { startRace(room, arc); loud = true; }
    else if (e.type === "finished" || e.type === "over") loud = true;
  }
  if (room.status === "playing" && arc.startAt != null) settle(room, arc);
  if (room.status !== "playing") stop(arc);
  return loud;
}

function stop(arc) { clearTimeout(arc.endTimer); clearInterval(arc.feedTimer); arc.endTimer = arc.feedTimer = null; }
const live = (room, arc) => ctx.rooms.get(room.code) === room && room.arcade === arc && room.status === "playing";
const drivesBots = room => !!(room.arcade && room.arcade.startAt != null);
const raceFrames = room => room.engine.view(room.state, null).frames;

function startRace(room, arc) {
  const E = room.engine, cfg = arc.cfg;
  arc.startAt = ctx.now() + cfg.countdownMs;
  room.players.forEach((p, seat) => {                       // plan every computer player's whole run now, from what a phone also knows
    if (!p.bot) return;
    try { const a = E.botDecide(E.view(room.state, seat), p.bot, (room.botMem[seat] = room.botMem[seat] || {}), ctx.rng); if (a && a.type === "tick") arc.bots[seat] = { plan: a, sent: a.from || 0, done: false }; }
    catch (e) { console.error("arcade bot failed:", E.id, p.bot, e.message); }
  });
  const ms = cfg.countdownMs + Math.round(raceFrames(room) * 1000 / cfg.fps) + cfg.graceMs;
  arc.endTimer = setTimeout(() => { if (live(room, arc)) { try { ctx.applyAct(room, null, { type: "end" }, { trusted: true }); } catch (e) { console.error("arcade end failed:", e.message); } } }, ms);
  arc.feedTimer = setInterval(() => feedBots(room, arc), cfg.tickMs);
  [arc.endTimer, arc.feedTimer].forEach(t => t && t.unref && t.unref());
}

/* Hand each computer player the part of its planned run that the race clock has reached. */
function feedBots(room, arc, all) {
  if (!live(room, arc) || arc.startAt == null) return stop(arc);
  const elapsed = all ? Infinity : Math.floor((ctx.now() - arc.startAt) * arc.cfg.fps / 1000);
  for (const seat of Object.keys(arc.bots).map(Number)) {
    const b = arc.bots[seat]; if (b.done || !live(room, arc)) continue;
    const target = Math.min(elapsed, b.plan.upTo);
    if (target <= b.sent) continue;
    const log = b.plan.log.filter(e => e[0] >= b.sent && e[0] < target), from = b.sent;
    b.sent = target; if (target >= b.plan.upTo) b.done = true;
    try { ctx.applyAct(room, seat, { type: "tick", from, upTo: target, log }, { quiet: true, trusted: !!all }); } catch (e) { b.done = true; console.error("arcade bot tick failed:", e.message); }
  }
}

/* When nobody the game is still waiting for is a person who might yet report (everyone else finished, left, or is a computer),
   there is nothing to wait for: finish the computer players and end the race now. Someone who only lost their connection is still waited
   for, until the race clock runs out. */
function settle(room, arc) {
  if (arc.settling) return;
  const E = room.engine, waiting = E.waitingOn(room.state);
  if (waiting.some(s => room.players[s] && !room.players[s].bot && !room.players[s].left)) return;
  arc.settling = true;
  try {
    feedBots(room, arc, true);
    if (room.status === "playing") ctx.applyAct(room, null, { type: "end" }, { trusted: true });
  } catch (e) { console.error("arcade settle failed:", e.message); }
  finally { arc.settling = false; }
}

function publicView(room) {
  const arc = room.arcade; if (!arc) return undefined;
  return { startAt: arc.startAt, now: ctx.now(), fps: arc.cfg.fps, tickMs: arc.cfg.tickMs, countdownMs: arc.cfg.countdownMs, graceMs: arc.cfg.graceMs };
}

/* ---- the endpoint ---- */
function known(code, tok) {
  const room = ctx.rooms.get(String(code || "").toUpperCase());
  return !!(room && room.arcade && typeof tok === "string" && room.players.some(p => p.token === tok));
}
function allow(arc, tok) {
  const t = ctx.now(), b = arc.buckets.get(tok) || { n: BUCKET_MAX, t };
  b.n = Math.min(BUCKET_MAX, b.n + (t - b.t) * BUCKET_PER_MS); b.t = t;
  const ok = b.n >= 1; if (ok) b.n -= 1;
  arc.buckets.set(tok, b); return ok;
}
/* body: { sync: true } and/or { tick: { from, upTo, log } }. The reply always has the server clock (`now`, for the phone's offset estimate),
   `startAt`, how far the server has verified you (`acked`: resend your moves from there) and everyone's standings. */
function handle(code, b) {
  const room = ctx.getRoom(code), seat = ctx.seatOf(room, b.token), arc = room.arcade;
  if (!arc) ctx.bad("This game is not a live race.");
  if (!allow(arc, b.token)) throw new ctx.HttpError(429, "Slow down a little. Progress is sent about once a second.");
  const out = { ok: true, now: ctx.now(), startAt: arc.startAt };
  if (b.tick && typeof b.tick === "object" && room.status === "playing") {
    if (room.players[seat].left) ctx.bad("You left this game.", 403);
    try { ctx.applyAct(room, seat, { type: "tick", from: b.tick.from, upTo: b.tick.upTo, log: b.tick.log }, { quiet: true }); }
    catch (e) { out.ok = false; out.error = e.message; }
  }
  out.status = room.status;
  if (room.state) { const v = room.engine.view(room.state, seat); out.phase = v.phase; out.acked = v.mine ? v.mine.f : 0; out.runners = v.runners; if (v.phase === "over") { out.ranking = v.ranking; out.scores = v.scores; } }
  return out;
}

module.exports = { init, attach, stamp, after, drivesBots, publicView, known, handle, BUCKET_MAX, BUCKET_PER_MS };
