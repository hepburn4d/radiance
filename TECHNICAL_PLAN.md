# Radiance Companion — Repository-Aware Technical Plan

**Status:** Agreed implementation direction; detailed technical choices remain subject to stage review.  
**Repository:** https://github.com/hepburn4d/radiance  
**Deployment:** GitHub Pages  
**Primary client:** iPhone Safari, portrait orientation.  
**Current authorised stage:** Stage 0 — documentation alignment only.

## 1. Current repository assessment

The repository has an existing static application on `main`:

- `index.html`, `js/app.js`, `css/app.css`.
- `data/content.json`: 5 setup entries, 8 phase entries and 15 reference topics.
- Home, Guide and Rules navigation, local search and contextual references.
- `manifest.webmanifest`, `service-worker.js` and `assets/icons/app-icon.svg`.
- `.github/workflows/pages.yml` GitHub Pages workflow.
- `tests/validate-content.mjs` and `tests/MANUAL_ACCEPTANCE.md`.

The current app does not yet implement game-state tracking, game persistence, Undo, the hybrid tracker interface or the proposed calculator suite. Preserve the existing reference experience.

**Inspection limitation:** this was a repository source/documentation inspection. No browser session, live Pages settings, successful deployment run, iPhone installation or offline device test was performed. Presence of a workflow or service worker is not proof of verified deployment or offline operation.

## 2. Architecture recommendation

Continue with static, dependency-light HTML, CSS and modern JavaScript. GitHub Pages can host it without a server; rules remain local static JSON; browser storage handles game saves; calculations can be pure functions and tested independently.

Avoid a framework, build pipeline, backend, remote API or runtime CDN dependency unless a concrete requirement justifies it.

## 3. Responsibility boundaries

Grow the current code incrementally. Separate:
- Application shell/router and screen rendering.
- Reference content and local search.
- Game state: configuration, player state, world state, enemy records, round and phase.
- Calculations: combat, exploration, travel, refresh and difficulty.
- Persistence: save/load, schema versioning and migration.
- Screens/components: focused UI modules reading and updating shared state.

A calculation used by multiple screens must have one shared implementation.

## 4. Proposed repository evolution

Add modules only as each stage needs them. The intended direction is:
- `js/state/game-state.js` and `js/state/persistence.js`.
- `js/rules/calculations.js`, with focused combat, exploration and travel modules if justified.
- `js/screens/game.js`, `setup.js`, `player.js`, `world.js`, `enemies.js` and `tools.js`.
- `data/game-reference.json` for validated structured game reference values.
- `tests/validate-state.mjs` and `tests/calculations.mjs`.

Retain current filenames and adapt existing code before moving or renaming it. This is a target direction, not a mandate to create every file.

## 5. Game state and persistence

Keep these domains distinct:

1. Configuration: Luminary, Profession, difficulty, Shade, Companion and enabled options.
2. Player state: HP, Wounds, Light, XP, Beacons, Corruption, Distance, Threat, Resistance, Growth, skills and Companion state as applicable.
3. World state: current Location, Progress, Threat tokens, Paths, Obstacles, deferred Locations, Treachery and Shade Influence.
4. Enemy records: identity, initiative, area, HP/Wounds and supported state.
5. Round state: round number, current phase and phase completion/skip state.
6. Change history: sufficient prior state or reversible actions for Undo Last Change.
7. Persistence metadata: schema version and save timestamp.

Keep player-specific state separate from shared world state to prepare for possible future Twin Flames support without adding 2-player UI to the MVP.

**Persistence recommendation:** use IndexedDB for game saves and change history; keep rules/reference content in static JSON. Avoid a single unversioned localStorage blob.

Requirements: local save without network; resume/new-game choice; schema versioning and migration; protection against accidental replacement/deletion; clear Undo description; consider export/import later. Browser storage is not cloud backup and iOS may evict website data.

Design the IndexedDB schema and history retention strategy during Stage 1 before implementation.

