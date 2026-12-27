# Round seven for Antigravity: pictures of the town

27 December 2026, asked for by Caleb. **You make 78 reference pictures.** Claude then builds the 3D models in Blender from them. No models, no game code, no stories.

The manor we have becomes one part of a small walled city. What the city is: [town.md](town.md), with the big map [pictures/city-map.png](pictures/city-map.png) and the map of its first quarter, [pictures/canal-map.png](pictures/canal-map.png). Look at all three before the first picture. **This page was rewritten on 27 December. If you know a version with 40 pictures, forget it: the list and the numbers are new.** The mood is in [setting.md](setting.md).

**Your branch:** `ag/round-eleven-town-pictures`, made from `origin/round-eleven-town`. **Your folder:** `docs/manor-horror/pictures/town/`, nothing outside it except the two status lines under "When you push". Never push to `main`.

## Order, and the image quota

Eight batches of ten, the last one of eight. In December the quota ran out after ten images and came back about five hours later, so one batch should fit into one quota.

- Go in the order of the numbers, with one exception: **batches 7 and 8 (61 to 78) come right after batch 2,** because the pieces are modelled first. So: 1, 2, 7, 8, 3, 4, 5, 6. The most useful pictures come first, and it is fine to stop after any batch.
- Push after every batch, and at once when the quota runs out. Write into the README which number is next and when the quota is back. When you are started again, go on from there.
- One new try for a picture that fails the check below, two if it is 01, 02 or 03. Then keep the better one, write down what is wrong, and go on.
- **Picture 01 sets the look.** Give it to `generate_image` as a reference (`ImagePaths`) for every later picture, together with the ones named under "look at".

## The three kinds of picture

Every prompt below is only the middle part. Put the text of its kind in front of it, and "Never" behind it.

**SHEET,** 16:9. For modelling one thing. If the prompt does not say otherwise, the left half shows the front and the right half shows the side.

> Reference sheet for a 3D modeller, photorealistic. The same single object shown twice side by side: exact front view on the left, exact side view on the right, same height, standing on the same line. Straight on, no perspective, whole object visible with space around it. Soft even daylight, no strong shadows. Plain light grey background. Old, worn and handmade, with believable dirt, chips and repairs. Southern China, around 1910.

If the prompt names several separate things, replace the second sentence with "Several separate objects side by side, not touching, all from the front."

**ROOM,** 4:3. For seeing where everything stands.

> Cutaway view of a real place, photorealistic, seen from above at 45 degrees, roof and the two nearest walls removed so that the whole floor is visible. Soft even daylight, everything clearly visible, nothing hidden in the dark. Plain light grey background around it. Old, worn and handmade. Southern China, around 1910.

For every picture whose name ends in `_above`, and for `dye_house`, which are outdoors, leave out "roof and the two nearest walls removed so that the whole floor is visible".

**MOOD,** 16:9. For light and feeling only.

> Photorealistic film still, eye height 1.6 metres, 28 mm lens. Night, weak cold moonlight, one warm paper lantern as the only strong light, mist, wet surfaces, deep but readable shadows. Quiet and wrong, nobody there. Southern China, around 1910.

**Never,** behind every prompt:

> No living people, no ghosts, no blood. No writing, letters, numbers, labels, arrows or measuring lines; all signs, tags and lanterns are blank. No electric light, wires, glass bottles, plastic or cars. Nothing Japanese: no sliding paper walls, no straw floor mats, no torii. No bright red or gold palace look unless named. No paper bride, no wedding things, nothing hanging that looks like a person.

Statues appear only in 33 and 34. For all others add "no statues, no figures, no faces" to it.

Do not put sizes into the prompt, the pictures would show them as writing. "Real size" is for the proportions you check and for whoever models.

## Check each picture before you keep it

1. **Is it one object?** In a sheet the front and the side must be the same thing: same number of doors, windows, steps and posts, same height.
2. Straight on, without perspective, nothing cut off at the edge.
3. The proportions fit "Real size" to about a fifth. A door is 2.1 m; compare with it.
4. No writing anywhere, nothing from the "Never" list, nothing modern.
5. It looks like the same city as picture 01: same plaster, tiles and timber. Only the manor (02, 03) is red and rich, and the temple has faded red.

## The pictures

### Batch 1: the city and its pieces

The most useful ten. Every quarter is built from these pieces.

**01 `street_night`** · MOOD · look at: none, this one sets the look

> A narrow canal between two stone-paved streets in a poor old water town, seen from the crown of a stone arch bridge, looking along the water. Two-storey houses with stained white plaster, dark grey timber shopfronts and black tiled roofs on both sides, all shuttered. Low mist lies on the black water. One lit paper lantern on a pole far down on the right bank, its reflection in the water. In the distance a plank bridge. Wet paving stones.

