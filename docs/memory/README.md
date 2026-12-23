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
- **The plan is not written yet.** That's the next step.

## Next steps

1. **Write the plan** from the research and the decisions:
   1. Write one chapter for each part of the game (9 in all): gameplay and goals; simulation and money; the
      look; characters; controls and onboarding; sound; engine and tech; the Hyderabad layer; and how to build
      it step by step.
   2. Fact-check the 24 game notes.
   3. Write the plan: what the game will look and feel like, how it gets the nicer look, every system (money,
      transport, buildings, monsoon, eras, festivals, characters), the tech, what we keep from step 1, and a
      roadmap where every step is playable and nicer than the last.
   4. Critique it from two sides, then fix it: does it match what the owner asked for, and can it be built and
      run smoothly on a cheap phone with free art?
   5. Check every fact the plan depends on (free-art licences, Phaser, browser saving rules, app-store rules and
      fees) against official sources.
2. **Save the plan here** as `plan/PLAN.md`, with the chapters in `plan/chapters/`.
3. **Start building,** one playable step at a time, as pull requests the owner reviews and merges.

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
- `plan/`: the plan and its chapters, once written
