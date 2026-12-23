# The game plan

The plan turns the research and the owner's decisions into a concrete design, one chapter at a time. Each
chapter is made the same way:

1. A writer drafts it from the research notes, the owner's decisions and the step 1 code.
2. Three reviewers read the draft:
   - an owner's advocate: does it match what the owner asked for, and is it easy to follow?
   - a buildability critic: can a beginner working with Claude build it, and will it run on a cheap phone?
   - a fact-checker: up to 30 checks against official sources.
3. A final writer fixes what they found and adds a "Checked facts" table and review notes.

The script that does this is [chapter-workflow.js](chapter-workflow.js), a Claude Code workflow. To write
more chapters, add their briefs to its `CHAPTERS` list and run it with
`args: { repo: "<path to a local clone of this repo>", date: "<today's date>" }`.

## Chapters

Status on 23 December 2026: 2 of 9 written.

| # | Chapter | Status |
|---|---|---|
| 1 | [Gameplay and goals](chapters/01-gameplay-and-goals.md) | Written; main decision made |
| 2 | Simulation and money | To do |
| 3 | [The look](chapters/03-the-look.md) | Written; main decision made |
| 4 | Characters | To do |
| 5 | Controls and onboarding | To do |
| 6 | Sound | To do |
| 7 | Engine and tech | To do |
| 8 | The Hyderabad layer | To do |
| 9 | How to build it step by step | To do, after all the others |

## Decisions

| Chapter | Question | Answer |
|---|---|---|
| 1 | How should eras (1591 to today) work? | **Decided on 23 December 2026:** a modern city with five history chapters |
| 3 | May Claude build the custom 3D models and landmarks by writing Blender scripts? | **Decided on 23 December 2026:** yes, and the owner reviews every picture |
| 1 | How hands-on are your businesses? | Not decided yet. Default: light (place, upgrade and pick a price level); more depth can come later |
| 3 | How realistic should the city look? | Not decided yet. The owner picks from real test pictures in chapter 3's art test; recommended: a detailed miniature |

The decided ones are also recorded in [../decisions.md](../decisions.md).

## Still to do

1. Write chapters 2, 4, 5, 6, 7 and 8, then chapter 9, which needs all the others.
2. Fact-check the 24 game notes in [../research/games/](../research/games/). This is optional, because each
   chapter already checks the facts it relies on.
3. Join the chapters into `PLAN.md`, critique it from two sides, fix it, and check every fact it relies on.

## Notes for the next chapters

- Chapter 1 sets one clock: a game month is 60 seconds and a game year is 12 minutes. Chapter 2 must restate
  every yearly rate (interest, how fast business values fall) for that clock.
- Homes have 4 levels; shops and offices have 3 (chapter 1). Chapter 3's art follows that.
- History is a modern city with five history chapters (decided). History styles go only on landmarks and
  public buildings at first; era homes are a later extra.
- Claude builds the custom 3D models and landmarks with Blender scripts, and the owner reviews every picture
  (decided).
- Left for chapter 7: the oldest iPhone we support, and whether to move from Phaser 4.2.1 to 4.3.0.
- Left for chapters 5 and 7: save export, and whether iPhone Safari deletes saved data after 7 days without a
  visit (not confirmed yet).
- Facts marked "not confirmed yet" in the chapters should be checked when the chapter that needs them is
  written.
