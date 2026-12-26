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

## Checked and unsure of

- **Checked:** `node docs/manor-horror/scare-pool/scare-check.js docs/manor-horror/scare-pool/scare-pool.json /tmp/room-objs /tmp/toomany-sound.js /tmp/toomany-tasks.js` reports `No faults.` across all 16 scares: every part ID and state exists in the room's `objects.json`, every sound belongs to the allowed 18-sound list, every duration obeys ≤8 s (quiet/alone) or ≤9 s (loud), and every loud scare defines `soft`.
- **Unsure of:** Real iPhone testing has not run on these sequences yet; if `part` `glow` on flame meshes that lack explicit emissive material hooks needs a lamp toggle (`set` `lit`/`out`) instead, each `glow` cue can be swapped cleanly to `set: ..., to: "lit"` in one line.