Real size: canal 6 m wide, streets 4 m, eaves 5.6 m, ridge 7.8 m

**02 `city_above`** · ROOM · look at: 01, and the big map

> A small old walled Chinese city from above at 45 degrees, seen from the south, like an architectural model. A grey brick city wall runs all round. A canal enters from the left, turns down in the middle and widens into a harbour basin near the bottom. At the top in the middle a large rich mansion with red pillars, garden and pond, the only colourful place. Around it, separated by streets: a courthouse at the top left, a market square on the left, a temple with a big courtyard on the right, a maze of small houses at the bottom left, long rows of tiny identical cells at the bottom right. Everything else is grey plaster, dark timber and black tiled roofs. A small graveyard outside the wall on the right.

Real size: as on the map, about 230 × 200 m inside the wall

**03 `manor_front`** · SHEET · look at: 01, and `stage-by-lantern.jpg` for its colours

> The street front of a rich mansion, seen from outside: a high white plaster wall with a black tiled top, in the middle a wide gatehouse with two heavy vermilion doors with rows of iron studs and ring handles, two stone drums at the sides, a blank dark name board above, two unlit blank lanterns. The doors are shut.

Real size: wall 4 m high; gatehouse 6 m wide, 3 m deep, 6.2 m to the ridge; doorway 4 × 3.2 m; stone drums 0.9 m

**04 `house_a`** · SHEET · look at: 01

> A shut two-storey canal-side town house: ground floor of closed vertical timber boards, upper floor of stained white plaster with two small shuttered windows, black tiled roof, a stone step at the door.

Real size: 6 m wide, 8 m deep, door 0.9 × 2.1 m, eaves 5.6 m, ridge 7.8 m

**05 `house_b`** · SHEET · look at: 01

> A narrow shut two-storey town house between two high stepped white plaster firewalls that rise above the black tiled roof, one plank door, one small barred window high up, rain streaks and moss on the plaster.

Real size: 4.6 m wide, 8 m deep, door 0.9 × 2.1 m, eaves 5.4 m, firewall top 8.4 m

**06 `shop_row`** · SHEET · look at: 01

> A row of three small one-storey shops under one long black tiled roof, open timber fronts closed with removable vertical boards, one of them with three boards missing and darkness behind, a deep eave on wooden brackets, a stone kerb in front. All signs blank.

Real size: each shop 3.6 m wide, 6 m deep, eaves 3 m, ridge 5 m, eave reaches out 1.1 m

**07 `quarter_gate`** · SHEET · look at: 01

> A street gate that closes a quarter of an old city at night: two tall timber posts with a small tiled roof across, between them two gates of thick vertical wooden bars that one can see through, chained in the middle, a small watchman's sentry box at one side.

Real size: 4.4 m wide between the posts, 4.2 m to the ridge, gates 2.6 m high, bars 8 cm thick with 10 cm between, box 1 × 1 × 2.2 m

**08 `stone_bridge`** · SHEET · look at: 01

> A small single-arch stone footbridge over a canal, worn granite blocks, shallow steps up and down, low solid stone parapets, ferns in the joints, a dark waterline on the arch.

Real size: span 6 m, 3 m wide, crown of the arch 2.4 m above the water, parapet 0.6 m, 7 steps each side

**09 `quay_and_boat`** · SHEET · look at: 01, 08

> Left: a stretch of canal quay wall of rough granite blocks with eight stone steps going down into the water and one stone mooring ring. Right: a small flat-bottomed canal boat with an arched black woven-bamboo cover, one long oar, a folded straw mat inside.

Real size: quay 1.2 m above the water, landing 3 m wide and 1.4 m deep; boat 5.5 m long, 1.4 m wide, cover 1.2 m high

**10 `city_gate`** · SHEET · look at: 01

> The gate of a small old city: a massive grey brick wall with battlements, one deep arched passage with two iron-covered doors standing a hand's width open, above it a two-storey timber gate tower with a dark tiled roof. Left: seen from inside the city. Right: from the side.

Real size: wall 7 m high and 6 m thick, arch 4 m wide and 4.6 m high, tower 12 m wide, top of the roof 16 m

### Batch 2: Canal Street

The quarter in front of the manor, so it is built first.

**11 `canal_above`** · ROOM · look at: 01, and the map of Canal Street

