# Series mode: a points table across several games

Status: approved in conversation (the host asked for it; the group is always in the same room). Branch: `main`.
The arcade games and their server work are a separate exploration on the `arcade-games` branch (see `docs/arcade-server.md` there).

## Why
A group night is more fun with something at stake across games. The host picks how many games to play (5 or 10), each game ranks the players, places turn into points (4 for first, 3 for second, and so on), and the totals crown an overall winner.

## Goals
- Host can start a **series** in the room lobby: length (3, 5 or 10 games), which games may come up, and whether the order is random or chosen by the host.
- After each game everyone sees this game's places and points, and the running totals.
- After the last game: a final standings screen with a podium, then back to a normal lobby.
- Works with computer players. They score like anyone else.

## Non-goals
- No accounts, no history across rooms, no saving a series after the room closes.
- Pass-the-phone mode is unchanged (rooms only).
- No change to how any game is played.
- No real-money anything.

## Anti-goals
- A game page must not need editing for series to work (the room shell and lobby carry it).
- A broken or missing ranking must never stall a series: the game is skipped for points, not the room.

## Rules
- **Points.** With n players, 1st gets n points, 2nd n-1, down to 1 for last. At 4 players that is 4/3/2/1. Players tied on a place share the average of the points those places are worth (two tied for first of 4 players: 3.5 each). Someone who left mid-game finishes below everyone who stayed.
- **Ranking.** Each engine may export `ranking(state) -> [[seat, ...], ...]`, best place first, tied seats in the same inner list. Returning `null` means "this game has no fair ranking" (co-op or solo) and keeps it out of series. If an engine has no `ranking`, the server uses `view(state, null).winner`: the winner first and everyone else tied. If that is missing too, the game is not offered in series.
- **Stable identity.** Totals are keyed by a per-player id, not a seat number, because seats shift when someone leaves the lobby between games. A player who leaves the room drops off the table. A player who joins between games starts at 0.
- **Choosing the next game.** In random order the server picks from the pool a game that fits the current player count and computer players, avoiding repeats until the pool is used up. The lobby shows it already selected, and the host taps Start. If nothing in the pool fits, the host picks any rankable game that fits. In host order the host picks every game as today.
- **Length.** A game counts once it ends with a ranking. A game that ends with no usable ranking (everyone left, say) is not counted.
- **Ending.** After the last game the series is `done`. The host can start a new series or clear it. If the host leaves, the next host inherits it.

## Where it lives
- `server/series.js` (new, pure, tested): points from a ranking, picking the next game, the series state machine.
- `server/server.js`: room gets `series`; `POST /api/rooms/:code/series` (host, lobby only; body `{token, total, pool, order}` or `{token, off:true}`); game over records the ranking; `snapshot.series` for everyone. `rematch`/`lobby` selects the next game in a series.
- `platform/transport.js`: `room.series(cfg)` and a `snapshot.series` pass-through.
- `lobby/index.html`: a Series panel before the first game, a standings panel during, "Start game 3 of 5".
- `platform/room-shell.js`: bar shows "Game 3 of 5"; when a game ends, a results sheet (places, points, totals); the host's button reads "Next game" or "Final scores".
- Engines: optional `ranking`. Added where a score exists (clock, beat, dice, skull, bluff, eights, auction, and the rest of the multi-player games over time). Contract documented in `docs/game-contract.md`; the conformance harness checks that a defined `ranking` is a valid partition of the seats.

## Approaches considered
1. **Scoreboard kept in the room on the server** (chosen). Every phone sees the same totals and a reconnect or a refresh loses nothing. Cost: a little server state, which is lost if the free server sleeps, as rooms already are.
2. Scoreboard on the host's phone. Simpler server, but a host refresh loses the series and other phones cannot recover it.
3. A new "tournament" game that wraps other games. Cleaner conceptually but every game page would need to change.

## Left to the builder
Exact layout of the panels and the sheet (mobile first, 360 px wide, 44 px targets). Wording follows the existing lobby voice. Tests: points table (ties, leavers, odd player counts), next-game choice, a three-game series with computer players run through the real HTTP API.
