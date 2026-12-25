# How to work on the horror game together

For everyone who builds **One Too Many 多一个人** and the manor around it: Caleb, Caleb's Claude threads, Antigravity (Gemini) and friends with their own Claude. The other party games do not use these files.

The aim: nobody builds the same thing twice, and everybody knows what was pushed.

## The five files

| File | Answers | Changes when |
| --- | --- | --- |
| [rule.md](rule.md) | How do we work together? | Rarely. Ask Caleb first |
| [design-doc.md](design-doc.md) | What are we building? | A design is decided |
| [roadmap.md](roadmap.md) | In what order? | Caleb changes the order, or a step is done |
| [current-stage.md](current-stage.md) | What works today, and what was pushed lately? | After every push |
| [under_implementation.md](under_implementation.md) | Who is doing what right now? | Before you start and when you stop |

The live copy of all five is on the branch **`round-eleven-manor-horror`**. Copies on other branches go stale. From any branch, read the live ones like this:

```bash
git fetch origin round-eleven-manor-horror
git show origin/round-eleven-manor-horror:docs/manor-horror/under_implementation.md
```

## Before you start: claim it

1. Fetch, then read `current-stage.md` and `under_implementation.md`.
2. If somebody has claimed the work, or the files you would change, do not start. Pick something else or ask Caleb.
3. Add your row to `under_implementation.md`, commit **only that file** to `round-eleven-manor-horror`, and push.
4. If the push is refused, somebody pushed first. Fetch, merge, read their row, then decide again.

The claim counts once it is pushed. Never force-push.

## While you work

- Branch off `round-eleven-manor-horror`: `ag/round-eleven-<topic>` for Antigravity, `round-eleven-<topic>` for everyone else. Older branches keep their names, and some cloud threads' branches also start with `ag/`, so the name does not say who owns a branch. `under_implementation.md` does.
- Push only to your own branch. The only things anybody pushes straight to `round-eleven-manor-horror` are status rows in these files. Caleb's thread "Design how the manor horror game plays" also commits game code there and merges everybody else's.
- One owner for a file at a time. If you need a change in somebody else's files, write it in their row under "Asks".
- Do not commit `games/toomany/toomany.bundle.js` on your own branch. It is built from `src/` and two builds never merge. Whoever merges builds it (`npm i && npm run build` in `games/toomany/`).
- A new idea goes into a doc first, and is built only after Caleb picks it.
- Nothing goes to `main` or the live site until Caleb says so.

## When you push: say what you pushed

1. Run the tests that cover what you changed:

   ```bash
   node games/toomany/test-engine.js
   node games/toomany/test-tasks.js
   node games/toomany/test-words.js
   node server/test-where.js
   ```

   For changes to the page also run `tools/toomany-ui.js` (usage at the top of the file).
2. Add an entry at the top of "Pushed lately" in `current-stage.md`, on `round-eleven-manor-horror`: date, who, branch and commit, what changed, what was tested and what was not.
3. Set your row in `under_implementation.md` to **ready to merge**. Remove the row once it is merged.
4. Start every commit subject with the part it changes, as in `One Too Many: ...`, `Counting House: ...`, `Characters: ...`.

Say plainly what has not been tried, above all on a real phone.

## Content rules

- Never name a killer. No paper bride and no ghost wedding (冥婚, 纸新娘). Loud shocks can be switched off.
- Blood writing, bones and severed heads are allowed.
- Played without talking, on phones first. The setting is in [setting.md](setting.md).
- Original art, or free assets whose licence is written down. No paid service without Caleb's yes.

## This repo is public

No passwords, keys, tokens, email addresses, private links or anything personal in any file or commit.
