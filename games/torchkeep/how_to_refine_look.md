# Torchkeep (prototype, hidden): how to refine the look

Read `docs/refine-look-playbook.md` first. A "soon" network prototype (Antigravity owns its page). Lighter notes.

## What I saw (2026-12-16)

- An isometric dungeon with walls, rune plates, slimes and capsule heroes. The view is about 170 px tall; the canvas ignores `devicePixelRatio`. Characters are 6–8 px.
- Debug controls (latency, Ghost ON/OFF, RTT/Pending/Recon/Drops) sit above the game.

## Fixes

1. A sharp canvas (R1), the view at about 55dvh and zoomed so heroes are at least 20 px; the debug strip in a sheet.
2. Torchlight: a dark overlay with radial light around each hero and on wall torches (flicker), stone texture on floors, wall tops lighter than faces.
3. Heroes with a facing direction and a slash arc animation; slimes that squash as they move and splat when defeated; rune plates that glow when pressed and a gate that slides open.

## Done when

- [ ] Sharp, larger, torch-lit view; actions read clearly.
- [ ] `node games/torchkeep/test-sim.js` passes.
