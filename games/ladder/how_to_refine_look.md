# Word Ladder: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Wooden Letterpress theme: `#F5EFE2` paper, `#B5542D` rust, Special Elite.

## What I saw (2026-12-16)

- Good: letterpress tiles, start and target words, a "Stamp" button, a solution ladder with changed letters highlighted, stars on completion.
- The input is a text field ("COLD") you type into; the tiles do not respond to typing. A new rung appears without motion.
- Large empty space below the puzzle at 390 × 844.

## P0: playability

1. **Edit on the tiles.** Tap a tile on the current rung to select it, then type or pick a letter from an on-screen letter row; the changed tile is highlighted. Keep the text field for keyboards.

## P1: the press

- The ladder as rungs of a wooden ladder or a composing stick, with the rungs filling the screen height.
- Tiles with wood grain sides and inked letter faces (slight ink texture).

## P2: motion, sound, feedback

- Stamping a valid word: the new rung slides down from the press and the changed letter gets a fresh-ink flash; a wooden "thunk".
- Invalid: the rung shakes (R9).
- Completed: stars stamp in one at a time.

## Done when

- [ ] Players can change letters by tapping tiles.
- [ ] Rungs animate in; the ladder fills the screen.
- [ ] Reduced motion; 360 px; `node games/ladder/test-engine.js` passes.
