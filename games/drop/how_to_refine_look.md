# Drop Line: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Cobalt Foundry Arcade theme: `#0C1A2B` cobalt night, `#38BDF8` cyan, Space Grotesk.

## What I saw (2026-12-16)

- A 7 × 6 steel frame of dark holes with red and yellow discs. Column buttons (▼) above it. Normal / Anvil / Shift L / Shift R as mode tabs.
- **Discs appear at the bottom instantly.** Anvil crushes and row shifts also happen in one frame, so players cannot see what the special move did.
- The winning four is not highlighted with a line.

## P0: playability

1. **Drop animation.** The disc appears above the column and falls with gravity (ease-in) to its slot, bounces twice (8 px, 3 px), and lands with a clank.
2. **Special moves visible.** Anvil: a heavy grey disc falls, the disc under it cracks into shards that fly out, then the column settles. Row shift: the whole row slides one slot with a mechanical shudder; the disc pushed out falls off the edge.
3. **Win line.** Draw a glowing line through the four winning discs and pulse them.

## P1: the frame

- A steel frame with bolts, a brushed-metal gradient and a bevel. The holes are cut-outs with an inner shadow showing the dark back plate.
- Discs as plastic coins: a radial highlight, an inner ring, a rim. Anvil and shifter specials have their own icon embossed.
- Tap anywhere in a column (not only the small ▼) to drop there; hovering/pressing a column shows a ghost disc above it.

## P2: motion, sound, feedback

- Clank on landing, crunch for anvil, a gear sound for shifts. Haptic `[10,20,10]` on landing.
- Win: discs that are not part of the line dim; confetti in the winner's colour.

## Done when

- [ ] Drops, anvils and shifts are animated so players can follow them.
- [ ] The frame and discs look like metal and plastic; tapping a column drops there.
- [ ] Reduced motion; 360 px; `node games/drop/test-engine.js` passes.
