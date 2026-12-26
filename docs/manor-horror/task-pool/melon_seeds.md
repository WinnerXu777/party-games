# The Missing Melon Seeds (每天少一把的瓜子) — `melon_seeds`

**Three best points**

1. Turns warm domestic humour (`living.melon_tag` — "five-spice seeds, two catties, keep from the little boy") into quiet domestic horror without ever harming the child: the boy is safe and polite, while every adult laughs off his "wide-hat friend" until the sweeping maid stops sweeping under the front bench.
2. Completes 60 distinct `(last.place, last.do)` pairs across all six stories with zero collisions and zero new props (`newThings: {}`).
3. Standout moments: the cook noticing seeds vanished even during the four days the boy lay sick in bed, the eldest son discovering the "echo" cracking seeds did not wait for him to crack first, and the laundress shaking wet, neatly split empty shells back out of dry coat pockets.

## The story

| Part | Chinese | English |
| --- | --- | --- |
| **Question** | 堂屋桌上的瓜子，为什么天天少一把？ | Who took a handful of melon seeds every evening? |
| **First bell** | 大家都怪小少爷嘴馋，可瓜子壳从没在他屋里见过。 | Everyone blamed the boy, though shells never turned up inside. |
| **Midnight** | 搬家那天才扫出来，瓜子壳全堆在前排空凳子底下。 | When they swept to leave, the shells lay under the empty seat. |
| **Answer 1** | 小少爷其实根本不爱嗑瓜子，是每天抓一把带去院里。 | The boy hated melon seeds. He carried a handful outdoors daily. |
| **Answer 2** | 他说前排坐着个戴大帽子的客人，没人给他抓。 | He said a guest in a wide hat sat there alone. |
| **Answer 3** | 奶娘只当小孩胡说，每天晚饭后，还顺手替他多装了一把。 | The nanny thought it a game, and packed him extra each night. |

**New things:** None — uses only existing rooms and places.

## Ten long tasks

| # | ID | Whose | Begin | Hidden | Last moment |
| --- | --- | --- | --- | --- | --- |
| 1 | `little_boy` | 小少爷 / The youngest Shen boy | `drawing` | flute | `front4` (raise) |
| 2 | `nanny` | 照看小少爷的奶娘 / The little boy's nanny | `horse` | shoe | `table3` (still) |
| 3 | `cook` | 灶房老厨子 / The manor cook | `dinner` | — | `table4` (still) |
| 4 | `steward` | 老管家 / The old steward | `tablets` | seal | `chestW` (still) |
| 5 | `sweeping_maid` | 扫院子的粗使丫鬟 / The yard sweeping maid | `alleyLamp` | — | `front5` (raise) |
| 6 | `daughter` | 沈小姐 / Miss Shen, the daughter | `vanity` | comb | `vanity` (stare) |
| 7 | `porter` | 看大门的门房 / The gate porter | `well` | — | `treeSW` (stare) |
| 8 | `eldest_son` | 大少爷 / The eldest son | `screen` | — | `chestE` (raise) |
| 9 | `lady_shen` | 沈太太 / Lady Shen | `portraitE` | — | `dinner` (raise) |
| 10 | `laundress` | 后院洗衣妇 / The manor laundress | `washing` | — | `washing` (back) |

### 1. `little_boy` — 小少爷 (The youngest Shen boy)

- **What they did:** 自己不爱嗑瓜子，却天天抓一把送去前排给大帽客人。 / Carried roasted seeds daily to the empty front seat for a wide-hat guest.
- **Begin:** `drawing`
- **Clue:** 墙上大帽人旁边，画着小小一把瓜子。 / *Chalk lines show a wide hat beside a tiny handful of seeds.*
- **Clue sound:** clap, tiny crisp seed cracking once, every 5 seconds, by the drawing

**Chapter 1:** 他嫌瓜子皮扎嘴从来不嗑，每天傍晚却抓满一把带出屋。 — *He hated biting hard shells, yet scooped a warm handful off the table each dusk.*

1. **[hidden: `flute`]** 他把小竹笛藏在台后当玩伴，替他找出来。 / *He traded his little reed flute backstage to stay out past dusk. Find it.*
2. **`dinner` (raise)** 他垫着脚举灯去够堂屋桌上的五香瓜子碗。 / *On tiptoe he reached for the five-spice bowl by the lamp.*
3. **`well` (stare)** 他先望一眼井口，确认没人看见他鼓鼓的衣兜。 / *He checked the yard well first so nobody saw his full pockets.*

> *Sign:* Two fresh black melon seed shells float neatly side by side on the still well water. *(sound: clap (tiny crisp seed crack), close; move: backyard.well rope shifts lightly)*

**Chapter 2:** 每天天擦黑，前排空凳上总孤零零坐着位戴大帽子的客人。 — *Every dusk a quiet guest in a wide bamboo hat sat alone in the empty front row.*

1. **`curtainW` (back)** 小少爷放下瓜子，乖乖背过身不盯着客人吃。 / *He set the seeds down and turned his back politely to wait.*
2. **`abacus` (strike 3)** 他只给自己留三颗玩，其余全堆在长凳角上。 / *He counted three seeds for himself, and left all the rest on the bench.*
3. **`alleyLamp` (still)** 他在备弄灯下站住，听见暗座里咔嚓咔嚓嗑瓜子。 / *He waited in the alley listening to soft cracking from the dark seats.*
4. **`puppet` (stare)** 客人脸总藏在帽檐下，像极了台下无面皮影。 / *He drew the silent hat-guest on his wall, just like the cellar puppet.*
5. **`rice` (raise)** 他举灯经过祠堂，纳闷大人怎么不请那叔叔吃饭。 / *He asked the hall lamp why grown-ups never gave that uncle a bowl.*

> *Sign:* A dry seed cracks crisply in shadow as two neat hulls land beside the altar rice bowl. *(sound: clap (two crisp dry seed cracks), close; move: hall.rice flame dips briefly)*

