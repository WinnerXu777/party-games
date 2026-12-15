# Engine task: doodle

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/doodle/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- A telephone chain: every player owns one chain; at each step the chain passes to the next seat, and the step type alternates write, draw, describe, draw... The view shows a player only their current assignment (the previous link in their chain), never the rest of the chain until the reveal.
- Steps are concurrent (everyone works at once), so `waitingOn` lists seats that have not submitted. Keep `view` free of a numeric `turn` key (use `stepNo`) so the room bar does not say 'Your turn'. The host's Skip fills a missing seat with an empty drawing or a placeholder phrase via `autoplay`.
- Drawing format is the same as the `draw` game: `{type:'stroke', color, width, points}` with the same caps (400 points a stroke, 150 strokes a board, clamped to 0..1000 by 0..750). Read `games/draw/engine.js` and reuse its validation.
- Reveal: the engine returns every chain in order, one chain at a time, with a `next` action from the host. Content: 100+ original starter phrases in `content/` that are fun to draw. No computer players: omit `botDecide`.
