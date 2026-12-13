# Radiance Companion — Technical Architecture and Delivery Plan

**Status:** Proposed for review  
**Scope:** Technical plan only. No application code or deployment configuration is included.  
**Repository:** https://github.com/hepburn4d/radiance  
**Deployment target:** GitHub Pages  
**Primary client:** iPhone Safari, portrait orientation.

## 1. Current repository assessment

The repository has been inspected at its current `main` branch.

**Current state:**
- It contains project documentation: design principles, design system, feature backlog, rule content map, guide content draft, screen specification, wireframes and asset-library guidance.
- It contains the planned asset directory structure.
- It does not currently contain an application entry point, HTML/CSS/JavaScript source, content data files, PWA manifest, service worker, automated tests or a deployment workflow.
- The README is currently only a minimal placeholder.
- No application behaviour has been implemented or tested.
- The repository's GitHub Pages configuration could not be confirmed from the accessible repository content endpoint; deployment settings must be checked before the first release.

This means we can establish a clean static architecture without needing to preserve existing app code. The documentation and asset folders must remain intact.

## 2. Recommended architecture

Use a **static, dependency-light web app** built with semantic HTML, CSS and modern JavaScript modules.

Why:
- GitHub Pages can host it without a server or database.
- It works naturally with a bundled local rules dataset.
- Search can run entirely in the browser.
- It can be cached for offline use.
- It avoids a framework/build pipeline until there is a clear need.
- It is straightforward to maintain and debug.

Avoid a backend, account system, analytics, external font service, runtime CDN dependency and third-party search service.

### Proposed repository structure

```text
/
  index.html
  README.md
  manifest.webmanifest
  service-worker.js
  .nojekyll
  assets/
    brand/
    artwork/
    icons/
      interface/
      game/
    components/
    reference/
  css/
    tokens.css
    base.css
    layout.css
    components.css
  js/
    app.js
    router.js
    navigation.js
    search.js
    content-loader.js
    components/
      disclosure.js
      bottom-nav.js
      content-list.js
  data/
    setup.json
    phases.json
    topics.json
    search-index.json
  tests/
    content-validation.md
    search-cases.json
  DESIGN_PRINCIPLES.md
  DESIGN_SYSTEM.md
  FEATURE_BACKLOG.md
  RULE_CONTENT_MAP.md
  GUIDE_CONTENT_DRAFT.md
  SCREEN_SPEC.md
  WIREFRAMES.md
  TECHNICAL_PLAN.md
```

This is a proposed starting structure, not a requirement to create every file at once. Keep modules small and add only what the first vertical slice needs.

## 3. Navigation and rendering

Use a small client-side router based on the URL hash or History API. This avoids server rewrite requirements on GitHub Pages.

Recommended route shapes:
- `#/` — Home
- `#/guide` — Guide overview
- `#/setup/choose-luminary` — Setup detail
- `#/phase/staging` — Phase detail
- `#/rules` — Rules landing
- `#/search?q=threat` — Search results
- `#/topic/growth` — Contextual topic
- `#/endgame/shade` — Shade encounter reference

The router should:
- Render the same canonical content entry regardless of entry point.
- Preserve a useful Back path from a result or related-rule link.
- Handle unknown routes with a compact not-found state and route to Rules/Home.
- Avoid a full page reload for ordinary navigation.
- Support browser Back and Forward.
- Never store game state because game-state tracking is outside scope.

## 4. Content data model

Store rule content separately from presentation, using JSON files with stable IDs. One entry must be reusable by Guide, Rules and search.

Suggested fields:

```json
{
  "id": "phase-staging",
  "type": "phase",
  "title": "Staging",
  "aliases": ["stage", "enemy reveal", "threat"],
  "summary": "Reveal enemies to meet the current Threat.",
  "steps": [
    "Calculate Threat from the current Threat Track section and Threat tokens on the current Location.",
    "Reveal enemies according to the Dusk / Doom threshold until the total Darkness meets or exceeds Threat."
  ],
  "details": [],
  "warnings": [],
  "related": ["topic-quest-area", "topic-effects"],
  "sources": [
    { "document": "Radiance rulebook.pdf", "pages": [44, 45] }
  ],
  "status": "proposed"
}
```

This is an illustrative schema only. The actual text must come from the reviewed guide and validated source content. Do not treat example JSON as an additional rule source.

Requirements:
- Stable IDs for links and search results.
- Official terms and useful aliases.
- Printed page numbers as structured source data.
- Explicit distinction between rule, first-game advice, app explanation and unresolved ambiguity.
- A content status so unreviewed entries cannot silently be presented as validated.
- Related references by ID, not duplicated text.
- Search index generated from approved content, or kept as a simple derived static file.

Do not put copyrighted card text or artwork into the data unless permission and scope have been established. The asset direction agreed for this project is: use the main Radiance box-cover art as the app's initial branded visual; use placeholders for other decorative artwork; and use selected card and instruction-page images from the supplied publicly shared PDFs where they genuinely clarify a physical component or rule. Record each selected image's PDF page, crop and purpose in ASSET_LIBRARY.md. Public availability alone does not necessarily establish permission to redistribute or adapt an image in a public repository or deployed app, so confirm the applicable rights/permission before public release. Until then, treat extracted images as provisional project assets and do not assume the rights check is complete.

