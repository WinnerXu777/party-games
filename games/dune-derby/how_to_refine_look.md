# Dune Derby: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep Dune Derby's existing desert art and palette (sand, oasis, chocolate brown UI, gold buttons). This is the most finished game; these are refinements.

## What I saw (2026-12-16)

- Real art is in use (sand tiles, oasis centre, camels, pyramid). Camel movement and stacking already animate (13 `@keyframes`).
- **Small pieces.** On a 390 px screen the loop of 16 tiles shares the width with the oasis, so camels are about 30 px and stacks are hard to read. The race order is not visible without counting tiles.
- The "Pass the phone to ★ Player 1" toast sits on top of the board's top row and hides camels.
- Between the player cards and the action buttons there is about 180 px of empty brown space.
- No sound.

## P0: playability

1. **Race order strip.** Add a thin "standings" strip under the board: the five racing camels in their current order (leader first), each with its colour and a mini icon if it is carrying others. It updates with a slide (R2) after every move.
2. **Toast position.** Move the pass-the-phone toast into the empty space between the player cards and the actions, or make it a full-width banner below the board.
3. **Use the space.** Let the board grow to fill the width and some of the empty height (scale it up so camels are about 40 px).

## P1: polish

- The oasis centre could show the dice pyramid more prominently, with the rolled dice tray drawn as sand-coloured dice.
- Player cards: add each player's current bets as small tiles on their card (face down for secret bets).

## P2: motion, sound, feedback

- Sound (none today): a camel grunt or hoof steps on moves, a dice rattle for the pyramid, coins for payouts, a fanfare at the finish. Add a sound toggle in the settings.
- Haptics: dice roll 12 ms, leg end `[20,40,20]`.
- Leg end: a short ranking podium of camels with bet payouts flying as coins to players.

## Done when

- [ ] The race order is visible at a glance; toasts never cover the board.
- [ ] The board uses the available space; camels are easier to read.
- [ ] Sound and haptics; reduced motion; `node games/dune-derby/test-engine.js` and `test-platform.js` pass.
