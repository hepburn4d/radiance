# Radiance Companion — Design Principles

**Status:** Agreed product direction  
**Applies to:** Every screen, feature, content change and visual asset.

These are product constraints, not optional styling suggestions. Every feature must fit them. If a feature cannot meet them, simplify or redesign it before implementation.

## Product purpose

The companion helps a solo player set up Radiance, learn the flow of play, understand rules and resolve questions quickly while the physical game remains on the table.

The physical game remains the source of game state. Resource and enemy tracking are outside the initial release, but may be considered in future.

## Core principles

1. **Low-text, glanceable UI.** Prefer concise labels, familiar symbols, diagrams and clear hierarchy. Show only what is needed for the current task.
2. **Minimal and intuitive.** Each screen has an obvious purpose and clear next action.
3. **Avoid content-heavy screen patterns.** Do not repeat a large title, subtitle, paragraph and button down a long page. Prefer focused steps, compact navigation and progressive disclosure.
4. **Minimise scrolling.** Fit primary tasks within the mobile viewport where practical. Break long processes into focused steps. Scrolling is acceptable for genuinely long reference content, not as the default interaction model.
5. **Use space deliberately.** Avoid oversized headings, excessive padding, redundant cards and nested scroll areas. Preserve enough breathing room for legibility and touch.
6. **Mobile and touch first.** Prioritise portrait iPhone use, readable type, one-handed reach where practical and mobile Safari.
7. **Lower-screen interaction.** Where possible, keep clicks and touch targets in the lower part of the UI, within comfortable thumb reach. Avoid making users repeatedly move between the top and bottom of the phone to navigate or complete a task.
8. **Reveal detail on demand.** Show the essential instruction first; offer explanations, examples, exceptions and citations when requested.
9. **Consistency everywhere.** Reuse shared colour, typography, spacing, icon, border, control and navigation tokens.
10. **Radiance identity, digital clarity.** Draw from the PDFs' parchment, violet, navy and gold visual language without copying printed page layouts wholesale.
11. **Accurate and traceable rules.** Official documentation is authoritative. Distinguish rules, app explanations, examples and unresolved ambiguities. Include printed page references.
12. **Progressive learning.** The first-game journey is guided and sequential, but every setup step and round phase is also independently accessible.
13. **Expand without clutter.** Future features must not compromise the simplicity of the initial release. Reserve sensible architecture, but do not show dead buttons or unfinished destinations.

## Screen and interaction rules

- One primary purpose per screen.
- One visually dominant primary action at a time.
- Use short action labels; avoid explanatory copy on buttons.
- When a control has a clear text label, the words are sufficient: decorative icons, dots, arrows or other symbols are optional and should be omitted unless they add necessary meaning. Do not add an icon merely to fill space.
- Avoid repeating information already obvious from context.
- Prefer compact persistent navigation over deep menu trees.
- Keep navigation and controls in consistent positions.
- Prefer bottom-positioned navigation and primary actions where practical, especially for frequent one-handed use.
- Avoid duplicate navigation actions on the same screen (for example, Home at both the top and bottom).
- Avoid top-positioned back controls when a consistent lower-screen navigation pattern can provide the same clear route without extra thumb travel.
- Use icons with labels when an icon alone may be ambiguous.
- Never rely on colour alone to communicate meaning.
- Avoid horizontal scrolling and nested scroll containers for ordinary content.
- Do not force users to complete the tutorial before accessing the rules.
- Provide a compact summary first, with full detail available on demand.

## Feature design gate

Before a feature is approved for implementation, answer:

- What real gameplay or learning problem does it solve?
- Can the primary screen be understood at a glance?
- Can any text, control, screen or navigation step be removed?
- Can the task be completed with fewer taps?
- Can scrolling be reduced?
- Does it reuse existing components?
- Is it comfortable on an iPhone in portrait?
- Are rules and source references accurate?
- Does it preserve the physical game as the source of game state?
- Does it introduce complexity before it is needed?

A feature should not enter development until these questions have satisfactory answers.

## Scope boundary

**Initial focus:** solo setup, first-game guidance, round and phase guidance, searchable rules, concise explanations, cross-references, bookmarks and recent references.

**Not in initial scope:** resource tracking, enemy/treachery tracking, automated turn management, campaign tracking and calculators. These are future possibilities, not commitments.

## Change control

Document and agree any exception before implementation. Update this document when a principle is deliberately changed.
