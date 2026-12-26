# The Thirty Taels (寄不出去的三十两) — `thirty_taels`

**Three best points**

1. Every character's small self-protective choice leaves the thirty taels uncollected in the open—the master adds ten taels to avoid writing a name, the steward leaves the shutter cracked wide rather than walking backstage, the clerk leaves the pouch on the counter, the porter sweeps away the river silt tracks, and Shopkeeper Jin puts back thirty-year-old burial ingots without telling.
2. Zero overlap in last-moment places across all 50 tasks in Stories 1–5, and zero new props (`newThings: {}`).
3. Fits directly with `master.actor_receipt` (三十两不留名) and the Counting House ledger (`雇替角一名`) while never explaining what took the actor.

## The story

| Part | Chinese | English |
| --- | --- | --- |
| **Question** | 雇戏子那三十两银子，后来交给了谁？ | Who took the thirty taels paid for the actor? |
| **First bell** | 账房记着支银三十两，没写姓名，银子一直锁在抽屉里。 | The ledger shows thirty taels paid, no name, still locked away. |
| **Midnight** | 沈家搬走前点箱子，三十两不见了，收条却摁了手印。 | Before they fled, the silver was gone. A receipt was thumbprinted. |
| **Answer 1** | 老爷怕露馅，吩咐账房演完戏再给钱，别问他住哪儿。 | The master ordered payment after the play, with no address asked. |
| **Answer 2** | 第二天谁也没敢去台后，账房就把银袋摆在柜台上。 | Next morning nobody went backstage. The clerk left the pouch outside. |
| **Answer 3** | 傍晚银袋没了，桌上多张收条，指印又湿又凉。 | By dusk it was gone, leaving a receipt with a wet print. |

**New things:** None — uses only existing rooms and places.

## Ten long tasks

| # | ID | Whose | Begin | Hidden | Last moment |
| --- | --- | --- | --- | --- | --- |
| 1 | `head_clerk` | 账房陈先生 / Clerk Chen of the Counting House | `portraitW` | seal | `portraitW` (stare) |
| 2 | `junior_clerk` | 账房小伙计 / The young counting-house clerk | `alleyLamp` | letter | `judge` (stare) |
| 3 | `shopkeeper_jin` | 赴宴的金掌柜 / Shopkeeper Jin, the merchant guest | `table2` | — | `table2` (still) |
| 4 | `old_master` | 沈老爷 / Old Master Shen | `sleeper` | — | `coffin` (strike 3) |
| 5 | `steward` | 老管家 / The old steward | `tablets` | mask | `bowlBell` (strike 3) |
| 6 | `lady_shen` | 沈太太 / Lady Shen | `vanity` | — | `curtainE` (back) |
| 7 | `porter` | 看大门的门房 / The gate porter | `well` | — | `treeW` (stare) |
| 8 | `eldest_son` | 大少爷 / The eldest son | `robesW` | fan | `drum` (strike 3) |
| 9 | `captain_lan` | 赴宴的蓝镖头 / Captain Lan, the escort guest | `front1` | — | `front1` (raise) |
| 10 | `nanny` | 照看小少爷的奶娘 / The little boy's nanny | `drawing` | — | `gong` (strike 1) |

### 1. `head_clerk` — 账房陈先生 (Clerk Chen of the Counting House)

- **What they did:** 称出三十两不记姓名，次日不敢送去台后，径直摆在柜台。 / Weighed thirty taels with no name and left the pouch on the counter.
- **Begin:** `portraitW`
- **Clue:** 堂屋画框底下，闪着一点称银子的碎星。 / *Silver scale dust glints beneath an ancestral hall portrait.*
- **Clue sound:** bell, tiny silver ingot clink, every 5 seconds, by west portrait

**Chapter 1:** 沈老爷吩咐称三十两纹银，严令账上绝不许写对方姓名。 — *Old Master Shen ordered thirty taels weighed out, with no name entered.*

1. **[hidden: `seal`]** 他给没名字的雇契盖了红印，去台后找出铜印。 / *He stamped the blank hire receipt with his red seal. Find it backstage.*
2. **`dinner` (raise)** 他举灯核对老爷亲笔批条，上头只写雇替角一名。 / *He held his lamp over the hall table, checking the master's signature.*
3. **`well` (stare)** 锁银匣前他在井边洗净指头印泥，低头看一眼。 / *He washed red ink off his thumb at the well before locking the chest.*

> *Sign:* A single bright silver coin flashes at the bottom of the dark well, then sinks out of view. *(sound: bell (single dull silver splash-clink); move: backyard.well rope quivers once)*

**Chapter 2:** 第二天全府没人敢进台后，他只好把蓝布银袋摆在柜台面上。 — *Next morning nobody dared walk backstage, so he laid the blue pouch on the counter.*

1. **`abacus` (strike 3)** 他在算盘上连打三遍，证明纹银三十两一厘不差。 / *He counted thirty taels three times to prove not one grain was short.*
2. **`alleyLamp` (still)** 他在备弄灯下等了半天，盼着有人来把银子领走。 / *He waited by the alley lamp hoping a messenger would come to claim it.*
3. **`ledgers` (raise)** 傍晚举灯一照，银袋没了，账页上多出个湿手印。 / *At dusk the blue pouch was gone—and the open ledger showed a wet thumbprint.*
4. **`trunk` (back)** 听见台下传来银锭轻碰声，他背对立箱不敢细查。 / *He heard silver clink softly under the stage and turned his back.*
5. **`tablets` (stare)** 他盯着祠堂牌位，只盼银货两讫，别再缠着沈家。 / *He stared at the hall tablets, glad the debt was settled—by whoever took it.*

> *Sign:* Your lantern flickers as a faint silver chime rolls smoothly across the wooden floor behind you. *(sound: bell (soft silver rolling coin), behind player; move: lantern dips 25% for 500 ms)*

