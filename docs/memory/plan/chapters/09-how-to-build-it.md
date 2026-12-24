# Chapter 9: How to build it step by step

> Part of the game plan, chapter 9 of 9. Written 24 December 2026 by AI agents from the eight earlier chapters and the research notes, then reviewed by 4 critics and fact-checked against official sources. Status: draft for the owner to review.

This chapter turns chapters 1 to 8 into one ordered list of playable steps, from step 1 (live today) to the full game. For each step it says what gets built, what you can play at the end, how it is checked and roughly how long it takes. It replaces the roadmap in `GAME_DESIGN.md`.

**Your next step:** tell Claude whether you're happy to buy one cheap Android phone (section 14), borrow an older iPhone (an iPhone XR if you can), and start asking two Hyderabadis to be your reviewers. Claude can start step 0 on your own phone straight away.

Words used below:
- **Session:** about 3 hours of working with Claude (chapter 3's unit).
- **Spike:** a quick, rough test that answers one risky question before the real work starts.
- **Pull request (PR):** one proposed change. **CI** is the set of automatic checks every PR must pass before it joins the live game.
- **Flag:** a switch in the code that hides a half-built feature, so the live game stays playable.
- **Release:** the end of a step, when its flags are switched on and its version number goes live.
- **Migration:** code that upgrades an old save to a newer format. A **fixture** is a saved city kept as a test.
- **Fingerprint:** a short code computed from the whole city. Two runs with the same fingerprint behaved the same.
- **Pipeline:** the chain of tools that turns Blender models into game pictures.
- **Atlas page:** one big picture holding many small ones, which phones draw quickly. A **pass** is an automatic extra render of a model, such as its lit windows or its shadow.
- **Contact sheet:** one image showing many pictures side by side, for a quick review. From step 3 they open in the `?gallery` page on your phone.
- **Draw call:** one separate drawing job for the phone; fewer is faster.
- **Sting:** a musical signal of 1.5 to 5 seconds. A **sound bed** is a quiet background loop, such as birds.
- **Playtest:** someone plays while you watch, without helping.

## 1. The plain picture

After step 1 come 28 more steps and one test stage, in five phases. Each is playable and nicer than the last, and the live game keeps working the whole time.

- **Prove it (step 0).** About 10 test pictures, the three pictures hardest to make by script (an auto, a walking person and a quick first Charminar), a sound check and phone checks. You judge the new look on your own phone.
- **The first ten minutes (steps 2 to 7).** New foundations, the new look, a street that grows, water, safe saving, then Maina's tutorial. At the end, chapter 1's first ten minutes play as designed.
- **The first complete loop (steps 8 to 18, then the 1.0 test).** Village, music, the monsoon, people and traffic, the Charminar, festivals, Town and buses, up to "Crorepati" and the mall. This is version 1.0, with only the Mohalla, Village and Town tiers (chapter 1). Then comes **the 1.0 test**: you and your friends play the whole loop, small 1.0.x fixes follow, and steps 19 to 29 are re-planned.
- **The full game (steps 19 to 27).** The heritage city, photos and free-build, City tier, local trains, your trams and Metro, Big City, Cyberabad and Mahanagar.
- **The extras (steps 28 and 29).** Challenges, then Telugu and Hindi.

At the end of every step you play it on the cheap Android phone and the borrowed iPhone, look at the new pictures and listen to the new sounds on their test pages, and answer the questions the step raises.

**How long it takes.** About **239 to 400 sessions** in all: about 40% art, about 15% sound and music, and the rest code. Your own time comes on top: about 115 to 175 hours over the whole project (reviewing pictures, listening, playtests, talking to the reviewers), about 75 to 110 of them before 1.0 and 6 to 10 more in the 1.0 test.

| Milestone | Sessions | 1 session a week | 2 a week | 3 a week |
|---|---|---|---|---|
| The new look goes live (end of step 3) | 26–40 | 6–9 months | 3–5 months | 2–3 months |
| The first ten minutes (end of step 7) | 55–85 | 13–20 months | 6–10 months | 4–7 months |
| Version 1.0, the first complete loop (end of step 18) | 145–239 | 2¾–4½ years | 1½–2¼ years | 1–1½ years |
| Version 1.0 tested, the rest re-planned (end of the 1.0 test) | 148–246 | 2¾–4¾ years | 1½–2½ years | 1–1½ years |
| Everything (end of step 29) | 239–400 | 4½–7¾ years | 2¼–3¾ years | 1½–2½ years |

The full game is a multi-year hobby. **Version 1.0 is the real finish line;** everything after it is a bonus that can be reshaped. A session cut short by Claude's usage limits counts as half. The 1.0 test also waits a few weeks while your friends play; that time isn't in the sessions.

**What is uncertain:**
- Art: chapter 3's hours range is more than two to one, though repeated pictures may go faster once the pipeline exists.
- Music depends on your ear; a piece that needs two rounds of changes takes twice as long.
- Some steps wait on people: the reviewers, friends who record drum strokes, playtesters and translators.
- One memory surprise on the iPhone can cost a few sessions.

We estimate again three times: after step 3 (real art numbers, including step 0's art-risk hours), after step 8 (real system numbers) and in the 1.0 test (steps 19 to 29 re-planned). If the first two come out long, the cuts kept ready before 1.0 (section 16) are used. There are three go or no-go checkpoints, where the plan can be reshaped if the game isn't fun: after step 7's newcomer playtest, after step 8, and at the end of the 1.0 test.

## 2. Step 0: the spike (5 to 8 sessions, 0.1.1)

### What it proves

- **The look (chapter 3's art test):** about 10 rendered pictures: 3 grass tiles, a straight road and a crossroad (with the rotations `?demo` needs), a neem tree; a level-2 home in two palettes, the same home in the "soft toy" style, and the home lit from the left; a rough Charminar stand-in beside level-3 homes, at both landmark heights. They stay behind `?spike` and `?demo`, as chapter 3 says: next to step 1's 14 other drawn road pieces they would look patchy, so the live game keeps step 1's drawings until step 3.
- **The art risk (added 25 December 2026):** the three pictures hardest to make by script: one auto, one walking person (one body, one outfit, 2 directions) and a quick first Charminar, which can replace the rough stand-in above. They go through the pipeline test below and are seen on both test phones, and the hours each took go into `docs/perf.md` for step 3's re-estimate. About 1 to 2 art sessions. If step 0 runs long, this moves to the start of step 3, before the 77 pictures, and no later.
- **The pipeline, in miniature:** one model goes through a hand-run recolour and a separate shadow pass (chapter 3's shadow catcher: the Blender manual describes the option and its pass, and the spike tests our exact setup), gets packed into an atlas page and is drawn by the game. About half a session, and it takes the biggest unknown off step 3.
- **Sound on real phones (chapter 6's part (a)),** with step 1's own sounds: sound starts on the first real tap, the iPhone silent switch works, sound comes back after a call or Siri, a 24 kHz audio context works, and decoded sound memory is measured.
- **The technical risks (chapter 7):** a save made as you leave really reaches the phone's database on an iPhone (chapter 7's "riskiest piece of all"); step 1 is measured on both phones as the starting point; a memory probe holds the whole art budget's picture memory; and an early `?stress` page (the most things we will ever draw at once) runs simple "capsule" people inside about 3,000 sorted objects spread over 4 atlas pages, plus the sky layer's kites.
- **Smooth motion (added 25 December 2026):** each test phone's screen refresh rate is recorded, with how even the frames are. Cheap phones' screens often refresh faster than 60 times a second (the Redmi A5's at 120), and at 90 a 60 fps cap comes out uneven. `?demo` is also panned at the farthest zoom to look for shimmering detail. Step 3 then picks the frame rates.

### What you judge

Three questions: is it much nicer, is it still cute, does it feel like Hyderabad? Then four picks: the style (detailed miniature, recommended, or soft toy); the light (lower left or left); the palette, which the reviewers check for party colours if they've been found (otherwise before step 3's release); and how tall landmarks are drawn (section 11). You also see the auto, the walking person and the quick Charminar on both phones.

### The exit test

Numbers come from a published or preview build, never the development server (section 13). The cheap Android passes on Low, the iPhone on High. Pixel ratio is how sharply the phone draws.

| Check | Cheap Android, on Low | Oldest iPhone, on High | Kind |
|---|---|---|---|
| The look | – | – | **Must pass:** yes to the three questions |
| Save on leaving: switch apps, lock, swipe away | At most 2 s of play lost, 10 tries out of 10 each | The same | **Must pass** |
| Sound | Plays from the first tap; back after a call | The same, plus the silent switch both ways | **Must pass** (after chapter 6's fallbacks) |
| Memory probe, 10 minutes | Low's pages (about 22 MiB): the tab is never killed; High's for information | High's pages (about 76 MiB): Safari never reloads; a run at twice the pages records the headroom | **Must pass** at normal size |
| `?demo`: 60 s of panning and pinching | Median frame ≤ 33 ms, slowest 5% ≤ 50 ms, pixel ratio 1.5 | Median ≤ 20 ms, slowest 5% ≤ 33 ms (new), pixel ratio 2 | Measured; must be met by step 3's release |
| Early `?stress` | The same targets with Low's cap of 50 movers (150 for information); sort time and draw calls recorded | The same with High's 150 | Measured |
| Tap the link to the first frame | Timed on Wi-Fi and mobile data | The same | Measured; the target is set in step 3 with real pages |
| Comfort after 10 minutes of `?stress` | Comfortable to hold | The same | Measured |
| Frame pacing | Refresh rate and frame evenness in `?demo`; no shimmer when panning at the farthest zoom | The same | Measured; step 3 picks the frame rates |
| Art risk: the auto, the walker, the quick Charminar | Seen on the phone; hours recorded | The same | Measured; used in step 3's re-estimate |

### If it fails

- **The look:** chapter 3's two cheap rounds of palette and light, then the other style or light. Only then do we rethink the route with you: the cheapest fallback is route (d), better art drawn in code; real-time 3D (route b) is only for a rotating camera.
- **Speed:** if step 1 itself is slow on a phone, that phone sets our floor. If only new pictures are slow: the 0.5× pack and fewer props. If Low is still slow: 30 movers, fewer special vehicles and a minimum zoom of 0.4. If motion is uneven, a steady 30 comes before an uneven 50.
- **The art risk:** if the three pictures take much longer than chapter 3's hours, step 3's re-estimate uses the real hours, and the cuts kept ready before 1.0 (section 16) come closer.
- **Memory:** if Safari reloads, High plans for 3 pages by merging atlas groups (chapter 3), and phones reporting 2 GB or less still start on Low. If only the double run fails, we record the smaller headroom and keep the 3-page plan ready.
- **Sound:** chapter 6's fallbacks: a new audio context if `resume()` hangs; fewer decoded beds if 24 kHz fails.
- **Saving:** if more than 2 seconds are lost, the game also writes a small copy of the latest changes to `localStorage` (which writes at once) as you leave, and merges it at the next start. That would be an exception to chapter 7's rule that `localStorage` holds only settings, so chapter 7 would be updated to match.

### For the builder

- Spike PNGs load in a new `preload()` (`CityScene` has none), under `?spike` only. In `textures.ts`, `flat()` and `tall()` call `origins.set()` before `bake()` checks whether the key exists, so a loaded picture's anchor gets overwritten: set the PNG anchors after `createTextures()`, or make `flat()` and `tall()` return early for existing keys. (This corrects chapter 3's note.) Pin Blender in `art/BLENDER_VERSION`.
- Pipeline test: hand recolour, then `free-tex-packer-core` with trimming on, then Phaser, with a unit test that a trimmed frame's anchor lands where the untrimmed one did.
- Minimal `?perf`: fps and cap, the screen's refresh rate (estimated from frame timings), frame time (median, slowest 5%), draw calls, sprites, quality, pixel ratio, reported `deviceMemory`, and the JavaScript heap on its own line. Add `?quality=low|high`, shown in `?perf` and Copy results.
- `StressScene` (never saves): about 3,000 object sprites in one depth-sorted layer over 4 noise-filled filler pages (2048² High, 1024² Low), with Low passing at its own cap of 2,000 (3,000 for information, chapter 3); capsules at each quality's cap that change depth on entering a tile; one run at zoom 0.45 and one at 0.40, where walkers and vehicles still show (chapters 3 and 4); sort ms and draw calls recorded; the `SpriteGPULayer` sky with 80 kites on High and 24 on Low.
- Memory probe: noise-filled WebP pages at each quality's full budget (High: 4 × 2048², 1024² shadow, 1024² movers, 256² sky, the 1024² icon sheet; Low: 4 × 1024², 512² shadow, 512² movers, and the same 256² sky and full-size 1024² icon sheet, as in chapter 3's table and section 11), with one sprite from every page drawn every frame. Android: `adb shell dumpsys meminfo` for the Chrome renderer and GPU processes over USB. iPhone: add the 2× run.
- Save probe: a counter written to IndexedDB every second and on `pagehide` and `visibilitychange`; `?perf` shows the seconds lost. Sound probe: unlock on the first `pointerup`, `navigator.audioSession`, one 24 kHz `AudioContext`, handle `'interrupted'`. Record everything in `docs/perf.md` with device, browser, build, quality, pixel ratio and date. Version 0.1.1 adds only these test pages.

## 3. The steps at a glance

Sizes are sessions with Claude; "You" is your own time in hours. The plan uses the lean 1.0 you chose (decision 1); a full 1.0 would add about 10 to 20 sessions. The 1.0 test is a stage, not a numbered step, so later step numbers stay the same.

| Step | Name | Code | Art | Sound | Sessions | You | At the end, you… |
|---|---|---|---|---|---|---|---|
| 1 | Live today | – | – | – | – | – | – |
| 0 | The spike | 2–3 | 3–4 | 0–1 | 5–8 | 5–7 | judge the look and the three hardest pictures; pick style, light, palette, landmark height |
| 2 | Same game, new engine | 8–11 | – | 0–1 | 8–12 | 3–5 | play step 1's game with ✓, undo and saving |
| 3 | The new look | 4–7 | 8–12 | 1 | 13–20 | 5–8 | compare before and after; pick the art pack; approve pictures in the gallery |
| 4 | A street that lives | 6–8 | 1–2 | 2–3 | 9–13 | 4–6 | run your chai stall; keep, change or drop each music style |
| 5 | Water and the fix card | 5–7 | 3–5 | – | 8–12 | 3–4 | fix your first water problem |
| 6 | Day, night and safe saving | 4–7 | 1–2 | – | 5–9 | 3–4 | add the game to your Home Screen |
| 7 | Maina teaches | 5–7 | 2–3 | 0–1 | 7–11 | 6–8 | watch newcomers play; go or no-go |
| 8 | Village life | 5–8 | 3–6 | 0–1 | 8–15 | 4–6 | play to 25 minutes; go or no-go |
| 9 | The city sounds alive | 3–5 | – | 7–10 | 10–15 | 5–7 | approve the first music |
| 10 | Nicer streets | 2–3 | 4–8 | 0–1 | 6–12 | 3–5 | run a street down and back up |
| 11 | Monsoon and lakes | 4–6 | 1–3 | 1 | 6–10 | 3–4 | play one monsoon |
| 12 | People and traffic | 4–6 | 5–8 | 1 | 10–15 | 4–6 | pick people's height; approve their looks |
| 13 | The Charminar and the bridge | 3–5 | 7–13 | 1 | 11–19 | 5–7 | review the landmarks and cards |
| 14 | Pearls and palaces | 2–3 | 4–7 | 5–7 | 11–17 | 6–8 | approve Heritage and Folk |
| 15 | Five festivals | 3–5 | 3–5 | 3–4 | 9–14 | 5–7 | play a festival year |
| 16 | Town | 4–7 | 2–4 | 0–1 | 6–12 | 3–4 | take and repay a bond |
| 17 | City buses and the first towers | 4–6 | 2–4 | 0–1 | 6–11 | 3–4 | tap out a bus line |
| 18 | The Great Rain and Crorepati | 3–6 | 3–6 | 1–2 | 7–14 | 6–10 | play to the mall; **1.0** |
| 1.0 test | The 1.0 test | 3–5 | 0–1 | 0–1 | 3–7 | 6–10 | play the whole loop with friends; go or no-go; steps 19 to 29 re-planned |
| 19 | The heritage city | 3–5 | 8–13 | 1–2 | 12–20 | 5–8 | **share widely (1.1)** |
| 20 | Photos, free-build and offline | 5–8 | 1 | 0–1 | 6–10 | 3–4 | share a photo |
| 21 | Tombs and the High Court | 1–2 | 5–9 | – | 6–11 | 3–4 | review two landmarks |
| 22 | City tier and fires | 4–6 | 4–8 | 0–1 | 8–15 | 3–5 | play to about 4 hours |
| 23 | Local trains and history chapter 4 | 3–5 | 6–11 | 1–2 | 10–18 | 4–6 | ride the local trains |
| 24 | Your trams and the elevated Metro | 5–7 | 4–7 | 1 | 10–15 | 3–5 | open a Metro line |
| 25 | Big City: underground and flyovers | 4–6 | 2–4 | 0–1 | 6–11 | 2–4 | dig an underground section |
| 26 | Cyberabad | 3–5 | 6–11 | 3–4 | 12–20 | 4–6 | play to about 10 hours |
| 27 | Mahanagar | 3–4 | 4–7 | 5–7 | 12–18 | 4–6 | the full game |
| 28 | Challenges | 4–5 | 0–1 | 0–1 | 4–7 | 2–3 | try three challenges |
| 29 | Telugu and Hindi | 5–9 | – | – | 5–9 | 2–4 | the translators read every screen |
| | **Total** | **114–177** | **92–165** | **33–58** | **239–400** | **117–175** | |

Each step's subsection uses one template: goal, what's built, what's playable, checks, what you do, what the reviewers check, the main risk, the smallest version and notes for the builder.

## 4. The first ten minutes

### Step 2: Same game, new engine (8 to 12 sessions, 0.2.0)

**Goal:** step 1's game on new foundations: every build waits for ✓, undo works, and your city is still there tomorrow.

**First, chapter 5's controls spike** (1 to 2 sessions, before any panel): look mode, the ghost (a see-through preview of what you place) and ✓ for roads and zones, a second finger freezing the ghost, the back button, and the height budget at 360×640 and 375×550.

**Built:**
- **Rules:** the city as numbers in `State`; every action a command that previews its price before it applies; events; the fingerprint; the clock with pause, ×1, ×2 and ×3, and a calendar that waits for the first home.
- **The map's fixed parts, placed when a city is made:** the highway and its substation; the edge-to-edge rail corridor, kept free of building (plain drawn tracks for now); a band at the west edge where the Musi enters, kept free for history chapter 3's reservoirs; and the hidden height map, saved now and used from step 11. Because they are in the first save, no later step ever bulldozes a player's homes.
- **Saving:** autosave with save format 1, migrations, validation, a fixture test, one rolling backup, a `slot:premigration` copy taken before any migration (section 12) and quarantine (a broken save is set aside, never deleted), all in the first save PR. Saving stays behind a flag for everyone but you until 0.2.0.
- **Screens:** undo with its count and ring, and Redo; two wallet pills (the city budget, ₹10 lakh, and your Tijori, ₹50,000, your own money); the date pill, pause and speed, a basic tap card, toasts, keys 0 to 3. All text goes through string tables.
- **Sound:** step 1's sounds through one shared effects channel, unlocked on the first tap and paused when the game is hidden.

**Playable:** step 1's game with ✓, undo, Redo, speeds, the highway and saving.
**Checks:** run twice, same fingerprint; save and continue; the clock (600 ticks in 60 s ± 1 s); the folder rule; save fixtures; the smoke test (a robot browser plays a minute in CI); `check:licences`; the banned-terms scan (section 13).
**You:** play on both phones; check nothing builds without ✓; close the game mid-build and reopen it.
**Reviewers:** the words Tijori and Mohalla. Any word not yet ticked shows in plain English ("Your money").
**Main risk:** rewriting step 1's `City` class breaks something that worked; small PRs and the smoke test keep every merge playable.
**Smallest version:** `State`, commands, look mode, ✓, undo and saving; Redo can wait for step 5. Look mode and the fixed map parts can't wait: look mode is part of chapter 5's controls spike and replaces step 1's Move tool (section 15).
**For the builder:** tooling (lockfile, `.npmrc` with `save-exact=true`, `.nvmrc`, `npm ci`, `tsconfig.sim.json` and its scan); `Phaser.WEBGL`. `src/sim`: `state.ts`, `commands.ts`, `tick.ts`, `hash.ts`, `city.ts`, and a new `corridors.ts` that places the fixed parts from the seed with whole-number maths, leaving `generateTerrain` unchanged; `water.ts`'s `generateHeight` runs at creation. `src/host`: `clock.ts`, `simHost.ts`, `undo.ts`. `?simprof` (milliseconds per day slot, chapter 2), so the rules budget can be measured from the first step that adds rules. `src/data/flags.ts`, first holding saving's flag. `src/save`: `store.ts`, `saveFormat.ts` (`formatVersion: 1`), `migrations.ts`, `validate.ts`, one backup slot, `slot:premigration`, the quarantine store. `src/platform/lifecycle.ts`: `requestSave` at most every 2 s, `saveNow` on `pagehide` and when `visibilitychange` turns hidden. `src/i18n/en.ts` with `t()`. `src/scenes/city/` split into camera, gestures and effects; `src/ui` (`hud.ts`, `confirmBar.ts`, `toolbar.ts`, `layers.ts`, `el.ts`, `keys.ts`), `pick()` for taps, `src/render/ghost.ts`. Test scenes never save.

### Step 3: The new look (13 to 20 sessions, 0.3.0)

**Goal:** real pictures for everything step 2's game shows.

**Built:**
- **Engine:** the Phaser 4.3.x upgrade first, in its own PR, before any tint code (chapter 7; the 4-week wait has passed by then).
- **Pipeline:** the Blender scene, recolouring to one palette, the catalog, `palette.json` feeding the screen colours, hashed atlas pages, the manifest and a loading screen. Missing pictures fall back to step 1's drawings.
- **Pictures (about 77, plus about 40 passes):** 4 ground tiles, 16 lane-road pieces, 16 water and bank pieces, the neem, a coconut palm and a boulder pile, the level-1 home, kirana and small office (12), the highway (16), the substation (2), the rail kit (about 8: track, level crossings, rail bridge). The island gets its granite-and-earth edge. Until step 4, zoning shows a level-1 building at once, as step 1 does.
- **Phones:** the Low pack (0.5×), first start on Low for phones reporting 2 GB or less, the crash guard, pooled labels, the full `?stress`.
- **Sound tooling:** sound banks, `audio:pack`, credits, `check:credits`, the first `?sounds` page.
- **Easier art work (added 25 December 2026, 1 to 2 sessions):** every model stays a readable script, so Claude can change it later (kit models are placed and recoloured by script); Claude looks at its own renders and checks them against chapter 3's acceptance tests before you see them; and a `?gallery` page shows new pictures on your phone, at game size and close up, where you approve each one or ask for another go.
- **Smoother motion (added 25 December 2026, up to 1 session):** frame rates that suit each screen. The cap divides evenly into the screen's refresh rate (on a 90 Hz screen, for example, High's 60 becomes 45), and a steady 30 is preferred to an uneven 50. A pan at the farthest zoom checks for shimmering detail with the real pictures.

**Playable:** step 2's game, looking new.
**Checks:** chapter 3's acceptance tests; `check:art`, `check:size`; greyscale and colour-blindness; `?stress` on both phones meeting step 0's targets; even frame pacing and no shimmer when panning far out, on both phones; load time with real pages sets the load target; friends' `?stress` results over WhatsApp from now on.
**You:** compare `?demo` side by side (step 1 left, new look right); answer the three questions again; pick the High pack (0.5×, 0.75× or 1×); approve about 77 pictures in `?gallery` on your phone.
**Reviewers:** the palette and screen colours: no party-linked colour may dominate the screen, the wallet pills or the company pennant (chapter 8).
**Main risk:** art takes over; the re-estimate after this step uses its real numbers and step 0's art-risk hours.
**Smallest version:** one palette. The Low pack can't wait. `?gallery` can wait for step 4; contact sheets work until then.
**For the builder:** `PreloadScene`, `art:pack` (`free-tex-packer-core`, `sharp`), the ground, town, civic and shadow pages (trees and the substation are `civic` in chapter 3), `addArt()` with fallback, the depth key, 8×8 chunk culling. `MAX_ZOOM` becomes 1.5 (1.0 on Low). Blender scripts and the `.blend` scene live in the repo; the masters in `art/out` are rebuilt from them. `?gallery` reads the catalog and records your approval in it; the frame-rate choice lives in the game loop's cap (chapter 7).

### Step 4: A street that lives (9 to 13 sessions, 0.4.0)

**Goal:** homes and shops grow by themselves, two wallets fill at payday, and your first chai stall earns.

**Built:**
- **Rules:** demand bars; homes, shops and IT offices growing to level 1 with build timers; power carried by roads; payday with taxes and upkeep into the two wallets; the mayor's salary from the second payday, on a fixed 75% happiness until step 5; the "While you were away" card.
- **Your business:** the chai stall, Pauna Point, with its preview ("about ₹3,900 profit a month") and the budget, standard or premium choice (standard already picked; chapter 2's price levels), and your company pennant. **Pictures (about 7):** the stall's first look, the scaffold, the pennant, 1×1 construction.
- **Balance tools:** chapter 2's rough money model in code, `balance:csv` with a free spreadsheet, and the balance bot (a script that plays the same way every time and checks the money); its first-hour run checks every PR.
- **Alongside, chapter 6's music sketches** (part (b), 2 to 3 sessions): a 30-second sketch of each of the five styles, plus a Mohalla day scene and a monsoon scene with Café and with Cosy, and part (b)'s phone measurements in `docs/perf.md`: memory during a style switch and a Settings change, and with every style loaded at once on High (step 9), the decoding peak, the audio's CPU cost on the cheap Android with the Modern and Heritage sketches, a 6-second held bowed note, and whether the night changes feel calm. They don't touch the live game.

**Playable:** chapter 1's first three minutes: the first road, homes, the first payday (+₹4,200) and the stall.
**Checks:** the bot's first checks (section 13); run twice with growth on.
**You:** play to your first salary; listen to the sketches and say **keep**, **change** or **drop** for each style. At least three must pass; chapter 6 says what follows if one fails.
**Reviewers:** every sketch, Café's, Folk's and Heritage's first; Pauna Point and Imli Chai Company, with name searches.
**Main risk:** growth looks random; the demand bars and previews say why.
**Smallest version:** growth, power, payday and the stall; the away card can wait for step 6.
**For the builder:** `src/sim`: `economy.ts`, `demand.ts`, `growth.ts`, `networks.ts`, `calendar.ts`, `businesses.ts`, `offline.ts`; `src/data`: `balance.ts`, `zones.ts`, `businessDefs.ts`; `tools/balance-model.ts`; `src/sim/balance.test.ts` with `balance:short`.

### Step 5: Water and the fix card (8 to 12 sessions, 0.5.0)

**Goal:** homes need water and food nearby, upgrade when they get them, and one card says what to fix.

**Built:** lakeside and borewell tanks with a 3-month grace; Basics reach along roads and Food within 4 tiles in a straight line; happiness with its "why" parts; level-2 homes; basic parks with Leisure; goals 1 to 5; the tiffin centre (Idli Junction) and the ₹1 lakh "Chai chain!" moment. **Screens:** tabs and trays with icons, the fix card, the goals card, the Water map and the Needs map (chapter 5 turns it on with the business and park tools) with "why" tips, the business panel, and the simple sideways layout. **Pictures:** about 12 (two tanks, the level-2 home in two palettes, the tiffin centre, small parks) and the first icon sheet (about 30 icons and the coin).

**Playable:** chapter 1's first ten minutes, except Maina and history chapter 1's opening: water at 4:30, the first upgrade at 6:00, parks at 7:00, a second stall, ₹1 lakh at about 9:30.
**Checks:** coverage tests on small maps; a tip's parts add up to its value; the bot's ₹1 lakh check.
**You:** fix a water problem with **Show me** and **Fix**; play sideways.
**Reviewers:** Idli Junction and the tiffin centre.
**Main risk:** the fix card nags; it never stacks alerts and refreshes only at payday and mid-month (chapter 5).
**Smallest version:** the business panel and the sideways layout can wait for step 7. Parks can't: the tutorial reveals them at 7:00.
**For the builder:** `src/render/overlays.ts` (one 64×64 canvas texture per map), `src/data/overlays.ts`; chapter 3's see-through stubs (each building's picture cropped to one storey), which every map turns on, and its fade to about 35% for buildings in front of the cursor or the selected tile; the icon sheet comes from `art:pack`.

### Step 6: Day, night and safe saving (5 to 9 sessions, 0.6.0)

**Goal:** the city gets days and nights, and your city is safe on an iPhone.

**Built:** one day of light per game month (section 11), lit windows chosen from the city's own pattern (never the rules' random stream), the June drizzle; nights that never get too dark to play, and an **Always day** setting that keeps the light at day, which joins Settings in step 7 (added 25 December 2026, up to 1 session); and the rest of chapter 7's saving step: backups, Save a copy, Copy city code and Load a copy (2 MB import limit), `persist()`, the Home Screen card at ₹1 lakh with Bring my city, the one-tab lock, the 7-day reminder, up to 3 cities, the privacy page, Copy debug info, error capture, the manifest and icons, the HTTPS checklist. **Pictures:** night passes (automatic), the drizzle, the app icons.

**Playable:** step 5's game with nights, safe on a Home Screen.
**Checks:** draw calls at night (25 High, 15 Low); `?dusk` and `?rain`; the darkest night still easy to read on both phones; save fixtures, import limits, quarantine; the HTTPS checklist on the published site; an iPhone Home Screen test.
**You:** add the game to your Home Screen; move a city to another phone with a city code.
**Reviewers:** the Home Screen card's words.
**Main risk:** Safari deletes a city after 7 days without a visit; the Home Screen card and reminder answer it, and testers are told that earlier iPhone Safari cities aren't fully protected.
**Smallest version:** 3 cities and the reminder can wait; the Home Screen card can't.
**For the builder:** `slot:0` to `slot:2` and `slot:daily`, beside step 2's `slot:premigration` (section 12); Web Locks; `HYD1:` codes.

### Step 7: Maina teaches (7 to 11 sessions, 0.7.0)

**Goal:** chapter 1's first ten minutes play as designed, taught by Maina with small tasks.

**Built:**
- **Maina (chapter 4):** her speech card, map sprite, HTML picture (the copy that hops onto buttons and cards, as at 2:20 and 4:30) and rules; Tips (All, New things only, Off) and Hush; her 3-note tune, made in code, with its 45-second gap (section 11).
- **The tutorial (chapter 5):** every beat from 0:00 to 10:00, "I've played city games before", Skip lessons, the Tips window.
- **Bubbles and requests:** "Hau! Nice place.", "Nakko! No water in my tap." and the first-loop home bubbles; Words of the city collect as you see them, and tapping one shows its meaning.
- **Year 1's kites** in January on the sky layer, as plain kites with no festival name until all five festivals ship together.
- **History chapter 1 opens at ₹1 lakh:** its three cards, the City story book and the faded Charminar outline. Card pictures are marked stand-ins rendered from rough block models (the game's own art, never photos). Goal 8, the bridge, shows "coming in a later update"; the cards stay silent apart from the panel sound until step 9.
- **Also:** the first family, as four code-drawn capsules (chapter 4's stand-ins) who walk into the first home at 1:00 and stay near it, so Maina can hop beside them; their art comes with the other walkers in step 12. Settings (with step 6's Always day) and the menu; the lakes' default names (Hussain Sagar, Durgam Cheruvu, Mir Alam, Saroornagar) with renaming. **Pictures:** Maina's 20 (4 expressions, about 16 map frames), 3 kites, 3 stand-in cards, the outline.

**Playable:** chapter 1's first ten minutes, from the kites at 0:00 to "Saved." at 10:00.
**Checks:** tutorial tests (a step completes from the city's state and never goes backwards); the advisor's rules; bubble caps over 10,000 simulated seconds; production builds fail on any card with `checked: false` or fewer than 2 sources.
**You:** 3 to 5 people who have never played try the first ten minutes with nobody helping; `?perf` shows where they got stuck. **Go or no-go:** if the ten minutes aren't fun, we fix them before Village.
**Reviewers:** Maina's name and lines, every local word, the cards' facts, wording and stand-in pictures, the lake names. They also confirm the Telugu words, "Shabaash" and "Bhale" before this step ships; if they can't in time, Maina uses neither word, so the city doesn't speak only Dakhni.
**Main risk:** the tutorial teaches things that change later; every task reads the city's state, so later steps only add tasks.
**Smallest version:** Maina's card and the tutorial; her map sprite, the Tips window and Words of the city can wait for step 8.
**For the builder:** Maina's frames open chapter 4's `movers` page; the save's `ui` record holds her lines and the tutorial's progress.

## 5. The first complete loop

### Step 8: Village life (8 to 15 sessions, 0.8.0)

**Goal:** the Village tier, with services, taxes, the budget and colour maps.

**Built:** tiers (Village at 300 people; a tier is never lost); the school, clinic and police post serving along roads up to their capacity; main roads and the gas power station; level-3 homes; the tax sliders, the budget panel and personal loans from Patang Bank; the Irani café, Café Shirin, at ₹3 lakh; Maina's Village task. **Screens:** the colour-map button with the Power, Happiness and Services maps and the Needs map; "why" tips everywhere (Looks and Traffic join in steps 10 and 12). **The rough loop:** every business rung up to ₹1 crore exists as data with stand-in numbers behind flags, so the full bot checks the whole ladder from now on. **Pictures (about 38):** the three services, the power station, the main-road set, the level-3 home, the café, 2×2 construction.

**Playable:** to about 25 minutes.
**Checks:** coverage and capacity tests; the tax preview equals the next payday; the bot's Village checks.
**You:** play to 25 minutes. **Go or no-go,** and the second re-estimate.
**Reviewers:** Café Shirin and Patang Bank (name searches), the Village bubbles, the tax task.
**Main risk:** the budget feels punishing; chapter 2's balanced default (taxes about 1.3 times upkeep) only bites from Town.
**Smallest version:** the gas power station and loans can wait for step 10.

### Step 9: The city sounds alive (10 to 15 sessions, 0.9.0)

**Goal:** a living soundscape, and the music arrives.

**Built:** every interface cue; sound beds by zoom (wind, birds, water, bazaar); drizzle and rain beds; the chai stall's, tiffin centre's and café's sounds; the music engine (sequencer, director, instrument banks, voices) and the Music style setting (Mix, Café, Cosy). On High, every built style's instrument banks load once instead of being swapped at each style change; Low keeps swapping (added 25 December 2026, no extra sessions). **Music, batch 1 (about 11.5 minutes):** the main theme; Café's "Ek Pauna" and "Do Biscoot"; Cosy's "Hallu Hallu" and "Lake breeze"; the neutral card music, so history chapter 1's cards now have music; the goal, big and welcome-back stings.

**Playable:** the first 25 minutes, with sound and music.
**Checks:** `audio:render`, `check:audio`, the likeness test; the fatigue run at ×1 and ×3; decoded sound within its share, with every style loaded on High; both phones on the speaker and on earphones, silent switch both ways; the night-music test (section 11).
**You:** download the sound files Claude shortlists (about 20 recordings and 25 instrument notes, with a free Freesound account, plus the VSCO 2 CE download) and tick each in `?sounds` (chapter 6); then about 10 minutes per piece in `?sounds`: about 1.5 hours of listening.
**Reviewers:** both hear the Café pieces; one is enough for Cosy and the stings (chapter 6).
**Main risk:** the music sounds amateur; the sketches came first, and a piece that fails two rounds of changes is replaced.
**Smallest version:** the music engine, the theme, the card music, the stings and two pieces each for Café and Cosy, because chapter 6's tests need at least two pieces in every built style; the beds by zoom and the business sounds can wait for step 10.
**For the builder:** `audio/catalog.json` records your approval, the likeness check and the reviewers' tick; production builds refuse a piece with any missing.

### Step 10: Nicer streets (6 to 12 sessions, 0.10.0)

**Goal:** streets look tired or lovely depending on how you run them, and your businesses grow.

**Built:** pleasantness with chapter 3's tired, normal and lovely looks (feature 17) and the Looks map; shops and offices at level 2, plus their level-3 rules and looks (level 3 needs Transport, so it first shows once step 17's buses run; chapter 2); business upgrades (looks 2 and 3, chapter 2) and gifts with a customer preview; the biryani restaurant, Dum Dastarkhwan, at ₹10 lakh; made-up neighbourhood and street names ("-guda", "-pally", "-pet", "Imli X Roads"). **Pictures (about 38):** shop and office levels in two palettes, the chai stall's kiosk and small café (its cart came in step 4), the biryani restaurant, add-on props showing the other businesses' upgrades, decals for tired and lovely streets. **Sound:** the business-grows sting.

**Playable:** to about 1 hour.
**Checks:** the bot's ₹10 lakh checks; name and look spread tests.
**You:** approve the contact sheets; run a street down and back up.
**Reviewers:** Dum Dastarkhwan and the street names, with name searches.
**Main risk:** picture count; the lean 1.0 keeps one model per business except the chai stall.
**Smallest version:** decals and street names can wait for step 12. The biryani restaurant can't: without it the ladder has a gap of more than 45 minutes.
**For the builder:** chapter 4's proposed `placeNames.ts`.

### Step 11: Monsoon and lakes (6 to 10 sessions, 0.11.0)

**Goal:** the signature system: rain fills the lakes, low streets waterlog, drains fix them.

**Built:** the height map from step 2 with drainage blocks and hollows; rain by month (in year 1, lakes start at 70%, fall to about 45% in May, refill to about 95% by October); waterlogging from Village tier (floods only from Town); storm drains and outfalls; lake fill and cleanliness, with clean and murky looks; lake edges that take only parks and the promenade (the immersion pond joins in step 15). **Screens:** the Rain map and the storm drain together, in the May before the first Village-tier monsoon; the build preview warns "low ground". **Pictures (about 14):** outfall, puddles, the cracked lake bed, rain, paper boats, the promenade, the wetland park. Umbrellas wait for the walkers who carry them (step 12). **Sound:** rain beds, thunder, the street swish, summer gusts; the first-rain and sun-returns stings.

**Playable:** to about 1 hour, now with monsoons.
**Checks:** chapter 2's water tests (a hollow waterlogs at 100 mm, a drain prevents it, a protected test tile stays dry); the seed-1591 lake test.
**You:** play one monsoon.
**Reviewers:** monsoon bubbles ("Paani in my kitchen!") and Maina's rain lines, which never blame anyone.
**Main risk:** floods feel unfair; until Town they only waterlog streets, and no flood or waterlogging ever costs a level (chapter 2).
**Smallest version:** boats and gusts can wait. Lake cleanliness can't, even as just clean or murky: step 15's sparkling-lake bonus needs it.

### Step 12: People and traffic (10 to 15 sessions, 0.12.0)

**Goal:** little people and vehicles show where the city lives, works and shops.

**First, chapter 4's people mini-spike:** one body in one outfit walking in 2 directions (starting from step 0's walking person), at 0.22, 0.26 and 0.30 units beside a cottage, on the cheap Android. Before the 8 looks are rendered, the reviewers compare two street scenes: everyday clothes only, and chapter 4's option D (each person's look matches their name, and visible faith markers are rare).

