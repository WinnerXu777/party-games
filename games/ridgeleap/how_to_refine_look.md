# Ridge Leap: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Sky islands at dawn theme: `#3A2A5C` dusk violet, `#FF8A5B` peach, Baloo 2.

## What I saw (2026-12-16)

- Good base: a dawn gradient, floating islands with mint tops, clouds, a bird hopper, stars to collect.
- The hold-to-hop-higher input has no charge indicator, so players cannot learn how long to hold.
- The "land in the middle of every island" rule has no visible target zone.
- Islands are identical wedge shapes; the sky has a single cloud layer.

## P0: playability

1. **Charge meter.** While holding, show an arc around the hopper (or a bar on the HOLD button) that fills up to the maximum hop. Release shows the predicted landing for a moment.
2. **Landing zone.** Mark the middle of each island with a subtle lighter patch or two little flags. A centre landing gets "Perfect!" and a bonus effect; an edge landing wobbles.

## P1: the sky

- Two or three cloud layers with parallax, a sun rising slowly through the run, distant islands as silhouettes.
- Islands: varied widths and shapes, a grass top with tufts, rocky undersides with hanging roots and small waterfalls on some.
- Hopper: blink, wing flap on jump, squash on landing, stretch on take-off.

## P2: motion, sound, feedback

- Star pickup flies to the HUD; a landing raises a small dust puff; a fall leaves a "whoosh" and the hopper flutters back to the last island.
- Sound already exists (`beep`); add a charge rising tone while holding. Haptics: landing 8 ms, perfect `[12,40,12]`, fall `[40,30,40]`.
- Results: a podium on floating islands.

## Done when

- [ ] Players can see how strong their hop will be and where the good landing spot is.
- [ ] The sky has depth and the hopper animates on every action.
- [ ] Reduced motion keeps the meter and judgement but drops parallax and particles.
- [ ] `node games/ridgeleap/test-engine.js` passes.
