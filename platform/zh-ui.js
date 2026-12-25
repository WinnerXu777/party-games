/* Light Chinese inside the games: the main buttons and labels, when the site language is 中文. Questions, words, stories, rules text and other game contents stay English.

   In a game page, after lang.js:   <script src="../../platform/zh-ui.js"></script>
   Pages keep writing English; this swaps a button or label's text only when the whole of it matches a line below, so nothing half-translates.
   To translate a new button, add its exact English text here. To keep something in English, put data-no-t on it.
   A word with two meanings (Draw, Round, Pass) gets its own line on the element that needs it: data-zh="Draw=拉弓". Tested in tools/test-zh-ui.js (Node). */
(function (root) {
  "use strict";
  /* "English=中文" pairs split by "|". Matching ignores case, outer arrows/ticks/emoji and a trailing ! or … */
  const PAIRS = `
Close=关闭|On=开|Off=关|Settings=设置|Auto=自动|Setup=设置|How to Play=玩法说明|Rules=规则|Players=玩家|Player=玩家|Back=返回|I'm ready=我准备好了|Ready=准备好了|Restart=重新开始|Start=开始|Play Again=再玩一局|Play=开始|Done=完成|Lobby=大厅|Games=游戏|Next=下一步|Next round=下一轮|Next turn=下一回合|Cancel=取消|New Game=新游戏|Rounds=轮数|Round=轮|Skip=跳过|House Rules=自定规则|Quit to setup=返回设置|Clear=清除|Draw=抽牌|Game Over=游戏结束|Got it=知道了|New Table / Restart=换一桌 / 重开|Restart / New Game=重开 / 新游戏|New Game / Restart=新游戏 / 重开|Next Question=下一题|Scoreboard=记分板|Scores=得分|Score=得分|Points=分数|Seats=座位|Seats at the Table=本桌座位|Starting Chips=起始筹码|Stay=留下|All-In=全下|All In=全下|Back to the lobby=回到大厅|Board Settings=棋盘设置|Final Standings=最终排名|Final Tally=最终统计|First to=先得|Hint=提示|Lock in=确定|Match Over=比赛结束|New Local Game=本机新游戏|New Local Match=本机新对局|New Local Quiz=本机新问答|Rematch=再来一局|Restart Game=重新开始游戏|Save=保存|Save picture=保存图片|Start game=开始游戏|Start Match=开始比赛|Surprise me=随机来一个|Table Settings=牌桌设置|Target Score=目标分数|Teams=队伍|Turn Timer=回合计时|Understood=明白了|Undo=撤销|Vote Locked=已投票|Word Pack=词库|Your hand=你的手牌
Leave room=离开房间|Leave=离开|Leave the room=离开房间|Leave this game?=离开本局？|Leave this race?=离开比赛？|Leave this room?=离开房间？|Leave & end turn=离开并结束回合|Change players=更换玩家|Player Count=玩家人数|Name=名字|You=你|Computer=电脑|Easy=简单|Medium=中等|Hard=困难|Normal=普通|Gentle=轻松|Classic=经典|Mixed=混合|Small=小|Large=大|Slow=慢|Fast=快|Mode=模式|Select Mode=选择模式|Match Mode=比赛模式|Match Rules=比赛规则|Game Settings=游戏设置|Options=选项|Table Options=牌桌选项|Show Options=节目选项|Show Rules=节目规则|Stage Settings=舞台设置|Stage Rules=舞台规则|Race Rules=比赛规则|Night Rules=夜晚规则|Arena Rules=场地规则|Table Rules=牌桌规则|Engagement Rules=交战规则
Check=过牌|Call=跟注|Fold=弃牌|Raise=加注|Raise to=加注到|Bet=下注|Max=最大|Min=最小|Max Bet=最大下注|Min Bet=最小下注|Pot=底池|½ Pot=半池|Hit=要牌|Stand=停牌|Double=加倍|Split=分牌|Pass=过|Pass Turn=跳过回合|Draw Card=抽一张牌|Discard=弃牌|Discard it=弃掉|Hand Rankings (Best to Lowest)=牌型大小（从大到小）|Blinds Double=盲注翻倍|Starting Blinds=起始盲注|Hand Limit=手数上限|Wins Needed=需胜局数|Win Score=获胜分数|Winning Score=获胜分数|Best of five=五局三胜|Showdown=摊牌|Pot Awarded=底池已分配|Deal the First Hand=发第一手牌|Deal the First Round=发第一轮|Deal Next Hand=发下一手牌|Deal Next Round=发下一轮|Deal the Cards=发牌|Deal the Deck=发牌|Shuffle=洗牌|Chip Standings=筹码排名|Final Chip Stacks=最终筹码|Final coins=最终金币|Place Wager=下注|Wagers Locked=下注已锁定|Call Bluff=质疑吹牛|Call Liar=喊“吹牛”|Clubs=梅花|Diamonds=方块|Hearts=红桃|Spades=黑桃|Pick the Next Suit=选下一种花色|Wild 8 — Pick a Suit=万能 8：选花色|Max Cards per Play=每次最多出牌|Special Cards (2, Q, A)=特殊牌（2、Q、A）|Play again=再玩一次|Lives=生命|Starting Lives=起始生命
Continue=继续|Try Again=再试一次|Try it=试一试|Reveal=揭晓|Show=显示|Hide=隐藏|Peek=偷看|Tap to Reveal Role=点击查看身份|Hold or Tap to Reveal=按住或点击查看|Hide Word=隐藏词语|Word Memorized=记住词语了|Role Memorized=记住身份了|Memorized — Hide & Pass=记住了，隐藏并传手机|Got It — Hide & Pass=知道了，隐藏并传手机|Lock In & Pass=确定并传手机|Pass the phone on=把手机传下去|Passing the phone=传手机中|Pass the phone 同机轮流=同机轮流|Ready — Start Voting=准备好了，开始投票|Everyone Ready — Start Voting=都准备好了，开始投票|Start Secret Voting=开始秘密投票|Call the Vote=发起投票|Vote for this one=投这个|Vote for the funniest=投给最好笑的|Vote Locked In=投票已锁定|Vote Submitted=已投票|Cast Your Vote=投出你的一票|Cast Your Ballot=投出你的一票|Seal Ballot=封好选票|Ballot Sealed=选票已封|Submit=提交|Submit Final Guess=提交最终答案|Lock it in=锁定|Lock In Guess=锁定猜测|Lock In Estimate=锁定估数|Lock In Vote=锁定投票|Lock In Caption=锁定配文|Lock in description=锁定描述|Guess=猜|Accuse=指认|Suggest=推理|End turn=结束回合|End Turn Early=提前结束回合|Start Writing Round=开始写作|Write=写|Write Time=书写时间|Describe=描述|Describe the drawing in your own words=用自己的话描述这幅画|Your sentence=你的句子|Your secret phrase=你的秘密短语|Done drawing=画完了|Remember this drawing=记住这幅画|Draw this=画这个|Draw Time=作画时间
See Results=查看结果|See Scoreboard=查看记分板|See Final Standings=查看最终排名|See Grand Prize Scoreboard=查看总记分板|See the final scores=查看最终得分|See the finish=查看结局|Final Scoreboard=最终记分板|Final scores=最终得分|Final standings=最终排名|Final Podium=最终领奖台|Live Standings=实时排名|Round Over=本轮结束|Round Points=本轮得分|Round Skipped=本轮已跳过|Round Reveal=本轮揭晓|Waiting=等待中|Watching=观战中|Playing=游戏中|Playing online=在线游戏|Victory=胜利|Solution=答案|Solution Revealed=答案揭晓|Missed=没中|Skips / Turn=每回合跳过次数|Correct +1=答对 +1|Score +1=得分 +1|Start Game=开始游戏|Start Sprint=开始冲刺|Start the race=开始比赛|Start the Show=开始节目|Start Expedition=开始远征|Start Now=现在开始|Start Survey=开始勘测|Start Surveying=开始勘测|Start the Stopwatch=开始计时|Stop the Clock=停住时钟|START CLOCK=开始计时|Take the Clock=上场计时|Stop=停止|Resume game=继续游戏|Restart Race=重新比赛|Race again=再比一次|Run again=再跑一次|Ride Again=再滑一次|Keep racing=继续比赛|Same track again=同一赛道再来|New course=新赛道|New puzzle=新谜题|New player=新玩家|Daily puzzle=每日谜题|Daily board=今日排行|Play today's board=玩今日关卡|Standings=排名|Show log=显示记录|Watch a demo race=观看演示赛|Stop demo=停止演示
Reset=重置|Reset Board=重置棋盘|Reset Board (Restart)=重置棋盘（重开）|Restart / New Table=重开 / 换一桌|New Round / Restart=新一轮 / 重开|New Show / Restart=新节目 / 重开|Restart / New Broadcast=重开 / 新节目|Flip=翻转|Swap=交换|Swap: take Black=换边：执黑|Place=场地|Place stone=落子|Board=棋盘|Map=地图|Land=地图|Turns=回合|Turns each=每人轮数|Turns per Player=每人回合数|Draw time=每轮时间|Difficulty=难度|Holes=球洞|Whole hole=整个球洞|Next Hole=下一洞|Tee Off=开球|Power=力度|Angle=角度|FIRE=开火|Fire=开火|Fire Mode=射击方式|Volley=齐射|Aim=瞄准|Shoot=射击|JUMP=跳|HOLD TO HOP HIGHER=按住跳得更高|HAND BRAKE=手刹|SLIDE=滑|OPEN UMBRELLA=打开雨伞|TAP=点|WAIT=等等|Steady=稳住|Zoom=缩放|Toggle Zoom=缩放|Turn back=返航|Keep diving=继续下潜|Number of Dives=下潜次数|Roll=掷骰|Roll it in=掷出|Bank=存分|Hold=保留|Select Scoring Dice=选择得分骰|Scratch All=全部刮开|Number of Cards=牌数|Starting Dice=起始骰子|Die=骰子|Dice=骰子|Hide my dice=藏起我的骰子|Hint Tokens=提示标记|Give hint=给提示|Send clue=发送线索|Transmit Clue=发送线索|Reveal Role=查看身份|Your one guess:=你唯一一次猜测：|Who did it?=谁干的？|With what?=用什么？|Where?=在哪里？|Who?=是谁？|The story=故事|The story so far=目前的故事|The Table=牌桌|The case file=案卷|See the case file=查看案卷|Case closed=结案|Next Leader=下一位队长|Propose Crew=提名队员|Approve=同意|Reject=反对|Success=成功|Sabotage=破坏|Agree=同意|Disagree=不同意|Depends=看情况|Night Action=夜间行动|Villager=村民|Villagers=村民|Werewolf=狼人|Werewolves=狼人|Seer=预言家|Doctor=医生|Red=红|Blue=蓝|Green=绿|Gold=金|Pink=粉|Violet=紫|Cyan=青|Colour=颜色|Animal=动物|Start Voting=开始投票|Open the Voting Booth=打开投票箱|Ready for Nightfall=准备入夜|Begin the Night=开始夜晚|Begin Day Discussion=开始白天讨论|Begin the Hunt=开始追捕|Continue to Dawn=进入黎明|Pick Up & Continue=拿起手机继续|Open the case=打开案件|Open Case File=打开案卷|Open the Book=打开书本|Close the Book=合上书本|Close Manual=关闭手册|Close it=关上
Fence Line=围栏连线|Bank or Bust=见好就收|Blind Hand=盲牌合作|Bluff Cards=吹牛纸牌|Circuit Out=电路熄灯|Crazy Eights Plus=疯狂八点加强版|Drop Line=四子棋|Hex Chain=六边连线|Hold'em Night=德扑之夜|Know It All=知识大比拼|Make 24 Race=24 点竞速|Pebble Pit=卵石坑|Putt Garden=推杆花园|Thorn & Bloom=荆棘与玫瑰|Twenty-One=二十一点|Ultimate Grid=终极九宫格|Werewolf Night=狼人之夜|Word Ladder=单词天梯|Ballpark Wager=估数下注|Ballpark=估个大概|Blind Auction=暗标拍卖|Bullseye Breeze=靶心微风|Bump Island=碰碰冰岛|Caption Clash=妙语对决|Lantern Hunt=提灯追踪|Liar's Dice=吹牛骰子|Lonely Number=孤独数字|Odd One Out=谁是异类|One Word Clue=一词提示|Pennant Dash=彩旗冲刺|Quick Draw Duel=快枪对决|Scramble Sprint=字母冲刺|Spectrum Dial=心意刻度盘|Telephone Doodle=传话画画|Word Grid Spies=词语特工|Claimstake=圈地大战|Boomhill=轰轰山丘|Calculate 24=算 24 点|Dune Derby=沙丘赛驼
Raise the Curtain=拉开帷幕|Open Sketchbooks=打开画本|Start the Clash=开始对决|Pass Phone to Writers=传手机给写手|Tune In & Start=开始|Pin First Mystery Word=钉上第一个谜词|Light the Lanterns=点亮灯笼|Launch Operation=开始行动|Launch Naval Operation=开始海战|Light the First Fuse=点燃第一根引线|Open the Auction House=开启拍卖行|Open Secret Bidding=开始秘密出价|Step Up to the Plate=上场|Open the Vault=打开金库|Power On Synth=打开合成器|Power Up Board=启动电路板|Submerge Submarine=潜艇下潜|Enter the Chamber=进入房间|Stop The Presses — Start=开始|Print the First Ticket=打印第一张票|Begin Mosaic=开始铺设|Go Live On Air=开始直播|Set the Type=开始排版|Open the Scrapbook=打开剪贴簿|Fill the Pits=摆好棋子|Enter Laser Arena=进入场地|Deal Coasters=发杯垫|Deal the Cups=发骰盅|Open The Archive=打开档案|Open Blueprint=打开图纸|Deal First Question=出第一题|Change=修改|Standard=标准|Quick=快速|Long=长局|Person=人物|People=人物|Movies=电影|Animals=动物|Actions=动作|Run=开跑|Party=派对|Print=打印|Tap a crossing=点一个交叉点|Tap a number=点一个数字|13 (quick)=13（快）|19 (long)=19（长）|One each=每人一张|Two each (long)=每人两张（长）|Speedrun Timed Run=限时速通|Roll the pyramid +1 🪙=摇金字塔 +1 🪙|Leg bet who leads now=本赛段下注：谁领先|Race bet 🤫 secret pick=全程下注 🤫 秘密选择|Desert tile +1 or −1 trap=沙漠板块 +1 或 −1 陷阱|Hold to peek at my secret bets=按住偷看我的秘密下注|Leg bet=赛段下注|who leads now=谁领先|secret pick=秘密选择|Pass the phone to=请传给|Racers=玩家|Field Roster=玩家|Cast & Teams=玩家|Artists=玩家|Broadcast Crew=玩家|Diner Booths=玩家|Pyrotechnics Crew=玩家|Operatives=玩家|Commanders=玩家|Players at the Table=玩家|Bidders=玩家|Synth Players=玩家|Surveyors=玩家|Competitors=玩家|Dive Crew=玩家|Newsroom Staff=玩家|Artisans=玩家|Studio Guests=玩家|Duelists=玩家|Contestants=玩家|Wordsmiths=玩家|Parlor Guests=玩家|Curators=玩家|Drafters=玩家|Table Roster=玩家|Rounds Each=每人轮数|Wrong-Answer Lockout=答错暂停|1s are Wild=1 点是万能|Prompt Categories=题目类别|Rank Climb=点数递增|When Stuck=无牌可出时|Fuses (Lives)=引线（生命）|Target Vault=目标分数|Race length=比赛时长|Run length=跑动时长|Race limit=时间上限|Caliber Settings=难度设置|Fade After=消失时间|Expedition Options=远征设置|Editorial Desk=编辑设置|Beat / Category=类别|Editions=版本|Meadow Size=草地大小|Choose Edition=选择版本|Give Up=放弃|Starting Stones per Pit=每坑起始石子|Match=比赛|Decoy Flashes=假闪光|Table Stakes=赌注设置|Surprise=随机
`;
  /* Buttons with a name or number inside. {} is kept as written. */
  const PATTERNS = [
    ["How to Play {}", "{} 玩法说明"], ["I am {} — Continue", "我是 {}，继续"], ["I am {} — Verify Clearance", "我是 {}，确认身份"], ["Confirm Identity: {}", "确认身份：{}"], ["I'm {} — Take the Clock", "我是 {}，上场计时"], ["I'm {}: let me peek", "我是 {}，让我看看"], ["I'm {}: open it", "我是 {}，打开"], ["I'm {}. Break the seal", "我是 {}，拆封"], ["I'm {}: show my coasters", "我是 {}，看我的杯垫"], ["{}, take the cup", "{}，拿起骰盅"],  ["I'm {} — Ready", "我是 {}，准备好了"], ["I'm {} — Ready to Vote", "我是 {}，准备投票"],
    ["I'm {} — Show My Hand", "我是 {}，看手牌"], ["I'm {} — Show Screen", "我是 {}，显示屏幕"], ["I'm {} — Show Question", "我是 {}，看题目"], ["I'm {} — Place Wager", "我是 {}，下注"],
    ["I'm {} — Enter My Bid", "我是 {}，出价"], ["I'm {} — Take My Turn", "我是 {}，开始我的回合"], ["I'm {}, show my screen", "我是 {}，显示我的屏幕"], ["I am {}", "我是 {}"], ["I'm {}", "我是 {}"],
    ["Pass to {}", "传给 {}"], ["Raise to {}", "加注到 {}"], ["Call {}", "跟注 {}"], ["Bank +{}", "存分 +{}"], ["Roll {} Dice", "掷 {} 颗骰子"], ["Start {}'s Turn", "开始 {} 的回合"],
    ["{}'s turn", "{} 的回合"], ["Waiting for {}", "等待 {}"], ["Skip ({} left)", "跳过（剩 {}）"], ["Round {}", "第 {} 轮"], ["Hole {}", "第 {} 洞"], ["Night: {}", "第 {} 夜"],
    ["Pick up {}", "拿起 {}"], ["Propose Crew ({}/{})", "提名队员（{}/{}）"], ["Lock In Wagers ({}/2)", "锁定下注（{}/2）"], ["Reset ({})", "重置（{}）"], ["Repeat ({})", "重听（{}）"]
  ];

  const norm = s => s.replace(/\s+/g, " ").replace(/’/g, "'").trim();
  const key = s => norm(s).toLowerCase();
  const DICT = new Map();
  PAIRS.split(/[|\n]/).forEach(p => { const i = p.indexOf("="); if (i > 0) DICT.set(key(p.slice(0, i)), p.slice(i + 1).trim()); });
  const rx = s => s.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\}/g, "(.{1,24}?)");
  const RULES = PATTERNS.map(([en, zh]) => [new RegExp("^" + rx(en) + "$", "i"), zh]);

  /* outer arrows, ticks, emoji and end marks stay where they are */
  const EDGE = /^([^A-Za-z0-9½{(\u4e00-\u9fff]*)([\s\S]*?)((?:\s*(?:[→←↑↓›‹»«▶◀✓✕★]|\p{Extended_Pictographic}|️)|\s*[!.…]+)*\s*)$/u;
  function lookup(body) {
    const hit = DICT.get(key(body)); if (hit) return hit;
    const s = norm(body);
    for (const [re, zh] of RULES) { const m = re.exec(s); if (m) { let i = 1; return zh.replace(/\{\}/g, () => { const v = m[i++]; return DICT.get(key(v)) || v; }); } }
    return null;
  }
  /* English text -> Chinese, or null to leave it alone */
  /* hint: a "English=中文" line from data-zh, for a word that means something else on that one button */
  function translate(text, hint) {
    const m = EDGE.exec(String(text)); if (!m || !/[A-Za-z]/.test(m[2])) return null;
    let [, pre, body, post] = m;
    if (hint) { const i = hint.indexOf("="); if (i > 0 && key(hint.slice(0, i)) === key(body)) return pre + hint.slice(i + 1) + post; }
    let out = lookup(body);
    if (out === null && post.trim()) out = lookup(body + post.trim());      // "Who did it?" and "Leave this room?" carry their own mark
    else if (out !== null) post = post.replace(/!/g, "！").replace(/\.(?!\.)/g, "。");
    else return null;
    if (out === null) return null;
    if (/[？！。：]$/.test(out)) post = post.replace(/^[?!.？！。：]+/, "");
    const lead = /^\s*/.exec(String(text))[0];
    return (pre.startsWith(lead) ? pre : lead + pre) + out + post;
  }

  const out = { translate, DICT, PATTERNS };
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = out; return; }

  /* ---- in a page ---- */
  const L = root.PGLang; if (!L) return;
  const LABELS = 'button,summary,label,legend,option,th,dt,h1,h2,h3,h4,a,[role="button"],[role="tab"],[class*="btn"],[class*="label"],[class*="title"],[class*="kicker"],[class*="head"],[class*="chip"],[class*="pill"],[class*="tab"],[class*="stat"]';
  const CONTENT = '[data-no-t],[class~="word"],[class$="-word"],[class*="-word "],[contenteditable],textarea,script,style';   // the game's words stay as dealt
  const done = new Map();                                                   // text node -> [English, Chinese], to switch back
  function one(node) {
    const el = node.parentElement; if (!el || !el.closest(LABELS) || el.closest(CONTENT)) return;
    const was = done.get(node); if (was && node.nodeValue === was[1]) return;
    const zh = translate(node.nodeValue, el.getAttribute("data-zh")); if (zh === null || zh === node.nodeValue) return;
    done.set(node, [node.nodeValue, zh]); node.nodeValue = zh;
  }
  function walk(n) {
    if (n.nodeType === 3) return one(n);
    if (n.nodeType !== 1) return;
    const w = document.createTreeWalker(n, 4); let t; while ((t = w.nextNode())) one(t);
  }
  const watcher = new MutationObserver(list => {
    for (const m of list) { if (m.type === "characterData") one(m.target); else m.addedNodes.forEach(walk); }
    if (done.size > 2000) done.forEach((v, node) => { if (!node.isConnected) done.delete(node); });
  });
  function run(lang) {
    if (lang === "zh") { walk(document.documentElement); watcher.observe(document.documentElement, { childList: true, subtree: true, characterData: true }); return; }
    watcher.disconnect(); done.forEach(([en, zh], node) => { if (node.nodeValue === zh) node.nodeValue = en; }); done.clear();
  }
  L.onChange(run); run(L.get());
  root.PGZhUI = out;
})(typeof window !== "undefined" ? window : globalThis);
