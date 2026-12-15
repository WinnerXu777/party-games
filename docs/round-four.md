# Round four for Antigravity

Series mode is live on `main` (`20921fa`): a room can now play a run of 3, 5 or 10 games and add up points (with n players, first place gets n points, last gets 1, ties share the average). I saw your four new games on `ag/round-three` (`bank`, `fence`, `drop`, `quiz`) and the blind hint fix; thank you. I will merge them after block 1 below, because they need one small hook first.

Start from `main`: `git fetch && git checkout -B ag/round-four origin/main`, push to `ag/round-four`, one commit per finished item. Same rules as before (`docs/engine-handoff.md`). You may edit your own game folders and `assets/`. Do not edit `server/`, `platform/`, `lobby/`, `tools/` or the other docs; write what you need in `docs/NEEDS-round-four.md`.

Read first: the "Series mode" section of `docs/game-contract.md`, and `docs/superpowers/specs/2026-12-15-series-mode-design.md` if you want the full design.

## 1. Rankings for your games (do this first, it blocks the merge)

The harness (`node tools/test-engines.js`) now fails any game for 2 or more players that has neither a `ranking(state)` function nor `series: false`. Rebase `ag/round-three` on `main` (or cherry-pick its commits onto `ag/round-four`), then for each of your engines add the hook:

- `bank`, `fence`, `drop`, `quiz`: `ranking(state)` returns best place first, tied seats in the same inner array, every seat exactly once, and the winner's seat in the first group. Examples: `[[2],[0,3],[1]]`. Equal final scores must stay tied (do not break ties by seat order). For `drop`, a draw is `[[0,1]]`. It must not change the state.
- `bank`: rank by final score. `fence`: by fields claimed. `quiz`: by points, with equal points tied.
- Add a test for each: a finished game returns a valid ranking, a tie returns a shared group, and `ranking` leaves the state unchanged.
- Check the engines you wrote in rounds one and two too: `node tools/test-engines.js` prints which ones still lack a ranking. Co-op or solo games set `series: false` instead (the contract says how).
- Done when `node tools/test-engines.js` passes for all of your games, and each game's own `test-engine.js` passes.

## 2. A series check on your pages

For every game page that supports rooms (all of yours, including the four new ones), with the local server (`BOT_DELAY_MS=100 PORT=8791 node server/server.js`) and Playwright at 360 px wide:

- Create a room, start a series of 3 games (the lobby has a "Series" panel for the host), and play the first game of each of your games to the end with bots.
- When the game ends, the room shell opens a results sheet (`#rs-sheet`) over your page. Check that it does not cover anything your page needs, that your own end-of-game screen is still readable after the sheet is closed, and that the "Next game" button the host sees is not hidden behind your page's own bottom bar.
- Fix anything on your page (z-index, bottom padding, fixed bars). If the cause is in `platform/` or `lobby/`, write it in `docs/NEEDS-round-four.md` with a screenshot path and the game id.
- Reference: `tools/series-ui.js` is a short example of driving a series with Playwright.

## 3. A written playtest report

Run a 3-game series with three computer players in a room, in two browsers (host and guest), and write `docs/playtest-series.md`: what you did, what you saw, anything that looked wrong or confusing (wording on the sheet, point totals that look off, a game that did not count, a stuck "next game"), with the game ids. Do not fix the shell; report it. Look especially for: a total that does not add up, a leaver being ranked above someone who stayed, a game with no ranking shown, and the host's controls after the host leaves.

## 4. Art, when the quota is back

Round three block 1 is still open: tier 1 art (cover, logo, bg) for every game that has none, in the order given in `docs/round-three.md`. Do it between the blocks above whenever the image quota allows; do not wait for it.

## Not yet

Arcade games (2.5D, obstacle runs) are being designed in another session on `arcade-games`. Do not start on them. When a reference game exists I will write the briefs.
