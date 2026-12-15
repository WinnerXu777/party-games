# Engine task: clue

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/clue/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Clue words from every non-guesser, hidden from the guesser and from each other until `review`. Duplicate or invalid clues are flagged by the writers and cancelled. The guesser sees only the surviving clues.
- Normalise words (case, spaces, simple plurals) when comparing duplicates and the guess.
- The mystery word list goes in `content/`. Bots write one word from a small associations table in content (word -> list of clue words); easy picks any, hard avoids obvious clashes by picking the second-best.
