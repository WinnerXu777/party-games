# What a player looks like at night: outfits, no names

Winner's decision, 25 December 2026. During the night nobody has a name. Everybody wears the same dark robe, a coloured cloth over the face and a sash of the same colour. With up to eight players each also wears one of two opera headdresses. At the gate you choose an outfit, such as "red feathers", not a friend. Real names show only in the waiting room and in the reveal at the very end. **The characters are made on Caleb's side.** Winner's side builds the page and the gate without names. No character file has been changed from here.

## Four colours, two headdresses

Eight outfits: every colour once with a **general's long pheasant feathers** (翎子) and once with a **scholar's winged hat** (纱帽). The game hands them out anew each night. **Until the headdresses are ready the game stays at four players, with the colour only.**

| | Cloth to put into the figure | What it looks like by lantern | On the page | Sign |
| --- | --- | --- | --- | --- |
| Red 红 | `#C4161C` | red | `#E8483A` | ● |
| Yellow 黄 | `#E8B416` | gold | `#E8B416` | ▲ |
| Green 青 | `#2FB8D8` | green | `#3FC2A4` | ■ |
| Purple 紫 | `#6A2FC0` | purple | `#B07CF0` | ✚ |

| | On the page | Shape |
| --- | --- | --- |
| Feathers | "Red feathers", 红翎 | two long feathers that rise and curve back, wider than the shoulders. They sway a little late when the head turns, for everybody alike |
| Winged hat | "Red wings", 红翅 | a low, square, black hat with two flat wings straight out to the sides |

The two must be told apart **by their outline alone**, from the front, from behind and from the side, at 7 m and without a lantern. From the side the wings nearly vanish, so the high square back of the hat has to show it there. Headdresses are dark and carry no player's colour: colour belongs to the cloth and the sash.

**Why four dyes and no more:** eight dyes do not stay apart in orange light. White is close to yellow, blue to purple and orange to red.

**The green cloth has to be dyed blue-green.** The lantern is orange and swallows blue, so this cloth looks green in the game, and a truly green one can hardly be told from the red one by red-green colour-blind people.

How they were found: 15 dyes as cloth in the live courtyard, with the game's own light, at 2, 4 and 7 m by your own lantern, at 7 m by a friend's lantern only, and at 3 m by the moon alone. All sets of four were then compared, also as the two common kinds of red-green colour-blindness see them. This set is among the best in lantern light and the best of those in the dark. Red, white, blue-green and dark blue came out a little better for the colour-blind, but blue and green are easy to mix up in words here, and white is the colour of the mourning cloth and the dead guests. Computed on a computer screen, not yet looked at on a phone.

- **In the dark the colours are gone, the headdress is not.** By the moon alone all four dyes are nearly black. With up to four players the game therefore gives everybody the same headdress, so the dark still hides everybody. With five to eight it hands out at least two of each, so that an outline in the dark never points at one person alone.

## What the figure needs (Caleb's side)

1. **One robe for all:** `#17161A` or near it, not tinted with the player's colour any more. In the courtyard `paint()` in `src/people.js` tints it today.
2. **A cloth over the whole face,** in the player's colour, hanging free from the headdress or the hair down to the collar. No face, eyes, skin or beard may show from any side, and nothing that differs from player to player: height, hair, walk.
3. **A sash in the same colour,** wide enough to be seen from behind at 7 m by a lantern. About 12 cm, with one end hanging.
4. **No name over the head.** The page will call `dress('', colour)`. An empty name must draw no label. The colour comes from the page, as the cloth colour of the table above. For the headdress the page will call `dress('', colour, hat)`, where `hat` is `'feathers'`, `'wings'` or nothing.
5. **The ghost that copies a friend** wears the same colour and the same headdress, as now with the colour.
6. `unmask()` in the endings and the heads in the closets take the face off a friend. With a cloth over it, the cloth has to go with the head. The page can show the face at the reveal, if the figure can lift the cloth: `lift(k)`, `k` from 0 to 1. Wanted, not needed.
7. The puppets on the cloth of the theatre stay as they are and get the new colours by themselves.

The Stand-In needs no change. It is the only one with a bare face, which makes it worse.

## What was checked in the rules

- **No clue needs a face.** What gives somebody away today is where they stand, how they move, when they lift the lantern, whether the lantern burns green, sticks with blood or is choked with ash, wet footprints, and what they did.
- **What still gives a real person away,** and is changed on the page: the label over the head, the list of lanterns, every message with a name in it, the crew colour from the waiting room, the guest book, the names in blood in the opening film and in the writing on the walls, and that somebody has just come back after losing the connection.
- **What the page cannot change:** voices in one room, and somebody who tells. The game should ask for it once, before it starts.

Colours are drawn anew each night, and nobody is told before the end who had which.
