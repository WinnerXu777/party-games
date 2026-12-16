# Caption Clash: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Comic pop theme: `#FFD93D` yellow, `#E5383B` red, black ink outlines, Bangers.

## What I saw (2026-12-16)

- One of the strongest looks: chunky outlines, offset shadows, POW/CLASH starbursts, Bangers.
- Gates are a white comic panel at the top of a yellow page with the rest empty.
- Submitted captions in judging are plain cards; the judge's pick is a "POW!" card. The prompt is a black box with white text.
- The background is a flat yellow with faint dots.

## P0: playability

1. **Judging layout.** Show captions as speech bubbles around the prompt (one per bubble, tail pointing to the prompt panel) so the judge can read all of them on one screen; tap to pick, tap again to confirm.

## P1: the comic page

- Real halftone dots (a radial-gradient dot pattern at two sizes) with a corner fade, and panel gutters: lay each screen out as comic panels with thick black borders and slight angles.
- Gates as a full-height splash panel: "SECRET CAPTION TURN!" in a starburst, the player's name in huge Bangers with a speed-line background.
- The prompt as a caption box (yellow box with black border) above a panel drawn with simple speed lines.

## P2: motion, sound, feedback

- Locking in a caption: the bubble "pops" with a starburst and a "THWIP!" sound effect word.
- The judge's pick: other bubbles fade back, the winner zooms forward with a "POW!" and confetti of comic sound words.
- Final: a comic cover "ISSUE #1 CHAMPION" with the winner's name.

## Done when

- [ ] All captions fit as bubbles on the judging screen.
- [ ] Pages look like comic panels with halftone, speed lines and full-height splash gates.
- [ ] Picks and lock-ins animate; reduced motion; 360 px; `node games/caption/test-engine.js` passes.
