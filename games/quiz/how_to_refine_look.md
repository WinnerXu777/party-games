# Know It All: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Studio Spotlight Stage theme: `#1B102E` stage purple, yellow highlights, Syne.

## What I saw (2026-12-16)

- Clean quiz UI: a category pill, difficulty stars, a countdown bar, four lettered answers, bilingual question text.
- Answers lock with no animation; the correct answer is revealed by colour only.
- Gates are a small card at the top of a dark page.

## P0: playability

1. **Answer reveal.** After everyone answers (or time runs out): the chosen answer stays highlighted, then the correct answer flips to green with a tick and the wrong chosen one shakes red. Show who picked what as little avatars on each answer.

## P1: the stage

- A stage backdrop: spotlights from the top corners (soft cones), a glossy floor reflection under the question card, and a light-bulb marquee border around the question.
- Answer buttons as podium-style plates with a letter badge (A/B/C/D) in a circle.
- The countdown as a bar of light bulbs that go out one by one.

## P2: motion, sound, feedback

- Question in: the card drops in with spotlights swinging onto it.
- Lock-in: a "ding" and the answer plate presses down. Correct: applause sound, points count up. Wrong: a low buzzer.
- Final: the champion on a lit podium with confetti.

## Done when

- [ ] Reveals are a sequence, not a colour swap.
- [ ] The screens have a stage (lights, marquee, floor).
- [ ] Reduced motion; 360 px; `node games/quiz/test-engine.js` passes.
