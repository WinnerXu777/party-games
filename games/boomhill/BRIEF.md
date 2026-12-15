# Boomhill

> Third game of the "shared plan" family (after Bump Island and Bullseye Breeze). Design: `docs/superpowers/specs/2026-12-15-boomhill-design.md`; family notes: `docs/arcade-contract.md` section 10. Ordinary turn contract, no server clock. If something is missing or wrong, write it in `games/boomhill/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code). Two game modes chosen by the host: **Turns** (tanks fire one after another) and **Volley** (everyone aims in secret, all shells fly together).
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Little tanks on a hill. Pick an angle and power, fire, and watch the ground change. Last tank standing wins.

## Rules (what the engine and the simulation implement)

- The hill is 160 columns wide with integer ground heights from 20 to 80, made from the seed. Tanks start spread along the hill (which seat gets which spot is shuffled by the seed). A tank always sits on the ground at its column, so craters under it lower it. Everyone has 100 hit points.
- **Firing:** whole-degree angle from 0 to 180 (0 right, 90 up, 180 left), power 10 to 100, and a weapon: the **shell** (crater radius 9, up to 45 damage, unlimited) or the **boulder** (radius 15, up to 70 damage, 3 per tank per game).
- **Flight:** the shell leaves the barrel 5 above the tank at speed 0.023 times the power, gravity pulls it down, and the public **wind** (-5 to 5) pushes it sideways all the way. It explodes when it touches the ground or a tank (the shooter's own tank only after 10 steps), and is a miss if it leaves the sides or the bottom.
- **Explosion:** every tank within the blast radius plus 4 takes damage that falls off with distance (a direct hit is nearly the maximum, and shooting yourself hurts). Then the ground loses the part of each column inside the blast circle.
- **Turns:** alive tanks fire in seat order, one shot each turn; the wind changes after every shot. **Volley:** all alive tanks aim in secret and fire; when the last has fired, every shell flies at the same time (craters change the ground for later shells in the same volley), then the wind changes.
- A tank at 0 hit points is out after that shot or volley. Last tank standing wins; if everyone left is destroyed in the same volley they tie. After 12 shots per tank the game ends and survivors rank by hit points. Places: survivors by hit points, then the destroyed, the later the better; equal values share the place (and the Series points).

## Theme: Dusk diorama

A toy battlefield at sunset: layered paper hills in purple and green, a peach sky, chunky stencil lettering, little tanks in bright colours.

| | |
|---|---|
| Background | `#3A2250` |
| Text | `#FFE9D6` |
| Accent | `#FF6F91` |
| Secondary | `#7BDCB5` |
| Display font | Bungee (Google Fonts) |
| Body font | Barlow |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 2 to 8 players with names, Turns or Volley, How to play
- "Pass the phone to <name>" gate, then the aim screen: the hill with every tank, the wind, an angle slider, a power slider, the weapon, Fire (dragging on the canvas also aims)
- The shot: shells fly along their paths, explosions flash, damage numbers pop, the ground then changes
- Final standings
- Room: a waiting line ("Waiting for Bo to fire", "Locked in") and a spectator view for destroyed tanks

Touch targets are at least 44 px (the sliders are 44 px tall); `prefers-reduced-motion` skips the flight and shows the result.

## Engine contract

Config passed to `newGame`: `{ players: 2..8, names, options: { mode: 'turns' | 'volley' } }`. One phase, `aim`, until `over`.

`view(state, p)`:

```
{ phase, mode, step, cap, me, names, w: 160, terrain: [160 ints],
  tanks: [{ seat, x, y, hp, alive, boulders }],       // y is the ground height under the tank
  wind,                                               // -5..5, this shot's wind
  turn,                                               // Turns mode only: whose turn it is
  planned: [bool], mine: { angle, power, weapon } | null,   // Volley mode: who has fired, and your own aim
  last?: { n, wind, before: [160 ints], shots: [{ seat, weapon, angle, power, path: [[x, y]], impact: [x, y] | null, radius, hits: [{ seat, dmg }] }] },
  winner?, ranking? }
```

`last.n` goes up by one for every shot (Turns) or volley; a page animates `last` when `n` changes, drawing `before` while shells fly and `terrain` afterwards. `y` is measured upward from the bottom of the field.

Actions: `{ type: 'fire', angle: 0..180, power: 10..100, weapon: 'shell' | 'boulder' }`. Events: `locked {seat}` (Volley), `shots {n, wind, shots}`, `over {winner}`.

Hidden information: every aim in Volley mode until the volley is fired; future winds.

## Art

`assets/games/boomhill/manifest.json` lists optional images; the page draws everything with shapes.
