/* Every word the players read in One Too Many, in one place, so that the story can change without touching the rules or the house.
   English first, Chinese second. {name}-style holes must be the same on both sides (checked in test-words.js). Keep lines short: they are read in the dark. */
(function (root) {
  "use strict";
  const W = {
    title: ["One Too Many", "多一个人"], loading: ["Finding the way to the gate…", "正在寻找去大门的路……"],
    broken: ["The house could not be loaded. Check your connection and reload.", "宅子没能打开。请检查网络后重新加载。"], noGl: ["This browser cannot show 3D, so the house stays shut.", "这个浏览器无法显示 3D，宅门打不开。"],

    /* the front page, without a room */
    needRoom: ["A horror escape room for two to four friends, each on their own phone. Play it at night, with the sound on.", "二到四人的恐怖密室，每人一部手机。请在夜里玩，打开声音。"],
    toRoom: ["Make a room", "创建房间"], alone: ["Look around alone", "一个人先看看"], aloneTask: ["Nobody is here. Walk wherever you like.", "这里没有人。随便走走吧。"],

    /* the guest book */
    bookTitle: ["Guest book", "名册"], bookLead: ["You came to see if the old stage really lights itself. Your names are already in the book.", "听说这戏台子夜自己会亮，你们来看看。名字却已经在册上了。"],
    goal: ["Tonight", "今晚"], goal1: ["Play three tunes, then get out together.", "奏完三段，大家一起出去。"], goal2: ["A ghost hunts you. It looks like a friend.", "有鬼在追你们，它长得像你的朋友。"], goal3: ["It only walks while nobody looks.", "没人看着它，它才会走。"], goal4: ["If the music fades, hold the phone still.", "乐声变弱时，拿稳手机别动。"], goal5: ["Caught three times, you stay here.", "被鬼抓到三次，就留在这里。"],
    goalTip: ["Sure that one is the ghost? Walk up, tap it and blow it out. If you are wrong, your friend pays.", "确定那是鬼？走近，点它，吹灭它。认错了，朋友替你受罚。"], how: ["How to play", "怎么玩"], gotIt: ["Back to the house", "回到宅子里"],
    part: ["Part {i} of 4: ", "第 {i} 步，共 4 步："], partGate: ["The gate", "进门"], partSeats: ["The seats", "入座"], partTunes: ["Three tunes", "奏三段"], partLast: ["The last lantern", "最后一盏灯"],
    bookExtra: ["Somebody blotted out the last line.", "最后一行，被人用墨涂掉了。"], arrived: ["arrived", "已到"], gone: ["left", "已离开"], notYet: ["at the gate", "在门外"],
    sign: ["Sign your name", "签下名字"], signed: ["Signed. Waiting for the others.", "已签名。等其他人。"],
    warn: ["Best in the dark, with headphones or loud phones. Stay within hearing of each other.", "关灯玩，声音开大。大家要能听见彼此说话。"], back: ["You were gone for a while. The others are still inside.", "你离开了一会儿。其他人还在里面。"], goIn: ["Go back in", "回到宅子里"],

    /* the gate */
    gateTask: ["Stand together at the gate and hold up your lanterns.", "一起站到门前，举起灯笼。"], gateRule: ["One lamp for every guest", "一客一灯，客齐开门"],
    gateOne: ["All of you are lit. One lamp is still dark.", "你们都亮了。还有一盏是黑的。"], gateOpens: ["The last lamp lights by itself.", "最后一盏，自己亮了。"],
    raise: ["Raise", "举灯"], raiseHint: ["Hold Raise to lift your lantern. Friends see it.", "按住「举灯」，朋友能看见你的灯。"], walkHint: ["Push the circle on the left to walk.", "推左边的圆盘走路。"], lookHint: ["Drag anywhere to look around.", "拖动画面，四处看看。"], followHint: ["Follow the golden mark.", "跟着金色的记号走。"],

    /* the seats */
    seatTask: ["Take your seats. Read each other your slips.", "各就各位。把纸条念给对方听。"], seatRule: ["The front row stays empty. It is kept for them.", "前排不能坐，是留给他们的。"],
    slips: ["Your slips", "你的纸条"], slipLead: ["Seen from the tables, facing the stage", "左右以面向戏台为准"],
    clueTag: ["{name} sits at the {flower} table.", "{name}坐{flower}桌。"], clueRight: ["{name}'s table is {n} to the right of the {flower}.", "{name}的桌子在{flower}桌右边第 {n} 张。"], clueLeft: ["{name}'s table is {n} to the left of the {flower}.", "{name}的桌子在{flower}桌左边第 {n} 张。"],
    sideStage: ["{name} sits on the side nearest the stage.", "{name}坐靠戏台的一边。"], sideGate: ["{name} sits on the side nearest the gate.", "{name}坐靠大门的一边。"], sideDrums: ["{name} sits on the side of the drums, on the left.", "{name}坐左手鼓乐厢那一边。"], sideStrings: ["{name} sits on the side of the strings, on the right.", "{name}坐右手弦乐厢那一边。"],
    plum: ["Plum", "梅"], orchid: ["Orchid", "兰"], bamboo: ["Bamboo", "竹"], mum: ["Chrysanthemum", "菊"], kept: ["kept", "留座"], keptBig: ["虚席", "虚席"],
    sit: ["Sit down here", "在这里坐下"], stand: ["Stand up", "站起来"], frontRow: ["Not here. This row is taken.", "这里不能坐。这一排有人。"], seated: ["Seated. Do not turn round.", "已入座。不要回头。"],
    wrongSeats: ["{right} of {of} sit in the right place. Somebody blew out a lantern.", "{of} 人里有 {right} 人坐对了。有人吹灭了一盏灯。"],

    /* the drum and the strings */
    hearTask: ["You are the ears. Go to the zither on the right and listen.", "你来听。去右边弦乐厢的古筝旁。"], beatTask: ["You are the hands. Go to the great drum on the left.", "你来敲。去左边鼓乐厢的大鼓旁。"], watchTask: ["You are the eyes. Stand before the stage and watch both doors.", "你来看。站到戏台前，盯住左右两道门。"],
    hearHow: ["Two tunes, one behind each door. Tell the drummer the true one.", "两道门后各有一段。把真的那段告诉鼓手。"], hearHow2: ["Tell the drummer what you hear.", "把听到的告诉鼓手。"], beatHow: ["Beat what you are told: {n} beats.", "照他说的敲，一共 {n} 下。"], watchHow: ["When the strings play, one curtain stirs. That tune is the true one.", "琴响时有一道帘子会动。那一段才是真的。"],
    round: ["Tune {i} of {n}.", "第 {i} 段，共 {n} 段。"], listen: ["Listen", "听"], drum: ["Drum", "鼓"], clapper: ["Clapper", "板"], gong: ["Gong", "锣"], leftDoor: ["Left door, 出将", "左门 出将"], rightDoor: ["Right door, 入相", "右门 入相"], onlyTune: ["The tune", "这一段"],
    stage1: ["The drum invites the guests in.", "开台鼓响，请客入席。"], stage2: ["Without the closing gong, no guest may leave.", "未敲散场锣，客不得归。"], tuneWrong: ["Wrong. A lantern went out.", "敲错了。一盏灯灭了。"], stillThere: ["{hear} is at the zither. {beat} is at the drum.", "{hear}在古筝旁，{beat}在大鼓旁。"],

    tooMany: ["There are {n} of you. Count the lanterns.", "你们有 {n} 个人。数一数灯笼。"], tooMany2: ["Ask each other to raise a lantern. Watch who is late.", "让彼此举一下灯。看谁慢了。"],

    /* the hunt */
    huntOn: ["A ghost came in with you. Look at it and it stands still.", "有个鬼跟着你们进来了。看着它，它就不动。"], caught: ["The ghost caught you. One stroke of your name is gone.", "鬼抓到你了。你的名字少了一笔。"], caughtOther: ["The ghost caught {name}. Go and light the lantern.", "鬼抓到了{name}。快去点灯。"], strokeLast: ["One stroke is all that is left of your name.", "你的名字只剩最后一笔。"],
    goneMine: ["Your name is gone. They cannot see you any more, but you can see the ghost.", "你的名字没了。他们看不见你，可你看得见鬼。"], goneOther: ["{name} is no longer in the book.", "名册上没有{name}了。"], goneTask: ["You belong to the house now. Watch the ghost.", "你是宅子里的人了。看着那个鬼吧。"],
    snuffed: ["{by} blew out the ghost's light. It will be back with another face.", "{by}吹灭了鬼的灯。它会换一张脸回来。"], snuffWrong: ["That was really {name}. It cost {name} a stroke.", "那真的是{name}。{name}少了一笔。"], tooFar: ["Walk closer to blow it out.", "再走近一点才能吹灭。"], strokes: ["{name}: {n} of 3 strokes left", "{name}：3 笔还剩 {n} 笔"],
    faceDrum: ["Turn to the drum to play.", "面向大鼓才能敲。"], faceZither: ["Turn to the zither to listen.", "面向古筝才能听。"], darkHands: ["You cannot do this in the dark.", "没有灯，做不了。"], incense: ["The incense burns down in five and a half minutes.", "一炷香，五分半钟烧完。"], incenseLow: ["One minute of incense left.", "香只剩一分钟了。"], burnt: ["The incense has burnt out. It will forgive only one more look.", "香烧完了。你们只剩一次机会。"], shutGate: ["The gate has closed behind you.", "大门在你们身后关上了。"],
    hold: ["Hold your breath. Keep the phone still.", "屏住呼吸，手机别动。"], holdFinger: ["Hold your breath. Rest a finger on the ring and keep it still.", "屏住呼吸，手指按住圆环，别动。"], tremble: ["It heard something. Do not move.", "它听见了什么。别动。"], passed: ["The ghost has gone past.", "鬼走过去了。"], motionNote: ["Your phone may ask to feel your hand move. Say yes.", "手机可能会请求感应动作，请允许。"],
    wonSome: ["You are outside. {name} is still in the front row.", "你们出来了。{name}还坐在前排。"],

    /* lanterns */
    outMine: ["Your lantern is out. Call a friend to you.", "你的灯灭了。喊一个朋友过来。"], outOther: ["{name}'s lantern is out. Go and light it.", "{name}的灯灭了，快去点上。"], relight: ["Light {name}'s lantern", "给{name}点灯"], relit: ["{by} lit your lantern again.", "{by}替你点亮了灯。"], allDark: ["Every lantern is out. Do not move.", "灯全灭了。不要动。"],
    left: ["{name} is no longer here.", "{name}不在了。"], came: ["{name} is back. Is it really {name}?", "{name}回来了。真的是{name}吗？"],

    /* the last lantern */
    darkCount: ["Count the knocks.", "数一数敲门声。"], lastBook: ["You have played its show to the end. Now it only needs a name.", "你们替它把戏唱完了。它只差一个名字。"], twice: ["{name} is written twice.", "{name}写了两遍。"],
    lastTask: ["One of you is the ghost. Tap it and blow it out.", "你们当中有一个是鬼。点它，吹灭它。"], lastHint: ["It is not late any more. Ask each other where you stand.", "它已经不慢了。问问彼此站在哪里。"], lastHint2: ["It thinks it has won. Raise your lanterns again and watch who is late.", "它得意了。再举一次灯，看谁慢了。"], gongDead: ["The gong gives no sound. The audience is not seated.", "锣没有响。看戏的人还没坐下。"], lastWait: ["You have chosen. {k} of {n} have.", "你选好了。{n} 人里有 {k} 人选好了。"],
    ask: ["Is this really {name}?", "这真的是{name}吗？"], blow: ["No. Blow it out", "不是。吹灭"], leave: ["Yes. Leave it", "是。放过"], change: ["Choose again", "重新选"], blewWrong: ["That was {name}. The real one.", "那是{name}。真的那个。"], lastStake: ["You may be wrong once. Not twice.", "可以错一次。不能错第二次。"], lastTry: ["Once more. You will not get a third.", "再选一次。没有第三次了。"],

    /* the ways out */
    wonTitle: ["Nobody was holding it", "没有人提着那盏灯"], wonLine: ["You leave with everyone you came with.", "来了几个人，走了几个人。"], wonOne: ["Before the gate shut, one lantern was still burning in the front row.", "门合上之前，前排还有一盏灯亮着。"], closed1: ["The closing gong. It stops copying you, and bows.", "散场锣响了。它不再学你们，深深一揖。"], closed2: ["It leaves by the way out.", "它从入相门走了。"], closedTitle: ["The show is over", "戏毕"], closedLine: ["Everyone leaves. This time nobody is left behind.", "人都走了。这一次，没有谁被留下。"], lostTitle: ["{n} guests have left", "{n} 位客人已离开"], lostLine: ["You came with {k}. Count again.", "来的时候是 {k} 位。再数一遍。"], lostMine: ["They walked out together. The one beside them moves just like you.", "他们走出去了。跟着走的那个，很像你。"], onPhone: ["On {a}'s phone it looked like {b}.", "在{a}的手机上，它长得像{b}。"], leaveHouse: ["Leave the house", "离开宅子"],
    sound: ["Sound", "声音"], tilt: ["Tilt", "体感"], close: ["Close", "收起"], open: ["Open", "展开"]
  };
  const pairs = {}; Object.keys(W).forEach(k => { pairs[W[k][0]] = W[k][1]; });
  if (root.PGLang && root.PGLang.add) root.PGLang.add(Object.assign(pairs, { "Keeper of the flame": "护灯人", "Relit {n} lanterns": "重新点亮了 {n} 盏灯", "Never fooled": "没被骗过", "Knew the copy at the first try": "第一次就认出了它", "Followed by a draught": "阴风跟着走", "Stood in the dark {n} times": "在黑暗里站了 {n} 次", "Woke the house": "敲醒了宅子", "Beat the drum {n} times": "敲了 {n} 下鼓" }));
  root.TooManyWords = W; if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : globalThis);