**Chapter 3:** 他在账尾批了「已讫」合上册子，可那枚湿指印至今没干透。 — *He closed the ledger marked paid in full, though his ink refused to dry over the print.*

1. **`needle` (raise)** 他举灯照过药房银针，想起银袋凉得一模一样。 / *He held a lamp to the needle, remembering that cold silver shine.*
2. **`gogame` (still)** 他在石桌旁站定，脑子里一遍遍默数到三十。 / *He rested in the grotto passage, counting thirty beats in his head.*
3. **`sleeper` (back)** 他背对老爷床帐回禀账已结清，转身匆匆离开。 / *He told the master the debt was paid and backed out before questions came.*

**Last moment — `portraitW` (stare):** 盯住西侧画像。画框底下的黑台面哗啦滚出三十点银光，随即像被人一袖扫进了暗处。 / *Stare at the west portrait. Thirty small silver glints spill along the dark sill beneath it—then sweep cleanly back into shadow.*

- *Seen muted:* A row of pale silver reflections scatters across the wainscot beneath the portrait, then slides backward together as the frame tilts.
- *Needs:* sound: bell (cascade of metallic silver clinks 900 ms), then cloth sweep (rustle) · move: living.portraitW tilts 4 deg; lantern flickers
- *Finished:* 账本上写着两清，可天一黑，柜台里还响着银子声。 / *The account reads paid in full, yet thirty taels still clink after dark.*
- *Unfinished:* 账房柜台上，那袋没写名字的银子还等着人来取。 / *On the counting shelf, an unmarked pouch is still waiting to be claimed.*

### 2. `junior_clerk` — 账房小伙计 (The young counting-house clerk)

- **What they did:** 摸出收条手印是没指纹的冷水，吓得悄悄塞进了账底。 / Felt the thumbprint was cold water without ridges and hid the receipt.
- **Begin:** `alleyLamp`
- **Clue:** 备弄暗灯边，粉墙上粘着张湿纸角。 / *Wet paper sticks to plaster beside a flickering alley wick.*
- **Clue sound:** rustle, damp receipt paper peeling, every 5 seconds, at the alley lamp

**Chapter 1:** 黄昏他亲手关上账房窗，那袋三十两蓝布银子还在桌上。 — *He locked the counting house shutter at dusk with the blue silver pouch inside.*

1. **[hidden: `letter`]** 他吓得把按了湿手印的收条藏去了台后，找出来。 / *He tucked the damp thumbprinted receipt backstage in panic. Find it.*
2. **`front3` (raise)** 路过前排时他举灯四处照，想看看戏子还在不在。 / *Walking back past the yard, he shone his lamp looking for the actor.*
3. **`clock` (strike 3)** 堂屋钟响三下，他折回账房准备收账本。 / *When the hall clock ticked three times, he went back to lock the books.*

> *Sign:* A wet oval mark darkens the lacquer beside the clock and evaporates before your eyes. *(sound: step (wood false, tiny damp press); move: living.clock pendulum swings once)*

**Chapter 2:** 银子不见了，收条上留着个湿漉漉的指印，光溜溜连纹路都没有。 — *The silver was gone. On the receipt sat a wet thumbprint—smooth, with no skin lines.*

1. **`brush` (stare)** 他盯着干透的砚台和笔，那指印根本不是红印泥。 / *The ink dish was bone dry, yet the print glistened cold as ice.*
2. **`washing` (back)** 摸过那道冷指印后，他冲进后院拼命搓手。 / *He ran to the yard to scrub his fingers, back turned away.*
3. **`sluice` (strike 3)** 台下地窖渗着一样的冰水，他敲三下铁轮试探。 / *Water dripped from the stage cellar matching the cold wet print.*
4. **`vanity` (stare)** 路过太太镜前，他对着镜子直瞅自己的大拇指。 / *Peeking past the lady's door, he checked if his own thumb still had lines.*
5. **`servantBoy` (back)** 他把收条压在最底，背对祠堂纸童头也不回跑了。 / *He hid the receipt under the ledger stack and backed out past the hall.*

> *Sign:* Your own shadow's thumb presses flat against the paper boy's collar, leaving a dark wet blot. *(sound: rustle (paper pressed flat), then cold breath behind hand; move: hall.servantBoy shifts 5 deg)*

**Chapter 3:** 他没敢告诉陈先生那指印没指纹，天一亮就卷铺盖辞工了。 — *He never told Clerk Chen the print had no whorls—he just quit the next morning.*

1. **`drawer` (stare)** 走前他望了一眼无字药屉，手指还冻得发木。 / *Before leaving he stared into the blank medicine drawer, hands numb.*
2. **`chimes` (strike 3)** 他敲三声石磬发誓，往后绝不经手无名银钱。 / *He tapped the stones three times, swearing never to touch unmarked pay.*
3. **`horse` (back)** 匆匆路过孩子房，他背对木马直奔大门。 / *Cutting past the child's room, he turned his back on the rocking horse.*

**Last moment — `judge` (stare):** 盯住后台公案桌。红桌布底下缓缓滑出一张湿收条，你手边慢慢渗出一枚光溜溜的冷指印。 / *Stare at the judge's table. A damp receipt eases out from under the red cloth, and a smooth, wet thumbprint blooms beside your hand.*

- *Seen muted:* The red cloth edge lifts a breath; a pale slip slides onto the dark wood and a glistening round wet thumbprint spreads without skin ridges.
- *Needs:* sound: rustle (damp paper sliding out 700 ms), then soft wet press (step wood false, quiet) · move: new: damp receipt slip slides 6 cm from under stage.judge cloth
- *Finished:* 小伙计从此每次摁手印前，总要低头先看看自己的指纹还在不在。 / *The young clerk still checks the ridges on his own thumb before signing his name.*
- *Unfinished:* 红桌布底下，那张冰凉的收条还空着名字。 / *Under the red cloth, a cold wet receipt is still waiting for a name.*

