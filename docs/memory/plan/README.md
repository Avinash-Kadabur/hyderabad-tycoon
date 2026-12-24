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

Status on 24 December 2026: 9 of 9 written. Chapter 9's cross-check against the other chapters isn't finished
yet.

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
| 9 | [How to build it step by step](chapters/09-how-to-build-it.md) | Written; cross-check not finished |

The chapters are long (about 8,500 to 14,000 words each, and chapter 6 about 20,000 since the music became
five styles). Each starts with the plain picture, and the exact details sit in subsections titled "For the
builder".

## Decisions

Decided by the owner:

| Chapter | Question | Answer |
|---|---|---|
| 1 | How should eras (1591 to today) work? | **Decided on 23 December 2026:** a modern city with five history chapters |
| 3 | May Claude build the custom 3D models and landmarks by writing Blender scripts? | **Decided on 23 December 2026:** yes, and the owner reviews every picture |
| 6 | May Claude compose the music? | **Decided on 24 December 2026:** yes, as notes played with free (CC0) instrument recordings; the owner approves every piece by ear |
| 6 | How Hyderabadi should the music sound? | **Decided on 24 December 2026:** the game has 3 to 5 different types of music instead of one style. Chapter 6 now has five that take turns (Café, Folk, Heritage, Modern and Cosy), and players can pick one in Settings |

Waiting for the owner. Until then, the plan uses the recommended default:

| Chapter | Question | Recommended default |
|---|---|---|
| 1 | How hands-on are your businesses? | Light: place, upgrade and pick a price level; more depth can come later |
| 3 | How realistic should the city look? | A detailed miniature; the owner picks from real test pictures in chapter 3's art test |
| 2 | The top tier (Mahanagar) needs 60,000 people, but the map holds only about 57,700. What now? | Lower Mahanagar to 50,000 people |
| 2 | How tight should the city budget feel from Town tier on? | Balanced: taxes about 1.3 times upkeep |
| 7 | Should we buy test phones? | Buy one cheap Android phone with 2 to 3 GB of memory (roughly ₹6,000 to 8,000, not confirmed) and borrow an older iPhone |
| 7 | What licence should the game's own code and art have? | All rights reserved for now (no licence file); the free kits keep their own licences |
| 8 | How do places of worship come into the game? | Five real ones that you choose to build, with the same cost and effect for each: protected, never earning money and never needed for a star |
| 8 | Who checks the Hyderabad content before it ships? | Two Hyderabadi reviewers the owner knows (ideally a Telugu speaker and a Dakhni or Urdu speaker, from more than one faith, with at least one woman) |
| 4 | What is the myna advisor called? | **Maina**, the bird's own name in Indian English, Hindi and Urdu, once the Hyderabadi reviewers agree |
| 4 | Should ordinary citizens wear faith-specific dress? | Everyday clothes for the first 8 looks. In chapter 3's art test, the reviewers then compare two street scenes: everyday clothes only, and a mix where each person's name and look stay consistent and visible markers are rare |
| 5 | Should every build wait for a ✓ tap? | Yes, always; a switch in Settings can later let small strokes build as soon as you lift your finger |
| 5 | What happens when a phone is turned sideways? | A simple sideways layout from the first loop (one top row, the tools in a column on the right), the same one computers and tablets use |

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

Left to later work:

- **City buses in the first complete loop.** Chapter 1 promises city buses at Town tier and a level-4 tower
  inside the first loop, but also says that loop has no transport lines. Chapter 9 decides; recommended: a
  simple city bus in the first loop.
- **How tall landmarks are drawn.** Chapter 3 draws landmarks bigger than life; chapter 8 draws the tallest at
  60 to 70% of their true height so they don't hide whole neighbourhoods. The art test (step 0) tries both,
  and the owner picks.

The decided ones are also recorded in [../decisions.md](../decisions.md).

## Still to do

1. Finish chapter 9's cross-check against chapters 1, 2, 7 and 8, apply the fixes from all four checks, and
   bring chapter 9's decisions to the owner.
2. Fact-check the 24 game notes in [../research/games/](../research/games/). This is optional, because each
   chapter already checks the facts it relies on.
3. Join the chapters into `PLAN.md`, critique it from two sides, fix it, and check every fact it relies on,
   including every fact the chapters mark "not confirmed yet".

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
- For chapter 9: the first complete loop ends at the mall and uses only the Mohalla, Village and Town tiers
  (chapter 1); chapter 2 tags every system "first loop" or "later"; chapter 3's art test (step 0) comes first;
  and the city-bus question above is chapter 9's to settle. Chapter 3's count for the first full version
  (about 200 pictures) doesn't yet include the highway, substation and borewell tank needed from minute one, or
  chapter 8's small pieces for the first loop: chapter 9 sets that count when it orders the art.
- Also for chapter 9: chapter 6's list of sound work and chapter 7's "When each piece arrives" table need
  merging into one order (with the music in five batches, each after the owner approves its pieces by ear), and chapter 4's `movers` page and chapter 5's icon sheet join chapter 3's art plan.
- Facts marked "not confirmed yet" in the chapters should be checked when the chapter that needs them is
  written, and all of them in the final check of `PLAN.md`.

## Small open points

The cross-checks of chapters 4, 5 and 6, and of the music rework, left these for chapter 9 or the final check
of `PLAN.md`:

- How long a day of light lasts. Chapters 4 and 6 assume one per game month (60 seconds), with night about a
  third of it; chapter 3 doesn't say. Chapter 6's night arrangement waits for the next section of the music
  (every 20 to 40 seconds), so it can lag a 20-second night; check it when the day length is settled.
- Chapter 5 shows the Rain map only from the first waterlogged street, but chapter 2 wants it for laying drains
  before the rain, so the first flood always comes as a surprise.
- Chapter 6's advisor tune plays on every card, which in the tutorial means every 30 to 60 seconds, so it may
  need a minimum gap. Chapter 6 also doesn't say whether plain warning cards play it when Tips is Off.
- Chapter 5's HTML icon sheet (one 1024² WebP picture) isn't counted in chapter 3's memory table yet.
- Folk's piece "Kite rooftops" recalls Sankranti's kite flyers all year. The Hyderabadi reviewers may prefer a
  title that no festival owns, so the five festivals stay equal (chapter 8).
