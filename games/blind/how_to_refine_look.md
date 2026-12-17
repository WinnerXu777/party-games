# Blind Hand: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Night fireworks theme: `#0B1030` night, `#FF5E7E` pink, Fredoka.

## What I saw (2026-12-16)

- The fireworks sky is drawn as five columns of empty slots that fill with colour. It looks like a progress bar, not fireworks.
- Teammates' hands are clear (colour + number cards with hint marks). Your own hand is "???" cards.
- Playing a card, discarding and giving hints have no motion; a misfire (losing a fuse) is a counter change.
- The game-over screen has a few line fireworks (good start).

## P0: playability

1. **Hint marks.** Show what you know about your own cards clearly: a colour dot and/or number on the back of each of your "???" cards, updated after every hint, with a little "new" glow on cards that just got information.
2. **Hint flow.** Giving a hint: tap a teammate, then choose colour or number; the matching cards in their hand highlight before you confirm.

## P1: the sky

- A night sky with stars, a skyline silhouette at the bottom, and a soft moon.
- Each colour stack is a firework that grows: at 1 a small burst, at 5 a large multi-ring burst, drawn in SVG or canvas in that colour. Empty stacks show as unlit launch tubes on the skyline.
- Cards as paper firework packets: a coloured band, a large number, a little fuse at the top.

## P2: motion, sound, feedback

- A successful play: the card flies up from the hand, and a firework launches with a trail and bursts at that stack's height (R6 in the card's colour).
- A misfire: the card fizzles with smoke and one fuse burns down (a spark travelling along a fuse icon).
- Hints: the hinted cards in the teammate's hand pulse once.
- Game over: a finale of bursts scaled to the score.

## Done when

- [ ] The board looks like fireworks over a skyline, and each success launches one.
- [ ] Misfires, hints and the finale are visible events.
- [ ] Reduced motion uses static bursts; 360 px; `node games/blind/test-engine.js` passes.
