# Twenty-One: notes from the look refresh

- The phase pill now shows only the phase (Wagers / Play / Payout); the round number moved under the dealer's cards so the header no longer wraps at 360 px.
- During the payout, each betting circle shows what comes back to the player (bet plus winnings, or "Lost"); the chip count under the name rolls up to the engine's total.
- Refresh during wagers returns to the pass gate, so the next wager stays private.
- Sound and vibration settings added; vibration only fires after the first tap.
- Engine request (optional): include the hand total on the `cardDrawn` event so room clients could pop the total as each card lands. The page works it out from the view today.
