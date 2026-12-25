# Check of every line players read 文本逐行校对

Proposal by Antigravity, 25 December 2026. Full audit of every player-facing string in `games/toomany/words.js` (154 keys + 8 award pairs) and `games/toomany/tale.js` (43 keys), checked against `games/toomany/test-words.js` on `origin/round-eleven-manor-horror`. **No game files were edited.**

## Three best points

1. **Fixes real factual and cross-language mismatches:** Corrects `thing_door` calling both stage doors `上场门` (even `入相`, the exit door), `left` saying `{name}不在了` (which reads in Chinese as "passed away" when a player simply disconnects), and `goal7` dropping the startled flinch in Chinese.
2. **Unifies three split names for the same places and buttons:** Aligns the stage wings (`左侧台`/`鼓乐厢`/`左厢` -> `左厢` and `右厢`), the judge's table (`公案` vs `垂着布的桌子`), and the `Raise` / `「举灯」` button across every `?` help line.
3. **Makes first-time controls unambiguous and shorter in the dark:** Replaces confusing instructions ("drag it to the middle of the picture", "feel your hand move") and trims the longest dark-screen lines (`helpAsk`, `help_open`, `helpEvil`, `goal4`) while passing every rule in `test-words.js`.

## Proposed changes to `games/toomany/words.js`

Sorted most important first: real errors and mismatches, then split names, then first-time clarity and dark-screen length, then translated-sounding Chinese. Only lines that clearly improve are listed.

