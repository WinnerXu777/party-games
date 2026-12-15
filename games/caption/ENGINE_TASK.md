# Engine task: caption

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/caption/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Everyone but the judge writes at once: `waitingOn` lists the writers who have not submitted. Answers are anonymous in `judging` (no author in the view until `roundResult`). The judge rotates.
- Answers are free text: trim, cap at `answerChars`, strip control characters, escape nothing (the page escapes). Reject empty ones.
- Bots write from a pool of canned answers in `content/` and the judge bot picks at random (easy) or the answer it likes by a simple keyword score (hard).
