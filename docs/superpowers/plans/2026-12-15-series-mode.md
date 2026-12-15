# Series Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A host can run a room as a series of 3, 5 or 10 games; each game's finishing places become points (n for first down to 1), with a running table and a final podium.

**Architecture:** A pure module `server/series.js` holds the points maths and the series state machine. `server/server.js` keeps one `series` object per room, records a ranking when a game ends and exposes it in every snapshot. The lobby page and `platform/room-shell.js` render it; no game page changes.

**Tech Stack:** Node (zero dependencies), vanilla browser JS, existing test files (`server/test-server.js`, `tools/test-engines.js`), Playwright for one UI check.

**Spec:** `docs/superpowers/specs/2026-12-15-series-mode-design.md`

## Global Constraints

- Zero npm dependencies; vanilla JS; no build step.
- Engines never call `Math.random` or `Date.now`; `ranking(state)` is pure and must not mutate state.
- Points: n players, 1st gets n, 2nd n-1 … last 1. Tied places share the average of the points those places are worth (two tied for first of 4 players: 3.5 each). A player who left mid-game ranks below everyone who stayed.
- Totals are keyed by a per-player id, never a seat number.
- Series lengths offered: 3, 5, 10 (server accepts 1 to 20). Order: `"random"` or `"host"`.
- No real-money wording. Plain-language errors, sentence case, the lobby's existing voice. Mobile first: 360 px wide, no sideways scroll, 44 px targets.
- Rate limit is 120 requests/minute per address: nothing may poll.
- Commits end with the two trailer lines the session requires.

## Review Focus

1. The host leaves mid-series: the next human becomes host and the series (totals included) survives.
2. A player leaves the lobby between games, so seats shift: totals stay with the right people and the next game is chosen for the new head count.
3. An engine's `ranking` throws or returns something that is not a partition of the seats: the game is not counted and the series continues.
4. Nothing in the pool fits the current group (for example computers present and every remaining game lacks them): the host sees why and can still pick any fitting game by hand.
5. A phone refreshes while the results sheet is open: the snapshot alone rebuilds it.

---

## File Structure

- Create `server/series.js`: pure functions below. Create `server/test-series.js`: its unit tests.
- Modify `server/server.js`: player ids, `room.series`, `POST /series`, record on game over, next-game selection on lobby return, snapshot field.
- Modify `server/test-server.js`: HTTP-level series tests.
- Modify `platform/transport.js`: `room.series(cfg)`.
- Modify `lobby/index.html`: Series panel and standings.
- Modify `platform/room-shell.js`: "Game 3 of 5" in the bar, results sheet, host button label.
- Modify engines (list in Task 5): add `ranking`; co-op engines add `series: false`.
- Modify `tools/test-engines.js`: validate `ranking`. Modify `docs/game-contract.md`.

### Task 1: Points and series logic (`server/series.js`)

**Files:** Create `server/series.js`, `server/test-series.js`.

**Interfaces:**
- Produces (`module.exports`):
  - `pointsFor(groups: number[][], n: number): number[]` points per seat 0..n-1. `groups` is best-first, tied seats share an inner array, and must cover every seat exactly once.
  - `validRanking(groups: any, n: number): boolean` true iff `groups` is a non-empty array of non-empty arrays of integer seats forming a partition of 0..n-1.
  - `eligible(E: Engine): boolean` true iff `E.minPlayers >= 2 && E.series !== false`.
  - `newSeries({ total: number, pool: string[], order: "random"|"host" }): Series` where `Series = { total, played, order, pool, used: string[], scores: {[playerId]: number}, last: null|{gameId, places: {id, place, points}[]}, done: boolean }`. Throws `Error` with a plain sentence if `total` is not an integer 1..20, `pool` is empty, or `order` is not one of the two.
  - `recordGame(series: Series, o: { gameId: string, ids: string[], groups: number[][]|null }): Series` returns a new object. If `groups` is not a valid ranking for `ids.length` it returns the series unchanged. Otherwise adds points, increments `played`, pushes `gameId` to `used`, sets `last` (place is 1-based, ties share the lowest place number), sets `done = played >= total`.
  - `pickNext(series: Series, engines: {[id]: Engine}, n: number, hasBots: boolean, rng: () => number): string|null` chooses from `pool` the ids with `eligible`, `minPlayers <= n <= maxPlayers`, and `botDecide` when `hasBots`; prefers ids not in the current cycle of `used` (cycle resets once every fitting id has been used); returns `null` if none fit.
  - `publicView(series: Series, players: {id: string}[]): object|null` returns `{ total, played, order, pool, done, scores: number[] /* by seat */, last: null|{ gameId, places: {seat, place, points}[] } }`, dropping people no longer in `players`.

