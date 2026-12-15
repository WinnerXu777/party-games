# Bullseye Breeze: design

Branch `arcade-games`. Second game of the secret-plan family (see `docs/arcade-contract.md` section 10 and `2026-12-15-bump-island-design.md`). The owner asked to continue building more games after Bump Island; Archery was the agreed next one.

## Intent and goals

A fast party game for 2 to 8 phones: everyone secretly aims at the same target in a changing wind, all arrows land together, closest to the middle scores. Goals: same plumbing as Bump Island (turn contract, several seats waited on, `sim.js` shared, computer players, Series via `ranking`, pass-the-phone and room), 5 rounds in about 3 minutes. Non-goals: real time, new endpoints, physics beyond a few integer sums. Anti-goals: a plan visible before the reveal; any `Math.random` / `Date.now` / trig in `sim.js` or `engine.js`.

## Rules

- 5 rounds (option `rounds`: 3, 5 or 7). Each round has a **range** (20, 30 or 40 m) and a **wind** (`wx` from -6 to 6 levels, `wy` from -2 to 2), both public when the round starts and chosen from the game's seed.
- Target centred on (0, 0). Players secretly choose an **aim point** (integers x and y, -60 to 60) and a **style**: `steady` or `bold`.
- Landing = aim + wind push + drop + wobble. Wind push: `wx * range / 10` sideways and `wy * range / 10` up/down. Drop: `range / 5` downward (aim high to cancel it). Wobble: a hidden integer pair per player per round drawn at game start, in -5..5 for steady and doubled (-10..10) for bold. Everything is integer arithmetic.
- Points by squared distance `d2` of the landing from the middle: `d2 <= 16` ten, `<= 64` eight, `<= 196` six, `<= 484` four, `<= 1024` two, `<= 1936` one, otherwise zero. A bold shot scores one and a half times (rounded down). Highest total wins; equal totals share a place.
- A short reveal phase after each round (`bump`-style: everyone taps Next) shows every arrow, who aimed where, the wind effect and the points. Past arrows stay public so players can learn how strong a wind level is.

## Engine contract (`games/breeze/engine.js`, `sim.js`)

`id "breeze"`, 2 to 8 players, `onlineOptions ["rounds"]`, bots easy/medium/hard. Phases `plan -> reveal -> plan ... -> over`. Actions `{type:"plan", x, y, style}` and `{type:"next"}`. `view` has the current round's range and wind, who has planned, your own plan, the history of all earlier rounds (aims, landings, points), totals, and `last` after a resolve. No `turn` key. Hidden: plans until the resolve, wobbles and future winds until used.

Bots: easy aims at the middle and ignores wind; medium cancels wind and drop with a small error and always steady; hard cancels exactly, goes bold only when it trails the leader by 8 or more points with 2 rounds or fewer left.

## Approaches considered

1. **Secret plan, shared resolve with a hidden per-player wobble (chosen).** Same plumbing as Bump Island, so tested code is reused; the wobble keeps exact arithmetic from deciding every round, and bold gives a comeback choice.
2. **Real-time hold-and-release timing.** Needs the race protocol and a server clock; the fun here is reading the wind, not reflexes.
3. **Exact wind with no wobble.** Pure arithmetic: whoever calculates wins every round; no tension.

## Deliverables

`games/breeze/{BRIEF.md, sim.js, engine.js, test-engine.js, index.html}`, `assets/games/breeze/manifest.json`, registration through `node tools/scaffold-games.js` (plus a `ROOM_OPTIONS` entry for `rounds`), a Series test in `server/test-arcade.js`, and `tools/breeze-ui.js` (390 px check).
