# Engine task: wolf

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/wolf/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- Roles are dealt by the engine and are hidden state: a villager's view must never show who the wolves, seer or doctor are. Wolves see each other. The seer's result goes only to the seer's view.
- Night actions are concurrent (wolves agree on a victim, seer inspects, doctor protects): `waitingOn` lists every seat that still owes an action; `autoplay` for a sleeping role picks a random legal target. Eliminated players spectate (their view shows everything the engine allows after death, never roles unless your brief says so).
- Day: discussion is off-engine (the page has a timer, `{type:'endDiscussion'}` from the host or everyone ready), then a simultaneous hidden vote, tie = nobody out.
- Bots (3 levels): wolves vote with the village and avoid revealing each other; villager bots vote by suspicion from `mem` (who voted for a later-revealed villager); hard seer uses its checks. Measure that hard villagers beat easy wolves and the reverse stays close to even; put numbers in your commit message.
- Needs 6 to 15 players, so a room with bots must be able to start from 6 seats.
