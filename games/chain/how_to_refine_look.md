# Once Upon a Chain: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Storybook Press look in the BRIEF: ivory `#FAF4E8`, burgundy `#7A1F3D`, forest ink, ochre, Playfair Display.

## What I saw (2026-12-16)

- The page uses the shared template layout (title, pill, score chips, card), also used by Ballpark, Claimstake, Echo, Lantern Hunt, Lonely Number and Scramble Sprint. It is tidy but does not feel like a book.
- Word chips (garden, feather, domino) and a textarea; "Submit Sentence". Bots write instantly.
- There is no sound. The story so far is not shown as a story while writing.

## P0: playability

1. **Show the story.** Above the input, show the last two lines of the story in book type so the writer has context (unless the rules hide it, then show a sealed page). Word chips mark themselves as used (strike + tick) once they appear in the sentence.

## P1: the book

- Each screen as an open book spread: two cream pages with a centre gutter shadow, page edges on the sides, a burgundy cloth cover peeking out.
- The story in Playfair with a drop cap on the first line of each chapter; the round as "Chapter 3".
- The vote screen as a page with each candidate line typeset as a quote with a small ornament between.

## P2: motion, sound, feedback

- Submitting: the page turns (a 3D `rotateY` of the right page with a shadow sweep) with a paper sound.
- Vote result: the winning line is "printed" (letters fade in left to right) and gets a gilded underline.
- The final book: pages flip through all chapters before the scores.

## Done when

- [ ] It looks and feels like a storybook, not the shared template.
- [ ] Writers see context; page turns animate; reduced motion skips them.
- [ ] 360 px; `node games/chain/test-engine.js` passes.
