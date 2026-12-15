# Engine task: potato

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/potato/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- The fuse length is secret and chosen by `rng` at round start; never in any view. The page sends `tick` with elapsed ms; the engine decides when it blows. In rooms the server cannot tick for you, so the holder's phone sends ticks; keep `waitingOn` as the holder.
- Prompts in `content/` per category. Bots pass after a short delay measured in ticks; easy keeps it long, hard passes just before the average fuse.
