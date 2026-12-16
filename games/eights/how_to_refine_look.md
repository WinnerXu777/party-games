# Crazy Eights Plus: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Diner theme: `#B8F0DE` mint, `#E5383B` red, chrome, Righteous.

## What I saw (2026-12-16)

- The diner style (mint, red, checkerboard trim, jukebox icon) is clear. Cards (`cardFaceHtml`) are readable.
- Cards do not move between hand, pile and deck. Playable cards have a red border, but it is the same red used for hearts and diamonds, so it is hard to tell which cards are playable.
- 7 cards wrap to 2 rows; Draw Card / Pass Turn are below the fold at 390 × 844.
- The "You have a card you can play" message appears as an error banner at the top.

## P0: playability

1. **Playable cards.** Mark playable cards by lifting them 8 px and dimming the others to 55%, not by a red border.
2. **Hand and actions.** A one-row overlapping fan that scrolls sideways; Draw and Pass in a sticky bottom bar. Replace the top error banner with a short hint under the discard pile.

## P1: the diner booth

- A formica tabletop (a speckle pattern) with a chrome edge (a metallic gradient line), a napkin dispenser or jukebox drawn in SVG as a corner prop.
- A deck as a small stack with thickness, the discard pile slightly messy.
- Suit picker (after an 8) as four big chrome buttons with drawn suit symbols, not emoji.

## P2: motion, sound, feedback

- Playing: the card flies to the discard pile and lands with a small rotation. Drawing: a card slides out of the deck into the hand and flips face up.
- Special cards (+2, skip, reverse) show a short badge burst ("+2!", a "⟲" spin for reverse) over the pile, and the direction indicator rotates.
- A jukebox "ding" for plays; a buzzer for illegal; a short neon flicker on the winner's booth.

## Done when

- [ ] Playable cards are obvious without relying on colour alone.
- [ ] Draw, play and specials animate; actions stay in thumb reach.
- [ ] Reduced motion; 360 px; `node games/eights/test-engine.js` passes.