**Built:** chapter 2's simple traffic count (flow fields: maps telling every road which way leads to jobs and shops), busy and jammed roads, the Traffic map; walkers in 8 looks with names that stay; customers walking into your businesses and chai drinkers with cups; the first family, kids playing cricket, builders at work; tap a person at zoom 0.9 or more; autos, scooters, cars, trucks and summer tankers, driving on the left, with queues on jammed tiles. We accept chapter 4's scooter, because two-wheelers are about 70% of the city's registered vehicles. **Pictures:** the `movers` page (1024² High, 512² Low) with about 200 frames, including the umbrella overlay for rain; 28 vehicle pictures; 8 citizen-card portraits, one per look, on the icon sheet; lane and main roads re-rendered with chapter 4's pavement strip. **Sound:** the traffic bed and vehicle sounds.

**Playable:** the same hour, full of life.
**Checks:** the determinism run with the people code called every tick; `?stress` at zoom 0.40 at each quality's cap; movers, sorting and bubbles under 1.5 ms a frame on the cheap Android on Low; chapter 4's mix test, so names and looks within 6 tiles of the Charminar match the whole city's (chapter 8's rule 3).
**You:** pick the height; approve one contact sheet per look.
**Reviewers:** names, looks and the clothes question.
**Main risk:** too many sprites for the cheap Android; step 0 measured the sort cost, and pools and culling handle it.
**Smallest version:** no tapping on people, so no portraits yet. The 8 looks stay, wheelchair included: chapter 4's minimum for the first loop.

