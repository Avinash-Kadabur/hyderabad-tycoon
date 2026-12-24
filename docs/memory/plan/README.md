# The game plan

The plan turns the research and the owner's decisions into a concrete design, one chapter at a time. Each
chapter is made the same way:

1. A writer drafts it from the research notes, the owner's decisions, the chapters already written and the
   step 1 code.
2. Reviewers read the draft:
   - an owner's advocate: does it match what the owner asked for, and is it easy to follow?
   - one or two specialist critics: a buildability critic (can a beginner working with Claude build it, and will
     it run on a cheap phone?), and for some chapters a Hyderabadi reviewer or a mobile UX designer.
   - a fact-checker: up to 30 checks against official sources.
3. A final writer fixes what they found and adds a "Checked facts" table and review notes.
4. A cross-check reads the new chapters against the ones already written. Its fixes are applied, and changes
   that a newer chapter makes to an older one are copied back, so the chapters agree.

The script that does this is [chapter-workflow.js](chapter-workflow.js), a Claude Code workflow. This copy
wrote chapters 4, 5 and 6. To write more chapters, replace the briefs in its `CHAPTERS` list (and the
lists of earlier chapters it hands to each writer) and run it with
`args: { repo: "<path to a local clone of this repo>", date: "<today's date>" }`.

## Chapters

Status on 24 December 2026: all 9 written, reviewed, fact-checked and checked against each other, and joined
into one plan, [PLAN.md](PLAN.md).

| # | Chapter | Status |
|---|---|---|
| 1 | [Gameplay and goals](chapters/01-gameplay-and-goals.md) | Written; main decision made |
| 2 | [Simulation and money](chapters/02-simulation-and-money.md) | Written |
| 3 | [The look](chapters/03-the-look.md) | Written; main decision made |
| 4 | [Characters](chapters/04-characters.md) | Written |
| 5 | [Controls and onboarding](chapters/05-controls-and-onboarding.md) | Written |
| 6 | [Sound](chapters/06-sound.md) | Written; music decisions made |
| 7 | [Engine and tech](chapters/07-engine-and-tech.md) | Written |
| 8 | [The Hyderabad layer](chapters/08-the-hyderabad-layer.md) | Written |
| 9 | [How to build it step by step](chapters/09-how-to-build-it.md) | Written; decisions made |

The chapters are long (about 9,000 to 16,500 words each, and chapter 6 about 21,500 since the music became
five styles). Each starts with the plain picture, and the exact details sit in subsections titled "For the
builder".

## The whole plan in one file

