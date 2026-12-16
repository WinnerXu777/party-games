# Muse: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the look in the BRIEF: gallery plum `#1D1527`, panel `#33244A`, cream, lamp amber, Fraunces and Nunito.

## What I saw (2026-12-16)

- **The card art is missing.** The page probes `assets/games/muse/generated/cards/c001.webp` and `.png` (both 404) and falls back to abstract generated shapes. The fallback is pretty, but six random blobs are hard to tell apart and hard to tell a story about. The art itself is Antigravity's job (see `assets/games/muse/manifest.json`); until it lands, improve the fallback.
- Picking a card and writing a clue are plain; there is no sense of a gallery.
- No sound.

## P0: playability

1. **A better fallback.** Make each fallback card distinct and nameable: give each a clear subject built from a few simple SVG shapes (a moon over water, a door in a wall, a key, a boat, a tree with a swing …) in the gallery palette, chosen by card id so every phone shows the same picture.
2. **Card size.** Show the hand as a horizontal carousel of large cards (about 70% of the screen width each) with the selected one enlarged, instead of a 3 × 2 grid of small cards.

## P1: the gallery

- A gallery wall background (plum with a subtle damask pattern), picture lights above cards (soft amber cones), gold frames around cards.
- The clue on a museum label plaque.

## P2: motion, sound, feedback

- Submitting a card: it slides face down into a pile; the reveal shuffles them onto the wall.
- Voting: tokens drop onto the frames; the storyteller's card gets a spotlight.
- Add a sound toggle and soft gallery sounds (a chime on reveal).

## Done when

- [ ] Without art, each card is a distinct, nameable picture; with art, it uses the art.
- [ ] Cards are large enough to discuss; the gallery look carries through.
- [ ] Reduced motion; 360 px; `node games/muse/test-engine.js` passes.
