# Hyderabad Tycoon

A cute, cozy city-builder set in Hyderabad. Step 1's design is in [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md); the full plan and
roadmap for what comes next are in [docs/memory/plan/PLAN.md](docs/memory/plan/PLAN.md).

## Project memory

Start every session by reading [docs/memory/README.md](docs/memory/README.md). It says where the project stands, what comes next, and where to find the owner's decisions and the research notes. Keep it up to date as things change.

## Commands

- `npm install`, then `npm run dev`: play locally at the printed address. Add `?demo` to start with a small neighbourhood built.
- `npm test`: tests for the game rules (Vitest)
- `npm run typecheck`: TypeScript checks
- `npm run build`: production build into `dist/`

GitHub Actions runs the typecheck, tests and build on every push and pull request, and publishes `main` to
GitHub Pages: https://avinash-kadabur.github.io/hyderabad-tycoon/

## Code layout

- `src/sim/`: game rules in plain TypeScript, with no Phaser. Everything here has unit tests.
- `src/render/`: isometric maths and the art, which is drawn in code at start-up (no image files yet).
- `src/scenes/`: the Phaser scene. It draws the city and handles touch, mouse, zoom and effects.
- `src/ui/`: the HTML toolbar, money pill, messages and welcome card.
- `src/audio/`: small sound effects made with the Web Audio API (no audio files).

## Working rules

- Cute and fun first: use the pastel palette in `src/config.ts`, keep shapes rounded, and give every action a little animation and sound.
- Touch-first: every feature must work with one finger, and pinch-zoom must keep working.
- Keep it free: ask before adding any paid service or asset.
- Dependency versions are pinned exactly in `package.json`. There is no lockfile yet.
- Avinash is new to game development. Explain things simply, start with the plain picture, and give at most two decisions at a time, each with a recommended default.
- End every reply with the exact next step.
- Ask before starting a big multi-agent run (a workflow), and say roughly how much of the usage limit it takes.
- No AI attribution lines in commits (no "Co-Authored-By: Claude"); commit with GitHub's private noreply email address.
- The repo is public: keep personal details (email addresses, phone numbers, home addresses, private names, local folder paths) out of every file and commit message.
- No AI image, 3D, music, voice or sound generators. Claude's own Blender scripts and the music Claude writes as notes are fine.
