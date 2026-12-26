# Things you can touch: the agreement between the rooms and the game

Caleb's wish (25 December 2026): furniture, walls and everything else in the manor should be interactable, in parts as small as possible, so that later tasks have variety.

This page says what the game needs from a room and what a room can count on from the game. A room thread builds the objects. The game thread decides what they are used for tonight. Tasks, hiding places, scares and sabotage all use the same objects, so a room never contains anything made for one task only.

Status: agreed. The Opera Stage with its courtyard (327 things, in the live 3D version), the Ancestral Hall (222), the Rockery Grotto (201) and the Counting House (836) follow it.

## Eight actions

| Action | What the player does | Examples |
| --- | --- | --- |
| open | opens or shuts it | chest, wardrobe, drawer, door, curtain, coffin lid, lantern shutter |
| search | looks inside or behind, close up | behind hanging robes, under a table cloth, in a jar, up a chimney |
| lift | takes a small thing, carries it, puts it down in a place made for it | mirror, mask, tablet, abacus, bowl, key |
| move | pushes it from one fixed position to another | screen, stool, statue that turns, loose brick, painting on a wall |
| break | destroys it for tonight | mirror, vase, paper window, seal, string of a zither |
| light | lights it or puts it out | candle, incense, brazier, hanging lantern |
| read | brings it close enough to read | scroll, account book, tablet, letter, writing on a wall |
| mark | paint, blood or a hand print appears on it | wall, floor, door, screen, table top, mirror |

Striking (drum, gong, zither, knocking at a door) is a ninth thing that leaves no trace: it makes a sound and changes nothing.

## States

An object is always in one of a few named states. There is no physics: nothing falls, rolls or gets pushed about freely, because four phones would each see something different.

| Kind of state | Values |
| --- | --- |
| leaf | `shut`, `open` |
| whole | `whole`, `broken` |
| flame | `out`, `lit` |
| place | `home`, a named spot such as `altar.left`, or `seat 0` to `seat 3` while somebody carries it |
| pose | `0`, `1` and so on: fixed positions, two in most cases |
| marks | a short list of what is written on it |

One object can have several, for example a mirror: whole and place. Each state must look right by itself, without having seen the change, because a phone may join late.

## How phones stay the same

- The server keeps one small table with only the objects that differ from how the night began, for example `{"stage.chestW": {"leaf": "open", "t": 81230}}`. `t` is the server's time of the change.
- A phone that wants something sends one action, `use {id, action, to?}`. The server checks that the player stands near enough, that the object can do it, and that it is allowed now. Then everybody gets the new table.
- Every phone plays the movement by itself from `t`. A phone that joins later starts at the end of it.
- Two players at once: the first one to reach the server wins, the other sees the result.
- **What is inside is never sent before it is opened.** Otherwise somebody could read it from the page.
- Small reactions stay on one phone and need no server: a robe sways as you pass, a string hums, a floorboard creaks. Anything that others should notice goes through the server.
- Size: about 40 bytes for each changed object, so a night with 60 changes is under 3 KB.

## What each object must carry

One file for each room, `objects.json`, made by the same script that builds the model, so that the two never disagree. Metres, x east, y north, z up, as in `walk.json`.

```json
{
  "id": "stage.chestW",
  "name": ["costume chest", "戏箱"],
  "at": [-9.3, 9.6, 0.95],
  "reach": 1.8,
  "faces": 2.36,
  "size": [1.0, 0.6, 0.7],
  "can": ["open", "search", "mark", "break"],
  "parts": [{ "node": "stage.chestW.lid", "state": "leaf", "hinge": [-9.3, 9.9, 0.95], "axis": [1, 0, 0], "turn": 1.75, "ms": 1100 }],
  "holds": { "at": [-9.3, 9.6, 0.75], "size": [0.8, 0.45, 0.35] },
  "faces_for_marks": [{ "at": [-9.3, 9.29, 0.9], "normal": [0, -1, 0], "size": [0.9, 0.5] }],
  "blocks": { "shut": true, "open": true },
  "sound": "wood"
}
```

