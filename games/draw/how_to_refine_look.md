# 涂鸦猜词 Doodle Guess: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Night market lanterns theme in the BRIEF: lantern cream `#FFE9B0`, red `#D7263D`, ZCOOL KuaiLe, bilingual labels.

## What I saw (2026-12-16)

- The pages are cream panels with red buttons and a bamboo-framed canvas. The "night market" is only in the colours; there are no lanterns, stalls or night sky.
- The word picker is three cards (easy, medium, hard), clear.
- During drawing, the guessers' view and the timer (a red ring with "90") work. The reveal lists guessers with points.
- Bilingual labels double the text on small screens; some headers wrap to three lines.

## P0: playability

1. **Text density.** Show Chinese large and English small on one line where possible; drop the English sub-line on buttons when the screen is under 380 px wide (keep it in `aria-label`).
2. **Canvas size.** Fill the width and about 50dvh; keep the colour and size tools in one row under it.

## P1: the night market

- A dark evening backdrop (deep blue-purple to warm orange at the bottom) with a string of red lanterns across the top (SVG, with a soft glow), and stall awnings as the frame around panels.
- Panels as paper lanterns or wooden stall boards; the canvas framed by bamboo (already) with lantern light falling on it.
- The timer as a lantern whose candle burns down.

## P2: motion, sound, feedback

- Lanterns sway gently (reduced motion: still).
- A correct guess: a lantern lights up with that player's name and floats up; firecracker sound and red paper confetti.
- Round end: the word unfolds on a red banner.

## Done when

- [ ] The night market is visible (sky, lanterns, stalls), not just the colours.
- [ ] Bilingual text does not crowd small screens.
- [ ] Reduced motion; 360 px; `node games/draw/test-engine.js` passes.
