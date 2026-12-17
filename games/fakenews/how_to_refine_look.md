# Fake News Bureau: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Vintage Broadsheet theme: `#F2E8D5` newsprint, `#B91C1C` red, Playfair Display.

## What I saw (2026-12-16)

- A nice masthead ("VOL. XLII · EST. 1924"), newsprint colours and serif type.
- The reveal ("Front Page Breakdown") is a list of boxes; the true answer has a small "VERIFIED TRUTH" label.
- Gates are a small dispatch card at the top of an empty page.

## P0: playability

1. **Reveal order.** Reveal the fakes first one by one (who wrote it, who fell for it), then the truth last with a stamp, so the room can react to each.

## P1: the newspaper

- Lay out the vote and reveal screens as a front page: a masthead, column rules, each answer as a headline with a short body line, and a halftone photo placeholder (a dot-pattern rectangle) for flavour.
- Newsprint texture (R7 with a warm tint) and slightly uneven ink (a tiny text-shadow).
- Gates as a sealed telegram envelope with the reporter's name.

## P2: motion, sound, feedback

- Filing a dispatch: the card is "typed" (typewriter clack) and slides into an outbox.
- Reveal: a red "FAKE" or green "TRUE" rubber stamp slams onto each headline (scale 1.4 → 1, rotate −8°) with a thump and a 15 ms buzz.
- Final: the winner's name as the banner headline of a special edition.

## Done when

- [ ] Screens read as a newspaper front page; the reveal is a sequence of stamps.
- [ ] Gates fill the screen; reduced motion; 360 px; `node games/fakenews/test-engine.js` passes.
