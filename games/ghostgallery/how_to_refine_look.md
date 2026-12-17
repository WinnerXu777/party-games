# Ghost Gallery (prototype, hidden): how to refine the look

Read `docs/refine-look-playbook.md` first. This is a "soon" network prototype (Antigravity owns its page). Lighter notes; do them once the netcode settles.

## What I saw (2026-12-16)

- A wireframe corridor (rectangles in perspective) with mint ghost sprites, a laser line on tap, a boss circle, and latency buttons (LAN / Wi-Fi / Flaky 4G).
- The canvas ignores `devicePixelRatio`, so lines are soft on phones.
- The latency test buttons and score chips take the top third of the screen; the play area is about 180 px tall on a 390 × 844 screen.

## Fixes

1. Sharp canvas (R1) and a play area of about 60dvh. Move the latency picker into a debug sheet.
2. The gallery: replace wireframe rectangles with a corridor of picture frames on dark walls, candle sconces with flicker, a patterned carpet in perspective.
3. Ghosts: translucent bodies with a glow, a wobble, and a fade-out "poof" with particles when hit. The boss gets a health ring and a hit flash.
4. Tap feedback: a muzzle sparkle at the bottom of the screen and a hit marker; haptic on hits.

## Done when

- [ ] Sharp, large play area; the corridor reads as a haunted gallery; hits feel good.
- [ ] `node games/ghostgallery/test-sim.js` passes.
