# Crazy Eights Plus: notes from the look refresh

- Computer players now take their turns one at a time (about 0.8 s each, 0.25 s with reduced motion), so each card can be seen landing. Before, all bot turns resolved at once. Logic is unchanged: the page still calls the engine's bot move for each turn.
- The red error banner for an illegal card is replaced by a hint under the discard pile and a short buzz; the engine's message text is shown there.
- While a computer player moves, the table shows the hand of the last human who played, so the phone can stay with them; the gate comes back before the next human's turn.
- Refresh mid-game returns to the pass gate on a human turn, and carries on with the bots on a computer turn.
- Sound and vibration settings added; vibration only fires after the first tap.