> One quarter of an old city: a street from above at 45 degrees, seen from the south-east, like an architectural model. A straight canal runs through the middle with one paved street on each side. A stone arch bridge crosses near the left end, a narrow plank bridge near the right end. North bank from left to right: barred street gate, pawnshop, small shut house, wide inn, square watchtower, narrow shut house. South bank from left to right: paper shop, narrow shut house, small shut house, large walled yard with rows of long blue cloth.

Real size: as on its map, 47 × 40 m

**12 `inn_front`** · SHEET · look at: 01

> A two-storey old inn, wide timber shopfront of removable vertical door boards with the middle two boards taken out, upper floor leaning out slightly over the street with a row of paper lattice windows, black tiled roof, a long blank wooden signboard over the door, one unlit plain paper lantern.

Real size: 14 m wide, 12 m deep, door opening 2.4 × 2.4 m, eaves 5.6 m, ridge 7.8 m, upper floor leans out 0.5 m

**13 `inn_hall`** · ROOM · look at: 12

> The front hall of a poor old inn: five square tables with benches, a counter against the back wall on the right, behind it a board with four hooks, three keys on it and one hook empty, a doorway in the middle of the back wall to a dark corridor, wide shopfront with two boards taken out. One table is laid for one person.

Real size: 14 × 5 m, ceiling 3 m, corridor door 1.2 m wide

**14 `inn_corridor`** · MOOD · look at: 13

> A long narrow timber corridor in an old inn at night, two plank doors on each side, a pair of cloth shoes in front of the first three doors. The last door on the right stands open a hand's width, warm light falls out of it, and there are no shoes.

Real size: corridor 2 m wide, 5.3 m long, ceiling 2.6 m, doors 0.9 × 2 m

**15 `inn_room`** · ROOM · look at: 13

> A small bare guest room in an old inn: a plank bed with a hemp mosquito net, quilt turned down as if for a guest, a washstand with a copper basin, one stool, a small square table with an oil lamp, one shuttered lattice window high in the wall.

Real size: 6 × 2.6 m, ceiling 2.6 m, bed 2 × 1 m

**16 `watchtower`** · SHEET · look at: 01

> A small square watchtower: ground floor of grey brick with a plank door in front and another on the left side, above it an open timber storey with four posts, a low railing and a large old drum on a stand, a black tiled roof with four slopes.

Real size: 5 × 5 m, brick part 3.2 m high, open storey to 5.8 m, top of the roof 8 m, drum 0.9 m across

**17 `watch_room`** · ROOM · look at: 16

> The night watchman's one room on the ground floor of a brick tower: a narrow bed, a small clay stove with a kettle, a table with a water clock made of three copper pots on steps, a straw rain cape and a flat bamboo hat on a wall peg, a ladder up to a closed hatch, a door in front and a door in the left wall.

Real size: 5 × 5 m, ceiling 3 m, doors 0.9 × 2.1 m

**18 `dye_house`** · ROOM · look at: 11

> A walled yard of a cloth dyer: ten tall timber drying racks, two columns of five, with a path down the middle, long strips of indigo cloth hanging from them almost to the ground, seen from the street side: a gate in the front wall, a small door at the far end of the right wall, and along the back an open tiled shed with six large round vats and a stone roller.

Real size: 16 × 14 m, wall 2.6 m, racks 4 m high and 4.4 m wide, 1.4 m between the rows, shed 4 m deep

**19 `dye_cloth`** · MOOD · look at: 18

> At night in a dyer's yard, standing between two rows of long wet indigo cloth that hang from racks high above to a hand's width over the ground. The strips move a little. Warm lantern light comes through the cloth from the next row, as an even glow without any shape in it.

Real size: path 1.4 m wide, strips 0.5 m wide and 3.7 m long

**20 `plank_bridge`** · SHEET · look at: 01

> A narrow wooden footbridge, thick uneven weathered planks on two pairs of timber posts standing in water, one rope handrail on one side only, one plank missing.

Real size: span 6 m, 1.6 m wide, deck 1.2 m above the water, level with the streets, handrail 0.9 m

### Batch 3: the shops of Canal Street, and the market

**21 `pawn_room`** · ROOM · look at: 11

> A pawnshop: customers' side in front, empty with a stone floor; across the whole width a wall-high dark timber counter with a barred opening far above head height and one small plank door at its left end; behind it a low wooden step along the counter for the clerk, rows of shelves full of cloth bundles with blank paper tags, and a back door.

Real size: 8 × 9 m, ceiling 3.4 m, counter 1.9 m high at 3 m from the front door, shelves 2.4 m

**22 `pawn_counter`** · SHEET · look at: 21

> The high counter of an old pawnshop: smooth dark panels, a polished ledge at the top worn hollow by hands, thin vertical wooden bars above it with one gap to pass things through, a small oil lamp behind the bars.

