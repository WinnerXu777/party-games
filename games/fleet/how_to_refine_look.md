# Hidden Fleet: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Blueprint theme: `#123A7A` blueprint blue, `#E5484D` red, Share Tech Mono.

## What I saw (2026-12-16)

- Strong theme: blueprint grid, mono type, compass. The 10 × 10 placement grid uses most of the width with about 21 px cells.
- Ships are listed as buttons with little squares ("CARRIER ▢▢▢▢▢"). Placing is tap-a-vessel, set direction, tap-a-cell. There is no drag and no ghost preview of where the ship will go.
- Battle shots show marks; hits and sinks have no event.

## P0: playability

1. **Ghost placement.** While a ship is selected, pressing on the grid shows a ghost ship at that cell in the current direction (green if legal, red if not). Release to place. A second tap on a placed ship rotates it.
2. **Drag ships.** Allow dragging a placed ship to move it.
3. **Bigger cells.** Remove side gutters so cells reach 30 px or more at 390 px.

## P1: the blueprint

- Ships drawn as top-down hull outlines in white line art (bow, deck lines, turrets), not squares.
- Hits as red X with a small fire glyph; misses as white splash rings. A sunk ship shows its full outline crossed out.

## P2: motion, sound, feedback

- Firing: a target reticle shrinks onto the cell, then a splash ring (miss) or a flash and smoke (hit). Sunk: the outline of the ship draws itself, then a "SUNK" stamp.
- Sounds: a sonar ping when aiming, a splash, a boom. Haptics on hit.

## Done when

- [ ] Placement shows a ghost; ships can be dragged and rotated.
- [ ] Ships look like ships; hits, misses and sinks animate.
- [ ] Reduced motion; 360 px; `node games/fleet/test-engine.js` passes.
