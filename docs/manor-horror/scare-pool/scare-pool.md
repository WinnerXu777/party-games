# Scare Pool: 61 New Room Scares for Midnight Manor (六十一处屋宅异象)

26 December 2026, Antigravity (Round six, B4b). Every scare runs on one phone only, uses only existing `objects.json` parts and `sound.js` primitives (zero new models, textures, sounds, or player text), and avoids every taken scare in `antigravity-task-list-six.md`, `antigravity-answers.md`, `games/toomany/scares.js`, and our 60 task last moments.

**Three best points**

1. **Fresh fears beyond "something turned" or "a drawer opened."** Every room leans on domestic dread: rooms tidying themselves behind your back, offerings vanishing off plates, kneeling cushions indenting beside you, cold stoves glowing warm, and objects mimicking what you just touched.
2. **100% verified against real room `objects.json` and `sound.js`.** Every `at`, `set`, `part`, state, sound, duration, and `soft` fallback is validated by `scare-check.js` with `No faults.`
3. **Every loud scare works muted and has a quiet `soft` version.** None uses approaching footsteps, heartbeats, or trembling lanterns, so no scare ever mimics the real ghost or gives away a converted player.

## 1. Ancestral Hall 祠堂 (8 scares)

- **Where one comes in:** From the east garden bridge through the west moon gate (`court2`, x 30.4, y 1.8), or from the north-east side lane (`lane`, x 47.1–47.7) leading from the Counting House and Grotto.
- **What one looks at:** The offering table (`hall.offeringTable`, steamed buns, oranges, cups, rice bowl), three kneeling cushions (`hall.cushion1..3`), the tiered name tablets (`hall.name1..7`), altar candles and vases (`hall.vaseW/E`), and the side register table (`hall.registerTable`).
- **What one has at one's back:** The open cedar coffin (`hall.coffin`) south of the altar, the paper boy and girl (`hall.paperBoy`, `hall.paperGirl`), the three hanging scrolls (`hall.portraitA/B/C`), and the curtained back passage (`behind`, `hall.curtainW/E`, `hall.lanternE`, `hall.sash`).
- **Unused movable parts tapped here:** `hall.paperHeap1..4` (swept pose), `hall.bun1..2`, `hall.cushion2` (knelt pose), `hall.register` (open/shut) + `hall.inkBrush`, `hall.portraitB` (slashed state), `hall.lanternE` (starts `out`) + `hall.curtainE`, `hall.vaseW` (broken state), `hall.sash` (fallen pose).

### `hall.tidied_paper` — Tidied spirit money 自动扫拢的纸钱 (`quiet`)

- **What happens:** 你背对火盆时，散落一地的纸钱堆悄无声息自己扫拢成整齐几堆。 / While your back is turned near the brazier, scattered heaps of spirit money sweep themselves into neat piles.
- **See & hear:** Four messy heaps of spirit paper near the brazier rustle and stack themselves neatly while your back is turned. When you look round, the floor looks freshly swept.
- **What sets it off:** Area `altar`, within 3.5 m of `hall.paperHeap1`, back turned. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** A room tidying itself while you stand inside means someone is still tending the hall.

### `hall.missing_bun` — One bun missing 少了一只白馒头 (`quiet`)

- **What happens:** 刚转过身，供盘里最顶上那只白馒头悄无声息少了一个。 / The moment you look away from the offering dish, the top steamed bun quietly disappears.
- **See & hear:** A tiny soft rustle brushes the offering table behind you, and the top steamed bun vanishes while the bun below settles slightly. Nothing else on the plate has moved.
- **What sets it off:** Area `altar`, within 3 m of `hall.bun1`, back turned. Lasts 4.0 s; afterwards: `stay`.
- **Why it frightens:** Missing food right beside your elbow makes an unseen diner feel physically present.

### `hall.knelt_beside` — Knelt beside you 身旁塌陷的蒲团 (`quiet`) **[BEST]**

- **What happens:** 正望着拜垫，正中那只蒲团慢悠悠塌陷下去，像有双看不见的膝盖跪在你身旁。 / As you watch, the centre kneeling cushion sinks slowly as if invisible knees settled beside you.
- **See & hear:** Silence falls for a beat, then the middle kneeling cushion sinks slowly under unseen knees with a soft fabric sigh and a quiet exhale beside you. It stays depressed until you leave.
- **What sets it off:** Area `altar`, within 3.5 m of `hall.cushion2`, looking at it. Lasts 6.0 s; afterwards: `stay`.
- **Why it frightens:** Happens directly in front of your eyes without violence—someone is praying right next to you.

### `hall.register_opens` — Open clan register 自行翻开的宗谱 (`alone`)

- **What happens:** 只在你眼里，合着的宗谱册子在背后沙沙翻开，像谁正翻找你的名字。 / On your phone alone, the shut clan register flips open behind you as if checking your name.
- **See & hear:** Behind you, crisp paper turns and the ink brush shifts on the register table; when you look, the clan book lies open—though your friend sees it still shut.
- **What sets it off:** Area `altar`, within 3.5 m of `hall.register`, back turned, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Sparks immediate doubt between friends over whose name was just looked up.

### `hall.slashed_scroll` — Slashed ancestor scroll 只有你看见的破画 (`alone`)

- **What happens:** 你回头再看，墙上那幅完好的先人挂轴竟被人划破，可朋友眼里它完好无损。 / When you turn back, the middle ancestor scroll hangs slashed open—though your friend still sees it whole.
- **See & hear:** Dry silk rips quietly behind your shoulder as your lantern dips; turning back, the middle hanging portrait hangs torn while your friend sees it untouched.
- **What sets it off:** Area `court2`, within 4 m of `hall.portraitB`, back turned, with a friend in the room. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Personal hostility aimed at one player alone without proving anyone is converted.

### `hall.dead_lantern_lights` — Polite passage light 自行亮起的东灯 (`alone`) **[WEAKEST]**

- **What happens:** 熄着的东灯笼自己亮起微光，后廊帷幔客气地撩开一角等你往里走。 / The unlit east lantern glows faintly on its own while the passage curtain ties itself back politely.
- **See & hear:** With a soft wick puff, the unlit east lantern glows and the passage curtain ties itself open for four seconds before going dark again. Slightly gentler than the others because it resets (`home`).
- **What sets it off:** Area `behind`, within 4 m of `hall.lanternE`, looking at it. Lasts 6.5 s; afterwards: `home`.
- **Why it frightens:** The house politely opening a dark passage makes you dread stepping through.

### `hall.vase_shatters` — Shattered altar vase 炸碎的供瓶 (`loud`)

- **What happens:** 供桌西侧瓷瓶在你身后哗啦炸碎，枯枝散落满台。 / Behind you, the west altar vase shatters violently and its dry branches drop across the table.
- **See & hear:** After a brief hush, the west porcelain vase explodes into shards behind you with a sharp fright sting as your lantern dips. The dry branches collapse flat across the altar.
- **What sets it off:** Area `altar`, within 3.5 m of `hall.vaseW`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Breaks the sacred stillness of the altar right at your back.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the vase visibly breaks into shards and the branches drop. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry crack (`clap`), gentler lantern dip, and the vase breaks quietly.

### `hall.sash_drops` — Fallen beam sash 坠落的素白供幡 (`loud`)

- **What happens:** 头顶横梁上的素白供幡猛地挣脱垂落，啪地摔平在你身前石板上。 / Overhead behind the altar, the ceremonial beam sash tears loose and whips flat onto the stone ahead.
- **See & hear:** Looking behind the altar screen, the overhead ceremonial cloth tears free and slaps flat onto the stone ahead of your feet with a loud snap and fright sting. It lies flat across the tiles—never hanging like a person.
- **What sets it off:** Area `behind`, within 4 m of `hall.sash`, looking at it. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Sudden vertical drop right inside your field of view in a narrow back passage.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the white beam cloth visibly drops flat onto the stone floor. · *Shocks off (`soft`):* No `clap` or `fright`; the sash eases down with a quiet fabric rustle and a gentle lantern dip.

## 2. Counting House 账房 (8 scares)

