# Engine task: missions

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/missions/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- Secret teams, saboteurs know each other, loyal players do not. Pick an ORIGINAL name for the roles and the theme in your page and text: do not copy the wording, character names or art of any published game.
- Round flow: leader proposes a crew of the size the round needs, everyone votes approve or reject at once (hidden until all are in), crew members then secretly play success or sabotage (only saboteurs may sabotage; loyal players can only succeed), the engine shuffles and shows the card count. Five rejected crews in a row = saboteurs win. Best of 5 missions. Round 4 with 7 or more players needs two sabotage cards to fail (say so in the view).
- Hidden: roles (except to fellow saboteurs), who played which card, how each person voted until the vote reveals it. After a mission, only the number of sabotage cards is public.
- Bots: loyal bots approve crews containing themselves and reject crews that failed before; saboteur bots sabotage when it ends the game or when they can hide among two or more saboteurs on the crew. Put a win-rate table in your commit message.
