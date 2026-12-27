#!/usr/bin/env node
/* Party Games room server: lets friends play the same game from their own phones.

   Zero dependencies (Node 18+). Run:  node server/server.js            (PORT, ALLOWED_ORIGIN, NOINDEX=1, LOG_REQUESTS=1, CLOSED_GAMES, OPEN_CHECK=1, AUTO_CLOSE=1 optional)
   It does two jobs, so one small host is enough:
     1. a JSON + Server-Sent-Events API under /api  (rooms, seats, moves)
     2. serves the static site from the repo root   (so http://localhost:8787 is the whole thing)
   The static site can also stay on Vercel: set window.PARTY_SERVER in platform/config.js to this server's URL.

   The server is authoritative. It loads each game's pure rules engine (games/<id>/engine.js), keeps the real state
   in memory, and sends every player ONLY engine.view(state, seat), so hidden information never leaves the server.

   API (all JSON; `token` is the secret a player gets when they create or join):
     GET  /api/health                      -> { ok, games: [ids with an engine] }
     POST /api/rooms        { name, look?, gameId? }    -> { code, token, seat }     a room is a group of friends; the game is optional here
     POST /api/rooms/:code/select { token, gameId }     host only, lobby only: pick (or change) the game
     POST /api/rooms/:code/join   { name, look? }       -> { code, token, seat }
     POST /api/rooms/:code/look   { token, look }       lobby only: change your own animal and colour. look is { animal, color } from platform/crew.js
     GET  /api/rooms/:code/stream?token=...             Server-Sent Events: a `state` event with your snapshot on connect and after every change
     POST /api/rooms/:code/bot    { token, level }      host only, lobby only: add a computer player (easy | medium | hard); remove one with /kick
     POST /api/rooms/:code/start  { token, options }    host only, lobby -> playing
     POST /api/rooms/:code/act    { token, action }     your move (the engine's action)
     POST /api/rooms/:code/leave  { token }
     POST /api/rooms/:code/kick   { token, seat }       host only, lobby only
     POST /api/rooms/:code/skip   { token }             host only: play the default move for whoever the game is waiting on
     POST /api/rooms/:code/arcade?token=...  { sync, tick }   race games only: clock samples and batched progress, with its own per-token limit (server/arcade.js)
     POST /api/rooms/:code/series { token, total, pool, order } host only, lobby only: play a series of games with a points table ({ token, off: true } ends it)
     POST /api/rooms/:code/lobby  { token }             host only, game over -> back to the lobby with the same players
     POST /api/rooms/:code/rematch { token }            host only, game over -> the same game again at once: same players, same options
     POST /api/rooms/:code/where  { token, x, y, a, r }       games where people walk through the same place: your position, with its own per-token limit (server/where.js)
   Around the game (server/table.js):
     POST /api/rooms/:code/ready  { token, off? }       game over: "I'm in" for another one
     POST /api/rooms/:code/next   { token, key, wait? } the Next button of a round that moves on by itself: tap it, or stop the clock once
     POST /api/rooms/:code/nudge  { token, seat }       host only: buzz the phone of someone the table is waiting for
     POST /api/rooms/:code/react  { token, kind }       a sticker everybody sees for a moment; sent as its own `react` event
   Joining while a game runs answers { token, seat: null, watching: true }: that phone gets the public view until the next game.
   Errors are { error: "plain sentence" } with a 4xx status. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto"), url = require("url");
const Series = require("./series.js");
const Crew = require("../platform/crew.js");          // the 12 animals and 12 colours a player can choose
const Table = require("./table.js");                 // who is waited for, rounds that move on, the ending, watchers, reactions
const Seen = require("../platform/seen.js");
const Arcade = require("./arcade.js");               // real-time race games: clock, computer players, progress endpoint (docs/arcade-contract.md)

const Where = require("./where.js");                 // games where everybody walks through the same place: positions, several times a second

const ROOT = path.join(__dirname, "..");
const PORT = +process.env.PORT || 8787;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";
const MAX_ROOMS = 500, MAX_BODY = 16 * 1024, ROOM_MAX = 8;   // ROOM_MAX: people in one room; each game then sets its own min/max at start
const AFK_MS = 25 * 1000;                 // a disconnected player is auto-played after this long
const LOBBY_TTL = 60 * 60 * 1000, GAME_TTL = 6 * 60 * 60 * 1000;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/* CLOSED_GAMES=toomany (folder names, commas between): a game that must not be opened for now. Its folder answers with a short page, its rules are not loaded,
   so no room can pick it. The horror game also closes the 3D rooms' folder, whose own pages load the same models. */
const CLOSED_GAMES = String(process.env.CLOSED_GAMES || "").split(",").map(x => x.trim()).filter(x => /^[a-z0-9-]{1,24}$/.test(x));
const closedPaths = ids => ids.map(g => "/games/" + g).concat(ids.includes("toomany") ? ["/experiments/manor-stage-3d"] : []);
let CLOSED_PATHS = closedPaths(CLOSED_GAMES);
/* AUTO_CLOSE=1: a phone whose browser closed the horror game (games/toomany/src/trail.js posts this) closes the game's page for everybody who opens it after that, until the server
   starts again. Rooms that are already playing go on: their files stay open. Set CLOSED_GAMES to keep it closed for good. */