**Chapter 3:** 临搬家坐上车时，小少爷回头问：往后谁给前排那位叔叔抓瓜子？ — *When the family fled, the boy asked who would bring seeds to his friend now.*

1. **`figure` (back)** 他背对铜人退出来，手里还攥着最后一把瓜子。 / *He backed past the bronze figure, clutching one last warm handful.*
2. **`gogame` (still)** 临走前他在假山石桌边停脚，留了三颗好瓜子。 / *He laid three whole seeds beside the black stones before leaving.*
3. **`bells` (strike 3)** 他轻摇三下铜铃，权当跟院里的朋友道别。 / *He rang the little bells three times to say goodbye to the yard.*

**Last moment — `front4` (raise):** 举灯照向四号前座。灯火一暗，你膝头边咔嚓嗑开一粒瓜子，两瓣新壳落上长凳。 / *Raise your lantern at front seat four. Your flame dips, a dry seed cracks beside your knee, and two shells drop onto wood.*

- *Seen muted:* Your flame narrows briefly; two freshly split black seed shells drop cleanly onto the lit wood right where nobody sits.
- *Needs:* sound: clap (single sharp dry melon-seed crack 0.4 m away), then two tiny shell taps · move: yard.front4 lantern dips 30%; new: 2 black shells drop on bench
- *Finished:* 搬到新宅子后，小少爷还是习惯在门边留一小把瓜子。 / *Even in the new house, the boy leaves a small handful of seeds by the door.*
- *Unfinished:* 四号前排空凳上，还有位客人等着黄昏那把瓜子。 / *On the fourth front bench, an empty seat is still waiting for dusk.*

### 2. `nanny` — 照看小少爷的奶娘 (The little boy's nanny)

- **What they did:** 只当小少爷过家家，每晚顺手多塞一把瓜子。 / Thought the boy's wide-hat friend was make-believe and packed extra seeds nightly.
- **Begin:** `horse`
- **Clue:** 木马旁飘着五香味，衣兜早空。 / *Roasted spice lingers beside a rocking horse with empty pockets nearby.*
- **Clue sound:** rustle, dry seeds poured into a small pocket, every 5 seconds, by horse

**Chapter 1:** 小少爷说起院里戴大帽子的孤单叔叔，她只笑小孩爱编故事。 — *When the boy spoke of a lonely uncle in a wide hat, she laughed and pinched his cheek.*

1. **[hidden: `shoe`]** 小少爷贪玩把一只小鞋甩在了台后，替她找回。 / *She hunted backstage for the small shoe he kicked off playing. Find it.*
2. **`dinner` (raise)** 每晚饭后她举灯经过堂屋，总顺手替他多装一把。 / *After dinner she scooped an extra handful of five-spice seeds into his pocket.*
3. **`tablets` (stare)** 怪的是孩子屋里从没见过壳，她望了望祠堂。 / *Yet no shells ever lay in his room. She stared in the hall.*

> *Sign:* A dry handful of seeds rattles softly in the dark corridor, then falls utterly quiet. *(sound: rustle (dry seeds poured into cloth pocket); move: living.portraitW shifts slightly)*

**Chapter 2:** 每天他回来兜都空了，笑嘻嘻说叔叔最夸沈家五香瓜子香。 — *Each evening he returned with empty pockets and said the uncle liked five-spice best.*

1. **`washing` (back)** 她在后院背对晾杆挂袄，觉出衣兜凉丝丝的。 / *She hung his coat in the yard, noticing the pocket lining smelled cold.*
2. **`ledgers` (raise)** 管家举灯对账直嘀咕，这个月瓜子钱翻了一倍。 / *The steward complained their melon-seed bill had doubled in one month.*
3. **`sluice` (strike 3)** 她敲三下地窖铁轮驱耗子，以为全叫老鼠搬走了。 / *She tapped the cellar wheel checking for rats that might steal the seeds.*
4. **`vanity` (stare)** 她在太太镜前自责，怕自己惯坏了小少爷嘴馋。 / *She asked Lady Shen's mirror if she had spoiled the child too much.*
5. **`servantBoy` (back)** 搬家那天才扫出前排凳底那堆壳，她背对纸童发呆。 / *Then on packing day she saw the mountain of shells under the front bench.*

> *Sign:* Your lantern dims; a neat little pile of split black shells rests right against the paper boy's feet. *(sound: rustle (dry shells sifting across stone); move: hall.servantBoy turns 4 deg)*

**Chapter 3:** 她这才魂飞魄散：这一个月每晚多装那把瓜子，全喂给了前排空座。 — *She had not been humoring a child's game—she had been feeding the empty row every night.*

1. **`needle` (raise)** 她在药房举灯抖着手，把装瓜子的布袋扔了。 / *Her fingers shook beside the silver needle as she threw out the seed pouch.*
2. **`blank` (stare)** 她盯着无名碑心惊，亏得小少爷天天客客气气。 / *She stared at the blank grotto stone, realizing how polite her boy had been.*
3. **`sleeper` (back)** 她背对老爷门窗发誓，永远不提自己多抓过瓜子。 / *She never told Old Master Shen how many evenings she had packed extra.*

**Last moment — `table3` (still):** 静静站在三号院桌旁。身后响起哗啦一声抓瓜子装兜，两瓣嗑净的空壳轻飘飘落到你鞋尖前。 / *Stand still by table three. Dry seeds pour into an unseen pocket behind you, and two empty hulls drop by your toes.*

- *Seen muted:* A shadow beside your hip lifts smoothly as if tucking seeds into a sleeve; two fresh black shells drop onto the dark stone by your foot.
- *Needs:* sound: rustle (handful of seeds poured 600 ms), then two crisp dry shell taps (clap soft) · move: yard.table3 stool shifts 4 cm
- *Finished:* 往后小少爷出门前，奶娘总要把他两边衣兜翻个底朝天。 / *The nanny checks every corner of the boy's pockets before he steps outside now.*
- *Unfinished:* 三号院桌旁，那多装的一把五香瓜子还在暗处等着。 / *By the third yard table, an extra handful of seeds is still waiting in the dark.*

