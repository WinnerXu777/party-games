# One Too Many on a computer: the open manor

Caleb's wish (25 December 2026): the phone game comes first. Whatever is too heavy for a phone is kept here, for a later version on a computer with one open house, where everything can be touched and there are more ways to sabotage.

**Since 27 December the city is the exception: it is made for a computer first,** very realistic, and the phone gets a lighter copy (Caleb). See [town-pieces.md](town-pieces.md#made-for-a-computer-the-phone-gets-a-copy). The game in the manor stays a phone game first.

The rest of this page is not being built. When an idea turns out too big for the phone game, it moves here instead of being dropped.

## What stays the same in both versions

The computer version is the same game in a bigger house, not a second game.

| Shared | Where it lives today | Why it can be shared |
| --- | --- | --- |
| The rules of a night: signs, the ghost, changing sides, the count | `games/toomany/engine.js` | It knows no screen. It only gets positions, and answers with states |
| The errands and hiding places | `games/toomany/tasks.js` | A table. A computer version adds rows and verbs |
| What can be opened, moved, broken | `objects.json` of each room, see [objects.md](objects.md) | Names, hinges, hiding places and states, made by the model scripts |
| What lies about the house tonight | `games/toomany/scares.js` | Drawn from the night's number, the same for every player |
| The rooms | the Blender files | The full models are kept. The phone gets a light copy |
| All words, in both languages | `games/toomany/words.js` | |

Rule for the phone game from now on: **a new rule goes into these files, never into the page alone.** That is what makes the second version cheap.

## What a phone cannot do, and a computer can

| | Phone | Computer |
| --- | --- | --- |
| Rooms | one region in memory, the next one loads behind a door | the whole manor at once, no loading |
| Things to touch | about 20 full objects in a room | all of them: the Counting House alone lists 836 things |
| Movement of things | fixed states: shut or open, whole or broken | real weight: things fall, roll, tip over, and can be thrown |
| Light | up to five lanterns that light the room, soft shadows baked in | every flame lights the room and casts moving shadows |
| Controls | one thumb walks, one button acts | walk, look, crouch, lean round a corner, use both hands |
| Night | 5 to 7 minutes | 20 to 30 minutes |
| Players | 2 to 4 | up to 6, and two of them may be haunted |
| Sound | small speaker or headphones | footsteps through walls, breathing behind a door |

## The open manor

- **No list of rooms to visit.** All gates are open from the start, except those a player bars. The night begins at the main gate and ends there.
- **Errands lead through several rooms.** Find the mirror in the Counting House, carry it through the lane, hang it in its place in the Ancestral Hall. The way is the dangerous part, because both hands are full and the lantern hangs at your belt.
- **Everything has an inside.** Any drawer, jar or coffin can hold any small thing. The house hides things in new places every night, so nobody learns where the mirror is, only where it could be.
- **The house remembers.** A door left open stays open. Dust shows who walked where. Whoever finds a drawer open knows that somebody was here.
- **Hiding.** Under the altar cloth, in a wardrobe, in the coffin. You see a slit of the room and hear your own breath. The ghost checks some of them.
- **Weather and time.** Rain that puts out lanterns outdoors, a gust that slams every open shutter, the hour struck by the watchman.

## More ways to sabotage

On a phone the haunted player can blow out a lantern, wipe out a sign, break a hidden thing, call the ghost, paint a false sign and burn the incense. A computer adds quieter and more personal ways:

| Sabotage | What it does | How they can be found out |
| --- | --- | --- |
| **Carry it off** | take the thing a friend needs and hide it somewhere else. Not lost, only much further away | anybody may see you carrying it. It leaves a clean spot in the dust |
| **Bar a door** | the bar falls on the inside, and somebody has to go the long way round | only a person inside can have done it |
| **Loosen the stairs** | a step gives way under the next person: noise, and the lantern is out | the tool is missing from its hook, and lies wherever you dropped it |
| **Swap two things** | the tablets change places, so a friend finishes the wrong sign | the dust, and whoever read them earlier |
| **Water in the oil** | one lantern burns low from now on | wet hands leave marks for a minute |
| **Move the way signs** | the painted arrows to the gate point into the rockery | you must stand at each of them |
| **Lock somebody in** | shut the wardrobe on a hiding friend. They can knock | everybody hears the knocking, and one person walks away |
| **Imitate** | move a figure or a robe so that it looks like the ghost, and drive friends out of a room | the real one never stands where two people can see it |
| **Help** | do real errands to be trusted, and break the last one | the count at the end only knows what you broke, not what you did |

Four rules for all of them, taken over from the phone game:

1. **It is real.** What is broken stays broken for that night.
2. **It leaves something** that another player can find: a thing out of place, a trace on you, a sound, or the short list of people who could have been there.
3. **It cannot decide the night alone.** On the phone, a group of 3 or 4 wins about 20 of 100 nights fewer when one thing has been broken (simulated nights). The same measure decides here how many times a night each one is allowed.
4. **Nobody is left with nothing to do.** Whoever loses an errand gets another one at once.

## Being found out, without talking

The phone game has no speech on purpose: it also works online and across languages. The computer version keeps that and adds proof you can hold in your hand:

- **Pick up the proof.** Splinters, a bloody rag, the bar of a door. Lay it on the table at the main gate, and everybody sees it, with the place where it was found.
- **Show, don't tell.** Point with your lantern, and the others see a thin line of light to where you point.
- **The last table.** Before the head count, everybody sees the things on the table for thirty seconds. Then the lanterns go up.
- Talking through a microphone stays an option for friends who want it, and is off at first.

## Scares that need more power

- The ghost climbs: over walls, along beams, out of the well.
- A whole audience of figures that turn their heads after you, one by one.
- Hair that moves under water and through the gap of a door.
- A mirror that shows the room behind you live, with one person more in it.
- Long corridors that are a little longer each time you walk back.
- A thing that falls upstairs because a player really knocked it over. Nobody knows which one it was.

## What it would take

In this order, each step can be tried by itself:

1. Keep building the phone game on the shared files above. This costs nothing extra.
2. Try one room, the Counting House, in a computer browser with its full model and all 836 things. That shows whether a browser is enough. It is also the cheapest test of the whole idea.
3. If a browser is not enough, move to a game engine such as Unreal or Godot. The Blender models and the tables can be carried over; the page and its 3D pictures cannot.
4. Join the rooms, then add weight and falling things, then the new sabotage.

The hardest part is point 3 of the open points below.

## Open points, for Caleb, not urgent

1. A browser game anybody can open from a link, or a program people install, for example from Steam? The first is easier to share, the second can look much better.
2. Can phone and computer players be in the same night? It is possible while both use the same rules, but then the house may only do what phones can show.
3. Falling and rolling things must look the same for everybody. That takes a stronger server than the free one we use now.
