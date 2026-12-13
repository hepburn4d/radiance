# Radiance Companion — Initial Asset Selection

**Status:** Selection proposal based on the supplied PDFs  
**Source files:** Radiance rulebook.pdf (128 PDF pages); Radiance turn example.pdf (20 PDF pages)  
**Scope:** Visual asset shortlist only. No images have been added to the public application yet.

## Agreed visual direction

- Use the main Radiance cover artwork as the app's initial branded visual.
- Use neutral placeholders for other decorative artwork.
- Use a small number of card and instruction-page images where they explain a physical component or gameplay procedure.
- Prefer focused crops of diagrams over screenshots of entire rulebook pages.
- Use original CSS/interface elements for navigation, buttons, panels and other app chrome.

## Initial shortlist

| Asset ID | Source | Proposed use | Treatment | Priority |
|---|---|---|---|---|
| `brand-cover` | Rulebook PDF page 1 (front cover) | Home screen brand/hero image | Preserve the complete cover composition; optimise as a responsive image | Must have |
| `reference-components` | Rulebook PDF page 6 (printed p.6) | Compact component reference | Crop the component overview; keep the printed labels legible | Should have |
| `reference-card-anatomy` | Rulebook PDF page 8 (printed p.8) | Card anatomy contextual reference | Crop the player-card anatomy diagram; avoid using the entire text page | Should have |
| `reference-quest-area` | Rulebook PDF page 18 (printed p.18) | Setup / enemy preparation | Crop the enemy-card and Quest Area placement diagram | Should have |
| `reference-growth-tracks` | Rulebook PDF page 17 (printed p.17) | Setup / growth track reference | Crop the Growth Track Mat illustration and labels | Could have |
| `reference-staging-example` | Rulebook PDF page 44 (printed p.44) | Staging phase example | Crop the worked Threat example panel only | Should have |

This is a shortlist, not a commitment to show every image in the first release. The app should remain useful if any optional image is removed.

## Visual observations

- The front cover has a strong vertical composition with a violet field, gold radiating geometry, title and a small figure at the bottom. It suits a restrained Home-screen hero, but should not dominate the functional guide screens.
- The components page is a useful visual index of the physical game pieces.
- The card anatomy page provides a direct bridge between card layout and rule terminology.
- The Quest Area and Staging examples show how physical cards are arranged and how the Threat calculation is represented.
- The Growth Track illustration is useful during setup but may be too detailed for a small inline image; it should open in a larger view if included.

## Asset handling requirements

For each extracted file, record:
- Stable asset ID and filename.
- Exact source PDF and PDF page index.
- Printed page number where present.
- Crop description and intended screen/context.
- Original dimensions and exported dimensions.
- Format and optimisation settings.
- Rights/permission basis and any attribution requirement.
- Whether it is approved for public repository/deployment or remains a private design reference.

Do not crop away context required to understand a diagram. Do not use images as a substitute for accessible text instructions. Provide concise alt text and retain the relevant rule text in the app.

## Rights and publication gate

The user has confirmed that the PDFs are publicly shared and has approved this intended use. That is the project's working direction. Public availability alone is not a definitive licence statement, however. Before publishing extracted artwork in the public GitHub repository or deployed site, record the applicable permission/licence or other rights basis and any attribution requirements. Until that check is complete, extracted images are provisional and should not be treated as cleared for public redistribution.

## Not selected for the initial release

- Additional decorative character illustrations or enemy artwork.
- Full-page rulebook screenshots as page backgrounds.
- Broad extraction of all card art or game iconography.
- Reproduction of card text as searchable app content beyond the rules reference scope.
- Any visual asset that adds decoration without improving recognition or understanding.

## Next implementation-adjacent task

Prepare the cover image and the selected diagram crops as optimised local assets, then review them in the actual mobile screen layouts before deciding their final display sizes. This remains asset preparation, not application coding.