[PLAN.md](PLAN.md) (about 13,000 words) joins the nine chapters into one plan: the game in one page, how you
play, the money, the look, the controls and sound, the Hyderabad layer, the tech, the roadmap and every
decision. Two reviewers read it (an owner's advocate and a buildability critic), its 48 key facts were checked
against official sources, and the chapters were corrected where the checks found them wrong. When `PLAN.md` and
a chapter differ, the chapter wins for the exact details. Its section "Proposed by the reviews, waiting for
your OK" lists the reviewers' suggestions, which change nothing until the owner says yes.

## Decisions

Decided by the owner:

| Chapter | Question | Answer |
|---|---|---|
| 1 | How should eras (1591 to today) work? | **Decided on 23 December 2026:** a modern city with five history chapters |
| 3 | May Claude build the custom 3D models and landmarks by writing Blender scripts? | **Decided on 23 December 2026:** yes, and the owner reviews every picture |
| 6 | May Claude compose the music? | **Decided on 24 December 2026:** yes, as notes played with free (CC0) instrument recordings; the owner approves every piece by ear |
| 6 | How Hyderabadi should the music sound? | **Decided on 24 December 2026:** the game has 3 to 5 different types of music instead of one style. Chapter 6 now has five that take turns (Café, Folk, Heritage, Modern and Cosy), and players can pick one in Settings |
| 9 | How full should version 1.0 be? | **Decided on 24 December 2026:** lean; the owner and friends test 1.0, and their reviews shape what comes after |
| 9 | Should the game become phone apps, and when? | **Decided on 24 December 2026:** web only until the full game is released, then apps |

Decided by the owner on 25 December 2026, by accepting every recommended default (the chapters still show them
as recommendations):

| Chapter | Question | Answer (the recommended default) |
|---|---|---|
| 1 | How hands-on are your businesses? | Light: place, upgrade and pick a price level; more depth can come later |
| 3 | How realistic should the city look? | A detailed miniature; the owner picks from real test pictures in chapter 3's art test |
| 2 | The top tier (Mahanagar) needs 60,000 people, but the map holds only about 57,700. What now? | Lower Mahanagar to 50,000 people |
| 2 | How tight should the city budget feel from Town tier on? | Balanced: taxes about 1.3 times upkeep |
| 7 | Should we buy test phones? | Buy one cheap Android phone with 3 GB of memory (about ₹8,000 to ₹10,000 new, or ₹6,000 to ₹8,000 for an older or refurbished one; not confirmed yet) and borrow an older iPhone |
| 7 | What licence should the game's own code and art have? | All rights reserved for now (no licence file); the free kits keep their own licences |
| 8 | How do places of worship come into the game? | Five real ones that you choose to build, with the same cost and effect for each: protected, never earning money and never needed for a star |
| 8 | Who checks the Hyderabad content before it ships? | Two Hyderabadi reviewers the owner knows (ideally a Telugu speaker and a Dakhni or Urdu speaker, from more than one faith, with at least one woman) |
| 4 | What is the myna advisor called? | **Maina**, the bird's own name in Indian English, Hindi and Urdu, once the Hyderabadi reviewers agree |
| 4 | Should ordinary citizens wear faith-specific dress? | Everyday clothes for the first 8 looks. In step 12's people mini-spike (chapter 9), before the 8 looks are rendered, the reviewers compare two street scenes: everyday clothes only, and a mix where each person's name and look stay consistent and visible markers are rare |
| 5 | Should every build wait for a ✓ tap? | Yes, always; a switch in Settings can later let small strokes build as soon as you lift your finger |
| 5 | What happens when a phone is turned sideways? | A simple sideways layout from the first loop (one top row, the tools in a column on the right), the same one computers and tablets use |
| 9 | Hospitals and fire stations come after 1.0, in step 22, though they are part of must-have feature 3. Is that OK? | Yes, as chapter 9 plans; fires start only 6 game months after the fire station unlocks |
| 4 | Chapter 4's rooftop kite stays all year, a Sankranti sign that never goes away. What now? | Show it only in January, so no festival owns anything all year (chapter 8's rule) |
| 9 | May changes nobody can see, hear or touch (tests, tools, notes) go live once their checks pass, without the owner playing them first? | Yes, with a short note for the owner; chapter 7's "you play every change" then means every change you can see, hear or touch |

The plan's two reviewers made seven proposals (listed in [PLAN.md](PLAN.md)). On 25 December 2026 the owner
accepted six and turned down one: people and autos stay where chapter 9 puts them, not in step 4. The six are
now in chapter 9's steps.

Settled on 24 December 2026 by the plan's rule that the chapter owning a topic wins. The owner can reverse
either:

- **Lake edges:** a lake's monsoon edge takes only parks, the lake promenade and the immersion pond, never
  homes or other zones (chapter 2 owns the rules).
- **Lake festivals never harm a lake:** Ganesh immersion and Bathukamma never make a lake dirtier; their
  helpers (the immersion pond and the lake promenade) give a "sparkling lake" bonus instead (chapter 8 owns
  festivals and sensitivities). This replaces the first version of chapter 1's goal 10.

Smaller clashes between chapters 4, 5 and 6 were settled the same way: the Tips setting's choices and the
advisor's button follow chapter 5, the advisor's tune follows chapter 6, and the Sankranti traffic drop follows
chapter 4.

Settled by chapter 9 (its section 11):

- City buses come inside the first complete loop, at Town tier (its step 17).
- The Rain map arrives with the storm drain, in the May before the first monsoon at Village tier or above.
- The advisor's tune waits at least 45 real seconds between plays; budget-in-the-red and Great Rain warnings
  always play it, and with Tips Off plain warning cards play chapter 6's heads-up notes.

