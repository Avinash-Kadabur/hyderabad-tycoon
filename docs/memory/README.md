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
- **The plan is written:** 9 chapters, each written, reviewed, fact-checked and checked against the others, and
  joined into one plan, [plan/PLAN.md](plan/PLAN.md) (about 13,000 words). Chapter 9 (How to build it step by
  step) is the build order. The owner made their two main decisions on 23 December 2026 and the two music
  decisions and chapter 9's two on 24 December 2026 (all in [decisions.md](decisions.md)). Fourteen smaller ones
  wait for the owner, each with a recommended default, and the plan's reviewers made some proposals that change
  nothing until the owner says yes. See [plan/README.md](plan/README.md).
- **Nothing new is built yet.** The game on the site is still step 1. Building starts with chapter 9's step 0.

## Next steps

1. **The owner reads [plan/PLAN.md](plan/PLAN.md)** and answers what it asks: the waiting defaults (step 0's
   first: how realistic the city looks, how tall landmarks are drawn, and whether to buy test phones), the
   "Please confirm" on hospitals and fire stations, and yes or no to each of the reviewers' proposals.
2. **Plan leftovers** (details in [plan/README.md](plan/README.md)). None of them blocks step 0:
   1. Bring chapters 3 and 4 in line with the lean version 1.0 the owner chose. Until then, the lean decision and
      chapter 9 win.
   2. Check the rest of the facts the chapters mark "not confirmed yet" (`PLAN.md`'s check covered the 48 the
      plan relies on most).
   3. Optional: fact-check the 24 game notes.
3. **Start building,** one playable step at a time, in chapter 9's order. The first is step 0, the spike: an art
   and phone test that decides the look.

## Starting on a new computer

The repo holds the whole project, including this memory, so nothing else needs copying.

1. Install [Git](https://git-scm.com/), the [GitHub CLI](https://cli.github.com/),
   [Node.js](https://nodejs.org/) (its LTS version), [Claude Code](https://claude.com/claude-code) and
   [Blender](https://www.blender.org/) (free; Claude's Blender scripts make the art from step 0).
2. In a terminal: `gh auth login`, then
   `gh repo clone Avinash-Kadabur/hyderabad-tycoon`, `cd hyderabad-tycoon`, `npm install`.
3. Check the game runs: `npm run dev`, then open the address it prints.
4. Start Claude Code in that folder (`claude`) and say: **"Read docs/memory/README.md and start step 0"**. To
   finish the plan's leftovers first, say: "Read docs/memory/README.md and finish the plan's leftovers".

## Working with the owner

- New to game development: explain things simply, plain picture first, and give at most two decisions at a
  time, each with a recommended default.
- Free tools and free assets only; ask before anything paid.
- Every step must be playable and work on a phone with one finger.
- End every reply with the exact next step for the owner.
- Ask before starting a big multi-agent run (a workflow), and say roughly how much of the usage limit it takes.
- No AI attribution lines in commits (no "Co-Authored-By: Claude"), and commit with GitHub's private noreply
  email address.
- The repo is public: keep personal details (email addresses, phone numbers, home addresses, private names,
  local folder paths) out of every file and commit message.
- No AI image, 3D, music, voice or sound generators. Claude's own Blender scripts and the music Claude writes as
  notes are fine (see [decisions.md](decisions.md)).
- The same rules are in the repo's [CLAUDE.md](../../CLAUDE.md).

## Files

- [../GAME_DESIGN.md](../GAME_DESIGN.md): the design and roadmap from step 1; [plan/PLAN.md](plan/PLAN.md) replaces its roadmap
- [decisions.md](decisions.md): what the owner has decided, and what the research proposes
- [research/README.md](research/README.md): index of the research and the biggest lessons
- `research/games/`: one file per game (24)
- `research/topics/`: one file per topic (9), including the Hyderabad content bank, money design and transport
- [plan/PLAN.md](plan/PLAN.md): the whole plan in one file, with the roadmap and every decision
- [plan/README.md](plan/README.md): the plan's status, its chapters and the decisions waiting for the owner
- `plan/chapters/`: one file per plan chapter (9), with the exact details
- [plan/chapter-workflow.js](plan/chapter-workflow.js): the script that writes, reviews, fact-checks and
  cross-checks chapters (this copy wrote chapters 4, 5 and 6), to reuse for new chapters
