# Needs: One Word Clue (`clue`)

## Look refresh (2026-12-17)

- **Fixed in the page: refresh during writing.** After a refresh, the page forgot whose turn it was. It showed the clue input to the first writer again, even if they had already written, and Stick Clue then failed. The page now works out the current writer and gate from the restored game, the same way it does after a move.
- **Why a clue was crossed out.** `view()` sends `crossedOut` but not the reason. The engine knows it (`crossedOut` events carry `duplicate`, `matches word` or `manual`). The page now groups clues with the engine's own `_normWord` so the duplicates sit together, and it treats a lone crossed clue that matches the mystery word as "the word itself". Please add `reason` to each clue in `view()`, so a reviewer who opens the page mid-review sees the same thing.
- The doc matched the code otherwise.
