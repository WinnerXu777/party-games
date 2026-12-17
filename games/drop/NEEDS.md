# Drop Line — Registry & Wiring Needs

Suggested `games.json` entry:

- **id**: `drop`
- **name**: `Drop Line`
- **status**: `playable`
- **players**: `2` to `2`
- **roomOptions**:
  - `specials`: `[true, false]` (default `true`, label: "Special Discs (Anvil & Shifter)")
- **bots**: supported (`easy`, `medium`, `hard`)
- **theme**: Cobalt Foundry Arcade (`#0C1A2B` bg, `#EDF4FC` ink, `#FF5A5F` coral, `#FFC83D` solar)

## Look refresh (look/boards)

- **Doc vs code:** the refine doc says the disc pushed out by a Row Shifter "falls off the edge". The engine rotates the row (`applyDrop` wraps `orig[(c + 1) % COLS]`), so nothing leaves the board: the disc at one end comes back in at the other. The page animates it that way (it slides out one side and back in the other), then the discs above settle with gravity.
- Discs carry no record of which kind they were once landed, so the anvil and shifter icons show on the selector, the ghost disc and the falling disc, not on discs already in the frame. If that is wanted, `view()` would need a per-cell kind.
- The page has no fixture preview mode (the `fixtures/` files are not loaded by it); unchanged.
