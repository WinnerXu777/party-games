# Engine task: spies

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/spies/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- Two views of one board: the spymaster's view includes the key (who owns each word), the operatives' view does not (words only, plus what has been revealed). Test that an operative's JSON view contains no key anywhere, including in events.
- The clue is a single word plus a number, typed by the spymaster. Reject a clue that equals or contains a word still on the grid (case and accents ignored). Operatives guess one word at a time, up to number+1 guesses; assassin = instant loss for that team.
- Words come from `content/`; write 400+ original words (common nouns, no brand names). The board is picked by the engine from the rng.
- Computer players: a bot operative can only guess by word association, which needs a clue-to-word score table in `content/`. If you cannot make that decent, ship the game people-only (omit `botDecide`; the server then refuses computers and the lobby greys the button) and say so in your commit. Do not ship a bot that guesses at random without telling me.
- Each team needs a spymaster and at least one operative, so the minimum is 4.
