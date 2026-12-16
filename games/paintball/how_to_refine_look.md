# Paintball Peek (prototype, hidden): how to refine the look

Read `docs/refine-look-playbook.md` first. A "soon" network prototype (Antigravity owns its page). Lighter notes.

## What I saw (2026-12-16)

- A side-view arena: rivals as blocks behind barriers, paintballs as circles, a "SPLATTED!" label, ammo dots, three Shoot buttons and a big Hold-to-duck button.
- The arena is about 150 px tall; the canvas ignores `devicePixelRatio`.
- "SPLATTED!" overlaps the characters and is hard to read.

## Fixes

1. A sharp canvas (R1), the arena at about 50dvh, the latency picker in a debug sheet.
2. Barriers as hay bales or plywood with paint splats that accumulate; characters as round-helmeted players in team colours with goggles; ducking as a visible crouch.
3. Paint hits: a splat decal that stays on the barrier or player, droplets, and a screen-edge splat when you are hit. Tap a rival directly to shoot them (keep the buttons).
4. Sound and haptics for shots and hits.

## Done when

- [ ] Hits leave splats; the arena is readable and sharp.
- [ ] `node games/paintball/test-sim.js` passes.
