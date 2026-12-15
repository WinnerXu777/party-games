# Engine task: odd

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/odd/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Each player gets a secret word, one gets a different but close word (`odd`). Players give spoken one-word clues in turn; the page tells the engine when each speaker is done. Voting is simultaneous and hidden until `result`. The odd player's view must not say they are odd.
- Word pairs in `content/` (write 80+ original close pairs). Bots speak nothing (the page skips their clue turn when the engine says so with `clueDone` from `botDecide`); bots vote by suspicion: hard tracks who gave clues far from the table's in `mem`.
