# Radiance Companion — Screen-by-Screen UX Specification

**Status:** Proposed for review  
**Scope:** Initial solo, reference-first release. This specifies screen content and interactions; it is not application code.  
**Primary device:** iPhone portrait in mobile Safari.  
**Depends on:** DESIGN_PRINCIPLES.md, DESIGN_SYSTEM.md, WIREFRAMES.md, RULE_CONTENT_MAP.md and GUIDE_CONTENT_DRAFT.md.

## Product and navigation model

The app has three persistent destinations:

1. **Home** — starting point and fast routes to setup, phases and rules search.
2. **Guide** — the guided first-game journey. Every step is also independently accessible.
3. **Rules** — independent lookup by phase or topic, including search.

The physical game remains the source of game state. The app does not track pieces, resolve effects, advance turns or make choices for the player.

### Shared-content rule

There is one canonical content entry for each setup step, phase and contextual topic. Guide, Rules and search results open that same entry. Entry points may show a small context label (for example, “Your First Game”), but must not create separate copies of the rule text.

### Global shell

- Persistent bottom navigation: Home, Guide, Rules.
- Respect iPhone safe-area insets; bottom navigation must not cover content.
- A compact header shows the current section and a clear back destination.
- Use a single main scroll region. Avoid nested scroll containers.
- Preserve the current route when moving between Guide and Rules where practical; browser Back should behave predictably.
- No account, sign-in, server or network connection is required for core reference access.

## Screen specifications

### H01 — Home

**Purpose:** Get the player to a useful reference in one tap.

**Visible content, in order:**
1. Compact Radiance wordmark/title.
2. Primary entry: “Your First Game” with a short descriptor and “Start the guide” action.
3. Quick links: “Game setup”, “Eight round phases” and “Search rules”.
4. Persistent bottom navigation.

**Interactions:**
- “Start the guide” opens Guide overview at the top.
- “Game setup” opens the setup section of the Guide overview (or a setup index if one is introduced later; do not create a second copy).
- “Eight round phases” opens the phase index in Rules.
- “Search rules” opens the Rules search screen with the search field focused where the platform allows.

**Do not show:** player counters, game-state widgets, recent activity, bookmarks, empty feature tiles or promotional hero artwork.

### G01 — Guide overview

**Purpose:** Show the journey and allow direct access to any step.

**Visible content:**
- Compact header: “Your First Game”.
- Setup group: five setup steps.
- First Round group: eight phases, in official order.
- “Later rounds and the Shade encounter” reference link.
- Persistent bottom navigation.

**Interactions:**
- Any row opens its canonical content detail.
- Selecting a setup row opens that setup step.
- Selecting a phase opens that phase detail.
- “Later rounds and the Shade encounter” opens the relevant contextual reference.
- Previous/Next navigation inside a detail follows the guide sequence. The final setup step advances to Staging; Refresh advances to the later-round/endgame reference.
- Direct access is always allowed. There is no completion state, lock or required acknowledgement.

**Layout:** This is the one intentionally longer list screen. Keep rows compact, group headings clear and avoid explanatory paragraphs.

### D01 — Guide detail: setup step

**Purpose:** Help the player complete one setup task without reproducing the whole rulebook page.

**Shared structure:**
1. Back link to “All steps”; compact position label (for example, “Setup · 1 of 5”).
2. Short step title.
3. Main instruction and ordered actions.
4. First-game recommendation callout only where the rulebook explicitly gives one.
5. Optional disclosure for “More detail” or “Why this matters” only when it adds useful material not already visible.
6. Rulebook printed page reference.
7. Previous and Next controls.
8. Persistent bottom navigation.

**Interactions:**
- Previous/Next move through the setup sequence and then into Staging.
- “More detail” expands inline and is collapsed by default.
- Rulebook reference is a source label, not an external link.
- Related terms open contextual rule entries in Rules.

**Content rules:**
- Distinguish mandatory setup instructions from first-game recommendations.
- Preserve component names and the order of physical actions.
- Do not hide a required setup action inside a generic “More detail” disclosure.
- Do not imply the app has checked off or recorded physical setup.

