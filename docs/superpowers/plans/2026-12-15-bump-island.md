# Bump Island Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (the owner said "start", so this is executed natively, in this session).

**Goal:** Ship Bump Island (`games/bumpisland`): secret plan, shared deterministic resolve, last blob standing wins; pass-the-phone and room mode, computer players, Series.

**Architecture:** `sim.js` (pure physics, shared by phones, engine, bots, tests) -> `engine.js` (turn-contract engine with simultaneous commit) -> `index.html` (canvas page). No server code changes: the existing `waitingOn`/`autoplay`/bot hooks cover room play.

**Tech Stack:** Vanilla JS, Node for tests, Playwright for the 390 px check.

**Spec:** `docs/superpowers/specs/2026-12-15-bump-island-design.md`

## Global Constraints

- No `Math.random`, `Date.now`, `performance`, timers, trig, `pow`, `exp`, `log`, `hypot`, `**` in `sim.js` / `engine.js`; only `+ - * /`, `floor/min/max/abs`, `Math.sqrt`.
- No dependencies, no secrets, no real-money wording, original names and art.
- Branch `arcade-games` only; no merge, no PR. `games.json` only via `node tools/scaffold-games.js`.
- Commit trailers: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01WVxaGzSR5fiqbz5YTySzC9`.
- Must keep passing: `node server/test-server.js` (29), `node server/test-series.js` (13), `node tools/test-rankings.js`, `node tools/test-engines.js`, `node server/test-arcade.js`.

## Review Focus

- Two blobs on exactly the same spot, or exactly overlapping with zero velocity: no NaN, they separate by a fixed rule.
- A player who leaves or times out mid-plan: `autoplay` gives a legal plan; the game still ends.
- Everyone remaining falls in the same round: tie for the best of those places, valid `ranking`.
- Round 8 reached with several survivors: game ends, survivors tie first.
- A plan sent by a dead player, twice, or with `dir`/`strength` out of range: refused with a plain sentence, state unchanged.
- Another player's plan never appears in `view(state, p)` before the reveal (including `waitingOn`-style flags: only booleans).

## Tasks

### Task 1: `sim.js` physics
**Files:** Create `games/bumpisland/sim.js`, `games/bumpisland/test-engine.js` (sim section).
**Interfaces (produces):** UMD `BumpSim` with constants `R0=100, SHRINK=12, BLOB_R=8, STEPS=180, SAMPLE=3, MAX_ROUNDS=8, FRICTION=0.985, PUSH=0.4, RESTITUTION=0.9`; `HEADINGS` (16 literal unit vectors, clockwise from up), `startBlobs(n) -> [{x,y,alive:true}]` (ring radius 60, seat 0 at top, literal table per n), `radiusFor(round) -> number`, `resolve(blobs, plans, radius) -> {blobs, frames, outs}` (`plans[i]` null or `{dir 0..15, strength 1..3}`; `outs:[{seat,step}]`, out blobs stop being simulated; end-of-round velocity dropped), `shrink(blobs, radius) -> outs`, `towardCentre(blob) -> dir`.
- [ ] Failing tests: solo push of strength 3 from the ring travels 60 to 80 units; equal head-on pushes bounce apart symmetrically; two blobs on the same spot separate with finite numbers; blob pushed off the rim is out with a step number; `resolve` does not mutate inputs; same inputs give identical JSON; source scan finds no forbidden functions.
- [ ] Implement `sim.js`; pairs processed `i<j`; zero distance uses a fixed axis (seat order).
- [ ] Run `node games/bumpisland/test-engine.js` until green; commit.

### Task 2: `engine.js`
**Files:** Create `games/bumpisland/engine.js`; extend `test-engine.js`.
**Interfaces (consumes):** `BumpSim`. **Produces:** `GameEngine` per spec: `id "bumpisland"`, 2 to 8 players, `newGame/view/actions/act/isOver/waitingOn/autoplay/ranking`, phases `plan -> bump -> plan ... -> over`, actions `{type:"plan",dir,strength}` and `{type:"next"}` (the bump phase waits for every live player's `next`).
- [ ] Failing tests: plans hidden until reveal (`view` only has own plan and booleans); resolve happens when the last live player plans; refused actions (dead, twice, out of range, wrong phase) with unchanged state (deepFreeze); `autoplay` is legal; game ends within 8 rounds under random play at 2 to 8 players; ranking groups (later out is better, same round ties, survivors first) and `Series.validRanking`; all-fall-together tie; round-8 survivors tie.
- [ ] Implement; `view` has no `turn` key; `last.frames` rounded to 2 decimals in the view only.
- [ ] Run tests and `node tools/test-engines.js bumpisland`; commit.

### Task 3: computer players
**Files:** Modify `engine.js` (`botLevels`, `botDecide`); extend tests.
- [ ] Failing tests: every level returns a legal plan from a view; over 40 seeded 4-player games with one bot of each level plus a random player, hard beats easy and average placing is ordered hard < medium < easy (lower is better), with thresholds set from a first measurement.
- [ ] Implement: easy random; medium aims at the nearest rival's far side with strength 2 and falls back to `towardCentre` if the solo run would leave the floe; hard scores all 48 plans through `BumpSim.resolve` against predicted rival plans (nearest-rival aim, strength 2).
- [ ] Run; commit.

### Task 4: BRIEF, art manifest, registration, series test
**Files:** Create `games/bumpisland/BRIEF.md`, `assets/games/bumpisland/manifest.json` (+ `raw/.gitkeep`, `generated/.gitkeep`); Modify `server/test-arcade.js` (series test) or add `server/test-bump-series.js`; regenerate `games.json` via `node tools/scaffold-games.js` (needs the `index.html` from Task 5 first).
- [ ] Write BRIEF in the Glowpath format (Players, Modes, Owner split, theme table, rules, screens, engine contract).
- [ ] Test: a 3-game series in a real room with one person and computers where Bump Island is one of the games; points sum to 6 per game; passes.
- [ ] Commit.

### Task 5: `index.html`
**Files:** Create `games/bumpisland/index.html`; `tools/bump-ui.js` (Playwright, 390 px).
**Consumes:** `GameEngine`, `BumpSim`, `PartyGames.createLocal`, `RoomShell.boot`.
- [ ] Screens: setup (players 2 to 8), pass-the-phone gate per planner, plan (floe canvas with a 16-direction ring and 3 strength buttons >= 44 px, Lock in), bump animation from `last.frames`, round recap, results with places, how to play. Games link `../../`; reduced motion respected; no sideways scroll at 360 px.
- [ ] `tools/bump-ui.js`: pass-the-phone game to the end; room with one person and two computers; no page errors, no sideways scroll, all buttons >= 44 px.
- [ ] Run `node tools/scaffold-games.js`; run every check in Global Constraints; commit and push.

### Task 6: docs
**Files:** Modify `docs/arcade-contract.md` (new short section "Secret-plan games") and `docs/game-contract.md` (one line).
- [ ] Write what the family is, when to choose it over the race protocol, and the Archery / Marble Drop follow-ups; push.
