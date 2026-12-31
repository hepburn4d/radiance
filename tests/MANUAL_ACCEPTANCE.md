# Manual acceptance — Radiance Game Companion

## Home and navigation
- [ ] Home presents exactly three destinations: Getting Started, Campaign and Rules.
- [ ] Bottom navigation works from all three destinations and from detail/form views.
- [ ] An active journey can be resumed from Home.
- [ ] The app remains usable at iPhone portrait widths with no horizontal overflow.

## Getting Started
- [ ] Five setup steps appear in correct order with page references.
- [ ] Marking steps complete updates progress and survives a reload.
- [ ] Each setup step can be reopened and its completion toggled.
- [ ] Eight gameplay phases appear in rulebook order.
- [ ] Phase cards display purpose, ordered steps, notes and page references.
- [ ] Travel is clearly described as part of Explore, not as a ninth phase.
- [ ] Shade victory and defeat conditions are accurate.
- [ ] Final Location wording ambiguity is visible and not silently resolved.
- [ ] Worked example is distinguished from normal setup.
- [ ] Twin Flames is signposted as a separate two-player variant.

## Campaign
- [ ] Create a new active game with Luminary, Profession, Shade and difficulty.
- [ ] Optional Companion, custom rating and notes can be saved.
- [ ] Only one active game can exist at a time.
- [ ] Round count can be incremented and persists.
- [ ] Active game details can be edited without losing the start date.
- [ ] Finishing a game requires an outcome and records date / rounds / notes.
- [ ] Add a past game with an outcome.
- [ ] History filters show the correct games and totals.
- [ ] Historical details can be inspected and edited.
- [ ] Delete requires confirmation and removes only the selected record.
- [ ] Data survives app reload in the same browser.
- [ ] The local-only storage notice is clear.
- [ ] Previous IndexedDB active session is migrated once if present; the old record is not silently deleted.

## Rules search
- [ ] Exact-title, partial-term and multi-word searches work.
- [ ] Search matches titles, summaries, steps and rule explanation text.
- [ ] All / Round phases / Core concepts filters work.
- [ ] Clear search restores popular references.
- [ ] No-result state offers a useful recovery suggestion.
- [ ] Every result opens the correct detail and page reference.
- [ ] Related rules links work.

## Mobile and accessibility
- [ ] Controls are comfortably tappable (minimum 44px target).
- [ ] Bottom navigation respects the iPhone home-indicator safe area.
- [ ] Browser text scaling and zoom do not clip controls.
- [ ] Labels, VoiceOver reading order and keyboard focus are sensible.
- [ ] Focus state is visible and reduced-motion is respected.
- [ ] Forms do not cause horizontal scrolling.

## PWA
- [ ] Manifest is recognised by Safari.
- [ ] Add to Home Screen launches in standalone mode.
- [ ] First online visit populates the cache.
- [ ] Reload, navigation and Rules search work offline.
- [ ] Campaign and checklist data remain available offline.
- [ ] A new deployment updates cached assets.
- [ ] No core app dependency requires a third-party CDN.

## Release
- [ ] GitHub Pages workflow completes successfully.
- [ ] Published project subpath works.
- [ ] iPhone Safari manual acceptance is completed before release is described as device-tested.
