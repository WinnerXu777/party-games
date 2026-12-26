# The Twelfth Fortune Teller (第十二个算命的) — `twelve_tellers`

**Three best points**

1. Every household member hides a tiny count mismatch—the porter notches a fake twelfth stick, the steward burns a twelfth empty red packet, the clerk stamps a water-written receipt—so nobody compares notes until the master has already obeyed the blind stranger.
2. Zero overlap in last-moment places with Story 1 (`warning_under_stage`), and zero new props (`newThings: {}`).
3. Read aloud and rewritten: `cook`, `laundress`, and `eleventh_teller` were rebuilt around concrete physical objects (the cold twelfth tea bowl, one-way yellow clay prints, a forgotten brass compass) so every room visit feels earned.

## The story

| Part | Chinese | English |
| --- | --- | --- |
| **Question** | 到底是谁告诉老爷，他会死在子时的？ | Who told the old master he would die at midnight? |
| **First bell** | 那年冬天老爷请了十二个算命的，前十一个都说他长寿。 | Twelve fortune tellers came. Eleven promised him a long life. |
| **Midnight** | 第十二个没进过门，却隔着槛报出了老爷床后的窄席。 | The twelfth never stepped inside, yet knew the hiding mat. |
| **Answer 1** | 老爷没信前十一个，偏信了那个不要钱的瞎子。 | He ignored the eleven and believed the blind man who asked no fee. |
| **Answer 2** | 门房后来才说，那天他一共只放进了十一个人。 | Only later did the porter say he had let in eleven. |
| **Answer 3** | 老爷连夜买戏服、雇替角，全是照第十二个人教的办。 | Everything the master did that night followed the twelfth man's advice. |

**New things:** None — uses only existing rooms and places.

## Ten long tasks

| # | ID | Whose | Begin | Hidden | Last moment |
| --- | --- | --- | --- | --- | --- |
| 1 | `old_master` | 沈老爷 / Old Master Shen | `sleeper` | mask | `sleeper` (back) |
| 2 | `porter` | 看大门的门房 / The gate porter | `alleyLamp` | — | `doorIn` (strike 3) |
| 3 | `steward` | 老管家 / The old steward | `tablets` | fan | `ledgers` (raise) |
| 4 | `head_clerk` | 账房陈先生 / Clerk Chen of the Counting House | `clock` | — | `abacus` (strike 3) |
| 5 | `lady_shen` | 沈太太 / Lady Shen | `vanity` | comb | `rice` (raise) |
| 6 | `cook` | 灶房老厨子 / The manor cook | `dinner` | — | `washing` (back) |
| 7 | `eldest_son` | 大少爷 / The eldest son | `robesW` | flute | `screen` (stare) |
| 8 | `nanny` | 照看小少爷的奶娘 / The little boy's nanny | `horse` | — | `drawing` (raise) |
| 9 | `laundress` | 后院洗衣妇 / The manor laundress | `well` | — | `servantGirl` (back) |
| 10 | `eleventh_teller` | 第十一位算命先生 / The eleventh fortune teller | `treeSW` | — | `blank` (stare) |

### 1. `old_master` — 沈老爷 (Old Master Shen)

- **What they did:** 赶走了十一个说长寿的，偏照门外瞎子的话办。 / Dismissed eleven good omens and obeyed the blind stranger at his door.
- **Begin:** `sleeper`
- **Clue:** 长枕面朝里墙摆着，床里却没人睡。 / *A bolster lies turned to the wall where nobody sleeps.*
- **Clue sound:** breath, dry and uneven, every 5 seconds, behind the canopy bed

**Chapter 1:** 前十一个都说他能活到八十，他骂他们全是哄钱的骗子。 — *Eleven fortune tellers promised him eighty years; he called them all liars.*

1. **[hidden: `mask`]** 第十二个教他置办一张无名脸，去台后找出来。 / *The twelfth man told him to buy a blank face. Find it backstage.*
2. **`portraitW` (stare)** 他盯着先父画像发愣，琢磨自己为何怕子时。 / *He looked up at his father's portrait, asking why he feared midnight.*
3. **`bowlBell` (strike 3)** 他敲了三声铜磬求心安，心口还是发沉。 / *He struck the altar bowl three times, yet his dread never lifted.*

> *Sign:* The altar candle dips as if someone blind tapped the floorboards right outside the hall threshold. *(sound: clap, three light bamboo-cane taps outside the doorway; move: hall altar flame dips 40% and returns)*

**Chapter 2:** 黄昏时门外有个瞎子隔槛开口，一口叫破他床后那张窄席。 — *At dusk a blind man spoke through the door and named the mat behind his bed.*

1. **`table1` (still)** 听见竹杖敲青石板，他在院桌边站住不敢动。 / *He froze in the yard listening to a cane tap the stones.*
2. **`ledgers` (raise)** 他举灯翻账架，私下支了三十两现银。 / *He checked the family accounts to draw thirty taels in secret.*
3. **`puppet` (stare)** 他盯着台下无面皮影，盘算找谁替自己穿衣。 / *He stared at the blank puppet, picturing someone wearing his robe.*
4. **`clock` (strike 3)** 他拨乱了堂屋座钟，巴不得子时永远别到。 / *He tried to jam the hall clock before midnight could come.*
5. **`washing` (back)** 他吩咐把好长衫洗给外人穿，背过身去。 / *He ordered his finest robe washed for a stranger, then turned away.*

> *Sign:* Behind the washing pole, a thin cane shadow sweeps once across the wet bricks and vanishes. *(sound: scrape, thin bamboo tip across wet stone; move: backyard.washing sways once)*

**Chapter 3:** 他照话躲在床后插上三道闩，却从没想过那瞎子是谁派来的。 — *He bolted himself behind his bed—and never wondered who the twelfth man worked for.*

