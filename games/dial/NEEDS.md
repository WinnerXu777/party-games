# Needs: Spectrum Dial (`dial`)

## Look refresh (2026-12-17)

- **Doc vs code.** The doc says the needle is dragged only on the needle. The old page already took a drag anywhere on the dial, with pointer capture and a percentage readout under it. The page now takes the press anywhere in the dial window (glass included), shows the percentage at the needle tip while you drag, and turns the tuning knob with it.
- **Fixed in the page.** The Reduce Motion setting was saved but never applied; it now is. After a refresh in the psychic's peek phase, the old page went straight to the dial (shutter closed). It now puts the pass-the-radio gate back up first.
- **Room scoring count-up.** The plates count up from the scores the page last saw before the reveal. A phone that joins during a reveal shows the totals without a count-up. A `scoresBefore` (or the team that scored) in `view().reveal` would make that exact.

## Round ten (Claude)

- **One pointer for each teammate** (`view().dials[seat]`, null until it is touched), the needle (`dial`) at their middle. Everybody on the team locks (`locks`, `guessers`), the last lock opens the shutter; moving a pointer again takes that lock back. `{ type: "lock", value }` moves and locks in one go. With one phone the page starts the game with `options.onePhone: true`: one needle, one lock.
- **Teams take turns** whatever the number of players, inside a team everybody is psychic once before anybody is twice, and the game only ends after both teams had equally many turns.
- In a room the psychic sees the target and writes the clue on one screen (`clue` is accepted in `psychicPeek`).
- The shutter is a fan: `coverPath(from, to)` is what it still covers, `playReveal()` folds it away from the end farthest from the target. About 2.9 seconds; at once with reduced motion.
- Computers read pole names, words of strength, numbers and "middle" in a clue (`readClue`). A clue they do not understand they leave to their teammates.
- The fixtures in `fixtures/` show the old single needle and are not used any more.
- Brief: options are `mode` ("team", "coop") and `targetScore` (10, or 5 for a quick game).
