# Twenty-One: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Velvet table theme: `#0E3B2E` green velvet, `#E3B341` gold, Playfair Display.

## What I saw (2026-12-16)

- The betting screen has nice chip buttons (−10, +10, +20, +50, MAX). The table areas are panels with cards inside small tiles.
- Cards appear in place; the dealer's hole card has a face-down card that swaps to its face.
- The payout ("WIN +40", "BLACKJACK") is a small badge; the chip counts change silently.

## P0: playability

1. **Hand totals.** Show each hand total in a round badge that updates with every card; soft totals as "7 / 17". Bust turns the badge red with a crack.
2. **Actions.** Hit / Stand / Double as a large sticky bar, with the current player's name above it.

## P1: the table

- A half-moon blackjack table: velvet with noise, a gold printed arc "BLACKJACK PAYS 3 TO 2", a dealer tray, a shoe at the top-right.
- Player spots as betting circles printed on the felt with the bet chips stacked inside them.
- Chips as drawn stacks (R2-ready elements), not only numbers.

## P2: motion, sound, feedback

- Cards slide from the shoe to each spot and flip. The dealer's hole card flips in 3D at the reveal.
- Payouts: chips slide from the dealer to winners (or from losers to the dealer), and stacks count up.
- Blackjack: a gold flash across the hand and a short fanfare; bust: cards shake and dim.

## Done when

- [ ] Cards deal from the shoe, flip, and payouts move chips.
- [ ] The table looks like a casino table, not panels.
- [ ] Reduced motion; 360 px; `node games/blackjack/test-engine.js` passes.
