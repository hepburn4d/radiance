# Radiance — Game Companion

A mobile-first companion for playing the physical Radiance board game. The application is deliberately limited to three destinations:

1. **Getting Started** — setup checklist and first-round walkthrough.
2. **Campaign** — local game journal for active and previous attempts.
3. **Rules** — keyword-searchable phase and concept reference with rulebook page numbers.

## Use the app

Open the GitHub Pages site: https://hepburn4d.github.io/radiance/

The app is designed for portrait use on a phone. Add it to the iPhone Home Screen through Safari's Share menu to use it as a web app. The service worker caches the app shell and its rule content for offline reference after the first successful load.

## Campaign data

Game records and setup checklist progress are stored locally in the browser on the device being used. They are not uploaded or synchronised. The Campaign is a personal play journal; the physical game remains authoritative for all live board state.

The app attempts to migrate the previous active phase-tracker session into the new journal. Since the new Campaign is a history log, the old phase position and undo snapshots are not carried forward.

## Rules and sources

The guide and rule summaries are based on the supplied Radiance rulebook and worked example. See SOURCE_AUDIT.md for confirmed mechanics, references and the wording ambiguity identified for the Final Location Explore Value. Card text, the chosen Shade card and the printed rulebook take precedence over the companion.

## Development

The site is static HTML, CSS and JavaScript and is deployed through GitHub Pages. No build step or external runtime dependency is required.

Automated checks can be run locally with:

- node --check js/app.js
- node --check js/content-search.js
- node tests/validate-content.mjs

Before release acceptance, follow tests/MANUAL_ACCEPTANCE.md on iPhone Safari to check touch targets, forms, local persistence, Home Screen installation and offline reload.