- [ ] **Step 1: Write failing tests in `server/test-series.js`** (plain `assert`, same style as `server/test-server.js`): `pointsFor([[2],[0],[1],[3]],4)` equals `[3,2,4,1]`; `pointsFor([[0,1],[2],[3]],4)` equals `[3.5,3.5,2,1]`; all four tied gives `[2.5,2.5,2.5,2.5]`; `validRanking` rejects a missing seat, a repeated seat, an empty group, a non-array; `newSeries` throws for total 0, 21, empty pool, bad order; `recordGame` with an invalid ranking leaves `played` at 0 and returns the same totals; three recorded games with `total: 3` make `done` true and totals add up; `pickNext` returns `null` when `hasBots` and no pool engine has `botDecide`, never returns a game whose `maxPlayers < n`, and over 6 calls with a 3-game pool and a seeded rng returns each id twice (no repeat before the cycle ends).
- [ ] **Step 2: Run `node server/test-series.js`.** Expected: fails with "Cannot find module './series.js'".
- [ ] **Step 3: Implement the functions above.** Ties: average of the points for positions the group occupies. Place numbers are 1-based and tied seats share the lowest.
- [ ] **Step 4: Run `node server/test-series.js`.** Expected: every test prints `ok`, exit code 0.
- [ ] **Step 5: Commit** (`server/series.js`, `server/test-series.js`).

### Task 2: Server integration (`server/server.js`, `server/test-server.js`)

**Files:** Modify `server/server.js`, `server/test-server.js`.

**Interfaces:**
- Consumes: Task 1 exports.
- Produces: `POST /api/rooms/:code/series` with body `{ token, total, pool, order }` (start or replace, host only, lobby only, only while no game has been played) or `{ token, off: true }` (clear, host only, lobby only). Returns `{ ok: true }`. `snapshot.series` is `publicView(...)` or `null`. Each player object gets an `id` (16 hex chars) at creation (`makePlayer`, `makeBot`); `snapshot.players[i]` also carries `id`.

- [ ] **Step 1: Write failing tests in `server/test-server.js`:** (a) a non-host calling `/series` gets 403; (b) `/series` with `total: 3`, a pool of ids that are engines, order `"random"` sets `snapshot.series.total === 3` and, with two humans in the room, `gameId` is already selected from the pool; (c) calling it after a game has been played gives a 400 with a plain sentence; (d) `{ off: true }` clears it; (e) the series end to end: host plus one computer play three games of a pool of rankable two-player games to the end through the API (reuse whichever helper this file already uses to play a game to its end), and after each game `snapshot.series.played` goes 1, 2, 3, `scores` sum to `3 * (n*(n+1)/2)` when every game ranks without ties, `done` is true after the third and `last.places` is set; (f) a guest who leaves while the room is in the lobby between games disappears from `scores` and the other players keep their totals; (g) the host leaves mid-series and the next human host sees the same `series.total` and `played`; (h) a game whose engine `ranking` throws (stub an engine) ends with `played` unchanged and the room still returns to the lobby.
- [ ] **Step 2: Run `node server/test-server.js`.** Expected: the new tests fail.
- [ ] **Step 3: Implement.** In `applyAct`, when the status turns `"over"` and `room.series && !room.series.done`, compute `groups` with `E.ranking(state)` inside `try/catch` (a throw means `null`), append every seat whose player has `left` as a final tied group (and remove them from earlier groups), then `room.series = recordGame(room.series, { gameId: room.gameId, ids: room.players.map(p => p.id), groups })`. In `rematchRoom`, after filtering leavers, if a series is active and not `done`, set `room.gameId`/`room.engine` to `pickNext(...)` (leave them as they were if it returns `null`) and reset `room.options`; if the series is `done` the lobby is a normal lobby and `series` stays in the snapshot until the host clears it or starts a new one. `startRoom` is unchanged. In the `series` handler validate `pool` to ids that are engines and `eligible`, silently dropping others, and refuse with "Pick at least one game for the series." if none remain. Add the endpoint to the header comment and the route table.
- [ ] **Step 4: Run `node server/test-server.js`.** Expected: all pass (20 existing plus the new ones).
- [ ] **Step 5: Commit.**

### Task 3: Client transport (`platform/transport.js`)

**Files:** Modify `platform/transport.js`.

**Interfaces:** Produces `room.series(cfg: { total: number, pool: string[], order: "random"|"host" } | { off: true }): Promise<void>` calling `/series` with the room token, same style as `room.select`. Update the usage comment block.

- [ ] **Step 1: Add the method beside `select`.**
- [ ] **Step 2: Run `node server/test-server.js` and `node tools/test-engines.js hex`.** Expected: still pass (transport is browser code and has no direct test; Task 4 exercises it).
- [ ] **Step 3: Commit.**

