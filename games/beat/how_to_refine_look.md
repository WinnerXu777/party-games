# Beat Echo: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the 1980s Pocket Synth theme: `#1A1025` purple, `#00F5D4` teal, Bungee.

## What I saw (2026-12-16)

- The six neon pads with emoji icons (🥁 ⚡ ✨ 🎹 🎵 🌟) look good, and the LCD panel is a nice touch.
- While listening, the pads are dimmed and the playing pad lights up. Progress is shown as small dots.
- Emoji icons render differently on each phone and clash with the neon style.
- A miss ("Mika missed") is a card; the pad that was wrong is not shown.

## P0: playability

1. **Show the miss.** On a wrong pad, flash the wrong pad red and the expected pad green side by side for 800 ms before the result card.
2. **Progress.** Replace the small dots with a step bar in the LCD ("STEP 3/7") with filled segments.

## P1: the synth

- Draw pad icons as neon line icons in SVG (drum, bolt, sparkle, keys, note, star) in each pad's colour.
- The device: a body with rounded corners, screws, a speaker grille (dot pattern), and a small LED.
- Pads as rubber buttons: an inner gradient, a pressed state that sinks 2 px and glows.

## P2: motion, sound, feedback

- Playback: each pad press shows a ripple from the pad and a waveform blip in the LCD.
- Adding a new beat: the new pad glows gold and the step bar grows one segment.
- Haptic 8 ms on each pad tap.

## Done when

- [ ] Misses show which pad was wrong and which was right.
- [ ] Icons are drawn neon, not emoji; the device has depth.
- [ ] Reduced motion; 360 px; `node games/beat/test-engine.js` passes.
