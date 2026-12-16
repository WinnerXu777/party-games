/* Muse picture cards: id, title, a scene for the picture, and three one-word tags.
   The scene is what the image generator is asked to paint (see assets/games/muse/manifest.json, made by tools/muse-manifest.js).
   The tags are what computer players "see": they are not shown to people. Until a card has its painted picture the page draws
   a small abstract picture from the tags, so the game is playable without any generated art.
   One card per line:  Title | scene | tag,tag,tag   (cards are numbered c001, c002, ... in this order: add new cards at the END) */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; else root.MuseCards = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const RAW = `
Lantern Tide | gold ribbons curl like a wave around a tiny boat carrying one lantern | sea,gold,journey
Staircase to Noon | a spiral stair of pale light climbing out of a violet fog | stairs,light,dream
The Quiet Fox Hour | a rust-orange comma of paint curled asleep inside a blue circle | fox,sleep,night
Paper Storm | torn sheets of white and grey whirling above a still green field | storm,paper,change
Door in the Moon | a pale crescent with a small dark doorway at its centre | moon,door,secret
Honey Clockwork | amber gears dripping honey onto a dark teal table | time,gold,sweet
Orchard of Echoes | rows of round red shapes repeating smaller and smaller into the distance | fruit,echo,memory
Salt Road | a white winding line crossing a cracked rose-coloured plain | road,desert,journey
Thread of Rain | one silver line falling through layers of soft blue brushstrokes | rain,thread,quiet
Ember Garden | tiny orange sparks blooming like flowers from black soil | fire,garden,growth
Bridge of Birds | a loose arch made of many small dark flying shapes over a gold river | birds,bridge,river
Glass Mountain | a faceted teal peak catching light from a pink sky | mountain,glass,morning
Sleeping Engine | a big round machine shape covered in moss and small white flowers | machine,sleep,growth
The Long Whisper | a tapering cone of pastel rings travelling from a tiny dot to a wide horizon | whisper,distance,voice
Cat of Shadows | a long black sweeping form with two yellow dots in a field of dusty violet | cat,shadow,night
Kite Parliament | a crowd of diamond kites in clashing colours arguing in a pale sky | kite,crowd,sky
Tea at the Edge | a small round table with a steaming cup at the edge of a cliff of stars | tea,cliff,calm
Drowned Bell | a green bell shape sinking through dark blue water with a trail of bubbles | bell,sea,sound
Mirror Meadow | a meadow that continues upside down in a still lake with a seam of gold between | mirror,meadow,double
Moth Cathedral | tall arches of soft grey wings around a single warm window | moth,church,light
Pocket Sun | a small glowing orange circle held in a cupped dark shape | sun,hand,warm
Map Without Names | a folded cream map covered with unlabelled coloured islands and dotted routes | map,journey,unknown
Velvet Thunder | deep purple clouds with slow gold lightning crawling inside | storm,gold,power
The Patient Seed | one bright green dot in a vast cracked brown field with a faint halo | seed,patience,hope
Ladder of Smoke | pale grey smoke curling into rungs reaching a lilac sky | stairs,smoke,dream
Lighthouse of Fish | a tall blue tower of tiny silver fish shapes with a beam of light | sea,light,guide
Wool Weather | clouds that look like knitted wool in warm reds and creams | weather,soft,home
Clock Meadow | white daisies whose petals are clock hands pointing every direction | time,flower,confusion
Last Train of Autumn | a slim blue train made of falling leaves crossing an orange bridge | train,autumn,journey
Ink Dragonfly | a spill of black ink forming transparent wings over turquoise | insect,ink,swift
Lantern Forest | dark tree shapes each holding a small warm window of light | forest,lantern,night
The Borrowed Shadow | a small red shape walking beside a shadow that is much larger and blue | shadow,walk,company
Salt and Silk | white crystals dissolving into flowing pink ribbons | salt,silk,change
Storm in a Jar | a glass jar shape with a swirling grey cloud and one gold flash | storm,jar,small
Midnight Market | stalls of glowing colour blobs under a navy sky with strings of dots | night,market,crowd
Stairway of Cheese Moons | stacked yellow crescents with holes forming a stairway | moon,stairs,funny
Weeping Willow of Light | a drooping tree whose leaves are falling threads of white light | tree,light,sad
Compass Heart | a round red shape with a thin needle pointing off the page | heart,compass,longing
Sand Sea | rolling beige dunes with turquoise ripples like waves moving through | desert,sea,motion
The Hundred Windows | a tall grey wall with many tiny windows, each a different colour | windows,city,many
Paper Boat Armada | small white folded boats on a dark violet sea in neat rows | boat,paper,army
The Giant's Breath | slow overlapping grey-blue hills rising and falling under a mist | giant,sleep,hills
Quilt of Fields | patchwork rectangles of greens and golds seen from high above, stitched with thin lines | fields,patchwork,home
Moon Swimmer | a pale round form moving like a diver through deep blue water with small stars | moon,swim,dream
Coal and Cherry | black angular shapes with glowing cherry-red cracks | fire,coal,heat
Spiral Library | a spiral of tall slim book spines in warm browns rising into light | books,spiral,knowledge
Frost Piano | long white and blue icicle keys in a row with a faint melody of dots | ice,music,cold
The Clumsy Comet | a bright blob with a ragged tail bumping through a field of tidy stars | comet,clumsy,sky
Bread and Dawn | a round loaf-shaped hill glowing warm gold at sunrise | morning,warm,home
Wire Rainbow | bent thin copper wires forming a rainbow arc over a dull grey plain | rainbow,wire,hope
A Door for Every Colour | a row of tall doors each painted a different bright colour on a white wall | door,colour,choice
Foggy Harbour | soft grey fog hiding the masts of boats lit by pale lamps | fog,harbour,quiet
Bee Orchestra | yellow and black stripes arranged like musicians over a field of lavender | bee,music,crowd
The Falling Chandelier | a cascade of crystal drops falling through a dark red room | falling,crystal,drama
Tide of Teeth | pale sharp shapes rising like a wave against an orange sky | sea,danger,wave
The Feather Scale | a balance with a single white feather on one side and a stone on the other | balance,feather,choice
Cloud Laundry | white sheets hanging on lines strung between clouds | cloud,home,calm
Night Bakery | a warm yellow window glowing in a dark blue street with steam | night,warm,home
Magnet Moon | a grey disc pulling thin silver filaments up from a dark plain | moon,pull,power
The Folded Valley | a green valley that folds over itself like paper in impossible origami | valley,paper,puzzle
Sunflower Lighthouse | a tall flower with a beam of yellow light turning among cliffs | flower,light,guide
Kettle Volcano | a rounded teal volcano shape with steam and a tiny handle | fire,tea,funny
Stitched Sky | a navy sky with visible white stitches closing a tear | sky,repair,night
The Courage of Snails | small spiral shells climbing a huge red wall in a slow line | snail,courage,journey
Frozen Applause | a crowd of pale ice shapes with raised arms all glittering | ice,crowd,joy
Coral Chorus | a reef of pink and orange branching shapes singing in rings of sound | sea,music,colour
The Tilted House | a small cream house leaning at a steep angle on a green hill | house,home,tilt
Tin Constellation | dull grey cut-out stars joined by thread on a rust background | stars,metal,night
River of Keys | a blue river made of many small keys flowing past reeds | river,keys,secret
Lazy Lightning | one fat gold bolt lying down on a purple hill like a cat | storm,sleep,funny
The Weight of Snow | a heavy white blanket bending a dark pine into a deep bow | snow,weight,winter
Paper Lantern Rain | glowing paper lanterns falling softly through dusk like rain | lantern,rain,dusk
Needle and Sea | a tall thin silver needle stitching the horizon between sea and sky | sea,needle,repair
Garden of Doors Ajar | green hedges with slightly open doors showing slivers of different skies | garden,door,secret
The Painted Wind | long coloured streaks swirling across a pale plain around a lone tree | wind,colour,tree
Soup Moon | a round white moon in a bowl of swirling teal and orange | moon,soup,warm
Beetle Armour | an iridescent green-blue shell shape unfolding into a shield | insect,shield,protection
The Great Yawn | a huge lilac cloud shaped like an open mouth over sleepy rooftops | cloud,sleep,funny
Echo Mine | warm lamp light deep in a tunnel of dark layered rock with ripples in the air | tunnel,echo,deep
A Thousand Small Suns | a field of tiny yellow dots arranged in loose rings | sun,many,joy
Locked Rainbow | a rainbow arc held shut by a heavy iron padlock shape | rainbow,lock,secret
The Stubborn Candle | one small flame standing upright against a violent swirl of dark wind | fire,wind,courage
Orchid Rocket | a pink orchid shaped like a rocket leaving a trail of petals | flower,rocket,journey
Rooftop Moon Cats | silhouettes of rooftops with round pale moons and tiny cat shapes watching | cat,moon,night
Glowing Tree Roots | thick white roots glowing under dark earth reaching toward a buried lamp | tree,light,deep
The Slow Parade | a line of round pastel shapes of different sizes marching across a cream field | crowd,slow,colour
Salt Lamp Desert | a pink desert with a few small amber lights floating just above the sand | desert,light,quiet
Spoon of Stars | a silver spoon scooping a handful of bright dots out of a black sky | stars,sweet,funny
The Room with No Walls | a lit table and chair on a white floor that fades into pale blue sky | home,sky,empty
Tangled Sunrise | a knot of orange and pink threads unravelling over a green horizon | morning,thread,confusion
Stairs Under the Lake | pale steps descending into dark green water below a calm surface | stairs,lake,secret
Drum of the Rain | a taut round surface in deep red with silver drops bouncing off it | rain,music,drum
Wishing Well of Moths | a circular dark well rimmed with soft white moths gathering above it | moth,wish,night
The Folded Letter | a cream envelope shape opening into a wide bright landscape | letter,journey,surprise
Bear of Moss | a large rounded green shape with two round ears resting by a stream | bear,moss,calm
Chasing the Shadow | a small yellow shape running toward a long blue shape on a rust field | shadow,chase,speed
The Weaver's Dusk | purple and gold bands crossing like cloth woven across the whole sky | dusk,thread,sky
The Melting Clock Tower | a tall thin tower with a bowed top dripping pale yellow | time,melt,funny
Quiet Carnival | bright striped tents and a round wheel shape standing silent under snow | snow,crowd,quiet
Pebble Planet | a small round grey-brown world with one green sprout and a ring of dust | seed,planet,small
Sail of Letters | a pale sail made from many overlapping tiny scraps of paper catching a gold wind | boat,paper,wind
The Last Window | one lit window high in a very tall dark tower against a starry sky | night,window,lonely
Rope Bridge of Sunbeams | slanting golden beams crossing a green gorge like rope planks | bridge,light,courage
Mushroom Council | a ring of round red and cream caps leaning toward each other in a dark wood | forest,secret,crowd
The Turning Tide of Ink | black and white swirls flowing in opposite directions across a blue page | ink,sea,change
Sleepwalking Lamp | a tall lamp-post shape walking on long legs over a field of dark flowers | lamp,sleep,funny
Puddle Sky | a dark pavement with a bright puddle holding a whole golden sunset | mirror,rain,dusk
The Honest Mask | a plain white oval with a tiny crack letting warm light out | mask,truth,light
Mountain of Spoons | a heap of silver curved shapes piled into a peak under a pale moon | mountain,moon,many
Fisher of Clouds | a thin line cast from a small boat up into a pink cloud | boat,cloud,patience
The Third Door | three doors in a row: one open and bright, one shut, one half in shadow | door,choice,mystery
Sparrow Constellation | tiny dark birds arranged so they make the pattern of a star chart | birds,stars,pattern
Honey Glacier | a slow wide river of amber sliding between white cliffs | ice,sweet,slow
The Weight of a Secret | a small closed box shape pressing a thick bent bar deep into a dark green lawn | secret,weight,heavy
Teacup Tempest | a tiny sea with high waves inside a cup, spilling blue onto a saucer | storm,tea,small
Fire Under the Ice | warm orange glow trapped beneath a thick pale blue layer | fire,ice,hidden
Skyward Garden | floating islands of grass and flowers tied together with thin lines of light | garden,sky,dream
Bell of the Valley | a round bronze bell hanging between two green hills with rings of sound | bell,valley,sound
Octopus Library | many curling arms holding open books in a deep blue room | sea,books,knowledge
Breath on Glass | a pale window with a soft cloud of fog and a single drawn dot | window,quiet,cold
The Parade of Umbrellas | a crowd of bright round umbrellas seen from above on a wet grey street | rain,crowd,colour
Thorn Crown Sunset | black spiky branches framing a huge red sun | sun,danger,dusk
The Night Bus Home | a long lit rectangle moving through a dark blue street with sleepy shapes inside | night,home,journey
Clay Moon | a round lumpy grey-pink moon with thumbprints in its surface | moon,soft,small
Paper Wasp Palace | a layered grey and cream nest shape glowing at dusk among branches | insect,home,tree
The Tide Table | a long table laid with blue waves instead of food, with chairs on the shore | sea,table,calm
Sunlit Maze | tall green walls with a bright path of light winding toward the middle | maze,light,journey
The Cartwheel of Colours | a spinning wheel of every colour smearing across a dark ground | colour,motion,joy
The Sleepy Volcano | a round dark hill breathing a thin ribbon of pink smoke | fire,sleep,hills
Silver Hour | a plain where everything, grass, hills and clouds, is in shining grey and white | morning,quiet,silver
The Lamp Keeper | a small pool of light tending a row of dim lamps | lamp,guide,night
Treasure of Pebbles | a chest overflowing with ordinary round stones painted in gold light | gold,small,treasure
The Open Hand of Wind | five pale streaks spreading out like fingers over a dark sea | wind,hand,sea
Forest of Mirrors | tall trunks each reflecting a different sky | forest,mirror,double
The Stolen Colour | a grey picture with one bright orange shape escaping out of the frame | colour,escape,change
Sundial Garden | a circle of flowers with a long thin shadow pointing between them | time,garden,shadow
`;
  const CARDS = RAW.split("\n").map(l => l.trim()).filter(Boolean).map((l, i) => {
    const [title, scene, tags] = l.split(" | ");
    return { id: "c" + String(i + 1).padStart(3, "0"), title, scene, tags: tags.split(",") };
  });
  return CARDS;
});
