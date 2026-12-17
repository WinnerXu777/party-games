# Lantern Hunt: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the page's Foggy Cobble Night look: `#0D1518` night, lantern amber `#F4B942`, moon mist, Cinzel and Source Sans 3.

## What I saw (2026-12-16)

- The town is a node graph: 16 grey circles with labels and straight connecting lines. Footprints are amber rings, noise is dashed rings, hunters are blue numbered circles, the thief a red "T".
- Choosing a destination uses a list of buttons below the map, not the map itself.
- Moves are instant; catching the thief is a line of text ("Wren caught Player 1 at Old Mill!").
- No sound.

## P0: playability

1. **Tap the map.** Make the nodes tappable (at least 44 px hit area) and highlight the legal destinations with a pulse. Keep the list as a fallback.
2. **Readable state.** A legend chip row for the marks, and make footprints and noise distinct by shape (footprint icon vs ripple rings), not only by stroke style.

## P1: the night town

- A cobblestone backdrop with fog (two drifting translucent gradient layers), streets as cobbled paths between posts (wider, textured lines), and lantern posts drawn as little lamps that glow amber when lit.
- Buildings in silhouette around the edges; the moon in a corner.
- Hunters as lantern-bearing figures; the thief as a cloaked figure (only on the thief's own screen).

## P2: motion, sound, feedback

- Tokens walk along the street to the new post. Footprints appear as a trail that fades over turns. Noise rings ripple outward.
- Catch: the lanterns all flare, the thief is spotlighted, a "Caught!" banner. Thief escapes: fog swallows the cloak.
- Sound (none today): footsteps, a bell for a catch, wind ambience.

## Done when

- [ ] Moves can be made on the map; marks are distinct by shape.
- [ ] The town has fog, light and texture; moves and catches animate.
- [ ] Reduced motion; 360 px; `node games/lantern/test-engine.js` passes.