### 3. `shopkeeper_jin` — 赴宴的金掌柜 (Shopkeeper Jin, the merchant guest)

- **What they did:** 顺手验银，见是三十年前旧戳，默声放回。 / Bit the silver ingots from habit, saw thirty-year-old marks, and put them back.
- **Begin:** `table2`
- **Clue:** 黑漆院桌边，留着银锭磕出的浅印。 / *Cold lacquer bears thirty tiny silver tooth-marks in the dark.*
- **Clue sound:** bell, sharp silver ring tested by teeth, every 5 seconds, at table two

**Chapter 1:** 金掌柜一辈子只信自己的秤，来沈家赴宴也爱手痒掂掂银两。 — *Shopkeeper Jin never trusted another man's scales, even at a friend's dinner.*

1. **`dinner` (raise)** 听老爷说花三十两雇角儿，他举灯笑道太贵了。 / *Hearing the master brag of a thirty-tael hire, he lifted his lantern amused.*
2. **`doorOut` (strike 3)** 他敲三下出将门，想瞧瞧什么戏子值三十两。 / *He rapped backstage three times, eager to judge whether the actor was worth it.*
3. **`well` (stare)** 去后院醒酒时，他顺手望了一眼黑井口。 / *Stepping into the back yard for air, he stared down the dark well.*

> *Sign:* Two dull silver ripples widen across the well water though nothing fell in. *(sound: bell (two muted metallic rings below); move: backyard.well winch shudders once)*

**Chapter 2:** 他溜进账房悄悄掂那袋银子，竟摸出两锭带旧坟印的陪葬银。 — *Slipping into the counting room, he weighed the pouch—two ingots were burial silver.*

1. **`abacus` (strike 3)** 他拨了两遍铁算盘，足足三十两，可两锭轻得发空。 / *He ran the iron beads twice: thirty taels exact, yet two weighed too light.*
2. **`puppet` (stare)** 他往台下一瞧，银子上的土腥味正和底下一样。 / *He glanced below stage and recognized the cold cellar tang on the metal.*
3. **`robesE` (back)** 东戏服后忽然脚步一响，他赶紧丢回银袋背过身。 / *Somebody stepped behind the east robes; he dropped the pouch and turned away.*
4. **`ledgers` (raise)** 举灯细看，银底竟打着三十年前早就废掉的官戳。 / *By lamplight the ingots bore a stamp out of use for thirty years.*
5. **`bells` (strike 3)** 他摇铃催菜，满心只想早点散席脱身。 / *He rang the house bells to hurry dinner along so he could leave early.*

> *Sign:* Your flame shrinks; one heavy silver ingot rolls out from beneath the cabinet and stops flat. *(sound: bell (dull silver thud on wood), close; move: servants.bell5 swings once)*

**Chapter 3:** 他赶紧擦干嘴角把银袋系回原样，半字没告诉沈老爷，匆匆告辞。 — *He wiped his tongue, buttoned the pouch back up, and never warned Old Master Shen.*

1. **`blank` (stare)** 他盯着无名碑暗惊，那号旧银子根本不是给活人的。 / *He glanced at the blank stone, knowing silver like that buys no living man.*
2. **`figure` (back)** 路过药房他背对铜人连吐两口唾沫，满嘴发涩。 / *He passed the apothecary with his back stiff, spitting the bitter copper taste.*
3. **`rice` (raise)** 他在祠堂举灯暗誓，往后再不乱摸旁人的银钱。 / *He raised his lamp in the hall, swearing never to touch strange silver.*

**Last moment — `table2` (still):** 静静站在二号院桌旁。漆桌上叮当落下三十声清脆银响，紧接着你手腕边咚地掉下第三十一块。 / *Stand still beside yard table two. Silver ingots drop onto the lacquer—thirty clean rings, then a thirty-first dull thud by your wrist.*

- *Seen muted:* Your lantern shakes as thirty pale glints flash in quick succession across the dark tabletop; a heavy tarnished shadow settles beside your sleeve.
- *Needs:* sound: bell (rapid counting silver clinks), pause 500 ms, heavy dull knock (n 1) right beside wrist · move: yard.table2 stool shifts 5 cm
- *Finished:* 金掌柜至今收钱还是数两遍，只是再不敢拿牙咬老银子。 / *Shopkeeper Jin still counts every pouch twice, and never bites an old ingot.*
- *Unfinished:* 二号院桌上，三十一锭银子还在叮叮当当数着。 / *On the second yard table, thirty-one silver pieces are still being tallied.*

### 4. `old_master` — 沈老爷 (Old Master Shen)

- **What they did:** 特意多加十两银子不问姓名住址，以为无名债就找不上门。 / Paid ten taels extra to keep the actor nameless and untraceable.
- **Begin:** `sleeper`
- **Clue:** 面墙的长枕里头，隐隐传来碎银轻撞声。 / *Heavy silver jingles faintly inside a bolster turned to the wall.*
- **Clue sound:** bell, muffled cloth-wrapped silver, every 5 seconds, at the master bed

**Chapter 1:** 二十两本已丰厚，他又硬加十两，只求账上别留半个名字。 — *Twenty taels was already generous; he added ten more so nobody would record a name.*

1. **`front4` (raise)** 他在台前举灯打量，暗喜这戏子拿钱多话却少。 / *He lifted his lamp at the stage edge, pleased the stranger asked no questions.*
2. **`zither` (strike 3)** 他拨了三下琴弦，唤管家把无名契书拿进来。 / *He struck three flat notes to summon the steward with the contract.*
3. **`portraitE` (stare)** 他盯着画像宽慰自己，只要肯花钱，子时也能买通。 / *Under the portraits he told himself silver could buy off even midnight.*

> *Sign:* A crisp red receipt strip flutters down from behind the portrait frame and turns blank. *(sound: rustle, crisp paper slipping from wood; move: living.portraitE shifts 2 deg)*

