# Engine task: char

Read `docs/engine-handoff.md` first. This game's engine is yours now: write `games/char/engine.js`, `test-engine.js`, patch `index.html` for rooms, and run the checks there. Same working agreement as your first ten.

## Notes for this game

- Pass-the-phone and room play both. The prompt is hidden state: only the actor's view shows it; teammates and the other team never see it. Players on the other team may watch the actor but not the phone, which is a table rule and not the engine's job.
- The timer is the page's clock: the page sends `{type:'timeUp'}` at zero; the actor sends `{type:'got'}` or `{type:'skip'}` (limit skips per turn, show remaining skips in the view). Nothing in the engine reads the time.
- Content: 400+ original prompts split into categories (animals, actions, movies and shows described generically without real titles, jobs, places, objects) with a difficulty field. No real film titles or brand names.
- No computer players needed (a bot cannot act); omit `botDecide` and say so in your commit.
