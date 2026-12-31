# Radiance companion — source audit

## Source documents

This review is grounded in the two supplied documents:

- **Radiance rulebook.pdf** — 128 pages. Primary authority for setup, terminology, rules and play.
- **Radiance turn example.pdf** — 20 pages. Worked example, useful for seeing how several rules interact; not a replacement for normal setup instructions.

The companion paraphrases short rule summaries and provides page references. It does not reproduce the card database or replace the physical cards, mats or rulebook.

## Core game model confirmed

Radiance is a solo game by default, with a separate Twin Flames two-player co-op variant (rulebook p.3 and pp.91–97). A game is a journey from Farhome through Locations towards a Shade's Final Location. The player manages Light, cards, enemies, Threat, Resistance, Corruption, Treachery, XP and Beacons.

### First-game setup

The rulebook's beginner recommendations are:

- Character pairings: Courage / Wayfarer, Justice / Wayfarer, or Temperance / Scorchwright (p.14).
- Shade: Greed or Pride (p.19).
- Difficulty: Ember or Spark (p.21). Ember starts with 6 XP and a strength-3 Companion; Spark starts with 3 XP and a strength-2 Companion (pp.21, 70–71).

The setup checklist follows the rulebook's sequence:

1. Create the Luminary and Profession, prepare skills and player cards, select the Explore card, and prepare Hobby and permanent Booster decks (pp.14–15).
2. Set Corruption, Distance, Threat, Resistance, Growth and Light (pp.16–17).
3. Prepare Dusk and Doom enemy decks, reveal at least 3 Darkness into the Quest area, create the Treachery deck and select a Shade (pp.18–19).
4. Prepare the Location deck, Farhome, New Location token, Beacon mat, Shade Influence mat and token supply (p.20).
5. Choose difficulty and apply its starting Companion/XP instructions (p.21; full options pp.70–75).

### Round structure

The standard round has eight phases (pp.42–65):

1. Staging — calculate Threat and reveal enemies (pp.44–45).
2. Action Set — play Action, Attack and Booster cards and pay their combined Light cost (pp.46–47).
3. Engagement — move enemies from Quest to Player according to the Light track (p.48).
4. Darkness — calculate and allocate Explore Points; uncovered Quest Darkness becomes Treachery Progress (pp.50–53).
5. Explore — add Location Progress and travel immediately when the Location is explored (pp.54–60).
6. Attack — calculate Attack Points and apply attacks (pp.61–62).
7. Defend — resolve remaining enemy attacks separately (p.63).
8. Refresh — update Location, produce Light, optionally rest, shift/discard cards, draw and ready Companion (pp.64–65).

**Travel is not a ninth phase.** It happens immediately within Explore after a normal Location is fully explored (pp.54–60).

### Travel and end game

Travel distance combines geographic coordinate distance, Obstacle tokens, Path tokens and deferred Locations (p.58). The resulting distance advances the Distance, Threat and Resistance tracks (p.59). Arrival also changes Location tokens, deferred cards, Beacon readiness and Shade Influence (pp.59–60).

Each Shade card defines its Final Locations, reveal rules, victory requirements and defeat limits (p.66). By default, the Shade is revealed at the end of the next Staging phase after travel to a Final Location, unless the Shade card overrides that timing (p.67). Victory requires defeating the Shade, exploring the Final Location and surviving to the end of the round after both requirements are complete. Those two conditions need not be achieved in the same turn or in a particular order (p.68).

Immediate loss conditions are: Wounds reach the Luminary's HP; the Shade's Corruption limit is reached; the completed-Treachery limit is reached; or the player cannot afford the three cheapest cards in hand during Action Set (p.42).

## Ambiguities and handling

| Topic | Source observation | Companion handling |
|---|---|---|
| Worked example vs standard setup | The example uses selected card order, modified enemy and Location decks, a Companion and special teaching choices. It explicitly sets aside some normal Shade requirements to teach mechanics (example pp.1–5, 11–13, 20). | Presented as a learning illustration only. Normal setup and rules come from the rulebook. |
| Final Location Explore Value | Standard Explore Value uses the printed value plus the current Resistance Track value (p.54). Final Location text instead says to include the additional value from the “progress track on the corruption mat”, and adds +1 EV per Obstacle (p.69). The mat's track terminology does not match that phrase cleanly. | The guide flags the wording and does not calculate or silently reinterpret that adjustment. Check the physical mat and authoritative clarification. |
| Shade-specific exceptions | The rulebook states default reveal and victory procedures, but each Shade card may override them (pp.66–68). | Guide describes the default only and repeatedly directs players to the chosen Shade card. |
| Difficulty language | Blaze is described as the standard difficulty (p.13), while Ember or Spark are recommended for a first game (p.21). These are different recommendations, not necessarily a contradiction. | First-game guidance recommends Ember or Spark and leaves other settings in the Rules reference. |
| Two-player play | The core rules are solo; Twin Flames has its own rules (pp.91–97). | The first-game walkthrough is labelled solo. Twin Flames is signposted rather than merged into the solo instructions. |

## App design decisions

The application has three top-level destinations only:

- **Getting Started** — five setup steps, a persistent checklist, eight phase walkthrough cards, and guidance for continuing the journey, facing the Shade and recognising defeat.
- **Campaign** — a personal game journal with one active game and multiple completed/abandoned records. It records setup choices, Companion, date, rounds, outcome and notes. It does not duplicate or automate the physical board state.
- **Rules** — keyword search across the phase and concept references, categories, concise paraphrases and rulebook page references.

The Campaign journal is stored in the current browser on the current device. It does not use a server account or synchronise between devices. The application attempts to migrate the previous active phase-tracker record into a journal entry; the old turn position and undo snapshots are not retained.

## Out of scope

No automated combat, travel-distance, Explore Value or Light calculator is included in this reset. Such tools could be added only after the relevant rules and data model have been separately validated. Card and enemy databases, campaign progression, random generators, lore browsing and the other optional play modules are not part of this three-section release.

## Release status

- Getting Started — Implemented; source-derived content reviewed.
- Campaign journal — Implemented; local persistence and legacy active-record migration included.
- Rules search — Implemented; searchable phase and concept references.
- Mobile-first PWA shell — Implemented in code.
- Automated repository checks and GitHub Pages deployment — run on the main-branch push.
- iPhone Safari usability, home-screen installation and offline behaviour — require manual device acceptance testing.
