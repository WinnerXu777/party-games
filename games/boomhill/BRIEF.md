# Boomhill

> Third game of the "shared plan" family (after Bump Island and Bullseye Breeze). Design: `docs/superpowers/specs/2026-12-15-boomhill-design.md`; family notes: `docs/arcade-contract.md` section 10. Ordinary turn contract, no server clock. If something is missing or wrong, write it in `games/boomhill/NEEDS.md`.

**Players:** 2 to 8   **Modes:** pass the phone, own phones (room code). Two game modes chosen by the host: **Turns** (tanks fire one after another) and **Volley** (everyone aims in secret, all shells fly together).
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Little tanks on a hill. Pick an angle and power, fire, and watch the ground change. Last tank standing wins.

## Rules (what the engine and the simulation implement)

- The field is 160 columns wide with whole ground heights, made from the seed. The seed also picks one of five **landscapes**: dusk hills, twin peaks, a canyon with a bridge, floating islands, and a lake. Bridges and islands are a second layer (`hi`, `lo`): a tank stands on it, a shot can cut it, and a piece of bridge that is no longer joined to a side falls. Tanks start spread along the hill (which seat gets which spot is shuffled by the seed). A tank always sits on the ground at its column, so craters under it lower it. Everyone has 160 hit points.
- **Driving:** before it fires a tank may drive up to 10 columns (`drive`, -10 to 10). A step up of more than 3, another tank within 9 columns or the edge stops it. In Volley mode the tanks drive in seat order, then all shells fly.
- **Water:** in the lake landscape every column below the water line that is joined to the lake is under water, so craters beside it fill up. A tank under water loses 10 each time it fires.
- **Supply crates:** every other round one comes down on a parachute (at most 3 on the field). Drive to within 5 columns of it, or hit it, to get one more of a limited weapon or 40 health. What is inside is not in the view.
- **When you are out** you fly a small balloon: once a round (a turn round, or a volley) you may drop one crate where you choose (`drop`). It lands on the nearest dry, free column. Only one of yours lies on the hill at a time; a new one takes the old one's place. Nobody ever waits for a balloon, and computers do not use theirs.
- **Firing:** whole-degree angle from 0 to 180 (0 right, 90 up, 180 left), power 10 to 100, and a weapon: the **shell** (crater radius 9, up to 45 damage, unlimited) the **boulder** (radius 15, up to 70 damage, 3 per tank per game), or one of five special weapons, one each at the start: the **splitter** (`split`) opens into three small shells at the top of its flight (radius 7, up to 34 each), the **digger** drills on through the ground for 16 steps and goes off inside or under a tank (radius 12, up to 60), the **bouncer** (`bounce`) skips off the ground twice before it goes off (radius 10, up to 55), the **dirt bomb** (`dirt`) builds a hill 13 high where it lands, lifts whoever stands there and hurts nobody, and the **magnet** (radius 8, up to 25, no crater) pulls every tank up to five columns toward it, the way it would drive.
- **Flight:** the shell leaves the barrel 5 above the tank at speed 0.023 times the power, gravity pulls it down, and the public **wind** (-5 to 5) pushes it sideways all the way. It explodes when it touches the ground or a tank (the shooter's own tank only after 10 steps), and is a miss if it leaves the sides or the bottom.
- **Explosion:** every tank within the blast radius plus 4 takes damage that falls off with distance (a direct hit is nearly the maximum, and shooting yourself hurts). Then the ground loses the part of each column inside the blast circle.
- **Turns:** alive tanks fire in seat order, one shot each turn; the wind changes after every shot. **Volley:** all alive tanks aim in secret and fire; when the last has fired, every shell flies at the same time (craters change the ground for later shells in the same volley), then the wind changes. With four players or more and no choice made, the engine plays Volley.
- **Turns: nobody goes out before everyone has fired once.** In the first round a tank keeps at least 1 health (`last.saved` lists whom that saved).
- **Computers** wobble in their first two shots, at every level.
- A tank at 0 hit points is out after that shot or volley. Last tank standing wins; if everyone left is destroyed in the same volley they tie. After 12 shots per tank the game ends and survivors rank by hit points. Places: survivors by hit points, then the destroyed, the later the better; equal values share the place (and the Series points).

## Theme: Dusk diorama

Each landscape has its own sky and soil (`lands.js`). A toy battlefield at sunset: layered paper hills in purple and green, a peach sky, chunky stencil lettering, little tanks in bright colours.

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
- "Pass the phone to <name>" gate, then the aim screen: the hill with every tank, the wind, an angle slider, a power slider, the seven weapons with what is left of each, two Drive buttons, Fire (dragging on the canvas also aims). The view is close to your tank and the nearest rival; a button switches to the whole hill. Your own previous shot stays as a faint dotted line
- The shot: the camera follows the shells and rests on the hit for half a second; shells fly along their paths, explosions flash, damage numbers pop, the ground then changes
- The shared podium with awards (`platform/finish.js`; the engine's `awards` counts them in `state.stats`)
- Room: the pill at the top shows whose turn it is or who is still aiming; destroyed tanks fly the balloon; people who join late watch the hill without controls

Touch targets are at least 44 px (the sliders are 44 px tall); `prefers-reduced-motion` skips the flight and shows the result.

## Engine contract

Config passed to `newGame`: `{ players: 2..8, names, options: { mode: 'turns' | 'volley' } }`. One phase, `aim`, until `over`.

`view(state, p)`:

```
{ phase, mode, step, round, cap, me, canDrop,       // canDrop: you are out and may still drop a crate this round
  names, w: 160, terrain: [160 ints],
  kind, hi: [160 ints], lo: [160 ints], ends, water, lake, crates: [{ x, y, by? }],       // by: the seat whose balloon dropped it. hi/lo: top and underside of a bridge or island, 0 where there is none
  tanks: [{ seat, x, y, hp, alive, wet, ammo: { boulder, split, digger, bounce, dirt, magnet } }],       // y is the height the tank stands at
  wind,                                               // -5..5, this shot's wind
  turn,                                               // Turns mode only: whose turn it is
  planned: [bool], mine: { angle, power, weapon, drive } | null,   // Volley mode: who has fired, and your own aim
  last?: { n, wind, before, beforeHi, beforeLo, crates, drives: [{ seat, path }], from: [[x, y]] (tanks when they fire), hp: [before the shot], saved: [seats], opened: [{ seat, x, y, loot, how }], soaked: [{ seat, dmg }], drop?: { x, y },
    shots: [{ seat, weapon, angle, power, start, path: [[x, y]], impact: [x, y] | null, radius, hits: [{ seat, dmg }], kid?, burst?, drill?, marks?, pulls?: [{ seat, path }] }] },
  winner?, ranking? }
```

`last.n` goes up by one for every shot (Turns) or volley; a page animates `last` when `n` changes, drawing `before` while shells fly and `terrain` afterwards. `y` is measured upward from the bottom of the field.

Actions: `{ type: 'fire', angle: 0..180, power: 10..100, weapon: 'shell' | 'boulder' | 'split' | 'digger' | 'bounce' | 'dirt' | 'magnet', drive?: -10..10 }`, and for a player who is out `{ type: 'drop', x: 5..154 }`. Events: `locked {seat}` (Volley), `shots {n, wind, shots}`, `crate {seat, loot}`, `drop {seat, x}`, `over {winner}`.

Hidden information: every aim in Volley mode until the volley is fired; future winds.

## Art

`assets/games/boomhill/manifest.json` lists optional images; the page draws everything with shapes.
