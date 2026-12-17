# Most Likely To...: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Polaroid Scrapbook theme: `#FAF3E8` paper, `#E76F51` coral, Permanent Marker.

## What I saw (2026-12-16)

- The setup illustration (two polaroids and a crown) is lovely; the play screens mostly drop it.
- Voting is a grid of cards with initials in circles; the vote "Polaroids" do not look like polaroids.
- The reveal is a bar chart of votes; the winner gets a small crown.

## P0: playability

1. **Vote cards as polaroids.** Each player a polaroid (white frame with a thicker bottom, an initial-avatar "photo" in their colour, name in marker on the bottom strip). Selected: lifted, rotated straight, taped.

## P1: the scrapbook

- A scrapbook page background (paper texture, washi tape strips, a few doodles).
- The prompt on a torn paper strip taped across the top.

## P2: motion, sound, feedback

- Reveal: votes drop as small hearts or stickers onto each polaroid one at a time; the winner's photo "develops" (from grey to colour over 800 ms) and gets the crown sticker.
- A camera shutter sound on the reveal.
- Final scrapbook: polaroids of each superlative winner pinned in a collage.

## Done when

- [ ] Voting and the reveal use real-looking polaroids.
- [ ] The develop/sticker reveal animates; reduced motion; 360 px; `node games/likely/test-engine.js` passes.