1. **`needle` (raise)** 他连自己的茶都拿银针试，满宅谁也不信。 / *He tested even his own tea with silver, trusting nobody left.*
2. **`chimes` (strike 3)** 他敲三声石磬，像极了那根竹杖点地的声儿。 / *He struck the stones three times, echoing the blind man's cane.*
3. **`vanity` (stare)** 他照了照太太镜子，怕自己脸上早带了死气。 / *He glanced into his wife's mirror to see if he already looked dead.*

**Last moment — `sleeper` (back):** 背对老爷的架子床。门外竹杖轻点三下，干哑的嗓音贴墙报出床后窄席的寸数。 / *Turn your back on the master's bed. A cane taps thrice outside the sill, and a dry whisper measures the mat behind you.*

- *Seen muted:* The bed curtain draws inward a finger's width while your lantern sinks; when you turn, the bolster's cap sits angled toward the wall crack.
- *Needs:* sound: clap (3 soft cane taps), then whisper (len 6) right behind the headboard · move: master.bolster shifts to pose 1; lantern dims to 25% and returns
- *Finished:* 沈老爷熬过了那个子时，往后夜夜都怕听见竹杖响。 / *Old Master Shen lived past midnight—yet still listens for a bamboo cane.*
- *Unfinished:* 架子床后那张窄席，还留着躲藏人的余温。 / *Behind the canopy bed, a thin mat is still warm for someone hiding.*

### 2. `porter` — 看大门的门房 (The gate porter)

- **What they did:** 明明只放进了十一个人，怕挨骂硬改成十二。 / Let in only eleven fortune tellers, then wrote twelve to avoid a beating.
- **Begin:** `alleyLamp`
- **Clue:** 备弄暗灯一跳，竹签刚好十一根。 / *A dim alley wick sputters near tally sticks cut to eleven.*
- **Clue sound:** clap, dry bamboo tally clack, every 5 seconds, at the alley lamp

**Chapter 1:** 每放进一个算命的，他就在竹签上划一道。 — *He notched one bamboo stick for every fortune teller who crossed the gate.*

1. **`front1` (raise)** 他提灯领着前几个先生穿过冷院子，举灯照照。 / *He guided the first callers across the cold yard with his pole lamp.*
2. **`portraitW` (stare)** 傍晚十一个都走了，他望进堂屋看还有没有人。 / *By dusk eleven had left; he checked inside the hall for stragglers.*
3. **`drum` (strike 3)** 他拍了三下鼓报平安，表示大门已经落闩。 / *He tapped the drum three times to signal the gate was barred.*

> *Sign:* Dust jumps once on the drumhead on its own, as if a twelfth tap fell right after yours. *(sound: drum, very soft single beat, 600 ms after yours; move: lantern flickers once, 350 ms)*

**Chapter 2:** 老爷大喊第十二个瞎子说了真话，门房怕挨打，连忙顺口应下。 — *When the master shouted about the twelfth blind man, the porter swore he let him in.*

1. **`passageLamp` (still)** 他站在东暗道灯下听，疑心瞎子翻墙进来的。 / *He checked the east passage to see if a blind man climbed the wall.*
2. **`abacus` (strike 3)** 他在柜台又拨了一遍签数，怎么算都少一个。 / *He counted his eleven notches again at the counter—still short by one.*
3. **`dinner` (raise)** 他举灯照堂屋地砖，只看见十一个人的湿脚印。 / *He held his lamp in the hall, seeing eleven wet footprints melt away.*
4. **`trunk` (back)** 他下台搜了一圈，背对立箱浑身发冷。 / *He searched below stage, turned his back on the trunk, and shivered.*
5. **`well` (stare)** 他伏在井沿往下看，生怕暗处藏着第十二人。 / *He peered down the well, afraid someone was hiding on the ledge.*

> *Sign:* The winch rope sways sideways once while a faint blind-man's tap echoes from the far side of the wall. *(sound: clap, two crisp taps beyond the back wall; move: backyard.well winch turns 8 deg)*

**Chapter 3:** 为了圆谎，他在竹签上硬多刻了一道，补齐了十二个。 — *He carved a twelfth notch into his stick so his count would match his lie.*

1. **`figure` (back)** 他背对药房铜人，嫌它站得太安静。 / *He turned from the bronze figure, hating how still it stood.*
2. **`gogame` (still)** 石桌边摆着十一颗白子，他停脚不敢再数。 / *He paused in the grotto where eleven white stones sat in a line.*
3. **`drawing` (raise)** 他举灯照见孩子墙上的大帽，心里咯噔一下。 / *He shone his lamp on the wall and saw the wide hat drawn.*

**Last moment — `doorIn` (strike 3):** 敲三下入相门。门外竹杖轻点一下，杖尖顺着门缝慢慢探进来，停在你靴尖前。 / *Knock three times on the stage entrance door. A thin bamboo cane taps once outside, then slides slowly under the sill toward your boot.*

- *Seen muted:* Dust parts along the bottom gap of the door as a thin pale cane tip slides half a foot across the floor toward your feet.
- *Needs:* sound: clap (single bamboo tap outside), then scrape (slow bamboo dragging across wood) · move: new: thin bamboo tip slides 15 cm under doorIn sill
- *Finished:* 搬家那早，门房把那根刻了十二道的竹签扔进了灶火。 / *The porter burned his twelve-notch stick the morning they fled.*
- *Unfinished:* 关死的大门外，第十二个人还在拿竹杖点地。 / *Outside the shut gate, a twelfth caller is still tapping to be counted.*

### 3. `steward` — 老管家 (The old steward)