- **Where one comes in:** From the Ancestral Hall's north-east side lane through the south counter entrance (`counter`, x 47.1, y 9.6).
- **What one looks at:** The head clerk's desk (`counting.head_desk`, `counting.seal_paste_box`, `counting.house_seal`, `counting.tea_cup`), the long clerks' table with seven stools (`counting.stool_1..7`), and past it into the bamboo loft bay (`bamboo`, `counting.loft_ladder`, `counting.loft_hatch`, `counting.strongbox`, `counting.sleeping_mat`, `counting.brazier`).
- **What one has at one's back:** The floor-to-ceiling ledger shelves (`counting.ledger_shelves`), key board (`counting.key_1..7`), cupboard (`counting.cupboard`), scattered loose sheets (`counting.loose_sheet_*`), and the narrow south exit back to the lane.
- **Unused movable parts tapped here:** `counting.seal_paste_box` (slide lid) + `counting.house_seal`, `counting.loose_sheet_1..4` + `counting.fallen_open_book`, `counting.sleeping_mat` (pose 0/1) + `counting.folded_robe`, `counting.strongbox_silver_1..3`, `counting.brazier` (`lit`/`out`) + `counting.bamboo_hat`, `counting.head_chair` (pose 0/1) + `counting.desk_lamp`, `counting.tea_cup` (`broken`), `counting.loft_hatch` (`open`→`shut`).

### `counting.seal_box_opens` — Polite seal paste 自行滑开的印泥盒 (`quiet`)

- **What happens:** 你刚看向账桌，印泥盒盖自己缓缓滑开，旁边宅印轻轻一偏，像等你落印。 / As you look at the head desk, the red paste box slides smoothly open and the house seal tilts toward your hand.
- **See & hear:** With a soft wooden scrape, the red seal-paste lid slides open on its own and the house seal tilts slightly toward your hand. It stays open waiting for you.
- **What sets it off:** Area `counter`, within 3 m of `counting.seal_paste_box`, looking at it. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Polite invitation: the house expects you to sign yourself onto its books.

### `counting.tidied_sheets` — Swept loose sheets 自行收拢的散账页 (`quiet`)

- **What happens:** 你背过身时，地上散落的账页一张张自己收进桌底，像伙计刚收拾干净。 / Behind your back, scattered loose ledger sheets gather themselves neatly out of sight as if a clerk tidied the floor.
- **See & hear:** Crisp paper rustles behind you as four scattered floor sheets vanish and the fallen open book nudges neatly straight. The cluttered aisle suddenly looks tidy.
- **What sets it off:** Area `clerks`, within 3.5 m of `counting.fallen_open_book`, back turned. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** An unseen clerk cleaning up behind your boots makes the room feel occupied.

### `counting.unrolled_mat` — Unrolled mat, missing robe 铺开的草席与不见的长衫 (`quiet`) **[BEST]**

- **What happens:** 你背对后间时，草席自己铺开，叠好的长衫却不见了，像守夜伙计刚起身穿走。 / Behind you near the loft, the clerk's sleeping mat unrolls itself and the neatly folded robe vanishes.
- **See & hear:** Cloth rustles behind you near the loft; when you turn, the clerk's sleeping mat lies unrolled and the folded robe beside it is gone. Someone just got up and dressed.
- **What sets it off:** Area `bamboo`, within 3.5 m of `counting.sleeping_mat`, back turned. Lasts 6.0 s; afterwards: `stay`.
- **Why it frightens:** Combines "somebody was just here" with "something is missing" using zero gore and pure domestic chill.

### `counting.silver_missing` — Vanished strongbox silver 凭空不见的三锭银 (`alone`)

- **What happens:** 只在你眼里，银箱里的三锭银子悄声不见了，可朋友走近看时银子仍摆在原处。 / On your phone alone, all three silver ingots vanish with a faint clink while your friend still sees them gleaming.
- **See & hear:** Three tiny faint silver clinks sound behind you, and all three ingots disappear from the strongbox—yet your friend standing beside you still sees every ingot sitting there.
- **What sets it off:** Area `bamboo`, within 3.5 m of `counting.strongbox_silver_1`, back turned, with a friend in the room. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Stirs instant suspicion between friends without proving who is converted.

### `counting.warm_brazier` — Warm brazier and bamboo hat 暗红炭盆与轻抬斗笠 (`alone`)

- **What happens:** 熄透的炭盆只在你眼里泛起暗红余温，旁边竹斗笠轻轻抬起一指又落下。 / Only to your eyes, the cold brazier glows faintly warm while the bamboo hat beside it lifts a hair and settles.
- **See & hear:** A soft sigh of air wakes red embers inside the dead brazier while the wide bamboo hat beside it lifts a finger's width and settles back down before the embers die.
- **What sets it off:** Area `bamboo`, within 3.5 m of `counting.brazier`, looking at it. Lasts 6.5 s; afterwards: `home`.
- **Why it frightens:** Hints at the wide-hatted guest warming cold hands right across the brazier from you.

### `counting.head_chair_turns` — Head clerk stands up 掌柜起身推椅 (`alone`) **[WEAKEST]**

- **What happens:** 只在你眼里，大掌柜太师椅在背后缓缓退开，台灯闪亮一瞬又熄灭。 / Only on your phone, the head clerk's chair pushes back behind you as the desk lamp flashes once and dies.
- **See & hear:** Behind your back the head chair scrapes into its pushed-out pose and the desk lamp blinks lit for a second before dying, visible only on your phone. Slightly softer because chair-shifts feel familiar from the living room.
- **What sets it off:** Area `clerks`, within 3.5 m of `counting.head_chair`, back turned, with a friend in the room. Lasts 6.0 s; afterwards: `stay`.
- **Why it frightens:** Makes you feel an invisible head clerk just rose from his desk to watch your back.

### `counting.teacup_shatters` — Shattered clerk's teacup 炸裂的账房茶杯 (`loud`)

- **What happens:** 账桌上的茶杯在你身后啪地炸成碎瓷，灯火骤暗。 / Behind you on the head desk, the porcelain teacup bursts suddenly into shards as your lantern dips.
- **See & hear:** Dead silence drops for a beat, then the porcelain cup on the head desk bursts into shards behind your shoulder with a sharp fright sting as your lantern shrinks.
- **What sets it off:** Area `counter`, within 3 m of `counting.tea_cup`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Violent punctuation in a hushed room of paper and wood.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the intact cup visibly breaks into ceramic shards on the desk. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry porcelain `clap` and gentler lantern dip leave the cup broken.

### `counting.loft_hatch_slams` — Slammed loft hatch 轰然拍死的阁楼暗门 (`loud`)

- **What happens:** 你刚抬头看阁楼梯，敞着的顶棚暗门轰然从上头拍死。 / As you look toward the loft ladder, the open ceiling hatch slams violently shut from above.
- **See & hear:** Looking toward the ladder, the open ceiling hatch creaks briefly and slams violently shut from above with a heavy blow and fright sting, plunging your lantern dim.
- **What sets it off:** Area `bamboo`, within 4 m of `counting.loft_hatch`, looking at it. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Something just pulled the attic lid shut from the inside—trapping whatever is up there with you below.
- **Muted / Shocks off:** *Muted:* The open ceiling hatch visibly slams shut overhead while your lantern drops dim. · *Shocks off (`soft`):* No heavy `knock` or `fright`; a quiet wooden `lid` sound closes the hatch slowly with a soft lantern dip.

## 3. Rockery Grotto 假山洞 (8 scares)

- **Where one comes in:** From the Ancestral Hall's east lane into `forecourt` (x 48.3, y 8.5), or up the stone stair from the Apothecary (x 49.7, y 10.5).
- **What one looks at:** The black underground cave pond (`cave`) with its moored boat (`grotto.boat`, `grotto.hat`, `grotto.riverLamp1..6`), the stone Go table (`grotto.table`, `grotto.goBoard`, `grotto.mask`), the blank tablet (`grotto.tablet`), and down the narrow rock `passage` to the stone chimes (`grotto.chime1..5`, `grotto.mallet`) and hidden `dressing` alcove (`grotto.mirror`, `grotto.makeupBox`, `grotto.script`, `grotto.robe`).
- **What one has at one's back:** The damp rock walls with unlit lamps (`grotto.lamp1..8`), the deep dark `cleft`, trailing roots, and the black pond water behind your heels.
- **Unused movable parts tapped here:** `grotto.makeupBox` (`open`→`shut`) + `grotto.brush`, `grotto.hat` + `grotto.boatSeat`, `grotto.script` + `grotto.trayRouge`, `grotto.riverLamp1..6` (`lit`/`out`), `grotto.mallet`, `grotto.robe.sleeveLeft`, `grotto.mask` (`broken`), `grotto.mirror` (`broken`).

