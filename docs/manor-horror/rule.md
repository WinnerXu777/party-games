# How to work on the horror game together

For everyone who builds **One Too Many 多一个人** and the manor around it: Caleb, Caleb's Claude threads, Antigravity (Gemini) and friends with their own Claude. The other party games do not use these files.

The aim: nobody builds the same thing twice, and everybody knows what was pushed.

## The five files

| File | Answers | Changes when |
| --- | --- | --- |
| [rule.md](rule.md) | How do we work together? | Rarely. Ask Caleb first |
| [design-doc.md](design-doc.md) and the pages it lists | What are we building? | The same day Caleb decides or changes a plan |
| [roadmap.md](roadmap.md) | In what order? | Caleb changes the order, a plan is added, or a step is built |
| [current-stage.md](current-stage.md) | What works today, and what was pushed lately? | After every push, every merge into the game, and every new build on the test site |
| [under_implementation.md](under_implementation.md) | Who is doing what right now? | Before you start and when you stop |

The live copy of all five is on the branch **`round-eleven-manor-horror`**. Copies on other branches go stale. From any branch, read the live ones like this:

```bash
git fetch origin round-eleven-manor-horror
git show origin/round-eleven-manor-horror:docs/manor-horror/under_implementation.md
```

## Keep these files true (Caleb, 25 December)

New plan, new implementation or new build: the files are updated **with it, not later**. Work is not finished while they still say something else.

| When | Update |
| --- | --- |
| Caleb decides or changes a plan | The design page it belongs to (the list is in `design-doc.md`), and `roadmap.md` if it adds a step or changes the order. Write what was decided and the date. Ideas Caleb has not picked are marked as ideas |
| You start, stop or finish something | Your row in `under_implementation.md` |
| Something new works and is pushed | "Pushed lately" and "What works" in `current-stage.md`, the state in `roadmap.md`, and the design page if it works differently from what was planned |
| A new build is on the test site | "On the test site" in `current-stage.md`: commit and what is new to try |

If the page belongs to somebody else, write the change under "Asks" in their row. The thread "Design how the manor horror game plays" checks all of them at every merge.

## Before you start: claim it

1. Fetch, then read `current-stage.md` and `under_implementation.md`.
2. If somebody has claimed the work, or the files you would change, do not start. Pick something else or ask Caleb.
3. Add your row to `under_implementation.md`, commit **only that file** to `round-eleven-manor-horror`, and push.
4. If the push is refused, somebody pushed first. Fetch, merge, read their row, then decide again.

The claim counts once it is pushed. Never force-push.

## Save tokens: build in a fresh session

For work that builds things, above all models. Caleb agreed to this on 27 December 2026.

1. **Start the building in a fresh session.** A long conversation is read again at every step, and that costs.
2. **Read one short how-to page and only the code nearest to your piece**, not old threads. For city pieces the page is `experiments/city-pieces/kit/README.md` on `round-eleven-city-pieces`. For other work, the files above still come first.
3. **Make similar pieces together**, with one script for all their versions.
4. **Check with a few small pictures**, not many large ones.
5. **At the end of a batch**, add to the how-to page what cost time, so that it does not again, and report the real cost per piece. If there is no page yet, write one.
6. **Pick the model for the work** (Claude threads): Sonnet at lower effort for easier tasks, Opus at high effort for demanding work. A model or effort Caleb names wins.

Measured once, by our own estimates at list prices: about $7 for the sample house in a long conversation, about $4 for six pieces in a fresh one. The sample also had to work out the method, so not all of the difference comes from the fresh session.

## While you work

- Branch off `round-eleven-manor-horror`: `ag/round-eleven-<topic>` for Antigravity, `round-eleven-<topic>` for everyone else. Older branches keep their names, and some cloud threads' branches also start with `ag/`, so the name does not say who owns a branch. `under_implementation.md` does.
- Push only to your own branch. The only things anybody pushes straight to `round-eleven-manor-horror` are updates to these files. Caleb's thread "Design how the manor horror game plays" also commits game code there and merges everybody else's.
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
