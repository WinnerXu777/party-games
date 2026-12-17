# Odd One Out: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Stakeout theme: `#0F2A33` night teal, `#FFB347` amber, Permanent Marker.

## What I saw (2026-12-16)

- Good: the suspect line-up silhouettes with a spotlight, "hold or tap to reveal" for the secret word, circular timers.
- Gates are a round avatar and a button in a card at the top.
- Voting and the result use bar charts and lists; the reveal ("The Odd One Out was Nora") is a small spotlight graphic.

## P0: playability

1. **Vote by line-up.** Let players vote by tapping a suspect in the line-up (silhouettes with name tags), not a list.

## P1: the stakeout

- A night street through binoculars or a car window: dark vignette, a street light cone, rain streaks on glass.
- The secret word on a case-file card with a paperclip, revealed under a flashlight beam that follows the finger while held.

## P2: motion, sound, feedback

- Reveal: the spotlight sweeps along the line-up and stops on the odd one; their silhouette fills with colour; a siren-tone sting.
- Votes appear as tally marks under each suspect.

## Done when

- [ ] Voting uses the line-up; the reveal is a spotlight sweep.
- [ ] Gates fill the screen; reduced motion; 360 px; `node games/odd/test-engine.js` passes.
