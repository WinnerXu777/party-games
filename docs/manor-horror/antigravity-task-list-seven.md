# Round seven for Antigravity: pictures of the town

27 December 2026, asked for by Caleb. **You make 40 reference pictures.** Claude then builds the 3D models in Blender from them. No models, no game code, no stories.

The town is new and lies outside the manor. What it is: [town.md](town.md) and its map, [pictures/town-map.png](pictures/town-map.png). Look at both before the first picture. The mood is in [setting.md](setting.md).

**Your branch:** `ag/round-eleven-town-pictures`, made from `origin/round-eleven-town`. **Your folder:** `docs/manor-horror/pictures/town/`, nothing outside it except the two status lines under "When you push". Never push to `main`.

## Order, and the image quota

Four batches of ten. In December the quota ran out after ten images and came back about five hours later, so one batch should fit into one quota.

- Go strictly in the order of the numbers. The most useful pictures come first, and it is fine to stop after any batch.
- Push after every batch, and at once when the quota runs out. Write into the README which number is next and when the quota is back. When you are started again, go on from there.
- One new try for a picture that fails the check below, two if it is 01 or 02. Then keep the better one, write down what is wrong, and go on.
- **Picture 01 sets the look.** Give it to `generate_image` as a reference (`ImagePaths`) for every later picture, together with the ones named under "look at".

## The three kinds of picture

Every prompt below is only the middle part. Put the text of its kind in front of it, and "Never" behind it.

**SHEET,** 16:9. For modelling one thing. If the prompt does not say otherwise, the left half shows the front and the right half shows the side.

> Reference sheet for a 3D modeller, photorealistic. The same single object shown twice side by side: exact front view on the left, exact side view on the right, same height, standing on the same line. Straight on, no perspective, whole object visible with space around it. Soft even daylight, no strong shadows. Plain light grey background. Old, worn and handmade, with believable dirt, chips and repairs. Southern China, around 1910.

If the prompt names several separate things, replace the second sentence with "Several separate objects side by side, not touching, all from the front."

**ROOM,** 4:3. For seeing where everything stands.

> Cutaway view of a real place, photorealistic, seen from above at 45 degrees, roof and the two nearest walls removed so that the whole floor is visible. Soft even daylight, everything clearly visible, nothing hidden in the dark. Plain light grey background around it. Old, worn and handmade. Southern China, around 1910.

For 02 and 32, which are outdoors, leave out "roof and the two nearest walls removed so that the whole floor is visible".

**MOOD,** 16:9. For light and feeling only.

> Photorealistic film still, eye height 1.6 metres, 28 mm lens. Night, weak cold moonlight, one warm paper lantern as the only strong light, mist, wet surfaces, deep but readable shadows. Quiet and wrong, nobody there. Southern China, around 1910.

**Never,** behind every prompt:

> No people, no figures, no faces, no ghosts, no blood. No writing, letters, numbers, labels, arrows or measuring lines; all signs, tags and lanterns are blank. No electric light, wires, glass bottles, plastic or cars. Nothing Japanese: no sliding paper walls, no straw floor mats, no torii. No bright red or gold palace look unless named. No paper bride, no wedding things, nothing hanging that looks like a person.

Do not put sizes into the prompt, the pictures would show them as writing. "Real size" is for the proportions you check and for whoever models.

## Check each picture before you keep it

1. **Is it one object?** In a sheet the front and the side must be the same thing: same number of doors, windows, steps and posts, same height.
2. Straight on, without perspective, nothing cut off at the edge.
3. The proportions fit "Real size" to about a fifth. A door is 2.1 m; compare with it.
4. No writing anywhere, nothing from the "Never" list, nothing modern.
5. It looks like the same town as picture 01: same plaster, tiles and timber.

## The pictures

### Batch 1: the street

The most useful ten. With these alone the street can be modelled.

**01 `street_night`** · MOOD · look at: none, this one sets the look

> A narrow canal between two stone-paved streets in a poor old water town, seen from the crown of a stone arch bridge, looking along the water. Two-storey houses with stained white plaster, dark grey timber shopfronts and black tiled roofs on both sides, all shuttered. Low mist lies on the black water. One lit paper lantern on a pole far down on the right bank, its reflection in the water. In the distance a plank bridge. Wet paving stones.