Left to later work:

- **How tall landmarks are drawn.** Chapter 3 draws landmarks bigger than life; chapter 8 draws the tallest at
  60 to 70% of their true height so they don't hide whole neighbourhoods. The art test (step 0) tries both,
  and the owner picks.

The decided ones are also recorded in [../decisions.md](../decisions.md).

## Still to do

1. Before each step, check again any of its facts still marked "Still not confirmed" (17 across the chapters,
   all searched on 25 December 2026 without a reliable source).
2. Fact-check the 24 game notes in [../research/games/](../research/games/). This is optional, because each
   chapter already checks the facts it relies on.

Done on 25 December 2026:

- Chapters 3 and 4 follow the lean version 1.0 (two palettes, one model plus add-on props for every business but
  the chai stall, 3 landmarks, city buses in step 17 and festival crowds in step 19).
- The six accepted review proposals are in chapter 9's steps, with chapters 5, 6 and 7 noting what follows. The
  whole game is now about 239 to 400 sessions, version 1.0 about 145 to 239, and the owner's time about 117 to
  175 hours.
- Every fact the chapters marked "not confirmed yet" was checked: about 30 confirmed, 8 corrected, and 17 still
  without a reliable source.

## Notes for the next chapters

- The clock (chapters 1 and 2): a game month is 60 seconds and a game year is 12 minutes. The simulation takes
  10 steps a second at normal speed, and a game day is 2 seconds.
- Pausing (chapters 1, 2 and 7): roads and city services work at once, even while paused; things with a build
  timer (growing zones, your businesses, stations and landmarks) wait as plots until the game runs.
- Homes have 4 levels, shops and offices 3, and factories 2 (chapters 1 and 2).
- History is a modern city with five history chapters (decided). History styles go only on landmarks and
  public buildings at first; era homes are a later extra.
- Claude builds the custom 3D models and landmarks with Blender scripts, and the owner reviews every picture
  (decided).
- Chapter 7 owns file and module names: follow its module table and its data files.
- Randomness (chapters 2 and 7): the rules use one seeded stream, `rngSim`. Looks never use it: looks that
  must survive a reload (such as lit windows) come from a hash of the city's seed and the tile, and short-lived
  effects (such as where an auto drives) may use plain randomness.
- Landmarks (chapter 8): every landmark and small heritage piece in chapter 8's list is protected and can't be
  bulldozed, flooded or shown as tired. The stadium is a city building, not a protected landmark.
- Chapter 8 owns festivals, language and sensitivities. All five festivals get the same boost, and no festival
  ever makes anything worse.
- Chapter 4 owns the characters and how the advisor behaves; chapter 5 owns the controls, the screen layout and
  the settings screen; chapter 6 owns sound and its cue names.
- The advisor is a common myna (name waiting; the default is Maina). Her round button ends the top bar's second
  row. She plays chapter 6's 3-note tune and never speaks words.
- Settings live in one `localStorage` key, `settings.v1`, as flat fields (chapter 5). Each city's save also
  carries a small `ui` record outside `State`, for the advisor's lines and the tutorial's progress (chapters 4,
  5 and 7).
- There are no emergency vehicles: fire, police and clinics work through their reach (chapters 2 and 4).
- Chapter 9 holds the build order: its steps merge every chapter's order of work.
- Facts marked "not confirmed yet" were all checked on 24 and 25 December 2026. The 17 left have no reliable
  source online yet; check them again before the step that needs them.

## Small open points

These are left for the step that needs them, or for the owner:

- About 11 of chapter 3's pictures have no step yet: 6 of the 8 trees, 3 of the 4 boulder piles (including the
  balancing rock), the dry-grass tile and the big garden. Chapter 3's seasons (summer gulmohars and dry grass,
  winter haze) have no step either.
- The whole game's art is roughly 230 to 520 hours in chapter 3 but 270 to 490 in chapter 9, and chapter 3 counts
  about 175 pictures in its first full version where chapter 9 counts about 320 for 1.0.
