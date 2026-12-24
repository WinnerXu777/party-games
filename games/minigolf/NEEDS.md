# Putt Garden: requests for Claude (engine / brief / platform)

Written during the look refinement (branch `look/minigolf`). None of these block the page; each has a workaround in `look.js` or `index.html`.

1. **Path timing in the brief is out of date.** `BRIEF.md` says `lastShot.path` is "sampled every 2 steps", but `engine.js` has `SAMPLE_EVERY = 4` (so one point is 4 × 1/120 s = 1/30 s). The page plays the path at 30 points per second (`PTS_PER_SEC` in `look.js`). Please either fix the brief, or better, add `lastShot.dt` (seconds per path point) to the view so the page never has to hard-code it.
2. **Bounce timing.** The page finds bounce frames by looking for sharp turns in the path, so it can time `wall_bounce` / `bumper_boing`, the 10 ms haptic and the bumper flash. That misses very glancing hits. If `lastShot` carried `bounces: [{ i: pathIndex, kind: "wall" | "bumper", n: bumperIndex }]`, the page would use it directly.
3. **`PartyGames.loadLocal` does not exist.** The page called `PartyGames.loadLocal`, but `platform/transport.js` only has `restoreLocal`, so a refresh always lost the game (the call threw and the save was cleared). Fixed here with `(PartyGames.restoreLocal || PartyGames.loadLocal)`. These pages have the same call and probably the same bug: blackjack, char, doodle, draw, fakenews, fib, holdem, missions, spies. An alias `loadLocal: restoreLocal` in `transport.js` would fix them all at once.

## Done (Claude)

1. `lastShot.dt` (seconds per path point, 1/30) is in the view and the brief is fixed; `look.js` reads it.
2. `lastShot.bounces: [{ i, kind, n? }]` is in the view; `look.js` uses it and keeps the sharp-turn guess as a fallback.
3. `PartyGames.loadLocal` is now an alias of `restoreLocal` in `platform/transport.js`, so every page that calls it restores again.

## Round nine (branch `ag/round-nine-minigolf`): new holes

Nothing here blocks the page. These files are outside `games/minigolf/`, so they were left alone.

1. **Brief** (`tools/scaffold-games.js`): every hole now has its own `outline` and may have its own height (`course.h`, 260 on hole 9). `course` in the view also carries `scene`, `outline: [[x,y]]`, `slopes: [{ area, push:[ax,ay] }]`, `bridges: [[x,y,w,h]]` (drawing only) and `mills: [{ kind:'windmill'|'gate', at, len, blades, step, angle }]`. `sand`, `water` and a slope's `area` are a rectangle or a list of corner points. `lastShot.mills` lists the blade angles during that putt. A mill turns one step for each stroke of the player who is up, so everyone meets the same sequence.
2. **`tools/look-check.js` with `FIXTURES=1`** presses the "Preview Fixtures" button, which now needs `?dev=1` in the address.
3. **`tools/landscape-ui.js`** waits for a visible `#btnPutt`, but that button sits inside the folded "Fine tune" row. It fails the same way on `main`; `#fineTune summary` would be the right selector.

## Round ten (branch `ag/round-ten-minigolf`): eighteen holes, a new screen

Nothing here blocks the page. These files are outside `games/minigolf/`, so they were left alone.

1. **Lobby options** (`tools/scaffold-games.js`, `games.json`): `holes` (9 default, 3, 6, 18) and `course` (`garden` default, `fair`, `both`). 18 always plays both places. The engine already reads them.
2. **Brief and pitch**: there are eighteen holes, nine in the Garden and nine at the Night Fair. New in `view().course`: `place`, `no` (0 to 17), `ice`, `pipes: [{ in, r, out, dir }]`, `decks: [{ area, down, next }]` (drawbridges), `loops: [{ in, out, half, min }]`, `drums`, and `cup2: { at, extra }` on holes with an easy cup. New in `lastShot`: `extra`, `decks`, and bounce kinds `pipe` and `loop`. The Chinese pitch in `tools/zh-games.js` also says nine holes.
3. **Shared ending**: connected. The engine exports `awards(state)` and `autoNext(state)`; the page uses `platform/finish.js`, `.pg-act` and `data-pg-next`.
4. **`tools/room-play.js` with `SERIES=1`** waits for the old results sheet, which no longer opens when a page shows the shared ending. It fails the same way for Bank or Bust. The series itself works: the running total shows and "Next game" leads to game 2.

## Everybody putts at once in rooms (branch `ag/round-ten-minigolf-together`, review 8.1)

1. **Lobby option** (`tools/scaffold-games.js`, `games.json`): `play` with `together` ("Everybody at once", what a room gets when nothing is chosen) and `turns` ("One at a time"). The engine already reads it. A game for one player, and a game on one phone, always takes turns.
2. **Brief**: in `together` the view has no `turn` and no `lastShot`. It has `shots: [last putt of each seat, or null]` (same fields as `lastShot`, plus `n`, which counts up over the whole game), `inOrder: [seats in the order they holed out]`, `late: [bool]`, `horn: seat | null`, and `trails` while the hole is over. `course` is the same for everybody; `myMills` and `myDecks` say where the mills and drawbridges stand for the player whose view it is (`GameEngine.courseOf(view)` puts them in). Extra action: `{ type: "horn" }`, once a hole, for a player who is in.
3. **Clock**: `deadline(state)` gives a hole 60 seconds. Needs the fix of the countdown in `platform/room-shell.js` (`ag/round-ten-rooms`, 7166c31).
4. **A choice the review did not make**: whoever is not in when time runs out scores one stroke more than they took, as the review says, but at least two over par. Otherwise somebody who never putts would score 1.
