# Game contract

Every game is two halves that meet at one small interface.

| Half | Who | Where |
|---|---|---|
| **Rules engine** (the truth: state, legal moves, hidden information, scoring, bots) | Claude | `games/<id>/engine.js` |
| **Frontend and art** (screens, animation, sound, theme) | Antigravity | `games/<id>/index.html` (+ css/js files), `assets/games/<id>/` |

The frontend never decides a rule. The engine never draws anything. That is what lets the same game run as
pass-the-phone now and as room-code play on separate phones later.

## Engine interface (`games/<id>/engine.js`)

Written by Claude. Works in the browser (`window.GameEngine`) and in Node (`module.exports`). Pure functions: no DOM, no timers, no `Math.random()` (use the `rng` argument), no mutation of the state you are given.

```js
GameEngine = {
  id: "odd",                       // same as the folder name
  minPlayers: 3, maxPlayers: 10,
  newGame(config, rng)  -> state   // config = { players, names?, options? }
  view(state, p)        -> object  // EVERYTHING player p may see. p = null gives the public table view.
  actions(state, p)     -> [action]// legal actions right now (may be empty when it is not p's turn)
  act(state, p, action, rng) -> { state, events }   // throws Error("plain-language reason") if illegal
  isOver(state)         -> boolean
}
```

- **Hidden information lives only in `state`.** A frontend may only render from `view()`. If a secret is in `view(state, p)`, player `p` is allowed to see it.
- **`events`** is an ordered list of `{ type, ... }` objects describing what just happened (a die rolled, a card moved, a vote counted). Frontends animate from events; they must also be able to render from a plain `view()` with no events (page reload, late joiner).
- **Errors** are shown to the player, so the message must be a sentence a player understands.
- Every game's `BRIEF.md` lists its exact `config`, `view`, `actions` and `events`. If a frontend needs something the brief does not give it, write the request in `games/<id>/NEEDS.md` and Claude will add it to the engine and the brief. Do not guess at fields.

## Transport (`platform/transport.js`)

Frontends talk to the engine only through it:

```js
const game = PartyGames.createLocal(GameEngine, { players: 4, names: [...], options: {} });
game.view(p)  game.actions(p)  game.act(p, action)  game.subscribe(fn)  game.isOver()  game.save()  game.restart()
```

`createLocal` is pass-the-phone. Later `createRoom(code)` will return the same interface over the network, so a frontend written against `game.*` works in both.

## Pass-the-phone rules

- Before calling `view(next)` show a **"Pass the phone to <name>"** screen with a button. Secrets must never be on screen while the phone changes hands.
- Hold-to-peek and tap-to-reveal controls are fine for small secrets.
- Timed games show their timer from `view().deadline` (a number of seconds left, computed by the frontend clock) and send a `timeUp` action when it expires. The engine decides what that means.

## Fixtures (how a frontend is built before the engine exists)

Antigravity starts each game by writing `games/<id>/fixtures/<phase>.json`: one `view` object per phase, in exactly the shape the brief describes. Build and polish every screen against those. When `engine.js` lands, swap the fixtures for the real engine. Claude checks the real `view()` output against the fixtures (and the fixtures against the brief) when reviewing.

## Layout of a game folder

```
games/<id>/
  BRIEF.md       rules, theme, screens, engine contract for THIS game (generated; do not edit, send requests in NEEDS.md)
  index.html     the game (Antigravity)
  engine.js      the rules engine (Claude)
  fixtures/      sample views per phase (Antigravity)
  content/       word lists, prompt decks, etc. (see BRIEF; usually Antigravity writes them as JSON)
  test-engine.js engine tests (Claude)
assets/games/<id>/
  manifest.json  image asset list with prompts (generated)
  raw/           raw model output goes here
  generated/     game-ready PNGs + available.json (written by assets/tools/postprocess.py --dir assets/games/<id>)
```

## Going live

When a game is playable, set its entry in `games.json` to `"status": "playable"` and set `"path": "games/<id>/"`. The home page picks it up from there. If a hub cover was generated, set `"cover": "assets/games/<id>/generated/cover.png"`.
