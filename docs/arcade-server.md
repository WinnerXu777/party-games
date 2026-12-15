# Arcade games: server and engine exploration (branch `arcade-games`)

You are picking this up in a separate session. Read `AGENTS.md`, `docs/game-contract.md` and `docs/engine-handoff.md` first. Work only on the `arcade-games` branch (its own working folder is fine). Do not merge to `main`; push the branch and tell the owner when there is something to review.

## What the owner wants
Real-time **2.5D adventure / 闯关 (obstacle-course) party games**: dodge obstacles, jump gaps, collect things, short rounds of about a minute. A group in the **same room** plays on their own phones. These games will sit next to the existing turn-based ones in the same lobby, and will also be played inside **Series mode** (a points table over 5 or 10 games: 1st gets as many points as there are players, down to 1 for last; **already built and live on `main`** and merged into this branch: read `docs/superpowers/specs/2026-12-15-series-mode-design.md`, the "Series mode" section of `docs/game-contract.md`, `server/series.js` and the series code in `server/server.js`).

## The problem
Every current game is turn-based: a player POSTs one action, the server runs the pure engine, and every phone receives the new state over a server-sent-events stream. A dodging game moves many times a second. Sending every frame through that is too slow and the server (zero dependencies, free Render plan, sleeps when idle, rooms in memory) cannot run a shared real-time simulation.

## The architecture the owner agreed in principle (challenge it if you find something better, and write down why)
**Everyone runs the same race on their own phone at the same time.**
- The server picks a `seed`. The course (obstacle positions, coin placements, gaps) is generated deterministically from that seed by a pure module, so every phone sees the identical course. Fair, and no per-frame traffic.
- The simulation (player movement, collisions, scoring) lives in a **pure, deterministic module shared by browser and Node** (for example `games/<id>/sim.js`: `step(state, input, dt)`, fixed time step, no `Math.random`, no `Date.now`). The same module lets the server run computer players headlessly and re-check a human's result.
- Phones send **sparse progress ticks** (distance, alive, score) and a final **result**. Everyone's phone shows a live ranking strip from the ticks. Friends are in the room, so exact positions of others are not needed.
- The server stamps a **start time** so the countdown ends at the same moment everywhere. (Engines cannot read the clock, so the server holds `startAt` beside the engine state and includes it in the snapshot; clients correct for their own clock offset.)
- When all humans have finished (or a time limit passes), the game ends and the engine's `ranking(state)` gives places (`number[][]`, best first, ties share an inner array; see the series design).
- Computer players: the server simulates them headlessly with the same `sim.js` and a controller per level (easy / medium / hard), so their results are real, not faked.
- Cheating among friends is accepted, but reject the impossible: the server knows the elapsed time, so a result faster than the maximum speed allows is refused.

## Hard problems to solve (this is the exploration)
1. **Rate limit.** The server allows 120 requests per minute per IP, and friends in one room usually share one Wi-Fi address, so four phones sending a tick every second would be blocked. Options: batch ticks every 2 to 3 seconds; a separate per-token limit for race ticks; or a WebSocket upgrade handler written without dependencies (the RFC 6455 framing is about 100 lines; Render supports WebSockets). Measure and recommend one.
2. **Clock sync.** Design the countdown so phones start together within ~100 ms: server time in the snapshot, round-trip estimate, shared `startAt`.
3. **Fit with the engine contract.** Prefer keeping `engine.js` pure with the existing hooks (`newGame`, `view`, `actions`, `act`, `isOver`, `waitingOn`, `autoplay`, `onlineOptions`) plus the new optional `ranking` and a small race layer. Phases such as `ready`, `countdown`, `running`, `over` with actions `ready`, `tick`, `finish`. Describe what changes in `server/server.js` and keep those changes small and in a **separate module `server/arcade.js`** with a couple of hook lines in `server.js`, so later merges with `main` stay easy. Series mode is already in `server.js` (`recordSeries`, `chooseNextGame`, `room.series`), so an arcade game must work with it: once the game is over the server calls `engine.ranking(state)`, and a game with a `ranking` function and `maxPlayers >= 2` is eligible automatically.
4. **Disconnects and late phones.** Someone's connection drops mid-run: their phone keeps playing locally and reports when it reconnects, with a cut-off after which the engine uses their last tick.
5. **One shared phone.** Every game page already has a pass-the-phone mode. For arcade games: each player takes a turn on the same seed (time-trial), ranking by result. Keep this working with no server.
6. **Computer players.** Headless controllers per level; check strength spreads (hard should usually beat easy) the way `tools/lib/strength.js` does for other games.

## 2.5D rendering approach (owner's call, change only with a reason)
Plain canvas 2D, no libraries, no build step: lanes drawn with perspective scaling, parallax backgrounds, sprites/shapes from each game's own palette, 60 fps on a mid phone, portrait-first, one-thumb controls (tap left/right halves, swipe, tap to jump), `prefers-reduced-motion` respected, sound off by default with a toggle. Every game has its own look, art, and name; nothing imitates another published game.

## Deliverables on this branch
1. `docs/arcade-contract.md`: the written protocol (state, actions, ticks, `startAt`, result checks, ranking, bots) and the decisions above with the measurements that support them.
2. `server/arcade.js` plus the minimal hook in `server/server.js`, with tests in `server/test-arcade.js` and the existing `node server/test-server.js` (29 tests) and `node server/test-series.js` (13 tests) still passing.
3. **One complete reference game** built on it, end to end, so the next games are copy-and-adapt: suggested a three-lane runner that dodges obstacles for about 60 seconds (working title **Lantern Run**; choose your own original name). Folder `games/<id>/` with `BRIEF.md`, `sim.js`, `engine.js`, `test-engine.js`, `index.html` (pass-the-phone and room mode), `assets/games/<id>/manifest.json`. Register it by running `node tools/scaffold-games.js` (do not hand-edit `games.json`).
4. A short list of the next five games, each as a `BRIEF.md` stub (rules, one-line control scheme, theme, what is different from the reference game). Suggestions: a jump-the-gaps side scroller; a falling-blocks dodger; a coin-collect dash; a hurdle sprint; a door-maze run. Rename anything that sounds like an existing published game.
5. Notes on how the arcade layer interacts with Series (for example: when `recordSeries` runs relative to the last `finish`, what `ranking` returns for a player who disconnected, and any new snapshot fields). Add a test that plays an arcade game inside a 3-game series with computer players.

## Rules
- Run `node tools/test-engines.js <id>`, `node server/test-server.js`, `node server/test-series.js` and `node tools/test-rankings.js` before pushing. Run a headless browser check on the page at 390 px wide (`tools/room-play.js` shows how to drive a room with Playwright; the server allows 120 requests a minute per address, so leave pauses between runs).
- No `Math.random` or `Date.now` in `sim.js` or `engine.js`; no dependencies; no secrets; no real-money wording.
- Commit trailers as the owner's repo history shows; do not open a pull request unless asked.
