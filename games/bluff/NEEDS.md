# Bluff Cards: notes from the look refresh

- `how_to_refine_look.md` asks for about 55% card overlap in the hand. With 44 px touch targets that only fits for very small hands, so the fan keeps at least 44 px of each card showing (about 31% overlap at 390 px) and wraps into a second row when it runs out of room.
- Refresh during pass-and-play now returns to the pass gate instead of showing the current player's hand to whoever holds the phone.
- Sound and vibration settings added; vibration only fires after the first tap (browsers block it before that).
- Engine request (optional): a `played` event with the hand indices, so room clients could fly the exact cards. The page works without it.