### 3. `cook` — 灶房老厨子 (The manor cook)

- **What they did:** 连小少爷发烧卧床那几天瓜子照样少，他也没往深处想。 / Blamed the boy for missing seeds even while the boy stayed sick in bed.
- **Begin:** `dinner`
- **Clue:** 黑漆桌六碗旁，飘着新炒五香瓜子香。 / *Five-spice roast drifts over six bowls laid on dark lacquer.*
- **Clue sound:** scrape, dry seeds stirred in iron pan, every 5 seconds, at dinner table

**Chapter 1:** 每隔三天，他就要新炒两斤五香瓜子摆在堂屋桌上。 — *Every third afternoon he roasted two fresh catties of five-spice melon seeds.*

1. **`front1` (raise)** 他举灯过前排还打趣，说小少爷嗑瓜子比大人还快。 / *He joked by the yard benches that the boy ate like a man.*
2. **`drum` (strike 3)** 他轻敲三下鼓边，喊小少爷进屋洗手吃饭。 / *He tapped the drum edge three times calling the boy in to wash.*
3. **`well` (stare)** 他在井边涮炒锅盐水，笑着摇了摇头。 / *He rinsed his roasting salt at the well and shook his head smiling.*

> *Sign:* A thin line of dry salt crystals forms around the well curb, tasting faintly of five-spice. *(sound: rustle, dry pan-roasted seeds shifting; move: backyard.well winch stays still; lantern dims 15%)*

**Chapter 2:** 可小少爷着凉卧床整整四天没出门，桌上瓜子每晚照样少一把。 — *Then the boy caught a cold and stayed in bed four days—yet the bowl still sank each night.*

1. **`horse` (back)** 送白粥进孩子房，小少爷盖着被睡得死沉。 / *Bringing plain rice porridge to the nursery, he saw the boy fast asleep.*
2. **`ledgers` (raise)** 他举灯核厨房水牌，天天实打实少了一大捧。 / *He checked the pantry slate in the counting room: a full bowl gone nightly.*
3. **`alleyLamp` (still)** 他在备弄灯下守了一阵，怀疑是下人偷嘴吃。 / *He stood still in the alley suspecting the servants were sneaking snacks.*
4. **`abacus` (strike 3)** 他气呼呼在算盘上连打三下，怪伙计瞎算账。 / *He argued over the seed count with the clerks, clicking three loud beads.*
5. **`trunk` (back)** 下台拿炭时，他背对立箱瞥见地上一圈瓜子壳。 / *Below stage he saw empty seed shells scattered by the tall trunk.*

> *Sign:* Dry shells crunch once sharply on the dark cellar stone behind your heel. *(sound: clap (crunch of dry shells underfoot behind you); move: cellar.trunk lid stays still; lantern flickers)*

**Chapter 3:** 他懒得细究小少爷卧床时谁抓的瓜子，索性每回多炒半斤。 — *Rather than ask who took them while the boy slept, he just roasted a bigger batch.*

1. **`drawer` (stare)** 他盯着药屉抓了把八角，预备再炒一大锅。 / *He fetched star anise from the apothecary drawer to spice the next pan.*
2. **`chimes` (strike 3)** 敲响三声石磬，暗洞里竟回出三声磕瓜子响。 / *Passing the grotto stones he heard dry cracking echo back three times.*
3. **`servantGirl` (back)** 他背对纸丫鬟退出祠堂，发誓往后再不炒五香瓜子。 / *He backed past the hall paper maid, swearing he would never roast seeds again.*

**Last moment — `table4` (still):** 静静站在四号院桌旁。冷夜里忽飘起五香热气，一只瓷碟自己滑近桌边，啪嗒落满空瓜子壳。 / *Stand still beside yard table four. Warm five-spice drifts in the freezing air as a porcelain saucer scrapes close and fills with empty shells.*

- *Seen muted:* A small white porcelain dish slides two inches across the dark tabletop toward your lantern as empty black shells pile silently inside it.
- *Needs:* sound: scrape (porcelain saucer sliding 500 ms), then quiet shower of dry shells (rustle) · move: yard.table4 saucer slides 5 cm toward player
- *Finished:* 走那天，老厨子把刚炒好的两斤瓜子全丢在冷铁锅里没动。 / *The cook left two full catties of roasted seeds sitting cold in the kitchen wok.*
- *Unfinished:* 四号院桌上，那只白瓷碟还在自己添满空瓜子壳。 / *On the fourth yard table, a saucer is still filling up with empty shells.*

### 4. `steward` — 老管家 (The old steward)

- **What they did:** 写下「别给小少爷」的趣条，却天天照旧添满瓜子碗。 / Wrote a joking note to keep seeds from the boy, yet refilled daily.
- **Begin:** `tablets`
- **Clue:** 黑牌位旁账条轻动，带着五香八角味。 / *A market slip flutters near dark tablets, smelling of star anise.*
- **Clue sound:** rustle, small grocery paper tag, every 5 seconds, by tablets

**Chapter 1:** 他在采买账条上笑着写：五香瓜子二斤，别给小少爷。 — *He wrote on the market tag: five-spice melon seeds, two catties—keep from the little boy.*

1. **[hidden: `seal`]** 他给瓜子采买条盖了小铜印，去台后找出来。 / *He stamped the grocery slip with his small brass seal. Find it backstage.*
2. **`clock` (strike 3)** 每天申时座钟响三下，他就把新炒的瓜子摆上桌。 / *Every afternoon at three chimes he set the fresh bowl beside the clock.*
3. **`front2` (raise)** 他举灯照前排，纳闷院里一向扫得干干净净。 / *He shone his lamp in the yard, pleased how clean the benches looked.*

> *Sign:* A folded yellow market slip slides out from under the second bench, stained dark with oil. *(sound: rustle, crisp grocery tag sliding on stone; move: yard.front2 bench shadow twitches)*