- **What they did:** 只包了十一份卦金，却在托盘里摸出第十二个空封。 / Prepared eleven silver envelopes and found a twelfth already opened empty.
- **Begin:** `tablets`
- **Clue:** 冷牌位旁红纸轻响，原只摆了十一份封。 / *Red paper rustles beside cold tablets where eleven envelopes sat.*
- **Clue sound:** rustle, crisp red paper, every 5 seconds, by the ancestral tablets

**Chapter 1:** 他亲手包了十一份红纸卦金，不多不少正好十一份。 — *He wrapped eleven red packets of silver for the eleven guests invited.*

1. **[hidden: `fan`]** 台后落了把算命先生用的折扇，找出来。 / *A fortune teller's folded fan was left behind backstage. Find it.*
2. **`dinner` (raise)** 他举灯照托盘，十一个红封摆得整整齐齐。 / *He held his lamp over the tray—eleven red packets sat in neat rows.*
3. **`bells` (strike 3)** 他摇铃三下，叫门房把最后一位先生送出去。 / *He rang three times to summon the porter for the last caller.*

> *Sign:* One red paper corner peeks out from beneath the bell board, empty and creased flat. *(sound: rustle, brief paper fold behind the board; move: servants.bell1 sways gently)*

**Chapter 2:** 老爷要第十二份赏钱时，托盘顶上已经平平摆着个拆空的红纸封。 — *When the master asked for a twelfth packet, an empty red wrapper already lay on top.*

1. **`brush` (stare)** 他盯着账桌，想查谁私下多折了一个红封。 / *He checked the clerks' desk to see who had folded an extra envelope.*
2. **`curtainE` (back)** 戏台幕布冷风一鼓，他背过身快步走开。 / *Backstage the curtain billowed cold; he turned his back and hurried on.*
3. **`sluice` (strike 3)** 他下台查锁，敲了三下铁水轮听动静。 / *He inspected the cellar lock, striking the wheel to check for rust.*
4. **`table2` (still)** 他在院桌边坐定，怎么也想不起第十二张脸。 / *He sat still at the yard table trying to remember a twelfth face.*
5. **`portraitE` (stare)** 他抬头看画像，记起那位瞎子根本没抬过眼。 / *He looked up at the portrait—every caller had looked at the floor.*

> *Sign:* The east portrait tilts slightly crooked while dry red paper dust sifts from behind its frame. *(sound: scrape, small wood frame slipping; move: living.portraitE tilts 4 deg)*

**Chapter 3:** 他把那只空红封悄悄烧进火盆，压根没敢禀报老爷。 — *He threw the empty red packet into the brazier and never told the master.*

1. **`dressing` (back)** 他背对假山暗镜，怕里头站着第十二个人。 / *He turned his back on the grotto glass, afraid of who stood behind.*
2. **`drawer` (stare)** 他盯着刮掉字的药屉，确认私房银子没少。 / *He checked the scraped medicine drawer where the master hid spare silver.*
3. **`coffin` (strike 3)** 他轻叩三下棺木，暗自求那瞎子算错了卦。 / *He knocked thrice on the coffin wood, praying the blind man was wrong.*

**Last moment — `ledgers` (raise):** 举灯照向账本架。十一行卦金墨迹工整，第十二行空着，只印了一枚冷干的指印。 / *Raise your lantern to the accounts wall. Eleven entries dry in neat ink; the twelfth line holds only a cold dry thumbprint.*

- *Seen muted:* Under your lifted flame an open ledger page flips back by itself; eleven neat lines appear, and a pale damp thumbprint blooms on line twelve.
- *Needs:* sound: rustle (single crisp page turn), then dull stamp (knock n 1, soft) · move: counting.ledgers open page flips; new: pale mark fades onto line 12
- *Finished:* 从此以后，老管家封红纸包前总要来回数两遍。 / *The steward still counts every red envelope twice before sealing it.*
- *Unfinished:* 账架上，第十二行还空着，一文钱也没填。 / *On the counting shelf, a twelfth line waits without a single silver coin.*

### 4. `head_clerk` — 账房陈先生 (Clerk Chen of the Counting House)

- **What they did:** 见第十二张收条拿清水写就、干了无字，照样盖章合了账。 / Saw a twelfth receipt written in clear water and stamped the book shut.
- **Begin:** `clock`
- **Clue:** 停了的铜针轻颤，旁边摊着一本旧账。 / *Stopped brass hands tremble softly beside an open receipt book.*
- **Clue sound:** clap, single dry clock tick, every 4 seconds, at the hall clock

**Chapter 1:** 他把前十一个算命先生的姓氏、住处、卦金记得清清楚楚。 — *He logged eleven fortune tellers by surname, street, and silver paid.*

1. **`front3` (raise)** 他举灯送第十一位先生出门，看着他出了院。 / *He walked out to watch the eleventh man leave through the yard.*
2. **`servantBoy` (back)** 经过祠堂时，他照旧背对纸童快步走过。 / *Passing the hall, he kept his back to the paper boy.*
3. **`well` (stare)** 他在这口井打水研墨，低头瞧一瞧。 / *He dipped fresh water for his inkstone here. Look down.*

> *Sign:* Black ink rings spread across the well water for a second, then clear back to plain dark water. *(sound: puff, quiet splash far down the shaft; move: lantern dims 20% and returns)*

**Chapter 2:** 可桌角多出第十二张纸，竟是用清水写的字，一吹干全没了。 — *On his desk lay a twelfth slip brushed in plain water—its writing vanished dry.*

