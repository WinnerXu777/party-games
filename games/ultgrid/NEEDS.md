# Ultimate Grid: needs and notes

## Look refresh notes (2026-12-17)

- The doc says cells were about 30 px; the code gave about 31 px at 390 px. With thinner sector gaps and frame they are now about 36 px at 390 px (the doc's 40 px would need the board wider than the screen once the sheet border and title block margins are counted). Cells stay under 44 px on a 9×9 board; the dim veil on sectors you can't play and the arrow to the next sector are the workaround.
- The page called `game.act(v.turn, …)` in room mode too; it now passes `game.me` there (the room shell ignores the seat, so behaviour is unchanged).
- The engine's `view` has no `activeBoard` explanation when the sent-to sector is closed; the page says "Any open sector" in that case.