Real size: 8 m wide, ledge 1.9 m above the floor, bars up to 2.8 m, gap 0.5 × 0.4 m

**23 `paper_shop`** · ROOM · look at: 11

> The workshop of a maker of paper offerings: a long workbench with bamboo strips, glue pot and folded coloured paper, finished paper things all round: a white paper horse, a big paper house on a table, a paper boat, stacks of round white lanterns. Bare bamboo frames stand in the back. A front door and a back door. No paper people anywhere.

Real size: 7 × 8 m, ceiling 3 m, workbench 2.6 × 0.8 m

**24 `paper_horse`** · SHEET · look at: 23

> A horse made of white paper over a bamboo frame, an offering to be burned: visible folds and glued seams, a cut paper mane, painted bridle, a tear at the shoulder that shows the bamboo inside. The eyes have not been painted: two empty circles.

Real size: 1.7 m long, 1.5 m to the ears

**25 `paper_house`** · SHEET · look at: 23, and `manor_front` (03): it is a copy of that mansion

> A model of a rich two-storey courtyard mansion made of coloured paper over thin bamboo, an offering to be burned: vermilion paper pillars, gold paper trim, grey paper tiles, tiny paper windows, front gate open. One window is lit from inside.

Real size: 1.2 m wide, 0.9 m deep, 1.1 m high

**26 `market_above`** · ROOM · look at: 01, 02

> A market square in an old city: paved square with an old bare tree in the middle, four rows of empty market stalls with cloth roofs, a two-storey tea house along the back, a tiny raised puppet stage with a closed curtain on the left, a row of small shops on the right, a stone well, a barred street gate on the right and one in front.

Real size: 56 × 39 m, stalls 2.4 × 1.4 m, 1.6 m between the rows

**27 `market_night`** · MOOD · look at: 26

> Standing between two rows of deserted market stalls in the dark. The goods for tomorrow are laid out and covered with cloths. On one stall the cloth is folded back, one place in the neat row of bowls is empty, and three old coins lie there.

Real size: path 1.6 m wide, stalls 0.8 m high, cloth roofs 2.1 m

**28 `market_stalls`** · SHEET · look at: 26

> Three separate market stalls side by side, each seen from the front: a butcher's block with hooks and cleavers, empty; a stall of masks and tops for children, the masks plain and white; a carrying pole with two tall wooden cabinets, one with a clay stove and a pot.

Real size: stalls 2.4 m wide, 2.1 m high; pole kitchen 2.2 m wide

**29 `teahouse_front`** · SHEET · look at: 26

> A two-storey tea house, open below with folding lattice doors half shut, a wide wooden balcony with a railing above, black tiled roof with slightly raised corners, long blank cloth banner at one post.

Real size: 12 m wide, 9 m deep, eaves 6 m, ridge 8.6 m, balcony 1.2 m deep

**30 `teahouse_hall`** · ROOM · look at: 29

> Inside an old tea house: nine square tables with benches, bowls with lids on every table, a storyteller's low platform with a small desk and a wooden clapper at the back, a big clay stove with rows of copper kettles, a steep stair with a closed gate, front doors and a back door.

Real size: 12 × 9 m, ceiling 3.2 m, platform 2.4 × 1.6 m and 0.3 m high

### Batch 4: the temple and the exam ground

The two quarters that look least like the manor. In this batch painted temple statues are allowed.

**31 `temple_above`** · ROOM · look at: 01, 02

> The temple of the City God in an old Chinese city: a gate at the bottom with a small stage built over it, a large paved forecourt with a big iron incense burner in the middle, two long side galleries, a wide main hall at the top on a low stone terrace, a small bell pavilion at the left and a drum pavilion at the right, two old cypresses.

Real size: 57 × 56 m, main hall 20 × 12 m, forecourt 26 × 24 m

**32 `temple_night`** · MOOD · look at: 31

> The forecourt of an old temple at night. A thin line of smoke rises from the big iron incense burner, although nobody is there. Behind it the open doors of the main hall, completely dark, except for one tiny red point of a burning incense stick deep inside.

Real size: burner 2.4 m high, hall doors 3 m high

**33 `temple_hall`** · ROOM · look at: 31

> Inside the main hall of a City God temple: a large seated painted statue of a bearded official on a high altar in the middle of the back wall, along each side five smaller seated statues of judges, all in faded, peeling paint, an offering table with candle stumps, kneeling cushions, a huge abacus hanging over the door, a door behind the altar.

Real size: 20 × 12 m, ceiling 6 m, main statue 2.6 m, judges 1.7 m, altar 1.2 m high

**34 `temple_judge`** · SHEET · look at: 33

