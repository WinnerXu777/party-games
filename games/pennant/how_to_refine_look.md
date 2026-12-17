# Pennant Dash: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Autumn sports day theme: `#2F5D3A` field green, `#F2C14E` gold, Alfa Slab One.

## What I saw (2026-12-16)

- A nice base: a perspective track, autumn trees, bunting. The runner, seen from behind, is a static sprite. Hurdles are thin yellow lines across the lanes and are hard to see as hurdles.
- The tap feedback text ("stray tap", "good (early)") is drawn in an outlined font in the sky. It is readable but plain, and it does not say how close you were.
- The drum beat that sets the pace has no visual pulse. You have to infer the beat from the lines reaching your feet.

## P0: playability

1. **Show the beat.** Add a beat ring at the runner's feet that contracts to the feet on each beat (or a metronome bar at the bottom). The incoming beat lines need a stronger shape: a bright chalk line with a glow when it is inside the timing window.
2. **Real hurdles.** Draw hurdles as two posts plus a striped bar with perspective scaling and a shadow. Make "tap on the hurdle beat" visually different from a normal beat (the hurdle line in the accent colour).
3. **Timing feedback.** Show Perfect / Good / Early / Late / Miss as a badge above the runner, colour-coded, with a small ms offset under it.

## P1: the field

- Track lanes with lane numbers painted at the start, chalk texture and a slight vignette at the far end. Trees sway gently, and leaves fall now and then.
- Bunting flutters. A small crowd silhouette along the far fence.
- The runner gets a 4-frame run cycle that speeds up with pace, and a jump pose over hurdles.

## P2: motion, sound, feedback

- A drum sound on every beat (there is `beep`; add a low drum and a higher hurdle click). Perfect taps get a sparkle at the feet and a 6 ms buzz; a missed hurdle gets a stumble animation and `[40,30,40]`.
- Distance counter counts up smoothly; the finish line breaks with a ribbon on the last beat.
- Results: a podium with medals, confetti in autumn colours.

## Done when

- [ ] You can follow the beat from the screen alone with the sound off.
- [ ] Hurdles look like hurdles and their beats are distinct.
- [ ] Each tap gets an immediate, readable judgement; reduced motion keeps judgements but drops particles.
- [ ] `node games/pennant/test-engine.js` passes.
