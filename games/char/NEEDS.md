# Needs: Pass the Charades (`char`)

## Look refresh (2026-12-17)

- **Doc vs code.** `how_to_refine_look.md` says the timer has "no urgency in the last 10 s". The old page did turn the number red and pulse it under 10 s, and it ticked in the last 5 s. Only the ring stayed gold. The ring now turns red and beats every second for the last 10 s, with a tick and a light buzz each second.
- **Fixed in the page: the turn clock restarted.** `view()` sends `secondsLeft` as the full `turnSeconds` all through `acting`, and the old page restarted its countdown from that on every render. So each Correct or Skip gave the actor a fresh 60 s, and a refresh did too. The page now keeps one deadline per turn in `localStorage` (`partygames.char.clock.v1`, keyed by actor and turns left), so the clock keeps running through Correct, Skip and a refresh.
- **Engine request.** Please store a turn start time (or `endsAt`) in the state and send the real `secondsLeft` in `view()`. In a room, only the actor's phone counts down now, and teammates' phones have no clock at all.

## Done (Claude)

- `deadline()` ends each acting turn on the server's clock; every phone in a room (teammates too) shows the same time via `game.clockLeft()`, and a refresh keeps it.
