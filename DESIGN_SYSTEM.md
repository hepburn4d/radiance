# Radiance Companion — Design System

**Status:** Visual reference reviewed; sampled tokens are working values, not official brand specifications.  
**Platform priority:** iPhone portrait / mobile Safari.  
**Implementation direction:** Lightweight HTML, CSS and JavaScript.

## 1. Visual direction

Translate the visual identity of the supplied Radiance PDFs into a clean digital interface. The source material combines warm parchment-like pages, deep violet and gold cover artwork, dark blue headings and panels, component illustrations and game iconography.

The app should feel recognisably related to Radiance while prioritising legibility, compactness and fast interaction. Do not imitate the printed page layout.

## 2. Colour tokens from the visual review

The following values were sampled from high-resolution renders of the supplied rulebook (notably PDF pages 21 and 1). They are representative digital samples, not official brand specifications; antialiasing, PDF rendering and print reproduction can affect the values. Keep them as working tokens and run contrast checks in the actual interface.

| Token | Provisional value | Intended use |
|---|---|---|
| --color-parchment | #FFF0CC | Main light surface; dominant rulebook page background |
| --color-cream | #FDECCB | Secondary warm surface; use sparingly |
| --color-ink | #443216 | Primary text sampled from rulebook body copy |
| --color-slate | #475877 | Blue panel / secondary structural colour |
| --color-violet | #4B3864 | Cover-art violet; brand identity accent |
| --color-gold | #E6B750 | Cover-art gold; highlights and small accents |
| --color-orange | #85474A | Muted red-brown sampled from rulebook headings; use selectively |
| --color-white | #FFFFFF | Neutral content surface only where needed |
| --color-line | #D8CCB0 | Dividers and subtle borders; still a provisional UI choice |

Use parchment as the dominant light foundation. Use the sampled dark brown for body copy, the muted blue for compact callouts or selected navigation, and violet/gold as restrained brand accents. The rulebook's blue callout with cream text is a particularly useful reference for tips and setup guidance. The sampled red-brown belongs to headings in the printed book; do not use it as a general warning colour without a clear semantic reason. Check contrast for every text size and state. Never communicate meaning by colour alone. A dark theme may be explored later but is not required for the first release.

## 3. Typography

The rulebook uses a traditional serif for headings and body copy, with strong hierarchy and occasional coloured section headings. Carry that character into short display headings only; use a highly legible system sans-serif for interface, body text and controls so phone reference content remains quick to scan. Avoid oversized headings and too many font sizes. Prefer weight, spacing and colour to excessive typographic variation.

Suggested system-first stack: system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif.

No external font service or runtime network dependency should be required.

## 4. Spacing and sizing

Use a consistent 4-point base scale.

| Token | Value | Typical use |
|---|---:|---|
| --space-1 | 4px | Icon/text micro-gap |
| --space-2 | 8px | Compact internal gap |
| --space-3 | 12px | Standard control/content gap |
| --space-4 | 16px | Section separation |
| --space-5 | 20px | Larger group separation |
| --space-6 | 24px | Screen edge / major separation |
| --space-8 | 32px | Rare major separation |

Use tokens rather than arbitrary padding. Keep controls aligned. Avoid stacking large vertical gaps. Respect iPhone safe areas. Simplify or progressively disclose content rather than shrinking text to fit.

## 5. Layout and responsive behaviour

- Mobile portrait is the primary target.
- Use the viewport efficiently.
- Keep primary navigation stable and predictable, anchored to the lower edge on mobile.
- Avoid top-of-screen back arrows; place contextual return actions near the bottom of the content instead.
- Keep the page title area free of navigation controls.
- Use the persistent bottom navigation for primary destinations and a single contextual bottom action for returning to a parent list where needed.
- Prefer one main content region per screen.
- Avoid nested scroll areas and horizontal scrolling.
- Expand gracefully on tablet and desktop without changing the mobile information hierarchy.
- Design for Safari viewport changes and safe-area insets.

## 6. Touch and controls

- Aim for touch targets of at least 44 × 44 CSS pixels.
- Provide visible pressed, focus and disabled states.
- Keep adequate space between adjacent controls.
- Prefer frequently used actions within comfortable thumb reach in the lower part of the screen.
- Use concise, verb-first action labels.
- A clear text label is sufficient for a button or navigation item; decorative icons or symbols are not required. Use them only when they add meaning, improve recognition or are needed for an icon-only control.
- Icon-only controls require an unambiguous meaning and accessible name.
- Ensure keyboard focus and accessible semantics.

## 7. Shared component vocabulary

Build and reuse a small component set:

- App shell and primary navigation
- Compact page header
- Search field and result row
- Section/list row
- Tutorial step and progress indicator
- Phase selector and phase detail
- Expandable explanation / exception
- Rule source citation
- Related-rule link
- Bookmark control
- Compact tip, warning or ambiguity callout

Avoid defaulting to card grids, oversized hero panels or repeated title/subtitle/description/button stacks.

## 8. Content presentation

Put the action or answer before explanatory detail. Preserve official terminology. Keep printed page references visible but unobtrusive. Distinguish official rule, app explanation, example and unresolved ambiguity. Use progressive disclosure for examples, exceptions and longer rules. Link to canonical explanations instead of duplicating content.

## 9. Iconography, symbols and artwork

The rulebook's iconography reference (PDF page 126) is a useful source for understanding the game's visual vocabulary, while the components overview (PDF page 6) shows how symbols appear on physical pieces. Use official game symbols only where their use is appropriate and permitted; do not redraw them inaccurately. Use one consistent interface icon set for generic actions. Keep meanings consistent. Do not include copyrighted card art, logos or illustrations in the public app until permission or licence status is established. Original CSS/SVG decoration is preferred where suitable.

## 10. Motion, accessibility and quality

Motion should be subtle, short and functional. Respect reduced-motion preferences. Maintain readable contrast and type sizes. Do not encode meaning by colour alone. Use semantic HTML and accessible names. Test mobile Safari, common iPhone viewports, touch targets, safe areas, orientation and browser zoom.

## 11. Source visual references

- Rulebook PDF page 1: cover identity — near-black, violet and radiant gold; use as brand inspiration, not as a background texture for dense UI.
- Rulebook PDF page 6: component overview — warm page background, serif section heading and compact labelled component images.
- Rulebook PDF page 8: card anatomy — callouts and visual annotation; useful as a reference pattern, but too dense to reproduce directly on a phone.
- Rulebook PDF page 21: final setup and difficulty — parchment surface, dark brown body copy, muted red-brown heading and blue callout with cream text.
- Rulebook PDF page 126: iconography reference — consult the source when explaining game symbols; public reuse remains subject to rights.

PDF page numbers above are PDF page positions, not necessarily printed page numbers.

## 12. Design review

Every new screen and component must pass the feature design gate in DESIGN_PRINCIPLES.md. Changes to shared tokens should be made here first and applied consistently.
