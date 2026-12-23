# Hyderabad Tycoon: project memory

Start here. This folder keeps everything we've decided and researched for the game, so any session can pick up
where the last one stopped. Claude: read this file at the start of every session, then open the files it points
to when you need them. Keep it up to date when things change.

Last updated: 23 December 2026.

## Where things stand

- **Step 1 is live:** an isometric map with roads, zones, money and bulldozing. All the art is simple shapes
  drawn in code. The owner found it too simple and wants it **nicer and more realistic, while staying cute and
  fun**.
- **Research is done:** 24 tycoon and city-builder games and 9 topics, gathered in December 2026. See
  [research/README.md](research/README.md) for the index and the biggest lessons. The notes are not
  fact-checked yet.
- **The owner's decisions so far** are in [decisions.md](decisions.md). The biggest one: the player is both the
  mayor and a business owner who gets rich.
- **The plan has started:** chapters 1 (Gameplay and goals) and 3 (The look) are written, reviewed by two critics
  and fact-checked. They're waiting for the owner's review, along with four decisions. See
  [plan/README.md](plan/README.md).

## Next steps

1. **The owner reviews chapters 1 and 3** and answers the decisions listed in [plan/README.md](plan/README.md).
2. **Finish the plan** (details in [plan/README.md](plan/README.md)):
   1. Write the other chapters the same way: 2 (Simulation and money), 4 (Characters), 5 (Controls and
      onboarding), 6 (Sound), 7 (Engine and tech) and 8 (The Hyderabad layer), then 9 (How to build it step by
      step), which needs all the others.
   2. Fact-check the 24 game notes.
   3. Join the chapters into one plan, `plan/PLAN.md`: what the game will look and feel like, every system, the
      tech, what we keep from step 1, and a roadmap where every step is playable and nicer than the last.
   4. Critique it from two sides, then fix it: does it match what the owner asked for, and can it be built and
      run smoothly on a cheap phone with free art?
   5. Check every fact the plan depends on (free-art licences, Phaser, browser saving rules, app-store rules and
      fees) against official sources.
3. **Start building,** one playable step at a time. The first step is chapter 3's art test ("step 0: the spike").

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
- [plan/chapter-workflow.js](plan/chapter-workflow.js): the script that wrote, reviewed and fact-checked chapters 1
  and 3, to reuse for the rest
