# Thorn & Bloom: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Gilded Botanical theme: `#1C1427` aubergine, `#E05263` rose, gold, Abril Fatface.

## What I saw (2026-12-16)

- Rose and skull coasters are nice round icons. Table mats are a 2 × 2 grid of panels with "0 on mat · 4 total" text.
- Placing a coaster face down, bidding and flipping all happen with no motion. Flipping a rose vs a skull is the core moment and it is just a state change.
- The bid control is a small − 4 + stepper.

## P0: playability

1. **Flip as the hero.** When flipping, the chosen coaster lifts, rotates in 3D and reveals a rose (petals burst, green glow) or a thorny skull (screen darkens, red pulse, "Pricked!"). Count flipped roses against the bid with a progress row of empty and filled rose slots.
2. **Stacks.** Show each mat as a physical stack of coasters (offset discs) so the number on the mat is seen, not read.

## P1: the parlour

- A velvet tablecloth with a damask pattern (SVG), gilded edges, botanical vines in the corners.
- Coasters as gilded discs: rose side with a painted rose, skull side with an engraved skull, the back with a botanical pattern.
- The bid as a large engraved plaque with ± arrows.

## P2: motion, sound, feedback

- Placing: the coaster slides from the hand to the mat and lands on the stack.
- Raising a bid: the plaque flips to the new number. Passing: the player's mat dims.
- Winning a point: the mat turns rose side up and glows; winning the game: rose petals fall (R6).

## Done when

- [ ] Flips are dramatic and readable; stacks show counts visually.
- [ ] The table and coasters look gilded and botanical.
- [ ] Reduced motion; 360 px; `node games/skull/test-engine.js` passes.
