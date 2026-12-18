# Circuit Out: needs and notes

## Look refresh notes (2026-12-17)

- The doc is right that "Next Circuit" was live while unsolved (the engine answers `next` with an error). The button is now disabled and marked locked until the board is dark.
- Engine request: a `{ type: "skip" }` action that moves on to the next circuit without stars, so a stuck player can skip instead of resetting forever.
- Engine request: `solve` is exported but there is no hint action; a `hint` action (one cell from the solution) would fit the page later.
