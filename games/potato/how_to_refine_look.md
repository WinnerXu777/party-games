# Hot Potato Prompts: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Fuse orange theme: `#FF6B2C` orange, `#FFD93D` yellow, Bowlby One, hazard stripes.

## What I saw (2026-12-16)

- Bold and readable (hazard stripes, big bomb, chunky buttons). It already has 5 keyframe animations.
- The bomb is a static drawing with a spark; the fuse does not burn. Since the fuse is hidden by design, there is no rising tension on screen.
- "BOOM!" is a starburst card; the phone does not do anything physical.

## P0: playability

1. **Tension without giving the timer away.** Make the bomb wobble and the spark flicker faster at *random* intervals that do not reveal the true time left. A ticking sound with slowly varying tempo works the same way.

## P1: the bomb

- A 3D-ish bomb: a radial highlight, a metal cap with bolts, a fuse rope (curved path with braided dashes) with an animated spark that throws small particles.
- The prompt card as a sticker slapped on the bomb.

## P2: motion, sound, feedback

- PASS: the bomb flies off the screen to the side, and the next player's bomb lands with a bounce.
- BOOM: white flash, screen shake, smoke clouds, debris particles, and a long vibration `[100,50,200]`. Then the penalty card slides in.
- Standings: penalty bombs stack under each name.

## Done when

- [ ] The bomb feels alive without revealing the hidden timer.
- [ ] Pass and boom are physical (motion, sound, vibration).
- [ ] Reduced motion keeps a flash-free boom; 360 px; `node games/potato/test-engine.js` passes.
