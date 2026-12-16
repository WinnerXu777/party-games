# Calculate 24: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the notebook look already in the page: lined paper, a red margin line, blue ballpoint ink, a red "24" circle, handwritten fonts.

## What I saw (2026-12-16)

- The page has a lot of charm (tilted index cards, handwriting, the circled 24).
- **The paper stops.** The lined-paper background and the red margin line end at the first screen height (about 845 px). Below it, the steps area, Undo/Reset/Hint/Skip and the key help sit on a plain lighter background. Make the paper repeat for the full page height (`background-attachment: local` or put the pattern on a wrapper with `min-height: 100%` that grows with the content).
- At 390 × 844 the steps ("Your steps will appear here") and Undo/Hint are below the fold, so after picking card → operator → card you cannot see the result without scrolling.
- Combining two cards replaces them instantly; there is no sense of the two cards merging into one.
- A solve has no celebration beyond counters changing. No sound.

## P0: playability

1. **One screen.** Shrink the four cards (they are about 160 px tall) so cards, operators, the last step and Undo fit at 390 × 844. Move Hint/Skip into a small row under the operators.
2. **Show selection.** The selected first card lifts and gets a blue ink circle; the operator chosen is circled too; the step line is written as you go ("13 − 5 = …").

## P1: paper

- Full-height paper, a subtle paper grain (R7), and a faint coffee ring or doodle in a corner.
- Cards with a slight shadow and an index-card red top line (already), plus a dog-ear on the top-right of one card at random.

## P2: motion, sound, feedback

- Combining: the second card slides onto the first, both squash, and the result is "written" on the merged card (number fades in with a scribble stroke). Removed card flies off as a crumpled ball.
- Solved: the 24 gets a hand-drawn circle animation (stroke-dashoffset), a red ✓ tick draws, and a short pencil-scribble confetti. Streak counter counts up.
- Wrong final (not 24): the last card shakes (R9), and a red ink "✗" appears and fades.
- Pencil-scratch and paper sounds, with a sound toggle.

## Done when

- [ ] The paper covers the whole page with no seam.
- [ ] One full solve fits on a 390 × 844 screen without scrolling.
- [ ] Merges, solves and mistakes animate; reduced motion respected; 360 px OK.
