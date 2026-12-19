# Make 24 Race: notes from the look refresh (2026-12-17)

## Doc vs code

- In local play the page never sent the engine's `tick` action. It ran its own countdown and only sent `timeUp` at 0. That meant a wrong-answer lockout (`lockoutMs`) never ran out during the round, and the 40-second `hint` never fired. The page now sends `{type:"tick", ms:1000}` once a second in local play. The engine's clock now drives the stopwatch, the lockouts and the hint. As before, the clock pauses while the pass-the-keypad screen is up.
- The doc says a locked-out buzzer "shows a countdown ring". The view only gives `lockedOut` as a yes/no flag. The page counts the seconds down itself, starting from the lockout event and `options.lockoutSeconds`.
- The buzzers are 100 px hand-drawn ink circles, 3 to a row at 360 to 390 px. The doc asks for at least 96 px.

## Requests (not blocking)

- **Room mode: the lockout never clears.** In a room the host's phone still runs the old page-only countdown and sends `timeUp` at 0. Nothing in a room sends `tick`, so a player who answers wrong stays locked out until the round ends. Either the server could send `tick` (`autoplay` already returns it for `playing`), or the engine could time lockouts from the clock. I did not change room behaviour from the page.
- `view.lockoutMs` (or the seconds left) would let the ring show the real time left after a refresh. Right now a refresh during a lockout shows the buzzer locked but with an empty ring.

## Done (Claude)

- The room lockout now clears: the engine exports `deadline()` (3 s countdown, then a 1 s heartbeat played by the server as seat null), only the clock moves time, and `view().lockLeft` gives the seconds of lockout left per seat. The host's phone no longer ends the round itself.
