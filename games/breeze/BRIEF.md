# Bullseye Breeze

> Second game of the "secret plan, shared resolve" family (first: Bump Island). Design: `docs/superpowers/specs/2026-12-15-bullseye-breeze-design.md`; family notes: `docs/arcade-contract.md` section 10. Ordinary turn contract, no server clock. If something is missing or wrong, write it in `games/breeze/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code, everyone aims at the same time)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (canvas shapes, no image files needed).

A windy archery range. Everyone secretly picks where to aim, the wind is shown to all, and every arrow lands at the same moment. Read the wind, cancel it, and hit the middle.

## Rules (what the engine and the simulation implement)

- 5 rounds by default (the host may pick 3 or 7; the engine accepts 1 to 9). Each round the range (20, 30 or 40 m) and the wind (sideways `wx` from -6 to 6 levels, up/down `wy` from -2 to 2) are shown to everyone before aiming.
- You secretly choose an **aim point** (whole numbers x and y from -60 to 60, the target is centred on 0, 0, y grows downward) and a **style**: steady or bold.
- Where the arrow lands = aim point + wind push + drop + wobble. **Wind push:** each level pushes 1 unit per 10 m of range (30 m, level 3 = 9 units) sideways, and `wy` the same way up/down (positive `wy` pushes down). **Drop:** every arrow falls range / 5 units (so aim high). **Wobble:** a small hidden shake of -5 to 5 in each direction, doubled for a bold shot. Everything is whole numbers.
- Points by distance from the middle: within 4 units 10 points, within 8 units 8, within 14 units 6, within 22 units 4, within 32 units 2, within 44 units 1 (the edge of the target), otherwise 0. A bold shot scores one and a half times, rounded down (so 15, 12, 9, 6, 3, 1, 0).
- **Aiming (page only, the engine is unchanged):** slide a finger anywhere on the range to move the crosshair by the same distance, or tap to jump it. **Shaky hands:** the crosshair sways around the spot you steer to (3 units steady, 6 bold; off with reduced motion or `?noshake`), and Lock in sends the crosshair's position at that instant. `tools/breeze-aim.js` tests this.
- Everyone's aims and landings stay public after each round, so players can learn how the wind behaves. Highest total after the last round wins; equal totals share the place (and the Series points).

## Theme: Sunny archery lawn

A bright village-fair archery lawn: warm parchment panels, a grass-green field, a striped target in red, cream, green and gold, chunky friendly lettering.

| | |
|---|---|
| Background | `#FFF1CC` |
| Text | `#3B2A1A` |
| Accent | `#2F9E5A` |
| Secondary | `#E8573E` |
| Display font | Titan One (Google Fonts) |
| Body font | Mulish |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 2 to 8 players with names, number of rounds, How to play
- "Pass the phone to <name>" gate, then that player's aim screen: the target, the wind and range, a crosshair to drag, nudge buttons, Steady / Bold, Lock in
- The reveal: every aim appears, the arrows drift with the wind to where they land, points pop up; a small scoreboard and Next
- Final standings
- Room only: the aim screen shows who has locked in

Touch targets are at least 44 px; `prefers-reduced-motion` skips the drift and shows the landings at once.

## Engine contract

Config passed to `newGame`: `{ players: 2..8, names, options: { rounds: 5 } }`. Phases: plan -> reveal -> plan ... -> over. No `turn` key: everyone aims at once.

`view(state, p)`:

```
{ phase, round, rounds, me, names, totals: [],
  range, wx, wy,                        // only in `plan`: this round's range and wind
  planned: [bool],                      // plan: who has locked in; reveal: who has tapped Next
  mine: { x, y, style } | null,         // your own plan, plan phase only
  history: [ { round, range, wx, wy, shots: [{ seat, x, y, style, lx, ly, pts }] } ],   // every finished round, public
  last?: the most recent history entry, ranking? (over only) }
```

Actions: `{ type: 'plan', x, y, style: 'steady'|'bold' }` and `{ type: 'next' }`. Events: `locked {seat}`, `shots {round, shots}`, `round {round}`, `over`.

Hidden information: every plan until the arrows land; the wobbles and future winds, always.

## Art

`assets/games/breeze/manifest.json` lists optional images; the page draws everything with shapes.