**Chapter 2:** 戏唱完了人不见了，没留姓氏也没留乡里，这三十两竟无处可寄。 — *Without a village or kin, nobody could send the silver after the play ended.*

1. **`ledgers` (raise)** 他举灯照着账上空出来的姓名栏，额头直冒冷汗。 / *He stared at the blank name line in the ledger and began to sweat.*
2. **`trunk` (back)** 他背对台下立箱，死活不肯让人翻戏子的旧包袱。 / *He refused to look inside the cellar trunk where the actor's rags lay.*
3. **`puppets` (stare)** 小少爷对着皮影问他，那位叔叔怎么没拿工钱。 / *His little son asked why the uncle had left his silver behind.*
4. **`bells` (strike 3)** 他摇铃三下传话账房，把银子摆在明处谁也别守。 / *He rang three times telling the clerk to leave the silver outside.*
5. **`passageLamp` (still)** 当夜他在暗道灯下僵住，听见隔墙叮叮当当在点银子。 / *That night he heard coins counted slowly through the house wall.*

> *Sign:* Your lamp steadies as three slow silver clinks echo from directly behind the hall altar. *(sound: bell (3 slow heavy silver clinks behind wall); move: hall.passageLamp flickers once)*

**Chapter 3:** 傍晚听说银袋自己没了，老爷才明白，没写住址的人只会亲自来取。 — *When the pouch vanished by dusk, he realized an unpaid actor always collects in person.*

1. **`needle` (raise)** 他举灯细查药房银托，满宅银钱只少了那三十两。 / *He checked the apothecary silver tray—not a coin was missing except the thirty.*
2. **`dressing` (back)** 他背对假山暗镜退开，怕镜里有人正拎着蓝银袋。 / *He kept his back to the glass, afraid who held the pouch.*
3. **`table3` (still)** 他在院桌边愣了半晌，下令天一亮全家立刻搬走。 / *He stood silent in the yard, ordering the carriages brought round at once.*

**Last moment — `coffin` (strike 3):** 叩三下祠堂棺盖。黑杉木里头叮当响起三十声碎银碰撞，像有人正慢慢点清自己的工钱。 / *Knock three times on the coffin lid. Inside the dark cedar, thirty silver ingots rattle slowly one after another as someone counts their pay.*

- *Seen muted:* The cedar lid shivers faintly with each muffled metallic shift inside; dust shakes down the seam in a neat rhythm.
- *Needs:* sound: knock (n 3), pause 400 ms, muffled rattling silver coins (bell soft, irregular x 6) inside wood · move: hall.coffin lid vibrates 1 cm
- *Finished:* 往后沈老爷雇任何人，都非得先把祖籍姓名写满三遍才肯给钱。 / *Old Master Shen never paid a single worker without writing their full name again.*
- *Unfinished:* 黑杉木棺材里头，那三十两银子还没点完。 / *Inside the dark cedar box, thirty silver taels are still being counted.*

### 5. `steward` — 老管家 (The old steward)

- **What they did:** 偷偷把账房窗留了一巴掌宽的缝，免得自己亲手去交银子。 / Left the counting-house window cracked wide so nobody had to hand it over.
- **Begin:** `tablets`
- **Clue:** 牌位旁木窗闩轻响，曾特意留过一掌缝。 / *A wooden latch scrapes gently near the silent family tablets.*
- **Clue sound:** creak, tiny unlatched wooden shutter, every 5 seconds, by tablets

**Chapter 1:** 老爷命他把三十两送去台后，他走到戏台阶下两腿发软。 — *Ordered to deliver the thirty taels backstage, his knees gave out at the steps.*

1. **[hidden: `mask`]** 戏子的白面具留在台后，像在等他交银子，找出来。 / *The actor's blank white mask sat waiting where the pouch should go. Find it.*
2. **`clock` (strike 3)** 他在座钟旁磨蹭到三响，始终没敢掀幕布进去。 / *He stalled beside the hall clock, hoping dusk would bring courage.*
3. **`drawing` (raise)** 经过孩子房举灯一照，墙上大帽看得他直哆嗦。 / *Passing the child's wall, he lifted his light and saw the wide hat drawn.*

> *Sign:* A wooden latch clicks softly open somewhere nearby though no hand touched the window. *(sound: lid (short latch click), close; move: lantern dips 20% for 400 ms)*

**Chapter 2:** 他索性把银袋放在账房窗台，悄悄把木窗留了一巴掌宽的缝。 — *So he set the pouch by the counting-house sill and left the window unlatched a hand wide.*

1. **`brush` (stare)** 他在银袋旁摆好空白收条和毛笔，等着外头来签。 / *He set a clean blank receipt right beside the pouch and the spare brush.*
2. **`curtainW` (back)** 他背对西戏幕低声嘀咕：该你的自己来拿吧。 / *He backed away from the stage curtain, muttering come take what is owed.*
3. **`sluice` (strike 3)** 台下铁轮忽然连震三下，像底下听见了他的话。 / *Below stage the sluice rattled three times as if somebody heard his offer.*
4. **`alleyLamp` (still)** 他在备弄灯下死等，直到听见账房窗自己吱呀合上。 / *He waited in the alley until the shutter softly scraped shut on its own.*
5. **`dinner` (raise)** 举灯进去一看，银袋早没了，窗台沾着一截湿袖印。 / *Hurrying indoors, he found the silver gone and wet sleeve-marks on the sill.*

> *Sign:* Wet marks the width of two cuffs darken the edge of the table under your light. *(sound: creak (shutter closing softly), then wet rustle; move: living.dinner cloth corner twitches)*

**Chapter 3:** 他赶紧插死窗栓，却忘了亲手留过的那巴掌宽门路，外头再也不会忘。 — *He bolted the window shut—yet forgot that a window opened once stays remembered.*

