# Bullseye Breeze: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Sunny archery lawn theme: `#FFF1CC` cream, `#2F9E5A` green, Titan One titles.

## What I saw (2026-12-16)

- The aim screen is a target on a green rectangle, then four arrow buttons, Steady/Bold and Lock in. The target fills only about half the screen, and the lawn above and below is flat colour.
- Your crosshair sways (good mechanic). The sway is drawn as a small crosshair with no trail, so it is hard to read how shaky Bold is.
- **The reveal is weak.** All arrows land as small dots with name labels on top of each other at the centre (the labels overlap and become unreadable when shots cluster). There is no arrow flight, and the wind effect is only a sentence ("The wind carries the arrows…").
- No sound.
- The pass-the-phone gate is text plus a button on a cream page.

## P0: playability

1. **Bigger target.** Size the canvas so the target is at least 85% of the screen width, and fit the controls under it without scrolling at 390 × 844.
2. **Steering feel.** Support drag on the target to steer (the hint already says "Slide to steer"; make it work anywhere on the canvas with R10's pointer capture). Arrow buttons stay as the fallback. Show a faint sway ellipse so players can see how much Steady vs Bold shakes.
3. **Readable reveal.** Label arrows with small coloured flags offset from the hit point and placed so they do not overlap (try 8 positions around the hit, keep the first that does not collide). Keep a legend list with scores under the target, ordered by score.

## P1: the lawn

- Target: a straw boss (a woven ring texture: concentric thin lines plus noise) on a wooden easel with legs that go into the grass. Rings with a slight bevel, numbers on the rings, and a shadow behind the target.
- A lawn with mowing stripes, a few daisies and a hedge line at the top. A pennant on a pole at the top shows wind direction and strength, and its cloth waves faster in stronger wind.
- Arrows drawn as a shaft plus fletching in the player colour, stuck in the target at a slight angle with a short shadow.

## P2: motion, sound, feedback

- **Reveal sequence:** all arrows fly in from the bottom edge at the same time (scale 1.6 → 1, 450 ms), bend sideways with the wind during flight (lerp the offset), and land with a "thunk": the target shakes 2 px, and each arrow quivers (rotate ±4° decaying over 300 ms).
- Score pop per arrow (+10, +6 …) with count-up in the legend (R8). Bullseye gets a gold ring flash and a small confetti burst.
- Sound: a bow twang on Lock in, whoosh, thunk per arrow (staggered by 30 ms), and a crowd "ooh" chord for a bullseye. Haptics: lock 10 ms, bullseye pattern.
- Round results and final results: a podium with each player's best arrow, and Play again prominent.

## Done when

- [ ] The target fills the width; controls fit on one screen.
- [ ] The reveal shows arrows flying, drifting with the wind, landing and quivering, with readable labels.
- [ ] There is sound, there are haptics, and reduced motion places arrows directly.
- [ ] `node games/breeze/test-engine.js` passes.
