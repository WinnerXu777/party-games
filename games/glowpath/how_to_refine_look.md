# Glowpath: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Lantern in the cave theme: `#0E1B2C` cave blue, `#FFB84D` lantern amber, Lilita One.

## What I saw (2026-12-16)

This is one of the best-looking arcade games already: perspective path, lantern glow, embers. The gaps are readability and impact.

- Obstacles (stones, pillars, chasms) are dark shapes on a dark path. They are hard to see until they are close, especially the chasm gaps.
- Left / Jump / Right are three flat buttons. There is no swipe input.
- Collecting embers and hitting obstacles have little feedback beyond the counter.
- Cave walls are flat polygons on both sides.

## P0: playability

1. **Obstacle readability.** Light obstacles from the lantern: a warm rim light on the side facing the runner, and a dark shadow on the path behind them. Chasms get a lighter crumbling edge and a black depth gradient. Add a faint warning glow on obstacles in the runner's lane 1.5 s ahead.
2. **Swipe input.** Swipe left/right to change lane and up to jump (R10 pointer capture, with a 24 px threshold), and keep the buttons.

## P1: the cave

- Walls: stalactites along the top edge, rock texture (noise plus darker cracks), a few glowing crystals that pulse slowly.
- Path: stone slabs with seams that scroll toward the camera, wet highlights near the lantern.
- Runner: a 2–3 frame run cycle and a jump arc with a squash on landing. The lantern sways with the stride and its light radius flickers slightly (±3%).
- Floating dust motes in the light cone.

## P2: motion, sound, feedback

- Ember pickup: the ember flies to the HUD counter with a short trail; the counter pops.
- A hit: the lantern flickers dim for 300 ms, the camera shakes, and a crash sound plays. Haptics: pickup 6 ms, hit `[40,30,40]`.
- The finish: the light swells to fill the cave, then results with a podium of lanterns.

## Done when

- [ ] Obstacles are readable 1.5 s before they arrive on a phone at normal brightness.
- [ ] Swipe works; the buttons still work.
- [ ] Pickups and hits feel distinct (motion, sound, haptics); reduced motion keeps it calm.
- [ ] `node games/glowpath/test-engine.js` passes.
