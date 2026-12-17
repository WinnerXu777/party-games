# Skidway: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Neon night on ice theme: `#0E1233` night, `#37E6FF` cyan, Russo One.

## What I saw (2026-12-16)

- A chase camera rotates with the car (good), but the car is tiny (about 12 × 24 px) and the scene is mostly empty dark blue with dots. The track is a pale band with a pink edge.
- The steering dial in the bottom-left takes a large area and is hard to read. "Steering: drag" in a small box is the only hint of how to steer.
- "Steering flips in 2" is a good warning. When the flip happens there is no strong visual change.

## P0: playability

1. **Scale.** Zoom the camera so the car is about 28 × 52 px and you can see about 1.5 s of track ahead. Move the car's screen anchor from 72% to about 78% of the height.
2. **Steering input.** Let the player drag anywhere on the lower half of the screen left/right to steer (R10), with a slim indicator bar showing the current steer amount. Keep the dial as an optional mode, but smaller.
3. **Flip state.** While steering is flipped, tint the HUD and track edges magenta, show an "⇄ flipped" badge, and mirror the steering indicator.

## P1: the rink

- Ice with reflections: a faint mirrored glow of the edge lights, scratch lines, and snow drifts beside the track. Neon posts or barriers along the edge with bloom (draw twice: wide low-alpha, then thin bright).
- The car: a body with a cockpit, headlights casting two cones on the ice, tail lights, and a drop shadow. Rivals are ghosted (already translucent), with name pills.
- Mini-map: a thicker track line and dots for every racer.

## P2: motion, sound, feedback

- Tyre marks already exist; add ice spray particles when sliding sideways and a short bloom on the handbrake.
- Lap complete: a banner "Lap 2/3" with a time split; the last lap gets a "Final lap" banner.
- Engine hum pitch follows speed; a skid hiss follows slip angle. Haptics: wall hit `[30,30,30]`, lap 12 ms.
- Results: a podium with lap times and a best-lap highlight.

## Done when

- [ ] The car and track are readable at 390 × 844 with time to react.
- [ ] Steering by drag works; flipped steering is obvious.
- [ ] The rink has depth and light; laps and crashes are events.
- [ ] `node games/skidway/test-engine.js` passes.