## 5. Search

Implement local search over the bundled dataset.

Initial behaviour:
- Case-insensitive substring matching.
- Exact title and official-term matches ranked first.
- Alias, summary and body matches ranked after exact matches.
- Show title, short snippet, content type and printed page reference.
- Selecting a result opens the canonical detail route.
- Empty and no-result states are designed, not left blank.
- No remote calls; search is available offline.

Start with a simple transparent scoring function. Do not add a search library until actual content volume or quality testing demonstrates a need.

## 6. PWA and offline strategy

Offline support is part of the proposed first-release acceptance criteria.

Include:
- A web app manifest with name, short name, theme/background colours and appropriate icons.
- A service worker that precaches the app shell and the validated content/search data.
- Cache versioning so a new deployment replaces old cached assets safely.
- A network-first or update-aware strategy for the app shell, with cache fallback for offline use; immutable/versioned local assets can be cache-first.
- A clear, non-blocking offline state if the browser is offline.
- No reliance on remote fonts, scripts, images or search services.

Important constraints:
- Service workers require a secure context; GitHub Pages provides HTTPS for the published site.
- The first visit requires a network connection before the app can be fully cached.
- Browser storage can be cleared by iOS; offline availability is best-effort and must be tested on a real iPhone.
- Test installation from Safari's Share menu and verify standalone launch, refresh, cache updates and offline reload.
- Do not claim offline support until those tests pass.

## 7. GitHub Pages deployment

Before implementation:
1. Confirm whether Pages is enabled and which source is configured (GitHub Actions or a branch/folder).
2. Agree the published URL and ensure the app handles a repository subpath (for example, `/radiance/`) rather than assuming it is hosted at the domain root.
3. Use relative asset URLs or a single tested base-path strategy.
4. Add a minimal GitHub Actions workflow only if Pages is configured for Actions.
5. Keep deployment credentials out of the repository; use GitHub's built-in Pages permissions and workflow token where applicable.

A custom domain is not required for the initial release.

## 8. Accessibility and mobile Safari

Acceptance requirements:
- Semantic HTML and a logical heading hierarchy.
- Every interactive element has an accessible name.
- Keyboard focus is visible.
- Touch targets are at least 44 × 44 CSS pixels.
- Layout supports text zoom and browser zoom without clipping.
- Respect safe-area insets and dynamic Safari viewport changes.
- Avoid fixed-height content panels and nested scrolling.
- Disclosures work with touch, keyboard and assistive technology.
- Contrast is checked for text, controls, focus and selected states.
- Respect reduced-motion preferences.
- Test portrait first; landscape should remain usable rather than breaking.

## 9. Testing strategy

### Content validation
- Every player-facing rule statement has a source page reference.
- Recommendations are labelled as recommendations.
- Examples are labelled as examples.
- Search terms resolve to relevant canonical entries.
- No duplicated rule text between guide and Rules.
- Known ambiguities are visible to maintainers and not silently adjudicated.

### Functional tests
- Every navigation link opens the intended route.
- Back and Forward work from Home, Guide, search and related topics.
- Previous/Next follows the correct guide sequence.
- Disclosures open and close.
- Search exact, partial, alias, empty and no-result cases behave as specified.
- Unknown routes show a useful fallback.
- All content works with JavaScript errors absent and no external runtime requests.

### Device and PWA tests
- iPhone Safari current supported version.
- Add to Home Screen and standalone launch.
- First load online, subsequent load offline.
- Reload and navigation while offline.
- Cache update after a new deployment.
- Safe areas, scrolling, touch target size, browser zoom and text scaling.

### Regression
Keep a small manual acceptance checklist in the repository. Add automated tests only where they provide clear value without adding disproportionate build complexity.

## 10. Delivery sequence

Build one vertical slice at a time, keeping the deployed app functional.

1. **Foundation shell:** HTML entry, CSS tokens, bottom navigation, Home and GitHub Pages path handling.
2. **Content rendering:** Guide overview and one setup/phase detail using the canonical JSON model.
3. **Complete reference content:** Populate all reviewed setup, phase and topic entries.
4. **Search:** Add offline local search and test cases.
5. **PWA:** Manifest, icons and service worker caching.
6. **Polish and verification:** iPhone Safari accessibility, visual contrast, offline and regression testing.

Each stage should be a separate reviewed change. Do not start the next feature until the current slice is functional and reviewed.

## 11. Decisions and dependencies

### Decisions reflected in this proposal
- Static HTML/CSS/JavaScript; no framework or backend initially.
- Canonical shared content model.
- Local comprehensive search.
- Offline PWA is a first-release requirement.
- Mobile Safari and GitHub Pages are primary constraints.
- No game-state tracking.

### Still needs confirmation
- GitHub Pages source and published URL.
- Confirm the redistribution/adaptation rights for the selected box-cover, card and instruction-page images before public release.
- Final content approval. PR #6 is merged as the agreed structure, but individual wording and rules remain subject to correction if review identifies issues.

### Explicitly not implemented
No source files, service worker, manifest, tests, GitHub Actions workflow or deployed app have been created by this plan.
