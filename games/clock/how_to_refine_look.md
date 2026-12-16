# Stop the Clock: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Swiss Chronograph theme: `#161A1E` graphite, `#E63946` red, Oswald.

## What I saw (2026-12-16)

- The chronograph dial is a good centrepiece (ticks, red hand, digital readout, "GENEVE").
- The dial is flat: no bezel, glass or depth. The hand moves, but the fade-out (the core mechanic) is a simple opacity change.
- Results ("Nadia closest!") are a ranked list. The difference from the target is in small text; nobody sees *how close* they were.

## P0: playability

1. **Show closeness.** On result, draw an arc on the dial from the target to where the player stopped, in green (within 0.1 s), amber or red, with the difference in large type ("+0.07 s"). For "Bullseye", a gold ring flash.

## P1: the watch

- A steel bezel with a brushed gradient and engraved numbers, a crown on the right, a domed glass highlight (a white gradient arc at the top-left at 12% alpha), and a subtle reflection that moves slightly with time.
- The dial face with a sunburst texture (repeating conic gradient) and printed minute ticks.
- The fade: the hand and readout fade *behind fog on the glass* (an increasing blur plus opacity), which fits the theme better than a plain fade.

## P2: motion, sound, feedback

- Tick sound every 100 ms while visible, silence after the fade (tension). Stop: a crisp click and 10 ms buzz.
- Results: rows slide in from worst to best, ending with the winner and a red-and-steel spark burst.

## Done when

- [ ] Each player sees how far off they were, on the dial and in numbers.
- [ ] The watch looks like steel and glass.
- [ ] Reduced motion; 360 px; `node games/clock/test-engine.js` passes.
