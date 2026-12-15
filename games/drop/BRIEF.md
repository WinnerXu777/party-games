# Drop Line

**Players:** 2   **Modes:** pass the phone, own phones (room code), computer players
**Owner:** Antigravity (end-to-end)

A 7×6 gravity disc duel with two tactical special discs per player: the heavy **Anvil** that crushes the disc beneath it, and the **Shifter** that slides an entire row sideways.

## Rules (what the engine implements)

- Two players alternate dropping discs into a **7-column by 6-row** vertical frame (`col: 0..6`).
- A **Standard Disc** (`kind: "normal"`) falls to the lowest empty slot in the chosen column.
- Each player also starts the match with **two one-use Special Discs**:
  1. **Anvil Disc** (`kind: "anvil"`): Falls into any non-full column. If there is a disc directly below where it lands, the Anvil **crushes and removes that disc** and drops one slot lower into its space.
  2. **Row Shifter** (`kind: "shiftL"` or `kind: "shiftR"`): Falls into any non-full column normally, then **rotates that entire landing row 1 space left or right** (wrapping around the frame edge), after which gravity settles any discs above empty spaces. Both directions draw from the player's single Shifter charge.
- First player to connect **4 of their discs in a row** (horizontally, vertically, or diagonally) wins. If a Shifter move creates 4-in-a-row for both players at once, the active player who made the move wins.
- If the frame fills with no 4-in-a-row, the match ends in a draw.

## Theme: Cobalt Foundry Arcade

Deep marine navy backdrop, machined cobalt-steel drop frame, coral-red and solar-yellow bevelled discs, and electric cyan special badges.

| | |
|---|---|
| Background | `#0C1A2B` |
| Frame | `#193A63` |
| Text | `#EDF4FC` |
| Player 1 (Coral) | `#FF5A5F` |
| Player 2 (Solar) | `#FFC83D` |
| Accent (Cyan) | `#38BDF8` |
| Display font | Space Grotesk (Google Fonts) |
| Body font | Outfit (Google Fonts) |

This theme belongs to this game alone. Includes a small **Games** link (`href="../../"`) in the corner styled in this game's look.

## Screens

- Setup (2 players, optional Classic vs Specials toggle — Specials on by default)
- Interactive 7×6 drop frame with column tap buttons (≥ 44 px), special disc selector bar (Normal / Anvil / Shift ← / Shift →), remaining special counters, and last-move highlight
- Game Over banner highlighting the winning 4-in-a-row line
- How to Play sheet and Settings sheet (sound, reduced motion, restart)

## Engine contract

Config passed to `newGame`:

```
{ players: 2, names, options: { specials: true } }
```

Phases: `playing` → `over`

`view(state, p)` returns:

```
{
  id: "drop", phase, me, turn, names,
  rows: 6, cols: 7,
  board: [[int|null]],          // row 0 = top, row 5 = bottom
  specials: [{ anvil, shift }, { anvil, shift }],
  lastMove: { player, col, row, kind }|null,
  winLine: [[r,c], ...]|null,
  winner: int|null, draw: boolean
}
```

Actions accepted by `act(state, p, action)`:
- `{ type: "drop", col: 0..6, kind: "normal" | "anvil" | "shiftL" | "shiftR" }`

Events returned from `act`:
- `dropped { player, col, row, kind, crushed }`
- `gameOver { winner, draw, winLine }`

Hidden information: None (perfect information).

## Content

None.

## Art

Image prompts in `assets/games/drop/manifest.json`. The game renders a crisp bevelled cobalt drop frame and discs with pure CSS/SVG and zero art dependencies.

## Definition of done

1. Works at 360 px wide, no sideways scroll, tap targets ≥ 44 px, visible keyboard focus, respects `prefers-reduced-motion`.
2. Engine passes `node tools/test-engines.js drop` and `node games/drop/test-engine.js` (gravity, 4-in-a-row all directions, Anvil crush, Row Shifter + gravity, alpha-beta hard bot beating medium and easy with < 200 ms per move).
3. Room mode works via `RoomShell.boot("drop", ...)`.
4. Fixtures exist for `playing` and `over`.
