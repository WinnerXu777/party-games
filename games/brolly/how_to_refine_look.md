# Brolly Dash: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Rainy rooftops theme: `#CFE8F5` rain blue, `#F4A261` umbrella orange, Fredoka.

## What I saw (2026-12-16)

- The rooftop scene is very pale: light grey buildings on light blue sky, thin rain streaks and a flat red ledge. Contrast is low, so coins (yellow on pale blue) and hail (white circles) are hard to see.
- The character is a small yellow block under an umbrella. Falling hazards are white circles. The brief promises flowerpots and hail, but they do not read as objects.
- The "Open umbrella" / "Recharging" bar is a flat pill.
- The countdown numbers are big and fine.

## P0: playability

1. **Contrast.** Darken the backdrop (stormy blue-grey gradient), and give falling objects dark outlines and shadows so every object reads against the sky at a glance. Coins get a darker rim and a shine.
2. **Hazard shapes.** Hail: icy blue-white chunks with a highlight. Flowerpots: a terracotta pot with a green sprig, rotating as it falls. Each hazard type must be distinct by shape, not only colour.

## P1: the rooftops

- Three layers of rooftops (far: desaturated silhouettes; middle: windows with warm lights; near: the ledge with tiles, a gutter and a chimney). Rain in two layers (fast near streaks, slow far ones) at a slight angle.
- The runner: a small character (a raincoat in the accent colour, boots) with a 3-frame walk bob. The umbrella opens with a quick scale (closed → open in 120 ms).
- Puddles on the ledge that ripple when it rains harder.
- HUD: coin icon drawn (not an emoji), score in the display font with a soft drop shadow, and lives as little umbrellas.

## P2: motion, sound, feedback

- Coin catch: the coin flies to the HUD counter (R3) and the counter pops. Hail hitting the umbrella bounces off with a "tink" and sparkles. A hit without cover: a splash, the character squashes, and there is a short red vignette.
- Haptics: coin 6 ms, hit `[40,30,40]`.
- The recharge bar fills with a ripple-like gradient; when ready it pulses once.
- Results: a podium with coins collected, and confetti in rain colours.

## Done when

- [ ] Every falling object is readable at a glance against the background on a phone.
- [ ] Rooftops have layers and light; the character and umbrella animate.
- [ ] Catches and hits have motion, sound and haptics; reduced motion removes shakes and particles.
- [ ] `node games/brolly/test-engine.js` passes.