| Key | Line now (EN / ZH) | Your line (EN / ZH) | Why |
| --- | --- | --- | --- |
| `left` | `{name} is no longer here.` / `{name}不在了。` | `{name} is gone for now.` / `{name}暂时不见了。` | In Chinese, `不在了` strongly means "died", and "left the house" sounds like escaping; `暂时不见了` avoids both |
| `thing_door` | `a stage door` / `上场门` | `a stage door` / `戏台后门` | Factual mismatch: the two doors are `出将` (entrance) and `入相` (exit); `上场门` is wrong for `入相` |
| `help_stare` | `Stand close, drag it to the middle of the picture and keep it there. Do not raise your lantern.` / `走近，把它拖到画面正中，一直看着。不要举灯。` | `Stand close, turn to face it in the center, and keep looking. Do not raise your lantern.` / `走近，转动画面让它在正中，一直盯着。别举灯。` | Unclear to newcomers: "drag it" makes players try to drag the 3D object instead of turning the camera |
| `goal7` | `If you jump or shake the phone, it hears you and comes at once.` / `你一抖手机，鬼就听见，马上过来。` | `Jump or shake the phone, and it hears you at once.` / `你吓得一抖，或者晃了手机，鬼就听见了。` | Two languages differ: Chinese omits being startled (`jump`); spoken phrasing reads naturally in the dark |
| `flinched` | `It heard you jump. It is coming. Hold still.` / `它听见你吓了一跳。它来了。别动。` | `It heard you jump. It is coming. Hold still.` / `它听见你的动静了。它来了，别动。` | Translated Chinese: you cannot "hear someone be startled" (`听见你吓了一跳`) |
| `motionNote` | `Your phone may ask to feel your hand move. Say yes.` / `手机可能会请求感应动作，请允许。` | `Your phone may ask to use motion sensors. Tap Allow.` / `手机可能会请求动作感应权限，请点允许。` | Unclear to newcomers: "feel your hand move" obscures the browser's motion permission popup |
| `helpEvil` | `Find out what they are looking for, get there first and break it. Dark buttons do harm. Do it where nobody looks.` / `弄清他们在找什么，抢先一步弄碎它。中间的暗色按钮会捣乱。趁没人看见再动手。` | `Find their errand first and break it. Dark buttons in the middle do harm. Wait till nobody looks.` / `先找到他们的差事并弄碎。中间的暗色按钮用来捣乱，趁没人看见再按。` | Two languages differ (Chinese names "in the middle", English omits it) and too long (113 chars) |
| `area_left` | `Left wing` / `左侧台` | `Left wing` / `左厢` | Same room has three Chinese names (`左侧台`, `鼓乐厢`, `左厢`); unify to `左厢` |
| `area_right` | `Right wing` / `右侧台` | `Right wing` / `右厢` | Same room has three Chinese names (`右侧台`, `弦乐厢`, `右厢`); unify to `右厢` |
| `where_drum` | `In the wing left of the stage` / `戏台左边的鼓乐厢` | `In the left wing beside the stage` / `戏台左厢` | Unifies wing name with `area_left` and `where_robes`; matches `where_gong` |
| `where_gong` | `In the wing left of the stage` / `戏台左边的鼓乐厢` | `In the left wing beside the stage` / `戏台左厢` | Matches `where_drum` exactly (required by `test-words.js` duplicate check) |
| `where_zither` | `In the wing right of the stage` / `戏台右边的弦乐厢` | `In the right wing beside the stage` / `戏台右厢` | Unifies wing name with `area_right` and `where_robes` |
| `help_open` | `Search the house: chests, hanging robes, tables with a long cloth. Stand close and press the button in the middle.` / `到处找：戏箱、挂着的戏服、垂着布的桌子。走近，按中间的按钮。` | `Search chests, hanging robes, and under the judge's table. Stand close and press the middle button.` / `找戏箱、戏服后和公案底下。走近，按中间的按钮。` | Split name (`judge's table`/`公案` in `seek_mirror` vs `tables with a long cloth` here) and too long (114 chars) |
| `help_raise` | `Stand before it and look at it. Hold the round button at the bottom right until the ring is full.` / `站到它面前看着它。按住右下角的圆钮，直到圆环填满。` | `Stand before it and look at it. Hold Raise (bottom right) until the ring fills.` / `站到它面前看着它。按住右下角的「举灯」，直到圆环填满。` | Names the real button (`Raise`/`举灯`) so newcomers do not guess what "round button" means; shorter |
| `helpGate` | `Walk to the gate, all of you, and hold the round button at the bottom right together.` / `大家都走到大门前，一起按住右下角的圆钮。` | `Walk to the gate together and hold Raise (bottom right) at the same time.` / `大家都走到大门前，一起按住右下角的「举灯」。` | Consistent button name (`Raise`/`举灯`) |
| `helpCount` | `Look at the one you do not trust and hold the round button at the bottom right. If you trust everybody, do nothing.` / `看着你不相信的人，按住右下角的圆钮。都相信，就什么也不做。` | `Look at who you do not trust and hold Raise (bottom right). Trust everyone? Do nothing.` / `看着你不信的人，按住右下角的「举灯」。都信，就别按。` | Too long (115 chars) and names `Raise`/`举灯` clearly |
| `helpAsk` | `Nobody near? Press Ask for help: this place lights up on everybody's map at the top left. Press the map to make it bigger.` / `身边没人？按「求助」：这里会在每个人左上角的地图上亮起。按地图可以放大。` | `Nobody near? Press Ask for help to mark this spot on everyone's map. Tap the map to enlarge.` / `身边没人？按「求助」，这里会在大家的地图上亮起。点地图可放大。` | Longest line in `words.js` (122 chars); trims 30 chars for dark-screen readability |
| `goal4` | `When the drums race and the colors drain away, it is close. Look at it, or stand still and hold the phone still.` / `板鼓越打越急、颜色褪去，鬼就近了。看着它，或者站住，拿稳手机别动。` | `Drums racing and color fading mean it is close. Look at it, or freeze and hold the phone still.` / `鼓点变急、画面褪色，鬼就近了。看着它，或站住拿稳手机别动。` | Too long (112 chars); `画面褪色` reads far more naturally than `颜色褪去` |
| `helpGhost` | `Look at the ghost and it stops. When the drums race, let go of everything and keep still.` / `看着鬼，它就停。鼓点变急时，放开一切，别动。` | `Look at the ghost and it stops. When drums race, lift your fingers and hold the phone still.` / `看着鬼，它就停。鼓点变急时，松开手指，拿稳手机别动。` | `放开一切` sounds translated; clarifies lifting fingers and holding the phone still |
| `speedPics` | `Old pictures. {n} a second, sharpness {k}` / `旧版全景图，每秒 {n} 帧，清晰度 {k}` | `Old pictures. {n} pictures a second, sharpness {k}` / `旧版全景图，每秒 {n} 帧，清晰度 {k}` | Missing unit noun in English (`{n} a second`); now matches `speed3d` |
| `doBlow` | `Breathe` / `吹气` | `Blow` / `吹灯` | Unclear sabotage button label; `Blow` / `吹灯` tells a newly haunted player what it does at a glance |
| `doWipe` | `Wipe` / `抹` | `Wipe` / `抹掉` | Single-character `抹` is cryptic; two-character `抹掉` matches `砸碎` and `扇火` |
| `doCall` | `Lure` / `招` | `Lure` / `招鬼` | Single-character `招` is cryptic; `招鬼` matches `callTip` and other two-character buttons |
| `doLie` | `Paint` / `画` | `Fake` / `假记号` | Single-character `画` is vague; `Fake` / `假记号` clarifies it paints a trap sign |
| `loading` | `Finding the way to the gate…` / `正在寻找去大门的路……` | `Finding the way to the gate…` / `正在赶往宅门……` | Translated-sounding Chinese; shorter and more atmospheric |
| `broken` | `The house could not be loaded. Check your connection and reload.` / `宅子没能打开。请检查网络后重新加载。` | `The house could not be loaded. Check your connection and reload.` / `宅门打不开。请检查网络后刷新。` | Natural Chinese (`刷新`), matches `noGl`'s `宅门打不开` |
| `evilTask` | `Stop them, and look busy.` / `拖垮他们，装作很忙。` | `Stop them, and look busy.` / `拦住他们，装作在忙。` | `拖垮` means "bankrupt/exhaust"; `拦住` fits stopping their errands |
| `splinters` | `Broken by one of you. Look for blood on a lantern.` / `是你们中间的人弄碎的。找找谁的灯上有血。` | `Broken by one of you. Look for blood on a lantern.` / `是你们当中的人弄碎的。看看谁灯上有血。` | `你们中间的人` sounds translated; matches `你们当中` in `countTask` |
| `countRule` | `Whoever the most lanterns point at stays behind. If you trust everybody, keep it down.` / `被最多灯指着的人会留下。都相信，就别举。` | `Most lanterns on one person keep them inside. Trust everyone? Keep it down.` / `被灯指得最多的人留下。都信，就别举灯。` | Smoother Chinese and 11 chars shorter in English |
| `help_back` | `Stand close to it. Drag the picture until it is behind you, and wait. Do not look round.` / `走到它旁边。拖动画面，让它在你身后，然后等着，别回头。` | `Stand close, turn so it is behind you, and wait. Do not look back.` / `走近，转身背对着它等着，别回头。` | Shorter in the dark and avoids awkward `拖动画面，让它在你身后` |