1. **`blank` (stare)** 他盯着无名碑暗祷，钱货两清千万别再进屋。 / *He stared at the blank grotto stone, praying the transaction was finished.*
2. **`figure` (back)** 他背对药房铜人退出，把满宅窗户全上了死闩。 / *He backed out of the apothecary, locking every shutter on the estate.*
3. **`front5` (raise)** 举灯照过前排空凳，五号座上留着根蓝布袋线头。 / *By lantern light, a single blue pouch thread lay on seat five.*

**Last moment — `bowlBell` (strike 3):** 敲三声祠堂铜磬。磬声清越如银，神龛幔布后头咚地掉下一袋沉甸甸的湿银子。 / *Strike the altar bowl three times. Its ring turns pure silver, and a heavy wet pouch drops behind the curtain.*

- *Seen muted:* The altar curtain bulges inward near the floor as though a heavy cloth bundle landed directly behind it, staining the base damp.
- *Needs:* sound: bell (3 bright bronze-silver rings), pause 500 ms, heavy wet sack thud (knock + bell soft) · move: hall.bowlBell trembles; altar cloth bulges at base
- *Finished:* 哪怕大伏天，老管家黄昏前也要把每扇窗栓查上两遍。 / *The steward checks every window latch twice before dusk, even in summer.*
- *Unfinished:* 账房窗台边，那扇木窗还留着一巴掌宽的缝。 / *At the counting-house sill, one wooden shutter still stands a hand wide.*

### 6. `lady_shen` — 沈太太 (Lady Shen)

- **What they did:** 眨眼见锁着门的柜台空了，当即吩咐全家走人。 / Saw the silver pouch vanish inside a bolted room between two blinks.
- **Begin:** `vanity`
- **Clue:** 深木妆台银梳旁，落着几丝蓝布银袋毛。 / *Blue pouch lint rests beside a silver comb on dark wood.*
- **Clue sound:** puff, quick lamp-blink sigh, every 5 seconds, at the vanity

**Chapter 1:** 路过账房窗外时，她顺眼往里瞧那袋三十两银子还在不在。 — *Passing the counting-house window, she paused to check if the thirty taels sat safe.*

1. **`dinner` (raise)** 天色渐黑，她举着提灯穿过安静的大堂。 / *She lifted her hand lantern through the corridor as dusk thickened.*
2. **`table4` (still)** 她在院桌边停住脚，眼见账房门从里外都锁着。 / *She stood still by the yard table watching the counting-house door stay shut.*
3. **`robesE` (back)** 台后刮来一阵阴风，她背对戏服裹紧了披肩。 / *A chill draft swept out from backstage; she turned her back quickly.*

> *Sign:* Your flame blinks off for one instant; when it returns, the nearest stool stands closer to the door. *(sound: puff (quick flame blink), then tiny clink (bell vel 0.2); move: lantern blinks to 5% for 250 ms and returns)*

**Chapter 2:** 灯火只晃暗了一瞬。再亮起时，锁死门的柜台已经空了，只剩张白纸。 — *Her flame dipped once. When it brightened, the locked counter stood bare except for paper.*

1. **`ledgers` (raise)** 她把灯贴在窗格上细照，无人进出，银袋凭空没了。 / *She pressed her lantern to the lattice—no footsteps, yet the silver was gone.*
2. **`puppet` (stare)** 台下无面皮影歪着头，正朝向账房的方向。 / *Below stage the faceless puppet sat tilted toward the counting room.*
3. **`bells` (strike 3)** 她连摇三下铜铃，把全府下人全都喊了出来。 / *She rang three times summoning every servant to drop their work.*
4. **`horse` (back)** 她冲进孩子房抱起小儿子，背对黑窗再不敢瞧。 / *She gathered her boy from the nursery, turning her back on the dark window.*
5. **`well` (stare)** 望过井口时，暗处传来布袋银锭轻碰青石的声。 / *Looking past the yard well, she heard a blue cloth pouch jingle on stone.*

> *Sign:* A crisp silver coin glints for half a second on the well rim before vanishing into shadow. *(sound: bell (single bright coin set on stone); move: backyard.well winch stays still; lantern flickers)*

**Chapter 3:** 她立刻吩咐账房连箱笼都别带，这宅里的东西早已不算沈家的了。 — *She told the clerks to abandon every trunk—nothing left in this house was theirs anymore.*

1. **`chimes` (strike 3)** 三声石磬清脆，像银子落进空钱袋的声儿。 / *Three stone notes sounded like coins falling into an empty purse.*
2. **`needle` (raise)** 路过药房举灯一扫，她连妆匣首饰也全丢下了。 / *She glanced into the apothecary, leaving even her jewel box behind.*
3. **`tablets` (stare)** 临行前她凝望牌位拜了拜，领着全家空手出门。 / *She bowed once to the ancestral tablets before leading her family out.*

**Last moment — `curtainE` (back):** 背对东侧戏幕。一阵衣袖带着沉甸甸的银响擦身掠过，一枚冰冷的碎银当啷落在你脚跟后。 / *Turn your back on the east curtain. Silver clinks inside an unseen sleeve brushing past, and one icy coin drops behind your heel.*

- *Seen muted:* The east curtain sweeps outward as if brushed by a weighted sleeve; behind your boot a single bright wet silver glint rests on the wood.
- *Needs:* sound: rustle + soft silver jingle passing close behind, then single coin drop (bell vel 0.45) · move: stage.curtainE swings 12 deg
- *Finished:* 沈太太往后再不锁存银箱，该给谁的钱总要当面交到手心。 / *Lady Shen never kept silver in a locked chest again; she gives change straight into hands.*
- *Unfinished:* 锁死的账房窗里，灯火一暗，那袋蓝布银子就不见了。 / *Behind the locked counting window, a blue pouch vanishes every time a lamp blinks.*

### 7. `porter` — 看大门的门房 (The gate porter)