### Step 13: The Charminar and the bridge (11 to 19 sessions, 0.13.0)

**Goal:** history chapter 1 completes: you bridge the Musi, build the Charminar for everyone, and tourists arrive.

**Built:** bridges with Purana Pul-style pieces (goal 8) and the chapter's stars; the Charminar from the bridge star and Golconda from the Charminar star (most players build it at about 2:20); real card pictures replace the stand-ins; the Old City style for public buildings; plaques; landmarks that take 1 to 2 game months to build; tourists (the Charminar brings 375 a month at 75% happiness); protected tiles with their respect test; the Landmarks tab and the gentle "This belongs to everyone. It stays." card; placement hints that glow where each landmark stands in real life. **Characters:** visitors with phones, pigeons on the square. **Pictures (about 15):** the two landmarks, 4 bridge pieces, about 6 Old City parts, 3 cards. **Sound:** Golconda's clap echo, pigeons.

**Playable:** to about 1 hour 15, with your first tourists.
**Checks:** the respect test; `?stress` with landmarks and no Safari reload; the landmarks page's fill.
**You:** review every render at the height you picked.
**Reviewers:** both landmarks, cards and plaques. **Facts checked first:** the Charminar, Golconda and bridge plaques, including Purana Pul's contested date.
**Main risk:** two landmarks at 6 to 12 hours each; the Charminar starts from step 0's quick first one, whose real hours come first.
**Smallest version:** the Charminar and the bridge; Golconda follows in step 14, its star hidden until then.

