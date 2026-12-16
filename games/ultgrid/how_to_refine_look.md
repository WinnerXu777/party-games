# Ultimate Grid: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Architectural Drafting theme: `#F4F1EA` drafting paper, `#D94E3B` red, navy ink, Oswald.

## What I saw (2026-12-16)

- The 9 × 9 board is clear, and the active sector has a red outline. When every sector is allowed ("Free choice!") every sector gets the red outline, so the board looks noisy.
- Cells are about 30 px on a 390 px phone.
- X and O are clean but appear instantly. A won sector shows a big X/O over it (good), with no animation.

## P0: playability

1. **Active sector.** Dim the sectors you may not play in (50% opacity) instead of outlining every playable one. Draw an arrow from the last cell to the sector it sends the rival to, for 1 s after each move.
2. **Cell size.** Let the board use the full width (≈ 40 px cells at 390 px) and reduce the gaps between sectors.

## P1: the drafting table

- Paper with a fine blue grid and a slight shadow under the sheet. A title block in the corner ("SHEET UG-09", moves, scale) styled like a real drawing title block.
- X and O drawn like ink strokes (slightly uneven, round caps). A won sector gets a large stroke drawn over a light hatch.

## P2: motion, sound, feedback

- Strokes draw themselves (stroke-dashoffset, 180 ms) with a pen-scratch sound.
- Winning a sector: hatch fills in, the big mark draws over it. Winning the game: the three sectors connect with a ruler line.

## Done when

- [ ] Allowed sectors are obvious at a glance; cells are bigger.
- [ ] Marks draw like ink; sector and game wins animate.
- [ ] Reduced motion; 360 px; `node games/ultgrid/test-engine.js` passes.
