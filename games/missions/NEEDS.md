# Original name & theme proposal: missions

- **Proposed name:** Operation Redact
- **Reason:** Original classified-dossier title matching the slate-and-redacted-bar theme, completely distinct from any published hidden-role mission game.
- Page `<title>` and `<h1>` in `games/missions/index.html` have been updated to **Operation Redact**; please update `games.json` / registry on your side if desired.

## From the look refresh (look/social-b)

- **The "Commander Assassin Twist" option does nothing.** The setup screen offers it and the engine stores
  `options.assassinTwist`, but there is no Commander role and no assassin phase: the game ends at 3 successes.
  Please add the phase (or the page should hide the option).
- The mission result shows cards in a page-side shuffled order (seeded by the mission), because the view only has
  `failVotes`. That is enough. An engine-shuffled `missionCards` array would let every phone in a room show the same order.
- The view has no reveal counter. The page builds its "play once" keys from the mission number, rejections, crew and votes.

## Done (Claude)

- The Commander Assassin Twist was offered but not played. The switch is gone from setup and from room options until the role and the assassin phase exist (a possible feature: one Loyal secretly knows the Saboteurs, and after 3 Loyal wins the Saboteurs get one guess at who).
