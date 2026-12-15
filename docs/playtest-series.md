# Series playtest (Round 4)

Setup: local server (`BOT_DELAY_MS=100`), Playwright at 360 px, host + guest in two browser contexts, 3 computer players, 3-game series from the lobby "Series" panel.

## What was observed

| Check | Result |
| --- | --- |
| Totals add up (holdem, 5 players) | OK. Game 1: 5 + 2.5×4 = 15 = 5+4+3+2+1. |
| Totals add up (likely, 5 players) | OK. Game 1: 4.5 / 4.5 / 3 / 2 / 1 = 15. Game 2 points 4.5 / 4.5 / 3 / 1.5 / 1.5 = 15. Totals after game 2: 9 / 9 / 6 / 3.5 / 2.5. |
| Ties | Share the average of the places (`+2.5`). Correct. |
| Game with no ranking | Co-op `blind` is not offered in the series picker. Expected. No other game showed a missing ranking. |
| Host vs guest controls | Host bar shows "Next game". Guest bar shows "Game over. Waiting for the host" and the sheet has no Next button. OK. |
| Standings between games | The lobby standings table persists after game 1, and game 2 starts with "Game 2 of 3". |
| Sheet at 360 px | wolf, hex, timeline, holdem: no overflow, no console errors, "Next game" button not hidden. |

## Not verified

- Final podium after game 3: my script did not finish game 3 inside its time window.
- Host leaving mid-series, then the new host's controls and leaver ranking: the script failed before this (the series panel did not render in time).
- `blackjack`, `fib`, `fakenews`, `missions`, `draw`, `minigolf`, `spies`, `skull`, and the Round 3 games `bank`, `fence`, `drop`, `quiz`: my generic driver could not play a game to the end, so the sheet check was not run. This is a limit of my test driver, not a confirmed bug.

## Wording notes

- `+2.5` for tied places is correct but may confuse players. A short "tied" label might help.

## Bugs found and fixed in a page

- `wolf`: incoming bot votes cleared the human's selected target, which left "Seal Ballot" disabled. Fixed in `3ab7066`.

No shell (`platform/`, `lobby/`) bugs found so far.