**Chapter 2:** 他故意把瓜子罐锁上账房高架，可第二天早上盖子还是敞着。 — *He locked the melon-seed jar high on the counting shelf—yet by morning the lid sat off.*

1. **`brush` (stare)** 他盯着高架和账笔发愣，六岁小孩怎么够得着。 / *No six-year-old could reach the top shelf beside the clerks' brushes.*
2. **`washing` (back)** 他在后院背对晾杆摇头，不肯信鬼也嗑瓜子。 / *He turned his back on the yard line, unwilling to blame ghosts for snacks.*
3. **`bells` (strike 3)** 他摇铃三下把丫鬟全骂了一顿，怪她们手脚不干净。 / *He rang three times to scold the maids for sneaking five-spice seeds.*
4. **`puppet` (stare)** 下台一看，木桌角整整齐齐码着一小堆空壳。 / *Down in the cellar he stared at empty shells stacked neatly by the table.*
5. **`passageLamp` (still)** 他在暗道灯下僵住，听见黑处有人慢悠悠嗑瓜子。 / *He froze behind the altar hearing somebody crack seeds slowly in the dark.*

> *Sign:* Three crisp seed-cracks echo in a polite rhythm from the empty stage direction. *(sound: clap (3 neat dry cracks, spaced 400 ms apart); move: hall.passageLamp flame dips once)*

**Chapter 3:** 打那以后他再不锁瓜子罐了，心想它肯嗑瓜子，总比找别的强。 — *He left the jar unlocked after that—better it take seeds than look for something else.*

1. **`needle` (raise)** 他去药房举灯挑最好的八角，专炒香瓜子。 / *He checked the apothecary spices by lamp, buying the sweetest star anise.*
2. **`dressing` (back)** 他留了小包瓜子在假山暗镜旁，背身退出来。 / *He backed out of the grotto mirror alcove with a fresh paper packet.*
3. **`treeE` (stare)** 他盯着黑院树影，直到暗处又响起咔嚓声才走。 / *He stared into the dark yard until the slow cracking began again.*

**Last moment — `chestW` (still):** 静静站在西侧戏箱旁。关死的箱盖里头哗啦滚过一把瓜子，接着慢悠悠咔嚓、咔嚓、咔嚓嗑了三颗。 / *Stand still beside the west costume chest. Inside the shut wood, roasted seeds spill softly—then crack one, two, three in slow rhythm.*

- *Seen muted:* The heavy chest lid stays latched tight, yet three tiny black seed husks slip out through the front keyhole onto the floor.
- *Needs:* sound: rustle (seeds inside wood box), then 3 slow crisp cracks (clap soft, 500 ms apart) · move: stage.chestW lid shivers 1 cm
- *Finished:* 老管家那张「别给小少爷」的账条还留在堂屋里。 / *The steward's grocery slip still hangs in the hall: keep from the little boy.*
- *Unfinished:* 西侧戏箱里头，还有人在慢悠悠嗑五香瓜子。 / *Inside the west costume chest, someone is still cracking five-spice seeds.*

### 5. `sweeping_maid` — 扫院子的粗使丫鬟 (The yard sweeping maid)

- **What they did:** 天天从前排空凳底下扫出新瓜子壳，怕惹麻烦全推给耗子。 / Swept fresh shells from under the front bench daily and blamed field mice.
- **Begin:** `alleyLamp`
- **Clue:** 备弄灯边倚着竹帚，卡着黑壳。 / *A bamboo broom rests by a dim wick, stuck with black shells.*
- **Clue sound:** scrape, bamboo broom sweeping dry shells, every 5 seconds, by alley lamp

**Chapter 1:** 每天一早扫院子，前排正中空凳底下总堆着一小撮新瓜子壳。 — *Every dawn she found a neat little cone of cracked shells under the centre front bench.*

1. **`front3` (raise)** 她举灯照三号凳底，每瓣壳都嗑得整整齐齐。 / *She shone her lamp under seat three—every shell was split clean in half.*
2. **`portraitW` (stare)** 她先瞄一眼堂屋画像，确认没人看见簸箕里的壳。 / *She glanced inside the hall to be sure nobody saw her dustpan.*
3. **`curtainE` (back)** 耗子咬壳只会咬成碎渣，她背对戏幕不敢细想。 / *Field mice gnaw shells to dust; she turned away and stayed silent.*

> *Sign:* Behind you, dry broom straws brush across stone once as though someone swept your footprints away. *(sound: scrape (one short bamboo-broom sweep behind player); move: stage.curtainE hem lifts slightly)*

**Chapter 2:** 落大雨那晚满院积水，唯独前排凳底那撮瓜子壳干干爽爽。 — *On rainy nights the yard flooded—yet the shells under seat three stayed bone dry.*

1. **`well` (stare)** 她望着井口发愣，一顶大斗笠正好替人挡雨。 / *She stared down the well, realizing a wide hat keeps rain off dry shells.*
2. **`abacus` (strike 3)** 她去账房敲算盘讨药，硬把这事全赖给野耗子。 / *She begged the clerks for rat poison just to have an excuse.*
3. **`dinner` (raise)** 堂屋里正碰见小少爷举着一把瓜子高高兴兴出门。 / *In the hall she saw the little boy smiling with a fresh handful.*
4. **`trunk` (back)** 台下梯子档上也落着壳，她背对立箱不敢下去。 / *She backed away from the cellar hatch where shells trailed down the ladder.*
5. **`tablets` (stare)** 她在祠堂盯着牌位默祷，只盼老爷早日搬离这宅。 / *She prayed at the hall altar that the family would move before winter deepened.*

> *Sign:* A dry neat mound of black shells forms under the altar table right as your lantern dips. *(sound: rustle (dry shells heaped together), quiet; move: lantern dips 20% for 500 ms)*

**Chapter 3:** 搬家那天她终于没去扫那撮壳，满宅上下这才看清凳底堆成了山。 — *On the day they fled she finally left the heap unswept—and the whole house saw it.*