let tripped = false;
function trip(pathname) {
  if (tripped || process.env.AUTO_CLOSE !== "1" || !/^\/api\/toomany-closed\/[\w-]+$/.test(pathname)) return;
  tripped = true; CLOSED_PATHS = closedPaths([...new Set(CLOSED_GAMES.concat("toomany"))]); console.log("AUTO_CLOSE: a phone reported", pathname, "- the game is closed until the server restarts");
}
/* OPEN_CHECK=1 with it: the closed game's own page opens only as /games/<id>/?check (one phone, no room), with the files it asks for. Every other page there stays closed. */
const OPEN_CHECK = process.env.OPEN_CHECK === "1";
const checkMay = (low, u) => (OPEN_CHECK || tripped) && (CLOSED_PATHS.some(c => c.startsWith("/games/") && (low === c || low === c + "/index.html") && u.query.check !== undefined) || (/\.[a-z0-9]+$/.test(low) && !/\.html?$/.test(low)));
const CLOSED_PAGE = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Being repaired</title>' +
  '<body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;padding:24px;box-sizing:border-box;text-align:center;background:#0a0709;color:#F1E8D8;font:18px/1.5 system-ui,sans-serif">' +
  '<h1 style="margin:0;font-size:26px">This game is being repaired</h1><p style="margin:0">It is closed for now, so that it cannot crash your phone.</p><p style="margin:0" lang="zh">游戏正在修理，暂时关闭。</p>' +
  '<a href="/" style="color:#E0A654;padding:12px">Other games 其他游戏</a></body></html>';

/* ---------- engines (loaded on demand, only ids that look like game folders) ---------- */
let engines = null;                                   // game id -> engine (an engine's own id, else its folder name)
function loadEngines() {
  if (engines) return engines;
  engines = {};
  let dirs = []; try { dirs = fs.readdirSync(path.join(ROOT, "games")); } catch (e) {}
  for (const dir of dirs) {
    if (!/^[a-z0-9-]{1,24}$/.test(dir) || CLOSED_GAMES.includes(dir)) continue;
    const f = path.join(ROOT, "games", dir, "engine.js");
    try { if (fs.existsSync(f)) { const E = require(f); engines[E.id || dir] = E; } } catch (e) { console.error("engine failed to load:", dir, e.message); }
  }
  return engines;
}
function engineFor(id) {
  if (!/^[a-z0-9-]{1,24}$/.test(String(id))) return null;
  return loadEngines()[id] || null;
}
function listGames() { return Object.keys(loadEngines()); }
const OFFER_MS = +process.env.OFFER_MS || 20000;                                       // how long the table has to vote on the next game
const rng = () => crypto.randomInt(0, 4294967296) / 4294967296;

/* ---------- rooms ---------- */
const rooms = new Map();
const now = () => Date.now();
const token = () => crypto.randomBytes(16).toString("hex");
function newCode() { for (let t = 0; t < 50; t++) { let c = ""; for (let i = 0; i < 4; i++) c += ALPHABET[crypto.randomInt(0, ALPHABET.length)]; if (!rooms.has(c)) return c; } throw new Error("Could not make a room code."); }
const cleanName = (n, fallback) => String(n == null ? "" : n).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 16) || fallback;
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const bad = (msg, status = 400) => { throw new HttpError(status, msg); };

const cleanLook = l => (Crew.goodLook(l) ? { animal: l.animal, color: l.color } : null);        // only what is on the two lists; anything else is as if nothing was chosen
function makePlayer(name, look) { return { look: cleanLook(look), id: crypto.randomBytes(8).toString("hex"), token: token(), name, streams: new Set(), lastSeen: now(), left: false, bot: null }; }
const BOT_NAMES = ["Pixel", "Biscuit", "Comet", "Nimbus", "Pebble", "Juniper", "Maple", "Echo"], BOT_LEVELS = ["easy", "medium", "hard"];
const BOT_DELAY_MS = process.env.BOT_DELAY_MS != null ? +process.env.BOT_DELAY_MS : null;      // tests set 0; normally bots pause like a person would
function makeBot(room, level) {
  const taken = new Set(room.players.map(p => p.name.toLowerCase()));
  const name = BOT_NAMES.find(n => !taken.has(n.toLowerCase())) || "Bot " + (room.players.length + 1);
  return { look: null, id: crypto.randomBytes(8).toString("hex"), token: null, name, streams: new Set(), lastSeen: now(), left: false, bot: level };
}
const connected = p => !!p.bot || p.streams.size > 0;                            // a computer player is always at the table
const humans = room => room.players.filter(p => !p.bot);
function seatOf(room, tok) { if (room.watchers.some(w => w.token === tok)) bad("You are watching this game. You play in the next one.", 403); if (!tok || typeof tok !== "string") bad("You are not in this room. Join again with the code.", 403); const i = room.players.findIndex(p => p.token === tok); if (i < 0) bad("You are not in this room. Join again with the code.", 403); return i; }
function getRoom(code) { const r = rooms.get(String(code || "").toUpperCase()); if (!r) bad("That room code does not exist. Check it with your friend.", 404); return r; }

