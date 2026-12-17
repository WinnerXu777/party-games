# Circuit Out: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Glowing PCB Board theme: `#0B1F17` board green, `#52FF9A` neon green, Bungee.

## What I saw (2026-12-16)

- A good base: chips that glow when lit, a PCB grid background, stats tiles (moves, par, lit, time).
- Toggling a node flips it and its neighbours instantly. There is no connection drawn between neighbours, so the rule (a node affects its neighbours) is not visible.
- **Next Circuit → is live while the puzzle is unsolved.** Pressing it sends `{type:"next"}`, the engine rejects it, and a red "Tap a node." banner appears at the top.
- "Circuit cleared" is a card with stars.

## P0: playability

1. **Show the rule.** Draw copper traces between orthogonal neighbours. When you press a node, the traces to its neighbours flash before the toggle.
2. Disable **Next Circuit** (or label it "Skip" and ask the engine for a skip action via `NEEDS.md`) until the board is cleared, so the confusing "Tap a node." error cannot appear.

## P1: the board

- Chips as square ICs with pins on each side, a die marking, and an LED that glows when lit (bloom: a blurred copy behind).
- The board with copper traces, vias (small rings), silkscreen labels (tiny text like "U12"), and a solder-mask texture.

## P2: motion, sound, feedback

- Toggling: a current pulse runs along the traces to each neighbour (60 ms), then they switch with a flicker. A relay "click" sound and a 6 ms buzz.
- Cleared: all LEDs power down in a wave from the last pressed node, then the board flashes and the stars stamp in one by one.

## Done when

- [ ] Traces make the neighbour rule visible; toggles animate along them.
- [ ] Next Circuit cannot trigger an error; the cleared screen animates.
- [ ] Reduced motion; 360 px; `node games/circuit/test-engine.js` passes.
