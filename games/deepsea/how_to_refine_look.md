# Deep Sea Greed: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Brass Diving Bell theme: `#091E2C` deep sea, `#F4B942` brass, Bungee.

## What I saw (2026-12-16)

- The trench is a 4-wide grid of tiles (#1–#25) with small shape icons (▲ ■ ⬟ ⬢) for relic tiers. It reads like a form, not a dive.
- Dice are two yellow number boxes. Moving is instant. The oxygen tank is a gradient bar.
- Divers are text pills ("Nemo") on tiles.

## P0: playability

1. **A path, not a grid.** Lay the 25 tiles out as a winding path down the screen from the submarine at the top to the trench floor, so "deeper" is visually down. Scroll the view to follow the active diver.
2. **Weight.** Show how many relics each diver carries as small sacks on their token, and how that slows them, next to the dice result ("5 − 2 weight = 3").

## P1: the deep

- Background gets darker with depth (gradient from teal to near black), light rays at the top, floating particles, a few fish silhouettes.
- The submarine drawn in brass with portholes at the top. Tiles as rocky ledges with relics drawn per tier (amphora, chest, idol, crown) in brass/gold tones.
- The oxygen gauge as a brass dial or tank with bubbles rising inside it.
- Divers as small helmeted figures in player colours.

## P2: motion, sound, feedback

- Dice roll (tumble, settle) with a muffled underwater clack.
- Diver moves tile by tile (120 ms per tile) with bubbles; picking up a relic shows it floating up into their sack.
- Oxygen drop: the gauge needle falls and bubbles burst; low oxygen pulses red. A diver lost at the end sinks and fades.
- Expedition complete: relics stack up per player and count up.

## Done when

- [ ] Depth is visible; divers move along a path; relics are drawn, not symbols.
- [ ] Dice, moves, pickups and oxygen loss animate.
- [ ] Reduced motion; 360 px; `node games/deepsea/test-engine.js` passes.