1. **`ledgers` (raise)** 他把湿纸举到灯前，只见三个水字慢慢干没了。 / *He held the damp slip to the lamp and watched three characters vanish.*
2. **`alleyLamp` (still)** 他在备弄灯下等门房，想问是谁递的纸条。 / *He waited in the alley to ask the porter who brought the slip.*
3. **`puppet` (stare)** 他找伙计问话，无意望见台下无面皮影。 / *Looking for the stray clerk, he glanced below stage at the blank puppet.*
4. **`horse` (back)** 路过小孩房木马一响，他赶紧背过身去。 / *He passed the nursery door, turning his back when the horse creaked.*
5. **`zither` (strike 3)** 他在戏台拨了三下琴弦，想把糊涂账抛开。 / *On the stage he plucked three strings to clear his head.*

> *Sign:* A fourth zither string vibrates visibly on its own, though your fingers never touched it. *(sound: pluck (i 2), slow and deep, alone; move: stage.zither trembles briefly)*

**Chapter 3:** 为了合上总账，他在那张白纸上照旧摁了红印。 — *He stamped the blank page anyway so the master's column would balance.*

1. **`needle` (raise)** 他举灯照过银针，指尖还沾着没干的印泥。 / *He held his lamp over the silver pin, checking his own shaking ink.*
2. **`gogame` (still)** 他在残局棋盘旁停住，像自己没合拢的账。 / *He lingered by the unfinished board, unable to finish his column.*
3. **`robesE` (back)** 他背对刚挂起的戏服，狠心合上了账册。 / *He turned his back on the newly hung stage robes and closed his book.*

**Last moment — `abacus` (strike 3):** 拨响三下铁算盘。十一颗算珠齐齐归左，空档上却啪地自己滑下来第十二颗。 / *Strike the iron abacus three times. Eleven beads slide left neatly, then a twelfth bead clicks down from an empty rod.*

- *Seen muted:* Eleven iron beads rest neatly against the frame; after a beat of silence, one top bead snaps down by itself with a bright spark of lantern light.
- *Needs:* sound: clap (rapid wooden clatter of beads), pause 600 ms, then single loud sharp clap · move: counting.abacus beads shift; extra bead drops at end
- *Finished:* 打那以后，陈先生经手的每本账，总差着那一笔。 / *Every ledger Clerk Chen has kept since comes out one coin off.*
- *Unfinished:* 铁算盘上，第十二颗珠子还在自己往下滑。 / *On the iron abacus, a twelfth bead is still sliding down by itself.*

### 5. `lady_shen` — 沈太太 (Lady Shen)

- **What they did:** 连掷三次圣杯全是不准，却藏起来没告诉老爷。 / Threw moon blocks that answered no thrice and hid them from her husband.
- **Begin:** `vanity`
- **Clue:** 樟脑香缠着镜布，底下藏着半面冷镜。 / *Camphor lingers beside a cloth that hides a pale mirror.*
- **Clue sound:** rustle, light silk sliding on wood, every 5 seconds, at the vanity

**Chapter 1:** 她压根不信那瞎子的鬼话，偷偷去祠堂问祖宗。 — *She never trusted the blind man's words and asked the ancestors herself.*

1. **[hidden: `comb`]** 她心里发慌，把木梳落在了台后，替她寻回。 / *She gripped her wooden comb while praying backstage. Find it.*
2. **`tablets` (stare)** 她盯着祖宗牌位默祷，问这一劫到底真不真。 / *She begged the family tablets to tell her if the danger was real.*
3. **`washing` (back)** 丫鬟替外人洗老爷长衫时，她背过身去。 / *She turned her back when the maid washed her husband's robe for another.*

> *Sign:* Two wooden moon-block shadows rock gently on the ground beside your lantern halo. *(sound: clap, two hollow wooden clacks like dropped moon blocks; move: lantern dips 25% for 500 ms)*

**Chapter 2:** 她连掷三次木杯，三回全扣着面，明明白白叫他们别照办。 — *Three times she dropped the moon blocks: every answer fell flat no.*

1. **`dinner` (raise)** 她举灯看饭桌，心里数着全家五口人。 / *She raised her lamp over the family table, counting five safe seats.*
2. **`bells` (strike 3)** 她摇铃想叫停雇戏子，话到嘴边又咽了回去。 / *She rang for the steward to stop the actor, then held her tongue.*
3. **`brush` (stare)** 她在账桌看见老爷颤着笔写下的雇契。 / *She saw her husband's trembling handwriting on the hire slip.*
4. **`trunk` (back)** 台下泛上来的潮气让她发慌，她背过身走开。 / *She hated the damp smell rising from below stage and turned away.*
5. **`puppets` (stare)** 她盯着小儿子的皮影箱，不敢在孩子前露怯。 / *She watched her little boy's puppet box, afraid to alarm him.*

> *Sign:* Behind the little screen, two curved shadows flip face-down together and lie still. *(sound: clap, two soft wood clicks inside the box; move: child.puppets candle glows briefly and dies)*

**Chapter 3:** 见老爷怕成那样，她藏起木杯没拦着，眼睁睁看他照瞎子的话办。 — *Seeing her husband's fear, she hid the wooden blocks and let him obey the twelfth man.*

1. **`figure` (back)** 她去药房拿安神丸，背对铜人匆匆退出。 / *She kept her back to the dark bronze figure while fetching camphor.*
2. **`blank` (stare)** 她望着无名碑发呆，不明白那瞎子到底图谁。 / *She stared at the blank stone, wondering whom the twelfth man meant.*
3. **`sleeper` (back)** 她帮着把长枕塞进被窝，背对着带上了房门。 / *She helped lay the bolster under his quilt, then left without turning.*

**Last moment — `rice` (raise):** 举灯照向祠堂供碗。两块木杯自己翻了个面，接着稳稳立在了尖刃上。 / *Raise your lantern over the altar bowl. Both wooden moon blocks flip on their own—then stand upright on their thin edges.*

