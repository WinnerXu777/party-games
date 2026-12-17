# Putt Garden: how to refine the look

Read `docs/refine-look-playbook.md` first (rules, recipes R1–R11, how to check). Keep the Putt Garden theme: lawn `#D9F2C2`, ink `#1F3D2B`, candy orange `#FF7A3D`, pond blue `#4AA3DF`, Baloo 2 and Nunito.

This is the first game to do. It has the clearest gap between what the game is (a toy you flick) and what it feels like now.

## What I saw (2026-12-16)

- **The shot is a blink.** `maybeAnimateShot` (around line 707) moves `Math.ceil(path.length / 26)` points per frame, so every putt plays in about 26 frames (≈0.4 s), short or long. Then the next player's aim line appears at once. The engine samples the path every 4 steps of 1/120 s, so **one path point is 1/30 s of real time** (the view now also sends it as `lastShot.dt`). The real speed is already in the data and is not used.
- **No cup drop.** On `result === "holed"` the ball just stops at the cup centre and disappears on the next render. There is no drop, flag lift, sound timing or celebration. Water does the same: no splash, the ball just reappears.
- **Drag is boxed in.** Drag-to-aim (in `renderAim`) only listens on the canvas and scales pull as `dist * 2.1`. Full power needs about 48 course units of pull, but the tee sits about 10 units above the bottom edge, so you run out of canvas. It also measures from the ball, so you must start on the ball. Releasing does nothing; you still have to find the Putt button below the sliders.
- **Everything is rebuilt on every action.** `render()` replaces `#app.innerHTML`, so the canvas is recreated on each act. That is one reason the animation cannot run smoothly across state changes.
- **Blurry.** The canvas is a fixed 500 × 800 backing store (`const S = 5`), with no `devicePixelRatio`.
- **Flat scene.** Two alternating greens, walls drawn as two stroked lines, sand and water as flat rounded rectangles, bumpers as flat discs. Balls are solid coloured dots. The orange `.course-shell` frame reads as a plastic tray, not a garden. On a 390 × 844 screen the Putt button sits below the fold.
- The hole scorecard and final scorecard are plain tables. A hole-in-one looks the same as an 8.

## P0: playability

1. **Real-time shot playback.** Keep one persistent canvas (playbook R1) and drive it with one `requestAnimationFrame` loop. Play `lastShot.path` at `index = elapsed_seconds * 60 * SPEED` (start with SPEED 1.0, at most 1.5), interpolating between points so the ball does not step. Hide the aim line and disable input while the ball rolls. Only after the ball stops, show "Last shot …" and hand over to the next player (a short "Sunny's turn" toast). Shots by other players in a room play the same way.
2. **Cup drop.** When the path ends with `holed`: over the last 6 points pull the ball toward the cup centre, then shrink it to 55% and darken it over 220 ms as it "falls". The flag pops up 6 units and wobbles back. Show a white ring burst from the cup rim and a petal/grass particle burst (R6) in garden colours. Show a banner with the result against par: Hole in one / Eagle / Birdie / Par / Bogey / +N. Play `cup_drop` at the moment the ball drops, not when the action is sent, then buzz `[20,60,20]` (R4).
3. **Water and limits.** On `water`: draw an expanding double ripple where the ball entered, fade the ball out, play `splash`, then fade the ball in at its return spot with "+1 stroke". On `out` (8 strokes): the ball fades and a small "Picked up" tag appears.
4. **Drag anywhere, release to putt.** Use playbook R10. The pointer goes down anywhere on the course and the pull is the vector from that point, measured in course units with no clamp to the canvas. Cap it at `MAX_PULL = 30` units = 100 power. Draw a rubber band behind the ball, a forward dotted aim line whose length shows power, and a ring around the ball that fills and shifts green → amber → red. Release shoots if `power ≥ 5`; dragging back to the ball cancels. Set `touch-action: none` on the course and `overscroll-behavior: contain` on the page so the page does not scroll mid-aim. Keep Angle and Power as a folded "Fine tune" row (sliders plus a Putt button) for keyboard and accessibility users. Arrow keys change angle and power when the canvas has focus.
5. **Fit the screen.** At 390 × 844 the course, the player chips and the putt affordance must fit without scrolling. Size the canvas from the height (about `min(92vw * 1.6, 64dvh)`) and centre it.

## P1: make the garden look finished

- **Lawn.** Mowing stripes as a soft gradient (not hard bands), a fine noise pattern (R7 on canvas), and a darker 6 px fringe inside the borders where the grass meets the rails.
- **Rails and walls.** Draw them as 3D timber: a darker side face offset down-right, a lighter top face with a thin highlight line, and a soft shadow on the grass (`ctx.shadowBlur` once, or an offset dark stroke at 25% alpha). Use candy colours per hole (orange, pink, mint), not one orange everywhere.
- **Border.** Replace the orange plastic `.course-shell` with a garden edge: a clipped hedge (green bumpy border, made from overlapping circles on a canvas or an SVG path), with a few flowers in the corners, on a slightly darker lawn backdrop.
- **Sand.** A warm gradient, speckles, and a soft feathered edge (stroke twice with low alpha). The ball leaves a faint groove line while rolling through it.
- **Water.** A deep-to-light radial gradient, a lighter shoreline ring, and 2–3 slow animated ripple arcs (static under reduced motion).
- **Bumpers.** Domes: a radial gradient with a specular dot top-left, a dark rim, and a contact shadow. Flash white and scale to 1.15 for 120 ms when the ball path passes them.
- **Cup and flag.** The cup is a dark radial gradient (deep in the middle) with a white rim and a shadow on its lower lip. The flag cloth waves (a 3-point sine path) and its pole casts a thin shadow. The tee is a small textured mat with two white tee markers.
- **Balls.** White golf balls with a band in the player colour, a dimple highlight, and a shadow offset down-right. The active ball has a slow breathing ring in the player colour. Holed balls show as a small coloured pin flag on the scorecard chip, not on the course.
- **Header.** Hole name, par badge and a stroke counter for the active player in one compact row. Chips show strokes this hole and turn into a ✓ with a pop when holed.

## P2: motion, sound, feedback

- A soft rolling sound while the ball moves (filtered noise whose volume follows ball speed), the existing `wall_bounce` timed to the real bounce frames (find them where the path direction flips), and a "plop" for the cup.
- Haptics: 8 ms on release, 10 ms per wall bounce (at most one per 80 ms), the win pattern on holing.
- **Hole scorecard:** a card per player with strokes, the par label in colour (Birdie green, Par blue, Bogey amber) and the running total counting up (R8). **Final scorecard:** a podium for the top three, the full table under it, a particle burst for the winner, and a prominent "Play again".
- Use the screen entrance (R5) between aim → hole over → over.

## Done when

- [ ] A full-power putt takes about 1.5–3 s on screen; a short tap-in takes well under 1 s.
- [ ] Holing out shows the drop, the flag pop, the burst and a par label, timed with the sound.
- [ ] You can drag from anywhere on the course and pull well past the canvas edge. Release putts; dragging back to the ball cancels. The page never scrolls while aiming.
- [ ] Sharp at DPR 3. The canvas is not recreated between turns (check that the element is the same node).
- [ ] At 390 × 844, course plus putt control fit without scrolling. At 360 px wide there is no sideways scroll.
- [ ] Reduced motion: the shot jumps to the end position, with no ripples or particles.
- [ ] Room mode still animates other players' putts; `node games/minigolf/test-engine.js` passes.