- **What they did:** 发誓整日没人进过账房，却从账凳底下扫出了三块河泥。 / Swore nobody entered the counting house, then swept river-mud off the clerk's stool.
- **Begin:** `well`
- **Clue:** 黑井沿青石上，粘着几块湿河泥。 / *Dark river silt clings to wet stone around the well curb.*
- **Clue sound:** scrape, stiff broom sweeping wet silt, every 5 seconds, at the well

**Chapter 1:** 他整天守着大门，等着那无名戏子回来领三十两工钱。 — *He sat by the gate all day watching for the actor to come back for his thirty taels.*

1. **`washing` (back)** 他先巡过后院，背对晾杆确认没人翻墙进来。 / *He checked the back yard line first—no stranger had slipped over the wall.*
2. **`front2` (raise)** 他举灯照前院，大门铁闩一整天纹丝未动。 / *He raised his pole lantern across the yard: the gate bolt had never moved.*
3. **`doorIn` (strike 3)** 他敲三下入相门喊话，说银子在账房备好了。 / *He knocked at the stage door calling out that the silver was ready.*

> *Sign:* Three dark smears of wet river mud appear on the wooden sill right under your boot. *(sound: step (wood false, wet), twice inside door; move: stage.doorIn trembles slightly)*

**Chapter 2:** 银子不见时他赌咒没人进门，却在账房凳底下扫出三块湿河泥。 — *He swore nobody entered—yet wet river mud lay under the clerk's stool.*

1. **`alleyLamp` (still)** 他在备弄灯下停住——湿脚印是从戏台走来的。 / *He froze in the alley; wet prints came from stage, not gate.*
2. **`abacus` (strike 3)** 他拿扫帚柄敲着算盘桌边，盯着满地泥点发愣。 / *He tapped the abacus edge with his broom handle, staring at the muddy floor.*
3. **`trunk` (back)** 他下台望见滴水的立箱，背过身赶紧爬回上面。 / *He peered under the stage and backed away fast from the dripping trunk.*
4. **`portraitE` (stare)** 他偷看堂屋，好在主仆谁还没瞧见这串河泥。 / *He glanced indoors—nobody else had seen the river silt yet.*
5. **`rice` (raise)** 他趁黑举灯经过祠堂，悄悄把河泥扫出了门外。 / *He held his lamp in the hall and swept mud out unseen.*

> *Sign:* Two fresh wet prints appear cleanly on the stone you just swept bare. *(sound: step (wood false, wet), twice right behind your broom; move: lantern dips 25% for 600 ms)*

**Chapter 3:** 怕老爷怪他打盹放进了外人，他亲手扫净了领钱人留下的脚印。 — *Afraid of blame for sleeping on watch, he swept away the payee's tracks.*

1. **`drawer` (stare)** 关门前他盯着药房台阶，生怕漏扫了半点泥痕。 / *He checked the apothecary step for stray mud before shutting the doors.*
2. **`gogame` (still)** 站在假山棋桌旁，墙外忽传来一声清脆银响。 / *Standing in the grotto, he heard silver clink beyond the garden wall.*
3. **`servantGirl` (back)** 他背对纸丫鬟快步走开，把大门拴了两道死闩。 / *He hurried back past the paper maid and bolted the main gate double.*

**Last moment — `treeW` (stare):** 盯住倒过河泥的西树根。湿黑河泥脚印一个个从树根浮起，笔直踩回账房门前。 / *Stare at the west tree. Wet river-mud tracks rise fresh from the roots and walk straight back toward the clerks.*

- *Seen muted:* Fresh dark wet footprints appear one after another across the dry stone from the tree roots heading directly toward the counting house.
- *Needs:* sound: step (wood false, wet, 4 slow squelching steps moving away toward counting house) · move: yard.treeW dead lantern sways; new: 4 wet mud prints fade in sequentially
- *Finished:* 门房咬死一整天没人进过大门，只是再也不敢用那把扫帚。 / *The porter kept his broom hidden; he swore nobody ever crossed his gate.*
- *Unfinished:* 账房凳子底下，新踩上的湿河泥还泛着冷光。 / *Under the clerk's stool, fresh river silt still dries into silver dust.*

### 8. `eldest_son` — 大少爷 (The eldest son)

- **What they did:** 答应替戏子寄银回家，天亮才觉从未问过乡里。 / Promised to send the silver home, then realized he knew no address.
- **Begin:** `robesW`
- **Clue:** 空戏服袖里，塞着把破纸扇。 / *A torn paper fan hangs tucked inside empty stage silk.*
- **Clue sound:** rustle, torn fan paper fluttering, every 5 seconds, at west robes

**Chapter 1:** 练咳嗽歇气时，戏子轻声问他，要是自己回不去，三十两寄给谁。 — *While rehearsing the cough, the actor asked quietly where his thirty taels would go.*

1. **[hidden: `fan`]** 戏子把随身旧折扇留在台后作凭，找出来。 / *The actor left his worn paper fan backstage in pledge. Find it.*
2. **`front5` (raise)** 大少爷举灯满口答应，说定会亲手把银子送到他家。 / *The eldest son promised brightly he would send every tael home himself.*
3. **`tablets` (stare)** 可他遵着爹的规矩，始终没问戏子姓什么住哪儿。 / *Yet he obeyed his father's rule and never asked the actor's surname.*

> *Sign:* A dry crease snaps open on the ground like a folding fan laid flat before your shoes. *(sound: clap (fan snapping open once), close; move: hall.tablets candle flickers)*

**Chapter 2:** 天亮捧着那袋银子，他才如梦初醒：没姓、没名、没乡里，往哪寄？ — *At dawn he held the blue pouch and realized he had no name, no town, and no address.*