### D02 — Guide detail: phase

**Purpose:** Answer “what do I do in this phase?” at a glance.

**Shared structure:**
1. Back link to “All steps”; compact position label (for example, “First round · Phase 1 of 8”).
2. Phase name and one-sentence purpose.
3. Short numbered sequence of actions.
4. A compact “Remember” or “Important” note only where a genuine rule or common failure point warrants it.
5. Expandable “Timing and exceptions” section where necessary.
6. Related rules links.
7. Rulebook printed page reference.
8. Previous and Next controls.
9. Persistent bottom navigation.

**Interactions:**
- Previous/Next follows the eight-phase order.
- Staging's Previous opens the final setup step.
- Refresh's Next opens “Later rounds and the Shade encounter”.
- Related-rule links open canonical topic entries.
- Expanded detail remains local to the current screen and never creates a second scroll pane.

**Content rules:**
- Keep the phase purpose and essential actions visible without expansion.
- Preserve distinctions between phases. In particular, Darkness allocates EP; Explore places the allocated EP as Location Progress and resolves exploration/travel.
- Do not convert examples into general rules.
- Explain card-specific effects only as reminders to follow the printed card text.

### R01 — Rules landing

**Purpose:** Independent lookup without entering the guide.

**Visible content:**
1. Compact “Rules” heading.
2. Search field.
3. “Round phases” list of eight phases.
4. “Key concepts” topic list, grouped compactly:
   - Areas of play and enemy movement.
   - Growth and XP.
   - Effects and timing.
   - Traits, Echo and skills.
   - Attachments.
   - Wounds, attacks and healing.
   - Deck depletion and reshuffling.
   - Treachery completion.
   - Winning, losing and Shade encounter.
   - Difficulty and Companion.
5. Persistent bottom navigation.

**Interactions:**
- Search opens results for the entered query.
- Phase rows open the same phase detail used by Guide.
- Topic rows open canonical topic details.
- Rules is available regardless of guide position.

**Layout:** Use compact list rows, not a card grid. Keep the search field near the top.

### R02 — Search results

**Purpose:** Find the right rule quickly using official terminology and common wording.

**Search behaviour proposed for the initial release:**
- Search locally across titles, official terms, aliases, concise summaries and rule text.
- Ignore case and match partial words/phrases.
- Rank exact title/term matches before summary/body matches.
- Show a short result title, one-line context and printed page reference.
- Group or label results by Phase, Setup or Topic where useful.
- Selecting a result opens the canonical detail entry.
- An empty query shows Rules landing suggestions rather than a blank error.
- No match shows a calm “No matching rules” message and suggests trying an official term; never invent an answer.

**Offline requirement:** Search must work without a network connection. Search data is bundled with the app.

**Not in scope:** natural-language AI answers, remote search services, analytics or tracking of queries.

### R03 — Rule detail / contextual topic

**Purpose:** Explain a rule concept independently and support links from phases.

**Shared structure:**
1. Back link to Rules or the originating screen.
2. Topic title using official terminology.
3. Concise definition or procedure.
4. Ordered steps or compact bullets where the rule itself has a sequence.
5. Related phases/topics.
6. Printed rulebook page reference.
7. Persistent bottom navigation.

**Interactions:**
- Related links open the same canonical detail entries.
- Browser Back returns to the originating detail or results.
- Where a topic has a complex procedure (for example, travel or Treachery completion), keep its essential sequence visible and use progressive disclosure only for edge cases.

**Content rules:**
- Distinguish official rules from app-authored explanation.
- Include exceptions only where they change how the player resolves the rule.
- Never infer a ruling when the source is silent or ambiguous; record the question for review.

### R04 — Quick reference: setup and round

These are compact index screens, not duplicated rule content.

- “Game setup” opens the five setup entries in order.
- “Eight round phases” opens the eight phase entries in order.
- Both use the same canonical entries as Guide.
- The user can jump directly to any entry.

### E01 — Later rounds and Shade encounter

**Purpose:** Explain what changes after the first round and how the game ends.

