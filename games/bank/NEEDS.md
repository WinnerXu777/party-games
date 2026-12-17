# Bank or Bust — Registry & Wiring Needs

Suggested `games.json` entry (once ready for Claude to flip / wire):

- **id**: `bank`
- **name**: `Bank or Bust`
- **status**: `playable`
- **players**: `2` to `6`
- **roomOptions**:
  - `target`: `[2000, 3000, 5000]` (default `3000`, label: "Target Score")
- **bots**: supported (`easy`, `medium`, `hard`)
- **theme**: Copper Foundry Vault (`#18161B` bg, `#F6F0E4` ink, `#E07A47` copper accent, `#F3C969` brass)

## Look refresh notes (2026-12-17)

- `how_to_refine_look.md` is right about the code. The doc doesn't mention two things the code does: there was no fixture preview bar, and the target was picked from a `<select>`. The page now shows a "Preview fixtures" button when `engine.js` is missing, and the target is a three-button choice.
- Locked dice "move to a shelf" on the page. The engine only stores `keptThisTurn` as face groups, so the shelf animation works by matching the selected dice in the DOM to the new group. In a room, another player's keep can't be matched this way, so it just stamps in place. An optional `indices` field on the `kept` event would let rooms fly those dice too.
- Sound and vibration now live in the Vault Settings sheet (Vibration was added there). They use the shared look.js kit.
