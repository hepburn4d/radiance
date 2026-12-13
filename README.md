# Radiance Game Companion

A mobile-first, solo reference companion for the physical Radiance board game.

## Current scope

- Guided first-game setup.
- Reference for all eight round phases.
- Searchable rules and contextual topics.
- Local-first static architecture intended for GitHub Pages.
- PWA manifest and service-worker offline caching.

The physical tabletop remains the source of game state. This app does not track player resources, enemies, turns or campaign state.

## Run locally

Because the app loads JSON content with fetch, serve the repository over HTTP rather than opening index.html directly.

For example: `python3 -m http.server 8000`, then open `http://localhost:8000/`.

## Deployment

The Pages workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages when changes are pushed to `main`. In repository Settings → Pages, select GitHub Actions as the build and deployment source if it is not already selected.

The app uses relative URLs and hash-based navigation so it can run from a repository subpath.

## Project documentation

- `DESIGN_PRINCIPLES.md` — product and UX principles.
- `DESIGN_SYSTEM.md` — palette, typography and component guidance.
- `RULE_CONTENT_MAP.md` — map from app reference content to rulebook pages.
- `GUIDE_CONTENT_DRAFT.md` — detailed source-aligned guide copy.
- `SCREEN_SPEC.md` — screen and interaction specification.
- `TECHNICAL_PLAN.md` — architecture and offline plan.
- `ASSET_LIBRARY.md` and `ASSET_SELECTION.md` — asset provenance and selection.

## Content accuracy

The supplied Radiance rulebook is authoritative. Rule references show printed page numbers. Recommendations are labelled separately from rules. If a card or Shade has specific text, follow that text.

## Status

The current implementation is an initial working build. It requires functional, content and iPhone Safari/offline testing before being described as release-ready.