## Check of `games/toomany/tale.js`

Caleb approved the opening film on 25 December 2026. Every one of the 43 entries in `tale.js` (opening film, interactive prompts, night titles, and all ending captions) was checked for real mistakes:

- **Zero factual, placeholder, or meaning errors found** in `tale.js`. The `{n}` and `{name}` holes match on both sides (`tale_came`, `tale_lamps`, `stillFace`), `n2` (`两`) pairs grammatically with `两个人` and `两盏`, and all lines stay well under 130 characters with no long dashes or arrows.
- **No changes proposed for `tale.js`.**

## What I checked and what I am unsure of

**Checked:**
- Read all 154 keys + 8 award strings in `games/toomany/words.js`, all 43 keys in `games/toomany/tale.js`, and all rules in `games/toomany/test-words.js`.
- Verified every proposed line programmatically against `test-words.js`: identical `{holes}` on both sides, English length <= 130 (longest proposed line is 99 chars), zero `\u2014` (`—`) or `\u2192` (`→`), and no duplicate-English Chinese conflicts (including keeping `where_drum` and `where_gong` identical).
- Changed zero game files; document stays well under 3,000 words.

**Unsure of:**
1. **`keptBig: ["虚席", "虚席"]` (`words.js` L77):** Both slots hold Chinese `虚席`. I left it out of the table because it appears to be the deliberate calligraphic sign painted on the front-row tea tables in both languages.
2. **Legacy rules lines (`goal1`–`goal6`, `countTask`, `countRule`, `splinters`, `helpEvil`):** Many lines in `words.js` describe the current Opera Stage prototype (multiple signs, blood on lantern, head-count vote) rather than the upcoming Hold the Bar / One Long Night rules. I checked them strictly as today's live game text and did not rewrite rules that Caleb's game thread has not switched over yet.
3. **`test-words.js` coverage:** `test-words.js` currently checks `words.js` only, not `tale.js` or the 8 extra award pairs at line 80 of `words.js`.
