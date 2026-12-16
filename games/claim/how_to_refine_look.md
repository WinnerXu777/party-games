# Claimstake: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the look set in the page: survey paper `#F5EFE0`, ink `#231F1A`, accent `#B33D26`, Bitter and JetBrains Mono.

## What I saw (2026-12-16)

- **The board is a small grid of dashed boxes.** Claimed tiles show the player's *number* ("1", "2", "3") on a tinted square. That reads like a spreadsheet, not land.
- On a 390 px phone the 5 × 5 board is about 140 px wide; there is a lot of empty space below it.
- Enclosing empty land (the main rule) happens silently: tiles just change colour.
- No sound. The page shares one generic layout with Ballpark, Chain, Echo, Lantern, Lonely and Scramble (title, pill, players strip, card), so it feels like a template.

## P0: playability

1. **Size.** Make the board fill the width (up to `min(94vw, 60dvh)`).
2. **Ownership by marks, not numbers.** A stake flag in the player colour on placed tiles; captured (enclosed) tiles get a fence-hatched fill in the same colour, so placed vs captured are different.
3. **Legal moves.** Highlight tiles you may claim (adjacent ones) with a soft pulse.

## P1: the survey map

- A paper map: a parchment texture, faint contour lines, a compass rose in a corner, and a survey grid drawn in ink.
- Tiles as land parcels with a slight hand-drawn border; claimed ones get a watercolour wash in the player colour.
- Header: a survey title cartouche with the scores in a ledger style.

## P2: motion, sound, feedback

- Claiming: the stake flag drops in with a bounce and a "thunk".
- Enclosure: a fence line draws itself around the captured area (stroke-dashoffset animation), then the parcels flood-fill with colour from the edge inward, and the score counts up.
- End: the winner's parcels glow; sound sting.

## Done when

- [ ] The board fills the width; ownership is shown with flags and washes, not numbers.
- [ ] Enclosures are animated so the rule is visible.
- [ ] Reduced motion; 360 px; `node games/claim/test-engine.js` passes.