1. **`figure` (back)** 她把竹扫帚丢在药房门口，背身再没回头。 / *She left her broom by the apothecary and turned away forever.*
2. **`chimes` (strike 3)** 三声石磬清响，像一把瓜子壳哗啦撒落青石。 / *Three stone notes sounded like shells pattering down on dry stone.*
3. **`puppets` (stare)** 她望了眼空孩子房，庆幸小少爷已稳稳上了车。 / *She glanced into the empty nursery, glad the boy was safe in the carriage.*

**Last moment — `front5` (raise):** 举灯照向五号前座。凳底下忽响起竹帚扫地声，一堆新嗑的瓜子壳唰地推到你靴尖前。 / *Raise your lantern over front seat five. Unseen broom straws scrape beneath the wood, pushing a fresh heap of cracked shells against your boots.*

- *Seen muted:* Under your lifted flame, dry black melon-seed shells slide out cleanly from beneath the fifth front bench in a neat sweep up to your toes.
- *Needs:* sound: scrape (crisp bamboo broom sweeping stone 900 ms), then dry shell rustle · move: yard.front5 bench shifts 2 cm; new: shell heap pushes out to boots
- *Finished:* 打那以后，扫院丫鬟见着整整齐齐的瓜子壳，再不赖给耗子了。 / *The sweeping maid never blames field mice when she finds clean shells now.*
- *Unfinished:* 五号前排凳底下，那堆干瓜子壳还在越堆越高。 / *Under the fifth front seat, a dry pile of shells is still growing.*

### 6. `daughter` — 沈小姐 (Miss Shen, the daughter)

- **What they did:** 楼上见弟弟对空凳送瓜子，只当玩闹没说。 / Watched her brother talk to an empty seat from upstairs and smiled without telling.
- **Begin:** `vanity`
- **Clue:** 妆镜旁摆着木梳，小姐曾俯窗望过前院。 / *A wooden comb rests where a sister watched the yard.*
- **Clue sound:** clap, gentle window-rail tap, every 5 seconds, at the vanity

**Chapter 1:** 她趴在二楼绣窗往下瞧，天天看见小弟捧着瓜子走向前排。 — *From her upstairs window she saw her six-year-old brother walk out to the front row.*

1. **[hidden: `comb`]** 她探窗看弟弟时掉了木梳，去台后找出来。 / *She dropped her wooden comb leaning out over the stage roof. Find it.*
2. **`table2` (still)** 她看小弟在院桌旁停脚，客客气气朝空凳鞠躬。 / *She watched him pause by the yard bench, bowing politely to empty air.*
3. **`zither` (strike 3)** 她笑着轻拨三下琴，只当小弟一个人玩得开心。 / *She plucked three soft notes from her room, smiling at his pretend friend.*

> *Sign:* A dry seed shell arcs lightly out of shadow and taps the zither board once. *(sound: clap (tiny shell tap on hollow wood); move: stage.zither hums faintly)*

**Chapter 2:** 有天傍晚她亲眼看见长凳上的瓜子一粒粒少了，可小弟明明站在十步外。 — *One twilight she saw the seeds vanish off the wood—yet her brother stood ten steps back.*

1. **`portraitW` (stare)** 她盯着堂屋画像发懵，怀疑自己绣花绣花了眼。 / *She stared down into the hall, afraid she had imagined moving shadows.*
2. **`ledgers` (raise)** 她举灯问账房来没来亲戚，伙计说院里压根没人。 / *She asked the clerks if an uncle was staying; they swore nobody sat outside.*
3. **`sluice` (strike 3)** 台下水轮哗哗响着雨，凳上那道影却淋不着雨。 / *Rain rattled the cellar sluice while something beneath the brim still sat dry.*
4. **`robesW` (back)** 她背对戏服走回楼上，怕吓着太太便没声张。 / *She turned away from the stage costumes, deciding not to frighten Mother.*
5. **`puppets` (stare)** 她盯见弟弟箱里多出个戴大帽子的皮影，心头一凛。 / *She checked her brother's puppets and found one wearing a wide paper hat.*

> *Sign:* Behind the little screen, a wide-hat silhouette raises a tiny hand to its mouth as if cracking a seed. *(sound: clap (tiny crisp crack behind puppet cloth); move: child.puppets candle glows briefly)*

**Chapter 3:** 往后天一擦黑她就拉小弟回楼上，可堂屋桌上的瓜子还是天天少。 — *She called her brother upstairs every dusk—yet seeds still vanished from the hall.*

1. **`needle` (raise)** 她举灯看着发颤的手指，还是没敢告诉父母。 / *Her embroidery fingers pricked red by the apothecary light; she stayed silent.*
2. **`gogame` (still)** 她在假山石桌边站定，听着空院里细碎的咔嚓声。 / *She waited by the grotto stone board, listening to the empty yard below.*
3. **`doorOut` (strike 3)** 她轻叩三下出将门，小声求那位客人早些回去。 / *She knocked thrice at the stage exit, whispering for the guest to go home.*

**Last moment — `vanity` (stare):** 盯住梳妆镜。你影后头，一顶宽檐大帽朝空矮凳客气一欠身，桌上落了两瓣黑瓜子壳。 / *Stare into the mirror. Behind your reflection, a wide-brimmed hat bows politely beside a small empty stool and leaves two black shells.*

- *Seen muted:* The mirror cloth lifts slightly; in the dark glass a broad hat silhouette inclines toward a small stool before vanishing, leaving two shells on the wood.
- *Needs:* sound: rustle (cloth stir), then two crisp dry shell clicks (clap soft) on lacquer · move: lady.dressing_table.mirror_cloth lifts briefly
- *Finished:* 从那以后，天一擦黑沈小姐再不许小弟独自靠近空窗。 / *Miss Shen never lets her little brother sit near an empty window at dusk.*
- *Unfinished:* 东树干后头，还有人往堂屋方向轻轻弹瓜子壳。 / *Behind the east tree trunk, someone is still tossing empty shells toward the house.*

### 7. `porter` — 看大门的门房 (The gate porter)