- *Seen muted:* Your flame dips; both wooden moon blocks beside the rice bowl clatter over, then balance straight upright on their narrow rims.
- *Needs:* sound: clap (two wooden block tumbles), pause 400 ms, silence (s 0.4) · move: hall.rice moon blocks flip and stand upright
- *Finished:* 打那夜起，沈太太再没求过一次签问过一次卦。 / *Lady Shen never asked another omen after that winter night.*
- *Unfinished:* 供碗旁边，那对木杯还扣着面说不行。 / *Beside the altar rice, the wooden blocks are still answering no.*

### 6. `cook` — 灶房老厨子 (The manor cook)

- **What they did:** 听见咳嗽多端了第十二碗茶，转眼冷空便砸了。 / Set out a twelfth cup for a cough and smashed it cold.
- **Begin:** `dinner`
- **Clue:** 八仙桌飘着淡姜味，多摆了一只碗。 / *Warm ginger hangs over a table laid with one extra bowl.*
- **Clue sound:** scrape, bowl rim on lacquer, every 5 seconds, at the dinner table

**Chapter 1:** 天冷得冻手，他照人数沏了十一碗滚热姜茶。 — *He brewed eleven bowls of hot ginger tea against the winter chill.*

1. **`table3` (still)** 他站在院桌旁候着，看十一位先生喝完茶。 / *He waited by the yard bench while the eleven callers drank.*
2. **`portraitW` (stare)** 听见堂屋一声干咳，他盯着画像却没瞧见人。 / *Hearing a dry cough indoors, he checked the hall and saw nobody.*
3. **`gong` (strike 1)** 他端着第十二碗茶路过戏台，衣摆碰响了铜锣。 / *He brushed the brass gong carrying a twelfth bowl out to the stage.*

> *Sign:* The brass gong hums gently without swinging, while a cold ring of water forms on the floorboards beside your foot. *(sound: gong, faint harmonic hum (vel 0.2); move: stage.gong quivers 2 deg)*

**Chapter 2:** 他把滚茶放在石栏上，刚一转身，碗竟冰凉见底了。 — *He set the hot bowl on the stone rail; one breath later it stood freezing and dry.*

1. **`well` (stare)** 他捧着冰冷的空碗走到井口，发着怔往下看。 / *He carried the icy bowl to the well, staring into the dark water.*
2. **`ledgers` (raise)** 他举灯核对茶水账，上头明明只记了十一碗。 / *He checked the kitchen tally in the counting room: only eleven cups.*
3. **`alleyLamp` (still)** 后门外竹杖轻点着走过，他在灯下屏气站住。 / *He stood still in the alley while bamboo tapped past the back gate.*
4. **`sluice` (strike 3)** 他把碎瓷片扔进暗沟，敲了三下铁轮压惊。 / *He dropped the chipped shards down the drain and struck the wheel.*
5. **`servantBoy` (back)** 他端着空托盘经过祠堂，背对纸童快步走开。 / *He hurried back past the hall paper boy with his back turned.*

> *Sign:* The paper boy's painted head tilts a fraction toward the kitchen lane while cold mist curls from the hall floor. *(sound: rustle, dry paper crackling once; move: hall.servantBoy head turns 10 deg)*

**Chapter 3:** 他对管家咬死只沏了十一碗，把第十二只的碎瓷藏得严严实实。 — *He swore to the steward he had brewed eleven cups and hid the broken pieces.*

1. **`drawer` (stare)** 他去药房找老姜驱寒，盯着空抽屉手指发僵。 / *He searched the apothecary for dried ginger, fingers stiff with cold.*
2. **`chimes` (strike 3)** 他轻敲三声石磬，脆得像摔碎的那只瓷碗。 / *He tapped the stones three times; they rang like cracked porcelain.*
3. **`front4` (raise)** 他举灯照前排空凳，没坐人却像刚挪动过。 / *He shone his lamp across the yard seats—all empty, yet one felt warm.*

**Last moment — `washing` (back):** 背对晾衣杆。十一滴水匀匀落上青石，第十二滴却贴着耳后掉下，还带着一声瓷碗轻碰。 / *Turn your back on the washing pole. Eleven drops fall evenly onto stone—then a twelfth drops right behind your ear with a porcelain clink.*

- *Seen muted:* Your lantern shrinks as a cold wet spot darkens the stone directly behind your heel; the washing pole dips once as if weighted.
- *Needs:* sound: pluck (high soft drops x 4), pause 500 ms, single clear ceramic clink (bell vel 0.25) close behind · move: backyard.washing dips 3 cm and rebounds
- *Finished:* 老厨子后来隔三岔五故意摔一只碗，再不敢留齐整双数。 / *The cook broke one bowl on purpose every week until his stack stayed odd.*
- *Unfinished:* 灶房门槛边，第十二只冷碗还空着等人盛茶。 / *On the kitchen threshold, a twelfth dry bowl is still waiting to be filled.*

### 7. `eldest_son` — 大少爷 (The eldest son)

- **What they did:** 照抄了瞎子开的替身规矩，却不敢问爹那人住哪儿。 / Copied down the blind man's stage rules without asking who wrote them.
- **Begin:** `robesW`
- **Clue:** 黑漆漆的台后，空戏服袖子自己轻轻晃。 / *Empty silk sleeves stir in the dark behind the stage.*
- **Clue sound:** rustle, silk sleeves brushing, every 5 seconds, at the west robes

**Chapter 1:** 爹递给他一张古怪单子：雇无名戏子，子时唱满一场。 — *His father handed him a slip of strange rules: one nameless actor, one midnight play.*

