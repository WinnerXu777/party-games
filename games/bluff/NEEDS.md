# Bluff Cards: notes from the look refresh

- `how_to_refine_look.md` asks for about 55% card overlap in the hand. With 44 px touch targets that only fits for very small hands, so the fan keeps at least 44 px of each card showing (about 31% overlap at 390 px) and wraps into a second row when it runs out of room.
- Refresh during pass-and-play now returns to the pass gate instead of showing the current player's hand to whoever holds the phone.
- Sound and vibration settings added; vibration only fires after the first tap (browsers block it before that).
- Engine request (optional): a `played` event with the hand indices, so room clients could fly the exact cards. The page works without it.

## Round ten: computer players (Claude)

- Tables of computers of one level used to go on for ever: all of them bluffed and called evenly, so all hands stayed the same size. Now each one gets habits when the game starts (`habits()` in engine.js: how readily it calls, how big it lies, grudge, haste) and loses patience in a long game. In 200 games at every level with 3, 4, 6 and 8 players all games finished, half of them within about 90 to 230 decisions (longest: 1,088).
- Medium and hard keep one card of the rank that is being claimed for the last, honest play. A claim is only a certain lie when the computer's own hand proves it.
