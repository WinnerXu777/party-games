# Midnight Manor (子夜深宅): how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Lacquer and lantern theme: `#1B1215` lacquer, `#D9A441` gold, Ma Shan Zheng and Noto Serif SC. This game already uses real art (30 files in `assets/games/manor/`); `ART_TASK.md` covers art. These notes are about the page.

## What I saw (2026-12-16)

- **The page jumps on load.** The setup screen focuses the "Open the case" button (`data-autofocus`, focused around line 224) with a plain `.focus()`, which scrolls the page to the bottom on load. The title and intro are scrolled off before anyone sees them. Use `focus({ preventScroll: true })`.
- The setup is a long form (online lobby card, pass-the-phone, four detectives with character names, movement option). On a phone it is two screens tall.
- No sound.
- In the local static server the page requests `/api/health` (404); harmless, but check it does not show an error.

## P0: playability

1. Fix the scroll-on-load (above).
2. **Shorter setup.** Put "Play with friends online" and "Pass the phone" as two big choices first; only show the detective names after choosing pass-the-phone.

## P1: the mansion

- Character rows with the character portraits from the art set as small round tokens (instead of coloured dots) when available.
- Lacquer panels with a subtle red-black gradient, gold edge lines and a lantern glow in a corner.

## P2: motion, sound, feedback

- Add sound: a gong at the start, footsteps for moves, a bell on accusations.
- Room transitions: a sliding-door (shoji) wipe between screens.

## Done when

- [ ] The page opens at the top.
- [ ] Setup is shorter and clearer on a phone.
- [ ] Sound added; reduced motion; 360 px; `node games/manor/test-engine.js` passes.
