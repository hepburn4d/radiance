# Rule Content Map

**Status:** Working source map — pending review  
**Purpose:** Define the rulebook-backed content needed for the first-game guide and independent reference screens. This is a research and content-architecture document, not player-facing rules text.

## Source hierarchy and handling

1. **Radiance rulebook.pdf** is the authoritative source for rules. Page references below are the printed page numbers.
2. **Radiance turn example.pdf** is illustrative. It demonstrates one Justice / Wayfarer playthrough and explicitly presents a typical round with decisions that may be suboptimal to showcase mechanics. Use it to explain examples, not to replace general rules.
3. Where an example appears narrower or different from a general rule, retain the rulebook wording and label the example as an example.

## First-game setup

The rulebook introduces four main setup steps on p.12, then gives a separate final setup and difficulty section on p.21.

| App step | Rulebook coverage | Content to explain |
|---|---:|---|
| 1. Create your Luminary | pp.14–15 | Choose Luminary and Profession; arrange skill mats; seed skill cubes; unlock one starting skill; build the 12-card starting deck; draw 7 and place one as the initial Explore card; choose a Hobby profession and create its market; choose an unused profession for the permanent booster source deck. |
| 2. Starting Corruption and Growth | pp.16–17 | Place Corruption and Growth mats on Normal side; set Corruption, Distance, Threat and Resistance; set both Growth tracks and Light; explain the starting track benefits (4 Light production, hand size 6, Rest 2). |
| 3. Enemy preparations | pp.18–19 | Separate and shuffle Dusk and Doom decks; reveal enemies to create the initial Quest area with at least 3 Darkness; arrange Fast and Slow enemies; prepare Treachery deck and reveal the first active Treachery; choose a Shade. |
| 4. Set up the world | p.20 | Set aside Farhome; shuffle the remaining Location deck; place Farhome and the Ready New Location token; set up Beacon and Shade Influence mats; create the general token supply. |
| 5. Final setup and difficulty | p.21; difficulty detail begins p.70 | Explain the difficulty choice and its additional setup. The rulebook recommends Ember or Spark for a first game, with the stated starting XP and Companion strength for each. Companion setup is covered on p.76. |

**First-game recommendations stated in the rulebook**
- Luminary / Profession combinations: Courage / Wayfarer, Justice / Wayfarer, or Temperance / Scorchwright (p.14).
- Shade recommendation: Greed or Pride (p.19).
- Difficulty recommendation: Ember or Spark (p.21). Ember grants 6 XP and a 3-strength Companion; Spark grants 3 XP and a 2-strength Companion.
- These are recommendations, not mandatory rules.

**Content caution:** The setup text on pp.14–21 contains multiple component-placement instructions. The guide should keep the sequence clear, but avoid silently omitting a deck, mat, market, token supply, or initial card placement. The exact detailed difficulty adjustments must be sourced from p.70 onward before writing that screen.

## Round structure

The rulebook lists eight phases on pp.42–43. After Refresh, the next round begins at Staging unless the game has ended.

| Phase | Rulebook pages | Core purpose and verified content |
|---|---:|---|
| 1. Staging | pp.44–45 | Calculate Threat from the current Threat Track section plus Threat tokens on the current Location. Reveal enemies until their total Darkness meets or exceeds Threat. Reveal from Doom when 5 or more Darkness remain to reach Threat; otherwise reveal from Dusk. Fast enemies go to the front/right of the Quest area; Slow enemies go to the back/left. |
| 2. Action Set | pp.46–47 | Play exactly three cards from hand: Action, Attack and Booster. Pay the combined Light cost of those three cards. The existing Explore card is the fourth card in the Action Set; it is not paid for this round. Booster element determines active skills and can activate matching permanent boosters. |
| 3. Engagement | p.48 | Move the number of rightmost Quest-area enemies indicated by the Engagement value associated with current Light into the Player area. Resolve additional icons in the relevant Engagement section. |
| 4. Darkness | pp.50–53 | Calculate Explore Points (EP) from the Explore card, played Booster, matching permanent boosters and other effects. Allocate EP between covering Quest-area Darkness and exploring the Location. Uncovered Darkness becomes progress on the active Treachery. Resolve a completed Treachery and its consequences. |
| 5. Explore | pp.54–60 | Spend remaining EP as Location progress. If the Location is fully explored, gain its XP reward and travel immediately. Travel includes choosing a destination, resolving distance, arriving, and advancing Shade Influence. |
| 6. Attack | pp.61–62 | Calculate Attack Points (AP), then allocate them among enemies in the Player area. Apply matching defence, add wounds, defeat enemies when wounds reach HP, gain XP and resolve defeat effects. |
| 7. Defend | pp.63–64 | Resolve each remaining enemy attack separately. Optionally discard matching-type cards from hand and/or deck to reduce damage; take remaining damage as wounds. |
| 8. Refresh | pp.64–65 | Update Location; produce Light; optionally Rest (Physical and/or Photonic); discard and shift the Action Set; draw to current hand size; ready an exhausted Companion. Then begin the next Staging phase unless the game has ended or the Shade encounter begins. |

