# Product scope — Radiance Game Companion

The app exists to make it easier to start playing Radiance, keep a record of multiple games, and look up rules quickly. It is a companion to the physical game, not a digital replacement.

## Product principles

- Exactly three top-level destinations: Getting Started, Campaign and Rules.
- Mobile-first iPhone portrait layout; touch-friendly, readable and quick to navigate.
- Preserve the parchment, deep violet, slate, muted red and gold palette, with restrained card framing and serif display typography.
- The physical board, player mats, cards and printed rulebook remain authoritative.
- Prefer clear guidance and reliable references over automatic resolution of card-specific decisions.
- Local-first operation; avoid accounts, server costs and unnecessary dependencies.
- Keep the app useful offline after its initial successful load.

## Feature backlog

| Feature | Priority | Status | Description |
|---|---|---|---|
| Setup walkthrough | Must Have | Implemented | Five ordered setup steps with source page numbers and first-game recommendations |
| Setup checklist | Must Have | Implemented | Mark steps done; progress is retained in the browser |
| First-round walkthrough | Must Have | Implemented | Eight phases, purpose, ordered reminders, caveats and rule links |
| Continuing-game guidance | Must Have | Implemented | Travel, Shade encounter, victory and defeat conditions |
| Rules search | Must Have | Implemented | Keyword search across phase and concept references |
| Rule categories and page references | Must Have | Implemented | Round phases / core concepts and printed rulebook pages |
| Campaign journal | Must Have | Implemented | One active game plus multiple completed or abandoned records |
| Campaign record details | Must Have | Implemented | Luminary, Profession, Shade, difficulty, Companion, date, rounds, outcome and notes |
| Local persistence | Must Have | Implemented | Records remain in the current browser on this device |
| Legacy active-game migration | Should Have | Implemented | Attempts to import the previous active phase-tracker record |
| PWA shell | Should Have | Implemented in code; device test pending | Manifest and versioned service-worker cache |
| iPhone Safari acceptance | Must Have | Proposed | Verify touch, forms, storage, install and offline behaviour on device |
| Campaign export / import | Could Have | Deferred | Recovery and transfer between devices |
| Twin Flames walkthrough | Could Have | Deferred | Separate two-player variant, outside the solo first-game guide |
| Full card / enemy database | Could Have | Deferred | Requires complete validated source data and IP review |
| Combat, travel or EP calculators | Not Required for this release | Deferred | Only add after separate accuracy review and agreement |
| Board-state tracker / phase engine | Not Required for this release | Rejected for this reset | Campaign is a journal, not an interactive game-state engine |
| Accounts, cloud sync or backend | Not Required | Rejected | Avoid identity and server complexity |

## Screen model

**Getting Started:** landing content, the five-step setup, first-game recommendations, the eight phase walkthrough and a concise explanation of the journey beyond round one. Travel is described as part of Explore, not as an extra phase.

**Campaign:** active-game summary and journal history. Starting a game captures its configuration. The player can increment rounds, edit details, finish with Victory / Defeat / Abandoned, and record a past game. The journal is local-only.

**Rules:** fast search, category filters, relevant phase/concept summaries and printed rulebook references.

## Accuracy and content policy

- Rulebook instructions take precedence over examples and assistant explanation.
- Use the worked example to illustrate decisions, not to define standard setup.
- Shade cards override default Shade rules where their text says so.
- Expose the Final Location Explore Value wording issue rather than silently treating it as a confirmed Resistance adjustment.
- No full card-text transcription or image reproduction is required.

## Release gates

1. Confirm source-derived content and page references.
2. Confirm all three destinations and navigation on desktop and iPhone.
3. Check campaign create/edit/finish/archive/delete and browser persistence.
4. Check keyword search, categories and deep links.
5. Confirm GitHub Pages build and PWA asset loading.
6. Complete iPhone Safari installation and offline acceptance before describing those behaviours as tested.
