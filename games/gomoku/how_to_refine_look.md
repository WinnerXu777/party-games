# Gomoku: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the tea-house look in the page: `#1C2623` green, kaya wood `#D9A95B`, cream, Fraunces and Nunito.

## What I saw (2026-12-16)

- A kaya-coloured board with grid lines and star points. Tapping marks a spot and a big "Place stone" button confirms (good for misclicks). The last move and the win line are marked (`drawBoard`).
- The board is flat colour. Stones are flat circles. The pending mark showed up on the right edge outside the grid when a tap landed near the border.
- The board is 15 × 15 on a 360 px phone, so intersections are about 21 px apart.
- No sound.

## P0: playability

1. **Tap accuracy.** Snap a tap to the nearest intersection and show a large ghost stone with a crosshair there. Ignore taps more than half a cell outside the grid (no marks outside the board).
2. **Zoom on small screens.** For 15 and 19, offer a "magnifier" while the finger is down: a circle above the finger showing the area at 2×. Or let the board zoom to the touched quarter after the first tap, then confirm.

## P1: the board and stones

- Kaya wood: a warm gradient with fine grain (R7 wood), slight edge bevel, a shadow under the board, and the tea-house green table around it.
- Stones: black slate with a soft highlight; white clamshell with a subtle stripe and a grey edge; both with a contact shadow offset down-right.
- The last move gets a small coloured dot (already) plus a soft ring that fades after a second.

## P2: motion, sound, feedback

- Placing: the stone drops in from scale 1.15 with a crisp "click" (wood click sound), haptic 8 ms.
- Win: stones in the line lift slightly and glow in sequence, then the banner.

## Done when

- [ ] Taps always land on the intended intersection; no marks outside the board.
- [ ] The board looks like wood and stones look like stones.
- [ ] Sound added, reduced motion respected, 360 px; `node games/gomoku/test-engine.js` passes.
