# Pebble Pit: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Carved Walnut & River Stones theme: `#2D1E17` walnut, `#52B788` jade, Lora.

## What I saw (2026-12-16)

- The board is a vertical walnut slab with two stores and two columns of six pits. Pits are rounded pills with a count on the left and stones as a row of small dots (`renderPebblesSVG`).
- **Sowing is instant.** Tapping a pit empties it and all counts change at once. Capture and extra turn appear as a label ("Extra Turn") at the top.
- Which side is yours is said in small text ("Jade ↓", "Left ↓").

## P0: playability

1. **Sowing animation.** Pick up the stones (they lift and gather above the pit), then drop them one per pit along the path (120–160 ms per stone, a "tock" per drop). Highlight the last pit. If it is a capture, the opposite pit's stones and the last stone slide into the store together. If it lands in the store, show an "Extra turn!" badge on the store.
2. **Whose side.** Tint the active player's pits with their colour glow and dim the other side. Show the direction of sowing with faint arrows along the path.

## P1: the board

- Carved wood: grain (R7 wood), pits as carved hollows with an inner shadow and a lighter lower lip, stores as deep troughs.
- Stones: a mix of river-stone colours (jade, amber, cream, grey) with a highlight and a shadow; scattered positions in the pit (not a straight line), stacked up to a heap for large counts.
- Counts as small carved number tags beside each pit.

## P2: motion, sound, feedback

- Wooden "tock" per stone, a bigger sound for captures. Haptic 6 ms per drop (at most every 120 ms).
- Final tally: remaining stones slide into stores, the store counts roll up (R8), and the winner's store glows.

## Done when

- [ ] Every move shows stones travelling pit by pit, including captures and store landings.
- [ ] The board reads as carved wood with real-looking stones.
- [ ] Reduced motion jumps to the result; 360 px; `node games/mancala/test-engine.js` passes.