1. **[hidden: `flute`]** 那瞎子腰间插着支冷竹笛，去台后找出来。 / *The blind man carried a cold bamboo flute. Find its twin backstage.*
2. **`front5` (raise)** 他举灯照前排，照规矩把前排全空出来。 / *He measured the front row by lantern light, leaving every chair empty.*
3. **`clock` (strike 3)** 他对着座钟连拨三下，算准老爷咳嗽的节拍。 / *He timed his father's cough against the hall clock three times.*

> *Sign:* A dry cough echoes softly from the empty corridor, matching your exact rhythm. *(sound: breath (short dry rasp) from the veranda doorway; move: living.clock pendulum swings once)*

**Chapter 2:** 单子上竟连戏台底下的暗门都写着，外人根本无从晓得。 — *The blind man's slip described the stage trapdoor—which no outsider knew existed.*

1. **`vanity` (stare)** 他借母亲镜子比划替身身段，盯住镜心。 / *He borrowed his mother's mirror to test the actor's face.*
2. **`trunk` (back)** 他下台看过一眼暗门，背对立箱心里发毛。 / *He checked below the stage and turned his back on the tall trunk.*
3. **`abacus` (strike 3)** 他手抖着在算盘上打清三十两雇金。 / *He counted out thirty silver taels with shaking hands.*
4. **`puppets` (stare)** 他盯着弟弟的皮影，觉着全家都在被人牵线。 / *He watched his brother's puppets and felt like one himself.*
5. **`passageLamp` (still)** 他在暗道灯下停住脚，差点回头撕了那张单子。 / *He paused behind the altar, almost turning back to tear the slip.*

> *Sign:* The passage flame leans hard toward the stage as though something inhaled down the hall. *(sound: breath (deep inhale, vel 0.6) from behind the altar; move: hall.passageLamp flame dims to 20% and flares back)*

**Chapter 3:** 他一心只想救爹，便咬牙照着陌生瞎子的字条一步步办了。 — *He wanted to save his father, so he obeyed every word on the stranger's list.*

1. **`needle` (raise)** 他去药房找润嗓子的药，举灯晃过银针。 / *He fetched bitter herbs for the actor's throat beside the silver pin.*
2. **`dressing` (back)** 他背对石洞暗镜退出来，不敢多看里面。 / *He stepped out of the hidden dressing alcove without looking back.*
3. **`drum` (strike 3)** 他敲了三下鼓点，亲手把无名戏子请上了台。 / *He tapped the drum three times to summon the nameless actor on.*

**Last moment — `screen` (stare):** 盯住台后彩画屏风。画上闭着眼的判官微微偏头朝向你，木板后头竹杖笃地一点。 / *Stare at the painted screen. One painted judge turns its closed eyes straight at you, and a bamboo staff taps once behind the wood.*

- *Seen muted:* One leaf of the painted screen eases open a finger's width; through the dark seam a thin pale cane rests upright before vanishing.
- *Needs:* sound: creak (tiny hinge groan), pause 400 ms, single crisp bamboo tap (clap) behind screen · move: stage.screen leaf opens 4 deg and shuts
- *Finished:* 大少爷一直把那张规矩单子折在袖里，连烧都不敢烧。 / *The eldest son kept the slip folded in his sleeve, afraid to burn it.*
- *Unfinished:* 彩画屏风后，第十二个人写的规矩还在等下一场。 / *Behind the painted screen, the twelfth man's rules are still waiting to be played.*

### 8. `nanny` — 照看小少爷的奶娘 (The little boy's nanny)

- **What they did:** 听见墙外瞎子竹杖笃笃点地，却捂住小少爷的嘴没作声。 / Heard a blind man's cane tap outside the nursery wall and hushed the boy.
- **Begin:** `horse`
- **Clue:** 空墙角里，油漆木马自己轻轻晃着。 / *Painted wood rocks slowly in an empty corner.*
- **Clue sound:** lid, single tiny wood rock, every 5 seconds, at the rocking horse

**Chapter 1:** 天刚擦黑，孩子房外墙根传来一根竹杖笃笃点地的声儿。 — *At dusk a cane tapped slowly along the nursery plaster outside.*

1. **`portraitW` (stare)** 她先去堂屋瞧了一眼，十一个先生早走净了。 / *She checked the hall first; eleven callers had already walked out.*
2. **`alleyLamp` (still)** 她在备弄灯下站定细看，黑巷子里空无一人。 / *She stood still in the servants' alley, yet the lane stood empty.*
3. **`rice` (raise)** 她举灯去祠堂供桌前，替小少爷点了支平安香。 / *She carried her lamp to the altar to burn a stick of safety incense.*

> *Sign:* Thin incense smoke drifts straight sideways toward the nursery door, though no draft blows. *(sound: clap, three slow distant cane taps down the alley; move: lantern dims 20% for 500 ms)*

**Chapter 2:** 小少爷指着窗纸说，外头那个闭眼的叔叔正挨扇数窗户。 — *The boy pointed at the window and said the blind uncle was counting windows.*

1. **`vanity` (stare)** 她忙去太太房报信，镜里一闪而过条高影子。 / *She hurried to the lady's room, catching a tall shadow in the glass.*
2. **`curtainW` (back)** 路过戏台院子时，她背对黑幕布赶紧抱紧包袱。 / *Crossing the stage yard, she turned her back on the dark curtain.*
3. **`ledgers` (raise)** 她举灯去账房问还留没留客，伙计都直摇头。 / *She asked the clerks if another guest was staying; they shook their heads.*
4. **`puppet` (stare)** 她望见台下无面皮影，看着那光脸直打冷战。 / *She looked down at the blank puppet, shivering at its smooth face.*
5. **`bells` (strike 3)** 锁门前她试拉了三下铃绳，怕半夜喊不来人。 / *She tested the nursery bell cord three times before locking up.*

