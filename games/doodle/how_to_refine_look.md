# Telephone Doodle: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Kraft paper and crayon theme: `#C8A27A` kraft, `#E55D4F` red, Permanent Marker.

## What I saw (2026-12-16)

- Kraft-paper background, taped cards, marker font. The drawing canvas uses `devicePixelRatio` (good).
- Gates are a card at the top of a kraft page with nothing below.
- The storybook reveal lists the chain vertically (phrase, drawing, phrase …). It works, but there is no sense of opening a book or turning pages.
- The drawing tools (colours, sizes, undo, clear) are basic buttons.

## P0: playability

1. **Drawing comfort.** Make the canvas as large as possible (full width, about 55dvh), smooth strokes (quadratic curves between points), and a visible brush preview. Colour swatches as crayons.

## P1: the sketchbook

- Each screen as a sketchbook page with a spiral binding at the top, the paper slightly lighter than the kraft background, and a crayon-texture stroke style (draw strokes with a slight jitter and alpha).
- Gates as a closed sketchbook cover with the player's name on a label.

## P2: motion, sound, feedback

- Passing the book: it closes and slides off; the next gate slides in.
- Reveal: page by page, swipe or tap to turn; each page turns with a flip; the drawing replays stroke by stroke (if stroke data is kept) at 2× speed.
- Crown favourite: a gold crayon crown draws on the chosen page.

## Done when

- [ ] Drawing is comfortable on a phone (large canvas, smooth strokes).
- [ ] The sketchbook metaphor carries through gates and the reveal.
- [ ] Reduced motion; 360 px; `node games/doodle/test-engine.js` passes.
