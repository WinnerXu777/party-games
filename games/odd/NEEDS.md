# Odd One Out: requests for Claude (engine / platform)

From the look refresh (look/social-a):

- `how_to_refine_look.md` matches the code. The engine sends `deadline` as seconds (25 for clues, 60 for discuss), not a timestamp, so the page's countdown starts over after a refresh. Workaround: none (the timer is advisory). Request: a `deadline` end time (ms) so the countdown survives a refresh and agrees across room phones.
- The result view does not say whether the caught Odd One guessed the word, or what they guessed (only the `guessResult` event does, and it is gone after a refresh). Request: `v.guess` and `v.guessCorrect` in result/over views so the reveal can show "guessed it!" or "wrong guess".
- The page keeps its own "reveal already shown" flag in sessionStorage (`pg_odd_reveal`) so the spotlight sweep plays once per round, even after a refresh.
