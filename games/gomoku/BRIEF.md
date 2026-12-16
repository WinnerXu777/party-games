# Gomoku (`gomoku`)

**Players:** 2
**Length:** 5 to 15 minutes (board 15 by 15; options: 13 quick, 19 long)
**Modes:** Pass the phone, Rooms (turn by turn), Computer players (easy, medium, hard)

## Pitch

Take turns putting black and white stones on a wooden board. The first player to line up five stones in a row wins. (五子棋)

## Rules

1. The board is a square grid of crossings, `size` by `size` (15 by 15 by default; 13 to 19 offered, engine accepts 9 to 19).
2. Black (seat 0) moves first; players alternate putting one stone on an empty crossing. Stones never move or come off.
3. The first player whose stones make an unbroken line of **five or more** across, down or diagonally wins at once (free-style rules: no forbidden moves).
4. If the board fills up with no line, the game is a draw.
5. **Swap rule (option, off by default):** after Black's very first stone, the other player may swap, taking over Black and that stone; the original first player then plays White and moves next.

## Engine contract

- **Phases:** `"playing"` (and `"opening"` for the one move where a swap is offered) then `"over"`.
- **Actions:** `{type:"place", r, c}`, `{type:"swap"}` (only in `"opening"`, only for the player to move).
- **Board:** `view.board[r][c]` is `null` or the **seat** that owns the stone; `view.blackSeat` says which seat is Black (changes after a swap). `view.winLine` is the winning run (five or more cells) when `view.winner` is a seat; `view.winner === "draw"` for a draw.
- **`options`:** `onlineOptions: ["size", "swap"]`.
- **Computer players:** easy always finishes a five or blocks one, otherwise plays loosely; medium plays the best-scoring spot but slips; hard also finds runs of fours that force a win and avoids handing them over.

## Look & Feel

- **Palette:** tea-house green `#1C2623`, panel `#26332F`, cream `#F3ECDC`, kaya wood `#D9A95B`, grid brown `#5A3B17`, lamp gold `#F0C35A`.
- **Fonts:** Fraunces (display), Nunito (UI).
- **Art:** no images needed: the board and stones are drawn in SVG.
