# Word Grid Spies: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Case file theme: `#E6CC9A` manila, `#C23B3B` red, Special Elite.

## What I saw (2026-12-16)

- The case-file styling (manila folders, paperclips, rubber stamps, typewriter font) is consistent.
- **The words are too small to read.** `.word-tile` uses `font-size: clamp(0.56rem, 2.35vw, 0.78rem)`, which is about 9 px on a 390 px phone. A table of players cannot read a 5 × 5 board at 9 px.
- "Hold to peek at secret key" is a dashed bar; the key colours then show as inset borders.
- Revealed words get a flat team colour.

## P0: playability

1. **Readable board.** Use the full width for the 5 × 5 grid with minimal gaps, a minimum of 12 px (ideally 13–14 px) type, and automatic shrinking only for long words (fit each word with a per-tile `font-size` calculated from its length). Offer landscape: in landscape the board fills the screen.
2. **Spymaster key.** While peeking, cover each tile with its key colour as a translucent overlay plus a corner symbol (■ red, ◆ blue, ○ bystander, ☠ assassin) so the key works for colour-blind players.

## P1: the case file

- Words as typed index cards clipped to a manila folder; revealed cards flipped to show an agent photo silhouette in team colour, a bystander silhouette, or the assassin.
- Team scores as red and blue file tabs at the top.

## P2: motion, sound, feedback

- A guess: the card flips (3D) to reveal its identity with a typewriter "clack" and a stamp ("RED AGENT", "BYSTANDER").
- The assassin: the screen goes dark red, a stamp "TERMINATED", and a long vibration.
- Clue given: the clue word types out letter by letter on a strip of paper.

## Done when

- [ ] Every word is readable (≥ 12 px) at 360 px wide.
- [ ] The spymaster key does not rely on colour alone.
- [ ] Cards flip on reveal; reduced motion; `node games/spies/test-engine.js` passes.
