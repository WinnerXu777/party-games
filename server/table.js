"use strict";
/* What happens around a game in a room: who the table is waiting for, rounds that move on by themselves, the ending, playing again,
   late guests who watch, and reactions. The games know nothing about most of this; the hooks an engine may export are described in
   docs/game-contract.md ("Room extras") and all of them are optional:

     hideWaiting(state) -> boolean               true while the list of people being waited for would give a secret away
     autoNext(state) -> null | { key, seat, action, after }      a "Next" button that everybody can press and that presses itself after 8 seconds
     awards(state) -> [{ seat, title, detail, vars }]            for the shared ending (platform/finish.js)
     used(state) -> [numbers]                    which questions this game used up, so the next one can avoid them (platform/seen.js)

   server.js calls: init() once; armNext() and clearNext() beside its round clock; view() in the snapshot; and the handlers below from its API table. */
const Finish = require("../platform/finish.js"), Seen = require("../platform/seen.js");

const NEXT_MS = +process.env.NEXT_MS || 8000;              // how long the ring round the Next button takes to fill
const WAIT_MS = +process.env.NEXT_WAIT_MS || 60000;        // someone tapped "Wait" and then forgot: the ring starts again after this long
const REACT_MS = 1000, NUDGE_MS = 5000, MAX_WATCHERS = 12, WATCHER_GONE_MS = 60000;
const REACTIONS = ["laugh", "wow", "clap", "noway", "sweat", "heart"];

let ctx = null;
function init(c) { ctx = c; }

/* ---------- who is the table waiting for? ----------
   Seat numbers only. Two games are listed here because their own engines do not say it yet; an engine's own hideWaiting() wins. */
const HIDE = { wolf: s => s.phase === "night", missions: s => s.phase === "mission" };
function waiting(room) {
  const E = room.engine;
  if (room.status !== "playing" || !E || !E.waitingOn) return null;
  const hide = E.hideWaiting || HIDE[E.id];
  try {
    if (hide && hide(room.state)) return null;
    if (room.next) return [];                              // the round moves on by itself: nobody is holding it up
    return E.waitingOn(room.state).filter(s => room.players[s]);
  } catch (e) { console.error("waitingOn failed:", E.id, e.message); return null; }
}
function nudgeRoom(code, b) {
  const room = ctx.getRoom(code), seat = ctx.seatOf(room, b.token), to = b.seat | 0;
  if (seat !== room.host) ctx.bad("Only the host can nudge a player.", 403);
  const p = room.players[to];
  if (!p || p.bot || to === seat || !(waiting(room) || []).includes(to)) ctx.bad("Nobody is waiting for that player.");
  const t = ctx.now(); if (t - (p.nudged || 0) < NUDGE_MS) ctx.bad("Give them a few seconds first.");
  p.nudged = t; tell(p, "nudge", { from: room.players[seat].name });
  return { ok: true };
}
function tell(p, event, data) { p.streams.forEach(res => { try { ctx.send(res, event, data); } catch (e) {} }); }

/* ---------- rounds that move on by themselves ----------
   While an engine's autoNext() gives something, the server presses that button: when every person who is here has tapped it, or when the ring has filled.
   Anyone can stop the ring once by tapping "Wait"; it starts again when they tap Next. */
const here = room => room.players.filter(p => !p.bot && !p.left && p.streams.size > 0);
function clearNext(room) { if (room.next) { clearTimeout(room.next.timer); room.next = null; } }
function armNext(room) {
  const E = room.engine; let d = null;
  if (room.status === "playing" && E && typeof E.autoNext === "function") { try { d = E.autoNext(room.state); } catch (e) { console.error("autoNext failed:", E.id, e.message); } }
  if (!d || !d.action) return clearNext(room);
  const key = String(d.key);
  if (room.next && room.next.key === key) return;
  clearNext(room);
  const lead = process.env.NEXT_MS ? 0 : Math.max(0, Math.min(30000, +d.after || 0));
  room.next = { key, seat: d.seat == null ? null : d.seat, action: d.action, at: 0, timer: null, taps: new Set(), holds: new Set(), waited: new Set() };
  ring(room, lead + NEXT_MS);
}
function ring(room, ms) {
  const x = room.next; clearTimeout(x.timer); x.at = ctx.now() + ms;
  x.timer = setTimeout(() => { if (room.next === x) goNext(room); }, ms); if (x.timer.unref) x.timer.unref();
}
function goNext(room) {
  const x = room.next; clearNext(room);
  if (ctx.rooms.get(room.code) !== room || room.status !== "playing") return;
  try { ctx.applyAct(room, x.seat, x.action); }
  catch (e) { console.error("autoNext action failed:", room.engine.id, e.message); ctx.broadcast(room); }
}
const isNext = (room, action) => !!(room.next && action && action.type === room.next.action.type);
function checkNext(room) {                                 // everyone who is here has tapped it
  const x = room.next; if (!x) return false;
  const hs = here(room); if (!hs.length || !hs.every(p => x.taps.has(p.id))) return false;
  goNext(room); return true;
}
function nextRoom(code, b) {
  const room = ctx.getRoom(code), seat = ctx.seatOf(room, b.token), x = room.next, id = room.players[seat].id;
  if (!x) return { ok: true };                             // two people tapped at the same moment: the round has already moved on
  if (b.key != null && String(b.key) !== x.key) return { ok: true };
  if (b.wait) {
    if (x.waited.has(id)) ctx.bad("You can stop the clock once in each round.");
    x.waited.add(id); x.holds.add(id); x.taps.delete(id); ring(room, WAIT_MS + NEXT_MS);
  } else {
    x.taps.add(id);
    if (x.holds.delete(id) && !x.holds.size) ring(room, NEXT_MS);
  }
  ctx.bump(room);
  if (!checkNext(room)) ctx.broadcast(room);
  return { ok: true };
}
function nextView(room, p) {
  const x = room.next; if (!x) return null;
  const hs = here(room), msLeft = Math.max(0, x.at - ctx.now());
  return { key: x.key, ms: NEXT_MS, msLeft, held: x.holds.size > 0 && msLeft > NEXT_MS, taps: hs.filter(q => x.taps.has(q.id)).length, need: hs.length, mine: !!p && x.taps.has(p.id), canWait: !!p && !x.waited.has(p.id) };
}