**Visible content:**
- Reminder that each new round begins with Staging after Refresh unless the game has ended or the Shade encounter begins.
- Shade reveal timing, with card-specific instructions taking precedence.
- Shade encounter and Final Location victory requirements.
- Immediate defeat conditions and links to the relevant rules.

**Source:** Rulebook pp.42, 65–69.

**Important:** The Shade card defines its own reveal rules, Final Locations, special conditions and loss limits. The app must tell the player to follow the selected Shade card; it must not present the default reveal timing as universal.

## Shared component behaviour

| Component | Behaviour |
|---|---|
| Bottom navigation | Three labelled destinations; persistent; current destination visibly selected. |
| Compact header | One title and one back destination; no repeated subtitle stack. |
| List row | Full-width touch target, concise title and optional one-line descriptor. |
| Guide progress label | Orientation only; not a completion tracker. |
| Previous / Next | Stable position; clear labels; disabled only at genuine sequence boundaries. |
| Disclosure | Inline expand/collapse, accessible state, collapsed by default. |
| Source reference | Printed page label; always visible, visually quiet. |
| Related rule link | Opens the canonical topic entry; back returns to origin. |
| Search field | Clear label, obvious clear action, keyboard-friendly and usable offline. |
| Callout | Reserved for first-game advice, important rule or source ambiguity; not decorative. |

## Content model requirements

Each content entry should be stored once with fields equivalent to:

- Stable identifier.
- Entry type: setup, phase, topic or endgame.
- Official title and optional aliases/search terms.
- Short purpose or definition.
- Main instruction content.
- Optional detail, timing, exceptions or examples.
- First-game advice (where sourced).
- Related entry identifiers.
- Printed rulebook page reference(s).
- Source document identifier.
- Content status: proposed, validated, approved.
- Optional ambiguity note.

The same entry data powers Guide, Rules and search. Presentation must not rewrite or fork the underlying rule text.

## Visual and accessibility requirements

- Follow DESIGN_SYSTEM.md working colour and typography tokens; verify contrast in the actual UI before release.
- Use parchment as the main surface, ink for body text, and restrained slate/violet/gold accents.
- Serif is reserved for short display headings; system sans-serif for interface and body copy.
- Minimum 44 × 44 CSS-pixel touch targets.
- Visible keyboard focus and pressed states.
- Semantic headings, buttons, links and disclosure controls.
- Do not rely on colour alone for status or meaning.
- Respect browser zoom, text scaling, reduced motion and iPhone safe areas.
- No horizontal scrolling or nested scroll regions.

## Offline and technical implications (planning only)

The proposed content/search model is compatible with a static GitHub Pages app:
- Bundle structured content and search index as local static files.
- Keep all essential CSS, JavaScript, fonts and icons local.
- A PWA service worker can cache the app shell and content for offline use; implementation details and cache-update behaviour require a separate technical design and testing.
- Do not add a backend or external search dependency for the initial reference experience.

This section describes feasibility, not an implementation decision or a claim that offline support already exists.

## Explicitly out of scope for the first release

- Player, resource, enemy, treachery or campaign state tracking.
- Automatic phase advancement or rule resolution.
- Calculators and random generators.
- Bookmarks, saved rules and recently viewed history (backlog status remains Proposed).
- Card database unless separately prioritised and source/rights reviewed.
- Twin Flames, Side Quests, Blitz and other optional modules.
- User accounts, cloud sync, analytics and remote AI answers.

## Open decisions before implementation

1. **Content density:** Is the proposed visible/expandable split right for setup and phase details, or should the main instruction be even shorter?
2. **Search scope:** Should search index all validated reference content from day one, or only setup, phases and the contextual topics linked from them?
3. **Offline/PWA:** Should offline installation be part of the first release acceptance criteria, or follow after the online static reference works?
4. **Visual assets:** Which supplied PDF logos/icons/artwork, if any, are approved for reuse? Rights and permitted use need to be clear before extracting assets into the public repository.

No application code is authorised by this specification. Each implementation feature still requires agreement on its behaviour and design.
