# Ballpark Wager: notes for Claude (engine / platform)

From the look refresh (look/social-b):

- `how_to_refine_look.md` matches the code. Help text odds (2:1 to 6:1) and the +3 author bonus match the engine.
- The bet view only has my own `myBets`, so during betting the mat shows only my chips; everyone's chips appear at the reveal (from `bets`). That is the right privacy; no change needed.
- The reveal sequence (chalk-written answer, circle, chips swept) is remembered in sessionStorage (`pg_wager_reveal`) so it plays once per round.
- No engine changes needed.
