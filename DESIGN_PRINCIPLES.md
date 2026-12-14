# Radiance Companion — Design Principles

**Status:** Agreed product direction  
**Applies to:** Every screen, feature, content change and visual asset.

These are product constraints, not optional styling suggestions. Every feature must fit them. If a feature cannot meet them, simplify or redesign it before implementation.

## Product purpose

The companion helps a player set up Radiance, track the active game, navigate round phases, understand rules and resolve routine calculations while the physical board game remains on the table.

The physical game remains authoritative. The app records state entered by the player and provides rule-backed assistance. It does not make strategic decisions or silently resolve card-specific effects.

## Agreed interaction model: hybrid

The app combines three connected capabilities:

1. **Game tracker** — records player resources, enemies and shared world state.
2. **Phase assistant** — provides a guided view of the current phase and its relevant actions.
3. **Rules reference** — searchable, independently accessible rules and contextual explanations.

The phase is not the same thing as the current screen. A player may leave the phase assistant to update an enemy, adjust a resource or consult a rule, then return to the same phase. Navigation must not reset or silently advance the phase.

## Core principles

1. **Low-text, glanceable UI.** Prefer concise labels, familiar symbols, diagrams and clear hierarchy.
2. **Minimal and intuitive.** Each screen has an obvious purpose and clear next action.
3. **Avoid content-heavy screen patterns.** Prefer focused steps, compact navigation and progressive disclosure.
4. **Minimise scrolling.** Fit primary tasks within the mobile viewport where practical.
5. **Use space deliberately.** Avoid oversized headings, excessive padding, redundant cards and nested scroll areas.
6. **Mobile and touch first.** Prioritise portrait iPhone use, readable type, one-handed reach and mobile Safari.
7. **Lower-screen interaction.** Keep frequent controls in comfortable thumb reach where practical.
8. **Reveal detail on demand.** Show the essential value or instruction first; offer explanations, examples, exceptions and citations when requested.
9. **Consistency everywhere.** Reuse shared colour, typography, spacing, icon, border, control and navigation tokens.
10. **Radiance identity, digital clarity.** Draw from the PDFs' parchment, violet, navy and gold visual language without copying printed page layouts wholesale.
11. **Accurate and traceable rules.** Official documentation is authoritative. Distinguish rules, app explanations, examples and unresolved ambiguities. Include printed page references.
12. **Flexible phase guidance.** Make the current phase clear, but do not lock access to other screens or prevent correction of earlier entries.
13. **Visible state changes.** Make clear whether a value is player-entered, calculated, suggested or awaiting confirmation.
14. **Safe correction.** Include Undo Last Change in the MVP. Destructive or consequential changes should be clear and recoverable where practical.
15. **Offline resilience.** Core tracking and reference access should work offline after successful initial caching. Explain limitations honestly; browser storage can be evicted.
16. **Expand without clutter.** Reserve sensible architecture for future modes, but do not show dead buttons or unfinished destinations.

## Screen and interaction rules

- One primary purpose per screen and one dominant primary action.
- Use short action labels; avoid explanatory copy on buttons.
- Decorative icons are optional when a clear text label already exists.
- Avoid repeating information already obvious from context.
- Prefer compact persistent navigation over deep menu trees.
- Use icons with labels when an icon alone may be ambiguous.
- Never rely on colour alone to communicate meaning.
- Avoid horizontal scrolling and nested scroll containers for ordinary content.
- Do not force users to complete the tutorial before accessing tracking or rules.
- Use touch targets of at least 44 × 44 CSS pixels.
- Support text zoom, browser zoom, visible focus and reduced motion.
- Confirm before irreversible actions; provide Undo for ordinary state corrections.
- Never make an automatic phase transition silently.

## State and interaction rules

- Separate player-specific state from shared world state.
- Separate the current phase from the active screen/route.
- Persist state locally and make save status understandable without interrupting play.
- Keep a recoverable history sufficient to support Undo Last Change.
- Avoid independently editing derived values where they can be calculated from authoritative inputs; label genuine manual overrides.
- Expose calculation inputs and results so the player can verify them.
- Do not infer card-specific effects from generic data when physical card text controls the outcome.

## Feature design gate

Before approving a feature, ask: what gameplay problem does it solve; can the screen be understood at a glance; can taps, text or scrolling be reduced; does it reuse components; is it comfortable on iPhone portrait; are rules and references accurate; is state recoverable; and does it introduce unnecessary complexity?

## Scope boundary

**Initial focus:** solo setup, player and world tracking, enemy tracking, hybrid phase assistance, searchable rules, validated calculations, local save/resume, Undo and offline PWA use.

**Deferred:** Twin Flames, optional modules, campaign statistics, online multiplayer, cloud accounts, AI rules answers and broad card-database reproduction.

## Visual system

Follow `DESIGN_SYSTEM.md` for working colour, typography, spacing, layout and component guidance. Its sampled values remain provisional design tokens, not official brand specifications.

## Change control

Document and agree any exception before implementation. Update this document when a principle is deliberately changed.
