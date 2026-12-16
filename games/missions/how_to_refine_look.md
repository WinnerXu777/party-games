# Operation Redact: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Classified briefing theme: `#2E3A46` slate, `#C23B3B` red, Oswald.

## What I saw (2026-12-16)

- A consistent dossier style: red stamps, mission circles 1–5, a redaction bar on the role card, Success/Sabotage cards in the result.
- The redaction bar lifts instantly. Mission cards in the result appear at once, so the suspense of shuffled anonymous cards is lost.
- Gates leave most of the screen empty.

## P0: playability

1. **Mission result reveal.** Show the submitted cards face down, shuffle them (they swap places twice), then flip them one by one with a pause. A sabotage card flips with a red flash.

## P1: the briefing room

- A desk surface (dark slate with subtle texture) with the dossier as a manila folder; stamps with ink texture and slight rotation.
- The mission track as five mission badges on a map with a dotted route between them (the setup screen already has a little route sketch; reuse it on the board).

## P2: motion, sound, feedback

- Redaction: the black bar peels off like tape (clip-path animation) with a tearing sound.
- Votes: approve/reject cards slam down; the tally stamps "APPROVED" or "REJECTED".
- Final: "OPERATION COMPLETE" or "OPERATION COMPROMISED" stamp over the map.

## Done when

- [ ] Mission results are revealed card by card after a shuffle.
- [ ] Gates fill the screen; the dossier has texture.
- [ ] Reduced motion; 360 px; `node games/missions/test-engine.js` passes.