### `grotto.makeup_box_shuts` — Makeup box closes 合上的脂粉盒 (`quiet`)

- **What happens:** 你刚背对暗间妆台，敞着的脂粉盒盖轻轻合上，画眉笔也没了踪影。 / The moment you turn away in the hidden dressing alcove, the open makeup box closes neatly and the paint brush disappears.
- **See & hear:** Behind your back in the hidden dressing room, the open lacquer makeup box snaps neatly shut and the eyebrow brush disappears from the table. Somebody just finished putting on a face.
- **What sets it off:** Area `dressing`, within 3 m of `grotto.makeupBox`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Intimate sign that the alcove was occupied only a heartbeat before you walked in.

### `grotto.boat_hat_gone` — Missing boatman's hat 不见的竹斗笠 (`quiet`) **[BEST]**

- **What happens:** 背过身再看暗河小船，船舱里那顶竹斗笠凭空不见了，船板轻轻一沉。 / When you look back at the cave boat, the wide bamboo hat inside has vanished and the seat plank settles softly.
- **See & hear:** A soft dry rustle and faint wood creak sound from the dark cave pond; turning back, the wide bamboo hat that lay in the boat is gone while the boat seat settles slightly.
- **What sets it off:** Area `cave`, within 4 m of `grotto.hat`, back turned. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Uses the iconic wide bamboo hat without showing a single figure—where did the hat go?

### `grotto.tidied_script` — Script offered to you 推到手边的戏本 (`quiet`)

- **What happens:** 你盯着妆台时，旧戏本自己往你手边滑近两寸，胭脂碟排得整整齐齐。 / As you look at the dressing table, the opera script glides two inches closer while the rouge dish aligns neatly beside it.
- **See & hear:** As you look at the dressing table, the yellowed script glides two inches closer to your hand and the rouge dish taps into line beside it. Everything waits politely for you to read your part.
- **What sets it off:** Area `dressing`, within 2.8 m of `grotto.script`, looking at it. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Polite hospitality from an unseen stagehand inside a secret cave room.

### `grotto.river_lamps_chain` — Six river lamps light up 依次点亮的六盏河灯 (`alone`)

- **What happens:** 只在你眼里，暗河上六盏河灯顺着水流一盏接一盏自己亮起，又齐齐熄灭。 / Only on your phone, all six dark river lamps ignite one after another across the cave water, then snuff out together.
- **See & hear:** With two soft wick puffs, all six unlit river lamps ignite one by one across the black cave pond leading toward the dark cleft, then snuff out together—while your friend sees only dark water.
- **What sets it off:** Area `cave`, within 5 m of `grotto.riverLamp1`, looking at it, with a friend in the room. Lasts 7.0 s; afterwards: `home`.
- **Why it frightens:** Eerie beauty that makes two friends standing side by side argue over whether the water just lit up.

### `grotto.mallet_missing` — Stolen chime mallet 背后不见的磬槌 (`alone`)

- **What happens:** 只在你眼里，石磬架旁的木槌悄声不见了，像有人就在你背后拿在了手里。 / On your phone alone, the stone-chime mallet vanishes behind you with a faint tap—while your friend still sees it lying there.
- **See & hear:** A soft wood click sounds right behind your shoulder in the narrow chime passage, and the wooden striker vanishes from the rack—yet your friend still sees it sitting there.
- **What sets it off:** Area `passage`, within 3.5 m of `grotto.mallet`, back turned, with a friend in the room. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** If the mallet is gone right behind your neck, someone is holding it.

### `grotto.robe_sleeve_reaches` — Reaching silk sleeve 抬起的旧戏袍袖 (`alone`) **[WEAKEST]**

- **What happens:** 狭窄暗间里，挂着的旧戏袍左袖悄悄朝你肩头抬起，回头便定在半空。 / In the narrow alcove, the left sleeve of the hanging robe lifts quietly toward your shoulder and freezes when you turn.
- **See & hear:** Dry silk stirs right behind your collar in the tight dressing alcove; turning round, the hanging robe's left sleeve sits raised slightly toward you. Slightly softer because sleeve movement echoes backstage.
- **What sets it off:** Area `dressing`, within 2.8 m of `grotto.robe`, back turned. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Claustrophobic proximity in the smallest alcove in the manor.

### `grotto.mask_shatters` — Shattered opera mask 炸裂的白面具 (`loud`)

- **What happens:** 石棋桌旁的白戏面具在你身后啪地裂成五瓣，寒声回荡洞壁。 / Behind you beside the stone Go table, the white opera mask bursts loudly into five jagged pieces.
- **See & hear:** After a sudden hush, the actor's white mask beside the Go table explodes into five sharp shards behind your back with a fright sting as your lantern dips.
- **What sets it off:** Area `cave`, within 3.5 m of `grotto.mask`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** The nameless face breaking behind you reverberates through the stone cave.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the intact white mask visibly breaks into five shards beside the board. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry crack (`clap`), gentler lantern dip, and the mask lies broken.

### `grotto.mirror_cracks` — Splitting alcove mirror 眼前崩裂的暗镜 (`loud`)

- **What happens:** 你正照向暗间妆镜，镜面猛地在眼前崩成七块碎裂。 / As you gaze at the dressing alcove mirror, its face splits violently into seven shards right before your eyes.
- **See & hear:** Looking into the dressing alcove mirror, a sudden hush breaks into violent glass shattering and a fright sting as the face splits into seven jagged pieces right before your eyes.
- **What sets it off:** Area `dressing`, within 2.8 m of `grotto.mirror`, looking at it. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Happens directly in front of your face in a dead-end room where you cannot step back.
- **Muted / Shocks off:** *Muted:* Your lantern drops dim as the mirror face visibly fractures into seven jagged pieces right in front of you. · *Shocks off (`soft`):* No `shatter` or `fright`; one crisp crack (`clap`) and gentle lantern dip while the glass breaks.

## 4. Stage Cellar 台下地窖 (8 scares)

- **Where one comes in:** Down the wooden ladder from the Opera Stage trapdoor (`cellar.trapdoor`, x 0, y 67.2), arriving facing north into the tight cellar (`under`).
- **What one looks at:** The work table (`cellar.work_table`, `cellar.old_puppet`, `cellar.paint_jar`, `cellar.cracked_mirror`), the person-tall trunk (`cellar.trunk_tall`) to the east, the pond sluice valve (`cellar.pond_valve`, `cellar.valve_key`) to the west, and the brick arch door (`cellar.arch_door`) ahead.
- **What one has at one's back:** The ladder ledge (`cellar.stair_ledge`), floor sump grate (`cellar.sump_grate`), hat and puppet crates (`cellar.crate_hats`, `cellar.crate_puppets`), floor brazier (`cellar.floor_brazier`), backdrop roll (`cellar.backdrop_roll`), and loose wall brick (`cellar.loose_brick`).
- **Unused movable parts tapped here:** `cellar.valve_key` + `cellar.pond_valve.board`, `cellar.floor_brazier` (`lit`/`out`) + `cellar.backdrop_roll`, `cellar.crate_hats` (`open`), `cellar.loose_brick` (`open`), `cellar.cracked_mirror` (`broken`), `cellar.sconce_w`/`sconce_e`/`stage_lamp` (`lit`/`out`), `cellar.paint_jar` (`broken`), `cellar.sump_grate` (`open`/`shut`).

### `cellar.valve_key_missing` — Missing iron valve key 不见的水闸铁匙 (`quiet`)

