/* The melon seeds, polished: the source of task-pool/melon_seeds.json, .md and .game.js.
     node docs/manor-horror/sim/melon-seeds.js <tasks.js of the game>
   Change the texts here, never in the three files. A step is [errand of TASKS, English, Chinese]; the last one of a task is its last moment. */
const fs = require("fs"), path = require("path"), out = path.join(__dirname, "../task-pool/");
const { TASKS } = require(path.resolve(process.argv[2])), T = (en, zh) => ({ en, zh });
const VERB = { raise: "raise", still: "still", back: "back", stare: "stare", strike: "strike" };
const story = {
  id: "melon_seeds",
  question: T("Who took a handful of melon seeds every evening?", "堂屋桌上的瓜子，为什么天天少一把？"),
  firstBell: T("Everybody blamed the boy. He never liked melon seeds.", "大家都怪小少爷。可他从来不爱嗑瓜子。"),
  midnight: T("On the last day they found the shells, under an empty seat.", "搬家那天才找到瓜子壳，都在一张空座位底下。"),
  answer: [T("He took them to a man in a wide hat, who always sat alone.", "他是拿去给一个戴大帽子的人，那人总是一个人坐着。"), T("Nobody believed him. They only filled the bowl again.", "没有人信他。大家只是把碗又添满了。"), T("Nobody has filled it since.", "后来，再也没有人添过。")]
};
const TASK = [
  { id: "boy", who: T("The little boy", "小少爷"), did: T("Took a handful out to somebody every evening.", "每天傍晚抓一把瓜子，送出去给一个人。"), begin: "drawing", thing: "flute",
    clue: T("Low on the wall, somebody has drawn a man in a wide hat.", "墙上低低的地方，画着个戴大帽子的人。"), sound: "scrape, very soft, twice, like chalk",
    parts: [
      [T("He hates melon seeds. Every evening he took a handful. See where he got them.", "他不爱嗑瓜子，却天天抓一把。看看他从哪儿拿的。"),
        ["dinner", "He stood on tiptoe for the bowl. Hold your light over it.", "他踮着脚够这只碗。举灯照照。"], ["table", "He waited here until nobody was looking. Wait too.", "他在这儿等到没人看他。你也等一等。"], ["flute", "He played to tell his friend that he was coming.", "他吹笛子，告诉朋友他来了。"]],
      [T("A man in a wide hat sat alone in the front row. Nobody ever gave him anything.", "前排有个戴大帽子的人，总是一个人坐着，没人理他。"),
        ["tree", "The first time, he hid behind this and only looked.", "头一回，他躲在树后面，只敢看。"], ["rice", "He asked why the dead get rice and this uncle gets none.", "他问：死人都有饭吃，叔叔怎么没有？"], ["puppets", "He made his friend a puppet. It is the one with the hat.", "他给朋友剪了个皮影，戴帽子的那个就是。"], ["curtain", "His friend did not like to be watched while eating. Turn round.", "朋友吃东西时不爱让人看。转过身去。"], ["bells", "When they rang for bed, he said good night to him.", "铃一响就该睡了，他跟朋友说了晚安。"]],
      [T("They are leaving. He asks who will bring the seeds now. Go once more for him.", "要搬走了。他问：往后谁给叔叔送瓜子？替他再去一趟。"),
        ["well", "He looked for him everywhere, to say goodbye. Even down here.", "他到处找他道别，连井里也看了。"], ["gogame", "He left three seeds beside this game. Wait and see.", "他在棋盘边留了三颗瓜子。等等看。"], ["portrait", "He said goodbye to everybody, to the pictures too.", "他跟每个人都道了别，跟画里的人也是。"], ["front"]]],
    last: T("Raise your light over the empty seat. A seed cracks beside you. The stool moves closer.", "举灯照那个空座位。有人在你身边嗑了一粒瓜子，凳子朝你挪近了。"),
    seen: "The flame dips. The stool on the far side slides a hand's breadth towards you. Two split shells lie on the table that were not there before.", needs: { sound: "clap, quiet, close (0.4); then scrape at the stool (0.4)", move: "stage.front1 to front5: one stool slides 12 cm, as in the answer of `table`; new: two shells on the table" },
    fin: T("You held up the light, and somebody said thank you by eating.", "你举着灯。有人用嗑瓜子谢了你。"), not: T("He is still sitting there. He saved you the shells.", "他还坐在那儿。瓜子壳，都给你留着。") },

  { id: "nanny", who: T("The nanny", "奶娘"), did: T("Thought it was a game, and gave the boy a handful more.", "当是小孩过家家，每晚还替他多装一把。"), begin: "horse", thing: "shoe",
    clue: T("Small feet run off. Something wooden is still swinging.", "小孩的脚步跑远了，有个木头东西还在晃。"), sound: "creak, soft, slow, every 3 seconds",
    parts: [
      [T("She ran after the boy every evening. Find the shoe she lost.", "她天天追着小少爷跑。找找她跑丢的那只鞋。"),
        ["dinner", "Here she put one handful more into his pocket.", "她就在这儿，往他兜里又添了一把。"], ["shoe", "She lost it running. He was always faster in the dark.", "她跑丢的。天一黑，他总跑得比她快。"], ["alley", "She stood here and listened until he came back in.", "她站在这儿听着，等他自己回来。"]],
      [T("He came back with empty pockets. His hands were always cold.", "他回来时，兜总是空的，手总是冰凉的。"),
        ["washing", "She hung his little coat here. It smelled of wet straw.", "她把他的小袄晾在这儿，闻着像湿草帽。"], ["ledgers", "Twice as many seeds this month. She said the boy was growing.", "这个月瓜子多买了一倍。她说孩子在长身体。"], ["zither", "She played this to call him in. Somebody clapped.", "她弹琴叫他回来。院子里有人拍了拍手。"], ["servant", "He had left this one a seed as well. It was still there.", "他给这个也留了一粒。那粒倒还在。"], ["puppet", "The boy saw this one and said: that is what he looks like.", "小少爷看见它就说：叔叔就长这样。"]],
      [T("On the last day they moved the front table. Every single shell lay under it.", "搬走那天挪开前排的桌子，壳全在底下，一片不少。"),
        ["front", "Look where they lay. She had packed every handful herself.", "壳就在这底下。每一把，都是她亲手装的。"], ["drawer", "She came here for something to help her sleep.", "她来这儿，想找点能睡着的药。"], ["sleeper", "She should have told the master. She walked past his bed.", "她该告诉老爷的。她从床边走了过去。"], ["table"]]],
    last: T("Stand still by the table. Behind you, a small pocket is being filled.", "站在桌边别动。你身后，有人在往一只小兜里装瓜子。"),
    seen: "The stool beside you is pushed back, as for a child who gets up. When you turn round, two shells lie where you stood.", needs: { sound: "rustle twice, close behind (0.6); then scrape at the stool", move: "stage.table1 to table4: the stool of the answer `table`; new: two shells on the ground" },
    fin: T("Somebody filled a pocket behind you. Look into yours.", "有人在你身后装满了一只兜。看看你自己的。"), not: T("There is one handful left over. She does not know whom to give it to.", "还多出来一把。她不知道该给谁。") },

  { id: "cook", who: T("The cook", "厨子"), did: T("Roasted a bigger pan and never asked who ate them.", "只管多炒一锅，从没问过是谁吃的。"), begin: "dinner", thing: "fan",
    clue: T("It smells of warm anise. Nobody is at the table.", "有股热热的八角香，桌边却没有人。"), sound: "rustle, dry and light, every 4 seconds, like seeds in a pan",
    parts: [
      [T("She roasted seeds every third day. Find the fan she used for the fire.", "她三天炒一回瓜子。找找她扇火用的扇子。"),
        ["well", "She washed the salt out of her pan here.", "她在这儿涮炒锅里的盐。"], ["rice", "The first handful of each pan went to the dead, here.", "每锅的头一把，都先供在这儿。"], ["fan", "She fanned the fire with it. It smells of anise.", "她拿它扇火，扇面上一股八角味。"]],
      [T("The boy was in bed with a cold for four days. The bowl was still empty each morning.", "小少爷着凉躺了四天。那碗瓜子，照样天天早上见底。"),
        ["horse", "She took him his porridge. He was asleep, and this was moving.", "她给他送粥。他睡着了，这个却在动。"], ["abacus", "She made the clerks count again. It was none of them.", "她叫伙计们再算一遍。不是他们拿的。"], ["alley", "She stood here one whole night to catch the thief.", "她在这儿站了一整夜，想抓那个贼。"], ["trunk", "She came down for coal. Somebody was chewing behind her.", "她下来取炭，听见背后有人在嚼东西。"], ["portrait", "Nobody had come past her that night. Only these were awake.", "那一夜没人从她面前过。醒着的只有画里的人。"]],
      [T("She never asked who it was. She roasted a bigger pan.", "她没有问是谁，只是往后多炒了一锅。"),
        ["front", "In the end she carried the bowl out here herself.", "到后来，她干脆自己把碗端到这儿。"], ["drawer", "The anise used to lie in here. He liked it strong.", "八角原先就放在这一格。他爱吃味重的。"], ["chimes", "Strike three times, as one calls people to eat.", "敲三下，就像叫人来吃饭。"], ["dinner"]]],
    last: T("Raise your light over the seeds. They sink, one handful after another, and nobody is there.", "举灯照那碗瓜子。一把，又一把，碗慢慢浅了下去。旁边没有人。"),
    seen: "The seeds in the bowl sink in three steps, and the little heap of shells beside it appears. Then the sixth stool is pushed back.", needs: { sound: "rustle three times (0.5), 900 ms apart; then scrape at living.stool6", move: "living.seeds sinks 1 cm three times, living.shells is hidden first and shown at the end, living.stool6 slides back" },
    fin: T("The bowl was empty before you could count to three.", "你还没数到三，碗就空了。"), not: T("The pan is still warm. She has made enough for you, too.", "锅还是热的。她把你那份也炒上了。") },

  { id: "steward", who: T("The steward", "管家"), did: T("Wrote that the boy should have none, and filled the bowl.", "写了「别给小少爷」，却天天把碗添满。"), begin: "tablets", thing: "seal",
    clue: T("Among the old names, a slip of paper is rustling.", "一排老名字中间，有张纸条在响。"), sound: "rustle, one sheet, every 4 seconds",
    parts: [
      [T("He wrote: two pounds of seeds, none for the boy. Find the seal he put under it.", "他写过：五香瓜子二斤，别给小少爷。找找他盖的印。"),
        ["clock", "Every day at the third stroke he filled the bowl.", "每天钟敲三下，他就去添瓜子。"], ["seal", "He sealed a slip about melon seeds. He was a careful man.", "买瓜子的条子他也盖印。他是个仔细人。"], ["table", "He sat here and looked for shells. He found not one.", "他坐在这儿找瓜子壳，一片也没找着。"]],
      [T("So he locked the jar away, high up. In the morning the lid was off.", "他把瓜子罐锁到高处。第二天早上，盖子开着。"),
        ["brush", "The jar stood above this desk. Nobody had touched the lock.", "罐子就锁在这张桌子上头。锁没有人动过。"], ["horse", "He looked in on the boy. He could never reach that high.", "他去看小少爷。那么高，孩子够不着。"], ["bells", "He rang for the servants and scolded all of them.", "他摇铃叫来下人，一个个骂了一遍。"], ["puppet", "Down here he found shells, set in a neat row.", "他在这儿找到了瓜子壳，排得整整齐齐。"], ["servant", "He asked everybody. In the end he even asked these two.", "他挨个问过。最后连这两个也问了。"]],
      [T("After that he left it open. Better it comes for seeds than for something else.", "从此他不再锁了。它来拿瓜子，总比来拿别的好。"),
        ["front", "He put the first handful on the table for it himself.", "头一把，是他自己放到这桌上的。"], ["dressing", "He did not want to know who came. He turned away.", "他不想知道来的是谁，就背过身去。"], ["drawer", "He bought more anise and wrote no name for it.", "他又买了八角，没写是给谁买的。"], ["ledgers"]]],
    last: T("Raise your light to the top shelf. Somebody up there cracks a seed, and waits for you to go.", "举灯照最高那一格。上面有人嗑了一粒瓜子，停下来，等你走开。"),
    seen: "One account book on the top row slides a finger's width out of the wall, as if somebody behind it wanted to see. It stays like that.", needs: { sound: "clap, quiet, from above (0.35); 1.2 s nothing; scrape, short", move: "one counting.account_6_* slides 3 cm out" },
    fin: T("It waited until you had gone. Then it went on eating.", "它等你走了，才接着吃。"), not: T("The jar is open. It is not the seeds that are missing now.", "罐子开着。这回少的，不是瓜子了。") },

  { id: "sweeper", who: T("The maid with the broom", "扫院子的丫鬟"), did: T("Swept up the shells every morning and told nobody.", "天天早上把瓜子壳扫掉，谁也没告诉。"), begin: "alleyLamp", thing: "",
    clue: T("Somebody is sweeping, in a narrow place, by very little light.", "窄窄的地方，有人就着一点灯火在扫地。"), sound: "scrape, soft, long, twice, then a pause",
    parts: [
      [T("Every morning fresh shells lay under one front table. She told nobody.", "天天早上，前排一张桌子底下都有新瓜子壳。她没跟人说。"),
        ["front", "This is where she found them, each split clean in two.", "壳就在这儿，一粒粒都嗑成整齐的两半。"], ["portrait", "She looked whether anybody indoors had seen her dustpan.", "她先看看屋里有没有人瞧见她的簸箕。"], ["washing", "She threw them out behind the house and turned away.", "她把壳倒在屋后，转身就走。"]],
      [T("One night the whole yard stood under water. The shells were dry.", "有一夜，满院子都是水。那堆壳却是干的。"),
        ["tree", "The water came up to this pot. She remembers it well.", "水一直淹到这个花盆。她记得清楚。"], ["abacus", "She asked the clerks for rat poison. They only laughed.", "她向伙计讨老鼠药，他们光是笑。"], ["dinner", "The boy took his handful here and smiled at her.", "小少爷在这儿抓了一把，冲她笑了笑。"], ["trunk", "There were shells down here, too. She did not look round.", "这底下也有壳。她没敢回头看。"], ["tablets", "She asked here for a place in another house.", "她在这儿求祖宗保佑她换一户人家。"]],
      [T("On the last day she left them lying, so that somebody else would see.", "最后一天她没有扫，想让别人也看一看。"),
        ["gong", "She struck it once, so that they would all come out.", "她敲了一下，好叫大家都出来看。"], ["drawing", "The boy had drawn it all: the table, the hat, the shells.", "小少爷早就画下来了：桌子、帽子、瓜子壳。"], ["gogame", "Nobody said a word about it. She waited here until they left.", "谁也没说话。她躲在这儿，等到动身。"], ["curtain"]]],
    last: T("Turn your back on the curtain. A broom sweeps towards you and stops at your heels.", "背对大红幕布。身后有把扫帚扫过来，扫到你脚跟，停了。"),
    seen: "The hem of the curtain moves in three pushes, each nearer. When you look down, a neat little heap of shells lies against your heels.", needs: { sound: "scrape three times, each 0.6 m nearer and louder (0.3, 0.45, 0.6); then nothing", move: "stage.curtainW or curtainE swings 5, 8 and 12 degrees; new: a small heap of shells on the boards" },
    fin: T("Somebody swept up to your heels, and very neatly.", "有人一直扫到你脚跟，扫得干干净净。"), not: T("It is getting light. Somebody will have to sweep.", "天快亮了。总得有人来扫。") },

  { id: "daughter", who: T("The daughter", "小姐"), did: T("Saw it from her window, and only smiled.", "在楼上看见了，却只是笑了笑。"), begin: "vanity", thing: "comb",
    clue: T("Somebody sat before a glass, and got up in a hurry.", "有人正照着镜子，忽然急急忙忙站了起来。"), sound: "scrape, a stool, once; then rustle",
    parts: [
      [T("From upstairs she saw her brother bow to an empty seat. She dropped her comb.", "她在楼上看见弟弟对着空座位鞠躬，手里的梳子都掉了。"),
        ["comb", "It fell from her window. Nobody dared to bring it back.", "梳子从窗口掉下来，没人敢给她送回去。"], ["table", "He always stopped here first and made himself tidy.", "他每次都先在这儿站住，把衣裳理一理。"], ["zither", "She played for him. He said his friend liked it, too.", "她弹琴给他听。他说叔叔也爱听。"]],
      [T("One evening the seeds went one by one. Her brother stood ten steps away.", "那天傍晚，瓜子一粒一粒少了。弟弟离得有十步远。"),
        ["alley", "She ran down, and got no further than this.", "她跑下楼，跑到这儿就不敢再走了。"], ["portrait", "She asked whether a relative had come. None of these had.", "她问是不是来了亲戚。画里这些人都没来。"], ["robes", "She looked for a wide hat here. There was none.", "她来这儿找一顶大帽子，没有找到。"], ["ledgers", "She asked the clerks who was staying. Nobody was, they said.", "她问伙计谁住在这儿。他们说没有客人。"], ["puppets", "Her brother had cut out a man in a hat. Look closely.", "弟弟剪了个戴帽子的人。你仔细看看。"]],
      [T("She kept him indoors after that. The seeds went all the same.", "从此她不让弟弟出去。瓜子还是天天少。"),
        ["bells", "She rang for him every evening, before it grew dark.", "天还没黑，她就摇铃叫弟弟进屋。"], ["gogame", "She hid here and listened. Somebody was eating, quite calmly.", "她躲在这儿听。有人在吃，不慌不忙的。"], ["door", "She knocked and asked it to go home. Knock, as she did.", "她敲了敲门，求它回家去。你也敲一敲。"], ["vanity"]]],
    last: T("Look into the glass. Behind you a man in a wide hat bows, as one does to a friend's sister.", "看着镜子。你身后，有个戴大帽子的人客客气气鞠了一躬。"),
    seen: "The cloth slips from the mirror. In the glass a wide hat sinks slowly behind your shoulder and comes up again. When you turn, only the bed curtain moves.", needs: { sound: "rustle at the cloth (0.5); then silence for 1 s", move: "lady.dressing_table.mirror_cloth opens, lady.bed.curtainE opens a hand's breadth; new: one dark picture of a hat in the glass. Without it: only the cloth and the curtain" },
    fin: T("He bowed to you in the glass. You nearly bowed back.", "他在镜子里向你鞠躬。你差一点就还了礼。"), not: T("He is waiting downstairs. He would like to be introduced.", "他还在楼下等着，想认识认识你。") },

  { id: "gatekeeper", who: T("The porter", "门房"), did: T("Left the yard gate open for the boy.", "为了小少爷，院门总留着不闩。"), begin: "well", thing: "",
    clue: T("Dry shells lie in the wet, beside deep water.", "湿漉漉的石头上有几片干壳，下面水很深。"), sound: "drip, slow; and once in a while a small clap",
    parts: [
      [T("He was fond of the boy, and left the yard gate open so that he could play.", "他疼小少爷，院门总留着不闩，好让他出去玩。"),
        ["drum", "He beat this when it grew dark, and the boy came in.", "天一黑他就敲鼓，小少爷听见就回来。"], ["alley", "Then he drank his tea here and thought no more of it.", "然后他在这儿喝茶，再没往心里去。"], ["coffin", "On his round he always knocked here first. An old habit.", "他巡夜总先敲敲这儿，老习惯了。"]],
      [T("One evening he barred it early. Somebody knocked, from inside the yard.", "有天他闩得早。有人敲门，是从院子里头敲的。"),
        ["dinner", "He looked for the boy. The boy was sitting here, eating.", "他赶紧找小少爷。孩子好好地坐在这儿吃饭。"], ["abacus", "He asked who was still outside. The clerks were all in.", "他问还有谁在外头。伙计们一个不少。"], ["servant", "He counted everybody. He counted these two as well.", "他把人都数了一遍，连这两个也数了。"], ["drawing", "In the morning he saw this. The hat was nearer the house.", "第二天他看见这画。大帽子离房子又近了。"], ["puppet", "He searched below the stage as well. Only this one was here.", "台底下他也找过了，只有它在。"]],
      [T("He has barred it every night since. He never knew which side it was on.", "从此他夜夜闩门，却不知道把它关在了哪一边。"),
        ["door", "This is how it knocked. Three times, and very politely.", "它就是这么敲的。三下，很客气。"], ["sleeper", "He told the master that all was well, and went quickly.", "他跟老爷说一切平安，转身就走。"], ["lamp", "He put out every light but this one. Stand by it.", "他把灯都灭了，只留这一盏。在旁边站一会儿。"], ["tree"]]],
    last: T("Stare at the little tree. Three polite knocks come from the gate. Then the bolt is drawn back.", "盯着那棵小树。大门那边客客气气敲了三下。然后，门闩自己拉开了。"),
    seen: "The branches bend aside, as when somebody brushes past on the way to the gate, and swing back. Your flame leans the same way.", needs: { sound: "knock (n 3, 0.6) from the gate; 1 s nothing; scrape, long (0.5), from the gate", move: "the tree in its pot turns 8 degrees and back; the lantern dips to 60 percent. The gate itself stays shut, the game needs it" },
    fin: T("The bolt was drawn. You did not look who went through.", "门闩拉开了。你没敢看是谁走了出去。"), not: T("Somebody is still knocking, very politely, from inside.", "还有人在敲门，很客气，是从里头敲的。") },

  { id: "brother", who: T("The eldest son", "大少爷"), did: T("Ate seeds in front of the empty seats and liked the echo.", "对着空座位嗑瓜子，还当是有回声。"), begin: "screen", thing: "mask",
    clue: T("Somebody cracks a seed. The echo comes a little late.", "有人嗑了一粒瓜子，回声慢了一点。"), sound: "clap, quiet, and again 0.7 s later from the front row",
    parts: [
      [T("He ate seeds while he practised. Each one had an echo. Find the mask he wore.", "他边练戏边嗑瓜子，每一声都有回声。找找他戴的面具。"),
        ["drum", "He tried it with the drum. The drum had no echo.", "他拿鼓试了试。鼓声却没有回声。"], ["table", "He laughed about it and drank his tea here.", "他觉得好笑，坐在这儿喝了杯茶。"], ["mask", "He put it on and cracked another seed. Two answered.", "他戴上它又嗑了一粒。这回应了两声。"]],
      [T("He stopped. The echo did not.", "他停了下来，回声却没停。"),
        ["tablets", "He asked who was out there. The family was all in here.", "他问是谁在外头。一家人明明都在这儿。"], ["ledgers", "He went where there was light, and people counting money.", "他往有灯、有人算账的地方跑。"], ["sluice", "He struck this, to hear an echo that was his own.", "他敲敲这个，想听一回真正的回声。"], ["vanity", "Two shells hung on his sleeve. They were not his.", "他袖子上粘着两片壳。不是他嗑的。"], ["servant", "He shook them off here and did not look where they fell.", "他在这儿把壳抖掉，没看掉在哪里。"]],
      [T("It had never been an echo. Somebody had been eating with him.", "那从来不是回声。是有人一直在陪他吃。"),
        ["needle", "He spat out his last seed here and held it to the light.", "他在这儿吐出最后一粒，凑到灯前看。"], ["gogame", "A game for two. One side was always taken.", "棋要两个人下。有一边，总是有人坐着。"], ["curtain", "He never again turned his back to the front row. You must.", "他再不敢背对前排。现在轮到你。"], ["screen"]]],
    last: T("Stare at the painted screen. One seed cracks behind it. Then ten.", "盯着山水屏风。后面有人嗑了一粒瓜子。接着，是十来个人一起嗑。"),
    seen: "The six leaves of the screen tremble one after another, from left to right, as if people sat close behind them. All stop at once.", needs: { sound: "clap once (0.4); 1.5 s nothing; then twelve claps in 1.5 s, spread over 4 m behind the screen; all stop together", move: "stage.screen1 to screen6 turn 2 degrees and back, 120 ms apart" },
    fin: T("You did not crack a single seed. They all waited for you.", "你一粒也没嗑。他们都在等你先嗑。"), not: T("Somebody backstage is still keeping time with you.", "后台还有人在应着你，一声接一声。") },

  { id: "mother", who: T("The lady of the house", "太太"), did: T("Filled the saucer by the door so that the boy would not cry.", "怕孩子哭，天天把门边的小碟添满。"), begin: "portraitE", thing: "letter",
    clue: T("A small dish is set down where only painted eyes can see it.", "有人放下一只小碟，只有画里的人看见。"), sound: "clap, very soft, once; then scrape, short",
    parts: [
      [T("Her boy cried when the dish by the door was empty. Find the letter she wrote about it.", "门边的小碟一空，孩子就哭。找找她为这事写的信。"),
        ["dinner", "She filled the dish from this bowl every evening.", "她天天从这碗里舀一勺，倒进小碟。"], ["letter", "She wrote to her mother: the boy has a friend. She never sent it.", "她给娘写信：孩子交了个朋友。没有寄出去。"], ["vanity", "She told herself in this glass that all children are like that.", "她对着镜子跟自己说：小孩都这样。"]],
      [T("On the last morning she saw the shells. A month of evenings lay under one table.", "最后那天早上她看见了壳。整整一个月，都在一张桌子底下。"),
        ["front", "It was all hers. She knew the smell of the anise.", "全是她添的。那股八角味，她认得。"], ["bells", "She rang for the nanny. When she came, neither of them spoke.", "她摇铃叫来奶娘。两个人都没有开口。"], ["brush", "Here lay two shells as well, side by side.", "这儿也有两片壳，并排放着。"], ["washing", "She felt in the pockets of his coat. Then she turned away.", "她摸了摸他袄子的兜，就转过了身。"], ["lamp", "She stood here until her hands were quiet.", "她在这儿站着，等手不再抖。"]],
      [T("It never touched the boy. Somebody had always fed it in time.", "它从来没碰过孩子。因为天天都有人按时喂它。"),
        ["sleeper", "She did not wake her husband. What could she have said?", "她没有叫醒老爷。叫醒了，又能说什么？"], ["blank", "She looked for a name to thank. There was none.", "她想谢谢它，却找不到名字。"], ["gong", "When the carts left, somebody struck this once, inside.", "车子动身时，院里有人敲了一下锣。"], ["portrait"]]],
    last: T("Look the dead in the eyes. Behind you, a dish is pushed across the floor. It is empty.", "看着画里人的眼睛。你身后，有只小碟被推了过来。是空的。"),
    seen: "The painted eyes leave you and look down at the floor behind you. There stands the small dish from the door, half a metre from your feet.", needs: { sound: "scrape, slow, 1.5 s (0.45), from the door towards you; then nothing", move: "living.cat_dish slides from the door to 0.5 m behind you; the eyes of the portrait (living.portrait*.eyes) look down" },
    fin: T("The dish stood behind you, and it was empty. You had nothing with you.", "小碟就在你身后，空的。你身上什么也没带。"), not: T("The dish has been empty for years. It is still being pushed to the door.", "小碟空了好多年。夜夜还有人把它推到门边。") },

  { id: "laundress", who: T("The laundress", "洗衣娘"), did: T("Found wet shells in the boy's pockets and asked nothing.", "从小少爷兜里掏出湿瓜子壳，什么也没问。"), begin: "washing", thing: "",
    clue: T("Something small and wet drops out of a pocket, again and again.", "有什么湿湿的小东西，一片片从兜里掉下来。"), sound: "drip twice, then a very soft clap",
    parts: [
      [T("She emptied the boy's pockets. Only shells came out, and they were wet.", "洗衣裳前她掏了小少爷的兜。掏出来全是壳，还是湿的。"),
        ["well", "She had not drawn the water yet. The coat was dry.", "那时水还没打上来，袄子也是干的。"], ["table", "She told herself that he had sat here and eaten them.", "她跟自己说：是他坐在这儿嗑的。"], ["horse", "She asked him. He went on riding and did not look up.", "她问过他。他只顾骑木马，头也没抬。"]],
      [T("The boy never cracked a seed. Somebody gave him back the shells.", "小少爷从来不嗑瓜子。是有人把壳还给了他。"),
        ["rice", "One wet shell lay in this bowl, too, on top.", "这碗饭上头，也搁着一片湿壳。"], ["abacus", "Three weeks of wet pockets. Count them with her.", "湿了三个礼拜的兜。替她数一数。"], ["robes", "She went through these as well. One sleeve was wet.", "这些她也翻过。有一只袖子是湿的。"], ["sluice", "The drain was stopped up with shells. Strike it free.", "水沟叫瓜子壳堵住了。敲三下，把它敲开。"], ["tablets", "She asked here whether she should speak. Nobody told her to.", "她在这儿问该不该说。没有谁叫她说。"]],
      [T("After they had moved she washed her own apron. There was something in the pocket.", "搬走以后，她洗自己的围裙。兜里有东西。"),
        ["gogame", "It never makes a mess. It tidies up after itself. Wait here.", "它从不乱丢，吃完都收好。在这儿等一等。"], ["needle", "She held one shell to the light. There was no tooth mark.", "她拿一片壳对着灯看。上面没有牙印。"], ["clock", "She still washes at this hour, and she still hurries.", "她还是这个时辰洗衣裳，还是洗得很急。"], ["washing"]]],
    last: T("Turn your back on the washing. Something cold and wet is put into your pocket.", "背对晾着的衣裳。有人把一把又冷又湿的东西，塞进了你兜里。"),
    seen: "Your flame sinks. The wet cloth swings against your side of the picture and back. When you turn, two wet shells lie at your feet.", needs: { sound: "rustle, very close, at the hip (0.7); then two drips", move: "the washing swings 5 degrees; lantern to 40 percent and back; new: two shells on the ground" },
    fin: T("You have not put your hand into that pocket yet.", "那只兜，你到现在也没敢伸手去摸。"), not: T("It has kept your shells for you. It never forgets anybody.", "它替你把壳收着呢。它从不忘记谁。") }
];