1. **`sleeper` (back)** 他背对老爷床门，不敢问这无名戏子是从哪请来的。 / *He dared not wake his father to ask who had hired the stranger.*
2. **`ledgers` (raise)** 他举灯翻遍账房每页账，半个地名也没留下。 / *He searched every page of the accounts—not one hometown was written.*
3. **`puppet` (stare)** 他下台盯着无面皮影，喉头堵得说不出话。 / *He climbed below stage and stared at the blank puppet, throat tight.*
4. **`bells` (strike 3)** 他摇铃叫来所有下人打听，谁也不知戏子来历。 / *He questioned every servant at the bell board; none had heard a name.*
5. **`table1` (still)** 他在院桌旁静坐许久，把那把破扇放在了银袋边。 / *He sat silent in the yard, leaving the actor's torn fan beside the silver.*

> *Sign:* A paper fan folds itself shut in the dark with a dry snap, and cold silver shifts nearby. *(sound: clap (fan snapping shut), then soft silver jingle (bell vel 0.25); move: yard.table1 stool turns slightly)*

**Chapter 3:** 银袋不见后，那把破折扇却叠得整整齐齐留在原处，像替谁道了谢。 — *When the silver vanished, the actor's torn fan stayed behind—folded neat as a thank-you.*

1. **`figure` (back)** 他背对药房铜人低头走过，心里沉得喘不过气。 / *He walked past the apothecary bronze figure with his head bowed low.*
2. **`blank` (stare)** 他望着无名碑发怔，恨自己当初没多问一句姓名。 / *He stared at the blank grotto stone, wishing he had asked one single name.*
3. **`washing` (back)** 临走他背对后院晾杆出门，再不敢回头看戏台。 / *He left past the back yard without daring to glance at stage.*

**Last moment — `drum` (strike 3):** 敲三下戏台大鼓。第三声刚落，鼓面咚地落下沉重布袋，里头湿银子闷闷一响。 / *Strike the drum three times. After your third beat, a heavy pouch lands flat on the leather with a wet silver jingle.*

- *Seen muted:* The taut drumskin dips visibly under an unseen heavy weight and rebounds as faint wet rings darken the leather.
- *Needs:* sound: drum (3 beats), pause 400 ms, heavy muffled thud + damp coin jingle (drum soft + bell vel 0.35) · move: stage.drum vibrates hard; lantern dims 20%
- *Finished:* 往后每逢冬至，大少爷总要烧三十锭不写姓名的纸银子。 / *Every year at winter solstice, the eldest son burns thirty paper ingots without a name.*
- *Unfinished:* 大鼓皮面上，三十两银子还在等一个寄信的地址。 / *On the taut drumhead, thirty taels are still waiting for an address.*

### 9. `captain_lan` — 赴宴的蓝镖头 (Captain Lan, the escort guest)

- **What they did:** 掂出那袋银子凉得像坟石，顺口打趣像买命钱，却没拦着。 / Hefted the freezing pouch, joked it was funeral pay, and said nothing.
- **Begin:** `front1`
- **Clue:** 前座泛冷霜，带疤镖头曾此歇脚。 / *Frost rings an empty front bench where a scarred guest sat.*
- **Clue sound:** scrape, heavy leather boot heel turning, every 5 seconds, at front seat one

**Chapter 1:** 押惯了银镖，蓝镖头进账房一眼瞅见蓝布袋，顺手掂了掂分量。 — *Accustomed to guarding silver carts, Captain Lan lifted the blue pouch out of habit.*

1. **`treeE` (stare)** 他先盯着东树暗影打量，职业毛病防着埋伏。 / *First he surveyed the dark yard trees like a captain checking an ambush.*
2. **`doorOut` (strike 3)** 他敲三下出将门，嗤笑这戏台门闩太不结实。 / *He thumped the stage door thrice, scoffing at how flimsy the lock was.*
3. **`dinner` (raise)** 他在堂屋举杯笑称，三十两银子怕不是给鬼花的买路钱。 / *He lifted his wine bowl in the hall, joking about paying ghosts thirty taels.*

> *Sign:* Cold frost spreads an inch across the lacquer where your lantern light touches the rim. *(sound: bell (cold metallic ring, single); move: living.dinner cup shudders once)*

**Chapter 2:** 明明摆在炭盆边上，那袋三十两银子却冻得像刚从冰河里捞出来。 — *Even beside a blazing brazier, the thirty-tael pouch stayed freezing as river ice.*

1. **`abacus` (strike 3)** 他拍响三下铁算盘，叫账房趁早把这冷袋子封严。 / *He smacked the iron abacus three times, warning the clerk to seal it fast.*
2. **`vanity` (stare)** 路过太太门前瞥见镜子，自己脸上难得起了愁容。 / *Passing the lady's room, he caught his own scarred face frowning in glass.*
3. **`sluice` (strike 3)** 他下台摸了摸铁水轮，寒气跟银袋一模一样。 / *He checked below the stage and felt the same bone-cold draft by the wheel.*
4. **`servantBoy` (back)** 他嘟囔自己只押活人镖，背对纸童退出祠堂。 / *He muttered that he escorted living silver only, and backed out of the hall.*
5. **`alleyLamp` (still)** 听见身后碎银轻响，他猛地停在备弄灯下。 / *He stopped dead in the alley when silver clinked right behind him.*

> *Sign:* Your lantern dims; the passage behind you stays empty while heavy silver drags once across stone. *(sound: scrape + muffled coin clink dragging behind player; move: hall.passageLamp flickers 700 ms)*

**Chapter 3:** 连胆大包天的蓝镖头也一直按着刀柄，直到走出沈宅半里地才松手。 — *Even Captain Lan kept his hand on his hilt until the manor vanished behind him.*

1. **`chimes` (strike 3)** 他敲三声石磬，凉得像刚才掂过的冷银子。 / *He struck the grotto stones three times—cold as the ingots he had hefted.*
2. **`needle` (raise)** 他在药房举灯看掌心，虎口竟印了道青白冻痕。 / *He checked his palm by the apothecary light; a blue frost-ring lingered there.*
3. **`curtainW` (back)** 他背对西戏幕大步离开，再没开过买命钱的玩笑。 / *He kept his back straight past the curtain and never made that joke again.*

