# Game candidates

Seventeen candidates for the party games platform. Mechanics of classic games are free to use; every game gets its own name, art and content.

| Game | Players | Play mode | Effort | Party | Phone-native |
|---|---|---|---|---|---|
| 🕵️ **Odd One Out** | 3–10 | Pass the phone / Own phones | Small | 5/5 | 4/5 |
| 🐺 **Werewolf Night** | 6–15 | Pass the phone / Own phones | Medium | 5/5 | 5/5 |
| 🧮 **Make 24 Race** | 2–12 | Own phones | Small | 3/5 | 4/5 |
| 🎲 **Liar's Dice** | 2–8 | Own phones | Medium | 4/5 | 5/5 |
| 🗝️ **Word Grid Spies** | 4–10 | Own phones | Medium | 5/5 | 3/5 |
| 🎭 **Pass the Charades** | 4–20 | Pass the phone | Small | 4/5 | 3/5 |
| 🖍️ **Telephone Doodle** | 4–10 | Own phones | Large | 5/5 | 5/5 |
| 💬 **Caption Clash** | 3–10 | Own phones | Medium | 5/5 | 4/5 |
| 🎯 **Spectrum Dial** | 4–12 | Pass the phone / Own phones | Medium | 4/5 | 5/5 |
| 🤝 **One Word Clue** | 3–8 | Own phones | Small | 4/5 | 4/5 |
| 🃏 **Bluff Cards** | 3–8 | Own phones | Medium | 4/5 | 4/5 |
| 🂡 **Crazy Eights Plus** | 2–6 | Own phones | Medium | 3/5 | 4/5 |
| 🙈 **Blind Hand** | 2–5 | Own phones | Large | 3/5 | 4/5 |
| 🛡️ **Secret Missions** | 5–10 | Own phones | Medium | 4/5 | 4/5 |
| 🚢 **Hidden Fleet** | 2 | Own phones | Small | 2/5 | 5/5 |
| 🐪 **Dune Derby** | 2–6 | Pass the phone / Own phones | Medium | 4/5 | 4/5 |
| 💣 **Hot Potato Prompts** | 3–12 | Pass the phone | Small | 3/5 | 4/5 |

## Details

### 🕵️ Odd One Out
Everyone gets the same secret word except one person. Give one-word clues, then vote out the imposter.

- **Phone angle:** The phone is the secret reveal: hold to peek, release and it hides.
- **Watch out:** Needs a large word list across several categories.

### 🐺 Werewolf Night
Hidden roles, night and day phases, village votes someone out. The phone is the narrator nobody wants to be.

- **Phone angle:** Reads the night phases aloud and handles timers, secret role reveals and vote counting.
- **Watch out:** Mafia/Werewolf is a public-domain mechanic, but pick our own role names and art.

### 🧮 Make 24 Race
Everyone sees the same four cards. First valid solution wins the round.

- **Phone angle:** Reuses the Calculate 24 solver and cards we already built.
- **Watch out:** Rounds are fast, so the server must timestamp answers fairly.

### 🎲 Liar's Dice
Everyone rolls dice in secret. Take turns bidding how many of a face are on the whole table; call a bluff or raise.

- **Phone angle:** Your dice live on your phone; shake to roll. Nobody can peek.
- **Watch out:** Hidden dice must be held on the server, not in the browser.

### 🗝️ Word Grid Spies
Two teams, a grid of words. Spymasters know which words are theirs and give one-word clues to steer teammates.

- **Phone angle:** Spymaster key on a private phone, public board on a shared screen.
- **Watch out:** Closest to a trademarked game. Own name, own words, own look.

### 🎭 Pass the Charades
Deck of prompts, a timer and team scores. Act it out, the team guesses, pass the phone.

- **Phone angle:** Timer, prompt deck and scoring in one place. Tilt to skip can work with a tap fallback.
- **Watch out:** Motion sensors need a permission prompt on iPhones.

### 🖍️ Telephone Doodle
Write a phrase, the next person draws it, the next describes the drawing, and so on. Reveal every chain at the end.

