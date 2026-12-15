/* Chinese (Simplified) names and one-line pitches for the home page and the lobby, plus which games have words that exist only in English.
   tools/scaffold-games.js copies these into games.json (nameZh, pitchZh, content, hideInZh). Not a translation of the game pages themselves.
   Native-speaker review wanted: names were written to read naturally, not to match any published title.

   content:  "any"  no words of its own (the language does not matter)     "both"  English and Chinese words (the room option `lang` picks)
             "en"   words exist only in English for now                    "zh"    Chinese words only
   hideInZh: true   the game cannot work with Chinese words at all (a word ladder), so it is not offered when the site is in Chinese. */
"use strict";
module.exports = {
  derby: { name: "沙丘赛驼", pitch: "押注哪只骆驼先跑完沙丘赛道。小心，有两只淘气的骆驼会反方向跑。" },
  c24: { name: "算 24 点", pitch: "用加、减、乘、除把四个数凑成 24。" },
  manor: { name: "午夜庄园", pitch: "灯笼点亮的花园庄园里发生了一桩午夜命案。每局的房间布局都不同：搜查大厅，用巧妙的提问套朋友的话，推理出真相。", content: "both" },
  odd: { name: "谁是异类", pitch: "每个人拿到同一个秘密词语，只有一个人拿到相近的另一个词。轮流说一个词当线索，再投票找出异类。", content: "both" },
  wolf: { name: "狼人之夜", pitch: "隐藏身份，黑夜与白天交替。村民投票淘汰一个人，手机来当旁白。" },
  m24: { name: "24 点竞速", pitch: "大家看到同样的四张牌，最先算出 24 的人赢下这一轮。" },
  dice: { name: "吹牛骰子", pitch: "每人秘密摇骰子，轮流叫出全桌某个点数的个数，或者喊“你在吹牛”。" },
  spies: { name: "词语特工", pitch: "两队对着一张词语格子。队长知道哪些词是自己队的，只能给一个词的线索。", content: "en" },
  char: { name: "轮流比划", pitch: "一叠题卡、一个计时器、两队得分。比划出来，队友来猜，然后传手机。", content: "en" },
  doodle: { name: "传话画画", pitch: "写一句话，下一个人画出来，再下一个人描述这幅画，如此传下去，最后揭晓整条传话链。" },
  caption: { name: "妙语对决", pitch: "出现一个题目，大家秘密写下最搞笑的回答，由评委选出赢家。", content: "en" },
  dial: { name: "心意刻度盘", pitch: "一个玩家看到刻度上的秘密位置（比如从“冷”到“热”），给出线索，全队来转动刻度盘。", content: "en" },
  clue: { name: "一词提示", pitch: "大家各自秘密写下一个线索词来提示谜底，重复的线索会被抵消，再由一个人来猜。", content: "en" },
  bluff: { name: "吹牛纸牌", pitch: "把牌面朝下打出并宣称点数，任何人都可以揭穿你。最先出完手牌的人获胜。" },
  eights: { name: "疯狂八点 Plus", pitch: "用一副标准牌玩的出牌游戏，还可以加入自选的特殊规则牌。空位可以由电脑补上。" },
  blind: { name: "盲牌合作", pitch: "合作型牌类游戏：你看得到所有人的牌，唯独看不到自己的，靠互相提示一起搭出牌组。" },
  missions: { name: "涂黑行动", pitch: "隐藏阵营。每轮队长挑选队员，大家投票，队员秘密选择完成任务或搞破坏。" },
  fleet: { name: "隐藏舰队", pitch: "两人各自在格子上藏好战舰，轮流报坐标猜对方的位置。" },
  potato: { name: "烫手山芋", pitch: "一根看不见的引线正在燃烧。回答题目，把手机传下去，爆炸时拿着手机的人接受惩罚。", content: "en" },
  blackjack: { name: "二十一点", pitch: "不爆牌的前提下，点数比庄家更接近 21。可以要牌、停牌、加倍、分牌。只用游戏筹码，不涉及金钱。" },
  holdem: { name: "德扑之夜", pitch: "用游戏筹码玩的德州扑克。两张底牌、五张公共牌，最大的五张牌组合赢走底池。空位可以由电脑补上。" },
  minigolf: { name: "推杆花园", pitch: "九个迷你球洞，有围墙、沙坑、水池和弹跳器。轮流瞄准推杆，杆数最少者获胜。" },
  draw: { name: "涂鸦猜词", pitch: "一个人画，大家猜。在手机上画出秘密词语，朋友们抢着猜。词语涵盖美食、动物到成语。", content: "zh" },
  auction: { name: "暗标拍卖", pitch: "秘密出价竞拍稀奇古怪的奢侈品、受诅咒的遗物和神秘箱子。出价最高者得到拍品，但最后剩余筹码最少的人要受罚。", content: "en" },
  bank: { name: "见好就收", pitch: "掷骰子、留下得分骰，再决定要不要存分。爆掉就会失去本回合的分数。" },
  beat: { name: "节拍回声", pitch: "八十年代口袋鼓机与合成器：六个发光的按键播放一段节拍，轮到的人凭记忆重复出来。" },
  boomhill: { name: "轰轰山丘", pitch: "山丘上的小坦克。选好角度和力度开炮，看着地形被炸变样。最后一辆坦克获胜。" },
  breeze: { name: "靶心微风", pitch: "有风的射箭场。大家秘密选瞄准点，风向对所有人公开，所有箭同时落下。读懂风，修正瞄准。" },
  bumpisland: { name: "碰碰冰岛", pitch: "小企鹅在一块圆形浮冰上滑来滑去，浮冰一圈一圈融化。大家秘密选择推的方向，同时出手，谁留到最后谁赢。" },
  circuit: { name: "电路熄灯", pitch: "5×5 的发光电路板，点一个节点会让它和上下左右的节点一起切换。用尽量少的步数让所有节点熄灭。" },
  clock: { name: "停住时钟", pitch: "出现一个目标时长（比如 7.00 秒）。点开始，两秒后计时消失，再点停止，越接近目标越好。" },
  deepsea: { name: "深海贪心", pitch: "全员共用一罐潜艇氧气。沿着宝藏路径向下潜，拿宝藏，或者折返回潜艇。带着的宝藏越多，氧气耗得越快。" },
  drop: { name: "落子连线", pitch: "四子连线，但带一点新花样：每位玩家有一个铁砧和一个推手。" },
  fakenews: { name: "假新闻编辑部", pitch: "电报上出现一个冷门的真实事实或生僻词，大家秘密写下最像真的假答案，和真相混在一起，再投票猜哪个是真的。", content: "en" },
  fence: { name: "围栏连线", pitch: "在点阵上画围栏。围成一格就归你，并且再走一步。" },
  fib: { name: "两真一假", pitch: "轮到的讲述者私下写下两件真事和一件谎话（可参考提示），三句话随机排好，其他人来猜哪句是假的。", content: "en" },
  glowpath: { name: "萤光小径", pitch: "提灯人在夜里穿过三条车道宽的山洞一分钟。躲开石头和石柱，跳过裂缝，收集火星。大家同时跑同一个山洞，谁的光最亮谁赢。" },
  hex: { name: "六边连线", pitch: "在 9×9 菱形棋盘上放釉面陶瓷六边形，连出一座连接己方两条对边的桥。不可能出现平局。" },
  hottake: { name: "观点温度计", pitch: "演播室屏幕上出现一个有争议的说法。大家秘密选择同意、不同意或看情况，并预测多数人会怎么选。", content: "en" },
  ladder: { name: "单词天梯", pitch: "每次只改一个字母，把四个字母的起始单词变成目标单词，步数越少越好。", content: "en", hideInZh: true },
  likely: { name: "谁最可能", pitch: "出现一个轻松的“最……”题目，大家秘密投票给房间里的某个人，宝丽来风格的柱状图揭晓谁得票最多。", content: "en" },
  mancala: { name: "卵石坑", pitch: "经典的六坑播棋，核桃木棋盘配光滑的河石。逆时针播种，在自己的仓里连环再走，还能隔着棋盘吃子。" },
  quickdraw: { name: "快枪对决", pitch: "把手机平放在桌子中间，每人守一个角落。只在真正的绿色信号亮起时才点，别被假闪光骗了！" },
  quiz: { name: "知识大比拼", pitch: "在自己的手机上抢答，中英双语。答得越快，得分越高。", content: "both" },
  skull: { name: "荆棘与玫瑰", pitch: "每人有三个玫瑰杯垫和一个荆棘杯垫。把杯垫面朝下放好，再叫出你能翻开几个而不碰到荆棘。" },
  timeline: { name: "编年线", pitch: "轮流把一项发明、一部电影或一个历史事件放到共享时间线上正确的位置，放错就失去一条命。", content: "en" },
  ultgrid: { name: "终极九宫格", pitch: "九个嵌套的井字棋盘排成 3×3。你下的位置决定对手下一步要去哪个小棋盘。连赢三个小棋盘者夺得大棋盘。" },
  wager: { name: "估数下注", pitch: "大家猜一个令人意外的数字事实，猜测值在“下注垫”上排好序，再用筹码押哪个最接近且不超过。", content: "en" }
};
