# Make 24 Race: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Graph paper theme: `#F4FBFF` graph paper, `#2B5BD7` blue, red ink, Caveat.

## What I saw (2026-12-16)

- A charming hand-drawn style on graph paper. The 3-2-1 countdown and the buzzers work.
- The four number cards are thin outlined boxes with pale numbers. The buzzer tiles are plain boxes ("Tap to buzz").
- The equation pad (number and operator keys) is plain; the submitted solution is a line in a box.

## P0: playability

1. **Buzzers.** Make each player's buzzer a big round button in their colour (at least 96 px), arranged so players around the phone can reach theirs. A locked-out buzzer shows a countdown ring.
2. **Equation pad.** Show the equation being built in large handwriting with the remaining cards shown as chips that disappear as they are used.

## P1: paper

- Cards as sticky index cards with a pen-drawn number, a slight rotation and a shadow.
- Buzzers as hand-drawn circles with an ink wobble (SVG path with slight noise).

## P2: motion, sound, feedback

- Countdown numbers scribble in; "GO!" stamps.
- Buzz: the buzzer squashes with a "bzzt", the other buzzers grey out.
- A correct solution: the equation gets a red tick and the score digit is rewritten. Wrong: crossed out with a red line, buzzer locked.

## Done when

- [ ] Buzzers are big, colourful and fair to reach.
- [ ] The equation builder is clear; results animate.
- [ ] Reduced motion; 360 px; `node games/m24/test-engine.js` passes.
