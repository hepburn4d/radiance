# Radiance Companion — Approved Implementation Plan

**Repository:** https://github.com/hepburn4d/radiance  
**Base branch:** `main`  
**Product direction:** Tracker-first hybrid solo companion  
**Status:** Approved staged direction  
**Current authorised work:** Stage 0 only

## Product decisions

- MVP is solo-first.
- Interaction model is hybrid: game tracker + phase assistant + searchable rules.
- The selected phase is persistent game state and independent of the displayed screen.
- The player may navigate freely between Game, Player, World, Enemies, Tools and Rules.
- Existing Home/Guide/Rules and canonical rule content must be preserved.
- Local save/resume is required.
- Undo Last Change is included in the initial tracker.
- PWA installation and offline continuation are required, but cannot be called tested until verified on a real iPhone.
- Static HTML/CSS/JavaScript and GitHub Pages remain the technical direction.
- No backend, accounts, cloud sync or online multiplayer in the MVP.
- Player-specific state and shared world state must be separate.
- Twin Flames and optional modules remain deferred.

## Repository baseline

The inspected `main` branch contains `index.html`, `js/app.js`, `css/app.css`, `data/content.json` (5 setup entries, 8 phases, 15 topics), Home/Guide/Rules navigation, local search, `manifest.webmanifest`, `service-worker.js`, an SVG app icon, a Pages workflow, content validation and a manual acceptance checklist.

The tracker, game-state model, IndexedDB persistence, Undo and new calculator suite are not present in the inspected source.

## Delivery stages

### Stage 0 — Documentation alignment

**Status:** In Development (documentation only)

Update the README, feature backlog, design principles, screen specification and technical plan so they describe the agreed hybrid MVP and actual repository state. Add this staged delivery plan.

Constraints:
- No changes to application HTML, CSS, JavaScript, JSON content, PWA manifest, service worker, assets, tests or deployment workflow.
- No deployment or merge to `main`.
- Submit documentation changes for review on a focused branch.

**Exit criteria:** project documents agree; existing app/PWA are described accurately; no application code or runtime behaviour changes.

### Stage 1 — Game foundation and persistence

**Status:** Proposed

Design and implement a versioned state schema; separate configuration, player state, shared world state, enemies and round/phase state; IndexedDB save/load; new game/resume flow; change history and Undo; dashboard shell and hybrid navigation.

**Exit criteria:** create a test game, change state, reload and resume; navigation preserves the selected phase; Undo reverses the last supported change; existing Rules/Guide/search regression checks pass.

### Stage 2 — Setup and player tracking

**Status:** Proposed

Implement solo setup for Luminary, Profession, difficulty, Shade and applicable Companion configuration; track HP/Wounds, Light, XP, Beacons, Corruption, Distance, Threat, Resistance, Growth and supported skill/Companion state.

**Exit criteria:** initialise a solo game from documented setup rules; verify starting values against official rulebook pages; boundary and persistence tests pass.

### Stage 3 — World and enemy tracking

**Status:** Proposed

Implement current Location and coordinates, Progress and Explore Value, Threat tokens, Paths, Obstacles, deferred Locations, Quest and Player areas, enemy records/movement/Wounds/defeat, Treachery and Shade Influence.

**Exit criteria:** represent core solo state without duplicating unnecessary card text; validate enemy ordering, movement and Location transitions; save/resume and Undo remain correct.

### Stage 4 — Phase assistant and calculations

**Status:** Proposed

Implement eight-phase assistant and conditional phase flow; shared combat, Darkness, Exploration, Travel, Refresh and Difficulty calculations; contextual rules links and printed source references.

**Exit criteria:** calculation tests pass against rulebook examples and confirmed edge cases; unresolved rules are flagged; a representative solo round can be followed with the hybrid app.

### Stage 5 — Offline hardening and release testing

**Status:** Proposed

Extend existing PWA infrastructure; cache runtime modules and required data; version/update caches; verify IndexedDB persistence offline; add storage recovery messaging; test Add to Home Screen, standalone launch, offline reload and cache updates; complete iPhone Safari accessibility and regression checks.

**Exit criteria:** a saved game can be resumed and used offline after initial caching on a real iPhone; cache update and recovery tests pass; release claims match actual test results.

## Cross-stage quality gates

- Official Radiance documentation is the rules source of truth.
- Every player-facing rule/calculation includes printed page references.
- Distinguish confirmed rules, ambiguity, working interpretation and agreed app behaviour.
- Pure calculations are tested independently of the UI.
- Existing reference functionality is regression-tested.
- Mobile Safari, touch, accessibility and offline constraints are considered throughout.
- No stage begins until the previous stage has been reviewed and approved.

## Explicit non-goals for the MVP

Twin Flames UI; Side Quests, Blitz and Location Barons management; campaign history; online multiplayer or cloud synchronisation; user accounts; AI rules answers; automatic resolution of card-specific effects; full reproduction of card text/artwork without rights review.

## Change control

Each stage is a separate reviewable increment. The implementation branch must not be merged to `main` or deployed until the user has reviewed the change. This plan does not authorise work beyond the current stage.
