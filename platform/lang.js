/* The site language setting (English or 中文). One choice for the whole site, kept on this phone.

   In a page:   <script src="../platform/lang.js"></script>   then   PGLang.t("Make a room")   ->  "创建房间" in Chinese, the same English text otherwise.
     PGLang.t("Waiting for {name}.", { name })      fills {names}; a sentence with no Chinese line yet shows in English, never blank.
     PGLang.get() -> "en" | "zh"      PGLang.set("zh")      PGLang.onChange(fn)      PGLang.add({ "English": "中文", ... })   (a game page adds its own lines)
     Static text:  <h2 data-t>Play now</h2>   <input data-t-ph="Your name">   <button data-t-label="Close">   are translated by PGLang.apply() (runs on load and on change).
     Games:  PGLang.gameName(g) / gamePitch(g) use the registry's nameZh / pitchZh;  PGLang.visible(g) is false for a game with hideInZh;  PGLang.englishOnly(g) is true when its words exist only in English.
   Chinese here is Simplified. A game's own words (odd, quiz, ...) are chosen by the room option "lang", whose default is this setting.
   Tested in tools/test-lang.js (Node). */
(function (root) {
  "use strict";
  const KEY = "party-games.lang.v1";

  /* English text -> Chinese. The key is the English sentence exactly as the page writes it. {name} style holes must match on both sides (test-lang checks). */
  const zh = {
    /* shared chrome and the home page */
    "Party games": "派对游戏", "Language": "语言", "English": "English", "Chinese": "中文",
    "Pick a game. Pass the phone.": "选个游戏，传着手机玩。",
    "Short games for a table of friends. One phone is enough, and there is nothing to sign up for.": "给一桌朋友玩的短小游戏。一部手机就够了，不用注册。",
    "Make a room": "创建房间", "Own phones, or play the computer": "用各自的手机，或者和电脑玩",
    "People at the table": "几个人玩", "How many people are playing": "有几个人在玩",
    "Any": "不限", "Two": "2 人", "3 to 4": "3 至 4 人", "5 to 8": "5 至 8 人", "9 or more": "9 人以上",
    "Play now": "现在就玩", "These run in your browser, on a phone or a laptop.": "在浏览器里就能玩，手机或电脑都行。",
    "On the way": "即将上线", "Each of these gets its own look before it ships.": "每个游戏上线前都会有自己的外观。",
    "Every game here uses original names, art and rules text. They are inspired by classic party and board games and are not affiliated with any published game.": "这里的每个游戏都使用原创的名称、美术和规则文字。它们受经典聚会游戏和桌游启发，与任何已发行的游戏均无关联。",
    "{p} to play now, {n} on the way": "{p} 个可以玩，{n} 个即将上线",
    "Nothing to play yet for that group. {n} on the way": "这个人数暂时没有可玩的游戏，{n} 个即将上线",
    "{n} people": "{n} 人", "1 to {max} people": "1 至 {max} 人", "{min} to {max} people": "{min} 至 {max} 人",
    "Play": "开玩", "Play {name}": "玩 {name}", "Soon": "即将上线", "English words only": "词语仅限英文",
    "The game list could not load. If you opened this file directly, serve the folder instead (python3 -m http.server) and open it in the browser.": "游戏列表加载失败。如果你是直接打开的这个文件，请改用本地服务器打开该文件夹（python3 -m http.server）。",
    "This page needs JavaScript to show the games.": "本页需要 JavaScript 才能显示游戏。",

    /* the lobby */
    "Play together": "一起玩", "Your room": "你的房间", "Sample lobby": "示例大厅",
    "Waking the game server… It sleeps when nobody is playing, so the first visit can take up to a minute. Hang on, this page keeps trying.": "正在唤醒游戏服务器……没人玩的时候它会休眠，所以第一次打开可能要等一分钟。请稍候，本页会自动重试。",
    "Looking for the game server…": "正在连接游戏服务器……",
    "Online rooms need the game server, and this page cannot reach it right now. Passing one phone around still works in every game.": "在线房间需要游戏服务器，但本页暂时连不上它。传一部手机轮流玩，在所有游戏里依然可用。",
    "Check again": "再试一次", "See a sample lobby": "看看示例大厅",
    "Everyone plays on their own phone. One person makes a room and shares the four-letter code. Then the host picks the game.": "每人用自己的手机玩。一人创建房间，把四位字母的房间码分享给大家，再由房主选游戏。",
    "Your name": "你的名字", "What should friends call you?": "朋友该怎么称呼你？",
    "or join a friend's room": "或加入朋友的房间", "Room code": "房间码", "CODE": "房间码", "Join": "加入",
    "Computer player": "电脑玩家", "Computer difficulty": "电脑难度", "Add computer": "添加电脑",
    "Easy": "简单", "Medium": "中等", "Hard": "困难",
    "{name} has no computer players yet.": "{name} 暂时没有电脑玩家。",
    "you": "你", "host": "房主", "computer, {level}": "电脑（{level}）", "online": "在线", "offline": "离线", "Remove": "移除", "Remove {name}": "移除 {name}",
    "{n} players": "{n} 位玩家", "{a} to {b} players": "{a} 至 {b} 位玩家", "Pass the phone only": "只能传手机玩", "{cap}, no series points": "{cap}，不计系列赛积分",
    "No game in your list fits {n} players. Pick one below (it will not give series points unless it is in your list), or end the series to change the list.": "你的列表里没有适合 {n} 位玩家的游戏。请在下方另选一个（不在列表里的游戏不计系列赛积分），或结束系列赛来修改列表。",
    "No game in your list fits {n} players with computers. Pick one below (it will not give series points unless it is in your list), or end the series to change the list.": "你的列表里没有适合 {n} 位玩家（含电脑）的游戏。请在下方另选一个（不在列表里的游戏不计系列赛积分），或结束系列赛来修改列表。",
    "Pick a game to start.": "选一个游戏开始。", "Waiting for {name} to pick a game.": "等待 {name} 选游戏。",
    "{game} needs at least {min} players. Waiting for {more} more.": "{game} 至少需要 {min} 位玩家，还差 {more} 位。",
    "{game} takes up to {max} players. Remove {k} or pick another game.": "{game} 最多 {max} 位玩家。请移除 {k} 位，或换一个游戏。",
    "{game} takes up to {max} players. The host needs to remove {k}.": "{game} 最多 {max} 位玩家。房主需要移除 {k} 位。",
    "Everyone here? Start when you are ready.": "人到齐了吗？准备好就开始吧。", "Waiting for {name} to start.": "等待 {name} 开始。",
    "Options for {game}": "{game} 的设置", "Connection lost. Reconnecting…": "连接已断开，正在重连……",
    "Friends open this page, type the code and tap Join.": "朋友打开本页，输入房间码，点“加入”即可。", "Share invite": "分享邀请",
    "People ({n} of {max})": "玩家（{n} / {max}）", "This game": "本局游戏", "Pick a game": "选择游戏", "The game": "游戏", "Game": "游戏",
    "Start game {i} of {t}: {name}": "开始第 {i} / {t} 局：{name}", "Start {name}": "开始 {name}", "Leave room": "离开房间",
    "Play a series": "来一场系列赛", "Several games in a row. Each game gives points by finishing place, and the most points at the end wins.": "连续玩好几局。每局按名次得分，最后总分最高者获胜。",
    "How many games": "玩几局", "Number of games": "局数", "Order of games": "游戏顺序", "Random from my list": "从我的列表里随机", "I pick each game": "我来选每一局",
    "Games that can come up": "可能出现的游戏", "All": "全选", "None": "全不选", "Start series": "开始系列赛",
    "Final standings": "最终排名", "Series": "系列赛", "Series finished after {t} games": "系列赛已在 {t} 局后结束", "Game {i} of {t}": "第 {i} / {t} 局", "Game {i}/{t}": "第 {i}/{t} 局",
    "{names} wins the series with {pts} points.": "{names} 以 {pts} 分赢得系列赛。", "{names} tie for the win with {pts} points.": "{names} 以 {pts} 分并列获胜。",
    " and ": "和", "(you)": "（你）", "Series standings": "系列赛排名", "New series": "新系列赛", "Done": "完成", "End series": "结束系列赛",
    "Connecting…": "连接中……", "Reconnecting to your room…": "正在重连你的房间……", "Your last room has ended.": "你上一个房间已结束。",
    "Type the four-letter room code from your friend.": "请输入朋友给你的四位房间码。", "That game is pass-the-phone only for now.": "这个游戏目前只能传手机玩。",
    "This is a sample lobby, so nothing starts.": "这是示例大厅，所以不会开始游戏。",
    "Join my room. Code {code}.": "加入我的房间，房间码 {code}。", "Join my room. Code {code}: {link}": "加入我的房间，房间码 {code}：{link}",
    "Invite copied. Paste it to your friends.": "邀请已复制，粘贴发给朋友吧。", "Share this code: {code}": "把这个房间码告诉朋友：{code}",
    "Player": "玩家", "Computer": "电脑",

    /* the room bar and the results sheet inside every game */
    "Game over": "游戏结束", "Game over. Waiting for the host": "游戏结束，等待房主", "Your turn": "轮到你了", "Waiting for {name}": "等待 {name}",
    "Reconnecting…": "重连中……", "Scores": "积分", "Final scores": "最终积分", "Next game": "下一局", "Back to the lobby": "回到大厅", "Leave": "离开",
    "Game not counted": "本局不计分", ", done": "，已结束", "Close": "关闭", "tied": "并列",
    "Leave this room? A computer will take your turns.": "离开这个房间？之后由电脑接替你的回合。", "The room closed.": "房间已关闭。",
    "Places and points for this game, and the running total.": "本局的名次、得分，以及累计总分。",
    "Tied players share the points for the places they cover.": "并列的玩家平分所占名次的积分。",
    "Winner: {name}": "获胜者：{name}", "Winners: {names} (tied)": "获胜者：{names}（并列）",
    "Series scores": "系列赛积分", "{p} of {t} games played.": "已玩 {p} / {t} 局。", "This game did not count": "本局不计分",
    "It gave no points. The totals are unchanged.": "这局没有积分，总分不变。", "Points": "得分", "Total": "总分", "Last game": "上一局",
    "{x} seconds": "{x} 秒", "Time": "时间",

    /* voting: the next game of a series, and skipping a game */
    "Vote on three games": "三选一投票", "Vote for the next game": "投票选下一个游戏", "Vote for the next game. {voted} of {of} have voted.": "投票选下一个游戏，已有 {voted} / {of} 人投票。",
    "Three games to vote on": "三个候选游戏", "{n} votes": "{n} 票", "Back to the three cards": "回到三选一", "Choose any game instead": "改为自己任选一个游戏",
    "The most votes wins. A tie is settled by chance, and a player who does not vote is left out.": "得票最多的游戏获胜，平票时随机决定，没投票的玩家不计入。",
    "The last game was skipped. It gave no points.": "上一局被跳过了，没有积分。",
    "Skip": "跳过", "Vote to skip this game": "投票跳过本局", "Skip this game? Your vote is the last one needed, so it ends now.": "跳过本局？你的这一票是最后需要的一票，本局会立刻结束。",

    /* room option labels (from the registry) */
    "Dice per turn": "每回合骰子数", "One die (slower, more tunnels)": "一颗骰子（更慢，隧道更多）", "Two dice (faster)": "两颗骰子（更快）",
    "Hint tokens": "提示标记", "8 (classic)": "8（经典）", "6 (harder)": "6（更难）", "4 (hard)": "4（困难）",
    "Fuses": "引线", "3 (classic)": "3（经典）", "2 (risky)": "2（冒险）",
    "Turns each": "每人几轮", "1 turn each (quick)": "每人 1 轮（快）", "2 turns each": "每人 2 轮", "3 turns each (long)": "每人 3 轮（长）",
    "Drawing time": "作画时间", "60 seconds": "60 秒", "90 seconds": "90 秒", "120 seconds (relaxed)": "120 秒（轻松）",
    "Lots": "拍品数量", "8 lots": "8 件", "6 lots (quick)": "6 件（快）", "10 lots": "10 件", "12 lots (long)": "12 件（长）",
    "Starting coins": "起始筹码", "60 (tight)": "60（紧）", "150 (loose)": "150（宽松）",
    "Target score": "目标分数", "2,000 (quick)": "2,000（快）", "5,000 (long)": "5,000（长）",
    "Lives each": "每人几条命", "1 (sudden death)": "1（一击毙命）", "3 (relaxed)": "3（轻松）",
    "Tempo": "节奏", "Slow": "慢", "Fast": "快",
    "How we shoot": "射击方式", "Turns (one at a time)": "轮流（一次一个）", "Volley (all aim in secret, fire together)": "齐射（各自秘密瞄准，一起开火）",
    "Rounds": "轮数", "5 rounds": "5 轮", "3 rounds (quick)": "3 轮（快）", "7 rounds (long)": "7 轮（长）",
    "Points to win": "获胜分数", "3 (quick)": "3（快）", "8 (long)": "8（长）",
    "Dial fades after": "刻度盘消失时间", "2 seconds": "2 秒", "1 second (hard)": "1 秒（困难）", "3 seconds (easy)": "3 秒（简单）",
    "Special discs (Anvil and Shifter)": "特殊棋子（铁砧和推手）", "On": "开", "Off": "关",
    "Meadow size": "草地大小", "5 by 5": "5 × 5", "4 by 4 (quick)": "4 × 4（快）", "6 by 6 (long)": "6 × 6（长）",
    "Run length": "跑动时长", "45 seconds": "45 秒", "30 seconds (quick)": "30 秒（快）", "5 (quick)": "5（快）", "15 (long)": "15（长）",
    "English and Chinese": "中英双语", "2 (hard)": "2（困难）", "4 (relaxed)": "4（轻松）",
    "Words": "词语", "Word list": "词库"
  };

  const norm = x => (x === "zh" || x === "en" ? x : null);
  const fill = (s, v) => (v ? String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (k in v ? v[k] : m)) : s);
  const htmlLang = l => (l === "zh" ? "zh-Hans" : "en");

  function make(env) {
    env = env || {};
    const store = env.storage || null; let cur = null; const subs = [];
    const detect = () => (/^zh\b/i.test(env.navLang || "") ? "zh" : "en");
    const read = () => { try { return norm(store && store.getItem(KEY)); } catch (e) { return null; } };
    const api = {
      get() { if (!cur) cur = read() || detect(); return cur; },
      set(l) { l = norm(l); if (!l || l === api.get()) return; cur = l; try { store && store.setItem(KEY, l); } catch (e) {} subs.slice().forEach(f => { try { f(l); } catch (e) { console.error(e); } }); },
      onChange(f) { subs.push(f); return () => { const i = subs.indexOf(f); if (i >= 0) subs.splice(i, 1); }; },
      t(en, vars) { const s = api.get() === "zh" && Object.prototype.hasOwnProperty.call(zh, en) ? zh[en] : en; return fill(s, vars); },
      add(map) { Object.keys(map || {}).forEach(k => { zh[k] = map[k]; }); },
      gameName(g) { return api.get() === "zh" && g.nameZh ? g.nameZh : g.name; },
      gamePitch(g) { return api.get() === "zh" && g.pitchZh ? g.pitchZh : g.pitch || ""; },
      visible(g) { return !(api.get() === "zh" && g.hideInZh); },
      englishOnly(g) { return api.get() === "zh" && g.content === "en"; }
    };
    return api;
  }

  const out = { make, zh, htmlLang, KEY };
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = out; return; }

  /* ---- in a page ---- */
  const L = make({ storage: root.localStorage, navLang: root.navigator && root.navigator.language }), de = document.documentElement;
  function apply(r) {
    (r || document).querySelectorAll("[data-t]").forEach(el => { if (el.dataset.en == null) el.dataset.en = el.textContent.trim(); el.textContent = L.t(el.dataset.en); });
    [["data-t-ph", "placeholder"], ["data-t-label", "aria-label"], ["data-t-title", "title"]].forEach(([from, to]) => (r || document).querySelectorAll("[" + from + "]").forEach(el => el.setAttribute(to, L.t(el.getAttribute(from)))));
  }
  function mount(el) {                                                  // the English / 中文 switch
    if (!el) return; el.className = (el.className + " pg-lang").trim(); el.setAttribute("role", "group"); el.setAttribute("aria-label", "Language / 语言");
    const draw = () => { el.innerHTML = ["en", "zh"].map(l => `<button type="button" data-lang="${l}" aria-pressed="${L.get() === l}" lang="${l === "zh" ? "zh-Hans" : "en"}">${l === "zh" ? "中文" : "English"}</button>`).join(""); };
    draw(); el.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-lang]"); if (b) L.set(b.dataset.lang); }); L.onChange(draw);
    if (!document.getElementById("pg-lang-css")) { const st = document.createElement("style"); st.id = "pg-lang-css";
      st.textContent = ".pg-lang{display:inline-flex;border:1px solid var(--lang-line,currentColor);border-radius:999px;overflow:hidden;font:600 14px/1 system-ui,-apple-system,'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif}.pg-lang button{font:inherit;color:inherit;background:transparent;border:0;min-height:44px;min-width:44px;padding:0 14px;cursor:pointer}.pg-lang button[aria-pressed=true]{background:var(--lang-on,#1B2333);color:var(--lang-on-ink,#fff)}.pg-lang button:focus-visible{outline:3px solid #7fb2ff;outline-offset:-3px}";
      document.head.appendChild(st); }
  }
  L.onChange(l => { de.lang = htmlLang(l); apply(); });
  de.lang = htmlLang(L.get());
  document.addEventListener("DOMContentLoaded", () => apply());
  Object.assign(L, { apply, mount, zh });
  root.PGLang = L;
})(typeof window !== "undefined" ? window : globalThis);
