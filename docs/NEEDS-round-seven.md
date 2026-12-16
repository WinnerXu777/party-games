# Needs: round seven (Wave 2 clock-powered games)

Three new zero-art games built on `ag/round-seven` using the new server-enforced `deadline(state)` round clock from `d741f48`:

- `games/ballpark/NEEDS.md` — **Ballpark** (`ballpark`), 2–8p, estimation trivia, 20s `deadline`, `onlineOptions: ["rounds"]` (5/8/12).
- `games/scramble/NEEDS.md` — **Scramble Sprint** (`scramble`), 2–8p, 7-letter unique-word sprint, 45s `deadline`, `onlineOptions: ["rounds"]` (3/5).
- `games/echo/NEEDS.md` — **Echo Chamber** (`echo`), 2–8p, growing 4-pad memory streak survival, `15s + 1.8s*len` `deadline`, `onlineOptions: ["maxRounds"]` (6/8/10).

Plus `docs/genre-ideas-wave2.md` with 9 more clock-powered zero-art ideas ready for future rounds.

All three games:
- Export `deadline(state)` returning `{ key, ms, action: { type: "timeUp" } }` in active timed phases and `null` otherwise; `act(state, null, { type: "timeUp" })` is accepted only from seat `null` and refused from players.
- Export `ranking(state)`, `onlineOptions`, `autoplay`, and 3-level bots (`easy`, `medium`, `hard`).
- Render cleanly at 360 px with zero images needed (CSS/SVG/Web Audio).
- Need `games.json` registry entries and `tools/room-play.js` `MOVES` entries (details in each game's `NEEDS.md`).
