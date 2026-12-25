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
  decisions and chapter 9's two on 24 December 2026, and on 25 December 2026 accepted every smaller default and
  six of the plan reviewers' seven proposals (all in [decisions.md](decisions.md)). See
  [plan/README.md](plan/README.md).
- **Since then (25 December 2026):** the six accepted proposals are in chapter 9, so the whole game is now
  about 239 to 400 sessions and version 1.0 about 145 to 239; and every fact the chapters marked "not confirmed
  yet" has been checked (17 still have no reliable source online).
- **Step 0 has started (25 December 2026).** Version 0.1.1 adds step 0's code-only test pages: `?perf` (speed,
  memory and draw calls, with Copy results), `?quality=low|high`, `?stress`, `?memprobe` (add `&double` for the
  iPhone's 2× run), `?saveprobe` and `?soundprobe`. The game itself still looks like step 1. Still to do in step
  0: the Blender pictures (the art test and the three art-risk pictures), the picture pipeline test, and the exit
  tests on the two test phones, recorded in [../perf.md](../perf.md).
- **Step 2 has started (25 December 2026).** The new engine is built and tested underneath the game (the rules
  core in `src/sim`, the clock and undo in `src/host`, saving in `src/save`), and `?engine=2` plays step 1's game
  on it with ✓ to build, undo, the money and date pills, speeds and look mode (add `&save` to keep the city). The
  default game is unchanged until the owner has played `?engine=2` on both phones. Known gaps: the top bar is
  crowded on a 360-pixel-wide phone (the city budget pill is cut off); no "Remove last" button; Redo waits for
  step 5; the smoke test, `?simprof` and the hidden height map aren't built yet.

## Next steps

1. **Finish step 0,** the spike (its test pages are built), then keep building one playable step at a time, in
   chapter 9's order. Step 0 is an art and phone test that decides the look, now with the early art-risk test (one auto, one walking person and a
   quick Charminar). The owner's part: buy the cheap Android test phone, borrow an older iPhone, and pick the look
   and the landmark height from the test pictures.
2. **Finish step 2:** play `?engine=2` on both phones, fix the crowded top bar at 360 px, add the smoke test,
   `?simprof` and the hidden height map, then make the new engine the default as version 0.2.0.
3. **Before each step,** check again any of its facts still marked "Still not confirmed" (17 across the
   chapters).
4. **Optional:** fact-check the 24 game notes (see [plan/README.md](plan/README.md)).

## Starting on a new computer

The repo holds the whole project, including this memory, so nothing else needs copying.

1. Install [Git](https://git-scm.com/), the [GitHub CLI](https://cli.github.com/),
   [Node.js](https://nodejs.org/) (its LTS version), [Claude Code](https://claude.com/claude-code) and
   [Blender](https://www.blender.org/) (free; Claude's Blender scripts make the art from step 0).
2. In a terminal: `gh auth login`, then
   `gh repo clone Avinash-Kadabur/hyderabad-tycoon`, `cd hyderabad-tycoon`, `npm install`.
3. Check the game runs: `npm run dev`, then open the address it prints.
4. Start Claude Code in that folder (`claude`) and say: **"Read docs/memory/README.md and start step 0"**.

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