function seriesView(room) { const v = Series.publicView(room.series, room.players); if (v) v.counted = room.status === "over" ? !!room.gameCounted : null; return v; }   // counted: did the game that just ended give points?
const activeHumans = room => room.players.filter(p => !p.bot && !p.left);
function skipView(room, seat) {                                          // the vote to skip the game being played: more than half of the people must agree
  if (room.status !== "playing") return null;
  const hs = activeHumans(room), ids = room.skipVotes || new Set();
  return { votes: hs.filter(p => ids.has(p.id)).length, need: Math.floor(hs.length / 2) + 1, mine: !!(room.players[seat] && ids.has(room.players[seat].id)) };
}
function offerView(room, seat) {                                         // the three cards for the next game of a series
  const o = room.offer; if (!o || room.status !== "lobby") return null;
  const hs = activeHumans(room), votes = {}; let voted = 0;
  o.ids.forEach(id => { votes[id] = 0; });
  hs.forEach(p => { const v = o.votes[p.id]; if (v) { votes[v]++; voted++; } });
  const me = room.players[seat];
  return { ids: o.ids.slice(), votes, voted, of: hs.length, mine: (me && o.votes[me.id]) || null, ms: o.ms, msLeft: Math.max(0, o.at - now()) };
}
const publicOptions = room => { const o = Object.assign({}, room.options); delete o.avoid; return o; };      // the list of seen questions is long and nobody else's business
/* seat is null for someone who only watches (w): they get the engine's public view, the one that belongs to nobody. */
function snapshot(room, seat, w) {
  const E = room.engine;                                // null until the host picks a game
  return Object.assign({
    code: room.code, gameId: room.gameId, status: room.status, seq: room.seq,
    you: seat, host: room.host, minPlayers: E ? E.minPlayers : null, maxPlayers: E ? E.maxPlayers : null,
    roomMax: ROOM_MAX, available: listGames(),
    options: publicOptions(room),
    canBots: E ? !!E.botDecide : null, botLevels: BOT_LEVELS,
    players: room.players.map((p, i) => ({ seat: i, id: p.id, name: p.name, connected: connected(p) && !p.left, left: p.left, bot: p.bot, look: p.look })),
    series: seriesView(room),
    offer: offerView(room, seat), skip: skipView(room, seat), skipped: room.status === "lobby" && !!room.skipped,
    clock: room.clock ? { key: room.clock.key, ms: room.clock.ms, msLeft: Math.max(0, room.clock.at - now()) } : null,
    arcade: room.status !== "lobby" ? Arcade.publicView(room) : undefined,       // race games: startAt and the server clock
    seriesGames: listGames().filter(id => Series.eligible(engineFor(id))),
    view: room.status === "lobby" ? null : E.view(room.state, seat)
  }, Table.view(room, w || room.players[seat], seat));
}
function send(res, event, data) { res.write("event: " + event + "\ndata: " + JSON.stringify(data) + "\n\n"); }
function broadcast(room, events, by) {
  room.updated = now();
  const tell = (p, seat, w) => {
    if (!p.streams.size) return;
    const snap = snapshot(room, seat, w);
    if (events && events.length) snap.events = events, snap.by = by;
    p.streams.forEach(res => { try { send(res, "state", snap); } catch (e) {} });
  };
  room.players.forEach((p, i) => tell(p, i));
  room.watchers.forEach(w => tell(w, null, w));
}
function bump(room) { room.seq++; }

/* ---------- API handlers ---------- */
function createRoom(b, ip) {
  if (rooms.size >= MAX_ROOMS) bad("The server is full right now. Try again in a few minutes.", 503);
  let engine = null;                                    // the game is optional here: a room is a group of friends first, and the host picks the game in the lobby
  if (b.gameId != null) { engine = engineFor(b.gameId); if (!engine) bad("That game is not available online yet."); }
  const p = makePlayer(cleanName(b.name, "Host"), b.look);
  const room = { code: newCode(), gameId: engine ? b.gameId : null, engine, host: 0, players: [p], watchers: [], games: 0, status: "lobby", state: null, options: {}, series: null, arcade: null, seq: 0, created: now(), updated: now(), lastEvents: [] };
  rooms.set(room.code, room);
  return { code: room.code, token: p.token, seat: 0 };
}
function joinRoom(code, b) {
  const room = getRoom(code);
  const late = room.status !== "lobby";                 // a game is running, or its result is on the screen: watch until the next one
  if (!late && room.players.length >= ROOM_MAX) bad("That room is full.");
  const name = cleanName(b.name, "Player " + (room.players.length + room.watchers.length + 1));
  if (room.players.concat(room.watchers).some(p => p.name.toLowerCase() === name.toLowerCase())) bad("Someone in this room already uses that name. Pick another.");
  const p = makePlayer(name, b.look);
  if (late) return Table.addWatcher(room, p);
  room.players.push(p); refit(room); bump(room);
  broadcast(room);
  return { code: room.code, token: p.token, seat: room.players.length - 1 };
}
function lookRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token), look = cleanLook(b.look);
  if (room.status !== "lobby") bad("Change your character in the lobby, before the game starts.");
  if (!look) bad("Pick one of the animals and colours on the list.");
  room.players[seat].look = look; bump(room); broadcast(room); return { ok: true };
}
function startRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can start the game.", 403);
  if (room.status !== "lobby") bad("The game has already started.");
  const E = room.engine, n = room.players.length;
  if (!E) bad("Pick a game first.");
  if (n < E.minPlayers) bad("This game needs at least " + E.minPlayers + " players.");
  if (n > E.maxPlayers) bad("This game takes at most " + E.maxPlayers + " players. Remove " + (n - E.maxPlayers) + " or pick another game.");
  if (room.players.some(p => p.bot) && !E.botDecide) bad("This game has no computer players yet. Remove them or pick another game.");
  const options = {}, given = b.options && typeof b.options === "object" ? b.options : {};      // only the options a game lists as safe for hosts; never the seed
  (E.onlineOptions || []).forEach(k => { if (k !== "avoid" && given[k] != null) options[k] = given[k]; });
  if (E.used) options.avoid = Seen.clean(given.avoid);                               // questions this host's phone has already seen (platform/seen.js)
  return begin(room, options, seat);
}
/* Deal a new game to the people at the table. startRoom comes here from the lobby, rematchRoom straight from the last game. */
function begin(room, options, seat) {
  const E = room.engine, n = room.players.length; let state;
  try { state = E.newGame({ players: n, names: room.players.map(p => p.name), options }, rng); } catch (e) { bad(e.message); }
  room.options = options; room.state = state;
  if (room.series && room.series.done) room.series = null;                          // a finished series does not follow the next game
  clearTimeout(room.botTimer); room.botTimer = null; clearClock(room); Table.clearNext(room);
  room.games++; room.result = null; room.ready = new Set();
  room.status = "playing"; room.gameCounted = null; room.skipVotes = new Set(); room.skipped = false; clearOffer(room); room.players.forEach(p => { p.left = false; }); room.botMem = {}; room.arcade = Arcade.attach(room); room.where = Where.attach(room); bump(room); armClock(room); Table.armNext(room);
  broadcast(room, [{ type: "started" }], seat);
  pumpBots(room);
  return { ok: true };
}
function selectGame(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can pick the game.", 403);
  if (room.status !== "lobby") bad("Finish or leave the current game first.");
  const engine = engineFor(b.gameId);
  if (!engine) bad("That game is not available online yet.");
  clearOffer(room); room.gameId = b.gameId; room.engine = engine; room.options = {}; bump(room);
  broadcast(room);
  return { ok: true };
}
function addBot(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can add computer players.", 403);
  if (room.status !== "lobby") bad("Add computer players before the game starts.");
  if (!BOT_LEVELS.includes(b.level)) bad("Pick easy, medium or hard.");
  if (room.engine && !room.engine.botDecide) bad(room.engine.id + " has no computer players yet.");
  if (room.players.length >= ROOM_MAX) bad("That room is full.");
  room.players.push(makeBot(room, b.level)); refit(room); bump(room);
  broadcast(room);
  return { ok: true };
}
/* The server plays for computer seats. A bot sees only engine.view(state, seat), pauses like a person, and if it ever fails
   the engine's autoplay default is used, so a game can never stall because of a bot. */