const place = (k, n) => { const on = TASKS[k].on; return on[n % on.length]; };
const pool = { ...story, newThings: { shells: { room: "yard", what: T("two split melon seed shells, or a small heap of them. The living room has them already (living.shells); four last moments need them elsewhere", "两片瓜子壳，或一小堆") } }, tasks: TASK.map((t, n) => ({
  id: t.id, whose: t.who, did: t.did, clue: t.clue, clueSound: t.sound, begin: t.begin, from: 0,
  chapters: t.parts.map(([line, ...steps]) => ({ line, steps: steps.filter(s => s.length > 1).map(([k, en, zh]) => TASKS[k].prop ? { hidden: k, text: T(en, zh) } : { place: place(k, n), do: TASKS[k].steps[0], ...(TASKS[k].n ? { n: TASKS[k].n } : {}), text: T(en, zh) }) })),
  last: (() => { const k = t.parts[2][4][0]; return { place: k === "front" ? "front3" : TASKS[k].on.includes(t.begin) ? t.begin : place(k, n), do: TASKS[k].steps[0], ...(TASKS[k].n ? { n: TASKS[k].n } : {}), text: t.last, seen: t.seen, needs: t.needs }; })(),
  finished: t.fin, unfinished: t.not })) };
fs.writeFileSync(out + "melon_seeds.json", JSON.stringify(pool, null, 2) + "\n");

