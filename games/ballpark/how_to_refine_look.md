# Ballpark: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Vintage Stadium Scoreboard look in the BRIEF: slate `#121C22`, cream, field teal `#2A9D8F`, coral `#E76F51`, gold, Archivo Black.

## What I saw (2026-12-16)

- The page uses the shared template layout (title, pill, player chips, card), also used by Once Upon a Chain, Claimstake, Echo Chamber, Lantern Hunt, Lonely Number and Scramble Sprint.
- The question card, a number input and "Lock In Estimate". Pressing Lock In with an empty field shows a red "Enter a number." banner at the top that stays.
- The 20-second clock from the BRIEF is not visible as a clock.
- No sound.

## P0: playability

1. **Input.** Use a numeric keypad layout (`inputmode="numeric"`), show the allowed range as a slider-plus-field, and validate inline under the field (not a sticky top banner).
2. **Clock.** Show the 20 s countdown as a scoreboard clock.

## P1: the stadium

- A big scoreboard look: dark panel with bulb-style digits (dot-matrix numbers), the question on a marquee strip, team chips as scoreboard rows.
- A stadium silhouette and floodlights at the top of the screen.

## P2: motion, sound, feedback

- Reveal: all guesses appear as markers on a number line, the true answer drops onto it like a ball, and the closest marker lights up with a "BULLSEYE" bulb animation.
- Scores flip like a mechanical scoreboard. Crowd cheer sound on the reveal.

## Done when

- [ ] Input is quick on a phone; errors show inline.
- [ ] The reveal is a number line with the answer dropping in.
- [ ] It no longer looks like the shared template; reduced motion; 360 px; `node games/ballpark/test-engine.js` passes.