function botDelay(level) { if (BOT_DELAY_MS != null) return BOT_DELAY_MS; return (level === "hard" ? 1200 : 800) + Math.floor(Math.random() * 800); }
function pumpBots(room) {
  const E = room.engine;
  if (room.botTimer || room.status !== "playing" || !E || !E.botDecide || !E.waitingOn) return;
  if (room.arcade && Arcade.drivesBots(room)) return;                           // a race: computer players run on the race clock (server/arcade.js)
  const seat = waitingSeats(room).find(s => room.players[s] && room.players[s].bot);
  if (seat == null) return;
  const seq = room.seq, level = room.players[seat].bot;
  room.botTimer = setTimeout(() => {
    room.botTimer = null;
    if (rooms.get(room.code) !== room || room.status !== "playing" || room.seq !== seq || !waitingSeats(room).includes(seat)) return pumpBots(room);
    let action = null;
    try { action = E.botDecide(E.view(room.state, seat), level, (room.botMem[seat] = room.botMem[seat] || {}), rng); } catch (e) { console.error("bot failed:", E.id, level, e.message); }
    try { applyAct(room, seat, action); }
    catch (e) {
      try { const fb = E.autoplay && E.autoplay(room.state, seat, rng); if (fb) applyAct(room, seat, fb); } catch (e2) { console.error("bot fallback failed:", e2.message); }
    }
    pumpBots(room);
  }, botDelay(level));
  if (room.botTimer.unref) room.botTimer.unref();
}
/* ---------- round clocks ----------
   An engine cannot read the time, so a game that wants a time limit exports deadline(state) -> null | { key, ms, action }:
   how long the current phase may last, a key that changes whenever a NEW timed phase starts, and the action to play when time is up.
   The server starts the clock when the key changes, shows the time left in every snapshot (clock: { key, ms, msLeft }), and when it runs
   out plays `action` as seat null (the clock itself). A move that does not change the key does not restart the clock. */
