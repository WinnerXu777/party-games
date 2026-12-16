# Werewolf Night: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Moonlit village theme: `#1B1B4B` night blue, `#F4EFD0` moonlight cream, Cinzel and Lora.

## What I saw (2026-12-16)

- The village illustration (moon, pines, houses with lit windows) on the setup and dawn screens is good, and the role card flip is a nice idea.
- **Background seam.** The `body` gradient ends where the content ends, and below it the `html` background (`--bg`) shows as a different-coloured band across the bottom of every short screen (pass phone, role card, voting). Put the gradient on `html` or give `body` `min-height: 100dvh` so it covers the screen.
- Gates and role cards are small cards at the top; most of the screen is empty.
- Night actions, dawn and vote results are text in cards; the vote tally is thin bars.

## P0: playability

1. Fix the background seam (above).
2. **Role card.** Make the card the hero: a tall tarot-style card (2:3) that flips in 3D on reveal, with the role illustration drawn in SVG (moon-wolf, eye for the seer, cross for the doctor, lantern for villagers).

## P1: the village

- Every screen gets the night sky and the village silhouette at the bottom; at dawn the sky gradient shifts to pink-orange.
- Player lists as houses or lanterns; eliminated players' windows go dark.

## P2: motion, sound, feedback

- Night falls: the sky darkens, stars fade in, a howl. Dawn: the sun rises behind the houses and the victim's house window goes dark.
- The vote: tally bars fill one vote at a time; the exiled player's card flips to reveal their role.
- Discussion timer: a moon that moves across the sky.

## Done when

- [ ] No background seam on any screen.
- [ ] Role cards are big, flip and have drawn art; night/dawn transitions animate.
- [ ] Reduced motion; 360 px; `node games/wolf/test-engine.js` passes.