- **What happens:** 你刚转开眼，水闸旁的铁钥匙悄声不见了，闸板轻轻下沉半寸。 / The moment you turn away from the pond valve, the heavy iron key vanishes and the sluice board sinks slightly.
- **See & hear:** A tiny metallic clink sounds behind you by the pond sluice, and the heavy iron valve key vanishes while the wooden sluice board sinks slightly. Someone down here just took the tool.
- **What sets it off:** Area `under`, within 3.5 m of `cellar.valve_key`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** A missing heavy tool in a dark dead-end cellar makes you look immediately at every shadow.

### `cellar.warm_brazier` — Warm cellar brazier 泛红的地窖炭盆 (`quiet`)

- **What happens:** 地窖冷炭盆自己亮起微弱红火，旁边旧幕布卷悄悄滚开一截，炭火随即熄灭。 / The cold cellar brazier glows briefly warm while the rolled backdrop eases sideways, then the embers die back dead.
- **See & hear:** With a soft puff of air, faint red embers glow inside the cold cellar brazier and the rolled stage backdrop eases sideways before the fire dies back out.
- **What sets it off:** Area `under`, within 3.5 m of `cellar.floor_brazier`, looking at it. Lasts 6.5 s; afterwards: `home`.
- **Why it frightens:** Someone has been keeping warm directly beneath the stage boards where nobody should live.

### `cellar.hat_crate_peeks` — Cracked hat crate 掀开一条缝的戏帽箱 (`quiet`)

- **What happens:** 你背对戏帽箱时，箱盖悄悄掀开一条缝，像里头正偷看你的背影。 / Behind your back, the lid of the costume hat crate eases open a quiet crack and holds still.
- **See & hear:** Behind you, the wooden lid of the costume hat crate eases slowly open with a quiet creak and stops dead when you turn. Nothing climbs out—it simply stays open waiting.
- **What sets it off:** Area `under`, within 3 m of `cellar.crate_hats`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** In a room this narrow, an open crate behind your knees feels like something peeking out.

### `cellar.loose_brick_pushed` — Brick pushed from inside 从墙里顶出的松砖 (`alone`) **[BEST]**

- **What happens:** 只在你眼里，墙角那块松砖被人从砖墙里头慢慢顶了出来，可朋友看着墙面严严实实。 / Only on your phone, the loose brick in the cellar wall slides slowly outward as if pushed from inside the masonry.
- **See & hear:** As you look toward the masonry, the loose brick slides slowly outward with a gritty stone scrape followed by one quiet breath—yet your friend sees a solid, flat wall.
- **What sets it off:** Area `under`, within 3 m of `cellar.loose_brick`, looking at it, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Pure claustrophobia: something is inside the solid foundation wall watching through a one-brick hole.

### `cellar.mirror_splits_alone` — Broken prop mirror 独自裂开的旧镜 (`alone`)

- **What happens:** 你背对台下裂镜时只听一声脆响，回头镜面已彻底碎裂，朋友眼里却照旧完整。 / Behind you, a single sharp crack leaves the cellar mirror shattered—though your friend still sees it whole.
- **See & hear:** One crisp crack sounds behind your back as your flame dips briefly; turning round, the cellar's prop mirror lies shattered into pieces, though your friend still sees it intact.
- **What sets it off:** Area `under`, within 3.5 m of `cellar.cracked_mirror`, back turned, with a friend in the room. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** Quiet, targeted omen that splits what two players in the same tiny room believe.

### `cellar.sconces_answer` — Cellar lamps light toward the arch 依次亮起的壁灯 (`alone`) **[WEAKEST]**

- **What happens:** 墙上两盏熄了的油灯盏与台灯依次闪亮，照见暗拱门后又齐齐灭掉。 / Both dead wall sconces and the stage lamp blink lit in sequence toward the arch door, then drop you back to dark.
- **See & hear:** The west sconce, east sconce, and old stage lamp blink on one by one leading your eyes toward the shut brick arch door, then puff out together. Milder than the physical scares here.
- **What sets it off:** Area `under`, within 4 m of `cellar.sconce_w`, looking at it. Lasts 6.5 s; afterwards: `home`.
- **Why it frightens:** Briefly reveals the cramped dark room and then takes the light away again.

### `cellar.paint_jar_shatters` — Shattered paint jar 炸裂的颜料陶罐 (`loud`)

- **What happens:** 道具桌上的颜料陶罐在你身后猛地炸碎，灯火骤沉。 / Behind you on the prop table, the ceramic paint jar shatters suddenly with a sharp sting as your flame drops.
- **See & hear:** Silence drops for a heartbeat, then the ceramic paint jar on the prop table explodes behind you with a fright sting as your lantern dips sharply.
- **What sets it off:** Area `under`, within 3 m of `cellar.paint_jar`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Violent sound echoing inside a low stone ceiling right behind your shoulder.
- **Muted / Shocks off:** *Muted:* Your lantern dips low as the paint jar visibly breaks into ceramic shards on the work table. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, softer lantern dip, and the jar lies broken.

### `cellar.sump_grate_slams` — Slamming floor sump grate 翻起拍落的铁地漏 (`loud`)

- **What happens:** 脚跟后的铁地漏猛地翻起又重重拍回石面，像暗水里有什么刚钻出来。 / Right behind your heels, the iron floor sump grate flips upward and slams back down onto the stone.
- **See & hear:** Behind your heels, the heavy iron floor grate creaks open and slams violently back onto stone with a metallic boom and fright sting as your light shrinks.
- **What sets it off:** Area `under`, within 3.5 m of `cellar.sump_grate`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Something just pushed the floor drain open right under your boots and shut it behind itself.
- **Muted / Shocks off:** *Muted:* The iron floor grate visibly flips up and slams back shut behind your path while your lantern drops dim. · *Shocks off (`soft`):* No metallic boom or `fright`; the grate creaks slowly ajar and stays open with a gentle lantern dip.

## 5. Apothecary 药房 (8 scares)

- **Where one comes in:** Down the recessed stone stair (`steps`, x 49.7, y 10.8) from the Rockery Grotto forecourt into the underground medicine room (`medicine`).
- **What one looks at:** The tall herb-drawer cabinet (`apothecary.cabinet`), front counter (`apothecary.counter`, `apothecary.prescription_book`, `apothecary.cups.cup1..6`, `apothecary.scale`), the silver poison needle (`apothecary.silver_needle`), the bronze acupuncture figure (`apothecary.bronze_figure`, `needle1..3`), and the herb stove (`apothecary.stove.fire`, `pot`, `cauldron`).
- **What one has at one's back:** The recessed stair and bolted lane door (`apothecary.lane_door`, `innerBolt1`), the large water jar (`apothecary.water_jar`), inner curtain (`apothecary.curtain`), iron herb grinder (`apothecary.mortar.wheel`), shelves of wrapped packets (`apothecary.shelf.packet1..3`), and the barred tunnel door (`apothecary.tunnel_door`).
- **Unused movable parts tapped here:** `apothecary.silver_needle` (`0`→`1` black), `apothecary.shelf.packet1` + `apothecary.scale`, `apothecary.stove.fire` (`lit`/`out`) + `apothecary.stove.pot` (`open`/`shut`), `apothecary.prescription_book` (`open`) + `apothecary.mortar.wheel` (`1`), `apothecary.bronze_figure.needle1..3`, `apothecary.lane_door.innerBolt1`, `apothecary.cups.cup2` (`broken`), `apothecary.water_jar` (`open`/`shut`) + `apothecary.curtain` (`open`).

### `apothecary.silver_turns_black` — Silver needle blackens 自行发黑的试毒银针 (`quiet`) **[BEST]**

- **What happens:** 你刚望向药柜银针，亮白的针身当着你面悄然变黑，灯火微暗。 / Right as you look at the silver poison needle, its bright shaft turns pitch-black in silence.
- **See & hear:** As you look at the silver poison needle, silence falls, your lantern dips slightly, and the gleaming silver shaft turns pitch-black with a faint sigh of air.
- **What sets it off:** Area `medicine`, within 3 m of `apothecary.silver_needle`, looking at it. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Uses real traditional Chinese folklore—silver turns black in poison—so the player suddenly feels the air around them is lethal.

### `apothecary.missing_packet` — Missing herb packet 少了一服纸包药 (`quiet`)

