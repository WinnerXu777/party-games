# Engine task: likely

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/likely/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Simultaneous voting: in `vote`, `waitingOn` is every seat that has not voted. Votes are hidden until `reveal`. Ties: everyone tied gets the crown.
- Prompts live in `content/` (the page may already have a pack; if not, write 60+ friendly prompts in `content/prompts.json` and build them with `tools/build-content.js`).
- Bots vote at random, easy and medium, hard votes for who a prior-round winner pattern favors (any simple memory in `mem`).
