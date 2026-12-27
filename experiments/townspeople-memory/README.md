# Canal Street remembers

A small test of townspeople who remember, for the open world game. Six people on one street, no language model, no story.

- `index.html`: the street, seen from above. Open it over a local server (`python3 -m http.server`).
- `mind.js`: the townspeople. Plain JavaScript, no dependencies, runs in a browser and in Node.
- `test-mind.js`: checks and measurements, `node test-mind.js` (about 45 seconds).

## How it works

Every person scores 8 actions with one table of weights: `S = X.W + (X.U)*(P.V) + b`. This is the decision table of
[world-sim](https://github.com/WinnerXu777/world-sim), made smaller. The difference is four columns of `X` that are read from
the person's memories: trust, grudge, owed and news. In world-sim's table a grudge has almost no weight, so there people store
memories that hardly change their daily choices.

- A deed is remembered only by people who were outside and near enough to see it. News passes on the same event, never a new one.
- Trust is worked out from memories and never stored, so forgetting forgives.
- What was done to a person stays for ever. Presents fade in days, small talk in about a day. A head holds at most 120 memories.
- The one too many has the face and the habits of somebody, but no memories from before it came.

## Known limits

- All weights are set by hand for this street.
- News reaches all six people by the same night, so a theft that anybody sees is never a secret.
- After two days the copy has a yesterday of its own. From then on, only older questions catch it.
- The answers are filled-in sentences, so they repeat.
- People walk in straight lines and do not walk around things.
