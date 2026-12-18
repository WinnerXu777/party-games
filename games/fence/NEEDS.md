# Fence Line — Registry & Wiring Needs

Suggested `games.json` entry:

- **id**: `fence`
- **name**: `Fence Line`
- **status**: `playable`
- **players**: `2` to `4`
- **roomOptions**:
  - `size`: `[4, 5, 6]` (default `5`, label: "Meadow Size")
- **bots**: supported (`easy`, `medium`, `hard`)
- **theme**: Sunlit Meadow Survey (`#F3ECD8` bg, `#1F3326` ink, `#C8553D` terracotta accent, `#3A6EA5` slate blue)

## Look refresh notes (2026-12-17)

- The doc's numbers match the code (32-unit hit rectangles, about 20 px on a phone). Hit areas are now diamonds that tile the board (each point goes to its nearest gap), about 67 px across at 390 px wide.
- Placing is press, see the ghost fence, release; sliding off the board cancels. Keyboard Enter/Space still places at once.
- Local play has no bots in the page even though the engine has `botDecide`; adding seats with bot levels would need a setup change outside this refresh.
- The page had no fixture preview; one now runs when `engine.js` is missing, using `fixtures/playing.json` and `fixtures/over.json`.
