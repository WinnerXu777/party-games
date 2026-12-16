# Laser Tag Maze (prototype, hidden): how to refine the look

Read `docs/refine-look-playbook.md` first. A "soon" network prototype (Antigravity owns its page). Lighter notes.

## What I saw (2026-12-16)

- A 2.5D raycaster with magenta walls, a minimap, a joystick and a FIRE button. In the automated run, every frame showed "TAGGED! Respawning…", so the player was being tagged constantly while standing still at spawn. Check spawn protection.
- The 3D view is about 150 px tall; walls are flat colour bands with no shading by distance.
- The canvas ignores `devicePixelRatio`.

## Fixes

1. Spawn protection (2 s of invulnerability with a blinking outline) so players are not tagged on respawn. If that is a sim change, write it in `NEEDS.md`.
2. A taller view (about 55dvh) with a sharp canvas (R1); move the latency picker into a debug sheet.
3. Wall shading by distance (darken with depth), a neon edge line on wall tops, floor and ceiling gradients, and a scanline overlay.
4. Rivals as glowing capsules with a team-coloured visor; your laser beam as a bright line with bloom; a tagged rival flashes and dissolves.

## Done when

- [ ] No constant tagging at spawn; sharp and larger view with depth shading.
- [ ] `node games/lasermaze/test-sim.js` passes.