- **What they did:** 为了方便小少爷拿瓜子玩，头更前一直留着院门没插闩。 / Left the inner gate unlatched till first bell so the boy could bring seeds.
- **Begin:** `well`
- **Clue:** 湿井沿撒着干瓜子壳，院门闩却没插紧。 / *Dry shells scatter across wet well stone near an unlatched gate.*
- **Clue sound:** creak, unlatched wooden courtyard gate, every 5 seconds, by well

**Chapter 1:** 他疼小少爷，每天天擦黑才肯关院门，方便孩子跑出来玩。 — *Soft-hearted toward the six-year-old, he left the courtyard latch loose until dusk.*

1. **`front1` (raise)** 小少爷笑着捧瓜子跑过前排时，他举灯替他照路。 / *He shone his lamp across the seats when the boy ran past laughing.*
2. **`coffin` (strike 3)** 插外门前他先敲三下祠堂木，照例巡过一遍。 / *He tapped wood thrice checking the hall door before bolting the outer gate.*
3. **`sleeper` (back)** 他觉着高墙深院出不了岔子，背身去喝茶了。 / *He figured no harm could come inside walled grounds and turned away.*

> *Sign:* The heavy wooden latch eases upward by itself an inch, then drops softly back without clicking shut. *(sound: creak (slow latch lifting), quiet; move: lantern dims 20% for 450 ms)*

**Chapter 2:** 有晚他早早插死了院门，里头空院竟传来极客气的三声轻敲。 — *One evening he barred the gate early—and heard polite knocking from the inside.*

1. **`portraitE` (stare)** 他先望进堂屋，小少爷明明正乖乖坐着吃饭。 / *He peered into the hall first; the little boy was already eating supper.*
2. **`abacus` (strike 3)** 他拨三下算盘喊问是不是账房伙计关在外头了。 / *He rattled three counting beads to check if a clerk was shut out.*
3. **`alleyLamp` (still)** 没人答话，门板外只响起一声清脆的嗑瓜子声。 / *Nobody answered—only the dry crack of five-spice melon seeds outside the wood.*
4. **`trunk` (back)** 他下台搜了一圈，背对立箱腿肚子直打转。 / *He checked below stage with his back to the trunk, knees shaking.*
5. **`drawing` (raise)** 次日他举灯照见孩子墙上那顶大帽又画近了半尺。 / *Next morning he held his lamp up: the hat was drawn closer.*

> *Sign:* On the nursery plaster, the chalk figure with the wide hat stands one hand's breadth closer than before. *(sound: scrape (chalk line drawn softly), then tiny seed crack; move: child.drawing advances one step)*

**Chapter 3:** 打那晚起他天天提前插死门闩，却分不清是关在外头还是关在里头。 — *He pulled the bolt tight every evening after—never knowing whether he shut it out or in.*

1. **`drawer` (stare)** 他盯着药屉口干舌燥，生怕今夜再听见敲门。 / *He stared into the apothecary looking for calm herbs, mouth dry as paper.*
2. **`chimes` (strike 3)** 三声石磬回响，像极了那天客气的三声敲门。 / *Three stone notes echoed back like polite knuckles rapping an unlatched gate.*
3. **`washing` (back)** 他背对晾杆急步回门房，再不敢留半扇虚掩的门。 / *He crossed the back yard fast, never leaving a single door unbolted again.*

**Last moment — `treeSW` (stare):** 盯住西南老树。一道宽檐大帽影朝虚掩的大门客气一欠身，两瓣干壳咔嗒落上树根霜地。 / *Stare at the southwest tree. A wide-brimmed shadow tilts politely toward the unlatched gate while two dry shells click on the frost.*

- *Seen muted:* Beneath the swaying dead lantern, a broad-hatted shadow bows once smoothly on the frosted earth beside two split black seed shells.
- *Needs:* sound: creak (gate hinge), then two dry shell clicks (clap soft) at roots · move: yard.treeSW lantern swings 8 deg
- *Finished:* 如今太阳没落山，门房就把满宅院门一一插得死紧。 / *The porter checks every latch before sunset, even when the house stands full of guests.*
- *Unfinished:* 西南老树下，那顶大帽还等着院门虚掩一条缝。 / *By the southwest tree, a wide hat is still waiting for the inner gate to open.*

### 8. `eldest_son` — 大少爷 (The eldest son)

- **What they did:** 戏台边嗑瓜子，听见空前排跟着回响只当回音。 / Cracked seeds backstage and laughed when an empty front seat echoed his rhythm.
- **Begin:** `screen`
- **Clue:** 彩画屏风后，两声嗑瓜子脆响慢了一拍。 / *Behind painted wood, two sharp seed cracks echo one beat late.*
- **Clue sound:** clap, twin dry seed cracks one beat apart, every 5 seconds, at screen

**Chapter 1:** 练戏歇气时，他抓了一把五香瓜子坐在戏台边慢慢嗑。 — *Resting between stage practices, he grabbed a handful of five-spice seeds.*

1. **`front2` (raise)** 他对着空前排咔嚓嗑了一粒，底下竟也咔嚓应了一声。 / *He cracked one seed toward the empty front row—a crisp crack answered back.*
2. **`drum` (strike 3)** 他觉得这院子回音真稀奇，顺手敲了三下鼓逗乐。 / *Amused by the courtyard echo, he tapped three beats on the drum.*
3. **`tablets` (stare)** 他望了望祠堂方向，下人们全在灶房忙活晚饭。 / *He glanced toward the hall—the servants were all indoors preparing supper.*

> *Sign:* One sharp seed-crack echoes straight back at you half a second too late for any wall. *(sound: clap (dry seed crack), pause 450 ms, identical crack closer; move: lantern flickers once)*

**Chapter 2:** 他故意停住嘴不嗑，想试回音，空前排却自己又咔嚓、咔嚓嗑了两粒。 — *He stopped cracking to test the echo—and from the empty seat came two cracks more.*