Real size: canal 6 m wide, streets 4 m, eaves 5.6 m, ridge 7.8 m

**02 `street_above`** · ROOM · look at: 01, and the map

> The whole street from above at 45 degrees, seen from the south-east, like an architectural model. A straight canal runs through the middle with one paved street on each side. A stone arch bridge crosses near the left end, a narrow plank bridge near the right end. North bank from left to right: town gate, pawnshop, small shut house, wide inn, square watchtower, narrow shut house. South bank from left to right: paper shop, narrow shut house, small shut house, large walled yard with rows of long blue cloth.

Real size: as on the map, 47 × 40 m

**03 `stone_bridge`** · SHEET · look at: 01

> A small single-arch stone footbridge over a canal, worn granite blocks, shallow steps up and down, low solid stone parapets, ferns in the joints, a dark waterline on the arch.

Real size: span 6 m, 3 m wide, crown of the arch 2.4 m above the water, parapet 0.6 m, 7 steps each side

**04 `plank_bridge`** · SHEET · look at: 01

> A narrow wooden footbridge, thick uneven weathered planks on two pairs of timber posts standing in water, one rope handrail on one side only, one plank missing.

Real size: span 6 m, 1.6 m wide, deck 1.2 m above the water, level with the streets, handrail 0.9 m

**05 `inn_front`** · SHEET · look at: 01

> A two-storey old inn, wide timber shopfront of removable vertical door boards with the middle two boards taken out, upper floor leaning out slightly over the street with a row of paper lattice windows, black tiled roof, a long blank wooden signboard over the door, one unlit plain paper lantern.

Real size: 14 m wide, 12 m deep, door opening 2.4 × 2.4 m, eaves 5.6 m, ridge 7.8 m, upper floor leans out 0.5 m

**06 `house_a`** · SHEET · look at: 01

> A shut two-storey canal-side town house: ground floor of closed vertical timber boards, upper floor of stained white plaster with two small shuttered windows, black tiled roof, a stone step at the door.

Real size: 6 m wide, 8 m deep, door 0.9 × 2.1 m, eaves 5.6 m, ridge 7.8 m

**07 `house_b`** · SHEET · look at: 01

> A narrow shut two-storey town house between two high stepped white plaster firewalls that rise above the black tiled roof, one plank door, one small barred window high up, rain streaks and moss on the plaster.

Real size: 4.6 m wide, 8 m deep, door 0.9 × 2.1 m, eaves 5.4 m, firewall top 8.4 m

**08 `watchtower`** · SHEET · look at: 01

> A small square watchtower: ground floor of grey brick with a plank door in front and another on the left side, above it an open timber storey with four posts, a low railing and a large old drum on a stand, a black tiled roof with four slopes.

Real size: 5 × 5 m, brick part 3.2 m high, open storey to 5.8 m, top of the roof 8 m, drum 0.9 m across

**09 `town_gate`** · SHEET · look at: 01

> A plain town gate in a grey brick wall: one arched passage closed by two heavy iron-studded plank doors with a thick wooden bar across the inside, a small tiled roof on top, a blank stone tablet over the arch. Left: the side facing the town. Right: the gate from the side.

Real size: 5 m wide, 3 m deep, arch 2.4 m wide and 3 m high, top of the wall 4.6 m, bar 2.6 m long

**10 `quay_and_boat`** · SHEET · look at: 01, 03

> Left: a stretch of canal quay wall of rough granite blocks with eight stone steps going down into the water and one stone mooring ring. Right: a small flat-bottomed canal boat with an arched black woven-bamboo cover, one long oar, a folded straw mat inside.

Real size: quay 1.2 m above the water, landing 3 m wide and 1.4 m deep; boat 5.5 m long, 1.4 m wide, cover 1.2 m high


### Batch 2: inn, watchtower, dye house

The three strongest rooms.

**11 `inn_hall`** · ROOM · look at: 05

