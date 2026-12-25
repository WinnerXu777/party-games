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

`createLocal` is pass-the-phone. Room play uses `PartyGames.createRoom / joinRoom / resumeRoom` (see `platform/transport.js`): the room object has `view()`, `subscribe(fn(snapshot, events))`, an async `act(action)` that rejects with the engine's plain-language error, plus `start/leave/kick/skip/lobby/rematch/next/react`. In a room each phone is one fixed seat and the server sends only `view(state, seat)`, so never render from anything else.

### Optional engine hooks for room play

- `onlineOptions: ["dice"]`: the only `config.options` keys a room host may set (the server picks the seed itself).
- `waitingOn(state) -> [seat]`: who the game is waiting for right now.
- `autoplay(state, seat) -> action | null`: the default move for a player who is offline or has left, so nobody is stuck. The server plays it after about 25 seconds, or when the host taps Skip.
- `botLevels: ["easy","medium","hard"]`, `botDecide(view, level, mem, rng) -> action`, `botObserve(view, events, level, mem)` (optional): computer players. A bot only gets `view(state, seat)` plus its own JSON notebook `mem`, never the hidden state. See `docs/bots.md`. A game without `botDecide` cannot be started with computer players in the room.

A game is available online when `games/<id>/engine.js` exists and its page follows the room (below). Midnight Manor is the reference (`games/manor/index.html`, "online rooms" section).

- `deadline(state) -> null | { key, ms, action }` (optional): a time limit for the current phase, for games that need a hard clock (a word round, a quick pick). An engine cannot read the time, so it only describes the limit: `ms` is how long the phase may last, `key` is any string that **changes whenever a new timed phase starts** (for example `"round3:write"`), and `action` is the move to play when time is up (for example `{ type: "timeUp" }`). Return `null` when nothing is timed (including when the game is over). The server starts the clock when the key changes, puts the time left in every snapshot (`clock: { key, ms, msLeft }`), shows a countdown in the room pill, and when it runs out plays `action` with **seat `null`** (the clock itself): your `act` must accept it from `null` and refuse it from a player, and must move the state on so the next call to `deadline` returns a new key or `null`. A move that leaves the key unchanged does not restart the clock; an `action` that throws is logged and does not ring again. Pass-the-phone play has no server: the page runs its own timer from `deadline(...).ms` and plays the same action itself with `game.act(null, action)`. Tested in `server/test-server.js` ("deadline: ...").
- `rehearse(state, rng) -> { seat, action }` (optional, tests only): the next step a game could take, for games in which things happen because people stand somewhere or because time passes (One Too Many). `seat` may be null.
- `where: { ms, copy, tick }` (optional): players walk through the same place and see each other. Positions travel outside the state; see the top of `server/where.js`.
- `ranking(state) -> number[][]` (required for games that take 2 or more players): who finished where, once the game is over. Best place first; seats that tied share one inner array; every seat appears exactly once, for example `[[2], [0, 3], [1]]`. The server calls it when the game ends and turns places into **series points** (see below). If a declared winner exists (`state.winner` is a seat number) that seat must be in the first group. It must not change the state. Co-op and solo games set `series: false` instead.
- `series: false` (optional): keeps a co-op or solo game out of series mode.

### Series mode (points across several games)
The host can start a series from the room lobby: 3, 5 or 10 games, a list of games that may come up, and random or host-picked order. After each game the room shows places, points and a running total; after the last game it shows a podium. With *n* players first place gets *n* points down to 1 for last. Tied seats share the average of the places they cover (two tied for first of four: 3.5 each). A player who left mid-game finishes below everyone who stayed. Totals are kept on the server per player, not per seat, so seats shifting between games is safe. A game page needs no changes: the lobby, `platform/room-shell.js` and `platform/finish.js` draw it. The logic is `server/series.js` (design: `docs/superpowers/specs/2026-12-15-series-mode-design.md`). `tools/test-engines.js` checks that every game with `ranking` returns a valid one and that every 2+ player game has `ranking` or `series: false`.

