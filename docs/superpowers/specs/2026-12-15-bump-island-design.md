# Bump Island: design

Branch `arcade-games`. Approved by the owner in conversation on 2026-12-15.

## Intent

Add a simultaneous-commit party game that is fun with 2 to 8 phones in one room and also counts in Series: everyone secretly plans a push, all pushes play out together, and the last blob on the ice wins. It is the reference for a second family of "sync" games (secret plan, then a shared deterministic resolve), next to the real-time race family (Glowpath, `docs/arcade-contract.md`). It needs no clock sync and no server changes.

## Goals, non-goals, anti-goals

- Goals: 2 to 8 players; pass-the-phone and room mode; computer players (easy, medium, hard); the same deterministic `sim.js` on phones, in tests and on the server; short (about 3 minutes); joins Series automatically through `ranking`.
- Non-goals: real-time play, live aiming while others move, a server clock, new endpoints, a WebSocket.
- Anti-goals: a game that can run forever; a result that differs between devices; any plan visible to others before the reveal.

## Rules

- Round-shaped ice floe, radius 100 units at start. Blobs start evenly spaced on a ring (seat order), all the same mass and size (radius 8).
- **Plan phase:** each live player secretly chooses a direction (0 to 15, sixteen headings) and a strength (1 to 3). Only that player's own plan is in their `view`. The phase ends when every live, connected player has planned (`waitingOn` lists those who have not; `autoplay` plans strength 1 toward the centre for someone who timed out).
- **Bump phase:** every blob gets an opening velocity of `strength * 9` units per second along its heading, then the sim runs 180 fixed steps (3 seconds at 60 per second). Per step: move, friction (velocity times 0.985), blob-to-blob collisions (equal masses, restitution 0.9, equal and opposite impulses, overlap pushed apart half each). Collision pairs are processed in a fixed order (lower seat first) so results do not depend on iteration quirks.
- A blob whose centre is outside the floe radius at the end of any step is out for good (it keeps sliding and is recorded in the path for the animation). A blob that is still alive keeps its position for the next round, with its velocity dropped to zero at the end of the bump phase.
- **Shrink:** after each round the floe radius falls by 12 units (100, 88, 76, ...). Blobs that would then be outside are out. After at most 8 rounds the radius is too small for anyone, so the game always ends: if everyone remaining falls in the same round they tie.
- **Placing:** last standing is first; others by the round they went out, later is better; those who go out in the same round tie and share the place (and share the points in Series).

## Engine contract (`games/bumpisland/engine.js`, `sim.js`)

- `id: "bumpisland"`, 2 to 8 players, `onlineOptions: []`, `botLevels: ["easy","medium","hard"]`.
- Phases: `plan` -> `bump` (the engine has already computed the path; the view carries it for animation) -> `plan` ... -> `over`. The `bump` phase is a short resting phase that any live player can acknowledge with `{type:"next"}`; the default move for a player who does not is that same action.
- Actions: `{type:"plan", dir, strength}` and `{type:"next"}`.
- `view(state, p)`: `{ phase, round, radius, nextRadius, blobs:[{seat,x,y,alive,out_round}], mine:{planned,dir,strength}|null, planned:[bool], last?: { plans:[{seat,dir,strength}], frames:[[ [x,y]... per seat ]] sampled every 3 steps, outs:[{seat,step}] }, ranking?, scores? }`. Other players' plans appear only after the reveal (in `last`).
- `sim.js`: pure, UMD, no `Math.random`, `Date.now`, `performance`, trig, `pow`, `exp`, `log`, `hypot`, `**`; only `+ - * /`, `floor/min/max/abs` and `Math.sqrt`. Headings come from a constant table of 16 unit vectors. State is plain JSON.
- Computer players: easy random, medium aims at the nearest rival's far edge, hard tries all 48 plans against the predicted plans of rivals (each rival assumed to aim at the nearest blob with strength 2) using the shared sim and scores by survival and opponents out.

## Constraints

- Rules in `AGENTS.md` and the task brief: no dependencies, no secrets, no real-money wording, original names and art, no `Math.random` or `Date.now` in `sim.js` or `engine.js`.
- Commit trailers follow `git log`. Work stays on `arcade-games`; no merge, no PR.
- `games.json` is changed only by `node tools/scaffold-games.js`.

## Approaches considered

1. **Secret plan, shared resolve (chosen).** Uses the existing turn engine hooks; no clock; works on a slow phone; computer players can run in the same path.
2. **Real-time drag-and-bump in one shared arena.** More exciting, but needs phones to exchange inputs about ten times a second (not supported by the current server limits) and hurts on the free plan.
3. **Strict turns (one blob moves at a time).** Trivial, but eight players wait seven turns per round; the simultaneous reveal is the point of the game.

## Deliverables

`games/bumpisland/{BRIEF.md, sim.js, engine.js, test-engine.js, index.html}`, `assets/games/bumpisland/manifest.json`, one line in `tools/scaffold-games.js` (`ROOM_OPTIONS` is not needed: no options), regenerated `games.json`, a short section in `docs/arcade-contract.md` (or its sibling) on the simultaneous-commit family, a test that plays it in a 3-game series with computers, and a 390 px browser check (`tools/bump-ui.js`).

## Left to the builder

Exact friction and impulse constants (tuned so a strength-3 push from the rim reaches the opposite rim and bots do not all survive), the art manifest, and sound.
