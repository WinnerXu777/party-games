# Ballpark Wager: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Pub Chalkboard theme: `#1E2D24` chalkboard green, `#E5A93C` amber, Fredoka.

## What I saw (2026-12-16)

- Dark green panels with amber buttons. The question is in a dashed frame (chalk-like). It is tidy but does not look like chalk on a board.
- The bet board ("Winning slot", payout odds 6:1, 4:1, 2:1) is a list of rows. Bets are text ("Bets: Mina (2)").
- The guess field is a plain dark input.

## P0: playability

1. **Bet mat.** Show the sorted guesses as slots on a felt mat with their odds, and let players drag (or tap) their two chips onto slots. Chips stack visibly on each slot.

## P1: the pub

- A real chalkboard: dark green-black with chalk smudge texture (noise + lighter cloudy patches), a wooden frame, chalk-style text (a font with a rough edge or a subtle text-shadow noise).
- Chips as round poker-style chips in player colours.
- The answer written in chalk, with a hand-drawn underline.

## P2: motion, sound, feedback

- Reveal: the answer is "written" in chalk stroke by stroke; the winning slot gets a chalk circle; chips slide to winners and payouts count up.
- Chalk squeak sound on writing; chip clacks.

## Done when

- [ ] Bets are placed with chips on a mat, visibly stacked.
- [ ] The chalkboard looks like chalk and wood.
- [ ] Reduced motion; 360 px; `node games/wager/test-engine.js` passes.
