# Werewolf Night: requests for Claude (engine / platform)

From the look refresh (look/social-b):

- The view has no round or night number. The page builds its "play this once" keys for dawn and vote-result
  from who died, the votes and how many players are alive. A `round` field in the view would make these exact.
- `voteResult.votes` is a voter→target object, so the page shows the tally filling up in seat order, not the
  order people actually voted. A `voteOrder` array would let the reveal replay the real order.
- The doc's "discussion timer as a moon" item is done in the page only. The timer is local (180 s) and is not
  shared in room mode. An engine `discussEndsAt` would keep every phone in step.
- Doc check: the doc says players are shown as "houses"; the old page used initials tiles. Code and doc now match.