/* ---------- the ending ---------- */
function finish(room, groups) {                            // called once, when the engine says the game is over
  const E = room.engine, n = room.players.length, get = (name, no) => { try { return typeof E[name] === "function" ? E[name](room.state) : no; } catch (e) { console.error(name + " failed:", E.id, e.message); return no; } };
  room.ready = new Set();
  room.result = { ranking: groups, awards: Finish.pickAwards(get("awards", []), n), used: Seen.clean(get("used", [])) };
}
function readyRoom(code, b) {                              // a guest's "I'm in" on the ending
  const room = ctx.getRoom(code), seat = ctx.seatOf(room, b.token);
  if (room.status !== "over") ctx.bad("The game is not over yet.");
  const id = room.players[seat].id; if (b.off) room.ready.delete(id); else room.ready.add(id);
  ctx.bump(room); ctx.broadcast(room);
  return { ok: true };
}

/* ---------- late guests ----------
   Someone who arrives during a game watches it (the engine's public view, never a player's) and gets a seat when the next one is set up. */
const watcherOf = (room, tok) => (typeof tok === "string" && room.watchers.find(w => w.token === tok)) || null;
const watchersView = room => room.watchers.map(w => ({ id: w.id, name: w.name, look: w.look }));
function addWatcher(room, p) {
  if (room.watchers.length >= MAX_WATCHERS) ctx.bad("That room is full.");
  room.watchers.push(p); ctx.bump(room); ctx.broadcast(room);
  return { code: room.code, token: p.token, seat: null, watching: true };
}
function seatWatchers(room, max) {                         // first come, first seated, as far as there are chairs
  while (room.watchers.length && room.players.length < max) room.players.push(room.watchers.shift());
}
function dropWatcher(room, w) {
  room.watchers = room.watchers.filter(x => x !== w); w.streams.forEach(res => { try { res.end(); } catch (e) {} });
  ctx.bump(room); ctx.broadcast(room);
}
function sweep(room, t) { room.watchers.filter(w => !w.streams.size && t - w.lastSeen > WATCHER_GONE_MS).forEach(w => dropWatcher(room, w)); }

/* ---------- reactions ---------- */
function reactRoom(code, b) {
  const room = ctx.getRoom(code), w = watcherOf(room, b.token), seat = w ? null : ctx.seatOf(room, b.token), p = w || room.players[seat];
  if (!REACTIONS.includes(b.kind)) ctx.bad("Pick one of the stickers.");
  const t = ctx.now(); if (t - (p.reacted || 0) < REACT_MS) return { ok: true, dropped: true };       // at most one a second; the extra ones simply vanish
  p.reacted = t;
  const msg = { seat, name: p.name, look: p.look, kind: b.kind };
  room.players.concat(room.watchers).forEach(q => tell(q, "react", msg));
  return { ok: true };
}

/* What the snapshot carries about all this. p is the player or watcher it is for. */
function view(room, p, seat) {
  const over = room.status === "over";
  return {
    game: room.games || 0, watching: seat == null, watchers: watchersView(room), waiting: waiting(room), next: nextView(room, p),
    result: over && room.result ? room.result : null,
    ready: over ? room.players.map((q, i) => (room.ready && room.ready.has(q.id) ? i : -1)).filter(i => i >= 0) : null
  };
}

module.exports = { init, waiting, nudgeRoom, armNext, clearNext, checkNext, isNext, nextRoom, finish, readyRoom, watcherOf, addWatcher, seatWatchers, dropWatcher, sweep, reactRoom, view, REACTIONS, MAX_WATCHERS };
