# Manual Acceptance Checklist

## Navigation and content
- [ ] Home loads and its three quick links work.
- [ ] Bottom navigation works from every screen.
- [ ] Guide shows all five setup steps and all eight phases in the correct order.
- [ ] Previous/Next works from the first setup step through Refresh.
- [ ] Related topic links open the correct reference and browser Back returns to the originating screen.
- [ ] All rule pages show their printed rulebook page references.
- [ ] Recommendations are visually distinguished from mandatory rules.

## Game tracker
- [ ] Home shows the restored Radiance hero and the original quick-reference links.
- [ ] Game tracker opens from Home and starts a new session.
- [ ] Complete phase advances through all eight phases and increments the round after Refresh.
- [ ] Previous phase reverses phase progression correctly.
- [ ] Undo restores the previous phase and remains disabled when there is no history.
- [ ] A saved game resumes after reload; if IndexedDB is unavailable, local browser storage is used where permitted.
- [ ] Player, World and Enemies are not presented as active navigation destinations until their controls exist.

## Search
- [ ] Exact title search works.
- [ ] Partial phrase search works.
- [ ] Search matches topic body text.
- [ ] Empty query and no-result states are useful.
- [ ] Selecting a result opens the canonical reference.

## Mobile and accessibility
- [ ] iPhone Safari portrait layout has no horizontal overflow.
- [ ] Bottom navigation respects the home indicator safe area.
- [ ] Touch targets are comfortably tappable.
- [ ] Text zoom and browser zoom do not clip content.
- [ ] VoiceOver labels and focus order are sensible.
- [ ] Keyboard focus is visible.
- [ ] Reduced-motion preference is respected.

## PWA and offline
- [ ] Manifest is recognised by Safari.
- [ ] Add to Home Screen launches the app in standalone mode.
- [ ] First online visit populates the cache.
- [ ] Reload, navigation and search work offline.
- [ ] A new deployment updates the cached app shell.
- [ ] No core app dependency requires a third-party CDN.

## Release
- [ ] GitHub Pages workflow completes successfully.
- [ ] Published repository subpath works.
- [ ] Cover art and any selected reference images have source/rights records before public release.
