# Boomhill: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Dusk diorama theme: `#3A2250` night violet, `#FF6F91` pink, mint hills, Bungee titles.

## What I saw (2026-12-16)

- The sky gradient, moon, distant hills and mint terrain are a good base, but everything is flat: no texture in the ground, no depth between hill layers, tanks as small rectangles with a line barrel.
- **No aim preview.** `scene.aim` is set in `updateSel` but `paint()` never draws it, so the only hint of your aim is the barrel angle. The slider label is the only power feedback.
- Drag-to-aim works only on the canvas (`dragAim`) and sets the angle from the direction to the finger. It is not explained on screen and is easy to miss.
- Explosions are one fading circle (`scene.booms`). The ground changes instantly at the end (`scene.terrain = v.terrain`) instead of being blown out. A hit shows "-N" text only.
- The wind flag is tiny in the top-left corner and the wind arrows in the status line use `&#9664;` glyphs.
- Once, during the automated run, a `TypeError: Cannot read properties of undefined (reading '0')` was thrown right after **Fire!** (likely `Sim.ANGLES[ang]` or a `path` index with an unexpected value). I could not reproduce it by hand. Add a guard and watch the console while you work.
- The gate ("Pass the phone to Ann / I'm ready") is a line of text and a button on an empty violet page.
- No sound at all.

## P0: playability

1. **Draw the aim.** While aiming, draw a dotted arc for the first ~35% of the predicted flight (run the same integration `Sim` uses with the current angle, power and wind, then cut it short so it does not solve the shot). Add a power ring at the tank that fills with power.
2. **Make drag obvious and roomy.** Use playbook R10. Drag anywhere on the sky to aim like a slingshot, pulling away from the target. Show a hint "Drag on the sky to aim" the first time. Keep the sliders as the fine-tune row.
3. **Guard the crash.** In `drawTank` fall back to `Sim.ANGLES[45]` when `Sim.ANGLES[ang]` is missing. In `playLast` skip shots with an empty `path`.

## P1: the diorama

- Three parallax hill layers with decreasing saturation, a few stars that twinkle, and a soft glow around the moon.
- Terrain: a grass lip (a 3 px lighter band along the top edge, with tiny tufts), a dirt body with darker strata lines and noise (R7 pattern on canvas), and craters with a dark rim when the ground is removed.
- Tanks: a chunky body with a highlight band, treads (a rounded rectangle with little wheels), a turret dome, and a barrel with a muzzle. Player colour on the body. A name tag in a pill under the HP bar. A dead tank leaves a smoking wreck, not text "x_x".
- A proper wind sock or a pennant at the top centre with a number, animated by wind strength.

## P2: motion, sound, feedback

- **Muzzle flash** and recoil (the tank slides 1 unit back and returns). The shell has a glowing trail.
- **Explosion:** a flash circle, an expanding shock ring, 20–30 dirt particles thrown out in the terrain colour, and a smoke puff that drifts with the wind. Screen shake (already present) only under no reduced motion.
- **Terrain deformation over 300 ms:** lerp the column heights from `last.before` to `v.terrain` instead of swapping at the end. Tanks fall with the ground.
- A damage number pops with an overshoot and floats up. The HP bar drains smoothly.
- Sound (R11): a thump on fire, a whistle that falls in pitch during flight, a boom, and a fanfare for the last tank. Haptics (R4): fire 15 ms, hit `[30,40,30]`.
- **Gate:** a full-screen card with the player's tank drawn large in their colour and "Ann, take aim".
- **Results:** a podium with tanks, "Last tank standing", and a particle burst.

## Done when

- [ ] You can see where you are aiming before you fire, and dragging anywhere on the sky works.
- [ ] Shots show a flash, trail, explosion with debris, and gradual crater, with sound and haptics.
- [ ] Tanks, terrain and sky have depth (layers, light, texture). It looks like a diorama, not a chart.
- [ ] No console errors over a full 3-player game; reduced motion skips shake and particles.
- [ ] `node games/boomhill/test-engine.js` passes.
