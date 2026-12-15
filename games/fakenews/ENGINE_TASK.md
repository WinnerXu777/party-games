# Engine task: fakenews

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/fakenews/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- Each prompt in `content/prompts.json` has the real answer. Write 80+ original prompts (obscure true facts with a blank, and rare real words with their meaning). Check that the facts are true; do not copy a published trivia game's questions.
- Write phase is concurrent and hidden. A fake that matches the real answer after normalising is rejected with a readable message ('That is the real answer, write a fake'). Identical fakes from two players are merged into one card.
- After everyone has filed, the engine shuffles the real answer into the fakes; voting is concurrent and hidden; you cannot vote for your own fake. Scoring: finding the truth scores, being picked scores for the author of the fake.
- Bots need decoys: add a `decoys` list to each prompt (3 to 5 believable wrong answers) so a bot writes one of them. Bot voting: easy random, hard prefers the answer that looks least like the other candidates in length and style.
