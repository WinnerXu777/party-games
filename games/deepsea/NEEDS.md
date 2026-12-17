
## Look refresh notes (2026-12-17)

- The doc's "25 tiles" is only the first dive: the engine removes empty tiles and adds dropped stacks at the end of each dive, so the trench path is drawn from `view.path` with any length.
- The doc says relic tiers 1–4; the page draws them as amphora, chest, idol and crown.
- `treasureTaken` carries the tier, but `treasureDropped` does not; a tier on drop would let the page show which relic was left behind.
- Local play has no bots in the page; the engine's `botDecide` is unused there.
- The page's `body { overflow-x: hidden }` made the body a scroll box and broke `position: sticky`; it is now `clip` so the oxygen and turn dock stay at the bottom of the screen.
