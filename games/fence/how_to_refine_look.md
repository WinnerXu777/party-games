# Fence Line: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Sunlit Meadow Survey theme: `#F3ECD8` meadow paper, `#C8553D` rust, Fraunces.

## What I saw (2026-12-16)

- Posts are small dots and empty edges are dashed lines on a cream card. Placed fences are thin coloured lines. Completed fields are filled with a flat tint.
- Each edge already has a transparent 32-unit hit rectangle (`renderBoardSvg`), but the SVG scales down on a phone, so the hit band ends up about 20 px tall, and nothing shows what you are about to place until it is placed.
- The board sits in the top half; the bottom half is empty.

## P0: playability

1. **Hit areas.** Size the hit rectangle as a share of the cell (about 40% of the cell on each side of the line, so the bands tile the board) and show a solid ghost fence on press. Place it on release; sliding off cancels.
2. **Size.** Let the board fill the width and grow to about 60dvh.

## P1: the meadow

- A grass field: a soft green ground with a noise texture and a few flowers, under the survey grid.
- Posts as short wooden posts (top view: a circle with a lighter top and a shadow).
- Fences as wooden rails in the player colour (two parallel lines with small cross ties) with a shadow on the grass.
- A claimed field fills with the player's coloured crop (stripes like ploughed rows) and a small flag.

## P2: motion, sound, feedback

- Placing a fence: it grows from one post to the other in 150 ms with a wooden knock.
- Closing a field: the field fills from the last fence edge, a "+1" pops, and the "go again" message shows as a badge by the player's chip.
- Win: the winner's fields sway; sound sting.

## Done when

- [ ] Edges are easy to hit at 360 px; the board fills the screen.
- [ ] Fences and fields look like a meadow, not a dotted diagram.
- [ ] Reduced motion; `node games/fence/test-engine.js` passes.
