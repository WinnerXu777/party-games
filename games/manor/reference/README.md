# Reference: the original prototype client

`prototype-main.js` and `prototype-styles.css` are copied from the author's own earlier build of this game
(github.com/calebxu777/clue, a Vite + socket.io web app). They are here **only so the new frontend can reuse what worked**.
Do not ship them and do not copy anything from them that is a brand, character name or artwork.

What is worth keeping from the prototype (read it for behaviour, then rebuild in the platform's style):

- The match screen layout: board, your hand, the action bar, the log, the status line (`renderMatch`, `renderBoard`, `renderHand`).
- Tapping a glowing square or room to move (`reachable` highlights), the secret-tunnel badge, doors drawn on room edges.
- The suggest dialog and the accuse dialog (`renderSuggestDialog`, `renderAccuseDialog`).
- The disprove choice screen shown to the card holder (`renderDisproofChoices`).
- The **detective notebook** (`buildNotebookFrameDocument`, ~600 lines): a checklist of every suspect, weapon and room that the player ticks off, saved per seat so a refresh keeps it. Keep this feature. Rebuild it as a plain in-page sheet, not an iframe.
- The winner banner and the dice pips (`renderVictoryBanner`, `pipLayout`).

What does not carry over:

- Anything that imports `socket.io-client` or `../shared/*`. The new frontend talks only to `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`, and renders only from `game.view(p)`.
- Rules. The rules now live in `games/manor/engine.js` (tested). The prototype's server and `shared/game-logic.js` are the source it was ported from.
- Names, art and the title. All of them are replaced with the original set described in `BRIEF.md`.