> One seated wooden statue of a temple judge, painted long ago: official's robe and hat with two wings, an open blank book in the left hand, a raised brush in the right. Paint peels from the face, the eyes are worn away to bare wood.

Real size: 1.7 m high, 0.9 m wide, on a base of 0.5 m

**35 `temple_things`** · SHEET · look at: 31

> Three separate things side by side, each seen from the front: a big three-tiered iron incense burner with a small roof; a bronze bell in a timber frame with a hanging striking beam; a shrine cabinet for a small god with open doors, empty.

Real size: burner 2.4 m; bell 1.1 m high in a frame of 2.6 m; cabinet 1.2 m

**36 `exam_above`** · ROOM · look at: 01, 02

> An abandoned examination ground from above: a gate at the bottom, a straight middle lane, and on both sides long parallel rows of tiny identical brick cells, all open at the front, under narrow tiled roofs, a three-storey lookout tower in the middle of the lane, a low hall at the top. Weeds grow between the paving stones.

Real size: 58 × 48 m, 8 rows with 14 cells on each side of the lane, passages 1.4 m wide

**37 `exam_row`** · MOOD · look at: 36

> Looking down a very long narrow passage at night: on the left an endless row of tiny identical open brick cells, on the right a blank wall. The cells are black inside. From one cell, far away, the corner of a white sheet of paper hangs over the edge of the writing board.

Real size: passage 1.4 m wide, cells 1 m wide

**38 `exam_cell`** · SHEET · look at: 36

> One tiny brick examination cell, open at the front: two boards, one as a seat and one as a writing table, a niche for a lamp in the side wall, scratches in the plaster that are not writing, dead leaves on the floor. Left: from the front. Right: cut open from the side.

Real size: 1 m wide, 1.3 m deep, 2 m high in front, writing board 0.75 m, seat 0.45 m

**39 `exam_tower`** · SHEET · look at: 36

> A slim three-storey timber lookout tower with open sides, railings and a small tiled roof with four corners, a steep ladder inside, a big blank flag hanging limp.

Real size: 4 × 4 m, 11 m high, first floor at 3.4 m

**40 `exam_store`** · ROOM · look at: 36

> The room of the clerks in an old examination ground: a long table with ink stones and hundreds of thin folded papers in stacks, a wall of pigeonholes stuffed with rolled papers, one chair pulled back, a brazier full of burned paper, two doors.

Real size: 9 × 5 m, ceiling 3.2 m, pigeonholes 2.2 m high

### Batch 5: the court and the harbour

**41 `court_above`** · ROOM · look at: 01, 02

> An old county courthouse from above: a gate at the bottom with a big drum beside it, a bare paved forecourt with a stone path in the middle, a wide open courtroom at the top, a low row of clerks' offices on the right, a walled jail yard with a row of barred cells on the left.

Real size: 74 × 48 m, courtroom 16 × 10 m, jail yard 16 × 20 m

**42 `court_gate`** · SHEET · look at: 41

> The gate of an old county courthouse: three doorways under one dark tiled roof, plain black doors, on the left side a large red-painted drum on a high wooden stand, its paint rubbed off where hands have struck it.

Real size: 12 m wide, 6 m deep, middle door 3 × 3.2 m, ridge 7 m, drum 1.2 m across on a stand of 1.4 m

**43 `court_room`** · ROOM · look at: 41

> An old Chinese courtroom, open to the front: a raised platform with a heavy desk and a high-backed chair, a faded painting of a red sun over waves behind it, a wooden block and a holder with thin sticks on the desk, two racks of blank wooden boards on poles, two worn hollows in the stone floor where people knelt.

Real size: 16 × 10 m, ceiling 5 m, platform 4 × 3 m and 0.4 m high

**44 `jail_row`** · MOOD · look at: 41

> A low dark passage in an old jail, cells with thick round wooden bars on the left side, straw on the floor. Every cell door is chained, except the last one, which stands open. A bowl of rice, still steaming, stands in front of it.

Real size: passage 1.6 m wide, ceiling 2.3 m, bars 9 cm thick

**45 `jail_cell`** · SHEET · look at: 44

> One jail cell: front wall of thick round timber bars with a low barred door and an iron chain, inside a brick sleeping bench with straw, a wooden bucket, a hand-sized window high up.

Real size: 2.6 m wide, 2.4 m deep, 2.3 m high, door 0.7 × 1.4 m

**46 `harbour_above`** · ROOM · look at: 01, 02, 09

> A small inland harbour in an old city: a rectangular stone basin full of moored flat-bottomed boats lying side by side so that one could walk across them, a long grain warehouse on the right, a row of low sheds and stacks of sacks and jars on the left, a wooden crane at the edge, a stone bridge at the top.

