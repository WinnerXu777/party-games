# Echo Chamber: notes from the look refresh (2026-12-17)

## Doc vs code

- The doc asks for "square pads around 170 px at 390 px" in a 2 × 2 grid. The P1 chamber replaces the grid: the four pads are quarter rings of a 362 px dome at 390 px wide. Each pad is about 150 px across, far above the 44 px minimum.
- The doc says to "show the input time limit". The page had no local time limit before; only the room had one, from `deadline()` (15 s + 1.8 s per step). The page now runs that same limit locally. When it runs out, the page sends what was entered, which the engine scores as a miss. In a room the ring is only a display and the server's `timeUp` still decides. "Replay pattern" does not reset the clock.
- The page had no save. It now saves local games to `pg_echo_save_v1` and restores them after a refresh. A refresh mid-turn replays the pattern.

## Requests for the engine or platform (not blocking)

- The room view has no deadline timestamp, so the ring in room mode starts when playback ends on this phone, not when the server's clock started. A `view.deadlineAt` (epoch ms) would let the ring match the server.
- A tap is judged against `view.pattern` in the page so the mistake shows at once. The engine still judges the whole sequence when it is submitted.
