# Quick Draw Duel: notes from the look refresh

## Doc vs code
- **Decoy setting bug (fixed in the page):** the setup offered `light` / `normal` / `chaos`, but the engine only knows `none` / `few` / `normal` / `lots`. It quietly fell back to `normal`, so Light and Chaos did nothing. The page now sends `few` and `lots`.
- A false start ends the round at once (engine rule), so "every pad shows its own result" means the pad that tapped. The winner's pad shows the reaction time, and a false start's pad shows TOO EARLY with a lock. The other pads dim.

## Engine requests
- None needed. Optional: a `tapsBeforeEnd` list, if the rules ever let more than one player tap per round.
