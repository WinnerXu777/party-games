# UI audit: phone play readiness

Run it any time: `PORT=8791 node server/server.js &` then `NODE_PATH=$(npm root -g) node tools/ui-audit.js`.
It opens every playable game, steps through the first screens, and writes screenshots plus `report.json` to `/tmp/ui-audit` (set `OUT`).

| Setting | Default | Meaning |
|---|---|---|
| `VIEWS` | `360x640,390x844` | phone sizes. Landscape: `VIEWS=740x360,844x390` |
| `MODE=room` | pass-the-phone | host a real room from the lobby with a computer player (or a guest) so the room bar is on screen |
| `GAMES` | all playable | e.g. `GAMES=minigolf,fence` |
| `STEPS` | 6 | how many screens to walk through per game |

What it reports: sideways scroll, controls covered by something else (fixed bars, other buttons), the main button below the fold or under a bar on the first screen (`belowfold`, `covered-first-screen`), touch targets under 44 px, controls off screen, console errors, failed image loads. It is a heuristic: a `400` on `/act` in room mode is the audit clicking out of turn, and a `429` is the room server's rate limit. Look at the screenshots too.

## What was wrong, what changed

**Putt Garden (the reported bug).** The aim screen was 1,000 px tall at 360 px wide: the course took the whole screen, so the sliders and Putt sat below the fold, and in a room the floating room bar then sat on top of Putt until you scrolled. The course is now sized from the height that is left (`--aim-chrome` in `games/minigolf/index.html`), so course, sliders and Putt fit on one screen at 360x640 and 390x844, in a room or not. On its side the course sits on the right and the controls on the left, clear of the room bar.

**Shared (`platform/ui.css`, every game that links it)**
- The main button of a screen (`#btnPlay`, `#btnLockBid`, `#btnFile`, `#btnCast`, `#btnPlaceBet` and the like) now sticks to the bottom of the screen above the room bar, so it is never below the fold or under the bar.
- `overflow-x: hidden` on `body` silently breaks `position: sticky`; the pages now use `overflow-x: clip`.
- Landscape: slimmer Start bar and top bar, the room bar clearance, and the main button pinned on every short screen.
- "Preview Fixtures" (a developer shortcut) is hidden on touch screens.

**Per game**
- Calculate 24: four cards, the operators and the working fit one phone screen, upright and on its side (side-by-side layout).
- Twenty-One: the Place Wager button is always on screen, chips sized to fit.
- Hold'em Night: own cards sit beside their label, so Fold, Call and All-In are on the first screen.
- Midnight Manor: the board gives way so Roll and Accuse are on the first screen.
- Stop the Clock: the dial shrinks on short screens so Lock In is above the room bar.
- Dune Derby, Spies, Doodle, Blind Hand, Hold'em presets, Gomoku and Muse chips, Fence Line edges: touch targets raised toward 44 px.
- Home page: 17 identical placeholder covers (some with old titles such as "Skull & Rose" and "Timeline Jam") are replaced by a per-game placeholder with the right title and its own glyph. Real covers are no longer cropped through their titles (square tiles). The old placeholder PNGs were moved to `assets/games/<id>/placeholder-cover.png`.

## Landscape

`manifest.webmanifest` already says `"orientation": "any"`. Games with their own landscape layout: Dune Derby, Putt Garden, Calculate 24, Hex Chain, Gomoku, Pebble Pit, Muse, Stop the Clock, Boomhill, Bullseye Breeze, Bump Island, Glowpath, and every board game: Hidden Fleet, Ultimate Grid, Claimstake, Drop Line, Fence Line, Circuit Out, Lantern Hunt and Chronicle Line. The card games Spectrum Dial, Werewolf Night, Operation Redact, Most Likely To... and Pass the Charades have their own landscape layouts too (below). The board games share one pattern: the board sits on the right, sized from the viewport height (`100dvh`) so the whole board is visible at 740×360, and the scores, turn text and controls stack on the left. Chronicle Line's timeline scrolls inside its own column. Games where `body:has(#btnStart)` reserves space for the sticky Start button also set `html body:has(<in-game selector>) { padding-bottom: 0 }` so the page doesn't scroll. All other games stack in one column and rely on the shared rules above: the main button stays on screen and the rest scrolls.