- **What happens:** 背对药架片刻，架上包好的第一服纸包不见了，铜秤盘轻轻一歪。 / While your back is turned to the herb shelf, the first wrapped packet vanishes and the brass scale dips slightly.
- **See & hear:** Paper rustles behind your back and the brass scale dips with a faint metallic chime; looking round, the first wrapped medicine packet on the shelf is gone.
- **What sets it off:** Area `medicine`, within 3 m of `apothecary.shelf.packet1`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Somebody just weighed and took a dose right behind your shoulder.

### `apothecary.warm_stove_pot` — Simmering cold stove 暗红药灶与轻掀锅盖 (`quiet`)

- **What happens:** 冷药灶自己泛起微弱红炭，砂锅盖轻轻滑开一条缝吐出一口药汽，又归于冰冷。 / The cold herb stove glows faintly warm and the earthenware pot lid slides ajar with a soft hiss before going cold again.
- **See & hear:** With a soft puff, warm coals wake under the dead herb stove and the earthenware pot lid slides ajar to release a hiss of steam before settling back cold.
- **What sets it off:** Area `medicine`, within 3.5 m of `apothecary.stove.fire`, looking at it. Lasts 6.5 s; afterwards: `home`.
- **Why it frightens:** Someone is still brewing medicine in an abandoned underground room.

### `apothecary.book_opens_alone` — Open prescription book 自行翻开的药方簿 (`alone`)

- **What happens:** 只在你眼里，合着的药方簿在背后沙沙翻开，碾药船轮轻轻滚了一格。 / On your phone alone, the shut prescription book flips open behind you while the iron herb grinder wheel rolls once.
- **See & hear:** Crisp pages flip behind you and the iron grinder wheel rolls a notch; turning round, the prescription ledger lies open—yet your friend sees it closed tight.
- **What sets it off:** Area `medicine`, within 3.5 m of `apothecary.prescription_book`, back turned, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Feels as if an unseen physician just opened your personal chart.

### `apothecary.missing_acupuncture` — Pulled bronze-figure needles 凭空拔空的三根针 (`alone`)

- **What happens:** 只在你眼里，铜人身上插着的三根针悄然全拔空了，朋友看去却三根都在。 / Only to your eyes, all three acupuncture needles vanish from the bronze figure with three faint pings while your friend still sees them.
- **See & hear:** Three tiny metallic pings sound behind you, and all three needles disappear from the bronze figure—while your friend still sees every needle stuck in place.
- **What sets it off:** Area `medicine`, within 3 m of `apothecary.bronze_figure.needle1`, back turned, with a friend in the room. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Where did three long needles just go in a dark room behind your neck?

### `apothecary.bolt_slides_alone` — Half-sliding door bolt 滑出半截的门闩 (`alone`) **[WEAKEST]**

- **What happens:** 走下药房石阶时，门后木闩只在你眼里缓缓滑出半截，随即又退回原位。 / On the entrance stair, the inner door bolt slides halfway across as if locking you in, then eases smoothly back open.
- **See & hear:** On the entrance stairs, the wooden inner bolt scrapes halfway shut as if locking you underground, then eases back so the door stays passable. Milder because it resets to avoid blocking the exit.
- **What sets it off:** Area `steps`, within 3 m of `apothecary.lane_door.innerBolt1`, looking at it. Lasts 6.0 s; afterwards: `home`.
- **Why it frightens:** Brief flash of claustrophobia in a subterranean room with only one open stair out.

### `apothecary.cup_shatters` — Shattered medicine cup 炸碎的药碗 (`loud`)

- **What happens:** 柜台上那只药碗在你身后猛地炸碎，灯火骤沉。 / Behind you on the medicine counter, the second herbal cup bursts violently into shards as your lantern shrinks.
- **See & hear:** Silence falls for a beat, then the second medicine cup on the counter bursts violently into shards behind you with a fright sting as your lantern shrinks.
- **What sets it off:** Area `medicine`, within 3 m of `apothecary.cups.cup2`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Sharp ceramic break echoing inside a narrow stone vault.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the intact medicine cup visibly shatters into pieces on the counter. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, gentler lantern dip, and the cup lies broken.

### `apothecary.water_jar_slams` — Slamming water jar and curtain 拍死的水缸盖与撩开的布帘 (`loud`)

- **What happens:** 身后大水缸盖猛地掀开又重重拍死，里间布帘哗地自己撩开。 / Behind your shoulder, the heavy water-jar lid lifts and slams violently shut while the inner curtain snaps open.
- **See & hear:** Behind your back, the heavy wooden water-jar lid lifts and slams shut with a sharp blow and fright sting while the inner curtain snaps open to reveal the dark passage.
- **What sets it off:** Area `medicine`, within 3.5 m of `apothecary.water_jar`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Double surprise: violent slam behind you plus an open curtain exposing a fresh dark corner.
- **Muted / Shocks off:** *Muted:* The water-jar lid visibly flips and slams shut while the inner curtain snaps open as your lantern dims. · *Shocks off (`soft`):* No slam or `fright`; the lid creaks slowly open and the curtain rustles back gently with a mild lantern dip.

## 6. Living Room 大堂 (3 scares)

- **Where one comes in:** From the south veranda through the wide main doors (`living`, y 23.05), or from the north servants' alley behind the back screen, or side doors from Old Master's and Lady's rooms.
- **What one looks at:** The round dinner table with six bowls and melon seeds (`living.table`, `living.stool1..6`), six hanging ancestral portraits (`living.portrait1..6`), and the long side table against the back screen (`living.clock`, `living.vase`, `living.plum`, `living.mirror_stand`).
- **What one has at one's back:** The notched height pillar (`living.pillar_cuts`, `living.height_knife`), armchairs with the footwarmer (`living.footwarmer`), brazier (`living.brazier.coals`), umbrella jar, and the veranda threshold.
- **Unused movable parts tapped here:** `living.footwarmer` (`open`/`shut`) + `living.brazier.coals` (`lit`/`out`), `living.pillar_cuts` (`2`) + `living.height_knife` (`1`), `living.vase` (`broken`) + `living.plum` (`broken`).

### `living.warm_footwarmer` — Warm footwarmer and brazier 回暖的铜脚炉 (`quiet`) **[WEAKEST]**

- **What happens:** 老爷椅下的铜脚炉盖自己滑开一线，冷炭盆泛起暗红余温又悄悄熄灭。 / Under the master's chair, the brass footwarmer lid slides gently open as dead brazier embers glow warm and fade.
- **See & hear:** Under the master's chair, the brass footwarmer lid slides smoothly open while dead coals in the brazier glow warm red with a soft sigh before going cold again. Gentle and atmospheric.
- **What sets it off:** Area `living`, within 3.5 m of `living.footwarmer`, looking at it. Lasts 6.0 s; afterwards: `home`.
- **Why it frightens:** Sudden warmth in a long-abandoned hall makes you feel someone just stood up from the armchair.

### `living.fresh_pillar_cut` — Fresh notch on the height pillar 柱子上新刻的一道痕 (`alone`) **[BEST]**

- **What happens:** 只在你眼里，身后柱子上咯吱新刻了一道齐眉高的刀痕，小刀尖沾着白木屑。 / On your phone alone, a blade scrapes the pillar behind you—leaving a fresh eye-level notch while your friend sees only the old row.
- **See & hear:** Dry wood scrapes right behind your shoulder; turning round, a brand-new height mark stands freshly carved on the pillar and the paring knife shows fresh shavings—yet your friend sees nothing new.
- **What sets it off:** Area `living`, within 3.5 m of `living.pillar_cuts`, back turned, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Something just measured itself against your height while your back was turned.

### `living.vase_shatters` — Shattered plum vase 炸碎的梅花瓷瓶 (`loud`)

- **What happens:** 条案上的梅花瓷瓶在你身后哗啦炸碎，残枝折断。 / Behind you on the side table, the porcelain plum vase shatters violently and its plum branch snaps.
- **See & hear:** Silence falls for a beat, then the side-table porcelain vase bursts into shards behind your back with a fright sting as the plum branch breaks and your lantern shrinks.
- **What sets it off:** Area `living`, within 3.5 m of `living.vase`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Violent ceramic shatter in the heart of the family's dining room.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the side-table vase and plum branch visibly break apart. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, gentler lantern dip, and the vase lies broken.

