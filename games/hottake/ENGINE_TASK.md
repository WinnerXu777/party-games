# Engine task: hottake

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/hottake/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Two secret picks per player (stance and majority prediction), both hidden until `reveal`. Score: points for matching the majority stance, extra points for predicting the split right. Write the exact scoring at the top of `engine.js` and in your tests.
- Bots: easy random; medium agrees with the content's "popular" lean if you tag statements; hard predicts the majority using the statement tag plus past results in `mem`.
