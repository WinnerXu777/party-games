# Lonely Number: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the look in the BRIEF: slate vault `#141821`, cream, brass gold `#E5A93B`, teal winner, coral clash, Fraunces and DM Sans.

## What I saw (2026-12-16)

- The shared template layout (see Ballpark), a 3-column grid of number buttons and "Tap a number".
- The reveal of who picked what, which numbers clashed, and the lonely winner is the whole game, and it is a list.
- No sound.

## P0: playability

1. **Reveal on the number line.** Lay the numbers 1–N in a row; drop each player's token onto their number one at a time; clashing numbers shake and turn coral with a "clash" sound; the lowest unique number glows teal and its owner gets "+3".

## P1: the vault

- Number buttons as brass vault dial digits (a metallic gradient, engraved numerals).
- A dark vault background with rivets; player tokens as brass coins with initials.

## P2: motion, sound, feedback

- Picking: the number presses in like a safe button with a click.
- The reveal sequence (above) with a vault-door "clunk" for the winner.

## Done when

- [ ] The reveal shows tokens landing on numbers, clashes and the lonely winner.
- [ ] Brass and vault styling replaces the template look.
- [ ] Sound added; reduced motion; 360 px; `node games/lonely/test-engine.js` passes.