const q = s => JSON.stringify(s), W = x => `[${q(x.en)}, ${q(x.zh)}]`;
fs.writeFileSync(out + "melon_seeds.game.js", `// The melon seeds in the form of games/toomany (tasks.js STORIES and words.js), written by docs/manor-horror/sim/melon-seeds.js. Do not change it by hand.
// Its keys are new, so both stories can stand side by side; plot_ lines carry the ending _seeds. note_<task>_<chapter>_<step> is what this person did at the place, if the game shows it.
module.exports = {
  STORIES: {
${TASK.map(t => `    ${(t.id + ":").padEnd(12)}{ begin: ${q(t.begin)}, thing: ${q(t.thing)}, parts: ${JSON.stringify(t.parts.map(([, ...s]) => s.map(x => x[0]))).replace(/,/g, ", ")} }`).join(",\n")}
  },
  WORDS: {
${TASK.map(t => `    clue_${t.id}: ${W(t.clue)}, ${t.parts.map((p, i) => `story_${t.id}_${i + 1}: ${W(p[0])}`).join(", ")}, last_${t.id}: ${W(t.fin)}, last_${t.id}_no: ${W(t.not)},\n    ${t.parts.flatMap(([, ...s], i) => s.filter(x => x.length > 1).map((x, k) => `note_${t.id}_${i + 1}_${k + 1}: ${W(T(x[1], x[2]))}`)).join(", ")}, moment_${t.id}: ${W(t.last)}`).join(",\n")},
    plot_ask_seeds: ${W(story.question)}, plot_1_seeds: ${W(story.firstBell)}, plot_2_seeds: ${W(story.midnight)}, ${story.answer.map((a, i) => `plot_end${i ? i + 1 : ""}_seeds: ${W(a)}`).join(", ")}
  }
};
`);

