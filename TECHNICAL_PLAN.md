# Technical notes — Radiance Game Companion

## Architecture

A static app for GitHub Pages using HTML, CSS and modern JavaScript. No server, account system, paid API or runtime CDN is required. Keep the code deployable from the repository root and compatible with the GitHub Pages project subpath.

Files used by the current implementation:
- index.html — application shell.
- css/app.css — design tokens and responsive UI.
- js/app.js — routing, screen rendering, UI events and Campaign logic.
- js/content-search.js — local keyword search.
- data/content.json — setup, eight phases and searchable rule references.
- manifest.webmanifest and service-worker.js — install metadata and app-shell cache.
- assets/icons/app-icon.svg — application icon.

## Persistence

The Campaign journal and setup checklist use browser localStorage. They remain local to the browser and device; they do not synchronise across devices and are not cloud backup. The app attempts to read the old IndexedDB active session and migrate its player/world selection, difficulty, round count and previous-tracker context into a single active journal entry. The old current phase and Undo snapshots are intentionally not carried into the new journal.

The use of localStorage keeps this journal small and simple, but browser storage can be cleared or evicted. Export/import is a possible later improvement. Do not present the journal as a full game-state save.

## Search and content

The supplied rulebook is the authority. Reference content is static JSON and search runs locally. The current reference index includes five setup steps, eight phases and fifteen concept topics. Text is paraphrased and accompanied by printed page references. The supplied worked example is labelled as an illustration rather than the standard setup.

## PWA

The manifest and service worker are present. The service worker caches the shell, local CSS/JavaScript, JSON content and icon after the first successful load. Cache names are versioned and previous app caches are removed on activation.

The code presence does not by itself prove Safari installation or offline operation. Verify Home Screen installation, standalone launch, online first load, offline reload/search/navigation and local Campaign persistence on an actual iPhone before marking the PWA Tested.

## Validation

The GitHub Pages workflow performs a Node syntax check for js/app.js and validates the reference content. Manual acceptance covers navigation, setup checklist, phase content, keyword search, Campaign journal, iPhone layout and PWA behaviour. Do not report browser or device tests as completed unless they have been run on the target device.
