# Bullseye Breeze

> Second game of the "secret plan, shared resolve" family (first: Bump Island). Design: `docs/superpowers/specs/2026-12-15-bullseye-breeze-design.md`; family notes: `docs/arcade-contract.md` section 10. Ordinary turn contract, no server clock. If something is missing or wrong, write it in `games/breeze/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code, everyone aims at the same time)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (`look.js`: sounds, arrows, the faces beside the target; `range.js`: the meadow, the wind flag and grass, the five targets, the bow; `rush.js`: the rush round). No image files needed.

A windy archery meadow. Draw the bow, read the wind from the flag, and let go in the still moment between two breaths. Everyone shoots in secret, and every arrow lands at once.

## Rules (what the engine and the simulation implement)

- 5 rounds by default (the host may pick 3 or 7; the engine accepts 1 to 9). Each round has a range (20, 30 or 40 m), a sideways wind `wx` from -6 to 6, and a target.
- **A different target each round.** The first is always the still straw target; the other kinds follow in a dealt order, never the same twice in a row.
  - `ring`: a still straw target. Rings at 4, 8, 14, 22, 32 and 44 units are worth 10, 8, 6, 4, 2 and 1. `size` (tenths) scales it: a far target is smaller.
  - `swing`: a smaller ring target that swings 25 units each way in 4.4 seconds. `cart`: one that rolls from side to side in 8 seconds. The arrow needs range x 0.4 ticks to get there, so both must be led.
  - `balloons`: three at 20, 30 and 40 m, worth 4, 7 and 10. The further ones are smaller and the wind pushes the arrow more on the way.
  - `apple`: 10 within 5 units of the middle, 7 to its edge (8 units), 3 for the barrel.
- **Round 4 is the rush** (in a three-round game the last round is; with fewer than three rounds there is none). Fifteen seconds, no wind, no breathing, no hidden shake, as many arrows as you like. Ducks slide along a rail and balloons rise from the grass, 1 point each; one golden duck on the high wire is worth 3. A tap shoots at that spot: the arrow is there 6 ticks later and the next one can leave after 9. Everyone shoots at their own copy of the same things, so nobody can take your duck.
- **The shot is timed.** The player draws the bow and holds it at a point (x, y); breathing moves the sight away from that point. Breathing in lifts it 13 units, breathing out lowers it, and then it is still for 0.9 seconds of a 3.2 second breath. The hands tremble, less in the still moment. After 5 seconds the arms get tired and the sway grows to double at 10 seconds, when the arrow leaves by itself.
- **Landing** = sight + wind + shake - target. The wind pushes `wx` x range / 10 units sideways. The shake is hidden and small: -2 to 2 each way.
- **Bold** breathes exactly twice as fast (half the still moment) and scores one and a half times, rounded down.
- **The screen never writes the wind down.** The flag (hanging = none, level = strongest), the leaning grass, the clouds, the petals and the sound of the gusts show it. The range stands on a small sign beside the target.
- Everyone's aims and landings are public after each round. Highest total after the last round wins; equal totals share the place (and the Series points).
- **The same result on the phone and the server.** Time is counted in ticks, 30 a second. The page draws the sight and the targets with `sim.js` and sends the tick of the release (`at`, since the round appeared, modulo 2640) and how long the string was held (`held`, 0 to 300); the engine works the shot out again from those numbers. With reduced motion the page runs the same ticks at half speed.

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
- "Pass the phone to <name>" gate, then that player's range: the target, the flag, the bow with its sight ring (the outer ring fills with the breath and turns gold in the still moment), Steady / Bold, the Arms bar, four arrow buttons, and one button that says Draw, then Let go. Slide anywhere to steer; the keyboard works too (arrows, Space or Enter)
- The reveal: every aim appears and the arrows fly together, except the best one of the round. That one comes last, in slow motion, and the camera goes with it. Then every player's face stands at the edge of the target with its points and a thin line to its arrow; a small scoreboard and Next. A tap on the range jumps to the end
- The rush: Start, then tap the range; a bar for the time. Its reveal: what everybody caught piles up above their own animal
- The shared ending with awards (`platform/finish.js`)
- Room only: the pill at the top shows who is still aiming, Next presses itself (`autoNext`), and somebody who comes late sees the range and how many have let go

Touch targets are at least 44 px; `prefers-reduced-motion` keeps the camera still, shows the landings at once, stops the clouds, petals and grass, and halves the speed of the sway and of the targets. The player picker is a 4 x 2 grid.

## Engine contract

Config passed to `newGame`: `{ players: 2..8, names, options: { rounds: 5 } }`. Phases: plan -> reveal -> plan ... -> over. No `turn` key: everyone aims at once.

`view(state, p)`:

```
{ phase, round, rounds, me, names, totals: [],
  range, wx, target: { kind, size, ph, flip, things? }, breath,   // only in `plan`: this round, and where in the breath you start (your seat only)
  planned: [bool],                      // plan: who has locked in; reveal: who has tapped Next
  mine: { x, y, style, at, held } | null,         // your own plan, plan phase only
  history: [ { round, range, wx, kind, size, ph, flip, shots: [{ seat, style, ax, ay, lx, ly, pts, hit, still, popped? }] } ],   // public; ax, ay = aim and lx, ly = landing, measured from the middle of the target; popped = range of the balloon
  last?: the most recent history entry, ranking? (over only) }
```

In the rush `kind` is `rush` and `things` lists what comes by: `{ k: 'duck'|'balloon'|'gold', a: first tick, v: speed, d: direction, x }`. Its plan is `{ type: 'plan', arrows: [[tick, x, y], ...] }`, at most 50, in order, 9 ticks apart; a shot in the history is `{ seat, style: 'rush', pts, arrows: how many, hits: [[arrow, thing, tick, points]] }`.

Actions: `{ type: 'plan', x, y, style: 'steady'|'bold', at?, held? }` (x and y up to 60 either way, kept to one decimal; without `at` and `held` the shot leaves in the first still moment) and `{ type: 'next' }`. Events: `locked {seat}`, `shots {round, shots}`, `round {round}`, `over`.

Hidden information: every plan until the arrows land; the wobbles and future winds, always.

## Art

`assets/games/breeze/manifest.json` lists optional images; the page draws everything with shapes.
