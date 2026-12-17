# Hold'em Night: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Back room theme: `#1A1A2E` night, `#E4572E` ember orange, Abril Fatface.

## What I saw (2026-12-16)

- The felt table (`renderFeltTable`) is a rounded green rectangle holding the pot, five empty dashed slots and player tiles in a grid. It reads as a dashboard, not a poker table.
- Hole cards are two backs with a "Peek" button. Peeking swaps to faces with no flip.
- Chips are only numbers. Bets, the pot and wins move silently.
- The raise slider at the bottom is a native range input in the accent colour.

## P0: playability

1. **Action bar.** Fold / Call / Raise / All-in as a sticky bottom bar. The raise control gets quick buttons (Min, ½ pot, Pot, All-in) above the slider and the amount in large type.
2. **Peek.** Press and hold the hole cards to peek (cards lift and flip while held), with the button as a fallback. Hide again on release.

## P1: the back room

- An oval table with a padded leather rail, green felt with noise and a pendant-lamp spotlight, and the dark room around it.
- Seats placed around the oval (not a grid), each with a name plate, chip stack, and dealer/blind buttons as discs on the felt.
- Chips drawn as stacks of discs (edge stripes) in a few denominations; the pot as a pile in the centre.
- Community cards on the felt with shadows; burned cards optional.

## P2: motion, sound, feedback

- Dealing: cards fly from the dealer button to each seat one at a time. Flop / turn / river cards flip in sequence.
- Bets slide chips from the seat to the line in front of it; at the end of the round they sweep into the pot (R2). The winner's pot slides to them and the stack count rolls up (R8).
- Showdown: the winning five cards lift and glow; the hand name ("Flush") stamps in.
- Sounds: card flick, chip clack, a soft "ding" for winning. Haptics on your turn starting.

## Done when

- [ ] It looks like a poker table with seats, chips and cards that move.
- [ ] Peeking, betting and winning are animated; action controls stay in reach.
- [ ] Reduced motion; 360 px; `node games/holdem/test-engine.js` passes.