**Choosing the next game.** The series order is `"vote"` (the lobby default: three cards drawn from the host's list, games not yet played first; everyone taps one, the most votes wins, ties are settled by chance, and the vote closes when everyone has voted or after 20 seconds, ignoring people who did not vote), `"random"` (the server picks) or `"host"` (the host picks). The host can still choose any game instead of voting. The snapshot carries `offer: { ids, votes, voted, of, mine, ms, msLeft }` while a vote is open.

**Skipping a game.** During any game every person at the table can tap the room pill and then **Vote to end this game** (`room.skipVote()`; tap again to take it back). When more than half of the people agree (computers do not vote), the game ends with no points and no step toward the series total, the skipped game is not offered again straight away, and the room goes back to the lobby with `skipped: true`. The snapshot carries `skip: { votes, need, mine }` while a game is running. A game page needs nothing for this: the panel behind the pill has the button.

### Real-time race games (arcade)
Games where every phone plays at the same moment (dodge, jump, collect) follow `docs/arcade-contract.md`: the engine replays each phone's **input log** through a shared `sim.js` instead of taking turns, the server stamps the race clock (`server/arcade.js`) and runs the computer players, and race calls have their own rate budget. `games/glowpath/` is the reference; `tools/measure-arcade.js` holds the measurements behind the design.

Games where everyone decides secretly at the same time but then watches one shared result (Bump Island) need no race protocol: wait on several seats at once and resolve when the last has acted. See section 10 of `docs/arcade-contract.md`.

### Room play with a few lines: `platform/room-shell.js`

A pass-the-phone page can join rooms by calling `RoomShell.boot("<id>", game => {...})` (see the header of `platform/room-shell.js`). It returns true when the URL has `?room=CODE` and hands the page a `createLocal`-shaped `game` backed by the room, so the page's own rendering keeps working. The shell also adds the room pill at the top (code, who the table is waiting for, connection; a tap opens the players, the vote to end the game and Leave), the buttons after a game, stickers, and the lobby redirects of the contract below. `games/hex/index.html` is the smallest example. Games with secrets still need their own pass-the-phone gates skipped in room mode (the phone is one fixed seat).

### The shared lobby (`lobby/index.html`)

A room is a group of friends first; the game is picked inside it. The lobby owns make/join, the code and invite link, the people list, the game picker (from `games.json`: a game is pickable online when the server has its `engine.js`) and Start. Per-game host options come from `roomOptions` in `games.json` (`[{key, label, choices:[{v,label}]}]`, and the engine lists the same keys in `onlineOptions`).

When the host starts, every phone is sent to the game's page with `?room=CODE`. A game page in room mode must:

1. Read `PartyGames.loadSession()` (shared with the lobby). If `?room=` has no matching session, send the visitor to `../../lobby/?room=CODE` to join.
2. `PartyGames.resumeRoom(session)`, render only from `room.view()`, send moves with `room.act(action)`.
3. When the snapshot's `status` is `"lobby"` (or `gameId` is not this game), call `room.close()` and go to `../../lobby/?room=CODE`.
4. On game over, show the result; the host gets **Play again** (`room.rematch()`: same game, same options, at once) and **Another game** (`room.lobby()`); everyone else is carried along by rule 3, or by a new `game` number in the snapshot. `room-shell.js` does all of this.
5. Offer Leave (`room.leave()` then `PartyGames.clearSession()`).

## Room extras: waiting, moving on, the ending, watching

Everything here is optional for an engine and a page, and every part works without the others. `games/lonely/` (everyone at once) and `games/bank/` (turns) use all of it: copy from them. The server side is `server/table.js`.

**To connect a game, in short:**

1. Page: load `<script src="../../platform/finish.js"></script>` after `music.js`.
2. Page: put the main button of every screen in `<div class="pg-act">…</div>`. Delete your own `position: fixed` rows and any padding that was there for the old room bar at the bottom.
3. Page: replace the game-over screen with `PGFinish.show(mount, { game, score })`.
4. Page: mark the button that ends a reveal `data-pg-next` and show it on **every** phone. Engine: export `autoNext(state)`.
5. Engine: export `awards(state)`, and `used(state)` if it draws from a list of questions or words.
6. Run `node tools/test-table.js <id>`, then `H=664 ROOM=3 node tools/look-check.js <id>` (needs a room server, see the top of that file).

### Who are we waiting for

The snapshot carries `waiting: [seats]`, made from `waitingOn(state)`. The pill shows a grey face with a pencil for everybody who still has to choose and a bright one with a tick for everybody who is done; after 15 seconds the late faces wobble and the host can tap one to buzz that phone. When it is one person's turn (`view.turn` is a seat number) only that face is shown. So **do not write "Waiting for …" on the page as well.**

- `hideWaiting(state) -> boolean`: return `true` while that list would give a secret away (night in Werewolf, the saboteur choosing in Operation Redact: `server/table.js` covers those two until their engines say it themselves). Ask yourself: does *who is still busy* tell the table who has the special role?

### The pinned action row

`<div class="pg-act"><button class="btn-primary">Roll</button></div>` (`platform/ui.css`). It stays at the bottom of the screen however long the page is. One main button; two when they are one choice (Roll / Bank). A smaller helper gets `class="pg-side"`; one short line above the buttons is `<p class="pg-act-note">`. The buttons keep your game's look. `--pg-act-bg` on `:root` gives the row a background, for example `linear-gradient(transparent, #141217 45%)`. `finish.js` keeps as much room under the page as the row is high. Only one row should be on the screen at a time, and the row must not sit inside an element with a `transform`, `filter` or `backdrop-filter`, because it would then be pinned to that element (`ui.css` already turns a `.screen-enter` slide into a fade).

A 390 × 664 screen (an iPhone with Safari's bars showing) has 46 px of pill on top and about 76 px of button row below: the thing the player has to look at must fit in the 540 px between them. Shrink scenery and score lists inside `@media (max-height: 760px)`.

### Rounds that move on by themselves

- `autoNext(state) -> null | { key, seat, action, after }`: return this while the only thing left to do is to press on after a reveal. `key` changes for every new pause (`"reveal" + round`), `seat` is the seat your `act` accepts the action from (`null` for the clock), `action` is for example `{ type: "next" }`, and `after` is how many milliseconds your reveal animation takes.

When the animation has ended a ring fills round every phone's `[data-pg-next]` button for 8 seconds and then the server plays the action. If everybody here has tapped, it moves on at once. Anybody can tap **Wait** once per round, which stops the ring until they tap Next. The shell draws the ring, the count and the Wait button and catches the tap; the button's own click handler only runs when the game is played on one phone. Leave `autoNext` out where people need to talk for as long as they like: the Werewolf debate, the questions in Two Truths, Hot Potato. A phone that passes from hand to hand never moves on by itself.

While `autoNext` gives something, `waiting` is empty, because nobody is holding the game up.

A tap on Next, a vote or a new watcher does **not** redraw your page (`subscribe` is only called when your view, the players or the events changed), so a running reveal is not cut short.

### The shared ending: `platform/finish.js`

```js
if (v.phase === "over") {
  PGFinish.show($("#end"), { game, title: "The vault is open", score: seat => v.scores[seat] + " points" });
  return;
}
```

Third, second and first hop onto their blocks with a drum roll (about four seconds, a tap skips it), the winner cheers and the one in last place is patted by a neighbour. Below that come the awards, Save picture (1080 × 1350) and the buttons: Play again and Another game for the host, I'm in for the guests; in a series the running total and Next game. Call `show` on every redraw. Remove your own ranking list, winner banner, confetti, win sound and Play Again button. If the game has an ending of its own that is worth seeing (the solution of a case, the full drawing chain), show it first or pass it as `details: "<html>"`, which is folded under "All the numbers".

- Co-op and solo games: `together: { won: true, line: "13 of 25 lanterns" }`. Everybody stands on one block, no places.
- One phone: `setup: () => {…}` adds "Change players"; Play again calls `game.restart()` unless you pass `again`.
- A page that does not hold a `createLocal()` game passes `ranking` and `awards` itself (see `games/lonely/index.html`).
- `quiet: true` when your page plays its own sounds. `PGFinish.hide()` when you leave the screen another way.
- Colours: `--fin-accent`, `--fin-on-accent`, `--fin-block`, `--fin-card`, `--fin-line`, `--fin-paper` on `:root`. All of them have defaults mixed from your text colour.

`awards(state) -> [{ seat, title, detail, vars }]`: things that really happened in this game, best first. List every one that somebody earned, more than one per player if you can: the server hands out **at most one per player and each title once**, so that as many players as possible get one. No filler: a player who earned nothing gets nothing. `title` is at most 28 characters ("Nerves of steel"); `detail` is one short sentence with numbers as `{n}` placeholders filled from `vars`, so that it can be translated ("Banked {n} in one turn", `vars: { n: 1100 }`). Awards should be fun for the player in last place too. Keep counters in the state when the history does not hold enough, and cope with a saved game that does not have them.

### Not the same questions again: `platform/seen.js`

- `used(state) -> [numbers]`: the positions in your list that this game has shown. `newGame` gets the ones to leave out as `config.options.avoid` (always filter it, and start over when fewer than one game's worth is left). Load `seen.js` on the page and nothing else is needed: it is remembered on the phone, and in rooms the host's phone supplies it. Append new items at the **end** of a list, since the numbers are positions.

### Late guests watch

Somebody who joins during a game watches it: they get `view(state, null)`, twelve at most, and a seat when the next game is set up. In the snapshot `you` is `null` and `watching` is `true`; on the page `game.me` is `null` and `game.watching` is `true`. So:

- `view(state, null)` must hold nothing that any player is not allowed to see, and must not pretend to be a seat (`me: state.turn` is wrong). `tools/test-table.js` checks every engine.
- The page must be able to draw it: no hand, no buttons, just the table (`body` has the class `pg-watching`, so CSS can hide a pad of controls). If it throws, the shell shows a plain board with the players instead. Say what is going on ("3 of 5 have locked in a number").

### Stickers and secrets

Players can send one of six stickers with their own animal. They stay hidden while somebody types, while a phase listed in `PGMusic.at(v, { secret: [...] })` is waiting for this player, and after `RoomShell.secret(true)` (switch it off again with `RoomShell.secret(false)`), for a page that shows a secret at another moment.

### Sound

The podium, the soft tick when it becomes your turn and the nudge are played by the platform. A game's own largest reveal (the last lot, the showdown, the werewolf vote) gets about two seconds of near silence before it: call `PGMusic.duck(2000)`, wait two seconds, then show the result and play its sound. Once or twice in a game, not every round. With reduced motion, show the result at once.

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

## Landscape

The installed app now rotates (`orientation: "any"` in `manifest.webmanifest`). Pages are portrait-first and only a few have a real sideways layout: Mini Golf, Mancala, Hex Chain, Dune Derby, Glowpath, Bump Island, Bullseye Breeze and Boomhill. Each puts the picture on the left and the controls on the right inside `@media (orientation: landscape) and (max-height: 520px)`. The room pill (`platform/room-shell.js`) moves to the bottom-left corner in that mode, and a `.pg-act` row takes the right half. Other games still work when turned sideways (they scroll) but are not designed for it; add a block like the ones above and list the page in `tools/landscape-ui.js` when you give one a layout.
