# Doodle Guess: notes from the look refresh

## Where the doc and the code differ

- **Canvas size.** The doc asks for a canvas that fills the width at about 50dvh tall. The board is fixed at 1000×750 by the engine (`BOARD_W`, `BOARD_H`), so it stays 4:3. At 390 px wide that is about 275 px tall (about a third of the screen). The page caps the board width at `52dvh × 4/3` so it never gets taller than about half the screen on wide displays. A taller board would need a new `BOARD_H` in the engine, and the saved strokes and fixtures would have to be rescaled.
- **Tools in one row.** Eight colours, three sizes, Undo, Clear and Finish do not fit in one row at 360 px with 44 px touch targets. They sit in two rows on a wooden shelf right under the board: colours in the first row, sizes, Undo, Clear and Finish in the second. At 360 px each colour cell is about 43×44 px.

## Requests for the engine (Claude)

- **Turn deadline.** The turn timer lives only in the page. The page now keeps the turn's start time in `sessionStorage` (`partygames.draw.clock.v1`), so a refresh no longer resets the candle. Each player's phone in a room still runs its own clock. A `deadline` in the view would keep everyone in step.

## Done (Claude)

- `deadline()` ends each drawing turn on the server's clock; the candle on every phone follows `game.clockLeft()`, and the drawer's phone no longer sends timeUp in a room.

## Round ten (Claude)

- **The line grows while it is drawn.** The drawer's phone sends `{ type: "stroke", lines: [{ id, at, color, width, p }] }` at most once every 350 ms. `id` is the line's number, `at` the number of points the server already has, `p` the new points packed with `GameEngine.pack` (four letters a point). A piece that arrives twice does no harm. `view().strokes` uses the same packed form; the older `{ color, width, points }` action still works.
- **The drawing screen is built once a turn** (`buildDraw`) and then only patched (`patchDraw`), so a half-typed guess and a line in progress survive every update. The canvas only gets the new points.
- The board is a square of 1000 × 1000, and `fitBoard()` gives it the height that the other rows leave, also above the phone's keyboard.
- The next turn starts by itself (`autoNext`), and words that were used in earlier games stay away (`used`, `options.avoid`: positions in content/words.json, so add new words at the end).