> The front hall of a poor old inn: five square tables with benches, a counter against the back wall on the right, behind it a board with four hooks, three keys on it and one hook empty, a doorway in the middle of the back wall to a dark corridor, wide shopfront with two boards taken out. One table is laid for one person.

Real size: 14 × 5 m, ceiling 3 m, corridor door 1.2 m wide

**12 `inn_corridor`** · MOOD · look at: 11

> A long narrow timber corridor in an old inn at night, two plank doors on each side, a pair of cloth shoes in front of the first three doors. The last door on the right stands open a hand's width, warm light falls out of it, and there are no shoes.

Real size: corridor 2 m wide, 5.3 m long, ceiling 2.6 m, doors 0.9 × 2 m

**13 `inn_room`** · ROOM · look at: 11

> A small bare guest room in an old inn: a plank bed with a hemp mosquito net, quilt turned down as if for a guest, a washstand with a copper basin, one stool, a small square table with an oil lamp, one shuttered lattice window high in the wall.

Real size: 6 × 2.6 m, ceiling 2.6 m, bed 2 × 1 m

**14 `inn_counter`** · SHEET · look at: 11

> The counter of an old inn: worn dark timber, a flap to walk through on the left, a thick closed guest book, a brush on a rest, an abacus, an oil lamp, and on the wall behind it the key board with four hooks.

Real size: counter 2.6 m long, 1.05 m high, 0.6 m deep; key board 0.6 × 0.4 m

**15 `inn_bed`** · SHEET · look at: 13

> A plain plank bed with four thin posts and a patched hemp mosquito net tied open, a folded cotton quilt, a hard block pillow.

Real size: 2 × 1 m, bed 0.45 m high, posts 2 m

**16 `watch_room`** · ROOM · look at: 08

> The night watchman's one room on the ground floor of a brick tower: a narrow bed, a small clay stove with a kettle, a table with a water clock made of three copper pots on steps, a straw rain cape and a flat bamboo hat on a wall peg, a ladder up to a closed hatch, a door in front and a door in the left wall.

Real size: 5 × 5 m, ceiling 3 m, doors 0.9 × 2.1 m

**17 `watch_things`** · SHEET · look at: 16

> Three separate things side by side, each seen from the front: a water clock of three copper pots on a stepped wooden stand with a floating measuring stick; a bamboo clapper with its striker; a square paper hand lantern on a short stick, unlit and blank.

Real size: water clock 1.3 m high; clapper 0.3 m; lantern 0.35 m

**18 `dye_house`** · ROOM · look at: 02

> A walled yard of a cloth dyer: ten tall timber drying racks, two columns of five, with a path down the middle, long strips of indigo cloth hanging from them almost to the ground, seen from the street side: a gate in the front wall, a small door at the far end of the right wall, and along the back an open tiled shed with six large round vats and a stone roller.

Real size: 16 × 14 m, wall 2.6 m, racks 4 m high and 4.4 m wide, 1.4 m between the rows, shed 4 m deep

**19 `dye_cloth`** · MOOD · look at: 18

> At night in a dyer's yard, standing between two rows of long wet indigo cloth that hang from racks high above to a hand's width over the ground. The strips move a little. Warm lantern light comes through the cloth from the next row, as an even glow without any shape in it.

Real size: path 1.4 m wide, strips 0.5 m wide and 3.7 m long

**20 `dye_vats`** · SHEET · look at: 18

> Left: a large round wooden dye vat with bamboo hoops, dark blue liquid, a stirring pole across it and a round lid leaning on it. Right: a heavy polished U-shaped stone that rocks on a cloth roller lying in a hollowed stone bed, with a waist-high wooden handrail behind it.

Real size: vat 1.2 m across, 1 m high; rocking stone 1 m wide, 0.75 m high


### Batch 3: pawnshop, paper shop, things of the street

**21 `pawn_room`** · ROOM · look at: 02

> A pawnshop: customers' side in front, empty with a stone floor; across the whole width a wall-high dark timber counter with a barred opening far above head height and one small plank door at its left end; behind it a low wooden step along the counter for the clerk, rows of shelves full of cloth bundles with blank paper tags, and a back door.

