# Engine task: wager

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/wager/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Two secret steps: a number guess, then bets on the sorted mat of guesses. Both are hidden until `reveal`. The true `answer` must not appear in any view before `reveal`.
- Facts come from `content/` (write 50+ original numeric trivia with a short source-free note). Make sure each answer is plausible and not a guess about a real private person.
- Bots need real levels: hard bets on slots near the median of the mat, easy bets at random. Show the head-to-head in `test-engine.js`.
