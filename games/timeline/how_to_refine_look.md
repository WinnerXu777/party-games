# Chronicle Line: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Museum Archive theme: `#231F20` charcoal, `#D4A359` gold, Cinzel.

## What I saw (2026-12-16)

- The new event card sits at the top; the timeline is a vertical list of event rows with year badges and "+ Place Before/Between/After" buttons between them.
- Placing jumps to a result card (green "Exact chronology" or red "Out of order"); the event does not move into the timeline.
- Lives are hearts in the player chips.

## P0: playability

1. **Place by moving the card.** Let players drag the new card into a gap (gaps open up as it is dragged over them), or tap a gap as today. The card then slides into place.

## P1: the archive

- A museum wall: a dark panelled backdrop with a picture rail. Events as museum placards (cream card, gold frame, small category icon drawn in SVG: gear for inventions, film for movies, scroll for history).
- The timeline as a brass rail with year markers.

## P2: motion, sound, feedback

- After placing: the card's year flips over (a split-flap style), then a green glow or a red shake; a wrong card slides to its correct spot so players learn.
- Losing a life: a heart cracks and fades.
- Final: the full timeline scrolls past with the winner's name engraved on a plaque.

## Done when

- [ ] Cards move into the timeline and wrong ones move to their true spot.
- [ ] The archive look has placards and a rail.
- [ ] Reduced motion; 360 px; `node games/timeline/test-engine.js` passes.