Real size: 8 × 9 m, ceiling 3.4 m, counter 1.9 m high at 3 m from the front door, shelves 2.4 m

**22 `pawn_counter`** · SHEET · look at: 21

> The high counter of an old pawnshop: smooth dark panels, a polished ledge at the top worn hollow by hands, thin vertical wooden bars above it with one gap to pass things through, a small oil lamp behind the bars.

Real size: 8 m wide, ledge 1.9 m above the floor, bars up to 2.8 m, gap 0.5 × 0.4 m

**23 `pawn_shelf`** · SHEET · look at: 21

> A tall open storage shelf packed with things people have pawned: tied cloth bundles, a pair of shoes, a winter coat folded, a lute in a cloth bag, a copper basin, a child's silver lock on a cord. A blank paper tag hangs on each.

Real size: 2 m wide, 0.5 m deep, 2.4 m high, five boards

**24 `paper_shop`** · ROOM · look at: 02

> The workshop of a maker of paper offerings: a long workbench with bamboo strips, glue pot and folded coloured paper, finished paper things all round: a white paper horse, a big paper house on a table, a paper boat, stacks of round white lanterns. Bare bamboo frames stand in the back. A front door and a back door. No paper people anywhere.

Real size: 7 × 8 m, ceiling 3 m, workbench 2.6 × 0.8 m

**25 `paper_horse`** · SHEET · look at: 24

> A horse made of white paper over a bamboo frame, an offering to be burned: visible folds and glued seams, a cut paper mane, painted bridle, a tear at the shoulder that shows the bamboo inside. The eyes have not been painted: two empty circles.

Real size: 1.7 m long, 1.5 m to the ears

**26 `paper_house`** · SHEET · look at: 24

> A model of a rich two-storey courtyard mansion made of coloured paper over thin bamboo, an offering to be burned: vermilion paper pillars, gold paper trim, grey paper tiles, tiny paper windows, front gate open. One window is lit from inside.

Real size: 1.2 m wide, 0.9 m deep, 1.1 m high

**27 `paper_frames`** · SHEET · look at: 24

> Left: a workbench with split bamboo strips, a glue pot with a brush, scissors, a knife and folded sheets of white, red and gold paper. Right: the bare bamboo frame of a paper boat, tied with paper string, half covered.

Real size: bench 2.6 × 0.8 m, 0.8 m high; boat frame 1.4 m long

**28 `street_stall`** · SHEET · look at: 01

> A night food stall left standing: a carrying pole with two tall wooden cabinets, one with a clay stove and a pot, the other with bowls and a drawer, a small oilcloth roof on bamboo sticks, two low stools.

Real size: 2.2 m wide, 0.6 m deep, roof 2.1 m high

**29 `street_things`** · SHEET · look at: 01

> Four separate things side by side, each seen from the front: a paper lantern on a tall bamboo pole in a stone foot, blank; a wooden wheelbarrow with one big wheel in the middle; a stack of three bamboo baskets with a lid; a blank wooden shop sign that hangs from an iron arm.

Real size: pole 2.6 m; wheelbarrow 1.6 m long; baskets 0.6 m across; sign 0.4 × 1.2 m

**30 `street_shrine`** · SHEET · look at: 01

> A tiny roadside shrine for the earth god, built of grey brick against a wall: a small tiled roof, a niche with only a worn stone tablet without writing in it, a stone incense bowl, three bowls of old offerings, candle stumps.

Real size: 0.9 m wide, 0.6 m deep, 1.3 m high


### Batch 4: the graveyard

The place that comes before the town in the plan. Same shape, last in this list because Caleb asked for the town.

**31 `grave_night`** · MOOD · look at: 01

> An old hillside graveyard at night in ground mist: low round earth mounds with weathered blank stones in uneven rows, dead grass, two bent pines, a stone path that climbs to a small hut without light. One single grave in the middle is swept clean, a small oil lamp burns in front of it.

Real size: mounds 1.8 m across, path 1.4 m wide

**32 `grave_above`** · ROOM · look at: 31