## 6. Hybrid navigation and phase state

The selected phase is part of game state, not the current route. Opening Player, World, Enemies, Tools or Rules must not change it. Navigation alone never completes or advances a phase. Phase completion is explicit and reversible where practical. Conditional phase flow follows validated rules; earlier phases can be revisited to correct entries.

## 7. Calculation design

Keep calculation functions pure: inputs in, result out, with no DOM or persistence side effects.

Initial groups:
- Combat: Attack Points, enemy Defence, enemy attacks and player/Companion Defence.
- Darkness: EP calculation and allocation support.
- Exploration: printed Explore Value plus applicable Resistance and Progress.
- Travel: coordinate distance, Paths, Obstacles, deferred Locations and overflow.
- Refresh: Light production, Rest and other validated refresh calculations.
- Difficulty: preset values and custom modifiers.

Expose important inputs with every result. Applying a result to state requires a clear player action. Do not code unresolved interpretations as settled facts. Distinguish confirmed rules, rulebook ambiguity, working interpretation and agreed app behaviour.

## 8. PWA and offline strategy

PWA scaffolding already exists. Extend and verify it rather than replacing it without cause.

Cache the app shell, all required local modules, CSS, icons and reference data. Version caches and handle activation/update safely. Ensure navigation, search, calculations and local save/resume work without a network after initial caching. Keep runtime dependencies local. Provide honest offline and storage-status messaging.

The first visit requires a network connection. Service workers require a secure context; GitHub Pages provides HTTPS when correctly configured. iOS may evict website storage. Do not describe offline support as verified until Add to Home Screen, standalone launch, offline reload/navigation and saved-game recovery pass on iPhone Safari.

## 9. GitHub workflow

Keep GitHub Pages and repository-subpath compatibility. Preserve the existing Pages workflow unless a tested need to change it emerges. Keep secrets out of the repository. Make changes on focused branches and review before merging to `main`. Do not deploy unreviewed changes directly to the live branch.

## 10. Testing strategy

**Content:** printed page references; labelled examples/recommendations; visible ambiguities; canonical links; search regression.

**State/persistence:** create, save, close and resume; interrupted sessions; schema migration; Undo correctness; destructive-action confirmation.

**Calculations:** pure-function tests; rulebook examples; boundary tests from confirmed rules; consistent results across screens; unresolved cases excluded from pass/fail assertions until adjudicated.

**Interface:** existing Home/Guide/Rules/search regression; phase preserved during navigation; completion/skip/revisit behaviour; iPhone Safari portrait, safe areas, touch, zoom, VoiceOver/keyboard semantics, reduced motion and contrast.

**PWA:** Add to Home Screen, standalone launch, online initial load, offline reload/navigation/search/calculations/save recovery and cache updates.

Extend `tests/validate-content.mjs` and `tests/MANUAL_ACCEPTANCE.md`; do not discard them.

## 11. Delivery sequence and gates

0. Documentation alignment — update project direction, backlog, screen specification and technical plan. No app code.
1. Game foundation and persistence — state model, IndexedDB design, save/resume, Undo, dashboard shell and hybrid navigation.
2. Setup and player tracking — initialise and track solo configuration/resources.
3. World and enemy tracking — Location, world tokens, Treachery and enemy areas/state.
4. Phase assistant and calculations — phase guidance and validated shared calculators.
5. Offline hardening and release testing — PWA cache, migration/recovery, mobile Safari and regression.

Each stage is reviewed before the next begins. Keep the deployed app functional throughout.

## 12. Current status

- Existing reference app and PWA scaffolding: present.
- Game-state tracking and hybrid tracker UI: not implemented.
- IndexedDB save/resume: not implemented.
- Undo Last Change: agreed, not implemented.
- New calculation suite: not implemented.
- Offline behaviour on iPhone: not verified.
- Stage 0 documentation alignment: authorised.
- No application code changes are authorised by Stage 0.