## 7. Old Master's Bedroom 老爷房 (3 scares)

- **Where one comes in:** From the south veranda (`x 4..9.2, y 23.05`), the side door from the Living Room, or the north door from the servants' alley.
- **What one looks at:** The large canopy bed (`master.bed`) with the bolster disguised under the quilt, the narrow crawl space behind it (`master.mat`, `master.mat_pillow`, `master.peephole`), and the bedside table (`master.spectacles`, `master.spectacle_case`, `master.medicine_bowl`, `master.wax_plug`).
- **What one has at one's back:** The tall eighteen-drawer medicine chest (`master.medicine_chest`), wardrobe (`master.wardrobe`), folding screen (`master.screen`), bedside alarm trip bells (`master.trip_bells`), and three interior door bolts.
- **Unused movable parts tapped here:** `master.mat_pillow` (`hollow`→`full`) + `master.wax_plug`, `master.spectacles` + `master.spectacle_case` (`open`), `master.medicine_bowl` (`broken`) + `master.trip_bells`.

### `master.hiding_pillow_fills` — Hiding pillow puffs back full 窄席枕头悄然弹起 (`quiet`) **[BEST]**

- **What happens:** 床后窄席那只压扁的枕头悄然弹回饱满，旁边蜜蜡耳塞不见了，像藏着的人刚摘掉耳塞起身。 / Behind the bed, the dented mat pillow puffs back full and the beeswax ear plugs vanish—as if whoever hid there just stood up to listen.
- **See & hear:** Cloth rustles quietly behind the bed; when you look, the hollow dent in the hiding-mat pillow has filled smooth and the beeswax ear plugs beside it are gone, followed by one soft exhale.
- **What sets it off:** Area `master`, within 3 m of `master.mat_pillow`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Someone was hiding right behind the bed with their ears plugged—and just got up to listen to you.

### `master.spectacles_boxed` — Missing spectacles 凭空不见的老花镜 (`alone`) **[WEAKEST]**

- **What happens:** 只在你眼里，老花镜凭空不见，眼镜盒啪嗒弹开空着，朋友却看见眼镜还好端端摆在桌上。 / On your phone alone, the master's spectacles vanish and their case snaps open empty—while your friend still sees them on the table.
- **See & hear:** A tiny box hinge clicks behind you; looking back, the master's spectacles are gone and the empty spectacle case lies open—yet your friend still sees the glasses resting on the desk. Quiet and easy to miss unless you know the desk.
- **What sets it off:** Area `master`, within 3 m of `master.spectacles`, back turned, with a friend in the room. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** Subtle domestic theft that only one player sees, hinting the old master is looking closely at them.

### `master.medicine_bowl_shatters` — Shattered bowl and trip bells 炸碎的药碗与惊响绊铃 (`loud`)

- **What happens:** 身后药碗啪地炸碎，床边防人进屋的警戒小铃哗啦乱响。 / Behind you, the medicine bowl shatters violently and the master's bedside trip bells jingle hard.
- **See & hear:** After a beat of silence, the porcelain medicine bowl shatters behind you with a fright sting while the old master's bedside trip bells swing and jingle wildly as your lantern drops low.
- **What sets it off:** Area `master`, within 3.5 m of `master.medicine_bowl`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Triggers the old master's own paranoid alarm system right inside the room with you.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the medicine bowl visibly breaks into shards and the trip bells swing. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, one gentle distant bell chime, and a mild lantern dip.

## 8. Youngest Child's Bedroom 小少爷房 (3 scares)

- **Where one comes in:** From the east end of the south veranda (`x 9.2..14.7, y 23.05`), the side door from Old Master's bedroom, or the north servants' alley.
- **What one looks at:** The small railed bed (`child.bed`), chalk wall drawings (`child.drawing_wall`), rocking horse (`child.rocking_horse`), painted cloth ball (`child.ball`), and the little shadow-puppet table (`child.screen`, `child.puppet_box`, `child.rattle_drum`).
- **What one has at one's back:** The nanny's sleeping mat laid across the threshold (`child.nanny_mat`, `child.nanny_quilt`, `child.nanny_pillow`), the shut toy chest (`child.toy_chest`), kite (`child.kite`), and corner low stool.
- **Unused movable parts tapped here:** `child.ball` (`slide`), `child.nanny_quilt` (`rolled`→`spread`) + `child.nanny_pillow` (`full`→`hollow`), `child.screen` (`broken`) + `child.rattle_drum` (`turn`).

### `child.ball_rolls_to_you` — Ball rolls to your feet 滚到脚边的彩球 (`quiet`) **[BEST]**

- **What happens:** 你刚看向屋地，墙角那只彩球自己慢悠悠滚到你脚边停住，像等着你踢回去。 / As you look across the floor, the painted toy ball rolls slowly to a gentle stop near your boots, waiting to be rolled back.
- **See & hear:** With a soft fabric whisper across the boards, the painted cloth ball rolls smoothly out of the corner and comes to rest right before your boots, followed by hush. Nothing harms the child—someone simply wants a playmate.
- **What sets it off:** Area `child`, within 3.5 m of `child.ball`, looking at it. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** Polite invitation to play in an empty nursery hits harder than any jump scare.

### `child.nanny_bed_indented` — Unrolled nanny mat 门边摊平的奶娘铺盖 (`alone`) **[WEAKEST]**

- **What happens:** 只在你眼里，门边奶娘卷好的铺盖自己摊平，枕心压出个深窝，朋友却见它卷得齐整。 / On your phone alone, the nanny's rolled door mat spreads itself flat with a deep hollow in the pillow—though your friend sees it rolled neat.
- **See & hear:** Cloth rustles across the doorway behind you; turning back, the nanny's neatly rolled quilt lies spread out with a fresh head hollow in the pillow—while your friend still sees it rolled tight. Softer than the rolling ball.
- **What sets it off:** Area `child`, within 3.5 m of `child.nanny_quilt`, back turned, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Feels like someone is quietly lying across your exit watching your ankles.

### `child.screen_rips` — Torn shadow screen and rattle 撕裂的皮影布与拨浪鼓 (`loud`)

- **What happens:** 身后皮影小戏布嗤啦一声裂开，旁边的拨浪鼓跟着猛敲两下。 / Behind you, the little shadow-puppet screen rips loudly open while the rattle drum snaps twice.
- **See & hear:** Silence drops, then the child's cloth puppet screen tears violently open behind you with a fright sting while the wooden rattle drum snaps twice as your flame dips.
- **What sets it off:** Area `child`, within 3.5 m of `child.screen`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Something just broke right through the tiny play-stage behind your back.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the intact shadow screen visibly tears open and the rattle drum flicks twice. · *Shocks off (`soft`):* No loud rip or `fright`; a quiet paper rustle, one light tap on the rattle, and a mild lantern dip.

## 9. Servants' Room 下房 (3 scares)

- **Where one comes in:** From the west end of the south veranda (`x -14.7..-9.3, y 23.05`) or the north door off the servants' alley.
- **What one looks at:** The long shared brick bed (`servants.bed`) divided by its middle curtain (`servants.middle_curtain`), seven quilts and pillows (`servants.bed.quilt1..7`, `pillow1..7`), the six wall pegs (`servants.pegs`, `servants.knife_roll`, aprons, lantern pole), and the low tea table (`servants.teapot`, `servants.dice`).
- **What one has at one's back:** The bedroom bell board (`servants.bell_board`), water vat (`servants.water_vat`), under-bed stove opening (`servants.stove_opening`), stove-god print (`servants.stove_god`), and low cupboard.
- **Unused movable parts tapped here:** `servants.knife_roll` (missing from pegs), `servants.bed.pillow2..4` (`full`→`hollow`), `servants.teapot` (`broken`) + `servants.stove_opening` (`open`).

### `servants.missing_knife_roll` — Missing cook's knife roll 挂钩上不见的厨刀包 (`quiet`) **[BEST]**

