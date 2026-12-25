# Hyderabad Tycoon

A cute, cozy city-builder set in Hyderabad. Step 1's design is in [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md); the full plan and
roadmap for what comes next are in [docs/memory/plan/PLAN.md](docs/memory/plan/PLAN.md).

## Project memory

Start every session by reading [docs/memory/README.md](docs/memory/README.md). It says where the project stands, what comes next, and where to find the owner's decisions and the research notes. Keep it up to date as things change.

## Commands

- `npm ci` (installs exactly what `package-lock.json` says; use `npm install` only to change dependencies), then `npm run dev`: play locally at the printed address. Add `?demo` to start with a small neighbourhood built.
- `npm test`: tests for the game rules (Vitest)
- `npm run typecheck`: TypeScript checks, for the whole game and again for `src/sim` alone (`tsconfig.sim.json`, no DOM)
- `npm run check:sim`: the folder rule: fails if a file in `src/sim` imports Phaser or uses `window` or other DOM globals
- `npm run check:licences`: lists each production dependency's licence and fails on anything outside MIT, ISC, BSD, Apache-2.0, 0BSD, CC0 and OFL
- `npm run check:terms`: fails if a word from `scripts/banned-terms.json` appears in `src/` or `index.html`
- `npm run check`: runs all of the above, plus tests
- `npm run build`: production build into `dist/`

GitHub Actions runs `npm ci`, the typecheck, tests, the three checks and the build on every push and pull request, and publishes `main` to
GitHub Pages: https://avinash-kadabur.github.io/hyderabad-tycoon/

## Code layout

- `src/sim/`: game rules in plain TypeScript, with no Phaser or DOM (checked by `npm run check:sim`). Everything
  here has unit tests. The step 2 engine is `state.ts`, `commands.ts`, `tick.ts`, `hash.ts`, `corridors.ts` and
  `water.ts`; `city.ts` is step 1's rules, still used by the default game.
- `src/host/`: the clock (pause, ×1 to ×3), undo and `simHost.ts`, which runs the rules for the screen.
- `src/save/`, `src/platform/lifecycle.ts`, `src/data/flags.ts`: saving (format 1, backup, premigration copy,
  quarantine), when to save, and feature flags.
- `src/engine2/`: plays the game on the step 2 engine behind `?engine=2` (add `&save` to keep the city).
- `src/render/`: isometric maths, the ghost preview and the art, which is drawn in code at start-up (no image
  files yet).
- `src/scenes/city/`: the Phaser scene, split into camera, gestures, effects and `pick()` for taps.
- `src/ui/`: the HTML top bar, toolbar, confirm bar, keys, messages and welcome card.
- `src/i18n/`: the string table (`en.ts`) and `t(key, vars?)`. Every user-facing word in code goes through `t()`;
  add the key to `en.ts` first.
- `src/audio/`: small sound effects made with the Web Audio API (no audio files), through one shared effects
  channel.
- `src/debug/`: step 0's test pages (`?perf`, `?stress`, `?memprobe`, `?saveprobe`, `?soundprobe`) and `?simprof`.
- `scripts/`: the check scripts and the smoke test (plain Node).

## Working rules

- Cute and fun first: use the pastel palette in `src/config.ts`, keep shapes rounded, and give every action a little animation and sound.
- Touch-first: every feature must work with one finger, and pinch-zoom must keep working.
- Keep it free: ask before adding any paid service or asset.
- Dependency versions are pinned exactly in `package.json`. `package-lock.json` is committed and `.npmrc` sets `save-exact=true`; Node is pinned in `.nvmrc`, which CI reads.
- Avinash is new to game development. Explain things simply, start with the plain picture, and give at most two decisions at a time, each with a recommended default.
- End every reply with the exact next step.
- Ask before starting a big multi-agent run (a workflow), and say roughly how much of the usage limit it takes.
- No AI attribution lines in commits (no "Co-Authored-By: Claude"); commit with GitHub's private noreply email address.
- The repo is public: keep personal details (email addresses, phone numbers, home addresses, private names, local folder paths) out of every file and commit message.
- No AI image, 3D, music, voice or sound generators. Claude's own Blender scripts and the music Claude writes as notes are fine.