- `at` and `reach`: where a sign or button belongs, and how near you must be. There must be room for two people within `reach`.
- `parts`: every piece that moves, with its own hinge or slide (`"slide": [0, 0.4, 0]`). The node's origin sits on the hinge.
- `holds`: free space inside or behind for a hidden thing. A mirror needs about 0.35 by 0.35 by 0.1 m, a head about 0.3 m each way.
- `spots`: places where a carried thing can be put down, each with a name.
- `faces_for_marks`: flat pieces where writing can appear. For walls and floors, one entry for each clear piece of at least 1 by 0.6 m.
- `blocks`: whether you can walk through it in each state. Opening something must never lock a player in.
- `sound`: wood, metal, paper, cloth, stone or china.

### Fields the rooms added

The game reads all of these. A new room should use the names on the left.

| Field | Meaning | Also written as |
| --- | --- | --- |
| `start` | the states when the night begins | `now` on a part (grotto) |
| `on` | what a thing stands on or moves along with. It can also name a part, such as a chest lid | |
| `needs` | a state that must come first, for example shut doors before the bar | `blocked_while` (Counting House) |
| `covers` | the thing behind it | `hides` (Counting House) |
| `shown` | the node is there only in these states, for example the broken vase | |
| `poses`, `values` | every position when there are more than two, and what each one means in words | |
| `light` | where a flame is and how strong | |
| `shards` | the spare broken pieces that are moved to where a cup, plate or pot breaks (courtyard) | |
| `fits_a_person` | somebody can hide in it | |
| `place` | where the room stands in the manor, in the Opera Stage's axes | `placed` (grotto) |

Pieces of a broken thing must fit into the hiding place of the whole one, because a haunted player can break a thing while it is still hidden.

## Rules for the models

1. **One thing, one object.** Never join two things that a person would call by different names. A table, its cloth, the teapot and each cup are separate.
2. **One moving piece, one node,** named `room.object.part`, with its origin on the hinge. Lids, drawers, door leaves, curtains, sword and sheath.
3. **There is something behind it.** A drawer has an inside and a wardrobe has a back. A wall behind a painting has a finished surface.
4. **Nothing that moves is baked into a picture.** In a room made of 360 degree pictures, moving things are left out of the pictures and drawn live. In a room of live geometry this comes by itself. Shadows of moving things are left out too, or kept very soft.
5. **Breakable things come twice:** whole, and in 5 to 9 pieces.
6. Everything stays separate in the Blender file. When the room is exported, things that no action uses are joined to save drawing time. Making one of them touchable later means changing one line and exporting again, not modelling again.

## How many

Drawing is no longer the limit: in the live 3D rooms every part can move without an extra draw call (the Counting House has 1,472 parts in 23 draw calls, see `experiments/manor-stage-3d/ROOMS.md` on `ag/round-eleven-manor-look`; not yet measured on a real phone). What limits the number of full objects is what the rules and the network carry, and what a player can keep in mind. So model everything as separate parts, and let the game choose which ones count tonight. The numbers below are a guide for the game, not a limit for the models:

| Kind | In each room | What it can do |
| --- | --- | --- |
| Full | 15 to 25 | the actions above, the same on all phones |
| Reacting | 20 to 40 | sways, creaks, rings, flickers, on your own phone only |
| Still | the rest | joined when exported, can be promoted later |

Every room needs at least:

- 5 hiding places of at least 3 different kinds, spread over the room
- 3 things that can be lifted, and 4 spots to put them down
- 2 things that can be broken
- 2 flames that can be lit and put out
- 1 thing that can be moved to show something behind it
- 6 clear pieces of wall, floor or furniture for writing
- 2 things that make a loud sound
- 3 corners out of sight where the ghost can begin

These numbers are a proposal. They come from the first task list: nine errands are drawn each night, two can be destroyed, and four players need different things to do at the same time.

## What exists today

The Opera Stage has 28 places in `games/toomany/tasks.js`. The rules know open, search, break, strike and mark for them. Its pictures are baked, so an opened chest is shown as a close-up view into it and not as a lid that moves in the room. Lift, move, light and read, and the shared table of states, are the next step in the rules, after the first night can be played.