- **What happens:** 你刚背对墙上六个木挂钩，厨子那卷厨刀布包悄无声息不见了，只剩一个空钩。 / While your back is turned to the six wall pegs, the cook's canvas knife roll quietly vanishes, leaving an empty peg.
- **See & hear:** Canvas rustles and steel gives one soft scrape behind you; looking at the six pegs, five ordinary tools still hang—only the cook's knife roll is gone.
- **What sets it off:** Area `servants`, within 3.5 m of `servants.knife_roll`, back turned. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** Out of six harmless domestic tools, the one sharp weapon just vanished while your back was turned.

### `servants.six_pillows_dent` — Three pillows sink hollow 依次塌陷的三只枕头 (`alone`) **[WEAKEST]**

- **What happens:** 只在你眼里，长炕上齐齐整整的几只枕头依次压出深头窝，朋友看去却个个饱满。 / On your phone alone, three neat pillows along the long brick bed sink into deep head hollows one by one—yet your friend sees them untouched.
- **See & hear:** Soft cloth sighs along the brick bed behind you; turning round, three plump pillows now bear deep head-hollows—yet your friend sees all six pillows smooth and untouched. Subtle in dim light.
- **What sets it off:** Area `servants`, within 3.5 m of `servants.bed.pillow3`, back turned, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Feels as though the servants quietly lay back down behind your back.

### `servants.teapot_shatters` — Shattered teapot and stove door 炸裂的旧茶壶与弹开灶门 (`loud`)

- **What happens:** 矮桌那把补过的旧茶壶在你身后啪地炸裂，炕底灶门随之猛地弹开。 / Behind you on the low table, the mended teapot shatters violently while the brick-bed stove door snaps open.
- **See & hear:** Silence drops, then the mended teapot explodes into shards behind you with a fright sting as the under-bed stove door snaps open and your lantern dims.
- **What sets it off:** Area `servants`, within 3.5 m of `servants.teapot`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Breaks the cozy domestic detail right as the dark stove opening yawns open behind your heels.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the teapot visibly shatters and the stove door swings open. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, slow stove-door creak, and gentle lantern dip.

## 10. Lady's Bedroom 太太房 (3 scares)

- **Where one comes in:** From the south veranda (`x -9.3..-4, y 23.05`), the side door from the Living Room, or the north servants' alley.
- **What one looks at:** The curtained bed (`lady.bed`, `curtainE/W`, `pillow`, `quilt`, `shoes`), the cloth-covered dressing table (`lady.dressing_table`, `lady.powder_box`, `lady.hairpin`, `lady.jewel_box`), and the small shrine shelf (`lady.shrine_scroll`, `lady.shrine_statue`, `lady.shrine_shelf.candle`).
- **What one has at one's back:** The camphor clothes chest (`lady.chest`), the wall key cupboard (`lady.key_cupboard`, `lady.key_untagged`), the tea tray (`lady.cup1`, `lady.cup2`), folding screen, and door scratches.
- **Unused movable parts tapped here:** `lady.powder_box` (`open`) + `lady.hairpin`, `lady.shrine_scroll` (`1`) + `lady.shrine_statue` (`turn`), `lady.chest` (`open`/`shut`) + `lady.cup1` (`broken`).

### `lady.hairpin_missing` — Open powder box, missing pin 滑开的粉盒与不见的银簪 (`quiet`) **[WEAKEST]**

- **What happens:** 你刚背对妆台，脂粉盒盖自己轻轻滑开，旁边那支弯尖银簪却不见了。 / The moment you turn away from the dressing table, the powder box slides open and the bent silver hairpin disappears.
- **See & hear:** A soft lid slides open behind you followed by one faint silver ping; looking back at the dressing table, the powder box stands open and the bent silver hairpin has vanished. Delicate and easy to miss on a quick pass.
- **What sets it off:** Area `lady`, within 3 m of `lady.hairpin`, back turned. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** Intimate personal trace—and remember the bent pin was used to try the outer bolt.

### `lady.shrine_scroll_changes` — Shrine scroll changes before your eyes 独自换样的香案画轴 (`alone`) **[BEST]**

- **What happens:** 只在你眼里，香案挂画悄无声息换了模样，小神像微微偏过身去，朋友却见画轴照旧。 / On your phone alone, the shrine scroll shifts silently to its other picture while the tiny statue turns away—yet your friend sees nothing changed.
- **See & hear:** Silence drops and your lantern blinks; right as you watch, the shrine hanging scroll switches to its darker version and the tiny statue turns slowly away—yet your friend sees the ordinary shrine.
- **What sets it off:** Area `lady`, within 3.5 m of `lady.shrine_scroll`, looking at it, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Uses a built-in scroll state nobody has used yet, making the player doubt their own eyes.

### `lady.chest_slams_and_cup` — Slamming camphor chest 拍死的樟木衣箱与碎杯 (`loud`)

- **What happens:** 身后樟木衣箱盖猛地掀开又重重拍死，茶盘里那只细瓷杯应声炸裂。 / Behind you, the camphor clothes chest lid flies up and slams shut as a teacup on the tray shatters.
- **See & hear:** After a hush, the heavy camphor clothes chest lid flies up and slams shut behind you with a sharp blow, shattering one teacup on the tray with a fright sting as your lantern shrinks.
- **What sets it off:** Area `lady`, within 3.5 m of `lady.chest`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Breaks the stillness of the quietest, cleanest bedroom in the house.
- **Muted / Shocks off:** *Muted:* The camphor chest lid visibly lifts and slams shut while the teacup breaks on the tray and your lantern drops dim. · *Shocks off (`soft`):* No heavy slam or `fright`; the chest lid eases open slowly with a quiet `lid` sound and a tiny ceramic `clap`.

## 11. Backstage, Stage & Courtyard 戏台与前院 (3 scares)

- **Where one comes in:** From the main gate (`gate`, south), the east bridge (`garden`, x 9.9, y 1.8), the house back-yard doors (`x 2.85, y 10.75`), or up the cellar trapdoor (`deck`, x 0, y 7.2).
- **What one looks at:** The raised opera stage (`deck`) framed by red curtains (`stage.curtainW/E`), painted six-leaf screen (`stage.screen1..6`), judge's red-draped table (`stage.judge`, `gavel`, `candleW/E`), drums, gong, zither, and empty front-row benches (`front1..5`).
- **What one has at one's back:** The four courtyard guest tables laid with tea and pastries (`tables`, `stage.table1..4`), costume racks and prop chests in both wings (`left`, `right`, `stage.vaseW/E`, `stage.flagsW/E`), and the shut main gate behind you.
- **Unused movable parts tapped here:** `stage.table2.cake1` + `stage.table2.candle1` (`lit`/`out`), `stage.judge.gavel` + `stage.judge.candleW/E` (`lit`/`out`), `stage.vaseE` (`broken`) + `stage.flagsE.flag1..2` (`turn`).

### `stage.cake_missing` — Missing tea pastry 少了一块茶点 (`quiet`) **[WEAKEST]**

- **What happens:** 你刚背对二号院桌，盘里少了一块点心，熄着的桌烛闪亮一瞬便又吹灭。 / While your back is turned to yard table two, a pastry vanishes off the plate and the dead table candle blinks lit and out.
- **See & hear:** Behind your back at yard table two, one pastry disappears from the plate while the unlit table candle puffs alight for a beat and is blown out again. Quiet and subtle across an open courtyard.
- **What sets it off:** Area `tables`, within 3.5 m of `stage.table2.cake1`, back turned. Lasts 5.0 s; afterwards: `stay`.
- **Why it frightens:** A seated guest in the empty courtyard just helped themselves to supper right behind you.

### `stage.gavel_raps_alone` — Judge's gavel raps once 自鸣的惊堂木 (`alone`) **[BEST]**

- **What happens:** 只在你眼里，公案桌两支蜡烛齐齐亮起，惊堂木自己抬起啪地一拍，朋友却见台面全黑。 / On your phone alone, both judge's candles ignite and the wooden gavel lifts and raps once—while your friend sees a dark, still table.
- **See & hear:** Looking at the judge's table backstage, both dead candles catch light and the wooden gavel rises cleanly and strikes the lacquer once before the candles die—yet your friend sees pitch dark and stillness.
- **What sets it off:** Area `deck`, within 3.5 m of `stage.judge.gavel`, looking at it, with a friend in the room. Lasts 6.0 s; afterwards: `home`.
- **Why it frightens:** The stage itself passes judgment on one player alone, fitting the manor's courtroom-opera atmosphere.

