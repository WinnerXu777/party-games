# Needs: Echo Chamber (`echo`)

## Registry entry (`games.json`)

- **id:** `echo`
- **title:** `Echo Chamber`
- **players:** 2–8
- **modes:** pass-the-phone, room (uses server `deadline`), bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["maxRounds"]` (values: 6, 8, 10; default 8)
- **pitch:** Watch the glowing 4-pad pattern and echo it back before time runs out — each round grows by one step.

## `tools/room-play.js` MOVES entry

- In `"echo"` phase: `{ type: "echo", seq: view.pattern }`.
- In `"reveal"` phase (seat 0): `{ type: "next" }`.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/echo/manifest.json` (`cover.png`, `logo.png`, `bg.png`). Page renders with CSS glowing synth pads and Web Audio chimes today.
