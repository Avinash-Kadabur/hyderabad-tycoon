# Hyderabad Tycoon: project memory

Start here. This folder keeps everything we've decided and researched for the game, so any session can pick up
where the last one stopped. Claude: read this file at the start of every session, then open the files it points
to when you need them. Keep it up to date when things change.

Last updated: 24 December 2026.

## Where things stand

- **Step 1 is live:** an isometric map with roads, zones, money and bulldozing. All the art is simple shapes
  drawn in code. The owner found it too simple and wants it **nicer and more realistic, while staying cute and
  fun**.
- **Research is done:** 24 tycoon and city-builder games and 9 topics, gathered in December 2026. See
  [research/README.md](research/README.md) for the index and the biggest lessons. The notes are not
  fact-checked yet.
- **The owner's decisions so far** are in [decisions.md](decisions.md). The biggest one: the player is both the
  mayor and a business owner who gets rich.
- **The plan is nearly written:** chapters 1 to 8 are written, reviewed, fact-checked and checked against each
  other. Only chapter 9 (How to build it step by step) is left. The owner made their two main decisions on 23
  December 2026 (in [decisions.md](decisions.md)). Thirteen smaller ones wait for the owner, each with a
  recommended default, and one, whether Claude may compose the music, needs the owner's answer before chapter 9.
  See [plan/README.md](plan/README.md).

## Next steps

1. **Finish the plan** (details in [plan/README.md](plan/README.md)):
   1. Write chapter 9 (How to build it step by step) the same way. It needs all the others, and the owner's
      answer to chapter 6's music question.
   2. Fact-check the 24 game notes (optional: each chapter already checks the facts it relies on).
   3. Join the chapters into one plan, `plan/PLAN.md`: what the game will look and feel like, every system, the
      tech, what we keep from step 1, and a roadmap where every step is playable and nicer than the last.
   4. Critique it from two sides, then fix it: does it match what the owner asked for, and can it be built and
      run smoothly on a cheap phone with free art?
   5. Check every fact the plan depends on (free-art licences, Phaser, browser saving rules, app-store rules and
      fees) against official sources.
2. **Start building,** one playable step at a time. The first step is chapter 3's art test ("step 0: the spike").

## Working with the owner

- New to game development: explain things simply, plain picture first, and give at most two decisions at a
  time, each with a recommended default.
- Free tools and free assets only; ask before anything paid.
- Every step must be playable and work on a phone with one finger.
- The same rules are in the repo's [CLAUDE.md](../../CLAUDE.md).

## Files

- [../GAME_DESIGN.md](../GAME_DESIGN.md): the design and roadmap from step 1; the new plan will replace its roadmap
- [decisions.md](decisions.md): what the owner has decided, and what the research proposes
- [research/README.md](research/README.md): index of the research and the biggest lessons
- `research/games/`: one file per game (24)
- `research/topics/`: one file per topic (9), including the Hyderabad content bank, money design and transport
- [plan/README.md](plan/README.md): the plan's status, its chapters and the decisions waiting for the owner
- `plan/chapters/`: one file per plan chapter, as they're written
- [plan/chapter-workflow.js](plan/chapter-workflow.js): the script that writes, reviews, fact-checks and
  cross-checks chapters (this copy wrote chapters 4, 5 and 6), to reuse for chapter 9
