# Pass the Charades: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Theatre theme: `#8E1F2F` curtain red, `#F7DD9A` gold, Abril Fatface.

## What I saw (2026-12-16)

- Strong theme: the scalloped valance, comedy/tragedy masks, gold-framed panels.
- The acting screen has a timer ring, a prompt card, Correct and Skip. The timer ring is static gold; there is no urgency in the last 10 s.
- Correct/Skip only change the prompt. "Time's up" is a card.

## P0: playability

1. **Actor safety.** The prompt should be readable at arm's length by the actor only: bigger type, with an optional "tilt to hide" (dim the prompt while the phone faces away) not required. At least make the prompt 28 px+.
2. **Timer urgency.** In the last 10 s the ring turns red, pulses each second and ticks; at 0, a buzzer.

## P1: the stage

- Curtains on both sides with fold shading (vertical gradient stripes), a stage floor in wood, footlights along the bottom as glowing dots.
- The prompt card as a gold-framed playbill card under a spotlight cone.

## P2: motion, sound, feedback

- Start of a turn: the curtains open. End: they close, then the turn result appears.
- Correct: the card flies up into a "Correct" pile at the top, applause sound, +1 pops on the team score. Skip: the card slides off to the side.
- Final: curtain call — teams bow (scores rise), confetti of roses.

## Done when

- [ ] The timer creates urgency; correct/skip are distinct animations with sound.
- [ ] Curtains, stage and spotlight give the screens depth.
- [ ] Reduced motion; 360 px; `node games/char/test-engine.js` passes.
