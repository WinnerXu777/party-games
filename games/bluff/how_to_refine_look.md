# Bluff Cards: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Card room theme: `#5B1A2B` burgundy, `#E8C77A` gold, Playfair Display.

## What I saw (2026-12-16)

- The burgundy-and-gold look is consistent, and the card faces (`cardFaceInner`) are readable.
- **Cards do not move.** Selected cards lift a little; playing them makes them vanish from the hand and the pile count changes. Calling a bluff swaps to a reveal card with two cards.
- The hand is a 4-wide grid that wraps to 4 rows with 13 cards, so the hand takes most of the screen and pushes the actions below the fold.
- The pile is a dashed "Empty" box; the claim panel is text.

## P0: playability

1. **Fanned hand.** Lay the hand out as an overlapping fan (cards overlap by ~55%, slight rotation from −12° to +12°), scrollable sideways if needed, so 13 cards fit in one or two rows. Tapping lifts the card 14 px. Keep a sort-by-rank order.
2. **Actions in reach.** Keep "Play N × K" and "Call bluff" in a sticky bar at the bottom of the play screen.

## P1: the card room

- A table: a burgundy felt oval with a gold rail, noise texture and a lamp vignette. The pile in the centre as a messy stack (each card slightly rotated).
- Card backs (`cardBackSvg`) with a gold filigree pattern; faces with a soft paper texture and a shadow.
- Opponents around the top edge as seats with a small fanned card-back stack showing their count.

## P2: motion, sound, feedback

- Playing cards: they fly face down from the hand to the pile (R2) with a slight rotation and a "flick" sound.
- Calling bluff: the top cards flip over in 3D (`rotateY` 0 → 180 with `backface-visibility`), then "BLUFF EXPOSED" or "HONEST" stamps in. The pile slides to whoever takes it.
- A player emptying their hand: their seat glows gold and confetti in burgundy/gold.

## Done when

- [ ] 13 cards fit as a fan without pushing the actions off screen at 390 × 844.
- [ ] Cards fly to the pile, flip on a challenge, and slide to the loser.
- [ ] The table reads as felt and wood, not panels.
- [ ] Reduced motion; 360 px; `node games/bluff/test-engine.js` passes.
