# Scramble Sprint: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Vintage Letterpress Tray look in the BRIEF: linen `#F7F1E5`, ink, cream tiles, terracotta `#C84B31`, emerald unique words, Fraunces.

## What I saw (2026-12-16)

- Seven letter tiles, a word field, Clear / ⌫ / Add Word / Done. The 7th tile wraps to a second row at 390 px.
- The round reveal is word chips per player, with crossed-out shared words. It is clear.
- The shared template layout around it (see Ballpark). No sound.

## P0: playability

1. **One row of tiles.** Fit all 7 tiles in one row (≈ 46 px tiles at 360 px) and add a shuffle button.
2. **Build by tapping and swiping.** Tapped tiles move up into the word slots (and back down when removed), so players see the word being built from the tiles. Words already found show under the tiles as small chips.

## P1: the press

- Tiles as wooden type blocks: wood grain on the sides, a raised letter face, a shadow. A type-case tray as the background of the tile row.
- The found-words list as printed proof strips.

## P2: motion, sound, feedback

- Adding a word: the tiles "stamp" (press down and up) and the word prints onto the proof list with a satisfying "chunk". Invalid word: the tiles shake.
- Reveal: unique words light up emerald and their points count up; shared words get an ink strike.

## Done when

- [ ] Tiles fit in one row; tiles move into the word as you build it.
- [ ] Letterpress materials replace the template look; sound added.
- [ ] Reduced motion; 360 px; `node games/scramble/test-engine.js` passes.
