# Liar's Dice: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Tavern table theme: `#1F5B3F` felt green, `#F4D58D` candle gold, leather browns, Rye.

## What I saw (2026-12-16)

- The theme is set (leather cup, wood panels, felt), but the table is a flat green page with brown cards stacked on it. Nothing sits *on* a table.
- **Dice never roll.** `dieSvg` draws a face; when the round starts or the cup lifts, the dice are already there. The cup is a static drawing. "Tap the leather cup to peek" reveals the dice instantly.
- The bid control (`− 5 +` and six die faces) works but looks like a form. The current bid sits in a small box.
- **The reveal** ("Every Cup Revealed") is a list of rows. The dice matching the bid are not counted up one by one, so "bid was 5 × 4s, table held 6" lands as text.
- The gate screens are a cup on a brown card at the top with half the screen empty.

## P0: playability

1. **Bid builder.** Make the bid a large tile: `5 ×` and a big die, with ± steppers sized 48 px and the face picker as six real dice in a row (the selected one lifted with a gold glow). Disable impossible bids visibly, and say why on tap ("must beat 5 × 4").
2. **Reveal counting.** On reveal, lift every cup in turn (stagger 120 ms), then highlight matching dice (and wilds, if 1s are wild) one by one while a counter beside the bid counts up. End on "TRUE" (green stamp) or "LIAR!" (red stamp) and show who loses a die, with that die rolling off the table and fading.

## P1: the tavern table

- A wood-grain table edge (R7 wood) around a felt centre with noise and a candle-light vignette (warm top-left, dark corners).
- Dice as ivory cubes: rounded square, a gradient from light top-left to darker bottom-right, inset pips with a tiny shadow, and a contact shadow on the felt. A wild 1 gets a gold pip.
- The cup: leather texture, stitching (a dashed line), a rim highlight and a shadow. Each player's cup in the strip shows their dice count as little dice icons, not dots.
- Players around the table as seats with name plates.

## P2: motion, sound, feedback

- **Roll:** the cup shakes (rotate ±8°, 3 cycles, 450 ms) with a rattle sound, then slams down (`buzz([30,20,30])`). Peeking tilts the cup up and the dice fade in with a tiny tumble (random rotation settling to 0).
- Raising a bid: the bid tile flips like a card to the new value. Calling "Liar!": the screen dims except the cups, then the reveal sequence.
- Game over: the winner's cup on a podium with candlelit sparkles.
- Gates: a full-screen tavern curtain with the cup large and "Captain, take the cup".

## Done when

- [ ] Dice roll and settle; cups shake, slam and lift.
- [ ] The reveal counts the matching dice visibly before the verdict.
- [ ] The table has wood, felt, light and shadow; dice look like objects.
- [ ] Reduced motion shows final faces at once; 360 px has no sideways scroll; `node games/dice/test-engine.js` passes.
