# One Word Clue: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Sticky notes theme: `#FFF8E7` paper, `#FF7A9A` pink, yellow and mint notes, Permanent Marker.

## What I saw (2026-12-16)

- Charming: sticky notes with tape, marker font, a cork-ish cream background.
- Gates are a single note at the top of a mostly empty page.
- Duplicate clues are crossed out with a label; the cross-out is not animated, and why they were removed is a small line of text.

## P0: playability

1. **Duplicates.** In review, group identical clues next to each other first, then strike them through together so everyone sees why they were removed.

## P1: the board

- A corkboard background (warm brown with noise and small holes), notes pinned with drawn push pins or tape, each note slightly rotated, with a curl shadow at the bottom corner.
- Gates as one big note filling most of the screen, with the name in marker.

## P2: motion, sound, feedback

- A clue being stuck: the note flies onto the board and lands with a slight wobble.
- Duplicates: a marker line draws across them, then they peel off and fall.
- The guess: the mystery word note flips over; correct gets a big tick and confetti in note colours; wrong, a scribble.

## Done when

- [ ] Duplicate removal is visible and understandable.
- [ ] The board is a corkboard with pinned notes; gates fill the screen.
- [ ] Reduced motion; 360 px; `node games/clue/test-engine.js` passes.
