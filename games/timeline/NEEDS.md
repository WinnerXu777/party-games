# Rename proposal: timeline

- **Proposed name:** Chronicle Line
- **Reason:** Original archival title that fits the Museum Archive theme while avoiding overlap with published *Timeline* games.
- Page `<title>` and `<h1>` in `games/timeline/index.html` have been updated to **Chronicle Line**; please update `games.json` / registry on your side.

## From the look refresh (look/social-b)

- `how_to_refine_look.md` matches the code. The engine also has a `category` option (inventions, movies, history, science, culture) that the local setup never offered; the setup now has a Collection picker for it.
- `lastPlacement.chosenSlot` / `correctSlot` drive the animation: a wrong card is first shown where the player put it, then slides to its true place. After a refresh the result is shown settled (sessionStorage `pg_timeline_seq`).
- In room mode the page now reads `game.view()` (its own seat) and only the curator whose turn it is gets the gaps and the drag.