> *Sign:* The nursery bell stops swinging, yet a soft knuckle taps the wooden panel right behind it. *(sound: knock (n 2), gentle, from inside the wall behind the bells; move: servants.bell3 trembles briefly)*

**Chapter 3:** 她捂住小少爷的嘴，叫他别把外头数窗户的瞎子告诉老爷。 — *She told the boy to hide his drawings and never tell his father who tapped outside.*

1. **`figure` (back)** 她去药房抓安神茶，背对铜人一刻没敢停。 / *She grabbed calming tea from the apothecary, back to the bronze man.*
2. **`gogame` (still)** 她在假山石桌边站定，等墙外竹杖声消了才回。 / *She waited in the rock passage until the tapping stopped outside.*
3. **`sleeper` (back)** 路过老爷门前，她背对着悄悄走过，没敢敲门。 / *She passed the master's bolted door without knocking to warn him.*

**Last moment — `drawing` (raise):** 举灯照向孩子壁画。墙根排着十一道小竖杠，第十二个拄竹杖的高影正站在床边。 / *Raise your lantern to the wall drawings. Eleven tiny sticks line the plaster—and a twelfth tall figure with a cane stands beside the bed.*

- *Seen muted:* As your lantern rises, a twelfth tall charcoal figure holding a thin cane darkens on the plaster right behind the drawn family.
- *Needs:* sound: scrape (charcoal scratching plaster), then one soft bamboo tap (clap) behind you · move: child.drawing switches to figure-closer state
- *Finished:* 奶娘往后每晚熄灯前，总要先趴窗缝看看墙根。 / *The nanny still checks under every window ledge before turning out the lamp.*
- *Unfinished:* 孩子房外墙根，那根竹杖还在挨扇数窗户。 / *Along the nursery plaster, a blind cane is still counting the windows.*

### 9. `laundress` — 后院洗衣妇 (The manor laundress)

- **What they did:** 见后门黄泥脚印只进不出，吓得全扫进井里没敢说。 / Swept one-way clay tracks off the back sill and dumped them down the well.
- **Begin:** `well`
- **Clue:** 黑井口青石上，抹着一溜湿黄泥。 / *Yellow graveyard mud smears wet stone beside a dark shaft.*
- **Clue sound:** step (wood false), single wet squelch, every 5 seconds, at the well

**Chapter 1:** 前十一个算命先生都走铺石正门，靴底干干净净。 — *Every fortune teller came by the paved front gate with spotless boots.*

1. **`washing` (back)** 她在后院晾杆下捶衣服，一直背对着后门。 / *She beat sheets at the pole with her back to the back door.*
2. **`table4` (still)** 院里忽飘来股湿坟土味，她在桌旁停住抽鼻。 / *She paused by the yard bench when wet grave-earth filled the air.*
3. **`doorOut` (strike 3)** 她敲三下出将门，问里头是谁踩了黄泥进来。 / *She knocked at the stage exit asking who tracked mud indoors.*

> *Sign:* One pale smear of yellow clay appears freshly on the wooden threshold beneath the door. *(sound: step (wood true), one heavy damp step behind the closed door; move: new: yellow mud smear fades onto sill)*

**Chapter 2:** 湿黄泥脚印笔直踩进宅里，来回细看，却只有进去的没有出来的。 — *Wet clay prints walked straight indoors—and not a single pair walked back out.*

1. **`portraitE` (stare)** 她顺泥印追进堂屋，脚印竟停在这幅画像下。 / *She tracked the yellow prints into the hall; they halted under this frame.*
2. **`abacus` (strike 3)** 她拍三下算盘喊账房来看，屋里没人应。 / *She struck the counter abacus calling for clerks, yet nobody answered.*
3. **`trunk` (back)** 台下梯档也沾着黄泥，她背对立箱不敢细看。 / *Yellow mud smudged the cellar ladder; she backed away from the trunk.*
4. **`drawing` (raise)** 她举灯照亮孩子房墙角，地上沾着几点湿黄泥。 / *She held her lamp to the nursery wall—yellow specks clung to the floor.*
5. **`alleyLamp` (still)** 她攥着扫帚站在备弄灯下，听着风声发抖。 / *She waited under the alley lamp, clutching her broom in the dark.*

> *Sign:* Your lamp flickers; two damp yellow specks appear on the floor right beside your boot. *(sound: step (wood true), wet, twice, stopping close behind; move: lantern dips 30% for 600 ms)*

**Chapter 3:** 怕管家怪她没扫干净地，她赶紧把那串只进不出的泥全扫进井里。 — *Afraid of being scolded for a dirty floor, she swept every track down the well.*

1. **`drawer` (stare)** 她去药房看有没有泥印，只盯见干药屉。 / *She checked the medicine room for mud—only dry herbs lay there.*
2. **`chimes` (strike 3)** 她敲三下石磬壮胆，好把寒气赶走。 / *She tapped the chimes three times to shake off the chill.*
3. **`front2` (raise)** 她举灯照遍前院石板，干干净净像没人来过。 / *She shone her lamp over clean yard stones—as if nobody had come.*

**Last moment — `servantGirl` (back):** 背对纸丫鬟。湿泥在背后吧唧响了一声；你回头看时，一串黄泥脚印笔直踩进了实墙里。 / *Turn your back on the paper maid. Wet clay squelches one step behind you; when you look, yellow tracks walk straight into the wall.*

