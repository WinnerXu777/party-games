# Party Games

A platform of mobile-friendly party games: card, board, word, drawing and social games for groups, played on the phones people already have.

Starting point: [Calculate 24](https://github.com/WinnerXu777/calculate-24), a single-file game that proved small games can ship fast on free hosting.

## Where we are

Brainstorming. Nothing is built yet.

- [`docs/game-candidates.md`](docs/game-candidates.md): sixteen game candidates, a suggested launch order and platform options.
- [`docs/brainstorm.html`](docs/brainstorm.html): the same list as an interactive page (filter, star favourites, copy a shortlist). Open it in a browser.

## Direction (draft)

- Each game is a plain function `(state, action) -> new state`, so it runs in the browser for pass-the-phone play and on a server for room-code play.
- Ship pass-the-phone games first (no server), then add live rooms.
- Every game gets its own name, art and content; only classic mechanics are reused.
