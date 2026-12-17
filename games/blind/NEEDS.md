# Blind Hand: notes from the look refresh

- The hint picker sheet is gone: hints are given inline under the teammate's hand, and the matching packets lift and glow before you confirm.
- Your own packets show what each card could still be (remaining colour dots and numbers), using `notColours` / `notNumbers` from the view. Cards that learned something since you last looked glow with a "new" tag (tracked in the page, so it resets on refresh).
- Refresh mid-show returns to the pass gate; the gate also shows the last move so the next player knows what just happened.
- The Discard button is disabled when the hint lanterns are full (the engine already refuses it; the page now says so up front).
- Sound and vibration settings added; vibration only fires after the first tap.
- Engine request (optional): put the played card's slot index on the `played` and `discarded` events so room clients can fly the card from the right place in another player's hand.