## Still open (for a later pass)

- Dense boards stay under 44 px per cell by design: Hidden Fleet (~26 px), Ultimate Grid (~25–30 px), Hex Chain (~21 px). Drop Line columns are 39 px wide on a 740×360 phone.
- Dense boards stay under 44 px by design: Hidden Fleet (27 px cells), Ultimate Grid (30 px), Hex Chain (21 px). They need a tap-then-confirm or zoom step, not a bigger board.
- Setup screens keep a fixed Start bar: it covers the last row while you scroll; the page has padding for it.

## Art slots waiting for Antigravity

Every game has `assets/games/<id>/manifest.json` with a ready prompt for `cover`, `logo` and `bg`. To show a cover on the home shelf, put it at `assets/games/<id>/generated/cover.png` (or `.webp`) and set `"cover"` for that game in `games.json` (`node tools/scaffold-games.js` does this for you when the file exists). Until then the home page draws the placeholder.

- Covers still missing (placeholder on the shelf): every playable game except Dune Derby, Calculate 24, Midnight Manor, Werewolf Night, Word Grid Spies, Twenty-One, Hold'em Night and 涂鸦猜词.
- Muse card pictures: `assets/games/muse/generated/cards/c001.webp` onward (the page draws coloured placeholders and logs a 404 per card until they exist). See `docs/muse-images.md`.
- Game-specific art (tier 2 in each manifest) is unchanged.

## Vector art drawn in code

- Hidden Fleet ships are top-down SVG hulls built in `games/fleet/index.html` (`hullArt`, `shipSvg`, `shipLayer`): Carrier, Battleship, Cruiser, Submarine and Destroyer. They show on the placement grid, the dock buttons, the "Your Fleet" board (red dots mark hits), the enemy-fleet list, and the enemy fleet on the final chart. The engine now carries an optional `kind` per ship so the two length-3 ships stay distinct; rules still use length only. To swap in painted ships later, change `shipSvg` to return an `<img>` from `assets/games/fleet/` and keep the same grid placement.