const line = x => `${x.zh} / *${x.en}*`, md = [`# The melon seeds 每天少一把的瓜子\n\nThe second story, chosen by Winner on 26 December 2026. First written by Antigravity (round six), then gone through step by step by Winner's Claude thread "Assign and review Antigravity's work". Written by \`sim/melon-seeds.js\`: change the texts there.\n\n**Question:** ${line(story.question)}\n\n**First bell:** ${line(story.firstBell)}\n\n**Midnight:** ${line(story.midnight)}\n\n**Answer:** ${story.answer.map(line).join(" · ")}\n\n**New to build:** two shells (and a small heap) outside the living room, and one dark picture of a hat in the lady's mirror. Everything else exists. Nobody has heard yet whether \`clap\` sounds like a cracked seed.\n`];
TASK.forEach((t, n) => { md.push(`## ${n + 1}. ${t.who.en} ${t.who.zh}\n\n${line(t.did)}\n\n- **Clue** at \`${t.begin}\` (${t.sound}): ${line(t.clue)}`); t.parts.forEach(([l, ...s], i) => { md.push(`\n**Chapter ${i + 1}.** ${line(l)}\n`); s.filter(x => x.length > 1).forEach(([k, en, zh]) => md.push(`- \`${k}\` (${TASKS[k].prop ? "hidden" : TASKS[k].steps[0]}): ${line(T(en, zh))}`)); });
  md.push(`- **Last moment, \`${t.parts[2][4][0]}\`:** ${line(t.last)}\n  - Seen: ${t.seen}\n  - Sound: ${t.needs.sound}. Movement: ${t.needs.move}.\n\nFinished: ${line(t.fin)}\n\nNot finished: ${line(t.not)}\n`); });
fs.writeFileSync(out + "melon_seeds.md", md.join("\n"));
