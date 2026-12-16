# Blind Auction: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Art-Deco Auction House theme: `#141824` midnight, `#D4AF37` gold, Cinzel.

## What I saw (2026-12-16)

- Strong deco styling (gold frames, gavel icon, Cinzel). The lot card has a gold frame and a small icon; the estate value is in a box.
- The bid screen: big number, a slider, PASS / −5 / +10 / ALL-IN. Solid.
- **The gavel moment is flat.** "Sold to Duchess Mei!" appears as a card; the bids are a list. The reveal of sealed bids, the most exciting moment, has no sequence.
- Lots are text with a tiny icon; mystery crates and cursed relics look the same.

## P0: playability

1. **Sealed-bid reveal.** Show each bidder's envelope face down, then open them one by one from lowest to highest (or all at once with a drumroll), with the amounts counting up, ending on the winner with the gavel.

## P1: the saleroom

- Each lot gets a drawn illustration by type (crate, relic, jewel, painting) in gold line art on a velvet plinth with a spotlight cone.
- Background: deco sunburst lines and a curtain at the edges; the gold frame with a metallic gradient and corner ornaments.
- Purses as small coin stacks beside each name.

## P2: motion, sound, feedback

- Gavel: it swings down with a bang, the screen shakes 3 px, a "SOLD" stamp in gold. Coins slide from the winner's purse to the lot.
- Cursed lots: a purple smoke puff on reveal. Mystery crates: the lid pops open to reveal the value.
- Eliminated (poorest) collector: their name plate dims and a "struck" line draws through it.

## Done when

- [ ] Sealed bids open in a sequence that builds suspense.
- [ ] Lots have illustrations; the gavel moment has motion and sound.
- [ ] Reduced motion; 360 px; `node games/auction/test-engine.js` passes.
