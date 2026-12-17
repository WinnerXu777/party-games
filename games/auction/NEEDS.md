# Blind Auction: notes from the look refresh

- `how_to_refine_look.md` asks for art per lot type (crate, relic, jewel, painting). The lots only carry `kind`, so the page picks a drawing from the lot name (jewel, clockwork, airship, bust, goblet; portrait/mirror frame or relic for cursed; crate for every mystery lot). Engine/content request (optional): an `art` field on each lot in `content/lots.json` so new lots get the right drawing without name matching.
- Sealed bids open from the safest bid to the decisive one (lowest to highest; highest to lowest for cursed relics, so the curse lands last), with a drumroll before the last envelope. A "Skip to the gavel" button jumps to the end.
- Settings now persist (they did not before), and a Vibration toggle was added.
- Refresh mid-bidding returns to the paddle gate, so the next bidder's screen is not left showing.