function clearClock(room) { clearTimeout(room.clockTimer); room.clockTimer = null; room.clock = null; }
function armClock(room) {
  const E = room.engine; let d = null;
  if (room.status === "playing" && E && typeof E.deadline === "function") { try { d = E.deadline(room.state); } catch (e) { console.error("deadline failed:", e.message); } }
  if (!d || !(d.ms > 0) || !d.action) { clearClock(room); return; }
  if (room.clock && room.clock.key === String(d.key)) return;
  clearTimeout(room.clockTimer);
  const c = room.clock = { key: String(d.key), ms: d.ms, at: now() + d.ms, action: d.action, fired: false };
  room.clockTimer = setTimeout(() => fireClock(room, c), d.ms + 15); if (room.clockTimer.unref) room.clockTimer.unref();
}
function fireClock(room, c) {
  if (room.clock !== c || c.fired || room.status !== "playing") return;
  c.fired = true;                                                       // whatever happens, this phase's clock rings once
  try { applyAct(room, null, c.action); } catch (e) { console.error("round clock action failed:", e.message); }
}
function actRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (room.status !== "playing") bad("The game is not running.");
  if (room.players[seat].left) bad("You left this game.", 403);
  if (Table.isNext(room, b.action)) return Table.nextRoom(code, { token: b.token });       // this phase moves on when everybody has tapped, not when one person has
  return applyAct(room, seat, b.action);
}
/* opts (the race layer's own calls): quiet = do not tell every phone about a plain progress tick; trusted = not held to the race clock */
function applyAct(room, seat, action, opts) {
  let r;
  if (room.arcade) action = Arcade.stamp(room, action, opts);                  // race games: the server's clock replaces anything the phone says about time
  if (room.where) action = Where.stamp(room, action);                          // where everybody stands comes from the server too
  try { r = room.engine.act(room.state, seat, action, rng); } catch (e) { bad(e.message || "That move is not allowed."); }
  room.state = r.state; bump(room); logNight(room, seat, action, r.events);
  if (room.engine.isOver && room.engine.isOver(room.state)) { room.status = "over"; const groups = finalGroups(room); recordSeries(room, groups); Table.finish(room, groups); }
  armClock(room); Table.armNext(room);
  const loud = room.arcade ? Arcade.after(room, r.events) || !(opts && opts.quiet) : true;
  if (room.engine.botObserve) room.players.forEach((p, i) => { if (p.bot) { try { room.engine.botObserve(room.engine.view(room.state, i), r.events, p.bot, (room.botMem[i] = room.botMem[i] || {})); } catch (e) { console.error("botObserve failed:", e.message); } } });
  if (loud) broadcast(room, r.events, seat);
  if (room.status === "playing") pumpBots(room);
  return { ok: true };
}
/* ---------- series: points across several games (see server/series.js) ---------- */
function finalGroups(room) {                                             // who finished where, best first; null when the game does not rank its players
  let groups = null;
  try { groups = room.engine.ranking ? room.engine.ranking(room.state) : null; } catch (e) { console.error("ranking failed:", room.engine.id, e.message); }
  const n = room.players.length;
  if (Series.validRanking(groups, n)) {                               // someone who left mid-game finishes below everyone who stayed
    const gone = room.players.map((p, i) => p.left ? i : -1).filter(i => i >= 0);
    if (gone.length) groups = groups.map(g => g.filter(s => !gone.includes(s))).filter(g => g.length).concat([gone]);
    return groups;
  }
  return null;
}
function recordSeries(room, groups) {
  room.gameCounted = false;
  if (!room.series || room.series.done) return;
  const before = room.series.played;
  room.series = Series.recordGame(room.series, { gameId: room.gameId, ids: room.players.map(p => p.id), groups });
  room.gameCounted = room.series.played > before;
}
function clearOffer(room) { if (room.offer) { clearTimeout(room.offer.timer); room.offer = null; } }
function setGame(room, id) { room.gameId = id; room.engine = id ? engineFor(id) : null; room.options = {}; }
/* The cards for the next game: three games that fit this table (series order "vote"). One card is no vote: it is simply the next game. */
function startOffer(room) {
  clearOffer(room);
  const ids = Series.pickOffer(room.series, loadEngines(), room.players.length, room.players.some(p => p.bot), rng, 3);
  if (ids.length <= 1) { setGame(room, ids[0] || null); return; }
  setGame(room, null);
  const o = room.offer = { ids, votes: {}, at: now() + OFFER_MS, ms: OFFER_MS, timer: null };
  o.timer = setTimeout(() => resolveOffer(room, o), OFFER_MS + 15); if (o.timer.unref) o.timer.unref();
}
function resolveOffer(room, o) {                                          // most votes wins, a tie is settled by chance, and a person who did not vote is left out
  if (room.offer !== o || rooms.get(room.code) !== room) return;
  const hs = activeHumans(room), count = {}; o.ids.forEach(id => { count[id] = 0; });
  hs.forEach(p => { const v = o.votes[p.id]; if (v in count) count[v]++; });
  const top = Math.max(...o.ids.map(id => count[id])), best = o.ids.filter(id => count[id] === top);
  clearOffer(room); setGame(room, best[Math.min(best.length - 1, Math.floor(rng() * best.length))]);
  bump(room); broadcast(room);
}
function chooseNextGame(room) {
  if (!room.series || room.series.done) { clearOffer(room); return; }
  if (room.series.order === "vote") { startOffer(room); return; }
  if (room.series.order !== "random") return;
  const next = Series.pickNext(room.series, loadEngines(), room.players.length, room.players.some(p => p.bot), rng);
  if (next) { room.gameId = next; room.engine = engineFor(next); room.options = {}; }
  else { room.gameId = null; room.engine = null; room.options = {}; }          // nothing in the list fits this group: the lobby says so
}
/* After anyone joins, leaves, is removed or a computer is added: keep the selected game if it still fits, otherwise pick another from the list. */
function refit(room) {
  const s = room.series, n = room.players.length, bots = room.players.some(p => p.bot);
  if (!s || s.done || s.order === "host") return;
  const fitsE = E => !!E && Series.eligible(E) && E.minPlayers <= n && n <= E.maxPlayers && (!bots || typeof E.botDecide === "function");
  if (s.order === "vote") {
    if (room.offer) {
      const engines = loadEngines();
      if (!room.offer.ids.every(id => fitsE(engines[id]))) return startOffer(room);       // a card no longer fits: new cards, and the votes start again
      const hs = activeHumans(room); if (hs.length && hs.every(p => room.offer.votes[p.id])) resolveOffer(room, room.offer);
    } else if (!fitsE(room.engine)) startOffer(room);
    return;
  }
  if (!fitsE(room.engine)) chooseNextGame(room);
}
/* The vote to skip the game being played. */
function checkSkip(room) {
  const v = skipView(room, -1); if (!v || v.votes < v.need) return false;
  abortGame(room); return true;
}
function abortGame(room) {                                                // the table voted to skip: no points, no step toward the series total, back to the lobby with the next game to choose
  const hostP = room.players[room.host];
  clearTimeout(room.botTimer); room.botTimer = null; clearClock(room); Table.clearNext(room);
  if (room.arcade) { clearTimeout(room.arcade.endTimer); clearInterval(room.arcade.feedTimer); room.arcade = null; }
  if (room.series && !room.series.done) room.series = Series.skipGame(room.series, room.gameId);
  room.players = room.players.filter(p => !p.left); Table.seatWatchers(room, ROOM_MAX);
  room.host = room.players.indexOf(hostP); if (room.host < 0) room.host = Math.max(0, room.players.findIndex(p => !p.bot));
  room.status = "lobby"; room.state = null; room.gameCounted = null; room.skipVotes = new Set(); room.skipped = true;
  chooseNextGame(room);
  bump(room); broadcast(room, [{ type: "skipped" }]);
}
function skipVoteRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (room.status !== "playing") bad("The game is not running.");
  if (room.players[seat].left) bad("You left this game.", 403);
  const id = room.players[seat].id, set = room.skipVotes || (room.skipVotes = new Set());
  if (set.has(id)) set.delete(id); else set.add(id);                       // voting again takes the vote back
  bump(room);
  if (!checkSkip(room)) broadcast(room);
  return { ok: true };
}
function voteRoom(code, b) {                                              // a vote for one of the three cards (it can be changed until the vote closes)
  const room = getRoom(code), seat = seatOf(room, b.token), o = room.offer;
  if (!o || room.status !== "lobby") bad("There is no vote on the next game right now.");
  if (!o.ids.includes(b.gameId)) bad("Pick one of the cards.");
  o.votes[room.players[seat].id] = b.gameId; bump(room);
  const hs = activeHumans(room);
  if (hs.every(p => o.votes[p.id])) resolveOffer(room, o); else broadcast(room);
  return { ok: true };
}
function seriesRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can set up a series.", 403);
  if (room.status !== "lobby") bad("Set up the series in the lobby, between games.");
  if (b.off) { room.series = null; clearOffer(room); bump(room); broadcast(room); return { ok: true }; }
  if (room.series && room.series.played > 0 && !room.series.done) bad("A series is already running. Finish it, or end it first.");
  const engines = loadEngines(), pool = (Array.isArray(b.pool) ? b.pool : []).filter(id => typeof id === "string" && Series.eligible(engines[id]));
  try { room.series = Series.newSeries({ total: b.total, pool, order: b.order || "random" }); } catch (e) { bad(e.message); }
  chooseNextGame(room); bump(room); broadcast(room);
  return { ok: true };
}
function leaveRoom(code, b) {
  const room = getRoom(code), w = Table.watcherOf(room, b.token);
  if (w) { Table.dropWatcher(room, w); return { ok: true }; }
  const seat = seatOf(room, b.token);
  if (room.status === "lobby") {
    const [gone] = room.players.splice(seat, 1);
    gone.streams.forEach(res => { try { res.end(); } catch (e) {} });
    if (!humans(room).length) { rooms.delete(room.code); return { ok: true }; }
    if (room.host === seat) room.host = room.players.findIndex(p => !p.bot); else if (room.host > seat) room.host--;
    refit(room); bump(room); broadcast(room);
  } else {
    room.players[seat].left = true; room.players[seat].lastSeen = 0;
    if (room.host === seat) { const next = room.players.findIndex((p, i) => i !== seat && !p.bot && !p.left); if (next >= 0) room.host = next; }   // somebody must be able to take the room back to the lobby
    bump(room); broadcast(room, [{ type: "left", seat }], seat);
    if (humans(room).every(p => p.left) && room.watchers.length) abortGame(room);            // everyone who played has gone, but there are guests: the room is theirs now
    else if (humans(room).every(p => p.left)) { Table.clearNext(room); clearTimeout(room.botTimer); clearClock(room); clearOffer(room); rooms.delete(room.code); }
    else if (room.status === "playing") { if (!checkSkip(room)) Table.checkNext(room); }                                    // the table is smaller now: the vote to skip may be complete
  }
  return { ok: true };
}
function kickPlayer(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can remove players.", 403);
  if (room.status !== "lobby") bad("You can only remove players before the game starts.");
  const t = b.seat | 0;
  if (t === seat || !room.players[t]) bad("Pick another player to remove.");
  const [gone] = room.players.splice(t, 1);
  gone.streams.forEach(res => { try { send(res, "kicked", {}); res.end(); } catch (e) {} });
  if (room.host > t) room.host--;
  refit(room); bump(room); broadcast(room);
  return { ok: true };
}
function waitingSeats(room) { return room.next ? [] : room.engine.waitingOn ? room.engine.waitingOn(room.state) : []; }
function autoplaySeats(room, seats) {
  for (const seat of seats) {
    if (room.status !== "playing") break;
    let a; try { a = room.engine.autoplay(room.state, seat, rng); } catch (e) { continue; }
    if (a) { try { applyAct(room, seat, a); room.lastEvents = []; broadcast(room, [{ type: "autoplayed", seat }], seat); } catch (e) {} }
  }
}
function skipRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can skip a player.", 403);
  if (room.status !== "playing") bad("The game is not running.");
  if (!room.engine.autoplay) bad("This game cannot skip players.");
  const w = waitingSeats(room).filter(s => s !== seat && !room.players[s].bot);
  if (!w.length) bad("Nobody else is being waited for.");
  autoplaySeats(room, w);
  return { ok: true };
}
function backToLobby(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token);
  if (seat !== room.host) bad("Only the host can take the room back to the lobby.", 403);
  if (room.status !== "over") bad("The game is not over yet.");
  room.players = room.players.filter(p => !p.left); Table.seatWatchers(room, ROOM_MAX);
  chooseNextGame(room);
  room.host = Math.max(0, room.players.findIndex(p => p.token === b.token));
  room.status = "lobby"; room.state = null; room.result = null; clearClock(room); bump(room); broadcast(room);
  return { ok: true };
}
/* "Play again": the same game at once, with the same options. People who left are gone and guests who were watching take the free chairs. */
function rematchRoom(code, b) {
  const room = getRoom(code), seat = seatOf(room, b.token), E = room.engine;
  if (seat !== room.host) bad("Only the host can start the next game.", 403);
  if (room.status !== "over") bad("The game is not over yet.");
  if (room.series && !room.series.done) bad("A series is running. Go on to its next game.");
  const stay = room.players.filter(p => !p.left);
  if (stay.length + room.watchers.length < E.minPlayers) bad("This game needs at least " + E.minPlayers + " players. Go back to the lobby to add someone.");
  const options = Object.assign({}, room.options);
  if (E.used) options.avoid = Seen.merge(options.avoid, room.result && room.result.used);
  const me = room.players[seat]; room.players = stay; Table.seatWatchers(room, Math.min(ROOM_MAX, E.maxPlayers));
  room.host = room.players.indexOf(me);
  return begin(room, options, room.host);
}
function openStream(req, res, code, q) {
  const room = getRoom(code), w = Table.watcherOf(room, q.token), seat = w ? null : seatOf(room, q.token), p = w || room.players[seat];
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", "Connection": "keep-alive", "X-Accel-Buffering": "no", "Access-Control-Allow-Origin": ALLOWED_ORIGIN });
  res.write("retry: 2000\n\n");
  p.streams.add(res); p.left = false; p.lastSeen = now();
  send(res, "state", snapshot(room, seat, w));
  if (p.streams.size === 1) { bump(room); broadcast(room); }      // tell the others this player is back
  const ping = setInterval(() => { try { res.write(": ping\n\n"); } catch (e) {} }, 20000);
  req.on("close", () => {
    clearInterval(ping); p.streams.delete(res); p.lastSeen = now();
    if (rooms.get(room.code) === room && !p.streams.size) { bump(room); if (!Table.checkNext(room)) broadcast(room); }
  });
}

