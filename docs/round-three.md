# Round three for Antigravity

Round two is merged (`bcf1b7f`): all 40 games in the registry are playable and 36 play in rooms. Thank you. Start this round from `main`: `git fetch && git checkout -B ag/round-three origin/main`, push to `ag/round-three`, one commit per finished item, same rules as before (`docs/engine-handoff.md`). You may edit your own game folders, `assets/`, and the new game folders you create below. Do not edit `server/`, `platform/`, `lobby/`, `tools/` or the other docs; write what you need in `docs/NEEDS-round-three.md` and I will do it.

Order matters. Finish a block before starting the next.

## 1. Art: cover, logo and background for every game (do this first)

Right now only Midnight Manor (29 of 40) has generated art. The home shelf will show real covers as soon as `assets/games/<id>/generated/cover.png` exists, so covers are the most visible thing left.

- For every game that has no `generated/` images, make the three **tier 1** images from its `assets/games/<id>/manifest.json`: `cover` (1:1), `logo` and `bg`. Prompts are in the manifest; build them as `README` says (style + prompt + negative), raw files in `assets/games/<id>/raw/`, then `python3 assets/tools/postprocess.py --dir assets/games/<id>`.
- Covers must show the game's title spelled exactly as the manifest says. Check every cover for spelling mistakes in the lettering and redo it if it is wrong. Titles to use (renamed ones): **Thorn & Bloom** (skull), **Chronicle Line** (timeline), **Operation Redact** (missions). Chinese covers (`draw`, `manor`) must have the characters exactly right; if a model garbles them, leave the lettering out of the image and write "needs title" in `games/<id>/NEEDS.md`.
- Commit one game at a time: `art: <id> tier 1`. Do not commit `raw/` files over 2 MB.
- Order: blackjack, holdem, draw, minigolf, wolf, spies, missions, skull, bluff, eights, dice, fleet, then the rest.
- When all covers are in, do tier 2 for the same games in the same order, and finish the last 11 Midnight Manor images (`games/manor/ART_TASK.md`) before you start tier 2 for anything else.
- Pages must keep working with no art (they already do). After adding art, open the page at 390 px wide and check nothing looks cut off or too busy to read.

## 2. One fix from my testing

- `games/blind/index.html`: the hint picker lets a player choose a colour or number the teammate does not hold, and the server then refuses it ("That hint points at no cards"). Grey out the options that match none of that teammate's cards (their hand is in `v.others[i].hand`), and keep the plain-language message for any case that slips through.

## 3. Four new games (engine, bots, page, content, art, all yours)

These came from the brainstorm and the user asked for non-card games. You own each one completely, the way I owned the first batch: create `games/<id>/` with a `BRIEF.md` in the same shape as the others (rules, theme with its own palette and fonts, screens, engine contract, content, definition of done), `engine.js`, `test-engine.js`, `index.html` with room mode, `fixtures/`, and `assets/games/<id>/manifest.json` (copy the shape from an existing one). `node tools/scaffold-games.js` (which I run) picks a game up once it has a `BRIEF.md` and an `index.html`; `node tools/test-engines.js <id>` must pass before you push. Everything in `docs/engine-handoff.md` and `docs/game-contract.md` applies, including hidden information living only in the state, no `Math.random` or clock reads in the engine, and `botDecide` with easy, medium and hard where a bot can play. **All names, art and rules text must be original; do not imitate any published game, and rename anything that is close to an existing title.** The names below are working titles: change them if you find something better.

1. **Bank or Bust** (`bank`, 2 to 6 players, pass the phone and rooms). A push-your-luck dice game. On your turn you roll 6 dice, set aside scoring dice (invent your own scoring table and write it in the BRIEF; keep it easy to learn), then choose to roll the rest or bank what you have. A roll with nothing that scores busts and loses the turn's points. Using all six scoring dice lets you roll all six again. First to a target (default 3,000) wins, with one last turn for everyone else when someone crosses it. Bots: easy banks early, medium uses expected value, hard also looks at the score gap and the last-round pressure. Test that the dice are drawn from the rng and a game always ends.
2. **Fence Line** (`fence`, 2 to 4 players, pass the phone and rooms). Dots and a grid (default 5 by 5 fields). On your turn draw one fence between two neighbouring posts; closing the fourth side of a field claims it and gives you another turn. Most fields wins. Bots: easy random, medium never gives away a field that can be avoided, hard also plays the endgame chain counting. Optional board sizes 4x4, 5x5, 6x6.
3. **Drop Line** (`drop`, 2 players, pass the phone, rooms, and computer players). Two players drop discs into a 7 wide, 6 high frame; four in a row wins. Add an original twist so it is not just the classic: each player has two "special discs" for the match (for example a heavy disc that falls through one disc below it, and a pusher that shifts a whole row one place; choose your own and write them in the BRIEF). Bots: easy random with obvious blocks, medium looks two moves ahead, hard searches about six plies with alpha-beta and plays the specials sensibly. Keep hard under 200 ms a move on a phone.
4. **Know It All** (`quiz`, 2 to 8 players, pass the phone and rooms, with computer players). A fast quiz. Each question appears with four answers; everyone answers on their own phone before a short timer ends (the page sends `timeUp`), faster correct answers score more. 10 rounds by default. Write **200 original questions** in `content/` across 8 categories, each with a difficulty 1 to 3, in **both English and Chinese** (the page lets the table choose either, or both shown). **Every fact must be true and checkable; do not include any question you are not sure of**, and when in doubt leave it out. Questions are in `content/questions.json`; the engine must keep the right answer in state and out of every view until the round is revealed. Bots: accuracy by level and difficulty (easy about 45 percent, medium about 70, hard about 88), and a believable answer time. Test that the engine rejects a second answer and that answers stay hidden until reveal.

When a new game is done, tell me in its `NEEDS.md` what its entry should say in the registry (player counts, room options), and I will wire the rest.

## 4. Rules of the road for this round

- Run `node tools/room-play.js <id> <bots> <steps>` for any game you can (needs a local server: `BOT_DELAY_MS=100 PORT=8791 node server/server.js`) and fix what it finds. The server allows 120 requests a minute per address, so leave a pause between runs.
- Open every new page at 360 px wide; nothing may scroll sideways and every tap target is at least 44 px.
- If you are blocked, write it in `docs/NEEDS-round-three.md` and move on to the next item.
