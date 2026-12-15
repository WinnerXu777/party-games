# Round seven: Chinese for the word games

The site now has a language switch (English / 中文) on the home page, the lobby and inside Odd One Out. The choice is saved on the phone (`party-games.lang.v1`) and a Chinese browser starts in Chinese. Read `platform/lang.js` first; it is short.

## What is already done (do not redo)

- `platform/lang.js`: `PGLang.t("English text", {vars})`, `PGLang.add({...})`, `PGLang.get()`, `PGLang.onChange(fn)`, `PGLang.mount(el)` for the switch, `data-t` / `data-t-ph` / `data-t-label` on static HTML. The key is the English sentence. A missing line shows the English, never a blank.
- Home page, lobby, room bar and results sheet are translated. Every game page that uses the room shell already loads `lang.js`.
- `tools/zh-games.js` holds each game's Chinese name, pitch and a `content` flag. `node tools/scaffold-games.js` copies them into `games.json` (`nameZh`, `pitchZh`, `content`, `hideInZh`). Do not edit `games.json` by hand.
- Odd One Out is the model to copy: `games/odd/engine.js` (`options.lang`, `view.lang`, word lists per language), `games/odd/content/words-zh.json`, and `games/odd/index.html` (its own `PGLang.add({...})` block, `T()` helper, `paintStatic()` for text that does not change with the game).
- Word Ladder is hidden when the site is in Chinese (`hideInZh`). Do not try to translate it: a ladder changes one letter at a time and Chinese characters do not work that way.

## Your job

Make each of these playable in Chinese, in this order. One game per commit, one branch (`ag/round-seven`), no merging to `main`.

1. `clue` (one-word clues), `char` (charades cards), `potato`, `hottake`, `likely`, `caption`, `fakenews`, `fib`, `wager`, `timeline`, `auction`, `dial`, `spies`.
2. For each game:
   - Put Chinese content next to the English: `games/<id>/content/<name>-zh.json`, then `node tools/build-content.js` (it writes the `.js` copy; `--check` must stay clean).
   - Chinese prompts must be written for Chinese speakers (idioms, places, foods, shows people really know in China, Taiwan and Chinese Canada). Do not translate English prompts word for word. Keep them original: nothing copied from a published game.
   - If the engine picks content, add `options.lang` the way Odd One Out does, validate it (anything but `"en"` or `"zh"` becomes `"en"`), return `lang` in `view`, and add `lang` to `onlineOptions`. Add a failing engine test first.
   - Translate the game page: load `../../platform/lang.js` before `room-shell.js` (already there), add a `PGLang.add({...})` block, wrap every visible string in `T()` or `data-t`, and repaint on `PGLang.onChange`. Server error sentences can stay English.
   - In `tools/zh-games.js` change that game's `content` from `"en"` to `"both"` and add a `lang` room option in `ROOM_OPTIONS` in `tools/scaffold-games.js` (copy the `odd` one). Then run the scaffold.
3. Keep the layout working at 360 px with Chinese text (no sideways scroll, nothing clipped). Chinese lines are usually shorter but wrap anywhere, so check long buttons.

## Checks before you push

- `node tools/test-engines.js`, `node tools/test-lang.js`, `node tools/build-content.js --check`.
- `node tools/lang-ui.js` (needs `PORT=8791 node server/server.js` running) shows how a Chinese run is checked: it looks for English words left on a Chinese screen. Add your game to it.
- Do not touch `platform/lang.js` core code or `platform/room-shell.js`; add your lines with `PGLang.add` in the game page. If the shared dictionary is missing something, say so in `docs/NEEDS-round-seven.md`.

## Native-speaker review

All Chinese text here was written by an AI and needs a native reader before it is called finished: list every file with Chinese text you added in `docs/NEEDS-round-seven.md` so it can be reviewed in one pass.

## Still waiting on you

Round six (Lonely Number, Claimstake, Lantern Hunt, Once Upon a Chain) comes first if it is not pushed yet. Round seven starts after it.