Real size: 58 × 49 m, basin 28 × 38 m, quay 1.2 m above the water

**47 `harbour_night`** · MOOD · look at: 46

> Standing on the deck of an old cargo boat at night, planks lead from boat to boat over black water, mist between them. Most boats float level. One, further off, lies deeper in the water than the others.

Real size: gangplanks 0.5 m wide, decks 0.8 m above the water

**48 `cargo_boat`** · SHEET · look at: 46

> An old flat-bottomed wooden cargo boat with a low curved bamboo cabin in the middle, a folded brown sail on a short mast, a long steering oar, coiled rope, an open hatch.

Real size: 11 m long, 2.8 m wide, deck 0.8 m above the water, cabin 1.6 m high, hatch 1 × 1 m

**49 `warehouse`** · ROOM · look at: 46

> Inside a long grain warehouse: two rows of thick timber posts, tall round bins of woven bamboo matting filled with grain, stacks of sacks like walls with narrow ways between them, a big balance scale hanging from a beam, wide doors to the water and a small door at the other end.

Real size: 18 × 8 m, ceiling 5 m, bins 2 m across and 2.4 m high, ways 1.2 m

**50 `harbour_things`** · SHEET · look at: 46

> Three separate things side by side, each seen from the front: a wooden harbour crane with a treadle wheel and a rope; a stack of large brown clay jars tied with straw rope; a tall wooden rack with fishing nets.

Real size: crane 4.5 m; jars 0.8 m; rack 2.4 m

### Batch 6: the back lanes and the graveyard

**51 `lanes_above`** · ROOM · look at: 01, 02

> A crowded poor quarter from above: about twenty small crooked one-storey and two-storey houses of brick, planks and patched plaster, packed together with very narrow winding lanes between them that form loops, a tiny square with a shared well in the middle, bamboo poles across the lanes, lean-to roofs.

Real size: 56 × 48 m, lanes 1.2 to 1.6 m wide, square 6 × 6 m

**52 `lanes_night`** · MOOD · look at: 51

> A very narrow crooked lane between poor houses at night, wet walls close on both sides, bamboo poles overhead with a few wet white sheets. The lane bends to the right, and warm lantern light falls round the corner onto the wall.

Real size: lane 1.3 m wide, eaves 2.6 m

**53 `poor_house`** · SHEET · look at: 51

> A tiny crooked house of a poor family: lower half of old mismatched bricks, upper half of planks and patched plaster, a sagging tiled roof mended with bark and stones, one plank door standing slightly open, one paper window with a hole.

Real size: 3.6 m wide, 5 m deep, eaves 2.6 m, ridge 4 m, door 0.8 × 1.9 m

**54 `poor_room`** · ROOM · look at: 53

> The only room of a poor family: one wide bed for everybody with five rolled quilts, a clay cooking stove, a low table with bowls, a water jar, a loom in the corner with a half-finished cloth, a front door and a back door.

Real size: 3.4 × 4.8 m, ceiling 2.4 m

**55 `well_square`** · SHEET · look at: 51

> A shared stone well in a poor quarter: a round well mouth worn into deep grooves by ropes, a timber frame with a pulley and a bucket, a stone washing trough next to it, and a heavy round wooden lid held down with three big stones.

Real size: well mouth 0.8 m across and 0.6 m high, frame 2 m, trough 1.6 m

**56 `grave_night`** · MOOD · look at: 01

> An old hillside graveyard at night in ground mist: low round earth mounds with weathered blank stones in uneven rows, dead grass, two bent pines, a stone path that climbs to a small hut without light. One single grave in the middle is swept clean, a small oil lamp burns in front of it.

Real size: mounds 1.8 m across, path 1.4 m wide

**57 `grave_above`** · ROOM · look at: 56

> An old graveyard from above at 45 degrees, like a landscape model: a stone gateway at the bottom, a path that forms a ring, about thirty round earth mounds in uneven rows inside and outside the ring, one large horseshoe-shaped stone tomb at the top right, the keeper's hut at the top left, two bent pines, a low broken wall all round with a second gap at the top.

Real size: 32 × 36 m, path 1.4 m wide, gateway 3 m wide

**58 `grave_big`** · SHEET · look at: 56

> A rich family's horseshoe-shaped stone tomb: a low curved wall around a paved forecourt, a tall blank stone slab in the middle, a stone offering table with an incense bowl, moss and cracks, a grass mound behind.

Real size: 6 m wide, 5 m deep, slab 1.4 m high, curved wall 0.9 m

**59 `grave_mounds`** · SHEET · look at: 56