## Cross-cutting rules that need contextual access

These concepts are not separate round phases, but they affect several guide steps and should be linked from relevant screens rather than repeated in full.

| Topic | Rulebook pages | Likely links |
|---|---:|---|
| Quest area and Player area; enemy queue; Pull and Push | p.22 | Staging, Engagement, Darkness, Attack, Defend |
| Growth and XP spending; Ability Growth and Character Growth | pp.23–25 | Setup, Action Set, Refresh |
| Effects and timing; treachery effects and legacy effects | pp.26–31 | All phases where effects resolve; especially Darkness |
| Traits, Echo and skills | pp.32–35 | Action Set, Engagement, Darkness, Attack |
| Deck depletion and reshuffling | p.37 | Defend, Refresh |
| Winning and losing conditions | p.42 | Home / quick reference, setup, Action Set, Shade encounter |
| Travel and distance calculation | pp.55–60 | Explore |
| Shade encounter | p.66 | Later rounds / endgame reference |
| Difficulty adjustments | begins p.70 | Final setup |
| Companion setup | p.76 | Final setup, Refresh |

## Example-turn cross-reference

The turn example is a worked Justice / Wayfarer example, not a universal setup or fixed strategy.

| Example coverage | Example PDF page | Corresponding rulebook topic |
|---|---:|---|
| Initial setup walkthrough | pp.1–5 | Rulebook pp.14–21 |
| Staging and enemy reveals | pp.5–6 | Rulebook pp.44–45 |
| Selecting Action / Attack / Booster and paying Light | p.7 | Rulebook pp.46–47 |
| Engagement and using a skill | pp.8–9 | Rulebook p.48; skill rules pp.32–35 |
| EP calculation and allocation | pp.9–10 | Rulebook pp.50–53 |
| Exploring and beginning travel | pp.10–12 | Rulebook pp.54–60 |

The example's Staging sequence uses Dusk enemies for its particular low remaining Darkness values. The general Dusk / Doom threshold procedure on rulebook pp.44–45 must be used in the app's rules content.

## Known content boundaries and validation work

- Do not turn example-specific card names, values, choices, or outcomes into general rules.
- Do not compress the Darkness and Explore phases into one step: they are distinct phases, and Explore may be skipped when no EP remains.
- Do not describe travel as simply choosing a Location; distance, deferred Locations, terrain tokens, Threat / Resistance changes, arrival effects and Shade Influence are part of the rulebook procedure.
- The rulebook's p.70 difficulty adjustments and p.76 Companion setup need a closer pass before the Final Setup screen is drafted in detail.
- Later-round and Shade Encounter guidance needs a closer pass around p.66 before it is written.
- Optional modules (including Side Quests and Twin Flames) are outside the first solo reference scope unless separately agreed.

## Proposed content status

| Content area | Status |
|---|---|
| Setup sequence and first-game recommendations | Source mapped; detailed difficulty / Companion validation outstanding |
| Eight-phase round structure | Source mapped |
| Phase summaries and page references | Source mapped |
| Cross-cutting rules index | Initial mapping; detailed rule extraction outstanding |
| Worked example links | Source mapped through the travel example |
| Player-facing concise copy | Not started |
| App implementation | Not started; requires content and UX approval |


