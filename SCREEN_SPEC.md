# Radiance Companion — Hybrid Screen Specification

**Status:** Agreed product direction; screen details are proposed for implementation review.  
**Scope:** Solo MVP.  
**Primary device:** iPhone portrait in mobile Safari.  
**Interaction model:** Hybrid game tracker, phase assistant and searchable rules reference.

## Product and navigation model

The active game dashboard is the operational home during play. The player can move freely between the dashboard, Player, Enemies, World/Location, Tools, Phase and Rules areas. The currently selected phase is persistent game state, not a property of the displayed screen.

The physical board game remains authoritative. The app records player-entered state, calculates derived values where rules are validated, and prompts the player for decisions it cannot safely infer.

## Primary navigation

Use compact persistent navigation with direct access to:

- **Game** — active dashboard and current phase summary.
- **Player** — player resources, tracks, skills and Companion state.
- **World** — current Location, Progress, shared tokens and Treachery.
- **Enemies** — Quest-area and Player-area enemies.
- **Rules** — searchable reference, setup and phase guidance.

Tools should be reachable from relevant screens and a compact global action rather than forcing another permanent bottom-navigation item if that overcrowds the iPhone layout. Validate the exact arrangement in the first dashboard prototype.

No route change may reset the current phase or discard unsaved changes.

## G01 — Game dashboard

**Purpose:** Give the player a glanceable view of the active game and the next useful action.

**Visible content:** game identity/configuration; round number and current phase; compact HP/Wounds, Light, XP and track indicators; current Location and Progress; enemy area summaries; primary phase action; quick access to Player, World, Enemies and Rules; unobtrusive save status and Undo access.

**Interactions:** open current phase without resetting it; jump to another area; resume saved game; undo the last recorded change with a clear description; protect an existing game from accidental replacement.

## S01 — Game setup

Configure Luminary, Profession, difficulty, Shade and Companion, plus other options only where included in the agreed solo MVP. Show a concise summary before creating the game. Distinguish official starting values from values the player must enter or confirm. Do not overwrite an existing save without explicit confirmation.

## P01 — Player

Track HP and Wounds; Light and XP; Beacons; Corruption, Distance, Threat and Resistance; Ability and Character Growth; skills and Ready/Exhausted state; Companion state where selected.

Use touch-friendly controls. Display track position and resulting value clearly. Explain derived values. Support Undo Last Change.

## W01 — World / Location

Track current Location, coordinates, printed Explore Value, Location Progress, applicable Resistance contribution, Threat tokens, Paths, Obstacles, deferred Locations, Treachery and Shade Influence.

Keep printed values distinct from calculated totals. Preserve tokens and Location state through travel. Prompt for player decisions where rules do not determine one outcome.

## E01 — Enemies

Track enemy identity, initiative, Darkness and other required reference values, HP/Wounds, area (Quest or Player), and relevant status/attachments where needed.

Support adding/revealing enemies, moving between areas, recording Wounds and defeat. Resolve XP and When Defeated effects only as player-confirmed actions. Never invent printed values or card-specific effects.

## PH01 — Phase assistant

Show current round and phase, phase purpose, concise ordered checklist, relevant state summaries, contextual links to Player/World/Enemies/Tools, related rules and printed page references.

The player may leave and return without changing phase. Navigation does not complete or advance a phase. Completion is explicit and reversible where practical. Support conditional phase flow; for example, Explore may be skipped when no EP is allocated to Location exploration, in accordance with the rulebook. Allow earlier phases to be revisited to correct entries.

## T01 — Tools and calculations

Initial candidates: Attack Points and enemy Defence; enemy attacks and player/Companion Defence; Darkness and EP allocation; Location Explore Value and Progress; Travel distance and track effects; Refresh values; Difficulty rating and modifiers.

Use shared calculation functions. Show inputs and result. Require a clear player action before applying a result to game state. Flag unresolved rule interpretations rather than silently choosing one.

## R01 — Rules landing and search

Preserve the existing Rules experience and canonical content model. Search setup, phases and topics locally. Keep official terminology, useful aliases and printed page references. Rank exact title/term matches ahead of body matches. Search must work offline once the content cache is available. No remote AI answer service or query analytics.

## R02 — Rule detail

Show official title, concise explanation, ordered procedure where appropriate, exceptions and examples clearly distinguished, related rules/phases, printed page reference and source ambiguity where relevant. Never infer a ruling where the source is silent.

## H01 — Home and inactive-game state

Provide a clear route to start or resume a game, and retain access to Guide and Rules. Avoid duplicate active-game controls or decorative empty feature tiles.

## Shared interaction and persistence requirements

| Component | Behaviour |
|---|---|
| Current phase indicator | Shows selected phase independently of current screen |
| Quick navigation | Opens another area without changing phase |
| Resource control | Touch-friendly, labelled and undoable |
| Derived value | Shows inputs or a way to inspect the calculation |
| Phase completion | Explicit, not triggered by navigation |
| Undo | Reverses the most recent supported state change and explains what is being undone |
| Save status | Quiet indication of local persistence; no false cloud-backup claim |
| Confirmation | Required before deleting/replacing a game or destructive action |
| Rules reference | Canonical content entry with printed source page |
| Offline status | Honest indication when offline; no implication of remote backup |

## State model requirements

Keep game configuration, player-specific state, shared world state, enemy records, round/current phase, change history and persistence metadata distinct. Player state must not be conflated with shared world state. This prepares for possible Twin Flames support but does not commit to it in the MVP.

## Visual and accessibility requirements

Follow `DESIGN_SYSTEM.md`. Design mobile portrait first; avoid horizontal scrolling and nested scroll regions. Use minimum 44 × 44 CSS-pixel touch targets, semantic controls, accessible names, visible focus and sufficient contrast. Respect safe areas, browser zoom, text scaling and reduced motion. Do not rely on colour alone.

## Explicitly out of scope for the solo MVP

Twin Flames UI; Side Quests, Blitz and Location Baron management; campaign history; online multiplayer, accounts and cloud synchronisation; AI rules answers; automatic resolution of card-specific effects; full card database or copyrighted artwork/text reproduction without rights review.

Each significant screen or calculator must be reviewed against the agreed principles and official rules before implementation. This document does not authorise work beyond the currently approved stage.