- Putt Garden (`games/minigolf`): the course is painted once per hole into an off-screen canvas (`paintCourse`: striped lawn, flowers, tee pad, raked bunkers, ponds with lily pads, candy rails with posts, glossy bumpers, cup) and the ball is drawn each frame with shading and spots that turn as it rolls. Putts play back in real time along the path the engine returns (`lastShot.dt` seconds between points, capped at about 4.5 s), with a fading trail, sand dust, rail sparks, a splash in water and the ball dropping into the cup. The screen waits for the roll to finish before showing the next player or the scorecard. Engine physics (`engine.js`): rolling friction is a constant plus a speed term (fast loss, long creep), rails have thickness, rail bounces lose a little sideways speed, and the cup takes a slower ball when it arrives off-centre. All of it is drawn in code; painted art could replace `paintCourse`.
- Dune Derby (`games/dune-derby/index.html`): the board now sits in a scene drawn in code (`paintScene`: dunes, wind ripples, a rope fence with posts round the track, and in portrait a grandstand with awning, bunting and bobbing spectators, a chequered finish gate, palms, cactus and rocks). The scene is a transparent SVG under the board, so a future `assets/generated/board/backdrop.png` shows through; the generated camel, tile and island PNGs are still used. Camels now move continuously along a smoothed path (`animateMove`): they turn with the track, bob with each stride, kick up sand dust and squash on landing, and the rolled die tumbles before it settles. Reduced motion skips all of it and jumps straight to the new layout. Stacked camels are easier to read: riders fan out (sideways on vertical stretches, upward on horizontal ones), higher riders are slightly larger with a deeper shadow, and a chip beside each stack lists it top to bottom in camel colours (`renderStacks`, top rider ringed in gold).
- Landscape for the card games (`@media (orientation: landscape) and (max-height: 520px)` in each game's own file): the tall card splits in two so its main button stays on screen at 740×360, 667×375 and 844×390 without scrolling.
  - Spectrum Dial: the card body is now three parts (`cols()` in `renderView`: before the dial, the dial with its poles, after the dial). Upright it reads in one column as before; on its side the dial is on the left and the text and buttons on the right. Scores shrink to one slim row; on the result screen the scores and Next Round sit beside the card.
  - Werewolf Night: the role card on the left with its text and buttons on the right; night and vote screens put the prompt and button beside the player tiles (3 columns once there are 7+ players); Daybreak, setup and the final screen put the village scene beside the cards; the vote result is two columns; the timer ring sits beside the discussion text.
  - Operation Redact: the mission tracker is one slim row; the dossier box on the left with the buttons on the right; ballots and mission choices put Approve/Reject (or Success/Sabotage) on the right; the crew picker, vote board and outcome cards sit beside their text.
  - Most Likely To...: the polaroid on the left with the Start/Lock button under it and the people to pick on the right; the reveal and final screens put the crown and the main button on the left with the tally or scrapbook on the right.
  - Pass the Charades: stats across the top, the clock beside the prompt, and Correct and Skip side by side along the bottom; the pass-to-actor screen shows standings beside the actor card; Curtain Call has the scoreboard beside the result.
  - Table games (same query, in each game's own file; all checked at 740×360, 667×375, 844×390 and 640×360):
    - Bluff Cards: pile and claim on the left, the 7×2 rank grid in the middle, Play and Call Bluff on the right, the hand in one row underneath; the reveal splits in two.
    - Crazy Eights: deck, top card and Draw/Pass on the left, the hand on the right. Blind Hand: your hand and the confirm bar stay pinned on the left while the table, fireworks, teammates and log scroll on the right.
    - Twenty-One and Hold'em: the table on the left, bet / decision panel pinned on the right (Hold'em keeps the hole cards under the table). Thorn & Bloom: your move on the left, the mats on the right; the flip, bidding and result screens use the same two columns (the bid controls are wrapped in `.bid-actions`).
    - Blind Auction: lot on the left, purse, bid readout, slider, chips and Seal Bid on the right; the reveal puts the standings beside the lot; the gavel screen puts the result beside the bid breakdown.
    - Deep Sea Greed: your turn pinned on the left, oxygen tank and the 8-wide dive path on the right (the crew manifest scrolls underneath). Bank or Bust: scoreboard on the left, dice tray beside the haul and buttons. Ballpark and Lonely Number: question beside the input (or number pad), reveal beside the guesses. Ballpark Wager: question, wagers and results in two or three columns. Liar's Dice: bid state on the left, bid controls on the right; reveal shows the result beside every cup.
    - Word Grid Spies: score and clue on one row, the 5×5 grid on the left and the clue form or End Turn on the right. Make 24 Race: the card pad on the left, buzzers or standings on the right; the round-over screen is two columns. Midnight Manor: board and action panel side by side, each scrolling on its own; setup is two columns.
    - `platform/ui.css`: in landscape the error and info banners float over the page (`position: fixed`, under the top bar) instead of pushing the layout down.
    - Not yet done: the party, prompt and word games (Odd One Out, Doodle, Caption, Clue, Hot Potato, Draw, Chain, Fake News, Fib, Hot Take, Ladder, Quiz, Scramble, Quick Draw, Beat, Echo) still stack in one column with the main button pinned.
    - Known leftovers: Deep Sea Greed's crew manifest, Blind Hand's teammate list and Hold'em's side-pot pill can push the page a few dozen pixels past the screen; Spies, Manor and Hold'em have a handful of portrait findings that predate this work (Raise button below the fold at 360×640; Manor small "How to play" button).
  - Still scrolls on its side (by design): the setup forms and the long final tallies. In a room the shared room bar's Leave and skip buttons are 32 px tall (`platform/room-shell.js`).