**Last moment — `front1` (raise):** 举灯照向一号前座。一只湿沉蓝布袋咚地落上长凳，里头三十两冰冷河银哗啦一响。 / *Raise your light at front seat one. A heavy blue pouch lands wet on the bench—clinking cold with thirty river-iced ingots.*

- *Seen muted:* The dark bench shudders under an unseen heavy drop; cold mist curls off wet blue cloth marks spreading across the wood.
- *Needs:* sound: knock (n 1, heavy wet pouch drop) + bell (30 cold silver ingots clinking inside cloth) · move: yard.front1 bench shivers; lantern dims 25%
- *Finished:* 打那夜起，蓝镖头凡遇没写字号的无名银镖，给多少钱也不接。 / *Captain Lan refuses every escort job paid in unmarked cloth pouches now.*
- *Unfinished:* 一号前排凳上，三十道银锭霜印还没化开。 / *On the first front bench, thirty cold rings of frost are still waiting.*

### 10. `nanny` — 照看小少爷的奶娘 (The little boy's nanny)

- **What they did:** 搬家前在玩具箱底摸出一锭冰冷碎银，偷偷扔进了池塘。 / Found one icy silver ingot in the toy chest and threw it away.
- **Begin:** `drawing`
- **Clue:** 粉墙画满小人，旁边玩具箱里凉得刺手。 / *Chalk figures crowd the wall beside a cold toy chest.*
- **Clue sound:** bell, single small silver coin rattling in wood, every 5 seconds, by drawing

**Chapter 1:** 天亮帮小少爷收玩具箱，她手刚伸进去就摸到块冰疙瘩。 — *Packing the boy's wooden toys at dawn, her fingers struck something freezing cold.*

1. **`puppets` (stare)** 皮影布里竟整整齐齐包着一锭亮晃晃的碎银。 / *Wrapped inside the shadow-puppet cloth sat a single shiny silver ingot.*
2. **`sleeper` (back)** 路过老爷门前她背身快走，孩子还念叨叔叔给的钱。 / *She passed the master's room; the boy said hat-uncle gave him change.*
3. **`alleyLamp` (still)** 她在备弄灯下死攥着冰银子，吓得不敢告诉太太。 / *She gripped the icy silver in the alley, terrified to show Lady Shen.*

> *Sign:* Your lamp dips; a tiny childlike giggle rings briefly before the alley falls dead quiet. *(sound: bell (single bright coin tinkle), then silence (s 0.4); move: servants.alleyLamp flickers once)*

**Chapter 2:** 那锭银子凉得掌心发木，上面印着账房戳，正是那三十两里的一锭。 — *Her palm turned numb holding it—this was no play coin, it was one of the thirty taels.*

1. **`brush` (stare)** 她探头盯住账桌，那袋蓝布银子早就不见了。 / *She peeked into the counting house—the blue pouch was already gone.*
2. **`washing` (back)** 她把银子裹进围裙，背对晾衣杆匆匆往外走。 / *She hid the ingot in her apron and walked fast past the back yard.*
3. **`coffin` (strike 3)** 过祠堂时她轻叩三下木头，求祖宗护住小少爷。 / *Passing the hall she knocked thrice asking the ancestors to keep the boy safe.*
4. **`trunk` (back)** 走近台下暗口，手里银子越发沉，她赶紧背身。 / *The silver felt heavier near the stage hatch; she turned away fast.*
5. **`front4` (raise)** 她在院边举灯张望，找最深的池水想扔掉它。 / *At the yard edge she lifted her light, looking for the deepest pond water.*

> *Sign:* Cold mist curls off your palm as a wet silver glint sinks slowly through the dark. *(sound: puff (small splash), then one faint bell tone below; move: lantern dips 25% for 500 ms)*

**Chapter 3:** 她狠心把碎银甩进深塘，哄小少爷说那只是做了场梦。 — *She flung the silver deep into the pond and told the boy he had dreamed the whole thing.*

1. **`drawer` (stare)** 她去药房盯着抽屉找暖手膏，指尖一直发白。 / *She checked the medicine room for warming salve; her fingers stayed pale.*
2. **`gogame` (still)** 她在假山棋桌边站定，听着池水再没半点波纹。 / *She stood still by the stone board, listening to the quiet water.*
3. **`robesE` (back)** 她背对空戏服快步出去，把小少爷抱上了马车。 / *She hurried past the empty stage robes and lifted the boy into the carriage.*

**Last moment — `gong` (strike 1):** 敲响一下大铜锣。余音未散，一枚湿银钱在你靴尖前滴溜溜狂转，啪地拍平在木板上。 / *Strike the brass gong once. While the brass hums, one tiny wet silver coin spins wildly at your toes and slaps flat.*

- *Seen muted:* The brass gong hums steadily as a bright wet silver disc whirls at your feet on the boards and drops dead flat.
- *Needs:* sound: gong (vel 0.8), pause 600 ms, spinning coin whine (bell high rapid) ending in dry clap · move: stage.gong swings; new: small silver glint spins and stops at boot
- *Finished:* 小少爷还记得叔叔给过银子，奶娘却一口咬定那是块白石子。 / *The boy still remembers his hat-uncle's silver, though the nanny swears it was a pebble.*
- *Unfinished:* 玩具箱最底下，那锭冰凉的找零还在等着谁去摸。 / *At the bottom of the toy chest, one icy tael of change is still waiting.*

## Checked and unsure of

- **Checked:** `node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/toomany-tasks.js` reports `No faults.` across 5 stories (50 tasks), with zero shared `(last.place, last.do)` pairs.
- **Unsure of:** The `judge` last moment in `junior_clerk` uses a damp receipt slip sliding from under the red cloth (`new`); if kept strictly zero-asset, it can reuse the standard lantern dip and paper rustle.