### `stage.vase_shatters_deck` — Shattered wing vase and battle flags 炸裂的戏台瓷瓶与甩动靠旗 (`loud`)

- **What happens:** 台后东侧瓷瓶在你身后哗啦炸碎，靠墙的戏台靠旗猛地往前一甩。 / Behind you in the east wing, the tall stage vase bursts into shards while the opera battle flags whip forward.
- **See & hear:** After a hush, the tall porcelain vase in the east backstage wing bursts into shards behind you with a fright sting as the battle flags whip forward and your flame dips.
- **What sets it off:** Area `right`, within 3.5 m of `stage.vaseE`, back turned. Lasts 7.0 s; afterwards: `stay`.
- **Why it frightens:** Sudden backstage violence in the narrow shadowed wing beside the costume racks.
- **Muted / Shocks off:** *Muted:* Your lantern dips sharply as the east wing vase visibly breaks into shards and the battle flags jerk forward. · *Shocks off (`soft`):* No `shatter` or `fright`; a single dry `clap`, gentle flag rustle, and a mild lantern dip.

## 12. Back Yard & Servants' Alley 后院与备弄 (3 scares)

- **Where one comes in:** North out of the Opera Stage back doors (`house.yard.stageDoorE/W`, x 2.85, y 11.05) into `backyard`, up onto `veranda` (y 21.55), or out the rear doors of the five family bedrooms into `alley` (y 29.4–31.8).
- **What one looks at:** The stone well (`house.yard.well`, open east lid `wellLidE`, `winch`), washing pole (`house.yard.pole`), water vat (`house.yard.vat`), chopping axe (`house.yard.axe`), and along the narrow alley four wall oil lamps (`house.alley.lamp1..4`) and dark closets (`house.alley.closetE/W`).
- **What one has at one's back:** The blank back wall of the stage (`house.yard.stageDoorE/W`), the bolted veranda gate (`house.veranda.gate`), and the locked bedroom rear doors lining the cramped alley.
- **Unused movable parts tapped here:** `house.yard.axe` + `house.yard.vat.lid` (`slide`), `house.yard.wellLidE` (`open`→`shut`), `house.alley.lamp2` (`lit`→`broken`) + `house.alley.closetW` (`open`).

### `outside.missing_axe` — Missing chopping axe 柴堆边不见的劈柴斧 (`quiet`) **[BEST]**

- **What happens:** 你刚背对后院柴堆，地上的劈柴斧悄无声息不见了，旁边水缸盖轻轻滑开一线。 / While your back is turned in the back yard, the wood-chopping axe quietly vanishes and the vat lid slides slightly ajar.
- **See & hear:** One soft wood tap and a slow lid scrape sound behind you in the yard; turning round, the chopping axe is gone from the woodpile and the water vat lid sits slightly ajar.
- **What sets it off:** Area `backyard`, within 3.5 m of `house.yard.axe`, back turned. Lasts 4.5 s; afterwards: `stay`.
- **Why it frightens:** Just like the cook's missing knife roll indoors, realizing a sharp tool just vanished behind you spikes pure survival dread.

### `outside.well_lid_closes_alone` — Well lid pulls itself shut 自行合死的半扇井盖 (`alone`)

- **What happens:** 只在你眼里，敞着的东半扇井盖吱呀一声自己从里头合死，朋友却见井口照旧敞开。 / Only on your phone, the open east half of the well cover creaks slowly shut from inside—yet your friend still sees the well open.
- **See & hear:** As you look toward the well, the open east wooden cover creaks steadily downward and settles shut as if pulled from below—yet your friend standing beside you still sees the well half-open.
- **What sets it off:** Area `backyard`, within 4 m of `house.yard.wellLidE`, looking at it, with a friend in the room. Lasts 5.5 s; afterwards: `stay`.
- **Why it frightens:** Reverses the usual horror trope (opening lids): something down in the well wants to hide itself from you.

### `outside.alley_lamp_shatters` — Exploding alley lamp and closet 闪亮炸碎的备弄油灯 (`loud`) **[WEAKEST]**

- **What happens:** 窄暗的备弄里，身后油灯忽地亮了一瞬随即哗啦炸碎，西侧壁橱门悄然弹开。 / Behind you in the narrow alley, the second wall lamp flashes bright and shatters violently as the west closet door swings open.
- **See & hear:** In the cramped servants' alley behind you, the dead wall lamp flares briefly and bursts into shards with a fright sting while the dark west closet door swings open and your lantern dims. Classic loud scare, slightly less eerie than the missing axe.
- **What sets it off:** Area `alley`, within 3.5 m of `house.alley.lamp2`, back turned. Lasts 7.5 s; afterwards: `stay`.
- **Why it frightens:** Tight corridor flash-and-shatter right behind your shoulder where there is no room to sidestep.
- **Muted / Shocks off:** *Muted:* The alley wall lamp visibly flashes and breaks into shards while the west closet door swings open and your lantern drops dim. · *Shocks off (`soft`):* No `flare`, `shatter`, or `fright`; a single dry `clap`, slow closet-door creak, and gentle lantern dip.

## Ten scares to build first (and why)

| # | ID | Room | Kind | Why build first |
| --- | --- | --- | --- | --- |
| 1 | `hall.knelt_beside` | Ancestral Hall | `quiet` | Single-pose swap (`cushion2` → `1`) right in front of the player's eyes—zero violence, huge chill. |
| 2 | `apothecary.silver_turns_black` | Apothecary | `quiet` | One-state swap (`silver_needle` → `1`) rooted in real Chinese poison folklore; makes the room's air feel instantly lethal. |
| 3 | `child.ball_rolls_to_you` | Child's Bedroom | `quiet` | Pure polite invitation to play using a single slide animation, completely respecting the no-hurt-child rule. |
| 4 | `counting.unrolled_mat` | Counting House | `quiet` | Combines 'someone just got up' (`sleeping_mat` → `1`) with 'something is missing' (`folded_robe` hidden) in two lines of cues. |
| 5 | `grotto.boat_hat_gone` | Rockery Grotto | `quiet` | Hides `grotto.hat` and tips the boat seat—invokes the wide-hatted guest without rendering a single extra polygon. |
| 6 | `cellar.loose_brick_pushed` | Stage Cellar | `alone` | Claustrophobic friend-split scare: one brick slides out of solid masonry only on one phone. |
| 7 | `living.fresh_pillar_cut` | Living Room | `alone` | Uses the already-built `pillar_cuts` (`2`) and `height_knife` (`1`) states to measure the player while their back is turned. |
| 8 | `servants.missing_knife_roll` | Servants' Room | `quiet` | One `show: false` cue removes the cook's knife roll from six wall pegs—highest dread-per-byte in the pool. |
| 9 | `stage.gavel_raps_alone` | Stage / Backstage | `alone` | Both judge's candles light and the wooden gavel strikes once on one phone only—iconic Midnight Manor atmosphere. |
| 10 | `counting.loft_hatch_slams` | Counting House | `loud` | Best loud scare in the pool: an open ceiling hatch slams violently from inside the loft overhead, with a clean quiet `soft` fallback. |

## Checked and unsure of

- **Checked:** `node docs/manor-horror/scare-pool/scare-check.js docs/manor-horror/scare-pool/scare-pool.json /tmp/room-objs /tmp/toomany-sound.js /tmp/toomany-tasks.js` reports `No faults.` across all 61 scares: every part ID and state exists in the room's `objects.json`, every sound belongs to the allowed 18-sound list, every duration obeys ≤8 s (quiet/alone) or ≤9 s (loud), and every loud scare defines `soft`.
- **Unsure of:** Real iPhone testing has not run on these sequences yet; if `part` `glow` on flame meshes that lack explicit emissive material hooks needs a lamp toggle (`set` `lit`/`out`) instead, each `glow` cue can be swapped cleanly to `set: ..., to: "lit"` in one line.
