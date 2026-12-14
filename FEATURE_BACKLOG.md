# Radiance Companion — Feature Backlog

**Product direction:** Tracker-first, hybrid solo companion for the physical board game.  
**Status vocabulary:** Proposed · Agreed · In Development · Implemented · Tested · Deferred · Rejected.  
**Current delivery stage:** Stage 0 — documentation alignment.

The physical game remains authoritative. The app records player-entered state, assists with calculations and provides rules guidance. It must not silently make player decisions or resolve card-specific effects.

## Agreed product direction

- Primary play mode for the MVP: solo.
- Interaction model: hybrid tracker, phase assistant and searchable rules reference.
- Tracker-first: the active game dashboard is the main operational home during play.
- Phase navigation is guided but never locked; the player can move to another app area and return without losing the selected phase.
- Existing Rules and Guide functionality remain available.
- Local save/resume and Undo Last Change are included.
- PWA installation and offline continuation are first-release requirements, subject to real-device verification.
- Keep player state separate from shared world state so Twin Flames can be considered later.
- Mobile-first, iPhone portrait, touch-friendly, concise and accessible.

## MVP feature backlog

| Feature | Priority | Status | Notes |
|---|---|---|---|
| Active game dashboard | Must Have | Agreed | Operational home during an active game |
| Solo game setup | Must Have | Agreed | Luminary, Profession, difficulty, Shade and Companion configuration |
| Player resource tracking | Must Have | Agreed | HP, Wounds, Light, XP, Beacons and relevant tracks |
| Shared world-state tracking | Must Have | Agreed | Location, Progress, Threat tokens, Paths, Obstacles, Treachery and Shade Influence |
| Enemy tracking | Must Have | Agreed | Enemy identity, area, HP/Wounds and relevant state |
| Hybrid phase assistant | Must Have | Agreed | Eight phases, contextual checklist and free navigation |
| Rules reference and search | Must Have | Agreed | Preserve canonical content and source references |
| Shared calculation functions | Must Have | Agreed | Combat, Darkness, Exploration, Travel, Refresh and Difficulty where validated |
| Automatic local save/resume | Must Have | Agreed | IndexedDB proposed for game saves |
| Undo Last Change | Must Have | Agreed | Recover from accidental taps; retention to be specified in Stage 1 |
| PWA installation and offline continuation | Must Have | Agreed | Existing scaffolding to be extended and tested |
| Export/import game save | Should Have | Proposed | Recovery beyond browser storage |
| Game-state change history | Should Have | Proposed | Supports Undo and troubleshooting |
| Search aliases and keywords | Should Have | Proposed | Improve findability |
| Bookmarks / recent rules | Could Have | Proposed | Reassess after core flow testing |
| Card database | Could Have | Proposed | Requires accurate source data and rights review |

## Hybrid interaction principles

- The selected phase and the currently displayed screen are separate state.
- Opening Player, Enemies, Location, Tools or Rules must not change the selected phase.
- The player can revisit a phase or correct an earlier entry.
- Phase completion is explicit and reversible where practical; navigation does not advance a phase.
- Conditional phase flow must follow validated rules. For example, Explore may be skipped when no EP is allocated to Location exploration.
- Make clear whether a value is player-entered, calculated, suggested or awaiting confirmation.

## Deferred future capabilities

| Feature | Status | Boundary |
|---|---|---|
| Twin Flames / cooperative mode | Deferred | Keep player state separate from shared world state; no 2-player UI in MVP |
| Side Quests, Blitz and Location Barons | Deferred | Add after core solo rules and state are validated |
| Campaign history and achievements | Deferred | Not required for first release |
| Online multiplayer synchronisation | Deferred | No backend or real-time sync |
| Accounts and cloud saves | Rejected for MVP | Avoid backend and identity complexity |
| AI rules answers | Rejected for MVP | Prefer deterministic local reference |
| Automatic card-effect resolution | Rejected for MVP | Card text and player decisions remain authoritative |
| Random generators and probability analysis | Deferred | Reassess against a specific gameplay need |

## Existing functionality to preserve

Home, Guide and Rules navigation; five setup references; eight phase references; contextual topic entries and printed page references; local rules search; hash-based navigation; GitHub Pages subpath compatibility; existing visual identity and PWA shell.

## Source of truth and accuracy

- Official supplied rulebook and supporting documents are authoritative.
- Record printed page references for player-facing rules and calculations.
- Distinguish confirmed rules, examples, recommendations, app explanations and unresolved ambiguities.
- Never silently resolve a rulebook ambiguity.
- Calculation functions must be tested independently of the UI.
- Do not mark a feature Implemented or Tested until the corresponding work and tests have actually happened.

## Delivery stages

0. Documentation alignment — update product, screen, architecture and project status documents. No application code.
1. Game foundation and persistence — state model, local saves, migration/versioning, dashboard shell and hybrid navigation.
2. Setup and player tracking — configuration and player resources.
3. World and enemy tracking — Location, shared world state, Quest/Player areas and enemy state.
4. Phase assistant and calculations — phase flow, calculators and refresh support.
5. Offline hardening and release testing — PWA cache, recovery, mobile Safari, accessibility and regression.

Each stage is reviewed before the next begins. Stage 0 is the only currently authorised implementation activity.
