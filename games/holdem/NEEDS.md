# Hold'em: notes from the look refresh

- The raise `<input type="range">` and the quick buttons now live in a drawer above a fixed action bar, so the four main actions are always in thumb reach.
- Hole cards: press and hold to peek (they flip back on release). The Peek/Hide button stays as a fallback for keyboard and accessibility users.
- Refresh during a hand returns to the pass gate.
- The pot chip pile shows chips already in the middle; bets still in front of seats are drawn there and sweep in when the round ends. The "Pot" label keeps the engine's total.
- Side pots are only listed when someone is all-in (the engine reports one pot entry per bet level even before anyone is all-in).
- Engine request (optional): small and big blind seats in the view (`blindSeats`). The page works them out from `button` and who is still in.
- Sound and vibration settings added; vibration only fires after the first tap.
