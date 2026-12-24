# Needs: Telephone Doodle (`doodle`)

## Look refresh (2026-12-17)

- **One pad shape everywhere.** Strokes are stored as 0–1 coordinates of whatever frame they were drawn in. The old pad was 4:3. The pad, the describe view and the reveal are now all 4:5, so the drawing area is about 47% of a phone's height and a drawing looks the same on every screen. The three fixtures with drawings (`reveal`, `over`, `round-describe`) were rescaled to 4:5 so they keep their shape. Saved games from before the change would show drawings slightly stretched. Please consider storing the pad's aspect with each drawing.
- **Timers restart on every render.** `view().deadline` is the full time for the step, not the time left. In local play each player sees one render, so it works. In a room, every other player's submit re-renders the page and restarts the countdown. Please send a real `endsAt` or seconds-left value.
- **Stroke replay.** The reveal replays each drawing from the stored points (there is no timing data), over about 0.5–2.2 s.
- The doc matched the code (canvas already used `devicePixelRatio`).

## Done (Claude)

- `deadline()` closes each step on the server's clock (draw or write time + `view().clockGraceMs`); anyone who has not submitted gets a placeholder. The page counts down from `game.clockLeft()`, so another player's submit no longer restarts it.

## Round ten (Claude)

- **Modes** (`options.mode`): `normal`; `secret` (the page hides your own lines while you draw, the engine only names the mode); `copycat` (write, then draw, then everybody looks at the drawing before theirs for five seconds and draws it from memory; the last page describes). `{ type: "looked" }` takes the drawing out of the view, so a reload does not show it again.
- **Whoever owns a book turns its pages** in a room (`turn` in the reveal is the owner); every phone shows the same page. `autoNext` is left out on purpose: people laugh and talk here.
- **Strokes are packed** (`{ color, width, p }`, four letters a point, `pack()` in the engine), because the room server refuses more than 16 KB in one message. The page drops points that nobody can see before it sends.
- The bookshelf at the end saves each book as a 1080 × 1350 picture.
