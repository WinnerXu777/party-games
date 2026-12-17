# Bump Island: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Floe party theme: `#DDF3FA` ice, `#FF7A59` coral, Sniglet.

## What I saw (2026-12-16)

- The ice floe is a flat white disc on a flat blue sea with thin ring lines. The blobs are tiny (about 18 px on a 390 px screen) with names in 9 px text.
- Aiming is rotate-left / rotate-right buttons and Gentle / Firm / Big. You cannot drag the blob to aim.
- **The bump resolution is unclear.** Arrows show the pushes, then blobs slide and stop. There is no collision moment, no splash when a blob falls off, and the floe melting a ring is not animated.
- No sound. The gate is text plus a button.

## P0: playability

1. **Bigger cast.** Scale blobs to at least 36 px across at 390 px wide (and the floe to match), with names at 12 px or more on a pill.
2. **Drag to aim.** Drag from your blob (or anywhere, R10) to set heading and strength. Snap to the three strengths with a visible notch on the arrow. Keep the buttons.

## P1: the floe

- Sea: a deep gradient, animated slow swells (two offset sine bands at low alpha), and small ice chunks bobbing.
- Floe: a cracked-ice texture (random thin polylines in a lighter tone), a thick bevelled edge (a darker blue rim that shows thickness), and a soft shadow on the water. The rings that will melt next have a subtle darker tint and a dashed crack line.
- Blobs: soft round bodies with a highlight, eyes that look in the push direction, a little scarf or hat in the player colour, and a contact shadow.

## P2: motion, sound, feedback

- **Bump sequence:** a 300 ms wind-up (blobs squash backward), then slide with ease-out. On contact, both blobs squash on the contact axis, a white star burst shows, and a "bonk". If a blob leaves the floe: it teeters on the edge for 150 ms, falls with a splash (ring ripples and droplets), and drifts away.
- **Melt:** the outer ring breaks into 8–10 chunks that drift outward and sink over 800 ms.
- Sound: bonk, splash, a crack for the melt, a victory jingle. Haptics: bump `[15,30,15]`, falling off `[50,40,50]`.
- Results: the survivor on a small iceberg podium.

## Done when

- [ ] Blobs and names are readable at 360 px wide; you can drag to aim.
- [ ] Collisions, falls and melts are visible events with sound and haptics.
- [ ] Reduced motion shows the end positions with a short text summary.
- [ ] `node games/bumpisland/test-engine.js` passes.