### Task 4: Lobby panel and room-shell results (`lobby/index.html`, `platform/room-shell.js`)

**Files:** Modify `lobby/index.html`, `platform/room-shell.js`. Create `tools/series-ui.js` (Playwright check).

**Interfaces:** Consumes `snapshot.series` and `room.series(cfg)`.

- [ ] **Step 1: Write `tools/series-ui.js`** (Playwright; start with `BOT_DELAY_MS=100 PORT=8791 node server/server.js`, run with `NODE_PATH=$(npm root -g)`): one host browser at 390x844 creates a room, adds one computer, enables the Series panel, picks 3 games, taps Start, plays the first game to its end using `tools/room-play.js`'s `MOVES` helpers, and asserts: the lobby panel shows "Game 1 of 3" before start; the bar shows "Game 1 of 3" during play; after game over the results sheet appears with the text "Points" and one row per player; the host button reads "Next game"; the lobby then shows "Game 2 of 3" and a standings table with the same totals; no `pageerror`, no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`). Save screenshots of the panel and the sheet to the scratchpad.
- [ ] **Step 2: Run it.** Expected: fails (no Series panel).
- [ ] **Step 3: Implement the lobby.** Before any game is played and no series exists, a panel "Play a series" with length buttons 3, 5, 10, an order choice (Random games, I pick each game), and a checklist of eligible games for the current head count (all ticked), then a "Start series" button (calls `room.series`); with a series: a standings table (rank, name, points) and a line "Game {played+1} of {total}"; when `done`, a podium (top three) and buttons "New series" and "Done". Host only gets controls; others see the table. The "Start {game}" button text becomes "Start game 2 of 5: {name}". Explain a `null` next game in plain words ("No game in your list fits {n} players with computers. Pick one below.") and keep the manual game cards usable.
- [ ] **Step 4: Implement the room shell.** The bar shows "Game {played+1} of {total}" while playing; when `snap.status === "over"` and `snap.series && snap.series.last`, open a bottom sheet once per game (`aria-modal`, closable, reachable again from a "Scores" button in the bar) listing places, this game's points, and totals; the host button reads "Next game" (or "Final scores" when `done`) and still calls `room.lobby()`.
- [ ] **Step 5: Run `tools/series-ui.js`.** Expected: all assertions pass; open both screenshots and check nothing is cut off or overlapping the bar.
- [ ] **Step 6: Commit.**

### Task 5: Rankings in engines and the harness

**Files:** Modify `docs/game-contract.md`, `tools/test-engines.js`, engines: clock, beat, dice, skull, bluff, eights, auction, holdem, blackjack, minigolf, hex, mancala, ultgrid, fleet, wager, hottake, likely, fib, fakenews, caption, clue, odd, potato, m24, dial, wolf, spies, missions, quickdraw, timeline, deepsea. Co-op or solo engines (blind, circuit, ladder, c24) get `series: false`.

**Interfaces:** Produces optional `E.ranking(state: State): number[][] | null` (best place first, tied seats share an inner array, covers every seat). Defined only after the game is over; before that it may return `null`.

- [ ] **Step 1: Extend the harness.** In `tools/test-engines.js`, after a game reaches `isOver`, if `E.ranking` exists call it and assert `validRanking(groups, n)` (from `server/series.js`); also assert it does not mutate the state (compare a JSON snapshot before and after).
- [ ] **Step 2: Run `node tools/test-engines.js clock`** after adding `ranking` to clock first (order by `scores` descending, ties together) as the model for the rest; Expected: pass.
- [ ] **Step 3: Add `ranking` per engine** using the score or elimination data the engine already holds: score-based games order by score descending; elimination games order by survival (last out is worst, the winner first); winner-only games return `[[winner], [everyone else]]`. For games where order of elimination is not stored, add it to state (an `out` list, append-only) rather than guessing. Games with no sensible order set `E.series = false`.
- [ ] **Step 4: Run `node tools/test-engines.js`** (all). Expected: every engine passes, 0 failed.
- [ ] **Step 5: Update `docs/game-contract.md`** with the `ranking` and `series` hooks and the points rule, in the same style as the other hooks.
- [ ] **Step 6: Commit** (engines in one commit per three or four games).

### Task 6: Whole-feature verification and push

- [ ] **Step 1:** Run `node server/test-series.js`, `node server/test-server.js`, `node tools/test-engines.js`, `node tools/build-content.js --check`, `node tools/scaffold-games.js` (registry unchanged apart from nothing). Expected: all pass.
- [ ] **Step 2:** Run `tools/series-ui.js` again and `tools/room-play.js skull 2 400` (shared shell still works with no series).
- [ ] **Step 3:** `git push origin main`; then read Render's deploy via the Render connector and check `/api/health`.
