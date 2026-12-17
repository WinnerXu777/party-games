# Echo Chamber: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the look in the page: midnight indigo `#0D0F1A`, Rose/Cyan/Gold/Violet pads, Space Grotesk.

## What I saw (2026-12-16)

- Four coloured pads in a 2 × 2 grid, a "Watch the pattern…" line and three dots. It works.
- Pads are flat rounded rectangles with a label. The lit state is a brighter colour; there is little glow.
- It uses the shared template layout (title, pill, score chips, card) that Ballpark, Chain, Claimstake, Lantern Hunt, Lonely Number and Scramble Sprint also use, so the page does not feel like its own place.

## P0: playability

1. **Bigger pads.** Make the 2 × 2 pads fill the width and most of the height (square pads around 170 px at 390 px), with the score chips compressed to one row.
2. **Timer.** Show the input time limit as a ring around the pad block that drains.

## P1: the chamber

- A round chamber: the four pads as quarter-circle segments around a centre hub (like an acoustic dome), with the round number in the hub.
- Pads with an inner glow, a glass highlight and a dark rim; lit pads bloom (a blurred copy behind).
- A faint concentric-ring backdrop, as if sound waves.

## P2: motion, sound, feedback

- Each pad press: a ripple wave from the pad outward through the chamber, with its tone.
- A correct round: the hub flashes and the step count grows. A mistake: all pads flash dim red and a low tone; the correct pad pulses.

## Done when

- [ ] Pads are big and glow; the chamber looks like its own place, not the template.
- [ ] Presses, rounds and mistakes have motion and sound.
- [ ] Reduced motion; 360 px; `node games/echo/test-engine.js` passes.