> An old graveyard from above at 45 degrees, like a landscape model: a stone gateway at the bottom, a path that forms a ring, about thirty round earth mounds in uneven rows inside and outside the ring, one large horseshoe-shaped stone tomb at the top right, the keeper's hut at the top left, two bent pines, a low broken wall all round with a second gap at the top.

Real size: 30 × 30 m, path 1.4 m wide, gateway 3 m wide

**33 `grave_big`** · SHEET · look at: 31

> A rich family's horseshoe-shaped stone tomb: a low curved wall around a paved forecourt, a tall blank stone slab in the middle, a stone offering table with an incense bowl, moss and cracks, a grass mound behind.

Real size: 6 m wide, 5 m deep, slab 1.4 m high, curved wall 0.9 m

**34 `grave_mounds`** · SHEET · look at: 31

> Three separate poor graves side by side, each seen from the front: a round earth mound with a small blank stone; one sunken in with its stone leaning; one with only a wooden stake and a few stones.

Real size: mounds 1.8 m across and 0.7 m high, stones 0.7 m, stake 0.9 m

**35 `grave_swept`** · SHEET · look at: 34

> One grave that somebody looks after every day: a clean round mound without a single weed, bare earth with fresh broom marks around it, a smooth blank stone, a bowl of fresh rice, a small oil lamp, a bamboo broom leaning on the stone.

Real size: mound 1.8 m across, stone 0.8 m, broom 1.5 m

**36 `keeper_hut`** · SHEET · look at: 31

> The hut of a graveyard keeper: rammed earth walls, thatched roof patched with tiles, one plank door, one small window with torn paper, a lean-to with spades and a coil of rope, firewood along the wall.

Real size: 4.4 × 3.6 m, walls 2.2 m, ridge 3.6 m, door 0.9 × 1.9 m

**37 `keeper_room`** · ROOM · look at: 36

> Inside the hut of a graveyard keeper: an earth floor, a bed of planks on bricks, a clay stove, a table with two bowls although one person lives here, a stack of blank wooden stakes, spades on the wall, a back door.

Real size: 4 × 3.2 m, ceiling 2.2 m at the walls

**38 `grave_gate`** · SHEET · look at: 31

> A simple stone gateway of a graveyard: two square posts, two crossbeams with a blank tablet between them, no doors, lichen and rain streaks, one crossbeam cracked.

Real size: 3 m wide, 3.6 m high, posts 0.35 m

**39 `grave_animals`** · SHEET · look at: 31

> A pair of small weathered stone guardian animals from an old tomb path, a crouching ram and a crouching tiger, faces worn nearly smooth, half sunk in the earth, moss on their backs.

Real size: each 1.1 m long, 0.8 m high

**40 `grave_things`** · SHEET · look at: 31

> Three separate things side by side, each seen from the front: an iron burner for paper offerings, rusted, with ash; a bent dead pine; a bamboo stick with long strips of plain white paper stuck in the ground.

Real size: burner 0.9 m high; pine 4.5 m; stick 1.6 m

## Files

- `NN_name.jpg`, for example `03_stone_bridge.jpg`. Longest side 1600 pixels, JPEG quality 88, under 700 KB. The untouched originals go to Google Drive, `partgameassets/town/`, if you can reach it. If not, say so.
- `sheet-1.jpg` to `sheet-4.jpg`: the ten pictures of a batch as small pictures with their numbers, 1600 pixels wide, so that Caleb can look at a batch in one go. The numbers are written by a script, not by the image tool.
- `README.md`: one table with number, file, "good" or what is wrong, and where the picture differs from this page. Above it, one line: which number is next, and when the quota is back. No long report.

## When you push

- Commit subject: `Town: pictures 01 to 10`, and so on.
- On `round-eleven-manor-horror`, and only there: your row in `under_implementation.md`, and one line per batch at the top of "Pushed lately" in `current-stage.md`. Fetch first, never force-push.
- The repo is public: nothing personal or secret.

After the last batch, or when you have to stop, say **"Round seven is ready for review"** and which numbers are there. Claude checks them against this page, Caleb and Winner choose which places get built.
