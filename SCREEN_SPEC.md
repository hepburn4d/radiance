# Screen specification — Radiance Game Companion

**Primary device:** iPhone Safari, portrait.  
**Top-level navigation:** Getting Started · Campaign · Rules.  
**Design:** retain the existing Radiance parchment / violet / slate / gold palette and the understated, tactile paper-like treatment.

## Home

The home screen answers one question: where should the player go next? Show the Radiance identity and three clear destination cards. If a game is in progress, show a compact resume strip. Avoid secondary feature tiles, analytics dashboards or additional quick-access sections.

## Getting Started

A single destination with two clear subsections:

### Set up your game

Five ordered, expandable steps:
1. Create Luminary and Profession; prepare player cards, skills, Hobby and permanent Booster decks.
2. Set up Corruption and Growth.
3. Prepare enemy decks, Quest area, Treachery and Shade.
4. Set up the world and Farhome.
5. Choose difficulty and apply starting XP / Companion instructions.

Show completion progress and allow each step to be marked complete or reopened. First-game recommendations are visible near the top. Printed rulebook pages appear on each step.

### Play your first round

Eight ordered expandable phase cards:
1. Staging
2. Action Set
3. Engagement
4. Darkness
5. Explore
6. Attack
7. Defend
8. Refresh

Each phase has a short purpose, ordered practical reminders, any critical caveat and related Rules links. Explicitly explain that travel occurs within Explore after a Location is explored; it is not a ninth phase.

Below the phases, explain repeating rounds, moving towards the Shade, the standard victory requirements, the main immediate defeat conditions and the special behaviour of the Final Location. Keep the solo scope visible and signpost Twin Flames separately.

## Campaign

A personal play journal, not an automated board-state tracker.

The main Campaign screen shows:
- One active game, or a clear Start a game state.
- Campaign totals: games, victories, defeats and win rate for decided games.
- A simple history list with outcome, build, Shade, difficulty, date and rounds.
- Filters for all, victories, defeats and abandoned games.
- A route to add a previously played game.

A new game records Luminary, Profession, Shade, difficulty, optional custom rating, Companion, date and notes. While active, the player can edit details and add rounds. Finish captures outcome, date, rounds and notes. Historical entries can be inspected, edited and deleted with confirmation.

Storage is local to the browser/device. The UI must not imply cloud backup or synchronisation.

## Rules

Use one search field with placeholder text that says what is searchable. Search across rule titles, keywords, summaries, steps and explanations. Offer small filters for All, Round phases and Core concepts. Results show the title, a brief explanation and printed page reference. The detail view shows concise paraphrase, ordered procedure where relevant, related references and the source page.

Search should tolerate partial terms and multiple words. Empty and no-result states should help the player recover. Do not return an invented answer when there is no match.

## Shared interaction

- Persistent three-item bottom navigation with safe-area padding.
- Minimum 44px touch targets and clear focus/pressed states.
- No horizontal overflow or nested scroll panels.
- Semantic labels for search and form inputs.
- Preserve the campaign and checklist when changing sections.
- Clear destructive actions and clear indication that Campaign data is local.
- Respect text scaling and reduced-motion preferences.
