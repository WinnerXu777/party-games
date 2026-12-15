# Engine task: deepsea

Read `docs/engine-handoff.md` first. This game's engine is yours: write `games/deepsea/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there.

## Notes for this game

- Push-your-luck shared oxygen. Divers share one tank (`maxOxygen`); `roll` costs oxygen by the number of treasures carried. Treasure values stay hidden until banked (`diveEnd`).
- Strategy game: bots need three real levels (when to turn back, when to leave a tile). Show hard beats easy in a test.
