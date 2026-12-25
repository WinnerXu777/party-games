/* Party Games transport. Frontends talk to a game ONLY through this object, so the same UI works for
   pass-the-phone today and room-code play later (the room transport will be added by the backend work).

   Usage in a game's index.html:
     <script src="../../platform/transport.js"></script>
     <script src="./engine.js"></script>            // defines window.GameEngine
     <script>
       const game = PartyGames.createLocal(GameEngine, {players: 4, names: ["Ana","Bo","Cy","Di"], options: {}});
       game.subscribe(events => animate(events));   // called after every successful action, with the engine's events
       render(game.view(currentPlayer));            // what THIS player may see (hidden info is filtered by the engine)
       game.act(currentPlayer, {type: "vote", target: 2});   // throws Error(message) if illegal: show message.
     </script>

   Rules for frontends:
   - Never read hidden information from anywhere except game.view(p). Pass-the-phone games must show a "pass the phone
     to <name>" screen BEFORE calling view() for the next player, so the previous player's secrets are not on screen.
   - Show Error messages from act() to the player in plain words; do not swallow them.
   - Persist with game.save() / PartyGames.restoreLocal(...) so a refresh does not lose a game (localStorage in try/catch). */
(function (root) {
  "use strict";
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* Questions this phone has seen before (platform/seen.js, when the page loads it): the engine gets them as options.avoid, and says afterwards what it used. */
  const seen = Engine => (root.PGSeen && typeof Engine.used === "function" ? root.PGSeen : null);
  const fresh = (Engine, config) => (seen(Engine) ? Object.assign({}, config, { options: Object.assign({}, config.options, { avoid: root.PGSeen.avoid(Engine.id) }) }) : config);
  const remember = (Engine, state) => { try { if (seen(Engine) && Engine.isOver(state)) root.PGSeen.add(Engine.id, Engine.used(state)); } catch (e) { console.error(e); } };

  function wrap(Engine, state, rng, config) {
    const subs = new Set();
    const api = {
      engine: Engine,
      config: config,
      get state() { return state; },                         // full state, for save/debug only. Never render from this.
      get players() { return config.players; },
      names: config.names || Array.from({ length: config.players }, (_, i) => "Player " + (i + 1)),
      view: p => Engine.view(state, p),                      // p = player index, or null for the public table view
      actions: p => Engine.actions ? Engine.actions(state, p) : [],
      isOver: () => Engine.isOver ? Engine.isOver(state) : false,
      act(p, action) {
        const r = Engine.act(state, p, action, rng);         // throws Error with a player-readable message when illegal
        state = r.state; remember(Engine, state);
        subs.forEach(f => { try { f(r.events || [], p, action); } catch (e) { console.error(e); } });
        return r.events || [];
      },
      subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
      save() { return JSON.stringify({ id: Engine.id, config, state }); },
      restart() { config = api.config = fresh(Engine, config); state = Engine.newGame(config, rng); subs.forEach(f => f([{ type: "restart" }], null, null)); }
    };
    return api;
  }


  /* ---- room client ---- */
  async function roomCall(server, path, body) {
    let r;
    const send = () => fetch(server + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
    try {
      r = await send();
      if (r.status === 429) { await new Promise(done => setTimeout(done, 1100)); r = await send(); }   // refused for being too fast: try once more instead of losing the move
    }
    catch (e) { throw new Error("Could not reach the game server. Check your connection and try again."); }
    let j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error(j.error || "The server said no (" + r.status + ").");
    return j;
  }
  function connect(server, info) {
    return new Promise((resolve, reject) => {
      const subs = new Set(), closers = new Set(), conns = new Set(), others = new Set();
      let snap = null, es = null, done = false, first = true, closed = false;
      const room = {
        code: info.code, token: info.token,
        get snapshot() { return snap; },
        get me() { return snap ? snap.you : info.seat; },
        view: () => snap && snap.view,
        subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
        onClose(fn) { closers.add(fn); },
        onConnection(fn) { conns.add(fn); },      // fn(true|false): stream connected / lost and retrying
        onEvent(fn) { others.add(fn); },          // fn("react", { seat, name, look, kind }) a sticker; fn("nudge", { from }) the table is waiting for you
        act: action => roomCall(server, "/api/rooms/" + info.code + "/act", { token: info.token, action }),
        look: look => roomCall(server, "/api/rooms/" + info.code + "/look", { token: info.token, look }),        // lobby only: change your own {animal, color} (platform/crew.js); snapshot.players[seat].look
        select: gameId => roomCall(server, "/api/rooms/" + info.code + "/select", { token: info.token, gameId }),   // host only, lobby only
        series: cfg => roomCall(server, "/api/rooms/" + info.code + "/series", Object.assign({ token: info.token }, cfg)),   // host only, lobby only: {total, pool, order:"random"|"host"|"vote"} starts a series of games with a points table, {off:true} ends it. snapshot.series carries the table.
        start: options => roomCall(server, "/api/rooms/" + info.code + "/start", { token: info.token, options: root.PGSeen && snap && snap.gameId ? Object.assign({ avoid: root.PGSeen.avoid(snap.gameId) }, options) : options }),
        addBot: level => roomCall(server, "/api/rooms/" + info.code + "/bot", { token: info.token, level }),    // host only, lobby only: add a computer player ("easy"|"medium"|"hard")
        kick: seat => roomCall(server, "/api/rooms/" + info.code + "/kick", { token: info.token, seat }),
        skip: () => roomCall(server, "/api/rooms/" + info.code + "/skip", { token: info.token }),
        skipVote: () => roomCall(server, "/api/rooms/" + info.code + "/skipvote", { token: info.token }),      // anyone, during a game: vote to skip it (tap again to take the vote back); more than half of the people end it
        vote: gameId => roomCall(server, "/api/rooms/" + info.code + "/vote", { token: info.token, gameId }),   // anyone, in the lobby of a series with order "vote": choose one of snapshot.offer.ids
        lobby: () => roomCall(server, "/api/rooms/" + info.code + "/lobby", { token: info.token }),          // host only: back to the lobby after a game
        rematch: () => roomCall(server, "/api/rooms/" + info.code + "/rematch", { token: info.token }),      // host only, after a game: the same game again at once, same players and options
        ready: on => roomCall(server, "/api/rooms/" + info.code + "/ready", { token: info.token, off: on === false }),      // after a game: "I'm in" for another one
        next: o => roomCall(server, "/api/rooms/" + info.code + "/next", { token: info.token, key: snap && snap.next ? snap.next.key : undefined, wait: !!(o && o.wait) }),   // the Next button of a round that moves on by itself (snapshot.next)
        nudge: seat => roomCall(server, "/api/rooms/" + info.code + "/nudge", { token: info.token, seat }),   // host only: buzz someone the table is waiting for
        react: kind => roomCall(server, "/api/rooms/" + info.code + "/react", { token: info.token, kind }),   // a sticker: laugh, wow, clap, noway, sweat, heart
        where(p) { return fetch(server + "/api/rooms/" + info.code + "/where", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ token: info.token }, p)) }).catch(() => {}); },   // games where people walk through the same place: { x, y, a, r }. Never retried: the next one replaces it (server/where.js). Everybody else's come in as onEvent("where", ...)
        leave() { const p = roomCall(server, "/api/rooms/" + info.code + "/leave", { token: info.token }).catch(() => {}); room.close(); return p; },
        close() { closed = true; if (es) es.close(); }
      };
      es = new EventSource(server + "/api/rooms/" + info.code + "/stream?token=" + info.token);
      if (root.addEventListener) root.addEventListener("pagehide", () => { closed = true; });   // leaving the page aborts the stream: that is not "the room closed"
      const tm = setTimeout(() => { if (!done) { done = true; closed = true; es.close(); reject(new Error("Could not reach the game server. Check your connection and try again.")); } }, 10000);
      es.onopen = () => conns.forEach(f => f(true));
      es.addEventListener("state", ev => {
        snap = JSON.parse(ev.data); clearTimeout(tm);
        if (!done) { done = true; resolve(room); }
        const events = snap.events || [];
        subs.forEach(f => { try { f(snap, events, first); } catch (e) { console.error(e); } }); first = false;
      });
      ["react", "nudge", "where"].forEach(name => es.addEventListener(name, ev => { const d = JSON.parse(ev.data); others.forEach(f => { try { f(name, d); } catch (e) { console.error(e); } }); }));
      es.addEventListener("kicked", () => { closed = true; es.close(); closers.forEach(f => f("You were removed from the room.")); });
      es.onerror = () => {
        if (es.readyState !== 2) conns.forEach(f => f(false));
        if (es.readyState === 2 && !closed) {
          // The browser gave up: the room is gone or the token is no longer valid. Wait a moment before saying so:
          // a page that is being left or reloaded gets this error too, and must not act on it (its timers never run).
          setTimeout(() => {
            if (closed) return;
            clearTimeout(tm); closed = true;
            if (!done) { done = true; reject(new Error("That room is gone or the link is no longer valid.")); }
            else closers.forEach(f => f("The room has closed."));
          }, 600);
        }
      };
    });
  }

  /* The page loaded platform/crew.js: the players of this game get their animals and colours (PGCrew.at(seat), <pg-face i="0">). */
  function seated(game) { if (root.PGCrew && root.PGCrew.seat && game && game.names) root.PGCrew.seat(game.names); return game; }

  const PartyGames = {
    /** Start a new local (pass-the-phone) game. config = {players, names?, options?, seed?} */
    createLocal(Engine, config) {
      const rng = config.seed != null ? mulberry32(config.seed) : Math.random; config = fresh(Engine, config);
      return seated(wrap(Engine, Engine.newGame(config, rng), rng, config));
    },
    /** Rebuild a game from game.save() output. Returns null if it does not match this engine. */
    restoreLocal(Engine, json) {
      try { const d = JSON.parse(json); if (d.id !== Engine.id) return null; return seated(wrap(Engine, d.state, Math.random, d.config)); } catch (e) { return null; }
    },
    /** Old name some pages still call: same as restoreLocal. */
    loadLocal(Engine, json) { return PartyGames.restoreLocal(Engine, json); },
    /* ---- Room-code play over the network (needs server/server.js running somewhere) ----
       const base = await PartyGames.detectServer();            // null when no room server is reachable
       const room = await PartyGames.createRoom({server: base, gameId: "manor", name: "Ann"});   // or joinRoom({server, code, name}) / resumeRoom({server, code, token})
       room.subscribe((snap, events) => render(snap));          // snap = {code, status:"lobby"|"playing"|"over", you, host, players[], view, ...}
       await room.act({type: "roll"});                          // rejects with Error(message) when illegal
       room.select("manor"); room.series({total: 5, pool: ["manor"], order: "random"}); room.addBot("medium"); room.start({dice: 1}); room.leave(); room.kick(seat); room.skip(); room.lobby(); room.close();
       A room is a group of friends first: createRoom needs no gameId, the host picks the game with room.select(id), and room.lobby() brings everyone back after a game.
       room.view() is the engine's view for THIS seat only; the server never sends anyone else's hidden information. */
    async detectServer(timeoutMs) {                      // a sleeping free host can take most of a minute to answer: give each try room, then let the caller retry
      const tries = [];                                  // the server that served this page first (local dev, or a single-host deploy), then the configured one
      if (root.location && /^https?:/.test(root.location.protocol)) tries.push("");
      if (root.PARTY_SERVER) tries.push(String(root.PARTY_SERVER).replace(/\/+$/, ""));
      for (const base of tries) {
        try { const ac = typeof AbortController === "function" ? new AbortController() : null, to = ac ? setTimeout(() => ac.abort(), timeoutMs || 25000) : 0; const r = await fetch(base + "/api/health", { cache: "no-store", signal: ac ? ac.signal : undefined }); clearTimeout(to); if (r.ok) { const j = await r.json(); if (j && j.ok) return base || root.location.origin; } } catch (e) {}
      }
      return null;
    },
    /* The room you are in is remembered on this phone so the lobby page and every game page share it. */
    saveSession(s) { try { localStorage.setItem("party-games.room.v1", JSON.stringify({ server: s.server, code: s.code, token: s.token })); } catch (e) {} },
    loadSession() { try { const s = JSON.parse(localStorage.getItem("party-games.room.v1") || "null"); return s && s.code && s.token && s.server ? s : null; } catch (e) { return null; } },
    clearSession() { try { localStorage.removeItem("party-games.room.v1"); } catch (e) {} },
    createRoom(o) { return roomCall(o.server, "/api/rooms", { gameId: o.gameId, name: o.name, look: o.look }).then(r => connect(o.server, r)); },
    joinRoom(o) { return roomCall(o.server, "/api/rooms/" + encodeURIComponent(String(o.code || "").trim().toUpperCase()) + "/join", { name: o.name, look: o.look }).then(r => connect(o.server, r)); },
    resumeRoom(o) { return connect(o.server, { code: o.code, token: o.token, seat: null }); },
    seededRng: mulberry32
  };
  root.PartyGames = PartyGames;
  if (typeof module !== "undefined" && module.exports) module.exports = PartyGames;
})(typeof window !== "undefined" ? window : globalThis);