> Three separate poor graves side by side, each seen from the front: a round earth mound with a small blank stone; one sunken in with its stone leaning; one with only a wooden stake and a few stones.

Real size: mounds 1.8 m across and 0.7 m high, stones 0.7 m, stake 0.9 m

**60 `keeper_hut`** · SHEET · look at: 56

> The hut of a graveyard keeper: rammed earth walls, thatched roof patched with tiles, one plank door, one small window with torn paper, a lean-to with spades and a coil of rope, firewood along the wall.

Real size: 4.4 × 3.6 m, walls 2.2 m, ridge 3.6 m, door 0.9 × 1.9 m

### Batch 7: the versions of the pieces

**Make this batch right after batch 2.** Every piece is neutral: worn or poor is fine, frightening is not. Caleb decided on 27 December that the city is put together from pieces that are modelled once, and that there are rich and poor, older and newer versions of them, so that it does not look monotonous: [town-pieces.md](town-pieces.md). Houses 04 and 05 are the middle kind, old. For "several objects", take the sentence for several separate objects from "The three kinds of picture". In this batch a rich house may look rich, but red and gold belong to the manor alone.

**61 `walls_rich`** · SHEET, several objects · look at: 04

> Four separate pieces of house wall side by side, each two metres wide and one storey high, of a rich merchant's house, well kept: fine grey brick on a base of cut stone; clean white plaster with a carved timber lintel over a double door; a lattice window with a stone frame; a shop front of polished dark boards.

Real size: each piece 2 m wide, 3.4 m high, 0.2 m thick, door opening 2.1 m high

**62 `walls_poor`** · SHEET, several objects · look at: 04

> Four separate pieces of house wall side by side, each two metres wide and one storey high, of poor old houses: mismatched broken bricks; rammed earth with straw showing and a crack; crooked planks with gaps and one new pale board; patched plaster with a small hole for a window, covered with torn paper.

Real size: as 61

**63 `doors_windows`** · SHEET, several objects · look at: 04

> Six separate things side by side: a double door of dark polished wood with iron studs and rings, a plain plank door, a crooked door of odd boards with a rope for a latch; a carved lattice window, a window with plain shutters, a small window with three wooden bars.

Real size: doors 2.1 m high, rich one 1.6 m wide, others 0.9 m; windows about 1 m

**64 `house_rich`** · SHEET · look at: 04

> The shut town house of a rich merchant, built a few years ago: two storeys, fine grey brick on cut stone, high stepped firewalls with tiled caps, a double door under a carved stone lintel, two lattice windows above, a straight black tiled roof with an ornamented ridge. No red, no gold.

Real size: 6 m wide, 8 m deep, eaves 5.6 m, ridge 7.8 m, firewall top 8.6 m

**65 `house_newer`** · SHEET · look at: 04

> A shut two-storey town house of simple people, newly repaired: fresh pale plaster, new unpainted planks beside old dark ones, straight new tiles on one half of the roof and old mossy ones on the other, one plank door, one shuttered window above.

Real size: 4.6 m wide, 8 m deep, eaves 5.4 m, ridge 7.4 m

**66 `house_poor_two`** · SHEET · look at: 04 and 62

> A shut old house of poor people with two low storeys, leaning a little to one side and held by a timber prop: lower wall of odd bricks, upper wall of planks, sagging tiled roof with bark and stones on it, one crooked door, one window with torn paper.

Real size: 4 m wide, 6 m deep, eaves 4.4 m, ridge 6 m

**67 `roofs`** · SHEET, several objects · look at: 04

> Four separate pieces of roof side by side, each two metres wide, all seen from the front with the eave at the bottom: straight black tiles with an ornamented ridge and round eave tiles; plain old tiles with moss; a sagging patched one with missing tiles, bark and stones; thatch, old and grey.

Real size: each 2 m wide, 4 m from eave to ridge

**68 `gables`** · SHEET, several objects · look at: 05

> Three separate end walls of houses side by side: a white stepped firewall with black tiled caps; a pointed gable with a dark timber frame and stained plaster; a low gable of brick and planks, patched.

Real size: 8 m deep each, 8.4, 7.8 and 4.6 m high

**69 `streets`** · SHEET, several objects · look at: 01

> Four separate square pieces of street seen straight from above, side by side, wet: large cut stone slabs with a narrow gutter; worn uneven slabs with grass in the joints; round cobbles; trodden earth with puddles and a plank laid across.

Real size: each 2 × 2 m

**70 `street_walls`** · SHEET, several objects · look at: 03

> Four separate pieces of a wall along a street, side by side: high white plaster with a cap of black tiles; brick with a simple cap; old brick with a hole roughly closed with planks; low broken rammed earth with weeds on top.

