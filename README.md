# Radiance Game Companion

A mobile-first companion for the physical Radiance board game, designed primarily for solo play on iPhone Safari.

## Agreed product direction

The initial release uses a **hybrid interaction model**: a game tracker for player resources, enemies and shared world state; a phase assistant that guides play without locking navigation; and a searchable rules reference retained from the existing application.

The physical game remains authoritative. The app records state entered by the player and assists with calculations; it does not make game decisions or silently resolve card-specific effects.

## Current repository

The existing application is a working static web app, not a blank project. It includes:
- `index.html`, `js/app.js` and `css/app.css`.
- `data/content.json` with 5 setup entries, 8 phase entries and 15 reference topics.
- Home, Guide and Rules navigation, local search and contextual rule references.
- `manifest.webmanifest`, `service-worker.js` and an SVG app icon.
- A GitHub Pages workflow at `.github/workflows/pages.yml`.
- Content validation and a manual acceptance checklist under `tests/`.

The existing Rules and Guide experience must be preserved while the tracker is added incrementally.

## MVP scope

**Must Have:** solo setup; player resource and track tracking; current Location and shared world-state tracking; Quest-area and Player-area enemy tracking; eight-phase assistant with free navigation; rule search and contextual references; shared, testable calculation functions; automatic local save/resume; Undo Last Change; PWA installation and offline continuation, subject to device testing.

**Deferred:** Twin Flames, optional modules, campaign statistics, online multiplayer, cloud accounts/synchronisation, AI rules answers and broad card-database reproduction.

See `FEATURE_BACKLOG.md` and `SCREEN_SPEC.md` for the agreed boundaries.

## Technical direction

- Static HTML, CSS and modern JavaScript; no framework, backend, account system or runtime CDN dependency.
- GitHub Pages remains the deployment target.
- IndexedDB is the proposed store for game saves; local static JSON remains the source for reference content.
- Service-worker caching supports offline use. iOS storage eviction and cache behaviour must be tested; offline support must not be described as verified until those tests pass.
- Keep game state, rules calculations, presentation and persistence separate.

## Run locally

Because the app loads JSON content with fetch, serve the repository over HTTP rather than opening index.html directly.

For example: `python3 -m http.server 8000`, then open `http://localhost:8000/`.

## Deployment

The Pages workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages when changes are pushed to `main`. In repository Settings → Pages, select GitHub Actions as the build and deployment source if it is not already selected.

The app uses relative URLs and hash-based navigation so it can run from a repository subpath.

## Project documentation

- `DESIGN_PRINCIPLES.md` — product and UX principles.
- `DESIGN_SYSTEM.md` — palette, typography and component guidance.
- `FEATURE_BACKLOG.md` — prioritised features and statuses.
- `SCREEN_SPEC.md` — hybrid tracker, phase and reference screen specification.
- `TECHNICAL_PLAN.md` — repository-aware architecture, delivery and testing plan.
- `IMPLEMENTATION_PLAN.md` — staged implementation sequence and gates.
- `RULE_CONTENT_MAP.md` and `GUIDE_CONTENT_DRAFT.md` — source-aligned reference content.
- `ASSET_LIBRARY.md` and `ASSET_SELECTION.md` — asset provenance and selection.

## Content accuracy and status

The supplied Radiance rulebook is authoritative. Rule references show printed page numbers. Recommendations, examples, app explanations and unresolved ambiguities must be distinguished.

The existing reference application and PWA scaffolding are present. The tracker, persistence model, hybrid game interface and associated calculation suite are **not yet implemented**. This documentation update does not change application code or claim that browser, iPhone or offline tests have passed.
