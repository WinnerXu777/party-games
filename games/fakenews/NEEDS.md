
# Notes from the look refresh

## Where the doc and BRIEF differ from the code

- **Setup options.** The BRIEF and the old page offered `targetScore` (10/15/20) and the categories `all`, `laws` and `animals`. The engine only reads `rounds` (4, 6, 8, 10) and `category` (`mixed`, `words`, `history`, `science`). Other values were quietly dropped, so a game always ran 6 rounds from all categories. The setup screen now offers what the engine accepts: Editions (4/6/8/10) and All Beats/Rare Words/Odd History/Science. The help text now says the top score after the last edition wins.
- **Laws and Animals.** `content/prompts.js` has 10 `laws` and 10 `animals` prompts that can only appear under `mixed`. If they should be choosable on their own, the engine's category list needs them (Claude).

## Page-only state

- The reveal order (fakes first, from fewest fooled to most, then the truth) and how many stories have been stamped are kept per round in `sessionStorage` (`pg_fakenews_reveal`), so a refresh mid-reveal keeps the stamped stories. In a room each phone steps through the reveal on its own. Only player 1 can go to the next round, as before.
- A refresh during writing or voting now shows the telegram gate for the player whose turn it is, instead of opening their screen.

## Done (Claude)

- Laws and Animals are categories of their own (engine and setup).