Real size: 2 m wide each, 4, 3, 3 and 2 m high

### Batch 8: the everyday city

**Eight pictures, right after batch 7.** Caleb decided on 27 December that the city must also serve other, cheerful games later, not only the horror game ([town-pieces.md](town-pieces.md#neutral-pieces-and-moods-on-top)). The pieces of batch 7 are neutral already. These pictures show what makes the same streets lively.

Here colours may be bright and red paper is allowed, but no red lacquer or gold on buildings, and still no people. The kind **DAY** (16:9) replaces MOOD:

> Photorealistic film still, eye height 1.6 metres, 28 mm lens. Clear soft daylight, fresh colours, everything easy to see. Friendly and busy, but nobody in the picture. Southern China, around 1910.

**71 `street_day`** · DAY · look at: 01

> The same canal street as in the picture you look at, on a bright spring morning: the shop fronts are open, awnings are out, baskets of vegetables and rolls of cloth stand before the doors, washing hangs over the water, a covered boat with fruit lies at the steps, flower pots on the window sills. Cheerful and lived in.

Real size: for the feeling only

**72 `street_feast`** · DAY, but at dusk · look at: 71

> The same street on the evening of a lantern feast: rows of round and fish-shaped paper lanterns in warm colours across the street and in the water, strips of red cloth, food stalls with steam, lit paper windows. Happy.

Real size: for the feeling only

**73 `house_painted`** · SHEET · look at: 04

> An open two-storey shop of simple but proud people: pale ochre plaster, timber painted faded green, the lower front open with a counter, a striped cloth awning, flower pots on the upper window sill, plain black tiled roof in good repair. Blank sign.

Real size: 6 m wide, 8 m deep, eaves 5.6 m, ridge 7.8 m

**74 `shop_signs`** · SHEET, several objects · look at: 01

> Eight hanging shop signs that say what is sold by their shape alone, side by side: a teapot, a gourd for medicine, a big coin, a pair of scissors, a bundle of noodles, a shoe, a round paper lantern, a cloth banner. No writing.

Real size: 0.4 to 0.9 m high

**75 `shop_goods`** · SHEET, several objects · look at: 71

> Six separate heaps of goods as they stand before a shop, side by side: shallow baskets of vegetables, rolls of coloured cloth on a trestle, tea tins and a scale, bamboo steamers on a stove, paper toys and kites on a frame, clay jars tied with rope.

Real size: each about 1.2 m wide

**76 `street_things`** · SHEET, several objects · look at: 71

> Six separate things of a street around 1910, side by side: a hand cart, a rickshaw, an old bicycle, a barber's stand with a stool and a basin, a noodle seller's shoulder pole with two boxes, a bamboo bench.

Real size: rickshaw 2.4 m long, others 1 to 1.8 m

**77 `feast_things`** · SHEET, several objects · look at: 72

> Six separate decorations side by side: a round red paper lantern, a paper lantern like a fish, a string of small flags in many colours, a red cloth knot over a door, a pair of blank red paper strips for a door, a drum on a stand.

Real size: lanterns 0.4 to 0.9 m, drum 1.1 m high

**78 `plants`** · SHEET, several objects · look at: 71

> Six separate plants of a town, side by side: a crooked old willow, a persimmon tree with fruit, a climbing plant on a bamboo frame, a potted pine, a pot of chrysanthemums, a clump of bamboo.

Real size: willow 6 m, persimmon 4.5 m, others 0.5 to 3 m

## Files

- `NN_name.jpg`, for example `08_stone_bridge.jpg`. Longest side 1600 pixels, JPEG quality 88, under 700 KB. The untouched originals go to Google Drive, `partgameassets/town/`, if you can reach it. If not, say so.
- `sheet-1.jpg` to `sheet-8.jpg`: the ten pictures of a batch as small pictures with their numbers, 1600 pixels wide, so that Caleb can look at a batch in one go. The numbers are written by a script, not by the image tool.
- `README.md`: one table with number, file, "good" or what is wrong, and where the picture differs from this page. Above it, one line: which number is next, and when the quota is back. No long report.

## When you push

- Commit subject: `Town: pictures 01 to 10`, and so on.
- On `round-eleven-manor-horror`, and only there: your row in `under_implementation.md`, and one line per batch at the top of "Pushed lately" in `current-stage.md`. Fetch first, never force-push.
- The repo is public: nothing personal or secret.

After the last batch, or when you have to stop, say **"Round seven is ready for review"** and which numbers are there. Claude checks them against this page, They are built in this order: Canal Street, temple, exam ground, then the others.
