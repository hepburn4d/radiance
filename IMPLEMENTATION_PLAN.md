# Radiance Companion — Rebuild and Delivery Record

**Repository:** https://github.com/hepburn4d/radiance  
**Branch:** main  
**Product direction:** mobile-first companion with three sections  
**Release shape:** static HTML, CSS and JavaScript on GitHub Pages

## Agreed product

The app exists to help a player get started, keep a record of multiple games and find rules quickly. It is not a digital board-state engine.

1. **Getting Started** — setup walkthrough, persistent setup checklist, first-round guide and short guidance for continuing through Travel and the Shade encounter.
2. **Campaign** — one active game plus an editable journal of previous games, including Victory, Defeat and Abandoned outcomes.
3. **Rules** — local keyword search across the rule phases and concept references, with category filters and printed page numbers.

The existing parchment, violet, slate, red and gold palette and restrained tactile presentation are retained.

## Source-of-truth decisions

- The supplied 128-page rulebook is authoritative.
- The supplied 20-page turn example is used to illustrate decisions, not define normal setup.
- First-game pairing recommendations: Courage / Wayfarer, Justice / Wayfarer, or Temperance / Scorchwright (rulebook p.14).
- First Shade recommendations: Greed or Pride (p.19).
- First-game difficulty recommendations: Ember or Spark (p.21; starting XP and Companion details pp.70–71).
- A standard round contains eight phases; Travel occurs inside Explore, not as a ninth phase (pp.42–60).
- Victory requires defeating the Shade, exploring the Final Location and surviving to the end of the round after both requirements are complete (p.68).
- Final Location EV wording is flagged for review: p.69 refers to the “progress track on the corruption mat”, while standard Explore Value on p.54 refers to the Resistance Track. The companion does not silently reinterpret this wording.

See SOURCE_AUDIT.md for the source findings and ambiguity register.

## Implementation record

| Area | Status | Notes |
|---|---|---|
| Home and three-section navigation | Implemented | Getting Started, Campaign, Rules only |
| Getting Started setup | Implemented | Five ordered steps, first-game suggestions, persistent checklist |
| First-round guide | Implemented | Eight phase cards with links and source references |
| Beyond-round guidance | Implemented | Travel, Shade, victory, defeat and Final Location caveat |
| Rules | Implemented | Keyword search, category filters, topic and phase detail |
| Campaign journal | Implemented | Active game, create/edit/finish, past records, outcomes, rounds, notes and filters |
| Local journal persistence | Implemented | Browser local storage; local to this device |
| Legacy active-session migration | Implemented in code | Attempts to read previous IndexedDB active record; old phase / Undo snapshots are not retained |
| Responsive design | Implemented in code | Mobile-first; iPhone portrait, safe areas and reduced-motion rules |
| PWA shell | Implemented in code | Manifest and service-worker caching; actual iPhone install/offline acceptance is pending |
| Automated content/search/app-shell checks | Implemented in repository | Run by the GitHub Pages workflow |
| iPhone Safari manual acceptance | Proposed | Must be completed on the target device before claiming device testing |

## Explicit boundaries

- Campaign is a personal history log, not a campaign mode in the board game and not a live state tracker.
- Journal data is stored in the browser on the current device. There is no account, server sync or cloud backup.
- The physical board, cards, mats and rulebook remain authoritative.
- The companion does not automatically resolve card-specific effects or calculate Combat, EP allocation, Travel distance or the Final Location EV ambiguity.
- Full card databases, reproduction of copyrighted artwork/text, Twin Flames guidance beyond signposting, optional modules, accounts, cloud sync and online multiplayer are out of scope for this rebuild.

## Release verification

Automated checks are part of the Pages workflow:
- Node syntax checks for the application and search module.
- Content validation for five setup steps, eight phases, topic metadata and related references.
- Rules-search tests for title, phrase, category and no-result behaviour.
- App-shell checks for navigation, styling, manifest and cache dependencies.

Manual acceptance is recorded in tests/MANUAL_ACCEPTANCE.md. iPhone Safari visual/touch testing, Add to Home Screen, local Campaign persistence and offline reload/navigation remain unverified until performed on a real device.

## Change control

The requested reset authorises this three-section rebuild on main. Further product areas should be proposed and reviewed separately; no extra tracker, calculator or database features should be added without agreement.