- **Phone angle:** Touch canvas is natural, and the final reveal is where the laughs are.
- **Watch out:** Drawings need temporary storage and some moderation.

### 💬 Caption Clash
A prompt appears, everyone secretly writes a funny answer, the judge picks a winner. The judge rotates.

- **Phone angle:** Anonymous simultaneous answers, then a reveal.
- **Watch out:** Content is the product. We'd write original prompt packs.

### 🎯 Spectrum Dial
One player sees a secret spot on a scale like hot to cold. They give a clue and the team slides a dial to guess.

- **Phone angle:** A slider is the most phone-native control there is.
- **Watch out:** Needs good scale pairs and a clear scoring zone.

### 🤝 One Word Clue
Everyone secretly writes one clue word for a mystery word. Duplicate clues cancel out. One player guesses from what's left.

- **Phone angle:** Simultaneous private typing, automatic duplicate removal.
- **Watch out:** Spelling and near-duplicates (plural, typo) need a sensible matching rule.

### 🃏 Bluff Cards
Play cards face down and claim their rank. Anyone can call your bluff. First to empty their hand wins.

- **Phone angle:** Private hands on your own phone, a shared pile in the middle.
- **Watch out:** Standard deck keeps it legally clear.

### 🂡 Crazy Eights Plus
Shedding card game with a standard deck and optional house-rule cards. Bots can fill empty seats.

- **Phone angle:** Hands stay private, bots solve the missing-player problem.
- **Watch out:** Don't copy Uno's card designs; stick to a standard deck.

### 🙈 Blind Hand
A co-op card game where you see everyone's cards except your own, and give hints to build sequences together.

- **Phone angle:** The phone shows every hand but yours, which is hard to do with real cards.
- **Watch out:** Hanabi's mechanic is the model; keep our own name and theme.

### 🛡️ Secret Missions
Hidden teams. Each round a leader picks a crew, everyone votes, and the crew secretly succeeds or sabotages.

- **Phone angle:** Secret ballots and hidden roles handled automatically.
- **Watch out:** Needs careful balance across player counts.

### 🚢 Hidden Fleet
Two players each hide ships on a grid and take turns guessing coordinates.

- **Phone angle:** Each phone holds its own hidden grid.
- **Watch out:** Two players only, so it's a filler, not a party centrepiece.

### 🐪 Dune Derby
Five camels race across the desert. Bet on who leads each leg, make secret bets on the winner and the loser, and drop traps. Camels hop onto each other and stack, and the top one carries the rest. Two rogue camels, one black and one white, run the loop the wrong way and carry riders backwards.

- **Phone angle:** The phone runs the dice pyramid, the stacking and all the betting maths, and animates every hop. Secret bets hide behind hold-to-peek.
- **Watch out:** Top-down prototype with rogue camels is built (games/dune-derby). Original name, art and rules text; only the camel-race betting idea is borrowed.

### 💣 Hot Potato Prompts
A hidden fuse is ticking. Answer a prompt, pass the phone, and whoever holds it at the boom takes the penalty.

- **Phone angle:** A random fuse is pure phone magic, with zero rules to explain.
- **Watch out:** Prompt packs for different moods (family, spicy, icebreaker).

## Suggested launch order

1. **Wave 1, no server (pass the phone):** Odd One Out, Pass the Charades, Hot Potato Prompts, Werewolf Night, and the Dune Derby prototype (already built).
2. **Wave 2, first live rooms:** Make 24 Race (smallest test), Liar's Dice, One Word Clue, Dune Derby on separate phones.
3. **Wave 3, flagships:** Caption Clash, Spectrum Dial, Secret Missions, Telephone Doodle.

## Platform shapes

- **A. Pass the phone:** static pages, no server, free hosting. Weak for hidden hands.
- **B. Room code, phones as controllers (recommended):** needs a small realtime backend, one state machine per room.
- **C. Shared screen + phones:** B plus a display role for the public board.

**Key idea:** write each game as a pure function `(state, action) -> new state`. It runs in the browser for pass-the-phone and on the server for rooms. Dune Derby's engine already works this way.
