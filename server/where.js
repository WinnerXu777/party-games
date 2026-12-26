"use strict";
/* Where people stand, for games in which everybody walks through the same place (games/toomany). Not part of the game's state: it changes several
   times a second, nobody needs its history, and a lost message does not matter because the next one replaces it.

   A game takes part when its engine has `where: { ms, copy?, tick?, shows?, extra? }`:
     copy(state, world, dt, rng) -> { x, y, a, r: [per seat], lit } | null     one more figure that is nobody's phone
     tick(state, world, dt)      -> action | null                              something that happened because people stand somewhere; played as seat null
     shows(state, world, seat, other) -> boolean                               whether this phone is told where that other player stands. Without it: always
     extra(state, world, seat)   -> plain JSON | null                          whatever else this phone may see just now (sent as `e`)
   world = { t, pos: [{ x, y, a, r, h?, s? } | null], trail: [[{ t, x, y }]], g, mem }. The functions may keep what they need in world.mem.

     POST /api/rooms/:code/where { token, x, y, a, r, h?, s? }     your own position (metres), the way you look (radians), lantern held up (0 or 1), half the width of your view (radians), s: 1 while the hand trembles
     the stream event `where` { t, f: [[seat, x, y, a, r], ...], g: [x, y, a, r, lit] | null, e? }     everybody else, every `ms` while something moves

   server.js calls: init() once; attach() when a game starts; stamp() inside applyAct; known() and handle() for the endpoint. */
const BUCKET_MAX = 40, BUCKET_PER_MS = 8 / 1000;            // a phone sends 4 a second, and at once when the lantern goes up or down
const TRAIL_MS = 90000, STEP = 0.12, LIMIT = 200, QUIET_MS = 2000;
let ctx = null;
const init = c => { ctx = c; };
const r2 = v => Math.round(v * 100) / 100;

function attach(room) {
  const E = room.engine; if (!E || !E.where) return null;
  const n = room.players.length, w = { world: { t: ctx.now(), pos: Array(n).fill(null), trail: Array.from({ length: n }, () => []), g: null, mem: {} }, buckets: new Map(), sent: [], timer: null };
  w.timer = setInterval(() => beat(room, w), E.where.ms || 250); if (w.timer.unref) w.timer.unref();
  return w;
}
const live = (room, w) => ctx.rooms.get(room.code) === room && room.where === w && room.status === "playing";

function beat(room, w) {
  if (!live(room, w)) { clearInterval(w.timer); return; }
  const E = room.engine, W = w.world, t = ctx.now(), dt = Math.min(1000, t - W.t); W.t = t;
  room.players.forEach((p, i) => { if (!p.streams.size || p.left) W.pos[i] = null; });
  W.trail.forEach(tr => { while (tr.length && tr[0].t < t - TRAIL_MS) tr.shift(); });
  try { W.g = E.where.copy ? E.where.copy(room.state, W, dt, ctx.rng) : null; } catch (e) { console.error("where.copy failed:", E.id, e.message); W.g = null; }
  let a = null; try { a = E.where.tick ? E.where.tick(room.state, W, dt) : null; } catch (e) { console.error("where.tick failed:", E.id, e.message); }
  if (a) { try { ctx.applyAct(room, null, a); } catch (e) { console.error("where.tick action failed:", E.id, e.message); } }
  const all = W.pos.map((q, i) => q && [i, r2(q.x), r2(q.y), r2(q.a), q.r ? 1 : 0]), g = W.g;
  room.players.concat(room.watchers).forEach((p, i) => {
    if (!p.streams.size) return;
    const seat = i < room.players.length ? i : null, f = all.filter((q, j) => q && j !== seat && (seat === null || !E.where.shows || E.where.shows(room.state, W, seat, j))), c = g ? [r2(g.x), r2(g.y), r2(g.a), seat !== null && g.r && g.r[seat] ? 1 : 0, g.lit ? 1 : 0] : null;
    let e = null; if (E.where.extra && seat !== null) try { e = E.where.extra(room.state, W, seat); } catch (x) { console.error("where.extra failed:", E.id, x.message); }
    const key = JSON.stringify([f, c, e]), old = w.sent[i]; if (old && old.key === key && t - old.t < QUIET_MS) return;
    w.sent[i] = { key, t }; p.streams.forEach(res => { try { ctx.send(res, "where", e ? { t, f, g: c, e } : { t, f, g: c }); } catch (e) {} });
  });
}
/* Every action gets everybody's position and the time from here; whatever a phone says about them is thrown away. */
function stamp(room, action) {
  if (!room.where || !action || typeof action !== "object" || Array.isArray(action)) return action;
  return Object.assign({}, action, { at: room.where.world.pos.map(q => q && { x: q.x, y: q.y, a: q.a, r: q.r }), clock: ctx.now() });
}
function known(code, tok) { const room = ctx.rooms.get(String(code || "").toUpperCase()); return !!(room && room.where && typeof tok === "string" && room.players.some(p => p.token === tok)); }
function handle(code, b) {
  const room = ctx.getRoom(code), seat = ctx.seatOf(room, b.token), w = room.where; if (!w || room.status !== "playing") return { ok: false };
  const t = ctx.now(), k = w.buckets.get(b.token) || { n: BUCKET_MAX, t }; k.n = Math.min(BUCKET_MAX, k.n + (t - k.t) * BUCKET_PER_MS); k.t = t; w.buckets.set(b.token, k);
  if (k.n < 1) throw new ctx.HttpError(429, "Slow down a little."); k.n -= 1;
  const x = Number(b.x), y = Number(b.y), a = Number(b.a); if (![x, y, a].every(v => Number.isFinite(v) && Math.abs(v) <= LIMIT)) ctx.bad("That is not a place in this house.");
  const old = w.world.pos[seat], tr = w.world.trail[seat], last = tr[tr.length - 1]; w.world.pos[seat] = { x, y, a, r: !!b.r }; if (b.s) w.world.pos[seat].s = true; const h = Number(b.h); if (h > 0) w.world.pos[seat].h = Math.max(0.3, Math.min(1, h));
  if (!old || !last || Math.hypot(last.x - x, last.y - y) > STEP) tr.push({ t, x, y });
  return { ok: true };
}
module.exports = { init, attach, stamp, known, handle, BUCKET_MAX };