/* ---------- http plumbing ---------- */
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp", ".webmanifest": "application/manifest+json", ".md": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".ico": "image/x-icon", ".woff2": "font/woff2" };
const BLOCKED = /^\/(server|\.git|\.github|node_modules|tools)(\/|$)|\/\./;
function json(res, status, obj) { res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": ALLOWED_ORIGIN }); res.end(JSON.stringify(obj)); }
function readBody(req) {
  return new Promise((resolve, reject) => {
    let n = 0, chunks = [];
    req.on("data", c => { n += c.length; if (n > MAX_BODY) { reject(new HttpError(413, "That request is too large.")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { if (!chunks.length) return resolve({}); try { const b = JSON.parse(Buffer.concat(chunks).toString("utf8")); resolve(b && typeof b === "object" ? b : {}); } catch (e) { reject(new HttpError(400, "That request was not valid JSON.")); } });
    req.on("error", reject);
  });
}
/* Request limits, per minute. A whole party usually shares one address (and behind a host's load balancer every visitor may), so a player with a seat is
   counted by their own token. Only making and joining rooms and requests without a good token are counted by address. */
const PER_ADDRESS = 60, PER_PLAYER = 240;
const hits = new Map(), used = new Map();                       // address -> times, player token -> times
function limited(map, key, max) { const t = now(), a = (map.get(key) || []).filter(x => t - x < 60000); const over = a.length >= max; if (!over) a.push(t); map.set(key, a); return over; }
function seated(code, tok) { const room = rooms.get(String(code || "").toUpperCase()); return !!(room && typeof tok === "string" && tok && room.players.concat(room.watchers).some(p => p.token === tok)); }
/* On the host the socket is its own proxy, the same for every visitor. X-Forwarded-For there reads: whatever the visitor sent, then the visitor,
   Cloudflare and Render (seen in the live log). Only the entry that many places from the right was written by someone we trust. */
const PROXY_HOPS = Number(process.env.PROXY_HOPS || (process.env.RENDER ? 3 : 0)) || 0;
function clientAddress(req) {
  const chain = String(req.headers["x-forwarded-for"] || "").split(",").map(x => x.trim()).filter(Boolean);
  return (PROXY_HOPS > 0 && chain[chain.length - PROXY_HOPS]) || req.socket.remoteAddress || "?";
}

async function handleApi(req, res, u) {
  const ip = clientAddress(req);
  if (req.method === "OPTIONS") { res.writeHead(204, { "Access-Control-Allow-Origin": ALLOWED_ORIGIN, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "600" }); return res.end(); }
  const parts = u.pathname.split("/").filter(Boolean);                 // ["api", "rooms", CODE, action]
  const raceCall = req.method === "POST" && parts[1] === "rooms" && parts[3] === "arcade" && Arcade.known(parts[2], u.query.token);   // a player of a live race: counted per token by server/arcade.js, not per address
  const whereCall = req.method === "POST" && parts[1] === "rooms" && parts[3] === "where";
  const tooMany = () => json(res, 429, { error: "Too many requests. Wait a moment." });
  try {
    const b = req.method === "POST" ? await readBody(req) : {};
    if (parts[3] === "act") res.move = moveWord(b.action);                                 // only for the LOG_REQUESTS line
    const tok = req.method === "GET" ? u.query.token : b.token;
    if (raceCall || (whereCall && Where.known(parts[2], b.token)) || (req.method === "GET" && parts[1] === "health")) { /* not counted */ }
    else if (parts[3] !== "join" && seated(parts[2], tok)) { if (limited(used, tok, PER_PLAYER)) return tooMany(); }
    else if (limited(hits, ip, PER_ADDRESS)) return tooMany();
    if (req.method === "GET" && parts[1] === "health") return json(res, 200, { ok: true, games: listGames(), rooms: rooms.size });
    if (parts[1] !== "rooms") bad("Not found.", 404);
    if (req.method === "GET" && parts[3] === "stream") return openStream(req, res, parts[2], u.query);
    if (req.method !== "POST") bad("Not found.", 404);
    if (!parts[2]) return json(res, 200, createRoom(b, ip));
    const code = parts[2];
    const h = { join: joinRoom, look: lookRoom, bot: addBot, select: selectGame, start: startRoom, act: actRoom, leave: leaveRoom, kick: kickPlayer, skip: skipRoom, skipvote: skipVoteRoom, vote: voteRoom, series: seriesRoom, where: Where.handle, arcade: (c, bb) => Arcade.handle(c, Object.assign({}, bb, { token: u.query.token || bb.token })), rematch: rematchRoom, lobby: backToLobby, ready: Table.readyRoom, next: Table.nextRoom, nudge: Table.nudgeRoom, react: Table.reactRoom }[parts[3]];
    if (!h) bad("Not found.", 404);
    return json(res, 200, h(code, b));
  } catch (e) {
    if (e instanceof HttpError) return json(res, e.status, { error: e.message });
    console.error(e); return json(res, 500, { error: "Something went wrong on the server." });
  }
}

function serveStatic(req, res, u) {
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  let p = decodeURIComponent(u.pathname);
  if (BLOCKED.test(p) || p.includes("\0")) { res.writeHead(404); return res.end("Not found"); }
  let f = path.normalize(path.join(ROOT, p));
  const low = "/" + path.relative(ROOT, f).split(path.sep).join("/").toLowerCase();
  if (CLOSED_PATHS.some(c => low === c || low.startsWith(c + "/")) && !checkMay(low, u)) { res.writeHead(503, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }); return res.end(CLOSED_PAGE); }
  if (!f.startsWith(ROOT + path.sep) && f !== ROOT) { res.writeHead(403); return res.end(); }
  try { if (fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); } catch (e) { res.writeHead(404); return res.end("Not found"); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

Arcade.init({ rooms, now, rng, getRoom, seatOf, bad, HttpError, applyAct });
Where.init({ rooms, now, rng, getRoom, seatOf, bad, HttpError, applyAct, send });
Table.init({ rooms, now, getRoom, seatOf, bad, applyAct, broadcast, bump, send });
/* LOG_REQUESTS=1, for finding out where a phone stopped loading: one line when a request comes in and one when its answer is through (or cut off).
   Phones are told apart by a short code that changes with every restart. Never logged: addresses, the query (it can hold a player's token), bodies, positions.
   A move is logged as its kind alone, one word of the list below (the moves of One Too Many); anything else is "other". */
const MOVES = new Set(["sign", "skip", "ask", "flinch", "far", "relight", "touch", "take", "kindle", "read", "answer", "climb", "stoke", "blow", "wipe", "lie", "burn", "call", "back", "choose", "spill"]);
function moveWord(a) { return a && MOVES.has(a.type) ? a.type : "other"; }
/* and one line for whatever happens in a night of One Too Many: who or what did it (a player's number, or the house), and the events that came of it, each with
   the number of the player it struck. That tells a real catch (sniff, taken) from the wind. Never logged: names, where people stand (only the room each one wakes up in), or who chose whom at the gate. */
/* the rooms where the players wake up after the film: " | p1 house/child, p2 stage/front" */
function wokeIn(s) {
  try {
    const T = require("../games/toomany/tasks.js"), region = q => Object.keys(T.REGIONS).find(k => { const b = T.REGIONS[k].box; return q.x >= b[0] && q.x <= b[2] && q.y >= b[1] && q.y <= b[3]; });
    return " | " + s.starts.map((q, i) => { const k = q && !s.away[i] && region(q); return k && "p" + (i + 1) + " " + k + "/" + T.area(k, q.x, q.y); }).filter(Boolean).join(", ");
  } catch (e) { return ""; }
}
function logNight(room, seat, action, events) {
  if (process.env.LOG_REQUESTS !== "1" || room.engine.id !== "toomany") return;
  const who = i => (Number.isInteger(i) ? " p" + (i + 1) : ""), house = seat === null;
  const did = house ? action.type + who(action.target) : moveWord(action);
  const came = events.map(e => e.type + (e.type === "phase" ? " " + e.phase : "") + who(e.seat)).join(", ") || "nothing";
  console.log("night", room.code, house ? "house" : who(seat).trim(), did, "->", came + (house && action.type === "woke" ? wokeIn(room.state) : ""));
}
const LOG_SALT = crypto.randomBytes(16);
function logRequest(req, res, u) {
  if (/^\/api\/(health|rooms\/[^/]+\/(where|arcade))$/.test(u.pathname)) return;
  const phone = crypto.createHmac("sha256", LOG_SALT).update(clientAddress(req) + "|" + (req.headers["user-agent"] || "")).digest("hex").slice(0, 4);
  const line = word => console.log("req", phone, word, req.method, u.pathname.replace(/[^\w./-]/g, "?").slice(0, 160), word === "in" ? "" : res.statusCode, res.move || ""), t = now();
  line("in");
  res.on("close", () => line((res.writableFinished ? "done " : "cut ") + (now() - t) + "ms"));
}
const server = http.createServer((req, res) => {
  if (process.env.NOINDEX === "1") res.setHeader("X-Robots-Tag", "noindex, nofollow");      // a private test site: search engines should not list it
  const u = url.parse(req.url, true);
  if (process.env.LOG_REQUESTS === "1") logRequest(req, res, u);
  if (req.method === "POST") trip(u.pathname);
  if (u.pathname.startsWith("/api/")) return handleApi(req, res, u);
  serveStatic(req, res, u);
});

/* ---------- housekeeping ---------- */
const sweep = setInterval(() => {
  const t = now();
  for (const room of rooms.values()) {
    const idle = t - room.updated, anyone = room.players.some(p => !p.bot && connected(p)) || room.watchers.some(w => w.streams.size);
    if ((room.status === "lobby" && idle > LOBBY_TTL && !anyone) || (idle > GAME_TTL && !anyone)) { clearTimeout(room.botTimer); clearClock(room); Table.clearNext(room); rooms.delete(room.code); continue; }
    Table.sweep(room, t);
    if (room.clock && !room.clock.fired && t > room.clock.at + 1000) fireClock(room, room.clock);          // the timer was lost (a long pause of the machine)
    /* nobody is connected for the seat the game is waiting on: play the default move so the others are not stuck */
    if (room.status === "playing" && room.engine.autoplay && room.engine.waitingOn) {
      const w = waitingSeats(room).filter(s => { const p = room.players[s]; return p && (p.left || (!connected(p) && t - p.lastSeen > AFK_MS)); });
      if (w.length) autoplaySeats(room, w);
    }
  }
  for (const map of [hits, used]) for (const [k, a] of map) { const keep = a.filter(x => t - x < 60000); if (keep.length) map.set(k, keep); else map.delete(k); }
}, 5000);
sweep.unref();

if (require.main === module) {
  server.listen(PORT, () => console.log("Party Games server on http://localhost:" + PORT + "  (games with an engine: " + listGames().join(", ") + ")"));
}
module.exports = { server, rooms, hits, AFK_MS };