1. **`robesE` (back)** 他笑声卡在嗓子眼里，背对黑院子一步步退后。 / *His laughter died in his throat; he turned his back on the dark yard.*
2. **`ledgers` (raise)** 他装作进账房查账，举灯的手心里全是冷汗。 / *He ran into the counting house pretending to check an errand.*
3. **`sluice` (strike 3)** 他下台连敲三下铁水轮，只想盖过那细碎嗑声。 / *Down in the cellar he struck iron three times to drown the tiny clicks.*
4. **`vanity` (stare)** 过太太镜前，他才看见自己袖口粘着两瓣黑壳。 / *Passing his mother's glass, he saw shells stuck to his own dry sleeves.*
5. **`servantBoy` (back)** 他在祠堂背对纸童抖净袖口，再不敢逗那回音。 / *He brushed the shells off in the hall and swore off echoes.*

> *Sign:* Two split seed shells fall cleanly from your own sleeve edge onto the hall floor. *(sound: clap (two tiny shells landing on stone); move: hall.servantBoy stays dead still)*

**Chapter 3:** 他终于明白那不是回音，只是空凳上那位一直在陪他一起嗑。 — *He realized the echo had never waited for him—it had simply been eating along beside him.*

1. **`needle` (raise)** 他在药房举灯吐掉嘴里最后一粒没嗑的瓜子。 / *He held his lamp in the apothecary, spitting out the last uncracked seed.*
2. **`blank` (stare)** 他盯着无名碑暗下决心，绝不许小弟再靠近前排。 / *He stared at the blank stone, swearing his little brother would never sit there.*
3. **`table1` (still)** 他在院桌边静静站了许久，前排这回死一般安静。 / *He stood still in the yard—for once the front row stayed completely silent.*

**Last moment — `chestE` (raise):** 举灯照向东侧戏箱。箱里先咔嚓嗑了一粒，接着越来越快，转眼像十张嘴齐齐嗑了起来。 / *Raise your light over the east chest. One seed cracks inside—then answers faster until a dozen crack at once.*

- *Seen muted:* The east chest lid shivers sharply under your light as rapid, dry crackling rattles inside the closed cedar box and cuts off dead.
- *Needs:* sound: clap (1 crack, then 2, then rapid cluster of 8 crisp clicks inside chest), then silence (s 0.3) · move: stage.chestE lid rattles 1.5 cm
- *Finished:* 大少爷往后再也不在空院子里嗑半粒瓜子。 / *The eldest son never eats melon seeds in an empty courtyard anymore.*
- *Unfinished:* 东侧戏箱里头，那道回音还等着跟你一起嗑。 / *Inside the east costume chest, an echo is still waiting to crack back.*

### 9. `lady_shen` — 沈太太 (Lady Shen)

- **What they did:** 明知孩子不爱吃，怕他哭仍每晚摆一碟瓜子。 / Set a fresh seed saucer by the door nightly so her boy would smile.
- **Begin:** `portraitE`
- **Clue:** 东侧画像底下，摆着只空了的白瓷小碟。 / *A small white saucer sits empty beneath an ancestral portrait.*
- **Clue sound:** scrape, light porcelain saucer set on wood, every 5 seconds, by east portrait

**Chapter 1:** 饭桌上小儿子从不碰瓜子，可门边小碟一空他就急得掉眼泪。 — *At dinner her youngest always pushed melon seeds away—yet cried if the saucer stood empty.*

1. **`dinner` (raise)** 为了哄孩子开心，她每晚举灯把门边小碟重新装满。 / *To keep peace, she lifted a fresh scoop onto the doorway dish each dusk.*
2. **`bells` (strike 3)** 她摇铃嘱咐奶娘，孩子出门务必穿厚别受风。 / *She rang for the nanny to bundle the boy warm whenever he stepped outside.*
3. **`vanity` (stare)** 镜前勾点家人数目时多出一笔，她只当自己数花了。 / *Combing by her mirror, she saw one extra tick—and blamed her eyes.*

> *Sign:* A tiny porcelain dish appears reflected empty in the mirror corner before fading. *(sound: scrape (tiny porcelain cup turn), close; move: lady.dressing_table.mirror_cloth stirs lightly)*

**Chapter 2:** 搬家那早丫鬟没扫院，她亲眼看见三号空凳底堆着高高一座壳山。 — *The morning they fled, the maid showed her the mountain of shells under seat three.*

1. **`front3` (raise)** 她举灯往凳底一照，她亲手摆了一个月的瓜子全在这。 / *She shone her lamp under seat three: every evening handful lay there.*
2. **`brush` (stare)** 连账房第七支闲笔旁，也端端正正摆着两瓣黑壳。 / *Even the seventh clerk's brush had two black shells neatly placed beside it.*
3. **`trunk` (back)** 她捂着嘴背对台下立箱退开，一句话说不出来。 / *She backed away from the stage hatch, hands ice-cold over her mouth.*
4. **`clock` (strike 3)** 座钟响了三下，她才发觉自己养熟了门外哪位客。 / *Three dry ticks struck as she realized what polite guest they fed.*
5. **`passageLamp` (still)** 她在暗道灯下定住神，当即下令满屋细软全不要了。 / *She paused behind the altar, ordering every box abandoned on the spot.*

> *Sign:* Your lantern flame bows once politely toward the empty courtyard as dry shells rustle. *(sound: rustle (dry shells settling), then soft breath; move: hall.passageLamp flame dips 35% and returns)*

**Chapter 3:** 她忽然懂了为何孩子平安无事——那位客每晚都乖乖在等她摆好的瓜子。 — *She knew why the guest spared her son—it was still waiting for its evening dish.*

1. **`figure` (back)** 她死牵着小儿子的手背对铜人快走，一刻不停。 / *She hurried past the dark apothecary, holding her boy's hand tight.*
2. **`blank` (stare)** 临走她望了眼无名碑，心里竟泛起一阵说不出的怕。 / *She glanced once at the blank grotto stone, silently thanking it for sparing him.*
3. **`gong` (strike 1)** 马车动身时衣袖蹭响一声铜锣，全宅终于彻底空了。 / *One accidental brush against the gong rang out as their carriage pulled away.*

