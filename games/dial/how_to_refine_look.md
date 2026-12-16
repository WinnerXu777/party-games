# Spectrum Dial: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Retro radio theme: `#0E6E6E` teal, `#FF7A45` orange, cream dial, Bungee.

## What I saw (2026-12-16)

- The half-circle dial is the centrepiece and reads well. Spectrum ends ("Easy to juggle" ↔ "Impossible to juggle") are shown as two boxes either side.
- The guessing needle is dragged; the reveal shows the target wedge. The shutter is a button ("Open Shutter (Peek at Target)").
- The reveal does not build up: the wedge and score appear together.

## P0: playability

1. **Dragging the needle.** Let the team drag anywhere on the dial (not only on the needle) with R10 pointer capture, and show the needle's percentage while dragging.

## P1: the radio

- A wooden radio cabinet around the dial with a speaker grille cloth texture, two knobs (one turns as the needle moves), and a glass cover over the dial with a highlight arc.
- The dial face with printed frequency ticks and numbers like an old tuning dial.
- The shutter as a physical slide cover that slides open and closed over the dial.

## P2: motion, sound, feedback

- Reveal: the shutter slides open from the left (300 ms), the scoring wedge sweeps in, and a static "radio tuning" sound resolves into a tone when the needle is in the bullseye.
- Score: points count up on the team plates; a bullseye gets a gold flash.

## Done when

- [ ] The needle can be dragged from anywhere on the dial.
- [ ] The radio has depth (cabinet, glass, knobs); the shutter slides.
- [ ] The reveal builds up; reduced motion; 360 px; `node games/dial/test-engine.js` passes.