### Step 14: Pearls and palaces (11 to 17 sessions, 0.14.0)

**Goal:** history chapter 2 opens, and Heritage and Folk join the music together.

**Built:** history chapter 2 at Village tier, at least 15 game months after chapter 1, with 3 cards; Chowmahalla; the bangle and pearl bazaar; Nizam-era trims. Its first star unlocks the three places of worship, the Clock Tower and the Parade Ground, shown as "coming in a later update" until step 19. **Pictures (about 10)** and 3 cards. **Music, batch 2 (about 11 minutes):** Heritage's "Palace courtyard" and "Stone arches", Folk's first two pieces, the themes of history chapters 1 and 2, the chapter and landmark stings. Both styles join the Mix at once, so neither comes first.

**Before this step, from you:** friends record dholak and dappu-like strokes, with written consent and a credits line. Otherwise Folk uses chapter 6's fallback, code drums with Freesound CC0 hand drums, checked by ear and by the reviewers like any sample, so Heritage and Folk still ship together.
**Playable:** to about 1 hour 15, with the city's second chapter.
**Checks:** the card source gate; the likeness test; decoded sound within its share.
**You:** about 1.2 hours of listening.
**Reviewers:** both hear every Heritage and Folk piece and both themes; they approve each drum pattern as celebratory and compare it with teenmaar, so Folk stays apart from Bonalu (chapter 6); Folk's first piece gets its new title, "Terrace breeze", unless they pick another that no festival owns (section 8). **Facts checked first:** "The twin cities" needs a second source; the pearls and Laad Bazaar facts are confirmed (Checked facts), and the reviewers still check the card's wording.
**Main risk:** slow reviews; content waits behind its flag and work moves on.
**Smallest version:** Chowmahalla, two pieces each for Heritage and Folk (chapter 6's tests need two in every built style) and the two themes.
**Cuts kept ready** (section 16, used only if a re-estimate comes out long): Chowmahalla and the bangle bazaar move to 1.1, and Heritage and Folk start with one piece each.

### Step 15: Five festivals (9 to 14 sessions, 0.15.0)

**Goal:** all five festivals arrive together and equal, so the year has a rhythm.

**Built:** Sankranti, Bonalu, Ganesh immersion, Bathukamma and Ramzan nights, from year 2 (festivals that aren't featured wait for Village tier, as chapter 8 says), each with the same boost, the same two-month lead-up, 4 decorations, early and later featured goals sharing one reward, seasonal specials and a venue. Bonalu's "Old City streets" venue becomes a proper procession route, so both it and Ramzan nights (at the Charminar's square) have a recognisable place. Also: the immersion pond, the sparkling-lake bonus, small days with one shared kit (extras tied to a building not yet in the game fall back to the kit), Eid greetings, Maina's five equal openers, two bubbles each, the City awards every 5 game years, and the named Sankranti welcome. **Pictures (about 34):** 20 decorations, the pond, the small-day kit. **Music, batch 3 (about 4.5 minutes):** five festival pieces and five stings in five equal sound sets; the awards sting and drums. With the lean 1.0, crowds come in step 19 for all five at once; with the full 1.0, here.

**Playable:** to about 1 hour 15, with a festival every year.
**Checks:** one boost and one reward for all five; equal sound sets; nothing festive in year 1 but the kites; a playtest of minutes 15 to 25, where the Village task, the Rain map task and the first festival opener meet (Maina's tasks queue one at a time).
**You:** play a festival year; about 1 hour of listening.
**Reviewers:** every scene, decoration, food, piece and greeting; the woman reviewer leads on Bonalu and Bathukamma; the two Old City scenes are compared side by side.
**Main risk:** one festival seems more loved; the five ship together or not at all.
**Smallest version:** all five still; small days and the City awards wait for step 16.
**Cut kept ready** (section 16, used only if a re-estimate comes out long): one festival piece shared by all five festivals, each with its own sting.

### Step 16: Town (6 to 12 sessions, 0.16.0)

**Goal:** Town tier, with factories, bonds and real floods.
**Built:** Town at 2,000 people; factories (2 levels), their pollution and the Pollution map; wages ×1.25; city bonds (goal 12); floods; power station upgrades; the cinema, Chandni Talkies, at ₹25 lakh. History chapter 3 and the fire station show "coming in a later update". About 10 pictures; a factory clank and cinema sounds. A test city that jumps straight to Town, made from the balance bot's run and opened like the other test pages, so it never saves; it lets new pictures and later steps be seen without playing for 1 hour 30 (added 25 December 2026, up to 1 session).
**Playable:** to about 1 hour 30. **Checks:** flood tests; the bot reaches Town by 1 h 30.
**You:** take and repay a bond; confirm how tight the budget should feel (default: balanced).
**Reviewers:** Chandni Talkies (name search). **Main risk:** floods feel like punishment; two warnings come first, and the Rain map shows the fix.
**Smallest version:** bonds and upgrades can wait; floods can't, because the Great Rain needs them.

### Step 17: City buses and the first towers (6 to 11 sessions, 0.17.0)

**Goal:** a simple city bus lets homes reach level 4, so the first towers rise.
**Built:** the Transport need; the city's own buses (section 11): a depot, stops with local names, buses, and one line tapped out stop by stop; the auto stand; level-4 homes; buses only on real bus lines, and "Kaiku no bus?" with its request. About 12 pictures.
**Playable:** to about 2 hours 20. **Checks:** both ends of a trip must be near a stop; the bot tunes chapter 2's bus numbers (first guesses) and checks the first tower at about 2:20.
**You:** tap out a line on the phone; is it fiddly? **Reviewers:** "<your city> City Bus", its livery and the bubble.
**Main risk:** transport pulls in complexity: one mode, no route editing.
**Smallest version:** stops that give Transport within 4 tiles; line tapping waits for step 24.

### Step 18: The Great Rain and Crorepati (7 to 14 sessions, 1.0.0)

**Goal:** reach ₹1 crore and the mall, with history chapter 3 and the Great Rain. This is version 1.0.

**Built:** history chapter 3 at Town tier, with 3 cards (the Great Rain card plays only soft rain); the Great Rain in the first August at least 3 months later, after two warnings, with its "keep 3 out of 4 homes dry" star retryable and "No flooded homes" as a badge for any later monsoon; the twin reservoirs on the band kept free since step 2, and the tamarind tree; the chapter's theme in Cosy. The hotel, Hotel Musi View, at ₹50 lakh (needs one tourist landmark); the mall, Moti Galleria, at ₹1 crore (needs 50 level-3 homes); your company tower's first stage; endless goals. About 10 pictures and 3 cards. The full 3-hour bot with every chapter 2 check, then one tuning pass. A second test city that starts just before the Great Rain (added 25 December 2026, up to 1 session).

**Playable:** the first complete loop: about 2 hours 45 to the mall.
**Checks:** all of chapter 2's bot checks; every budget in section 13 within its 1.0 share.
**You:** play to the mall. 5 to 10 people play the first hour without help, including Hyderabadis of different languages and communities, asked one question: "Does this feel like our city, and is anything off?"
**Reviewers:** the cards, hotel and mall names. **Facts checked first:** the tamarind tree and dam plaques.
**Main risk:** the fortune ladder is off by an hour; the bot has watched its shape since step 8, and chapter 2's knobs fix it.
**Smallest version:** the hotel and mall; the Great Rain can follow in step 19.

### The 1.0 test (3 to 7 sessions, 1.0.x)

Added on 25 December 2026, from the reviews. It is a stage between steps 18 and 19, not a numbered step.

**Goal:** you and your friends play the whole first loop, Claude turns your notes into small fixes, and steps 19 to 29 are re-planned with what you learnt. It is the third go or no-go checkpoint, and it puts your lean-1.0 decision into the roadmap.

**Built:** small fixes from the notes, each released as 1.0.1, 1.0.2 and so on: wording, confusing moments, bugs, and balance moves with chapter 2's knobs. A fix bigger than about a session goes into the re-plan instead. Then one session re-plans steps 19 to 29 with the real numbers from steps 0 to 18: the third re-estimate.
**Playable:** 1.0, smoother.
**Checks:** every fix passes the usual checks; the full 3-hour bot after the last fix.
**You:** play the whole loop (about 2 hours 45) on both phones; ask a few friends to play it over a few weeks and send their notes on WhatsApp; sort the notes with Claude into fix now, re-plan or leave. **Go or no-go:** if the whole loop isn't fun, we reshape steps 19 to 29 before adding more.
**Reviewers:** any new or changed words in the fixes.
**Main risk:** the notes never stop; the stage ends when the fix list is empty or after about 7 sessions, and the rest goes into the re-plan.
**Smallest version:** you alone play the whole loop, then the re-plan.

## 6. The full game and the extras

Same template, more briefly. Each step is a release (1.1.0, 1.2.0 and so on).

**Step 19: The heritage city (12 to 20 sessions, 1.1.0).** *Goal:* everything history chapter 2's star promised, then share the game widely. *Built:* the Mecca Masjid, the Ujjaini Mahankali Temple and St. Mary's Basilica, together, each with the same price, effect and care (protected, never earning, never needed for a star); the Secunderabad Clock Tower and the Parade Ground, with Sankranti's later goal there; with the lean 1.0, crowds for all five festivals (24 on High and 8 on Low, 36 and 12 for the featured one) inside the walker caps. About 8 pictures and 180 crowd frames. *Checks:* chapter 8's worship tests (every place of worship has 0 tourists and the same cost and effect, and no goal needs one); the festival venue, crowd and sound-placement tests re-run with the real places of worship. *Reviewers:* every render and the five plaques (facts first); they listen to Bonalu at the temple and Ramzan nights beside the masjid and confirm that keeping festival sound 3 tiles away reads as respect, not silencing. *Risk:* three landmarks at once. *Smallest:* the five pieces; crowds can follow. The three are never split. If the cuts kept ready before 1.0 were used, Chowmahalla and the bangle bazaar come here too (section 16).

**Step 20: Photos, free-build and offline (6 to 10 sessions, 1.2.0).** *Built:* photo mode with frames and WhatsApp sharing (feature 19); free-build (feature 18); the service worker (a helper that keeps the game on the phone for offline play) with its kill switch; the security-policy tag; pinned GitHub Actions; the left-handed layout, the "only for big things" ✓ switch and swipe-down sheets (chapter 5); parakeets and egrets. *Checks:* "works in free-build" joins every release checklist; the kill switch is tested once. *You:* share a photo. *Reviewers:* frame texts ("Bonalu, Year 7") and the kite or jaali borders. *Risk:* a stale game; updates take over at the next start. *Smallest:* photos and offline.

**Step 21: Tombs and the High Court (6 to 11 sessions, 1.3.0).** The Qutb Shahi Tombs, the High Court (after the Great Rain) and the Osman-era stone style; about 8 pictures; renders and plaques reviewed, facts first. *Smallest:* the two landmarks.

**Step 22: City tier and fires (8 to 15 sessions, 1.4.0).** *Built:* City at 8,000; the hospital, college, sewage plant and trunk drains; separate crime and noise maps; wages ×1.5; fires and the fire station together. The station still unlocks at Town, so older cities get it at once, but fires start only after 6 game months of grace, with a Maina task ("Build a fire station") and a fix-card heads-up. The film studio, Rangmahal Studios, at ₹2.5 crore. About 12 pictures. *Playable:* to about 4 hours. *Checks:* the grace period on an old Town fixture. *Smallest:* City tier, the hospital and fires.

**Step 23: Local trains and history chapter 4 (10 to 18 sessions, 1.5.0).** *Built:* stations on the rail corridor (in the game, "Local trains"), with level crossings; history chapter 4's cards ("Joining India" in neutral wording); the Birla Mandir and the Buddha statue, together; the boat jetty; the chapter's theme (Café, checked against film songs); more citizen looks and their portraits for the tap cards, never on story cards. About 12 pictures and the other 32 portraits (the first 8 came in step 12). *Checks:* the bot tunes train numbers; venue tests for Diwali and Buddha Purnima. *Facts first:* 1956 and the statue's date. *Smallest:* trains and the two landmarks together.

**Step 24: Your trams and the elevated Metro (10 to 15 sessions, 1.6.0).** At ₹5 crore, trams or express buses; at ₹10 crore, the Metro rights: elevated lines tapped station by station, kept 2 tiles from heritage monuments; livery, fares and line editing; goals 18 and 19. About 34 pictures. *Checks:* a Metro cuts its corridor's jams by 30%; transport numbers retuned. *Reviewers:* your tram and line names. *Smallest:* trams and the Metro; express buses and line editing follow.

**Step 25: Big City: underground and flyovers (6 to 11 sessions, 1.7.0).** Big City at 25,000; underground sections and the underground view (a separate way of drawing the map); flyovers with ramps; the stadium. About 14 pictures. *Checks:* `?stress` in the underground view. History chapter 5 shows "coming in a later update". *Smallest:* the underground view.

**Step 26: Cyberabad (12 to 20 sessions, 1.8.0).** Airport stage 1 with planes; the tech park at ₹25 crore (Boulderbyte Systems); history chapter 5 ("A new state", neutral), the Cyber Quad, the cable bridge with its night lights, the glass style; New Year fireworks; **music batch 4** (about 5 minutes: Modern's two pieces and the chapter's theme). About 18 pictures. *Playable:* to about 10 hours. *Facts first:* the pharma wording. *Smallest:* the airport and history chapter 5.

**Step 27: Mahanagar (12 to 18 sessions, 1.9.0).** Mahanagar at 50,000 (chapter 2's default); the airport stake (₹50 crore for 40%), stage 2 and the international stage; the ring road; the ₹100 crore Lakeside Sky Garden; the tower's last stages; **music batch 5** (about 12 minutes: each style's third piece). About 20 pictures. This is the full game. *Smallest:* batch 5 can follow.

**Step 28: Challenges (4 to 7 sessions, 1.10.0).** The Challenge setting and 3 to 6 challenges written as data: rescue the city from a flood, halve traffic on the IT corridor, and a festival challenge that rotates fairly through all five or names none ("Host the year's featured festival with every visitor happy"). The reviewers approve every text.

**Step 29: Telugu and Hindi (5 to 9 sessions plus the translators' time, 1.11.0).** Claude drafts `te.ts` and `hi.ts`; a Telangana Telugu speaker and a Hindi speaker who knows Hyderabadi usage correct them, so the Dakhni words survive. Also the Telugu font, `?pseudo`, Maina's "how should I address you" setting, and a right-to-left layout check so Urdu can come later. It comes last so the text is translated once. If time runs short, Hindi follows Telugu: a scope cut, not a ranking.

**Not scheduled:** era homes (76 optional pictures, outside the totals); merged lots, where four level-3 homes in a square become one 2×2 tower (chapter 2's later rule); a second district; Urdu; a neighbourhood dargah, temple and church, which would arrive together under the same rules; phone apps (decision 2).

## 7. The 21 features, step by step

| # | Feature | First in step | Complete in step |
|---|---|---|---|
| 1 | Growth, demand bars, factories | 4 | 16 |
| 2 | Power and water by roads | 4 | 5 |
| 3 | Schools, hospitals, police, fire | 8 | 22 |
| 4 | Upgrades | 5 | 17 |
| 5 | Two wallets, loans, milestones | 2 | 16 (bonds); ladder to 27 |
| 6 | Goals | 5 | 27 |
| 7 | Colour maps, "why" tips, fix card | 5 | 16 |
| 8 | Undo, preview, autosave | 2 | 6 |
| 9 | Monsoon and lakes | 11 | 18 |
| 10 | Eras (history chapters) | 7 | 26 |
| 11 | Landmarks that do something | 13 | 26 |
| 12 | Festivals | 7 (kites) | 15 (crowds 19) |
| 13 | Autos, buses, MMTS, Metro | 12 | 24 |
| 14 | Thought bubbles | 7 | 15 |
| 15 | The advisor | 7 | 7 |
| 16 | Day and night, rain, sound, music | 6 | 9 (more music to 27) |
| 17 | Nicer the better you run it | 10 | 10 |
| 18 | Free-build | 20 | 20 |
| 19 | Photo mode | 20 | 20 |
| 20 | Challenges | 28 | 28 |
| 21 | Telugu and Hindi | 2 (string tables) | 29 |

Version 1.0 has every must-have except hospitals and fire stations (feature 3), which chapter 2 tags "later". We say so openly; they arrive in step 22.

## 8. One merged order, and where the chapters disagree

| Each chapter's order | Where it lands |
|---|---|
| Ch 3: art test, slice, then by what you see most | Step 0; step 3; then each step's own pictures (section 9) |
| Ch 7: the next step | Steps 2 and 4; the baseline and iPhone save test in step 0 |
| Ch 7: the saving step | Step 2 (format, migrations, validation, fixtures, one backup, quarantine) and step 6 (the rest) |
| Ch 7: the art step | Step 3 (4.3.x first, `PreloadScene`, hashed atlases, `check:art`, `check:size`, pooled labels); the tint in step 6 |
| Ch 7: before sharing widely | Smoke test, `check:licences`: step 2; crash guard: 3; privacy page, error capture, debug info, manifest: 6 |
| Ch 7: later | Service worker, security policy, pinned actions: 20; the bot from 4, growing; fonts: 29; a worker only if measured; Capacitor only after the full game is released (decision 2) |
| Ch 5: spike, next step, first loop, later | Spike and next step: 2 and 4. First loop: 5 (trays, fix card, goals, Water map, sideways layout), 6 (save screens), 7 (tutorial, settings, menu), 8 (budget panel, maps), 11 (Rain map), 13 (protected sites), 17 (bus lines). Later: 20, 24 (line editing), 25 (underground view), 28, 29 |
| Ch 5: what appears later | Village: 8 and 10; ₹3 lakh: 8; Rain map: 11; bridge goal: 13; Town: 16–17 (fire station 22); City: 22–23; ₹5 and ₹10 crore: 24; Big City: 25–26; ₹50 crore, Mahanagar: 27 |
| Ch 6: order of work | Part (a): 0. Tooling: 3. Sketches: 4. Batches: 9, 14, 15, 26, 27. With their systems: 10, 11, 18, 22–24. Recorded cheers and MIDI export: unscheduled; app audio only with apps |
| Ch 4: first loop and later | Maina (card, HTML picture and map sprite), bubbles, requests, kites, the first family as capsules: 7. People, vehicles and the first 8 portraits: 12. All five festivals' crowds together: 19 (or 15). City buses: 17. Birds: 20. Trains, the other portraits: 23. Trams, Metro: 24. Planes: 26 |
| Ch 2: first loop | Clock and maps: 2. Demand, growth, power, businesses, payday: 4. Water, happiness, fix card: 5. Services: 8. Lakes and waterlogging: 11. Traffic count: 12. Tourists: 13. Floods: 16. Plus city buses: 17 |
| Ch 1: "When we build it" | Section 7's table |
| Ch 8: content | History chapter 1: 7 and 13; chapter 2: 14; festivals: 15; chapter 3: 18; three places of worship with the Clock Tower and Parade Ground: 19; tombs and High Court: 21; chapter 4 with the Birla Mandir and Buddha statue together: 23; chapter 5: 26 |

**Where they disagree, and how we settled it:**
1. **City buses.** Chapter 2 tags buses "later"; chapter 1 has city buses at Town and a level-4 tower inside the first loop; chapter 5 tags lines "later" but lists "Tap out a bus line" at Town. Settled: one simple city bus in step 17 (section 11).
2. **What comes first.** Chapter 5's controls spike or chapter 3's art test? Step 0 first; the controls spike opens step 2, before any panel.
3. **Art or systems first.** Chapter 3 lets the slice come before growth; chapters 6 and 7 put the first simulation step first. Systems first, because the rewrite to `State` changes everything the drawing code reads, so the new drawing is written once; the new look follows at once in step 3.
4. **Chapter 7's separate saving step** is split: the safety pieces come with the first save (step 2), because autosave goes live then; the rest in step 6, where the Home Screen card meets ₹1 lakh.
5. **Fires.** Chapter 2 keeps them out of the first loop; chapters 1 and 5 open the fire station at Town. The station and fires arrive together in step 22, with a grace period; a station with no fires would do nothing.
6. **Storm drain and Rain map.** Chapter 2 opens the drain at minute 20 and wants drains before the rain; chapter 5 opens both at the first waterlogged street. Both arrive in the May before the first Village monsoon.
7. **The first ten minutes.** Chapter 1 ends them with history chapter 1's cards and the Charminar outline, but the Charminar and bridge are big art. The cards come in step 7 with marked stand-ins; the real pictures, bridge and landmarks in step 13. Chapter 6 already planned for cards before Heritage: they use the neutral card music.
8. **The clothes comparison** moves from chapter 3's art test (README) to step 12's people mini-spike, still before the 8 looks are rendered.
9. **One reviewer or two.** Chapter 8 says ship with one if only one is found; chapter 6 needs both for Café, Folk and Heritage pieces, festival pieces and history themes. Chapter 6 wins for those pieces, which stay as drafts behind flags; everything else can ship with one.
10. **Landmark heights:** chapter 3 bigger than life, chapter 8 the tallest at 60 to 70%. Settled in section 11.

### Changes this chapter makes to earlier chapters (you can reverse any)

| Change | Chapter | Why |
|---|---|---|
| **Proposed:** changes nobody can see (tests, tooling, notes, refactors with an unchanged fingerprint) merge on green checks, with a short note for you; you still play everything you can see, hear or touch first | 7 | Saves your time |
| Fires and the fire station arrive in step 22, with 6 game months of grace | 1, 2, 5 | Fair to cities already past Town |
| The storm drain and Rain map come before the first Village monsoon | 2, 5 | Drains before the floods |
| The clothes comparison moves to the people mini-spike | README, 4 | It needs people on screen |
| A `slot:premigration` copy before every migration; after a rollback, the newest save loads and the other waits under Load a copy | 7 | Nothing lost in a rollback |
| `formatVersion` changes once per release; between releases, `State` changes only by adding fields with deterministic defaults | 7 | One migration and one fixture per release, not per pull request |
| "Kite rooftops" becomes "Terrace breeze", unless the reviewers pick another title no festival owns; chapter 6's walk-through updated to match | 6 | No festival owns a piece |
| Night music switches at the next phrase, and keeps its day version at ×2 and ×3 | 6 | Nights last 20 seconds |
| History chapter 1's cards arrive before the Charminar, with marked stand-ins | 1, 8 | The first ten minutes end as designed |
| The rail corridor, reservoir band and height map are fixed when a city is made (`generateTerrain` unchanged) | 2, 8 | No later step bulldozes a city |
| 1.0 ships feature 3 without hospitals and fire stations | 1 | Chapter 2 tags them "later" |
| Simple city buses (one mode, no route editing) join the first loop in step 17 | 1, 2 | Level-4 homes need Transport, and buses come before the jams |
| The festival challenge rotates through all five festivals or names none, instead of "Host Bonalu with no unhappy visitors" | 1 | Festivals stay equal |
| Year 1's kites show no festival name until all five ship | 4, 8 | No festival arrives alone |
| The Sankranti-only muggulu animation is dropped, unless every festival gets a matching touch in the same step | 4 | Festivals stay equal |
| With the lean 1.0 (decision 1): two palettes, one model per business except the chai stall, festival crowds after 1.0 | 1, 3, 4 | Decided: lean (24 December 2026); chapters 3 and 4 still need updating to match |
| The XR sets the oldest-iPhone column; the phone budget is about ₹8,000 to ₹10,000; Play's fee is about ₹2,300 | README, 7 | Checked facts |
| Chapter 4's scooter joins the vehicles, so chapter 3 draws 10, not 9; two-wheelers are about 70% of registered vehicles, not three-quarters | 3, 4 | Checked facts; a street with no bikes wouldn't look like Hyderabad |
| Frame rates suit each screen: the cap divides evenly into the refresh rate (High's 60 becomes 45 on a 90 Hz screen, for example), and a steady 30 beats an uneven 50 | 3, 7 | Accepted from the reviews (25 December 2026): smoother on cheap phones |
| Nights never get too dark to play, and Settings gets **Always day** | 3, 5 | Accepted from the reviews (25 December 2026) |
| On High, every built style's instrument banks load once instead of being swapped | 6 | Accepted from the reviews (25 December 2026) |
| Every model stays a readable script; Claude checks its own renders first; `?gallery` approves pictures on the phone | 3 | Accepted from the reviews (25 December 2026): easier art work |
| The reviewers work in about six rounds before 1.0, with a backup reviewer named early | 8 | Accepted from the reviews (25 December 2026): fewer interruptions for them |

## 9. The art plan by step

Ordered by what you see most: ground, roads and homes first, then what the tutorial shows, then people and vehicles; seasonal and late things last.

| Step | Pictures | Base | Other | Art sessions |
|---|---|---|---|---|
| 0 | The spike, plus the art risk: an auto and a quick first Charminar | ~12 | pipeline test; one walker in 2 directions | 3–4 |
| 3 | Ground, lane roads, water, trees, level-1 buildings, highway, substation, rail kit | ~77 | ~40 passes | 8–12 |
| 4 | Chai stall, scaffold, pennant, 1×1 construction | ~7 | | 1–2 |
| 5 | Tanks, level-2 home, tiffin centre, parks | ~12 | icon sheet v1 (~30) | 3–5 |
| 6 | Drizzle, app icons | ~3 | night passes | 1–2 |
| 7 | Kites, the outline | ~4 | Maina's 20; 3 stand-in cards | 2–3 |
| 8 | Services, power station, main roads, level-3 home, café, 2×2 construction | ~38 | ~20 passes | 3–6 |
| 10 | Shop and office levels, chai stall looks, biryani, upgrade props, decals | ~38 | ~25 passes | 4–8 |
| 11 | Rain and water pieces, promenade, wetland park | ~14 | | 1–3 |
| 12 | Vehicles, pavement roads | ~28 | `movers` page, ~200 frames | 5–8 |
| 13 | Charminar, Golconda, bridges, Old City parts | ~15 | 3 cards, visitors | 7–13 |
| 14 | Chowmahalla, bazaar, trims | ~10 | 3 cards | 4–7 |
| 15 | Decorations, immersion pond, small-day kit | ~34 | | 3–5 |
| 16 | Factories, cinema, power upgrades | ~10 | | 2–4 |
| 17 | Level-4 home, bus set, auto stand | ~12 | | 2–4 |
| 18 | Hotel, mall, tower, dams, tamarind tree, 3×3 construction | ~10 | 3 cards | 3–6 |
| **To 1.0** | | **~320** | **~150 passes, ~220 frames, ~30 icons, 8 portraits, 12 cards** | **52–92 (about 155–275 h)** |
| 1.0 test | Fixes from your notes | – | | 0–1 |
| 19–27 | Places of worship, tombs, city services, trains, trams, Metro, airport, late landmarks | ~130 | ~180 crowd frames, ~32 portraits, ~30 icons | 40–72 |

- **Against chapter 3:** its "first full version" (about 200 pictures) covered step 1's content, the zone levels, the chai stall's three looks, services, a bus and an auto. The lean 1.0 needs about 320, because it adds the highway (16), the substation (2), the rail kit (about 8), the two tanks, chapter 8's small first-loop pieces (the immersion pond, two dams, the tamarind tree), the scooter (8), six more businesses, three landmarks, the bridges and the festivals.
- **The whole game** is about 450 base pictures plus about 60 icons and the 76 optional era homes: close to chapter 3's roughly 580. The full 1.0 adds about 40 (the third palette and the other businesses' second and third models).
- **Chapter 4's `movers` page** starts with Maina in step 7, fills in step 12 and takes the crowds in step 19 (or 15). **Chapter 5's icon sheet** starts in step 5 and grows with each step's tools.
- **How pictures are checked** (from step 3): Claude checks its own renders against chapter 3's acceptance tests first, then you approve them in `?gallery` on your phone. Every model stays a readable script, so a change is a script edit, not a redo.
- **Total art:** about 92 to 165 sessions, roughly 275 to 495 hours, inside chapters 3 and 4's combined range.

## 10. The sound and music plan by step

| Step | Sound | Music | Your listening |
|---|---|---|---|
| 0 | Phone checks (part (a)) | – | Does it play? |
| 2–3 | Step 1's sounds through the effects channel; tooling and `?sounds` | – | – |
| 4 | – | Part (b): five sketches, a day and a monsoon scene | About 1 hour: keep, change or drop |
| 7 | Maina's 3-note tune | – | Minutes |
| 9 | Every cue; beds by zoom; rain beds; chai, tiffin and café sounds | **Batch 1** (~11.5 min): theme, Café ×2, Cosy ×2, card music, 3 stings | About 1.5 hours |
| 10–13 | Biryani; rain, thunder, swish, gusts; traffic; clap echo, pigeons | Business-grows, first-rain and sun-returns stings | Minutes |
| 14 | – | **Batch 2** (~11 min): Heritage ×2, Folk ×2, two history themes, chapter and landmark stings | About 1.2 hours |
| 15 | Five equal festival sound sets | **Batch 3** (~4.5 min): five festival pieces and stings; awards sting and drums | About 1 hour |
| 16–18 | Factories, buses, cinema, hotel, mall, the Great Rain | History chapter 3's theme (Cosy) | Minutes |
| 22–24 | Trains, trams, Metro, studio, fares | History chapter 4's theme (Café) | Minutes |
| 25–26 | Underground, planes, fireworks | **Batch 4** (~5 min): Modern ×2, chapter 5's theme | About 30 minutes |
| 27 | – | **Batch 5** (~12 min): each style's third piece | About 1 hour |

- Each batch ships only after you approve every piece by ear, the likeness check is recorded and the reviewers have ticked it (chapter 6). About 46 minutes of music in all (chapter 6's total; the batch sizes above are rounded).
- **Writing time:** roughly one session per 2 minutes of finished music, including two rounds of changes (not measured yet; re-estimated after batch 1): about 23 of the sound sessions.
- **If a style is dropped at the sketches,** its pieces leave their batch (chapter 6's "If a style doesn't pass your ear"): without Folk, batch 2 is Heritage only; without Heritage, it is Folk only; without Café or Cosy, the next kept style in chapter 6's order (Folk, then Heritage) starts in batch 1 instead; and a dropped style's history themes are rewritten for Cosy, then Café, then Heritage, so history cards fall back to the neutral card music only while their style isn't built yet. At least three styles stay.
- **Loading** (from step 9): on High, every built style's instrument banks load once and stay; Low swaps them at each style change. Both stay inside the decoded-sound share (section 13).
- **If the cuts kept ready before 1.0 are used** (section 16): batch 2 has one piece each for Heritage and Folk, and batch 3 has one festival piece shared by all five festivals, each with its own sting. The rest is placed when steps 19 to 29 are re-planned.

## 11. Questions settled here

- **City buses in the first loop: yes, a simple one, in step 17.** The city's own depot (₹5 lakh), stops (₹20,000) and buses (₹12 lakh, 400 riders each), on one line tapped stop by stop, with chapter 2's numbers retuned by the bot; no other modes, no route editing. Why: level-4 homes need Transport, chapter 1's first tower comes at 2:20, and chapter 1's rule is "buses before the jams". Arriving near the end of the loop, after the core is proven, it respects chapter 2's warning against early transport.
- **How tall landmarks are drawn:** plan with chapter 8's rule (the tallest at 60 to 70% of true height, always taller than level-3 homes, bigger than life in footprint). Step 0 shows both; one constant switches it. Why: a full-height Charminar would hide whole streets.
- **How long a day of light lasts: one game month** (60 s at ×1), dawn at payday, night from 10 p.m. to 6 a.m. (about 20 s at ×1, exactly 10 s at ×2). Festival months keep chapter 4's long evening. Why: paydays and festivals are monthly, and chapters 4 and 6 assume it. **Night music** switches at the next phrase boundary instead of waiting for the next section (every 20 to 40 seconds), which could miss a 20-second night; at ×2 and ×3 it keeps its day version, and ambience keeps chapter 6's 10-second hold. A test checks that at ×1 the night version plays in at least one of every two nights, and never at ×2 or ×3. Nights never get too dark to play, and an **Always day** setting keeps the light at day (step 6, added 25 December 2026).
- **Frame rates suit each screen** (added 25 December 2026): the cap divides evenly into the screen's refresh rate, so a 90 Hz screen doesn't get an uneven 60, and a steady 30 beats an uneven 50. Step 0 measures, step 3 builds it, and every release checks it (section 13). Why: uneven frames look jerkier than fewer even ones.
- **The Rain map** arrives with the storm drain in the May before the first monsoon at Village tier or above (at once if Village is reached during one). Maina: "The monsoon is coming. The Rain map shows where water will stand." Her tasks queue one at a time, at least one game month apart. Why: drains before the floods; a first waterlogged street can still happen, but not as a pure surprise.
- **The advisor's tune** waits at least 45 real seconds between plays; a card inside the gap opens with the panel sound only, so about every other tutorial card plays it. Budget-in-the-red and Great Rain warnings always play it. With Tips Off, plain warning cards play chapter 6's heads-up notes, because the tune means "Maina is here". Built in step 7.
- **The December year-end card:** the panel sound only, no sting; the current piece carries on. It comes every 12 minutes; the City awards get the big moment every 5 years.
- **The icon sheet in chapter 3's memory table:** one 1024² sheet, counted as 4 MiB on both qualities, because screen pictures are drawn at full sharpness and Low can't shrink them without blurry buttons. The table becomes about 76 MiB on High and 22 MiB on Low. If the sheet outgrows 1024², extras go on a second sheet that loads only with its panels. Story-card pictures load with their cards and are freed afterwards.
- **When to share widely: at 1.1 (step 19),** once the three places of worship, the Clock Tower and the Parade Ground are in; family and friends play every step before. Why: in 1.0, history chapter 2's first star would unlock only "coming in a later update", and its twin-cities card would have nothing of Secunderabad on the map. The licence (all rights reserved for now) and the privacy page are confirmed before then.
- **A second district:** not planned; the map holds Mahanagar at 50,000. We look again after the full game, only if the map feels full and `?stress` has room.
- **Phone apps:** web only until the full game is released, then the apps (decision 2, made on 24 December 2026).

## 12. How each step is built and released

- **`main` is always the live game.** Every change is a small PR from a short-lived branch (such as `s5/fix-card`), one task per session.
- **Every PR passes chapter 7's checks:** types, unit tests, determinism, the respect and save tests, the banned-terms scan, `balance:short` (from step 4), the art, credits, licence, size and audio checks as they arrive, and the smoke test.
- **You play every change you can see, hear or touch before it merges,** over home Wi-Fi (`npm run dev -- --host`, chapter 7), for feel only. Changes nobody can see merge on green checks (the proposed change above).
- **Merging publishes to GitHub Pages.** Half-built features stay behind flags with "coming in a later update"; missing pictures fall back to step 1's drawings.
- **Each step ends with a release PR:** the version; a plain-English changelog; the step's flags on; a `docs/perf.md` row for both phones; a full `npm run balance` and the updated ladder chart against chapter 1's targets, with every bot check switched on so far passing (section 13); the reviewers' sign-off and name searches in `docs/hyderabad/REVIEW.md`; music approvals in `audio/catalog.json`; the HTTPS checklist (from step 6); "works in free-build" (from step 20); a `vX.Y.0` tag.
- **Version numbers:** before 1.0, step N is 0.N.0; step 18 is 1.0.0; the 1.0 test's fixes are 1.0.1, 1.0.2 and so on; each later step adds one to the middle number. The number changes only in release PRs; between releases Settings shows the build's short code (0.4.0 · a1b2c3d). A fix after a release adds to the last number (0.4.1).
- **Saves between steps:**
  - A save that fails validation goes to quarantine, and the newest valid backup loads with chapter 5's plain message; only if nothing opens does the player get **Load a copy** or a new city (chapter 7's load order).
  - Between releases, changes to `State` are additive with deterministic defaults and need no version bump. Each release bumps `formatVersion` once, with one migration and one fixture from a real played city. A change that can't be additive waits behind its flag until the release PR. CI migrates every fixture and runs 600 ticks.
  - The map's fixed parts are in format 1, so no migration ever moves a player's buildings.
- **Rolling back:** revert the merge, and Pages republishes the old version within minutes (a deploy can take up to its 10-minute limit plus the build). If the release changed the save format, fix forward if you can; an older game refuses newer saves (chapter 7), so before migrating the game keeps `slot:premigration`, which a rolled-back game loads while the newer save waits untouched. When the fix returns, the save with the newest `lastSeenAt` loads and the other is offered under Load a copy. After step 20's service worker, a rollback is a revert plus a version bump, so phones take it at their next start; the kill switch is tested once before 1.2 ships.
- **The session routine:** each step has a checklist file of PR-sized tasks (`docs/build/step-NN.md`). A session picks one task and ends with it merged or parked behind its flag, plus a one-line note on the next task, written first if a usage limit is near. Your 5-to-10-minute phone check closes the session.

## 13. Testing per step

**One measuring rule.** Every number in `docs/perf.md` comes from the published Pages build or `vite build && vite preview --host`, never `npm run dev`, which serves unbundled code. Each result records the quality, the pixel ratio and the memory size the browser reports (`deviceMemory`). That value exists only in Chromium browsers and only over HTTPS, and it is rounded, so a 3 GB phone may report 2 and start on Low; over the home-Wi-Fi address it is missing, so `?quality=` is set by hand there. The cheap Android passes on Low (High for information); the iPhone passes on High.

**Budgets.** Each line has a limit from the chapters and a share to stay within by 1.0, so the late game keeps room. A step that pushes a line past its share must cut, merge pages or shrink before it ships.

| Budget (High / Low) | Limit | Share by 1.0 | Measured |
|---|---|---|---|
| Texture memory | 76 / 22 MiB (chapter 3 plus icon sheet) | Landmarks page ≤ 40% full, `movers` ≤ 70%, others ≤ 80% | Every step with art |
| Download before play | 6 / 3 MB (chapter 7) | ≤ 5 / 2.5 MB | Every PR |
| Decoded sound | 20 / 12 MB (chapter 6) | ≤ 16 / 10 MB, on High with every built style loaded (from step 9) | Every step with sound |
| Rules at ×3 | ≤ 3 ms a frame, slowest tick ≤ 8 ms (chapter 7) | ≤ 2 ms on average, payday ≤ 4 ms (chapter 2; a slower payday is split over the month's last 3 days) | Every step that adds rules |
| Movers, sorting, bubbles | ≤ 1.5 ms, cheap Android on Low (chapter 4) | The same | From step 12 |
| Draw calls at night | 25 / 15 (chapter 3) | The same | From step 6 |
| Frames | Android Low: median ≤ 33 ms, slowest 5% ≤ 50. iPhone High: median ≤ 20 ms, slowest 5% ≤ 33 (new). Even pacing at a rate that suits the screen, and no shimmer when panning far out (from step 3) | The same | Every release |
| JavaScript memory | 100 MB (chapter 7) | – | Every release |

Festival crowds count inside the walker caps (64 High, 20 Low). If the rules take over 4 ms a frame for a minute at ×3, or a single tick takes over 16 ms, chapter 7's worker plan starts.

**The balance bot** plays chapter 2's build order for seed 1591, kept as data that grows each step. Checks that can't be reached yet are skipped, not failed. Each "within 15 minutes of" a rung counts from the rung or its city condition, whichever is later (chapter 2): the café from its 10 level-2 homes, the cinema from Town.

| From step | Checks switched on |
|---|---|
| 4 | First payday ₹4,200; the chai stall's ₹3,883 at 3:00 (on the 75% stand-in); the same fingerprint twice |
| 5 | ₹1 lakh before 12 minutes |
| 8 | Village by 10 to 20 minutes; the café within 15 minutes of ₹3 lakh; the budget never below zero for more than 3 months; the whole ladder on stand-in data |
| 10 | The biryani within 15 minutes of ₹10 lakh; no gap over 45 minutes so far |
| 13 | The Charminar at about 30 to 40 minutes |
| 16 | Town by 1 h 30; the cinema within 15 minutes of ₹25 lakh |
| 17 | The first level-4 tower at about 2:20; bus numbers tuned |
| 18 | Everything: ₹1 crore between 2 h 30 and 3 h, no gap over 45 minutes, the idle-cash check |
| 22–27 | Later rungs, with longer runs by hand; trains tuned (23); a Metro cuts its corridor's jams by 30% (24) |

**Devices:** the cheap Android every week and at every release; the borrowed iPhone, Samsung Internet, the Xiaomi browser, the sideways layout and computers at every release (30 to 60 minutes); friends' `?stress` results from step 3.

**The Hyderabadi reviewers.** Every step that adds words, names, cards, Hyderabad pictures, or Café, Folk or Heritage music waits for their tick in `docs/hyderabad/REVIEW.md` (chapter 8's rule 9): in practice, every step.
- **In about six rounds before 1.0** (added 25 December 2026), not a little at every step: by step 3's release (the palette and the first words), then around steps 7, 9, 12 (opening with the clothes question, before the 8 looks are rendered), 15 and 18. Each round covers everything since the last (rough). Between rounds, new content is on for you and waits behind its flag for everyone else. A **backup reviewer** is named early (section 14), so one busy month never stops a round.
- **Name searches** against real Hyderabad businesses and places, recorded in `REVIEW.md`: Pauna Point and Imli Chai Company (step 4), Idli Junction (5), Café Shirin and Patang Bank (8), Dum Dastarkhwan and the street names (10), Chandni Talkies (16), the city bus (17), Hotel Musi View and Moti Galleria (18), Rangmahal Studios (22), your trams (24), the stadium (25), Boulderbyte Systems and the Cyber Quad (26), the ₹100 crore project (27).
- **Facts checked first,** two sources per card and plaque, before each history step: 7 and 13 (chapter 1 and its plaques), 14, 18, 19 (five plaques), 21, 23 (1956, the statue's date), 26 (the pharma wording).
- **The banned-terms scan** runs on every PR from step 2 over every language file, with chapter 8's list (such as "Liberation", "Police Action", "Operation Polo", "Razakars", "Bhagyanagar").
- **When they're slow,** content waits behind its flag and work moves on, so a slow reply never blocks a step; only the five festivals, the three places of worship, and Heritage with Folk must wait whole (chapter 6 has the two styles join together, so neither comes first).
- **Their time:** about 1 to 2 hours for most steps, 4 to 6 for the festival step: roughly 30 to 50 hours each over the project (rough).

**Playtests with nobody helping:** step 7 (3 to 5 newcomers), step 15 (minutes 15 to 25), step 18 (5 to 10 people). In the 1.0 test, you and a few friends play the whole loop.

## 14. What you need, and by when

| What | Needed by | Until then |
|---|---|---|
| **Your OK** to buy one cheap Android with 3 GB: about ₹8,000 to ₹10,000 new (a 3 GB Redmi A5 lists at ₹8,999), or ₹6,000 to ₹8,000 for an older or refurbished Redmi A-series (still not confirmed, searched 25 December 2026) | Step 0's speed and memory checks | A borrowed 2 to 3 GB Android or your own phone; only those checks wait |
| A borrowed older iPhone, ideally an XR (stuck on iOS 18, the oldest Safari; an SE (2nd generation) runs iOS 26 and 27, a newer floor) | Step 0 (about an hour) and each release (30 to 60 minutes) | Nothing is shared beyond family |
| A computer you keep for the project, with roughly 20 GB free, for Blender (one LTS version), Node 24, ffmpeg and Playwright. Blender's Cycles can render on the processor without a graphics card, just slower (confirmed in Blender's manual); step 0 times a render on your computer | Step 0 | – |
| Two Hyderabadi reviewers: a Telugu speaker and a Dakhni or Urdu speaker, from more than one faith, at least one a woman | Start asking now; by step 3's release | Their content waits behind flags |
| A backup Hyderabadi reviewer, named early (added 25 December 2026) | With the two reviewers, by step 3's release | A round waits for the next free reviewer |
| Confirm the waiting defaults: realism and landmark height (step 0), ✓ always (2), business depth (4), sideways layout (5), Maina's name (7), the clothes question (12), places of worship (14), budget tightness (16), the licence (19), Mahanagar at 50,000 (27) | As listed | Claude uses the README's defaults |
| 3 to 5 newcomers; 5 to 10 playtesters; a few friends who play the whole loop | Steps 7 and 18; the 1.0 test | – |
| Drum recordings with written consent | Before step 14 | Marked stand-ins |
| Translators: a Telangana Telugu speaker, a Hindi speaker who knows Hyderabadi usage | Step 29 | – |
| 12 Android testers for 14 days in a row | After the full game is released (decision 2) | – |

The Blender scripts, the `.blend` scene, the catalog and `docs/perf.md` all live in the repo, so the art can be rebuilt on another computer.

## 15. What we keep from step 1

| Step 1 piece | What happens |
|---|---|
| The 64×64 map, seed 1591, `terrain.ts`, `iso.ts`, tile sizes | Kept; step 2 adds `corridors.ts` and the height map beside `generateTerrain`, unchanged |
| Prices, `formatRupees`, friendly refusals | Kept; `START_MONEY` becomes the ₹10 lakh city budget (step 2) |
| `City` class, string tiles, `check()`/`apply()`, `onChange` | Replaced in step 2 by `State`, typed arrays, `preview()`/`apply()`, events |
| mulberry32 | Kept; its state is saved from step 2 |
| Drag-to-build, the Move tool, keys 1 to 6 | Replaced in step 2 by the ghost and ✓, look mode, speed keys |
| `CityScene.ts` | Split in step 2; camera, pan and pinch kept |
| One money pill, `hud.ts` | Two wallets (step 2); tabs, trays and icons replace emoji (step 5) |
| `textures.ts` drawings | Fallback for missing pictures from step 3; trimmed to effects after 1.0 |
| Cursor, sparkle, puff, clouds, `?demo` | Kept; `?demo` is the before-and-after shot |
| `MAX_ZOOM` 2, the slab edge | 1.5 (1.0 on Low) and the granite-and-earth edge (step 3) |
| `sfx.ts`, the mute button | Effects channel (step 2), reworked (step 9); mute moves into Settings (step 7) |
| CI publishing from `main` | Kept; `npm ci` (step 2), pinned actions (step 20) |
| `GAME_DESIGN.md` | Rewritten at step 2's release to point to this plan |

## 16. Scope control

- **If time runs short, delay in this order:** each style's third piece; the full 1.0's extras, if you chose them; express buses (keeping trams); flyovers and the stadium; challenges; Hindi after Telugu. Cutting any of the 21 features needs your OK.
- **Cuts kept ready before 1.0** (added 25 December 2026). The list above all comes after 1.0; these shorten the road to 1.0. They are used only if the re-estimate after step 3 or step 8 comes out long, and you pick which. Together they bring 1.0 about 5 to 9 sessions sooner (rough), and the whole game's total stays the same, because the work moves rather than goes:
  - Chowmahalla and the bangle bazaar move to 1.1 (step 19). History chapter 2 keeps its third star (20 homes at level 2), so chapter 3 still opens; 1.0 then has two landmarks.
  - One festival piece shared by all five festivals, each with its own sting, so they stay equal. The five own pieces are placed when steps 19 to 29 are re-planned in the 1.0 test.
  - Heritage and Folk start with one piece each, so chapter 6's two-pieces test waits for their second pieces, which are placed in the same re-plan.
- **Never cut:** the respect rules and reviews; saving safety; the cheap-phone checks; all five festivals together, each with its 4 decorations; places of worship arriving in groups.
- **Cuts that later steps forbid** (each step's smallest version respects them): the fixed map parts (step 2), the Low pack (3), parks (5, for the tutorial), lake cleanliness (11, for the festivals), the biryani restaurant (10, for the ladder), floods (16, for the Great Rain), Transport (17, for the towers).
- **The later features, in order:** photo mode and free-build (step 20: cheap, delightful, good for sharing), challenges (28: they reuse floods, trams and the Metro), Telugu and Hindi (29: translated once, after the text settles). Photos or free-build can move earlier without harm.

## 17. Decisions for you

**Decision 1: How full should version 1.0 be?**
- (A) **Full:** everything chapters 1 to 8 put in the first loop: three palettes, three models for every business's looks, all five festivals with crowds.
- (B) **Lean:** two palettes; three models for the chai stall, while the other six businesses show their upgrades with add-on props on one model (the upgrades still work and cost the same); all five festivals with boosts, decorations, music and sounds, and their crowds arriving together in step 19. About 10 to 20 sessions sooner (rough).
- (C) **Leanest:** as B, with the festivals also after 1.0, all five together. About 20 to 35 sessions sooner, but it reopens chapters 4 and 8's "in the first loop".
- *Recommended: B.* Version 1.0 is the finish line that keeps a long hobby going, and B gets there months sooner while keeping every rule, feature and festival. The extras can come back after 1.1.
- **Decided on 24 December 2026: B (lean).** You play and test 1.0, your friends test it too, and their reviews and suggestions shape what changes or comes back after it.

**Decision 2: Should the game become phone apps, and when?**
- (A) **Web only** until after 1.1; decide again when real players ask. Free; the Home Screen version already keeps iPhone cities safe.
- (B) **An Android app** after step 20, when offline play is done. Google Play costs US$25 once (about ₹2,300); a new personal account must run a closed test with at least 12 testers for 14 days in a row, and the app must be rebuilt every year for Google's newest Android level. About 6 to 10 sessions, plus an app check at every later step. A free test app on your own phone comes first; from 2027, Android's developer verification also covers app files shared outside the Play Store.
- (C) **Both apps:** adds Apple's US$99 a year (about ₹9,100) and a Mac for Xcode (or a rented cloud Mac); a free Apple account can put a test build on your own iPhone for 7 days at a time.
- *Recommended: A.* Each app doubles the testing in the middle of a long project, for a game that already works on every phone through its link. B stays ready for when people ask.
- **Decided on 24 December 2026: web only until the full game is released (step 27),** then the phone apps, with the costs and steps above.

**Decided on 25 December 2026, after `PLAN.md`:** you accepted every waiting default in the plan's README, including hospitals and fire stations in step 22 (above) and the rooftop kite only in January, and six of the seven proposals in `PLAN.md`'s reviews. Not chosen: bringing people and autos forward to step 4. The six accepted proposals are sized and now sit in these places, inside the totals above:

- **The 1.0 test:** its own stage after step 18 (3 to 7 sessions, 6 to 10 of your hours; section 5), with the third re-estimate and the third go or no-go checkpoint.
- **The early art-risk test:** step 0, or step 3 at the latest (1 to 2 art sessions, 1 of your hours).
- **Cuts kept ready before 1.0:** section 16, steps 14 and 15. No sessions unless used; then 1.0 comes about 5 to 9 sessions sooner.
- **Easier art work:** step 3 for the scripts, Claude's own render check and `?gallery` (1 to 2 sessions); steps 16 and 18 for the test cities (up to 1 session each).
- **Smoother motion:** measured in step 0, built in step 3 (up to 1 session), checked at every release (section 13).
- **The smaller ideas:** every music style loaded once on High in step 9 (no extra sessions); nights never too dark and Always day in step 6, in Settings from step 7 (up to 1 session); six review rounds in section 13, and the backup reviewer in section 14.

The whole game moves from 234–385 to 239–400 sessions, and version 1.0 from 143–231 to 145–239.

## 18. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| The project outlasts your enthusiasm | A release every 2 to 10 weeks at 2 sessions a week; the new look early; 1.0 as the finish line; three re-estimates and three go or no-go checkpoints, the last in the 1.0 test; cuts kept ready before 1.0; decision 1 |
| The new look disappoints | Step 0 before any pipeline, including the three hardest pictures (an auto, a person, the Charminar); two cheap rounds of palette and light |
| Motion looks jerky on cheap phones | Frame rates that suit each screen; a steady 30 before an uneven 50; pacing and far-zoom shimmer checked in steps 0 and 3 and at every release |
| iPhone Safari reloads from memory | A real memory probe with headroom; budgets per step; Low for 2 GB phones; the crash guard |
| The live game or a save breaks | Flags, fallback pictures, CI, playing before merging, reverts; migrations and quarantine from the first save; the pre-migration copy |
| A beginner stalls inside a step | Small PRs, a checklist per step, one task per session, smallest versions |
| Art takes over | Art ordered by what you see most; the lean 1.0; landmarks spread over steps; step 0's art-risk hours in the first re-estimate; readable scripts, Claude's own render check and `?gallery`; cuts kept ready before 1.0 |
| The music doesn't pass your ear | Sketches in step 4; two rounds, then a new piece; at least three styles |
| The money ladder is wrong | The bot on every PR; the whole ladder watched from step 8; a tuning pass in step 18 |
| Content hurts someone | Reviewers on every step; checked facts and names; the banned-terms scan; equal festivals; places of worship in groups |
| People are missing when needed | Section 14's list; content waits behind flags; marked stand-ins; a backup reviewer named early; reviews in about six rounds |
| Transport tangles the core | One simple bus mode in the first loop; the rest after 1.0 |
| Phaser 3 code slips in | A pinned version, the v4 guides, the type checker (chapter 7) |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Google Play charges US$25 once; new personal accounts (created after 13 November 2023) must run a closed test with at least 12 testers for 14 days in a row | Confirmed | [Play Console: fee](https://support.google.com/googleplay/android-developer/answer/6112435), [Play Console: testing](https://support.google.com/googleplay/android-developer/answer/14151465) |
| Play requires a recent target Android level, raised yearly | Confirmed: since 31 August 2026, new apps and updates target Android 16 (API 36) | [Android Developers](https://developer.android.com/google/play/requirements/target-sdk) |
| Apple's program costs US$99 a year; Xcode runs only on macOS | Confirmed; added: a free Personal Team installs 7-day test builds on your own iPhone, and cloud Macs exist | [Apple Developer Program](https://developer.apple.com/programs/), [Compare memberships](https://developer.apple.com/support/compare-memberships/), [Xcode](https://developer.apple.com/xcode/) |
| Safari deletes a site's stored data after 7 days of use without a visit; Home Screen web apps have their own counter | Confirmed | [WebKit blog](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), [WebKit tracking prevention](https://webkit.org/tracking-prevention/) |
| US$25 ≈ ₹2,100 and US$99 ≈ ₹8,500 | Corrected: at about ₹92 to the dollar (December 2026), about ₹2,300 and ₹9,100; fees or GST can add a little | [5paisa](https://www.5paisa.com/news/rupee-opens-18-paise-higher-at-92-per-dollar-as-dollar-index-holds-at-one-year-high), [Pound Sterling Live](https://www.poundsterlinglive.com/data/currencies/usd-pairs/USDINR-exchange-rate/history/2026) |
| A 2 to 3 GB Android (Redmi A or Galaxy A0) costs about ₹6,000 to ₹8,000 new | Corrected: after 2026's memory-price rises, about ₹8,000 to ₹10,000 for a new 3 GB phone; older or refurbished Redmi A-series may fit ₹6,000 to ₹8,000; the Galaxy A07 starts at 4 GB. Not checked on a retailer's page | [FoneArena](https://www.fonearena.com/blog/451218/redmi-a5-price-india-specifications.html), [Smartprix](https://www.smartprix.com/bytes/redmi-a5-4g-launched-in-india-with-a-starting-price-of-6499/), [GSMArena](https://www.gsmarena.com/samsung_galaxy_a07_launches_in_india_here_are_the_prices-news-71429.php), [Digit](https://www.digit.in/news/mobile-phones/smartphone-prices-surge-in-india-as-memory-costs-soar-budget-phones-hit-hardest-report.html) |
| The iPhone XR and SE (2nd generation) have 3 GB; the XR's last major iOS is 18 | Confirmed; added: the SE runs iOS 26 and 27, so the XR has the older Safari and sets the oldest-iPhone column | [9to5Mac](https://9to5mac.com/2023/11/18/iphone-ram-list/), [MacRumors: iOS 26](https://www.macrumors.com/2025/06/10/ios-26-compatible-iphones-list), [MacRumors: iOS 27](https://www.macrumors.com/2026/09/09/which-iphones-support-every-ios-27-feature/) |
| A revert republishes the old version to Pages within minutes; Pages can't send custom headers | Confirmed; a deploy can take up to its 10-minute limit plus the build | [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [Discussion 13309](https://github.com/orgs/community/discussions/13309), [Discussion 54257](https://github.com/orgs/community/discussions/54257) |
| Phaser 4.3.0 came out on 10 December 2026, with no 4.3.1 yet | Confirmed; the 4-week wait ends about 7 January 2027 | [Phaser releases](https://github.com/phaserjs/phaser/releases) |
| A Capacitor test app installs on your own Android phone without a Play account | Confirmed, through ADB or Android Studio; from 2027, developer verification covers app files installed outside ADB (a free limited-distribution account covers up to 50 devices) | [Capacitor](https://capacitorjs.com/docs/android), [Run on a device](https://developer.android.com/studio/run/device), [Verification FAQ](https://developer.android.com/developer-verification/guides/faq), [Developer verification](https://developer.android.com/developer-verification) |
| Two-wheelers are about three-quarters of Hyderabad's registered vehicles | Corrected: about 70% (about 73% in Greater Hyderabad in 2023, about 70% statewide in 2025, from news reports); registrations aren't traffic, so the text says "registered vehicles" | [India CSR](https://indiacsr.in/personal-vehicles-greater-hyderabad/), [Telangana Today](https://telanganatoday.com/over-1-6-crore-vehicles-ply-on-telangana-roads) |
| `navigator.deviceMemory` exists only in Chromium browsers | Confirmed; it needs HTTPS and is rounded, so the plan records what the test phone reports | [Can I use](https://caniuse.com/mdn-api_navigator_devicememory), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory) |
| Each extra megabyte loses a couple of percent of players; Poki asks for under 8 MB at the start | Corrected: Poki's requirements say under 8 MB at the start, and its engine guide at most 5 MB at the start and 8 MB in all; the per-megabyte loss isn't confirmed and isn't used (the plan aims for 5 MB by 1.0) | [Poki requirements](https://sdk.poki.com/new-requirements), [Poki guide](https://developers.poki.com/guide/web-game-engines), [Poki blog](https://poki.com/blog/how-we-made-cannon-clash-load-fast-and-boosted-conversion) |
| VSCO 2 Community Edition and Freesound CC0 samples may be kept in a public repository | Confirmed for VSCO 2 CE (CC0); Freesound licences are per sound, so only sounds marked CC0 qualify, or CC BY with a credits line when no CC0 file fits (as chapters 6 and 7 allow), and `check:credits` records each one | [Versilian Studios](https://versilian-studios.com/vsco-community/), [CC0 deed](https://creativecommons.org/publicdomain/zero/1.0/) |
| Blender's Cycles renders on a processor without a graphics card | Confirmed (searched 25 December 2026): CPU rendering uses the processor and supports every Cycles feature, and a graphics card is an option you set up; how fast it is on your computer is still step 0's to measure | [Blender manual: render settings](https://docs.blender.org/manual/en/latest/render/cycles/render_settings/index.html), [Blender manual: GPU rendering](https://docs.blender.org/manual/en/latest/render/cycles/gpu_rendering.html) |
| Cycles has a shadow catcher, for step 0's separate shadow pass | Confirmed (searched 25 December 2026): an object's visibility settings include Shadow Catcher, and there is a Shadow Catcher pass; the spike still tests our exact setup (chapter 3 records the same) | [Blender manual: object settings](https://docs.blender.org/manual/en/latest/render/cycles/object_settings/object_data.html), [Blender manual: passes](https://docs.blender.org/manual/en/latest/render/layers/passes.html) |
| A new 3 GB Redmi A-series costs about ₹8,000 to ₹10,000; an older or refurbished one about ₹6,000 to ₹8,000 | New price confirmed (searched 25 December 2026): Digit lists the Redmi A5 at ₹8,999 with 3 GB and ₹9,999 with 4 GB (updated October 2026); it launched at ₹6,499 in April 2025. Not a retailer's page: Xiaomi's and the price sites' own pages refused automated reading. Older or refurbished price: still not confirmed (searched 25 December 2026) | [Digit](https://www.digit.in/mobiles/redmi-a5-price-in-india.html), [Telangana Today](https://telanganatoday.com/redmi-a5-launched-in-india-with-android-15-120hz-display-and-32mp-camera-starting-at-rs-6499) |
| Many cheap phones' screens refresh faster than 60 times a second (smoother motion) | Partly confirmed (searched 25 December 2026): the Redmi A5 has a 120 Hz screen, from launch reports; the reviews' 90 Hz isn't checked, so step 0 records each test phone's rate | [Telangana Today](https://telanganatoday.com/redmi-a5-launched-in-india-with-android-15-120hz-display-and-32mp-camera-starting-at-rs-6499), [Croma](https://croma.com/unboxed/redmi-a5-launched-in-india) |
| Hyderabad grew famous for pearls; Laad Bazaar, beside the Charminar, sells bangles (step 14's card) | Confirmed (searched 25 December 2026), as chapter 8 records; the reviewers still check the card's wording | [Incredible India](https://incredibleindia.gov.in/en/telangana/hyderabad/the-best-places-to-shop-in-hyderabad-for-every-budget), [AramcoWorld, "City of Pearls" (1998)](https://archive.aramcoworld.com/issue/199805/city.of.pearls.htm) |

## Review notes

- The draft's 21 steps became 29 smaller ones, each with the same template, sizes split into code, art and sound, and your own hours. The total stays about 234 to 385 sessions, now shown at 1, 2 and 3 sessions a week, with 1.0 named as the finish line and two go or no-go checkpoints.
- Saves are safe from the first save: migrations, validation, fixtures, a backup and quarantine come with autosave in step 2; the format changes once per release; the rail corridor, reservoir band and height map are in the first save; rollback after the service worker is covered.
- The first ten minutes now end as chapter 1 designs them, with history chapter 1's cards in step 7; Village comes before people and music, and the biryani restaurant left the festival step.
- Step 0 separates must-pass checks from measurements, measures memory and speed on the right build and quality, and tests sorting, page batching, the sky layer and the pipeline early. Each step has budgets and bot checks.
- The reviewers check every step, with name searches, facts checked first, the banned-terms scan and the palette check scheduled, plus fairness fixes for the festival challenge, the muggulu, the year-1 kites and Bonalu's venue.
- The decisions changed to how full 1.0 should be (lean recommended) and phone apps (web only recommended); sharing widely is settled at 1.1.
- Facts corrected: rupee amounts at about ₹92 to the dollar, the test phone's price, the XR as the oldest iPhone, two-wheelers at about 70% of registered vehicles, and Poki's 5 MB and 8 MB.
- **25 December 2026: the six accepted review proposals added and sized.** The 1.0 test is a new stage after step 18 (3 to 7 sessions, 6 to 10 of your hours), with a third re-estimate and a third go or no-go checkpoint. Step 0 gains the art-risk test (an auto, a walking person, a quick first Charminar; 1 to 2 art sessions) and the frame-pacing measurement. Step 3 gains easier art work (readable scripts, Claude's own render check, `?gallery`) and frame rates that suit each screen (1 to 3 sessions in all). Steps 16 and 18 get test cities for Town and the Great Rain, step 6 gets nights that are never too dark and Always day, and step 9 loads every music style once on High. The cuts kept ready before 1.0 are in section 16, and the six review rounds and the backup reviewer are in sections 13 and 14. New totals: 239 to 400 sessions (code 114 to 177, art 92 to 165, sound 33 to 58), up from 234 to 385; version 1.0 at 145 to 239, up from 143 to 231; your time about 115 to 175 hours. The shares stay about 40% art and 15% sound. Four "not confirmed yet" markers checked: Cycles on a processor and the shadow catcher confirmed in Blender's manual, the pearls and Laad Bazaar facts confirmed, and the new phone's price confirmed from a price listing, while the older or refurbished price is still not confirmed.

## Sources

- Plan chapters: [01-gameplay-and-goals.md](01-gameplay-and-goals.md), [02-simulation-and-money.md](02-simulation-and-money.md), [03-the-look.md](03-the-look.md), [04-characters.md](04-characters.md), [05-controls-and-onboarding.md](05-controls-and-onboarding.md), [06-sound.md](06-sound.md), [07-engine-and-tech.md](07-engine-and-tech.md), [08-the-hyderabad-layer.md](08-the-hyderabad-layer.md).
- The plan's status and waiting decisions: [../README.md](../README.md); the owner's decisions: [../../decisions.md](../../decisions.md); step 1's design and old roadmap: [../../../GAME_DESIGN.md](../../../GAME_DESIGN.md).
- Research notes, as summarised in the chapters and decisions (not fact-checked): [../../research/README.md](../../research/README.md), [../../research/topics/engine-and-open-source.md](../../research/topics/engine-and-open-source.md), [../../research/topics/art-characters-and-crowds.md](../../research/topics/art-characters-and-crowds.md), [../../research/topics/simulation.md](../../research/topics/simulation.md), [../../research/topics/money-design.md](../../research/topics/money-design.md), [../../research/topics/transport.md](../../research/topics/transport.md).
- Step 1's code: `src/render/textures.ts`, `src/sim/terrain.ts`, `src/scenes/CityScene.ts`.
- External sources: those in the Checked facts table.
