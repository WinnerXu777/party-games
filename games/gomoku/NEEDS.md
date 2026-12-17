# Gomoku: needs and notes

- The look doc says the page has no sound and no save; both are now added in the page (sounds through look.js, save in localStorage `pg_gomoku_save_v1` for pass-and-play). An engine-side `serialize`/`restore` would be cleaner than saving `st` from the page.
- Room mode restores from the room shell as before; the local save is skipped when `?room` is in the URL.
- The 15×15 board at 360 px gives about 21 px between crossings, under the 44 px target; the touch magnifier and the confirm button (`#btnPlace`) are the workaround. The 13×13 option gives about 25 px.
