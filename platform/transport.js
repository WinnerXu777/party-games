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
        state = r.state;
        subs.forEach(f => { try { f(r.events || [], p, action); } catch (e) { console.error(e); } });
        return r.events || [];
      },
      subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
      save() { return JSON.stringify({ id: Engine.id, config, state }); },
      restart() { state = Engine.newGame(config, rng); subs.forEach(f => f([{ type: "restart" }], null, null)); }
    };
    return api;
  }

  const PartyGames = {
    /** Start a new local (pass-the-phone) game. config = {players, names?, options?, seed?} */
    createLocal(Engine, config) {
      const rng = config.seed != null ? mulberry32(config.seed) : Math.random;
      return wrap(Engine, Engine.newGame(config, rng), rng, config);
    },
    /** Rebuild a game from game.save() output. Returns null if it does not match this engine. */
    restoreLocal(Engine, json) {
      try { const d = JSON.parse(json); if (d.id !== Engine.id) return null; return wrap(Engine, d.state, Math.random, d.config); } catch (e) { return null; }
    },
    /** Room-code play over the network. Not available yet: the backend will provide it with the same interface. */
    createRoom() { throw new Error("Room play is not available yet."); },
    seededRng: mulberry32
  };
  root.PartyGames = PartyGames;
  if (typeof module !== "undefined" && module.exports) module.exports = PartyGames;
})(typeof window !== "undefined" ? window : globalThis);
