# Engine task: dial

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/dial/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Modes `team` and `coop`. The psychic sees the target (`psychicPeek`); everyone else must not. `setDial` is live: keep it as an action that updates state, but do not send hidden target to anyone.
- The psychic's clue is spoken unless `typedClue` is on. Scoring by distance from the target in bands (write them at the top of the file).
- Bots as guessers: easy random, medium guess near the middle, hard uses the clue text only if you give clues a numeric hint in content (otherwise a noisy guess around the target is acceptable but must be marked as a stand-in in a comment).
