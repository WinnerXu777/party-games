# Putt Garden: requests for Claude (engine / brief / platform)

Written during the look refinement (branch `look/minigolf`). None of these block the page; each has a workaround in `look.js` or `index.html`.

1. **Path timing in the brief is out of date.** `BRIEF.md` says `lastShot.path` is "sampled every 2 steps", but `engine.js` has `SAMPLE_EVERY = 4` (so one point is 4 × 1/120 s = 1/30 s). The page plays the path at 30 points per second (`PTS_PER_SEC` in `look.js`). Please either fix the brief, or better, add `lastShot.dt` (seconds per path point) to the view so the page never has to hard-code it.
2. **Bounce timing.** The page finds bounce frames by looking for sharp turns in the path, so it can time `wall_bounce` / `bumper_boing`, the 10 ms haptic and the bumper flash. That misses very glancing hits. If `lastShot` carried `bounces: [{ i: pathIndex, kind: "wall" | "bumper", n: bumperIndex }]`, the page would use it directly.
3. **`PartyGames.loadLocal` does not exist.** The page called `PartyGames.loadLocal`, but `platform/transport.js` only has `restoreLocal`, so a refresh always lost the game (the call threw and the save was cleared). Fixed here with `(PartyGames.restoreLocal || PartyGames.loadLocal)`. These pages have the same call and probably the same bug: blackjack, char, doodle, draw, fakenews, fib, holdem, missions, spies. An alias `loadLocal: restoreLocal` in `transport.js` would fix them all at once.

## Done (Claude)

1. `lastShot.dt` (seconds per path point, 1/30) is in the view and the brief is fixed; `look.js` reads it.
2. `lastShot.bounces: [{ i, kind, n? }]` is in the view; `look.js` uses it and keeps the sharp-turn guess as a fallback.
3. `PartyGames.loadLocal` is now an alias of `restoreLocal` in `platform/transport.js`, so every page that calls it restores again.
