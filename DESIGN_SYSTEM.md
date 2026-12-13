# Radiance Companion — Design System

**Status:** Initial foundation; visual tokens are provisional pending detailed asset review.  
**Platform priority:** iPhone portrait / mobile Safari.  
**Implementation direction:** Lightweight HTML, CSS and JavaScript.

## 1. Visual direction

Translate the visual identity of the supplied Radiance PDFs into a clean digital interface. The source material combines warm parchment-like pages, deep violet and gold cover artwork, dark blue headings and panels, component illustrations and game iconography.

The app should feel recognisably related to Radiance while prioritising legibility, compactness and fast interaction. Do not imitate the printed page layout.

## 2. Provisional colour tokens

These are working estimates, not official brand specifications. Validate against high-resolution source pages and test contrast before treating them as final.

| Token | Provisional value | Intended use |
|---|---|---|
| --color-parchment | #F8F0D8 | Main light surface |
| --color-cream | #F8E8C8 | Secondary warm surface |
| --color-ink | #283858 | Primary text / deep blue |
| --color-slate | #788898 | Secondary text and muted blue |
| --color-violet | #583868 | Brand identity / dark emphasis |
| --color-gold | #D6A64B | Primary accent / highlights |
| --color-orange | #C87838 | Restrained secondary accent |
| --color-white | #FFFFFF | High-contrast content surface |
| --color-line | #D8CCB0 | Dividers and subtle borders |

Use parchment and cream as the light foundation, deep ink/navy for text and structure, violet and gold as restrained identity accents, and orange sparingly. Check contrast for every text size and state. Never communicate meaning by colour alone. A dark theme may be explored later but is not required for the first release.

## 3. Typography

Use a restrained serif face only for occasional display headings if safely available. Use a highly legible system sans-serif for interface, body text and controls. Avoid oversized headings and too many font sizes. Prefer weight, spacing and colour to excessive typographic variation.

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
- Keep primary navigation stable and predictable.
- Prefer one main content region per screen.
- Avoid nested scroll areas and horizontal scrolling.
- Expand gracefully on tablet and desktop without changing the mobile information hierarchy.
- Design for Safari viewport changes and safe-area insets.

## 6. Touch and controls

- Aim for touch targets of at least 44 × 44 CSS pixels.
- Provide visible pressed, focus and disabled states.
- Keep adequate space between adjacent controls.
- Use concise, verb-first action labels.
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

## 9. Iconography and artwork

Use official game symbols only where their use is appropriate and permitted. Use one consistent interface icon set for generic actions. Keep meanings consistent. Do not include copyrighted card art, logos or illustrations in the public app until permission or licence status is established. Original CSS/SVG decoration is preferred where suitable.

## 10. Motion, accessibility and quality

Motion should be subtle, short and functional. Respect reduced-motion preferences. Maintain readable contrast and type sizes. Do not encode meaning by colour alone. Use semantic HTML and accessible names. Test mobile Safari, common iPhone viewports, touch targets, safe areas, orientation and browser zoom.

## 11. Design review

Every new screen and component must pass the feature design gate in DESIGN_PRINCIPLES.md. Changes to shared tokens should be made here first and applied consistently.
