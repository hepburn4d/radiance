# Radiance Companion — Initial Mobile Wireframes

**Status:** Proposed for review  
**Scope:** Low-fidelity mobile UX only. No application code or game-rule content is implemented here.  
**Target:** iPhone portrait, mobile Safari.

These wireframes translate the agreed product direction and design principles into a first screen structure. They deliberately use placeholders for rule content until each entry has been validated against the supplied rulebook.

## Navigation model

Three persistent destinations:

- **Home** — entry point and fast routes into common tasks.
- **Your First Game** — sequential guided setup and first-round journey.
- **Rules** — searchable rules and independent phase access.

The guide and rules remain independently accessible. The user is never forced to complete the guide before looking something up.

## 1. Home

Purpose: get the player to the right reference in one tap.

```text
┌──────────────────────────────┐
│ RADIANCE                     │
│                              │
│ YOUR FIRST GAME              │
│ Guided setup and first round │
│ [ Start the guide          › ]│
│                              │
│ QUICK REFERENCE              │
│ [ Game setup              › ]│
│ [ Eight round phases      › ]│
│ [ Search the rules         ] │
│                              │
│                              │
├──────────────────────────────┤
│   Home       Guide     Rules │
└──────────────────────────────┘
```

Notes:
- Keep the brand mark/title compact; no large hero illustration.
- The guided journey is the dominant action.
- Quick reference routes are visible immediately, without scrolling.
- No resource counters, player dashboards, tracking widgets or unfinished feature buttons.

## 2. Your First Game — journey overview

Purpose: show the shape of the journey and let the player jump to any section.

```text
┌──────────────────────────────┐
│ ‹ HOME       YOUR FIRST GAME │
│                              │
│ SETUP                        │
│ 1  Choose Luminary &         │
│    Profession             ›  │
│ 2  Starting Corruption &     │
│    Growth                 ›  │
│ 3  Enemy preparations &      │
│    Shade selection        ›  │
│ 4  Set up the world        › │
│ 5  Final setup & difficulty ›│
│                              │
│ FIRST ROUND                  │
│ 6  Staging                 › │
│ 7  Action Set              › │
│ 8  Engagement              › │
│ 9  Darkness                › │
│ 10 Explore                 › │
│ 11 Attack                  › │
│ 12 Defend                  › │
│ 13 Refresh                 › │
│                              │
│ 14 Later rounds & next steps›│
├──────────────────────────────┤
│   Home       Guide     Rules │
└──────────────────────────────┘
```

Notes:
- The list is grouped into Setup, First Round and Next Steps.
- Each row opens independently; no lock/unlock progression.
- This overview may scroll because it is a genuine contents list. Individual guide steps should remain focused.
- The numbering is for orientation, not a game-state tracker.

## 3. Guided setup step

Purpose: present one task clearly, then offer optional explanation and source detail.

```text
┌──────────────────────────────┐
│ ‹ ALL STEPS       SETUP  1/5 │
│                              │
│ CHOOSE YOUR                  │
│ LUMINARY & PROFESSION        │
│                              │
│ [ Short verified instruction │
│   for this setup step. ]     │
│                              │
│ [ More detail            + ] │
│ [ Example / clarification + ]│
│                              │
│ RULEBOOK  ·  p. [verified]   │
│                              │
│ [ ‹ Previous ] [ Next step › ]│
├──────────────────────────────┤
│   Home       Guide     Rules │
└──────────────────────────────┘
```

Notes:
- The instruction area contains only the immediate task.
- Optional detail is collapsed by default.
- Rule text, app explanation and examples must be visually distinguished.
- The source reference is always available but visually quiet.
- Previous/Next are the only dominant step controls. The step can also be opened directly from the overview.

## 4. Round phases — independent reference

Purpose: let a player jump straight to any of the eight phases.

```text
┌──────────────────────────────┐
│ ‹ RULES       ROUND PHASES   │
│                              │
│ 1  Staging                ›  │
│ 2  Action Set             ›  │
│ 3  Engagement             ›  │
│ 4  Darkness               ›  │
│ 5  Explore                ›  │
│ 6  Attack                 ›  │
│ 7  Defend                 ›  │
│ 8  Refresh                ›  │
│                              │
│ [ How a round fits together ]│
├──────────────────────────────┤
│   Home       Guide     Rules │
└──────────────────────────────┘
```

Notes:
- All eight phases are available at all times.
- Phase order is clear without using a horizontal carousel.
- The list is shared by the guided journey and independent reference, avoiding duplicate content.

## 5. Phase detail

Purpose: answer “what do I do now?” without turning the screen into a copy of the rulebook.

```text
┌──────────────────────────────┐
│ ‹ ROUND PHASES    PHASE 1/8 │
│                              │
│ STAGING                      │
│ [ One-sentence purpose,      │
│   validated against rules. ] │
│                              │
│ IN THIS PHASE                │
│ • [Verified key step]        │
│ • [Verified key step]        │
│ • [Verified key step]        │
│                              │
│ [ Timing / exceptions     + ]│
│ [ Related rules            › ]│
│                              │
│ RULEBOOK · p. [verified]     │
│                              │
│ [ ‹ Previous ] [ Next phase ›]│
├──────────────────────────────┤
│   Home       Guide     Rules │
└──────────────────────────────┘
```

Notes:
- The same phase-detail component is used when opened from Your First Game or Rules.
- The guided route may add a small “First game” context label, but must not fork or duplicate the underlying rule content.
- Timing, exceptions, examples and cross-links are progressively disclosed.
- No phase is automatically resolved and no game state is recorded.

## Interaction and visual rules

- Persistent bottom navigation with three labelled destinations.
- One clear primary action per screen; no repeated title/description/button stacks.
- Minimum 44 × 44 CSS-pixel touch targets.
- Parchment surface, dark readable text, restrained violet/gold identity accents and blue guidance panels.
- Short serif display headings; system sans-serif for controls and reference text.
- No horizontal scrolling, nested scroll regions, decorative card grids or oversized hero panels.
- Respect iPhone safe areas and browser zoom.
- Search is a real navigation entry, not a decorative field. Search behaviour and indexing will be designed separately.

## Content and accuracy constraints

- The setup journey and eight phases follow the agreed backlog structure.
- The wireframes do not assert any new game rules.
- Every instruction, phase summary, timing note and page reference must be verified against the official PDFs before it is added to the app.
- Preserve official terminology. Label app-authored explanations, examples and first-game advice distinctly.
- Record unresolved rule ambiguities instead of silently choosing an interpretation.

## Deliberately excluded

No player/resource tracking, enemy or treachery tracking, automated turn resolution, calculators, campaign tracking, bookmark controls, recent-history controls or card database in these initial wireframes. Some are deferred or proposed in the backlog; none should appear as empty controls.

## Review questions

Please review the overall navigation, screen density and interaction model. Once the wireframes are agreed, the next step is to validate and structure the actual setup and phase content against the rulebook before any application implementation begins.