**Last moment — `dinner` (raise):** 举灯照向堂屋桌。满碗瓜子无声无息少了一把又一把，第六张木凳自己整齐往后退开。 / *Raise your light over the table. The seed bowl empties one quiet handful at a time while the sixth stool scrapes neatly back.*

- *Seen muted:* Under your lifted flame, dark shadows dip across the seed bowl as if scooped out cleanly while the sixth stool glides back two inches.
- *Needs:* sound: rustle (dry handful lifted gently), then scrape (wooden stool sliding back) · move: living.stool6 slides 6 cm back
- *Finished:* 往后哪怕过年团圆，沈太太桌上也再不摆一碟瓜子。 / *Lady Shen still puts no melon seeds on the family table at New Year.*
- *Unfinished:* 东南老树底下，那一圈整齐的瓜子壳还在等着天黑。 / *Beneath the southeast tree, a neat ring of shells is still waiting for dusk.*

### 10. `laundress` — 后院洗衣妇 (The manor laundress)

- **What they did:** 从孩子兜里抖出满手湿空壳，不敢问是谁塞回的。 / Shook cold wet empty shells from the boy's pockets without asking why.
- **Begin:** `washing`
- **Clue:** 冷晾杆布角上，沾着几瓣湿漉漉的空壳。 / *Wet split shells cling to cold linen on a bare pole.*
- **Clue sound:** rustle, wet pockets shaken out over stone, every 5 seconds, at washing

**Chapter 1:** 洗小少爷棉袄前，她照例把两边深衣兜翻出来抖一抖。 — *Before washing the little boy's padded coat, she turned both pockets inside out.*

1. **`well` (stare)** 本以为会抖出整瓜子，哗啦掉出来的竟全是冰凉空壳。 / *Expecting whole seeds, she stared as only cold, neatly split shells spilled out.*
2. **`table1` (still)** 她在院桌边站住细看，衣裳是干的，壳却泡得发湿。 / *She paused by the yard bench—every shell was wet, though the coat was dry.*
3. **`doorIn` (strike 3)** 她敲三下入相门，问小少爷是不是摸了雨缸里的水。 / *She knocked backstage asking if the boy had played near the rain tubs.*

> *Sign:* Cold water droplets shake off your sleeve as three wet black shells stick flat to the stone. *(sound: rustle (damp fabric shaken), then soft wet plink; move: stage.doorIn trembles slightly)*

**Chapter 2:** 小少爷从不嗑瓜子，可有人吃完把湿壳齐齐塞回了他兜里。 — *The boy never cracked a seed—yet someone tucked every wet empty hull back inside.*

1. **`horse` (back)** 小少爷说叔叔爱干净不乱吐壳，她背对木马直发冷。 / *The boy said his hat-uncle hated littering the yard. She turned away shivering.*
2. **`abacus` (strike 3)** 她拨三下算盘一算，自己糊里糊涂洗了整整三礼拜湿壳。 / *She counted three whole weeks of wet shells she had washed away without thinking.*
3. **`rice` (raise)** 她在祠堂举灯搓手，指头还留着那股冷咸味。 / *She raised her lamp in the hall, her fingers raw from rinsing icy salt.*
4. **`puppet` (stare)** 台下潮味竟和孩子兜里那股湿瓜子壳味一模一样。 / *Below stage the damp air smelled exactly like those returned pockets.*
5. **`sleeper` (back)** 怕多嘴丢了差事，她背对老爷门窗把话咽了回去。 / *She kept her mouth shut past the master's door, afraid of losing her place.*

> *Sign:* Your flame shrinks as damp cold seeps through your own pocket hem without rain. *(sound: rustle (wet shells tucked neatly into cloth), close; move: lantern dips 25% for 600 ms)*

**Chapter 3:** 搬走后她头一回洗自己围裙，手一抖，兜里竟哗啦掉出一把湿瓜子壳。 — *On washing day after they fled, she shook out her own apron—and wet black shells fell out.*

1. **`drawer` (stare)** 她盯着药屉拼命搓围裙，直搓得蓝布掉色。 / *She stared at the apothecary shelves, scrubbing her apron until the dye ran.*
2. **`gogame` (still)** 她在假山石桌边站定，从此不敢把手揣进兜里。 / *She stood still in the cold rock, afraid to touch her pockets.*
3. **`front1` (raise)** 她举灯扫过前排空凳，回家立刻把衣兜全缝死了。 / *She flashed her lamp past the bench and hurried home to sew pockets.*

**Last moment — `washing` (back):** 背对晾衣杆。一双冰凉湿手从后头把嗑得极齐的湿空壳，轻轻塞回你干衣兜里。 / *Turn your back on the washing pole. Cold wet fingers slip neatly split empty shells back into your dry pocket behind your hip.*

- *Seen muted:* Your lantern dips as wet linen sways gently behind you; a dark damp stain spreads outward right across your hip pocket edge.
- *Needs:* sound: rustle (wet cloth fingers tucking shells into pocket 800 ms), then tiny shell clink · move: backyard.washing swings 5 deg; lantern dips 25%
- *Finished:* 洗衣妇把所有冬衣的兜都拿线缝死了，再也没掏过一次。 / *The laundress sewed up every pocket on her winter coats and never opened them.*
- *Unfinished:* 西北老树下，还有人把嗑干净的湿壳悄悄塞进你兜里。 / *Under the northwest tree, someone is still returning empty shells to your pocket.*

## Checked and unsure of

- **Checked:** `node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/toomany-tasks.js` reports `No faults.` across all 6 stories (60 tasks), with zero shared `(last.place, last.do)` pairs.
- **Unsure of:** Four of Story 6's last moments sit under yard trees (`treeE`, `treeSW`, `treeSE`, `treeNW`); we will explicitly audit them side by side in B4's `task-pool-self-check.md` and differentiate or swap any that feel too similar.
