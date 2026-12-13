# Radiance Companion — Feature Backlog

**Product direction:** Solo, reference-first companion for the physical board game.  
**Status vocabulary:** Proposed · Agreed · In Development · Implemented · Tested · Deferred · Rejected.

The physical tabletop remains the source of game state. The initial app focuses on setup, learning the round structure, phase guidance and rules lookup. Do not introduce resource or enemy tracking into the initial experience.

## Agreed product direction

- Primary play mode: solo.
- Primary purpose: make setup and play smoother through guidance and rules access.
- Learning model: guided first-game journey (A), with every step independently accessible as contextual reference (B).
- UI: minimal text, intuitive, compact, touch-friendly, efficient use of screen space, consistent spacing and Radiance-inspired visual identity.
- Future tracking may be architecturally accommodated but must not appear as unfinished controls in the initial UI.

## Initial release

| Feature | Priority | Status | Notes |
|---|---|---|---|
| Your First Game guided journey | Must Have | Agreed | Sequential setup through first round; player controls pace |
| Independent contextual access to tutorial steps | Must Have | Agreed | Any step can be opened without starting at the beginning |
| Solo setup guide | Must Have | Agreed | Follow official setup structure and page references |
| Eight-phase round guide | Must Have | Agreed | Each phase accessible independently |
| Searchable rules reference | Must Have | Agreed | Preserve official terminology and source references |
| Concise rule explanations | Must Have | Agreed | Separate explanation from official rule |
| Related-rule cross-links | Must Have | Agreed | Connect dependent mechanics and phases |
| Bookmarks / saved rules | Should Have | Proposed | Local-only persistence |
| Recently viewed rules | Should Have | Proposed | Local-only persistence |
| Difficulty guidance | Should Have | Proposed | Explain official options and first-game recommendations |
| Searchable card/component reference | Could Have | Proposed | Only if accurate source data and usage rights permit |
| PWA installation and offline access | Should Have | Proposed | Confirm deployment and caching during technical planning |

## Guided learning structure

1. Getting ready / choose Luminary and Profession
2. Starting Corruption and Growth
3. Enemy preparations and Shade selection
4. Setting up the world
5. Final setup and difficulty
6. First round: Staging
7. First round: Action Set
8. First round: Engagement
9. First round: Darkness
10. First round: Explore
11. First round: Attack
12. First round: Defend
13. First round: Refresh
14. What changes in later rounds / where to find more rules

This is a proposed navigation structure, not a replacement for official setup or rules. Tutorial examples must be labelled as examples and must not override general rules.

## Deferred future capabilities

| Feature | Status | Boundary |
|---|---|---|
| Resource / player-state tracking | Deferred | Physical board remains authoritative in initial release |
| Enemy and treachery tracking | Deferred | No duplicate tabletop state |
| Turn automation | Deferred | No automatic resolution of player decisions |
| Calculators | Deferred | Reassess only where a clear user problem exists |
| Campaign history | Deferred | Not required for first release |
| Twin Flames / cooperative mode | Deferred | Solo baseline first |
| Optional modules such as Side Quests and Blitz | Deferred | Add after core solo reference is validated |

## Design gate

All features must pass the checks in DESIGN_PRINCIPLES.md before development. All UI must follow DESIGN_SYSTEM.md.

## Source of truth and accuracy

- Official supplied rulebook and supporting documents are authoritative.
- Record printed page references for rules and setup instructions.
- Distinguish rules from tutorial advice, examples and app-authored explanations.
- Record ambiguity rather than silently resolving it.
- Validate every rule entry before marking it Implemented or Tested.

## Delivery stages

1. Foundation: design principles, design system, asset policy and backlog.
2. Content model: map rulebook sections, setup steps, phase references and source citations.
3. Content validation: verify entries against supplied PDFs.
4. UX design: screen flows and compact mobile interaction patterns.
5. Implementation: build agreed screens and content structure.
6. Testing: rule accuracy, iPhone usability, offline operation and regression checks.

No application feature implementation is authorised by this backlog alone; agree the specific feature and design before implementation.