## Completed validation: difficulty, Companions and Shade encounter

The following sections were checked directly against the rulebook pages noted. This closes the specific validation gaps identified in the first pass.

### Pre-configured difficulty

The six settings are listed easiest to hardest on pp.70–72. For the first-game guide, present Ember and Spark as recommendations from p.21, while keeping the other settings available in the reference.

| Setting | Rating | Setup changes | Rulebook page |
|---|---:|---|---:|
| Ember | 5 | Both track mats Normal; 3-strength Companion; gain 6 XP at setup. | pp.70–71 |
| Spark | 7 | Both track mats Normal; 2-strength Companion; gain 3 XP at setup. | p.71 |
| Flame | 9 | Both track mats Normal; 1-strength Companion. | p.71 |
| Blaze | 10 | Both track mats Normal; no Companion. | p.71 |
| Radiant | 13 | Both track mats Hard; Shade Influence mat Hard; no Companion. | p.72 |
| High Radiance | 16 | Both track mats Hard; Shade Influence mat Hard; advance Corruption 1, Threat 1 and Resistance 5; no Companion. | p.72 |

The rulebook's p.13 calls Blaze the standard difficulty for the standard setup description, while p.21 recommends Ember or Spark for a first game. The guide should make this distinction explicit rather than implying Blaze is the first-game recommendation.

Custom difficulty is described on pp.73–75, starting from rating 10 and adjusting for selected options. It is not required for the initial guided first game and can be a separate reference item later. Note that playing with a Shadow requires a custom difficulty setting (p.70).

### Companion rules relevant to setup and the round guide

- During setup, place the chosen Companion basic side face up (p.76).
- Exhaust a ready Companion by rotating it 90 degrees right. It can be exhausted for one of the uses described on pp.76–77: add its Explore value to the Explore card during Action Set; make its own separate attack against one Player-area enemy during Attack; defend one enemy attack as the sole target during Defend; or use its exhaust ability if it has one.
- Companion attack points are not combined with the Luminary's attack points. A Companion defending an attack takes any damage remaining after its matching defence; reaching its HP defeats and removes it.
- Companion exhaust abilities can be used once per round. A Companion readies during Refresh. Passive abilities remain active while it is in play even when exhausted; destroy abilities can be used while exhausted. A Companion's flip condition moves it to its advanced side permanently, and it stays exhausted if it was exhausted when flipped (p.77).

### Shade encounter and victory

- The Shade card's reverse side identifies final locations, special reveal rules, victory conditions and corruption / completed-Treachery loss limits (p.66).
- By default, the Shade is revealed at the end of the next Staging Phase after travelling to a final location, unless its card specifies otherwise. In the reveal round, resolve the Shade Influence modifier before completing Staging (p.67).
- After the Shade Influence modifier and Staging, the Shade enters play as an enemy. To win, the player must defeat the Shade, explore the Final Location, and survive to the end of the round after both conditions have been completed (pp.67–68). The Shade and Final Location conditions do not have to be completed in the same turn or in a specific order.
- The Final Location is not left after being explored. Rotate it 90 degrees to exhaust it; no XP is gained. It can continue to receive progress, can become unexhausted if its required Explore Value rises above current progress, and its effects remain active while exhausted. It can continue to accumulate Threat tokens (p.69).

### Updated validation status

| Content area | Status |
|---|---|
| Setup sequence and first-game recommendations | Source mapped |
| Pre-configured difficulty settings | Validated against pp.70–72 |
| Companion setup and round uses | Validated against pp.76–77 |
| Eight-phase round structure | Source mapped |
| Phase summaries and page references | Source mapped |
| Cross-cutting rules index | Initial mapping; detailed extraction remains |
| Shade reveal, victory and Final Location | Validated against pp.66–69 |
| Worked example links | Source mapped through the travel example |
| Player-facing concise copy | Not started |
| App implementation | Not started; requires content and UX approval |
