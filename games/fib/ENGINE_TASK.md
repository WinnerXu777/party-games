# Engine task: fib

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/fib/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- The Storyteller's three statements and the `fibIndex` are hidden until the reveal; the shuffle uses the rng so the same seed gives the same slots.
- Validation: both truths and the fib must be non-empty, 140 characters or fewer, and not identical after normalising case and spaces.
- Bots can vote (by length and wording heuristics in 'easy', by remembered tells in 'hard'), and when a bot is the Storyteller it plays a ready-made triplet from `content/` (write 60+ original triplets: two true quirky facts and one believable fib). Mark which statement is the fib in the content file.
- Scoring: the Storyteller gets a point for each voter fooled; voters who find the fib get a point.