- *Seen muted:* When you look back, the paper maid stands untouched, while three wet yellow footprints lead from your heels straight into solid brick.
- *Needs:* sound: step (wood false, wet, vel 1.0) twice behind you, then silence (s 0.3) · move: new: 3 yellow mud footprints appear leading into hall wall
- *Finished:* 接连半个月，后院井里打上来的水都带着一股黄泥腥。 / *For weeks after, water drawn from the back well tasted faintly of yellow clay.*
- *Unfinished:* 后门门槛边，新踩出来的黄泥脚印还朝屋里指着。 / *By the back sill, fresh yellow clay tracks still point indoors.*

### 10. `eleventh_teller` — 第十一位算命先生 (The eleventh fortune teller)

- **What they did:** 折返找罗盘，听见瞎子就在前间，抓包袱就逃。 / Returned for his brass compass, heard the blind man ahead, and fled silent.
- **Begin:** `treeSW`
- **Clue:** 墙角老树下枯叶打转，曾站过个闭眼人。 / *Dead leaves spin under a corner tree where a blind man stood.*
- **Clue sound:** rustle, dry leaves swirling slowly, every 5 seconds, at the southwest tree

**Chapter 1:** 他说完九十高寿出门，走到巷口才摸出罗盘落在宅里。 — *He promised the master ninety years, left the gate—then missed his brass compass.*

1. **`front2` (raise)** 他折回黑院子，举灯挨张长凳找自己的罗盘。 / *Slipping back into the dark yard, he raised his light along the benches.*
2. **`zither` (strike 3)** 黑灯瞎火撞上古琴，三根弦发出闷哑的声。 / *He bumped the stage zither in the dark; three strings rang flat.*
3. **`tablets` (stare)** 他望向祠堂供桌，罗盘不在，香火也早断了。 / *He checked the hall altar—his compass was gone, and the incense dead.*

> *Sign:* Cold ash drifts upward off the unlit altar bowl before falling back flat. *(sound: puff, dry ash whisper across wood; move: hall.tablets middle plaque eases 1 cm forward and back)*

**Chapter 2:** 他每推开一间屋，满鼻都是湿坟土味，竹杖声总比他快一步。 — *Every room he entered smelled of wet grave clay—a cane tapped just one room ahead.*

1. **`robesE` (back)** 台后传来竹杖点地，他背对戏服缩在暗处。 / *The blind man's cane tapped backstage; he turned his back behind the robes.*
2. **`brush` (stare)** 他在账桌边找回罗盘，指针正对着湿墨乱转。 / *In the counting room he found his brass compass spinning beside wet ink.*
3. **`sluice` (strike 3)** 听见台下也有竹杖响，他慌乱敲了三下铁轮。 / *Hearing a cane tap under the boards, he struck the wheel in panic.*
4. **`alleyLamp` (still)** 听见老爷门前响起慢步子，他在备弄灯下僵住。 / *He froze in the dark alley as slow steps passed the master's door.*
5. **`dinner` (raise)** 他举灯照见六只碗，心里猛地明白第十二人是谁。 / *He raised his lamp across the six bowls, finally knowing the twelfth man.*

> *Sign:* The sixth stool shifts an inch closer to the table while your flame pulls thin. *(sound: scrape, light stool leg on tile; move: living.stool6 shifts 3 cm)*

**Chapter 3:** 他一把抓起罗盘，攥着银封夺门而逃，压根没敢回头叫醒老爷。 — *He snatched his compass, clutched his silver fee, and fled without warning the master.*

1. **`puppets` (stare)** 他绕过孩子房往外逃，临走瞥了一眼皮影布。 / *He cut past the nursery, staring once at the silent puppet screen.*
2. **`figure` (back)** 头一声钟响时，他背对药房冲向后山暗路。 / *He turned his back on the dark apothecary as the first bell sounded.*
3. **`rice` (raise)** 最后举灯照过供碗，他只顾着求自己平安出去。 / *Passing the altar bowl one last time, he whispered a prayer for himself.*

**Last moment — `blank` (stare):** 盯住无名石碑。一道看不见的指痕在灰上慢慢划出你的生辰，划到子时猛地停住。 / *Stare at the blank stone tablet. A pale blind finger traces your own birth-hour across the dust—and stops dead at midnight.*

- *Seen muted:* Fine grey dust parts slowly in a vertical stroke down the blank stone as if drawn by a fingertip, ending in a sharp horizontal scratch.
- *Needs:* sound: scrape (thin stone scratch, 1.5 s), then single bamboo tap (clap) right behind you · move: grotto.tablet tilts 3 deg; new: chalk stroke appears down dust
- *Finished:* 没到过年，第十一位算命先生就收了摊子回乡了。 / *The eleventh fortune teller gave up his stall before New Year.*
- *Unfinished:* 宅门外头，那位瞎子还在等第十一个走远。 / *Outside the manor gate, a blind man is still waiting for the eleventh to leave.*

## Rewritten after reading aloud

- `cook`: tightened around hearing a cough, setting a twelfth hot bowl of ginger tea on the stone rail, finding it bone-cold and dry one breath later, and smashing the shards down the cellar drain.
- `laundress`: removed a clumsy mid-step aside in Chapter 2 and tightened the dread around yellow graveyard-clay footprints that walk straight indoors and never walk back out.
- `eleventh_teller`: originally wandered the house only in memory after leaving; rewritten so he physically turns back for a forgotten brass compass and hears the blind twelfth man's bamboo cane always one room ahead.

## Checked and unsure of

- **Checked:** `node docs/manor-horror/sim/pool-check.js docs/manor-horror/task-pool /tmp/toomany-tasks.js` reports `No faults.` across 2 stories (20 tasks), with zero shared `(last.place, last.do)` pairs.
- **Unsure of:** Four last moments use small visual cues (a cane tip under `doorIn`, yellow footprints on hall bricks, a chalk stroke down `blank`, a thumbprint on `ledgers`) that can degrade cleanly to lantern dips plus `sound.js` cues if kept zero-asset.
