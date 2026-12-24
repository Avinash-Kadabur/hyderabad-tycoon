# Chapter 7: Engine and tech

> Part of the game plan, chapter 7 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by two critics and fact-checked against official sources. Status: draft for the owner to review.

This chapter covers what sits under the game: the tools, how the code is organised, how the city's clock runs, how your city is saved, how it stays fast on cheap phones, and how every change is tested. The rules (chapter 2), the look (chapter 3) and the controls (chapter 5) all sit on top of it.

Words used below:
- **Engine:** ready-made code that draws pictures, plays sounds and reads touches. Ours is Phaser.
- **Simulation (sim):** the city's rules, worked out as numbers.
- **Tick:** one small, fixed step of the simulation.
- **Frame:** one picture on the screen. "60 fps" means 60 frames a second.
- **Deterministic:** the same start and the same taps always give exactly the same city, on every device.
- **Web Worker:** a second line of work in the browser, so heavy maths can't make the drawing stutter.
- **IndexedDB:** the small database every browser keeps on the phone.
- **Service worker:** a small script that keeps a copy of the game on the phone, so it opens fast and works offline.
- **CI:** the automatic checks GitHub Actions runs on every change.
- **Migration:** code that upgrades an old save to a newer format.
- **Secure context:** a page opened over `https://` (or on the computer itself as `localhost`). Some browser features only work there.

## 1. The plain picture

| Layer | Made with | What it does |
|---|---|---|
| Drawing | Phaser 4 | The map, buildings, autos, rain, night |
| Rules | Plain TypeScript in `src/sim` | Money, growth, the calendar, transport, goals |
| Menus | HTML and CSS | Top bar, toolbar, cards, panels and all longer text |

The rules never touch Phaser or the screen. They are plain arithmetic, so they can be tested in seconds without a phone and moved into a Web Worker later. If the drawing were ever replaced (chapter 3's Three.js fallback), the rules would stay as they are.

**Why we stay on Phaser.** Step 1 already runs on phones with it. Phaser is best at drawing flat pictures, the cheapest thing a phone can draw and exactly what chapter 3's Blender art produces. The first Pocket City, a much-loved phone city builder, was made with it, according to its developer's 2017 forum post (Pocket City 2 later moved to Unity). Godot and Unity web builds are bigger and use more memory; Unity's own blog said its web builds gave good results on high-end phones from the last two or three years, with mobile browser support only coming in Unity 6. Real-time 3D would mean rewriting the drawing to solve a harder speed problem.

**What changes from step 1:** a clock that ticks, two wallets, autosave, a loading screen with real pictures, automatic tests on every change, measuring on real phones and, later, an offline copy. The map, the tile maths, the camera and the little effects stay.

**Not all at once.** This chapter describes the whole machine, but most of it isn't needed for the next step. Section 15 says which pieces come when, so plumbing never delays the fun.

## 2. The Phaser version

**Our choice (no action needed from you): stay on 4.2.1 for the next step, then move to the latest 4.3.x as its own small change at the start of chapter 3's art work, before the day-and-night tint.**

What 4.3.0 (10 December 2026) changed, from its official changelog:
- Code-drawn shapes (Phaser's Graphics and Shapes) are now drawn with "signed distance fields", so their edges look smoother. The changelog lists this as a breaking change, because they look different. It can be turned off for the whole game with `render: { sdfShapes: false }`, or for one object with `setRenderNodeRole('Submitter', 'BatchHandlerTriFlat')`.
- A new World3D object draws a small 3D world in the style of 32-bit consoles. This is the "new 3D feature" chapter 3 mentions, so chapter 3 is right. We don't need it: our art is flat pictures.
- Also new: a Sky object, colour gradients for shapes, and a fallback to Canvas drawing when WebGL fails under `Phaser.AUTO`. We use `Phaser.WEBGL` on purpose (section 7), so that fallback doesn't apply: under `Phaser.WEBGL` a missing WebGL still throws an error, which is why section 7's device check runs first.

The official changelog also lists these items that matter to us:
- **Gains:** a fix for black boxes some graphics chips drew when tint met fully see-through pixels (chapter 3 tints every sprite over trimmed, see-through atlas frames); `setStyle` now applies Text padding, line spacing and letter spacing (section 12 needs the padding, and letter spacing must stay 0 for Telugu and Hindi); a memory leak fixed in dynamic textures (and so render textures).
- **Risks:** timeline completion and drag-end positions behave differently; renaming a texture now destroys the one it replaces; the loader keeps the base URL a file had when it was added.

**Why that timing.** 4.3.0 is two weeks old. The tint fix matters exactly when the art arrives, so we upgrade just before the day-and-night tint. We go ahead once 4.3.1 or later exists, or 4.3.0 has been out 4 weeks with no reports of serious breakage.

### For the builder
- **The upgrade pull request** changes only the version, sets `sdfShapes: false` until step 1's code-drawn fallback pictures are gone, and summarises the changelog. It merges when every check passes and `?demo` and `?stress` show frame times (median and slowest 5%) within 5% of before, with the same number of draw calls, on both test phones. Compare frame times, not fps, because fps is capped at 30 or 60. The cursor, sparkles and clouds may look smoother; that is expected.
- **Pinned versions.** Exact versions only, never `^` or `~`. Add `.npmrc` with `save-exact=true`. Commit `package-lock.json` (step 1 has none, so CI installs whatever is newest underneath) and switch CI to `npm ci`.

| Tool | Version |
|---|---|
| `phaser` | 4.2.1, then the chosen 4.3.x |
| `typescript` | 7.0.2 |
| `vite` | 8.3.6 |
| `vitest` | 5.1.0 |
| `@fontsource/baloo-2` | 5.3.0 |
| Node | One exact 24.x.y in `.nvmrc` and `"engines"` (Capacitor 9 needs 24 or later); CI reads `.nvmrc` instead of `lts/*` |
| `idb`, `fake-indexeddb`, `@playwright/test` and its Chromium build, `vite-plugin-pwa`, `workbox-precaching`, `@fontsource/baloo-tammudu-2`, `free-tex-packer-core`, `sharp` | The exact version on the day each is added, written into this table in the same pull request |
| Blender | One LTS release, in `art/BLENDER_VERSION`; `render.py` stops if `bpy.app.version` differs |
| ffmpeg | The exact version CI installs with `apt-get` for `audio:pack` and `check:audio` (chapter 6), written here in the same pull request |
| GitHub Actions | Pinned to commit SHAs with the version in a comment; Dependabot, set to `github-actions` only, opens the update pull requests |

- **Phaser 3 code slipping in.** AI assistants often write Phaser 3 code. The package ships a `skills/` folder of 28 short guides, including `v3-to-v4-migration` and `v4-new-features`. Read the relevant one before using an API, and let `tsc` catch mismatches.
- At most one engine upgrade per roadmap step, never mixed with features.

## 3. Code structure

### The plain picture
Think of a restaurant. `src/sim` is the kitchen: it does the cooking and knows nothing about the dining room. Phaser and the HTML menus are the waiters: they show what was cooked and pass on orders. Orders go in as **commands** ("build a road on these 8 tiles"). News comes out as **events** ("tile 12, 30 changed", "payday"). Waiters may look into the kitchen, but they never cook.

| Folder | What lives there | Phaser or browser code allowed? |
|---|---|---|
| `src/sim/` | The city's state and rules | Neither |
| `src/data/` | Tables: businesses, milestones, tiers, history chapters, goals, challenges, feature flags, sim constants and balance numbers, zones, services, problems, festivals, small days, local words, landmarks | Neither |
| `src/i18n/` | String tables and `t()` | Neither |
| `src/host/` | Runs the sim: the clock, commands in, events out, the undo list; later the worker | Browser only |
| `src/save/` | IndexedDB, the save format, migrations, backups | Browser only |
| `src/render/` | Pictures on the map, layers, depth, day and night, weather, overlays | Both |
| `src/scenes/` | `PreloadScene`, `CityScene`, `StressScene` | Both |
| `src/ui/` | HTML top bar, toolbar, cards, panels, settings, `style.css` | Browser only |
| `src/audio/` | Effects, music, ambience (chapter 6) | Browser (Web Audio) |
| `src/platform/` | Tab hidden or shown, device checks, service worker, crash guard, errors | Browser only |

Where every module named in chapters 1 and 3 goes:

| Modules | Folder | From | Job |
|---|---|---|---|
| `state.ts`, `commands.ts`, `tick.ts`, `hash.ts`, `protect.ts` | sim | here | The `State` type; commands; the tick schedule; a state fingerprint; protected tiles |
| `city.ts` | sim | step 1 | `check` and `apply` become `preview(state, cmd)` and `apply(state, cmd, out)` |
| `economy.ts`, `growth.ts`, `calendar.ts`, `goals.ts`, `progression.ts`, `offline.ts` | sim | ch 1 | `settleMonth`, lots growing and upgrading, months and festivals, goal checks, `checkUnlocks`, away earnings from a `now` passed in |
| `coverage.ts`, `networks.ts`, `demand.ts`, `traffic.ts`, `water.ts` | sim | ch 1, 2 | Need groups, power and water, demand bars, traffic, monsoon and lakes |
| `maps.ts`, `environment.ts`, `happiness.ts`, `fixcard.ts`, `events.ts` | sim | ch 2, 8 | The number maps; pollution, noise, crime and pleasantness; happiness and its "why" parts; ranking the fix card; scripted events such as the Great Rain |
| `transit.ts`, `landmarks.ts`, `tourism.ts`, `businesses.ts` | sim | ch 1, 2 | Bus, MMTS, tram and Metro lines and ridership; landmark building; tourists and their spending; your businesses |
| `rng.ts`, `terrain.ts`, `format.ts` | sim | step 1 | Kept; the random generator's state becomes saveable, with one stream, `rngSim`, for the rules; looks use `lookHash` (see the determinism rules) |
| `corridors.ts` | sim | ch 9 | The map's fixed parts, placed from the seed with whole-number maths when a city is made: the highway and its substation, the rail corridor and the reservoir band; `generateTerrain` stays unchanged |
| `milestones.ts`, `tiers.ts`, `chapters.ts`, `goalDefs.ts`, `challenges.ts`, `businessDefs.ts`, `flags.ts`, `config.ts` | data | ch 1, step 1 | Tables, plus step 1's sim constants |
| `balance.ts`, `zones.ts`, `services.ts`, `problems.ts` | data | ch 2 | Every number in chapter 2's rules and business tuning; zone levels with their people, jobs and needs; service reach and capacity; fix-card weights |
| `festivals.ts`, `smallDays.ts`, `words.ts`, `landmarkDefs.ts` | data | ch 8 | Festivals with their venues, boosts and goals; small-day greetings with no boost; checked local words; landmark footprints, placement and plaques |
| `clock.ts`, `simHost.ts`, `undo.ts` | host | here | The game loop; one interface with or without a worker; the undo list |
| `art.ts`, `daynight.ts`, `weather.ts`, `condition.ts`, `depth.ts`, `chunks.ts` | render | ch 3 | Art, tint, rain, tired and lovely bands, sorting, culling |
| `overlays.ts`, `underground.ts`, `movers.ts`, `labels.ts` | render | ch 1, 3, 4 | Colour maps; the separate underground view; vehicles and walkers; pooled text labels |
| `iso.ts`, `textures.ts`, `framerate.ts`, `config.ts` | render | step 1, here | Kept (`textures.ts` becomes the fallback art); 30 or 60 fps; render constants and colours generated from `palette.json` |
| `store.ts`, `saveFormat.ts`, `migrations.ts`, `validate.ts`, `backup.ts` | save | here | Section 6 |
| `lifecycle.ts`, `device.ts`, `crashGuard.ts`, `errors.ts`, `sw-register.ts` | platform | here | Sections 4, 7, 8 and 13 |

Two small renames depart from chapter 1, to avoid two files with the same name: chapter 1's `src/data/goals.ts` becomes `goalDefs.ts` (the logic stays in `src/sim/goals.ts`), and the save's format file is `saveFormat.ts`.

### For the builder
- **The computer checks the rule.** `tsconfig.sim.json` covers only `src/sim`, `src/data` and `src/i18n`, with `"lib": ["ES2023"]` and no DOM, so `window`, `document` and Phaser's types fail to compile there. `console` is missing there on purpose: the sim reports through events. `npm run typecheck` runs both configs. A Vitest scan fails on `from 'phaser'`, `Math.random`, `Date.now`, `performance.now`, `new Date`, `Math.sin`, `cos`, `tan`, `exp`, `log`, `pow`, `hypot`, `atan2` and `**` in those folders. Only `terrain.ts` has an allow-list comment (section 9 explains why).
- **State is plain data:** numbers, strings, arrays, plain objects and typed arrays. No classes with methods, no functions, and no `Map` or `Set`: use sorted arrays and records, so saves export cleanly and the fingerprint doesn't depend on insertion order. Chapter 1's `unlocked` set becomes a sorted id array. Tile layers become typed arrays (`kind`, `level`, `owner`, `variant`, `water`, `underground` and `flags` as `Uint8Array`; `building` as `Uint16Array`; chapter 2 adds its number maps) instead of step 1's strings, with a `KIND` code table. One bit of `flags` marks protected tiles.
- **Outside State:** events, undo records and caches such as coverage. Then a save and the fingerprint never depend on when events were collected.
- **Reading state.** Scenes and the UI get `Readonly<State>` and never write to it. HTML panels refresh at most 4 times a second; the map changes only on events.
- **Commands in.** They cover both roles.
  - Mayor: `{ t: 'build', tool, tiles }` (roads, zones, services, bulldoze), `{ t: 'setTax', sector, rate }`, `{ t: 'takeLoan', kind: 'bond' | 'personal', amount }`, `{ t: 'repayLoan', loanId, amount }`, `{ t: 'buildLandmark', id, x, y }`.
  - Business owner: `{ t: 'placeBusiness', defId, x, y, facing }`, `{ t: 'upgradeBusiness', id }`, `{ t: 'setPriceLevel', id, level: 'budget' | 'standard' | 'premium' }`, `{ t: 'runSpecial', id, specialId }`, `{ t: 'sellBusiness', id }`, `{ t: 'buyStake', assetId, share }`, `{ t: 'gift', projectId }`.
  - Both: `{ t: 'drawLine', mode: 'bus' | 'express' | 'mmts' | 'tram' | 'metro', stations: number[], underground?: boolean[] }` (stations are tile indexes in tapping order; who pays follows chapter 1's transport ladder), `{ t: 'pinGoal', id }`, `{ t: 'acceptRequest', id }`, `{ t: 'undo' }`.
  - `preview()` returns `{ cost, payer, problems: MsgKey[] }` without changing anything. `apply()` carries the command out, writes events, and returns an undo record. Commands go into a queue and are applied at the start of the next tick, or at once while paused (chapter 2), so a replay applies each at the same tick; the 0.1 s wait can't be seen. Tests log them as `{ tick, seq, cmd }`.
- **Message keys, not text.** The sim returns keys such as `'toast.cityShort'`; only the UI calls `t()`. Otherwise the language would change the city's fingerprint.
- **Events out.** `tick(state, out: SimEvent[])` and `apply(state, cmd, out)` write into an array the host owns: `tileChanged { i }`, `walletChanged`, `payday { report }`, `buildDone { i }`, `unlock { id }`, `goalDone { id }`, `monthStarted`, `calendarStarted`, `problem { kind }`, `flood { blocks }`, `lineOpened { id }`, plus, for chapter 6's sounds, `levelUp { i }`, `businessGrew { id }`, `weather { mm, heavy }` (once a game day), `fire { i }`, `greatRain { phase: 'start' | 'end' }` and `awards`, and, for chapter 4's "fixed this month" bubbles, `problemSolved { kind, i }`. The host drains them once per frame. This replaces step 1's `onChange` callbacks: no outside code runs inside a tick, 80 tile changes become one repaint pass, and it works the same across a worker boundary.
- **Protected tiles** (`protect.ts`): every landmark and small heritage piece in chapter 8's list (Charminar, Golconda, the cable bridge and the rest) and every religious site. `preview()` and `apply()` refuse every bulldoze, zone or build command on them. Floods, fires and decline never change them, and `condition.ts` never draws them "tired" (chapter 3). Section 9 tests it.
- Keep files under about 300 lines. Split `CityScene.ts` (493 lines) into `src/scenes/city/` with `camera.ts`, `gestures.ts` and `effects.ts`. HTML panels stay plain TypeScript with a small `el()` helper and no UI framework; revisit that past about 15 panels.

## 4. The game loop

### The plain picture
The city runs on a steady heartbeat of 10 ticks a second at normal speed. Drawing happens separately, 30 or 60 times a second. Fast-forward doesn't make ticks bigger; it runs more of them, so the city behaves the same at every speed and a test can play one game month by running 600 ticks.

**A note on chapter 1.** Chapter 1 says speeds "multiply the simulation step". We read that as running 1, 2 or 3 times as many fixed ticks, never a longer tick, so results never depend on speed. Chapter 1 now says the same.

| Speed | Ticks per second | A game month takes |
|---|---|---|
| Pause | 0 | Stopped. You can still build. Roads and city services work at once, even while paused (chapter 2). Only things with a build timer wait as plots until you unpause: growing zones, your businesses, stations and landmarks (chapter 1's timers table) |
| ×1 | 10 | 60 s |
| ×2 | 20 | 30 s |
| ×3 | 30 | 20 s |

**Before the calendar starts.** Chapter 1 holds the calendar until the first home stands, but roads and houses must still go up. So ticks and build timers run at the chosen speed from the start, while the month counter, paydays, upkeep and festivals wait until the first home stands. Chapter 5 decides how the clock shows "not started yet".

If the phone stutters, the game slows down a little instead of rushing to catch up: no frame runs more than a quarter of a second of game time (chapter 1's cap). When you switch apps or lock the phone, the city pauses and saves at once. When you come back after 10 minutes or more, whether to a tab that was still open or to a fresh start the next day, chapter 1's "While you were away" card shows what your businesses earned. Long absences are handled only by `offline.ts`, never by running ticks to catch up.

Heavy jobs are cut into slices so no single tick is slow. Micropolis, the open-source version of the original SimCity, does the same with a 16-step cycle (per the research notes).

| How often | What runs |
|---|---|
| Every tick | Build timers; one job from chapter 2's day schedule (`DAY_SLOTS[tick % 20]`), which decides what runs when |
| Straight after a player command that changed roads or buildings (also while paused) | Road networks, power and water, need and service coverage, so previews are right |
| Every game day (20 ticks, 2 s at ×1), one slot at a time | Demand and growth of empty lots (a painted lot appears 3 to 7 s later); happiness and upgrade or decline checks for a thirtieth of the lots, so each lot is checked once a game month; rain and floods; one slice of traffic, pollution and pleasantness; business visits; goals, tiers, unlocks and fix-card scores |
| Last tick of day 30, once the calendar has started | `settleMonth` (payday), lakes, the calendar; emits `payday` |

Autosave isn't in this table: the host saves when it drains the `payday` event, so the sim stays free of browser code.

**30 or 60 frames a second.** Chapter 3's rule needs one definition, or the game would never drop to 30: steam, clouds and autos move all the time. So 60 fps runs while a finger is down, the camera is panning, zooming or gliding, a build or bulldoze effect is playing, payday coins are flying, or a celebration is on screen, and for 3 seconds after. Ambient motion (clouds, steam, birds, movers, rain, the day-and-night tint) never counts. Low quality always runs at 30. An iPhone in Low Power Mode holds Safari to 30 fps anyway (a Safari engineer confirmed this is intended).

### For the builder
```ts
// src/host/clock.ts: pure and unit-tested
export const TICK_MS = 100;            // 0.1 s of game time at ×1
export const TICKS_PER_MONTH = 600;
const MAX_SIM_MS_PER_FRAME = 250;      // chapter 1's frame-step cap
export function advance(c: Clock, nowMs: number, speed: 0 | 1 | 2 | 3) {
  const realMs = Math.max(0, nowMs - c.lastMs);
  c.lastMs = nowMs;
  c.acc += Math.min(realMs * speed, MAX_SIM_MS_PER_FRAME);
  const ticks = Math.floor(c.acc / TICK_MS);   // at most 3, because acc stays under 100 after
  c.acc -= ticks * TICK_MS;
  return { ticks, alpha: c.acc / TICK_MS };    // alpha: how far into the next tick, for smooth movers
}
```
- **The clock keeps its own time** from `performance.now()`, not Phaser's `delta`. Phaser smooths its delta: in the 4.2.1 source, for about 120 steps after a resume or regaining focus, and the whole time the game is out of focus, it caps each delta at its target frame time (1000 / `fps.target`, about 16.7 ms at the default 60), then averages over the last 10 frames. At the 30 fps cap with the target left at 60, real 33 ms frames would be cut to about 16.7 ms, running the city at half speed during those steps. A unit test checks that 600 ticks pass in 60 s ± 1 s at both 30 and 60 fps, and `?perf` shows the measured month length, including right after switching apps.
- In `CityScene.update()`: call `host.advance(advance(clock, performance.now(), speed))`, drain the events, then place movers between their tick positions using `alpha` (chapter 4).
- Timers count ticks (the chai stall's 5 s build is 50 ticks), so fast-forward speeds them up too. `state.calendar.started` turns true in the tick after the first home finishes, emitting `calendarStarted`. A test: a road and a zoned home built at tick 0 finish while the calendar is still held. Another: a zoned lot next to a road with power has a level-1 home within 80 ticks.
- `src/platform/lifecycle.ts`: on `visibilitychange` to hidden and on `pagehide`, pause, call `saveNow()` and suspend audio. On becoming visible again, or on `pageshow` with `persisted: true`, run `offline.ts` and restore the speed. The cold-start path is in the boot order (section 7).
- `lastSeenAt` is stamped on every save (after commands, at payday, on hide), as chapter 1 asks.
- `src/render/framerate.ts` is the only file that touches the frame limit. It calls `game.loop.setFPSLimit(30)` or `(60)` only when the mode changes, because each call restarts the browser's animation loop. Never leave the limit at 0 (no limit): many cheap Android phones have 90 Hz screens and would draw 90 frames a second. `?perf` shows the current cap.
- Sim time budgets are in one table in section 8.

## 5. A Web Worker for the simulation

**Not now: measure first.** Our map has only 4,096 tiles. A full road search over it is a few thousand small steps, probably well under a millisecond on a cheap phone (our estimate). A worker adds real complexity: every command becomes a message, the drawing works from a copy, and bugs are harder to see. So we build the sim so that it *can* move, and move it only when the cheap Android phone shows we must (the trigger is in section 8's table). The likeliest cause would be a bigger map or a second district.

### For the builder
- True from day one: state, commands and events are plain data; the sim has no clock and no `Math.random`; everything talks to a `SimHost` interface whose only version is `LocalHost`.
- `WorkerHost`, if needed: `new Worker(new URL('./sim.worker.ts', import.meta.url), { type: 'module' })`, bundled by Vite, with about 50 lines of hand-written messages and no library.
  - At start, post the whole state once (about 100 KB; the browser copies it).
  - Main to worker: `{ type: 'cmd', seq, cmd }`, `{ type: 'preview', seq, cmd }`, `{ type: 'speed', speed }`, `{ type: 'advance', ticks }`.
  - Worker to main, at most once per frame: `{ events, changed, layers, small }`, plain copies (a 4 KB layer copies in microseconds, so no transfer tricks), where `small` holds wallets, tier and calendar for the HTML. Chapter 4's characters also read the flow fields, residents and jobs per tile, and the traffic map, so `layers` carries those too.
  - Previews go through the worker and come back a frame later, which is fine during a drag. `apply()` can still refuse in the worker after a good preview (money changed in between), and the UI shows that refusal as a normal toast.
- No `SharedArrayBuffer`: it needs COOP and COEP headers, which GitHub Pages can't send. A service-worker workaround exists, but one user reported in 2025 that it had stopped working, at least in Firefox, and we don't need it anyway.
- The same `tick()` runs in Node tests, in the page and in the worker. Section 9's determinism tests run on both hosts.

## 6. Saving

### The plain picture
Your city saves itself quietly: after every action you confirm, at every payday, and the moment you leave. It goes into the phone's browser database, so there's no file to look after. Every save carries a version number, so when the game updates, old saves are upgraded automatically.

**The weak spot is iPhone Safari.** Safari deletes everything a website has stored, saves included, when you haven't tapped on that site during your last 7 days of using Safari (with Safari's tracking protection on, which is the default). It is counted in days you use Safari, not calendar days. A game added to the Home Screen is different: it has its own storage and its own day counter, and WebKit says it doesn't expect such apps' data to be deleted. Asking the browser to "keep this site's data" (`navigator.storage.persist()`) helps a little, but Safari and Chrome can quietly say no, and no source says it stops the 7-day rule. So on iPhone, only two things truly protect a city: playing from the Home Screen, and a backup copy.

1. **At ₹1 lakh net worth** (chapter 1's minute-10 "Saved." moment), the game asks the browser to keep its data, and on iPhone Safari it suggests **Add to Home Screen**. The city is still small, and the walk-through is over.
2. **Bring my city.** The Home Screen game starts with empty storage, separate from Safari's. So the hint comes with a one-tap way to carry the city across (section 6's builder notes).
3. **Save a copy:** a small backup file you can keep in Files or send to yourself on WhatsApp, plus a **Copy city code** button. Either one brings your city back on any phone or computer.
4. In iPhone Safari, when a session starts and the last copy is more than 7 days old, a gentle reminder appears. Settings shows "Last copy saved: 12 days ago".

Chapter 5 designs these screens and their wording; the advisor can say "Saved!" in their own voice (chapter 4 designs the advisor).

A broken save is never deleted. The game loads the newest good backup, says so plainly, and keeps the broken one so a later fix can rescue it.

**What's saved:** chapter 1's list (format version, mode, difficulty, calendar, random-number state, tile layers, both wallets, businesses with purchase counts, stakes, loans, the unlocked list, goals and pins, chapter stars, `lastSeenAt`). Also:
- each owned business's position, facing, level and price level;
- transport lines with their stations in order, underground sections and routes; the airport stage;
- landmark building progress; build timers; lake levels; the traffic map; whether the calendar has started;
- the tick, city name, speed and camera position;
- the undo list, so chapter 1's "undo anything since the last payday" survives a reload (it is cleared at every payday, so it stays small);
- a district id, so a second district later is cheap (section 8).

Coverage, power and water aren't saved; they are recomputed on load in milliseconds.

**How big:** the tile layers take 9 bytes a tile (about 37 KB). With chapter 2's saved number maps (traffic and its half-built copy, flood depth, happiness, pleasantness and others) and records, a city comes to **about 150 to 200 KB** (chapter 2's estimate). Three cities with four backups each stay under 3 MB. A gzipped backup file is much smaller, perhaps 30 to 60 KB (our estimate; measure a real Town-tier city).

### For the builder
- `src/save/store.ts` uses `idb`, a tiny IndexedDB helper (about 1.2 KB compressed, ISC licence; `check:licences` still checks it on install). Database `game`, version 1, three stores: `saves` (key: slot), `backups` (`slot:0` to `slot:2`, plus `slot:daily`) and `quarantine` (never emptied automatically). IndexedDB stores typed arrays directly, so autosave needs no JSON.
- `requestSave()` after every applied command, at most one write every 2 s; `saveNow()` at payday and when the page hides. Every 10 minutes of play, copy the save into the next backup slot, and refresh `slot:daily` at most once a real day, so one backup is always older than a fresh bug.
```ts
interface SaveFile {
  formatVersion: number;  // starts at 1
  gameVersion: string;    // package.json version + git SHA
  savedAt: number;        // Date.now(), host side only
  lastSeenAt: number;     // stamped on every save
  meta: { cityName: string; mode: 'career' | 'freebuild' | 'challenge';
          population: number; netWorth: number; year: number; month: number };
  view: { speed: 0 | 1 | 2 | 3; cameraX: number; cameraY: number; zoom: number };
  undo: UndoRecord[];     // since the last payday
  ui: UiRecord;           // outside State, so never in the fingerprint: advisor lines said and their cooldowns (chapter 4), tutorial progress (chapter 5)
  state: State;           // plain data with typed arrays
}
```
- `migrations[n]` turns version n into n + 1 as a pure, tested function. Loading runs them in order, then `validate.ts` checks array lengths, whole-rupee wallets and known ids. A save newer than the game (from an old cached version) is refused and never overwritten. Before running a migration, the game keeps the old save as a `slot:premigration` backup, so a rolled-back game loads it while the newer save waits untouched; when the fix returns, the save with the newest `lastSeenAt` loads and the other is offered under Load a copy (chapter 9).
- Between releases, a pull request may change `State` only by adding fields with deterministic defaults, which loading fills in, so `formatVersion` stays the same. Each release bumps `formatVersion` once, adds one migration, and commits one fixture from a real played city, `src/save/fixtures/v<N>.citysave`. A change that can't be additive waits behind its flag until the release pull request (chapter 9).
- Load order: the main save, the newest valid backup, "Load a copy", a new city. Say which one was used, and move broken saves to `quarantine`.
- **Test scenes never save over your city.** `?demo`, `?stress`, `?dusk` and `?rain` keep their save in memory only and show a "Test mode: not saved" badge. `?perf` and `?simprof` are only overlays, so they work on the real city. A unit test covers the boot logic.
- **One tab at a time**, if the browser has Web Locks: `navigator.locks.request('city', { ifAvailable: true }, ...)`. If another tab holds it, show "Your city is open in another tab" with **Play here instead**, which takes the lock with `{ steal: true }`. The tab that loses the lock stops saving at once and shows "Your city was opened somewhere else. Tap to reload." Release the lock on `pagehide`, because an old tab asleep in the background would otherwise hold it for ever.
- **Backup file:** JSON with typed arrays as base64, gzipped with `CompressionStream`, named like `my-city-2026-12-24.citysave`, shared with `navigator.share({ files })` or downloaded. The city code is the same bytes in base64 with a `HYD1:` prefix, tens of thousands of characters: fine to paste, not to type.
- **Safari needs the tap.** Safari allows sharing and copying only straight after a tap, and waiting for gzip first loses that permission. So build the backup file and the code ahead of time, when the Settings or save screen opens and again after each autosave, and call `share()` or `clipboard.writeText()` directly inside the tap handler. (`navigator.clipboard.write([new ClipboardItem({ 'text/plain': promise })])` is an alternative for copying.)
- **Imports** are untrusted: refuse files over 2 MB, stop decompressing after 5 MB, validate like a load, and confirm before replacing a city.
- **Bring my city:** in Safari, the hint's **Move to Home Screen** button copies the city code (prepared ahead, as above). The Home Screen game's first screen offers **Paste my city**, which calls `navigator.clipboard.readText()` inside the tap; Safari confirms with its own Paste button.
- Call `navigator.storage.persist()` once, at ₹1 lakh, if `persisted()` is false. Firefox shows a prompt; Chrome and Safari approve or refuse quietly. WebKit decides by heuristics such as whether the game was opened from the Home Screen, so expect a refusal in a normal Safari tab. Show the result in `?perf`.
- On `QuotaExceededError`: keep playing, drop the oldest backups, and ask the player to save a copy.

## 7. Loading and assets

### The plain picture
A cream loading card with a progress bar shows while chapter 3's start-up pictures download. Later, a service worker keeps a copy of the game on the phone: it then opens in a second or two, works on the Metro with no signal, and downloads only what changed in an update. Updates never interrupt you: a new version is picked up the next time the game starts fresh, and says "Updated!". The service worker comes late (section 15), because a mistake in one can keep players stuck on an old version. It also gets a kill switch.

| Download (maximum) | High | Low |
|---|---|---|
| JavaScript, gzipped | Phaser (size measured on step 1 now) plus at most 150 KB of our own code | Same |
| Fonts on first load | 150 KB | 150 KB |
| Start-up sounds: the few UI effects only (chapter 6) | 300 KB | 200 KB |
| Start-up art: `ground`, `town`, `civic`, `shadow` | 5 MB | 2 MB |
| **Total before you can play** | **about 6 MB** | **about 3 MB** |
| `landmarks` art, loaded after the start | 3 MB | 1 MB |
| All art (chapter 3's cap) | 8 MB | 3 MB |

Music and ambience load after play starts, and music only for the styles in use, with one style's instruments unpacked at a time; chapter 6 sets their sizes. A web-games portal (Poki) asks for under 8 MB at the start.

### For the builder
- **Boot order** in `main.ts`:
  1. Read settings from `localStorage` (quality, language, sound); start error capture (section 13).
  2. If a service worker update is waiting, tell it to take over and reload once. This happens only here, before any city exists, never mid-session.
  3. Check the device (WebGL, `MAX_TEXTURE_SIZE`, IndexedDB); if anything is missing, show the update card.
  4. Run the crash guard (section 8). Note a test-scene flag (section 6).
  5. Take the Web Lock if available; open the save store; load, migrate and validate.
  6. Run `offline.ts` with the save's `lastSeenAt` and `Date.now()`, and prepare the "While you were away" card if the player was away 10 minutes or more. This is the most common return on an iPhone, because Safari often throws away hidden tabs.
  7. Start `new Phaser.Game({ type: Phaser.WEBGL, audio: { noAudio: true }, scene: [PreloadScene, CityScene] })` (Phaser's own sound stays off; chapter 6 uses plain Web Audio), plus `StressScene` with `?stress`.
  8. `PreloadScene` loads `art/index.json`, the chosen pack's start-up atlases, the manifest and the UI sounds, moving the HTML progress bar on the loader's `progress` event.
  9. `CityScene` starts and shows the away card; `landmarks` and the music load in the background.
- WebGL only, because the art needs tint and batching. With no WebGL, show an HTML card: "This browser can't run the game; try Chrome or Safari". On `webglcontextlost`, save, then show "Tap to continue", which reloads. If an atlas fails to load, fall back to step-1 pictures and show a toast.
- Keep `base: './'`. It works under GitHub Pages' sub-path and inside app wrappers. Build URLs from `import.meta.env.BASE_URL`.
- **Hashed file names.** Vite already hashes the JS and CSS. `art:pack` writes `town@0.75x.<hash8>.webp` and its JSON, plus `public/art/index.json`, which maps `town@0.75x` to the real names, so unchanged atlases are never downloaded again. This adds a hash to chapter 3's file names.
- **Service worker:** `vite-plugin-pwa` in `injectManifest` mode, with our own short `src/sw.ts` using `workbox-precaching` (both MIT; `check:licences` confirms). This avoids hand-building a fixed-name worker file and its file list, the commonest source of "stuck on an old version".
  - Install: cache the file list, start-up files first.
  - Fetch: hashed files from the cache first; `index.html` and `art/index.json` from the network first, falling back to the cache after 3 seconds.
  - Activate: delete files no longer on the list. A waiting update only takes over at boot step 2, because a Home Screen app on iPhone is usually suspended, not closed, so "when every tab closes" may never come.
  - Kill switch: a documented `sw.js` that unregisters itself and empties its caches.
  - Not registered inside the Capacitor apps. Note that Safari's 7-day rule deletes the service worker and its cache too, so the first visit after that downloads everything again.
- `manifest.webmanifest` (`display: standalone`, portrait, the theme colour from `palette.json`, 192 and 512 px icons rendered from the chai stall) and an `apple-touch-icon` replace the emoji favicon.
- Put Phaser in its own long-lived file (Vite's chunk options). `scripts/check-size.ts` fails CI when gzipped sizes go over the table. It counts only what loads before play: chunks that load later, such as chapter 6's music scores, don't count towards the 150 KB.

## 8. Performance and memory

### The plain picture
Two things can go wrong on a phone. It can stutter, or iPhone Safari can run short of memory and reload the page, sometimes over and over. We set budgets, measure on real phones at every step that adds art or a system, and guard against the reload. Before anything changes, we measure step 1 itself on both test phones, so we know where we started.

| Budget | Target (pass) | Warning: optimise first | Move the sim to a worker |
|---|---|---|---|
| Sim time per frame at ×3 on the cheap Android, `?stress`, averaged over each second | 3 ms | Over 3 ms | Over 4 ms for a whole minute, after optimising |
| Slowest single tick (usually the month tick) | 8 ms | Over 8 ms | Over 16 ms (a visible hitch at 60 fps) |
| Frame time | 33 ms (30 fps) on Low on the cheap Android; 20 ms (50 fps) on High on the oldest iPhone (chapter 3) | | |
| HTML updates | 2 ms; panels refresh at most 4 times a second | | |
| JavaScript memory | 100 MB; the sim's own state under 2 MB | | |
| Textures, sprites, draw calls, movers, rain | Chapter 3's table (about 76 MiB of textures on High, 22 MiB on Low, with chapter 4's `movers` and sky pages and chapter 5's 1024² icon sheet, which chapter 9 counts as 4 MiB on both) | | |

The gap between 3 and 4 ms is room to optimise (slicing, caching) before taking on a worker. Chapter 2 may tighten the sim numbers.

**The reload guard.** If the game was closed while you were playing, the next start notices, switches to Low and says: "The game closed unexpectedly last time, so I switched to Low quality to keep it smooth. You can change this in Settings." The same marker also catches a flat battery, so the wording doesn't blame memory. A second time within 10 minutes also hides props, raises the minimum zoom to 0.4, and holds the landmark atlas back until a landmark is on screen.

**Low quality** is chapter 3's setting, with one change. Chapter 3 suggests Low with a toast when `navigator.deviceMemory` is 2 or less. But by then a 2 GB phone has already downloaded the 5 MB High pack and loaded about 68 MiB of textures, on exactly the phone most likely to crash. So **on the very first start, a phone reporting 2 GB or less starts on Low** (this browser value exists in Chrome-based browsers). The toast stays for the speed case, using chapter 5's rule. It counts only frames drawn in 60 fps mode (High holds 30 fps whenever nothing moves, so a plain average under 40 fps would catch every phone), after the first 5 seconds so loading doesn't count. Once 20 seconds of those frames have been seen, it suggests Low if more than 25% of them took longer than 25 ms. Chapter 3 now says the same. Changing quality saves and reloads the page, the cleanest way to free picture memory. Chapter 5 designs the switch.

**Words on the map.** Each Phaser Text object has its own small texture, which costs memory and usually its own draw call. So `labels.ts` keeps a fixed pool, at most 8 thought bubbles and 3 payday labels (chapter 1's "at most 3 businesses"), and only changes their words. `?stress` counts them in its draw calls, in Telugu too. If they break chapter 3's 25-call night budget, thought bubbles become HTML elements placed over the map. Chapter 4 sets how many bubbles show.

**A second district** (chapter 1's question). Technically, the safe way is a separate 64×64 map you travel to, with one district drawn and fully simulated at a time and the others summed up monthly. One bigger map is worse: 128×128 has 4 times the tiles in memory, in saves and in every network search. Saves carry a district id from the start. Whether and when is chapter 9's call.

### For the builder
- `?perf` works on any city. It shows fps and the current cap, frame time (median and slowest 5%), sim time, ticks per frame, the measured month length, draw calls, sprites, atlas pages, `persist()` status, decoded sound and the kept music bytes (chapter 6) and, where the browser offers it, JavaScript memory. Sim time is total time over one second divided by frames, plus the slowest month tick, because Safari's timer is too coarse to time a single short tick.
- `?stress` (chapter 3) also runs the sim at ×3 and has a **Copy results** button. It copies one line with the device, browser, quality, Low Power Mode (asked once, as iPhone pages can't read it) and the numbers, to paste into `docs/perf.md` or send on WhatsApp. Test iPhones with Low Power Mode off.
- `?simprof` (chapter 2) shows the milliseconds each of the 20 day slots takes, so you can see which job is slow when the sim budget is over. It averages over many game days, because Safari's timer is too coarse to time one slot.
- `crashGuard.ts` writes `{ since, quality }` to `localStorage` while the page is visible and clears it on hide and `pagehide`. If it is still there at start-up, the page died while visible.
- On Android, use Chrome's remote debugging over USB (`chrome://inspect`). On iPhone, Safari's Web Inspector needs a Mac; without one, `?perf` is enough.
- From chapter 9's step 3 (the new look) on, no step ships if `?stress` fails chapter 3's pass rules on either test phone. Step 0's spike and step 2 only measure, with step 1's own numbers as the floor.

## 9. Testing and CI

### The plain picture
Every change Claude makes passes the same checks on GitHub before it can go live. If any check fails, nothing is published and the last good version stays up. Then you play the change on your phone before it's merged.

### For the builder
CI runs on every pull request and every push to `main`:
1. `npm ci`, then `npm run gen -- --check` (chapter 3's generated palette files are up to date).
2. `npm run typecheck`, both configs.
3. `npm test` (Vitest):
   - unit tests for `src/sim`, `src/save`, `src/host/clock.ts`, `src/i18n` and chapter 3's pure render functions, on small hand-drawn maps like step 1's `cityFrom()` and seed 1591 elsewhere;
   - **determinism checks that never need updating:** seed 1591 plus 40 scripted commands for 6,000 ticks (10 game months), run twice, must give the same fingerprint; 3,000 ticks, then save, load and 3,000 more must equal 6,000 straight (a trick the research notes credit to Factorio's developers); once a worker exists, the same run on `LocalHost` and `WorkerHost`;
   - a stored `golden.hash`, checked only on pull requests labelled `refactor`, where it must not change (on feature work it changes every time, so it would be updated by reflex);
   - **respect test:** on the 6,000-tick run's final state and on small maps, every bulldoze, zone and build on a protected tile is refused, and no flood, fire or decline has changed one;
   - every save fixture migrates, validates and runs 600 ticks; test scenes never write to IndexedDB;
   - chapter 1's `settleMonth` money check, the folder-rule scan, chapter 8's banned-terms scan over every language file (from chapter 9's step 2), IndexedDB code on `fake-indexeddb`, and a Telugu and Hindi coverage report (never a failure).
4. `npm run balance:short`, once chapter 2's economy exists: chapter 2's scripted balance bot (`src/sim/balance.test.ts`) plays the first game hour (36,000 ticks) on seed 1591 and runs chapter 2's first-hour checks, such as ₹1 lakh before 12 minutes. The 3-hour run (`npm run balance`, 108,000 ticks, all of chapter 2's checks, including ₹1 crore between 2.5 and 3 hours) is started by hand from the Actions tab, and always before a roadmap step ships.
5. Licence checks:
   - `check:art`: chapter 3's manifest and licence checks;
   - `check:credits`: every sound has a `CREDITS` row under CC0 or CC BY, or is the game's own (`own-recording`, `code` or `score`, chapter 6), each with a proof file. Pixabay, Sonniss and BBC files stay out: chapter 6 reads Pixabay's licence as forbidding raw files in a public repository (the same reason chapter 3 dropped Quaternius);
   - `check:licences`: every npm package in the build is MIT, ISC, BSD, Apache-2.0, 0BSD, CC0 or OFL-1.1, and it writes `public/licences.txt` for the credits screen.
6. `npm run build`, then `check:size`, then `npm run audio:render` and `check:audio` (chapter 6): sound loudness and sizes, and on production builds every sound's review and every music piece's approval and likeness records.
7. **Smoke test:** Playwright opens the built game with `?demo` in headless Chromium launched with `--use-angle=swiftshader --enable-unsafe-swiftshader` (CI machines have no graphics chip, and recent Chrome no longer falls back to software WebGL by itself). It waits for a `ready` flag set only after the first WebGL frame, and fails on any console error or failed download, so it can't pass on the "can't run" card. The Playwright browser is cached between runs.
8. On `main` only: publish to GitHub Pages, as today.

**Determinism rules.** Step 1's mulberry32 generator keeps its state in `State`. Sim maths uses only `+ − × ÷`, `Math.floor`, `ceil`, `round`, `trunc`, `min`, `max`, `abs`, `sqrt` and whole-number bit operations, which give identical answers in every browser. `Math.sin`, `cos`, `exp`, `log`, `pow`, `hypot`, `atan2` and `**` may differ in the last digit between browsers, so the scan bans them. Cost curves such as ×1.07 per copy use repeated multiplication. The one exception is step 1's terrain generator, which uses `sin`, `atan2` and `hypot`: it runs once when a city is made, and saves store the resulting tiles, not just the seed (chapter 1). Looks that must survive a reload, such as which windows light up (chapter 3's seeded pick), come from `lookHash(seed, tile, salt)` in `src/render/`: a pure function of the city's seed and the tile, not `Math.random`, so a reloaded city looks the same and drawing code never writes to `State`. Short-lived effects, such as where an auto drives, may use `Math.random`, because they are never saved. No rule reads either, so looks can never change what grows or what anything earns.

**How every step stays playable.**
- `main` is always live; work happens in pull requests that pass CI.
- You play every change before it's merged. Claude runs `npm run dev -- --host`, and you open the address it prints on your phone over home Wi-Fi. That address is plain `http://`, not a secure context, so some features are missing there (table below). Every API in `src/platform` is feature-detected with a working fallback: no lock means play without one; no storage manager means skip `persist()`; no share means download; no clipboard means a text box to copy from.

| Feature | Phone over home Wi-Fi (`http://192.168…`) | Published site (`https://`) |
|---|---|---|
| The game, IndexedDB saves, settings | Works | Works |
| Web Locks, `persist()`, Share, Clipboard, `navigator.deviceMemory`, service worker | Missing (fallbacks run; set the quality by hand with `?quality=`, chapter 9) | Works (`deviceMemory` only in Chromium browsers) |

- After each merge that touches these, a short checklist on the published site, on both phones: Save a copy, Copy city code, Bring my city, two tabs, the `persist()` result, and an update arriving. (`@vitejs/plugin-basic-ssl` gives HTTPS at home if needed, but iPhones refuse service workers on its self-made certificate.)
- Unfinished features hide behind `src/data/flags.ts` and show as "coming in a later update" (chapter 1). Missing art falls back to step-1 pictures. Old saves always load.
- To undo a broken release, revert the merge; Pages republishes the previous version within minutes.
- Settings shows the version and build (for example `0.4.0 · a1b2c3d`), so every bug report names its build.

## 10. Devices we support

| Kind | We support | We test on |
|---|---|---|
| iPhone | iOS 17 or later: iPhone XS and XR (2018) and newer | The oldest: an iPhone XR (it stops at iOS 18, so it also tests an older Safari). An iPhone SE (2nd generation) runs iOS 26 and 27, so it can stand in for memory but not for the older Safari. Both have 3 GB (chapter 9's checked facts). Plus any recent iPhone |
| Android | Android 10 or later with an up-to-date Chrome (120 or later); Samsung Internet and Xiaomi's own browser checked once per step, because cheap Redmi and Galaxy phones are common in Hyderabad | A 2 to 3 GB phone, for example a Redmi A-series or Samsung Galaxy A0-series model |
| Desktop | The current and previous versions of Chrome, Edge, Firefox and Safari | Your computer |
| Tablets | They work, but aren't specially tuned | Now and then |

**Why iOS 17.** Safari 17 (2023) brought WebKit's current storage policy, including the "keep this data" request, and iOS 17 runs on every iPhone from 2018 on. The phones stuck on iOS 16 are the 2017 iPhone 8 and X. Today's iOS is iOS 27, which needs an iPhone 11 or an SE (2nd generation) or newer; the XS and XR stay on iOS 18 with security updates only. So testing on an XR also tests an older Safari. Older browsers get a friendly "please update" card instead of a broken game.

**Testing without owning every phone:**
- Every week: the cheap Android phone, the hardest target.
- At every step that adds art or a system: the oldest iPhone, borrowed if need be.
- Friends and family open the link with `?stress` (which never touches their saves), tap **Copy results** and WhatsApp the line to you.
- Chrome's device mode with CPU slow-down on your computer, for quick checks only, never for pass or fail.
- Cloud device labs for a one-off check on a phone nobody has. Some offer free plans for open-source projects (BrowserStack does; see decision 2).

### For the builder
- `vite.config.ts`: `build.target: ['es2022', 'safari17', 'chrome120', 'edge120', 'firefox121']`.
- `src/platform/device.ts` checks WebGL, `MAX_TEXTURE_SIZE` (chapter 3), IndexedDB and module support, and shows the update card if any is missing.
- Safari has no `requestIdleCallback`; use `setTimeout`.
- Android's back button leaves a web page. Each open panel adds a browser history entry, so back closes the top panel first (chapter 5 designs it).

## 11. Later: Android and iPhone apps

### The plain picture
Capacitor, a free open-source tool, can wrap this same game into store apps. We wait, because:
- the web link already reaches every phone, for free, with instant updates;
- **Google Play** charges a one-time US$25 (about ₹2,300 at about ₹92 to the dollar, chapter 9's check). A new personal account must also run a closed test with at least 12 testers, opted in for 14 days in a row, before it can publish, and new apps must target Android 16 (API level 36). Google's newer Android Developer Console also has a free, limited tier for up to 50 devices, which could help testing before paying;
- **Apple** charges US$99 a year (about ₹9,100; confirmed in chapter 9's check) and needs a Mac, because Xcode runs only on macOS. GitHub's standard cloud Mac machines are free for public repositories (larger ones are not), but a Mac, borrowed if need be, still helps with signing and debugging. Apple also requires a privacy-policy link, and its review can reject an app that is no more than "a repackaged website";
- each app doubles the testing.

**When:** after the full game is released (the owner decided on 24 December 2026 to stay web only until then), with saving and offline play long done. Start gathering the 12 Android testers (family, friends, a WhatsApp group) a month before.

**What changes in the apps:**
- Saves also go to a file in the app's own storage, behind the same `SaveStore` interface, because we haven't confirmed that an app's web storage is safe from clean-ups.
- Backups use the phone's share sheet.
- The app sets the phone's audio mode itself (chapter 6).
- No service worker: the files are already on the phone.
- Android's back button closes the top panel, then asks before leaving.

One unresolved forum thread describes a heavy Phaser 3 game that ran smoothly in desktop browsers but, wrapped this way as an Android app, showed blank textures, lag, a half-filled screen and the wrong orientation. Replies blamed asset paths starting with `/` (our relative `base: './'`, section 7, avoids those) or the game's own code rather than Capacitor. It is one report, not a known Capacitor problem, but the first app build still goes straight onto the cheap phone.

### For the builder
- Capacitor 9 needs Node 24 or later, Xcode 27 or later, Android Studio 2026.1.4 or later and Android API 26 or later. Its defaults are an iOS 16 minimum and Android SDK 37, so our own iOS 17 floor is the stricter one.
- `npx cap add android` creates `android/`, which is committed. Saves use Capacitor's Filesystem plugin. Play's "Data safety" form says no data is collected, and section 13's privacy page is reused.

## 12. Languages (feature 21)

### The plain picture
Telugu and Hindi letters join into combined shapes. Browsers handle this well, but some game text tools break it. So menus, cards, the advisor's lines and panels stay in HTML. Short labels on the map, such as thought bubbles and "+₹3,510", use Phaser's normal Text, which draws whole lines with the browser's own canvas text drawing, so letters join correctly, but only while letter spacing stays at 0: with any other spacing, Phaser 4.2.1 draws one character at a time, which breaks Telugu and Hindi letters apart. `?stress` shows Telugu labels so you can check. Bitmap fonts (letters pre-drawn as pictures) are never used for words.

**Fonts.** Baloo 2, which we already use, covers English and Hindi's Devanagari script. Baloo Tammudu 2 is the same family's Telugu version. Both use the free OFL licence and are served from our own site through Fontsource. The browser should download the Devanagari or Telugu part only when that text appears, because Fontsource's CSS uses `unicode-range`.

From the next step on, every new piece of text goes through a string table, even while only English exists. That's cheap now and painful later.

### For the builder
- `src/i18n/en.ts` is the master: `export const en = { 'wallet.city': 'City budget', 'wallet.tijori': 'Tijori', 'toast.cityShort': 'The city budget is short', ... } as const`. `te.ts` and `hi.ts` are `Partial<Record<keyof typeof en, string>>`; missing keys fall back to English.
- `t(key, vars?)` fills `{name}` placeholders and uses `Intl.PluralRules` for counts.
- Money: chapter 1's `formatShort()` with the unit word per language (L and Cr; లక్ష and కోటి; लाख and करोड़; chapter 8 checks the wording). Western digits in every language.
- Before creating any Telugu or Hindi Phaser Text, `await document.fonts.load('600 20px "Baloo Tammudu 2"')`. Put tall and deep marks in `testString` and add `padding: { top: 4, bottom: 4 }`. Typewriter effects step by whole letter clusters with `Intl.Segmenter`, never single characters. Keep `letterSpacing` at 0 on any Phaser Text that can show Telugu or Hindi, because any other value makes Phaser draw one character at a time; a unit test checks the text styles.
- `<html lang>` follows the language, and changing language saves and reloads. Chapter 9's step 29 names the translators: a Telangana Telugu speaker and a Hindi speaker who knows Hyderabadi usage.

## 13. Privacy and safety

The game has no accounts, no sign-in, no ads, no analytics, no tracking, no cookies, and no scripts or fonts from other websites. Your city lives only on your phone. It leaves only when you share a photo or a backup yourself. GitHub, which hosts the site, keeps ordinary server logs like any web host. A short privacy page in plain words goes into Settings now, because the app stores will require one later.

### For the builder
- Serve every file from our own site, with no CDNs.
- `localStorage` holds only settings (sound, quality, language, the date of the last backup, the crash marker); IndexedDB holds the saves.
- No automatic error reports. `errors.ts` listens to `window.onerror` and `unhandledrejection` and keeps the last error, and Settings has a **Copy debug info** button (version, device, browser, last error) that the player can choose to send.
- Treat imported saves as untrusted: size limits, validation, no `eval`, and text shown with `textContent`, never `innerHTML`.
- With no outside scripts, a Content-Security-Policy `<meta>` tag can be added in the built page, starting from `default-src 'self'; img-src 'self' data: blob:; worker-src 'self' blob:`, because Phaser makes some textures from `data:` and `blob:` addresses. The smoke test confirms nothing breaks.
- Photo mode (feature 19) takes pictures with Phaser's renderer snapshot, never by reading the canvas directly, which can come back blank. Chapter 8 covers sharing.

## 14. What we keep and what changes from step 1

| File | Keep | Change |
|---|---|---|
| `package.json` | Exact versions; the scripts `dev`, `build`, `preview`, `typecheck`, `test` | Lockfile, `.npmrc` and `engines`; scripts `gen`, `check:*`, `art:*`, `balance`, `golden:update`, `smoke`; packages `idb`, `@fontsource/baloo-tammudu-2`; for development `fake-indexeddb`, `@playwright/test`, `vite-plugin-pwa`, `workbox-precaching`, plus chapter 3's `free-tex-packer-core` and `sharp` |
| `vite.config.ts` | `base: './'`, the chunk-size warning | `build.target`; version and build id through `define`; the PWA plugin; Phaser in its own file |
| `tsconfig.json` | All the strict settings | Plus `tsconfig.sim.json` without the DOM |
| `index.html` | `#game`, top bar, toolbar, toast | A loading card; a manifest and icons instead of emoji; text through `t()` |
| `.github/workflows/ci.yml` | Runs on pushes and pull requests; publishes to Pages from `main` | `npm ci`; Node from `.nvmrc`; SHA-pinned actions with Dependabot; the new checks and the smoke test |
| `src/main.ts` | `pixelRatio()` (capped at 2, or 1.5 on Low), `fitToWindow()`, the `gesturestart` guard | Section 7's boot order; `Phaser.AUTO` becomes `Phaser.WEBGL`; three scenes; lifecycle hooks |
| `src/config.ts` | The values | Sim constants move to `src/data/config.ts`; render constants and `COLORS` to `src/render/config.ts`, generated from `palette.json` |
| `src/sim/city.ts` | Check before apply, the friendly refusals, `neighbourMask`, the prices | The `City` class becomes `State` plus pure functions; tiles become typed arrays; `onChange` becomes the event array; `cash` becomes two wallets |
| `src/scenes/CityScene.ts` | Camera, pan, pinch, effects | Split into smaller files; reads `State` and sends commands |
| `src/ui/hud.ts`, `src/audio/sfx.ts` | Toolbar, toast, the money bounce; the Web Audio sounds | Two wallet pills, `t()`, at most 4 refreshes a second; mute moves into shared settings |

## 15. When each piece arrives

Chapter 9 sets the exact roadmap; this is the technical order, so the next step isn't buried in plumbing. Chapter 9's merged order (its section 8) moves two pieces: format versions, migrations, validation, fixtures, one backup and quarantine come with the first autosave in its step 2, because autosave goes live then; and the cold-start away card waits for its step 4, when businesses first earn.

| When | Tech pieces |
|---|---|
| **The next step** (the first simulation step) | Lockfile, `npm ci` and pinned Node; the folder rule and scan; `State`, commands and events; the clock and the held calendar; IndexedDB autosave with `pagehide` and the cold-start away card; test scenes that never save; `?perf` and the step-1 baseline; string tables; run-twice and round-trip tests. Plus one small, early test: a save on `pagehide` really reaching IndexedDB on a real iPhone, the riskiest piece of all |
| **The saving step** | Format versions, migrations and fixtures; backups and quarantine; Save a copy, city code and import; `persist()`; the Home Screen hint and Bring my city; the Web Lock; the HTTPS checklist |
| **Chapter 3's art step** | `PreloadScene`, hashed atlases, `check:art`, `check:size`, pooled labels, then the 4.3.x upgrade before the day-and-night tint |
| **Before sharing the link widely** | Crash guard, smoke test, `check:licences`, privacy page, Copy debug info, error capture, manifest and icons |
| **Later** | Service worker and offline play; CSP; SHA-pinned actions; the balance bot (with chapter 2's economy); Telugu and Hindi fonts; a worker only if measured; Capacitor |

## 16. Decisions for the owner

**Decision 1: Should we buy test phones?**
- (A) Borrow only: phones from family and friends, plus free tools. It costs nothing, but a weekly test on a cheap Android phone is hard to arrange.
- (B) Buy one cheap Android phone with 3 GB (about ₹8,000 to ₹10,000 new, or ₹6,000 to ₹8,000 for an older or refurbished Redmi A-series; chapter 9's check, not yet on a retailer's page), and borrow an older iPhone, ideally an XR, for the checks at each step.
- (C) Buy both: that Android phone and a used 3 GB iPhone, an XR or an SE (2nd generation), for roughly ₹10,000 to ₹15,000 more (used iPhone prices not confirmed yet; one retailer lists an XR from about ₹15,500).

*Recommended: B.* The cheap Android phone is the hardest target and gets tested every week. The iPhone check is needed only at steps that add art or systems, and borrowing covers that. This is the only money the plan asks for until the app stores (section 11).

**Decision 2: What licence should the game's own code and art have?** The repository is public, so anyone can already read it.
- (A) All rights reserved (no licence file): people can read the code and play, but can't reuse the code or the art. The Blender scripts stay GPL, as chapter 3 requires, and the free kits keep their CC0.
- (B) Code under MIT, so anyone may reuse it with credit; art and Hyderabad content all rights reserved. This may qualify for free open-source plans from cloud device labs and other tools; A probably won't.
- (C) Everything open: code under MIT, art under CC BY 4.0.

*Recommended: A for now.* It keeps every option open: you can open things up at any time, but something released under an open licence stays open. Free device labs would only cover the occasional one-off check, so they aren't worth deciding for. If a lab you want needs it, switch to B.

## 17. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Phaser 3 code slips into a Phaser 4 game | A pinned version, the v4 guides in `node_modules/phaser/skills`, the type checker |
| An engine upgrade breaks the drawing | Upgrades go alone in one pull request, compared by frame time on both phones, easy to revert |
| Plumbing delays the fun | Section 15's tiers; the next step needs only the basics |
| The playtest over home Wi-Fi shows a white screen | Every browser feature is detected with a fallback; HTTPS-only features are checked after publishing |
| A test scene overwrites your city | Test scenes save in memory only, with a badge and a unit test |
| iPhone deletes a city after 7 days | The Home Screen hint, the backup file and code, reminders; `persist()` as a bonus only |
| Moving to the Home Screen loses the city | The hint comes at ₹1 lakh, with Bring my city |
| Safari refuses Share or Copy | Backup and code prepared before the tap |
| The away card never shows on a fresh start | `offline.ts` runs in the boot order, not only on returning to a tab |
| The city runs at the wrong speed | The clock keeps its own time; a test and `?perf` check the 60-second month |
| A broken save | Validation, rolling and daily backups, quarantine; saves are never deleted |
| An update can't read old saves | Format versions, migrations, fixture tests, refusing newer saves |
| Two tabs overwrite each other, or an old tab locks you out | A Web Lock with "Play here instead" |
| Safari reloads in a loop from memory | Chapter 3's budgets, Low on first start for 2 GB phones, the crash guard, the 10-minute iPhone test |
| The simulation stutters on cheap phones | Sliced work, one budget table, `?stress`, the worker as plan B |
| Different results on different phones | Determinism rules, run-twice and round-trip tests, saves that store tiles |
| A religious site is harmed by a bug | Protected tiles refused in `preview` and `apply`, and a test on every CI run |
| A service worker keeps players on an old version | It arrives late; a tested plugin; hashed names; `index.html` from the network first; updates only at boot; a kill switch |
| Downloads too big for mobile data | Budgets enforced in CI, the Low pack, landmarks and music loaded later |
| A bad build goes live | CI gates, the smoke test, playing on the phone before merging, a one-click revert |
| A licence mistake in code, art, sound or fonts | `check:licences`, `check:art`, `check:credits` without Pixabay for now |
| The app stores cost money and time | Web only until the full game is released (the owner's decision); testers gathered early |
| Telugu and Hindi text breaks or costs draw calls | HTML text, pooled Phaser Text with letter spacing kept at 0, never bitmap fonts, fonts loaded first, string tables from the next step |
| Battery drain and heat | 30 fps when idle with a clear rule for "moving", never unlimited fps, the Low setting, chapter 3's heat check |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Phaser 4.3.0 came out on 10 December 2026, drawing shapes with signed distance fields | Confirmed: heading "Version 4.3.0 - Arrakis - 10th December 2026"; the shape change alters their look and can be turned off for the game (`render: { sdfShapes: false }`) or per object; also a World3D object (so chapter 3's "3D feature" is right), Sky, gradient fills and a Canvas fallback under `AUTO`; `Phaser.WEBGL` still throws without WebGL | [Phaser 4.3.0 changelog](https://unpkg.com/phaser@4.3.0/changelog/v4/4.3/CHANGELOG-v4.3.0.md) |
| 4.3.0 fixes tint black boxes, Text padding and a texture leak; changes timelines, drag-end, renameTexture and the loader's base URL | Confirmed: every item is in the official changelog; `setStyle` also sets line and letter spacing; `render.sdfShapes` defaults to true | [Phaser 4.3.0 changelog](https://unpkg.com/phaser@4.3.0/changelog/v4/4.3/CHANGELOG-v4.3.0.md) |
| Phaser 4.2.1 came out on 9 July 2026, MIT licence | Confirmed: heading "Version 4.2.1 - Giedi - 9th July 2026"; `package.json` says `"license": "MIT"` (the LICENSE file itself not opened) | [Phaser 4.2.1 changelog](https://unpkg.com/phaser@4.2.1/changelog/v4/4.2.1/CHANGELOG-v4.2.1.md), [Phaser 4.2.1 package.json](https://unpkg.com/phaser@4.2.1/package.json) |
| The Phaser package ships a `skills/` folder of guides | Confirmed: exactly 28 guide folders, including `v3-to-v4-migration` and `v4-new-features` | [phaser@4.2.1 skills folder](https://app.unpkg.com/phaser@4.2.1/files/skills) |
| The frame limit can change while the game runs | Confirmed: `game.loop.setFPSLimit()` since 4.2.0; the skip-frames fallback was dropped | [TimeStep.js](https://unpkg.com/phaser@4.2.1/src/core/TimeStep.js) |
| Phaser holds its delta near 16.7 ms for about 120 frames after a resume | Corrected: after a resume or focus (`_coolDown` = `panicMax`, 120), and the whole time the game is out of focus, it caps each delta at the target frame time (1000 / `fps.target`, about 16.7 ms at 60), then averages over 10 frames. With the target at 60 and a 30 fps cap, the city would run at half speed for those steps; our own clock avoids it | [Phaser 4.2.1 src/core/TimeStep.js](https://unpkg.com/phaser@4.2.1/src/core/TimeStep.js) |
| Safari deletes a site's stored data after 7 days without a visit | Corrected: 7 days of Safari use without interaction, with tracking prevention on (default); service workers and caches go too; Home Screen apps have their own day counter, and WebKit doesn't expect their data to be deleted | [WebKit blog](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) |
| `persist()` is granted quietly by Chrome and Safari | Confirmed (as worded in the text): they approve or refuse quietly and Firefox prompts; MDN says it protects only against eviction under storage pressure, and no source says it exempts a site from the 7-day rule; WebKit grants it by heuristics such as being opened from the Home Screen | [MDN Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria), [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/) |
| A Home Screen web app on iPhone has storage separate from Safari's | Confirmed: "by design", a WebKit engineer says in the still-open bug; Home Screen apps have their own day counter, and WebKit doesn't expect their data to be deleted | [WebKit bug 181849](https://bugs.webkit.org/show_bug.cgi?id=181849), [WebKit blog: Full third-party cookie blocking and more](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) |
| iOS 17 runs on iPhone XS, XR and newer; iPhone 8 and X stop at iOS 16 | Corrected: today's iOS is 27 (iPhone 11 or SE 2nd generation and newer); the XS and XR stop at iOS 18 | [Apple: iOS 18](https://support.apple.com/en-us/104985), [AppleInsider](https://appleinsider.com/articles/26/06/08/ios-27-keeps-iphone-11-and-newer-compatibility), [MacRumors](https://www.macrumors.com/2026/09/14/ios-27-compatible-iphones/) |
| iPhone XR and SE (2nd generation) have 3 GB | Confirmed (25 December 2026): Apple doesn't publish RAM; software analysis shows 3 GB for both | [MacRumors: iPhone SE vs XR](https://www.macrumors.com/guide/iphone-se-vs-iphone-xr/), [9to5Mac RAM list](https://9to5mac.com/2023/11/18/iphone-ram-list/) |
| Low Power Mode holds Safari to 30 fps | Confirmed (a Safari engineer, not Apple documentation) | [WebKit bug 215745](https://bugs.webkit.org/show_bug.cgi?id=215745), [Motion](https://motion.dev/blog/when-browsers-throttle-requestanimationframe) |
| GitHub Pages can't send COOP and COEP headers | Confirmed: requested since March 2022, "No ETA" from GitHub in July 2023, nothing shipped by October 2026 (a community discussion, not official docs); the service-worker workaround was reported broken in Firefox in 2025, and we don't need it | [GitHub Community discussion 13309](https://github.com/orgs/community/discussions/13309) |
| `Math.sin`, `pow`, `atan2` and others can differ between browsers; basic arithmetic and `sqrt` don't | Confirmed (secondary sources) | [stdlib](https://dev.to/stdlib/whose-maths-is-it-knc), [bounce issue 8](https://codeberg.org/perplexdotgg/bounce/issues/8), [ES5 Math](https://es5.github.io/x15.8.html) |
| `CompressionStream('gzip')` works in Safari 16.4+, Chrome 80+, Firefox 113+ | Confirmed | [caniuse](https://caniuse.com/mdn-api_compressionstream) |
| Safari has no `requestIdleCallback`; Web Locks from Safari 15.4 | Corrected: the first part is confirmed; Web Locks versions weren't checked, so the code detects the feature | [caniuse](https://caniuse.com/requestidlecallback) |
| Transferring a buffer moves it without copying | Confirmed (25 December 2026): an `ArrayBuffer` transfer is a zero-copy move; no longer used (plain copies instead) | [MDN: Transferable objects](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects) |
| Google Play: US$25 once; 12 testers for 14 days; target API 36 | Confirmed: a US$25 one-time fee; personal accounts made after 13 November 2023 need at least 12 testers opted in continuously for 14 days; new apps and updates target API 36 from 31 August 2026 (the extension to 1 November 2026 has passed); the Android Developer Console's limited distribution is free for up to 50 devices and needs a personal account | [Testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en), [Target API](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en), [Get started](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en), [Android Developer Console](https://support.google.com/android-developer-console/answer/16604405?hl=en) |
| Apple guideline 4.2 (repackaged websites) and 5.1.1 (privacy link) | Confirmed | [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) |
| Apple costs US$99 a year and builds need a Mac | Confirmed (25 December 2026): US$99 per membership year; builds need Xcode 27, which is macOS-only (Apple's page doesn't state the Mac rule) | [Apple Developer Program](https://developer.apple.com/programs/whats-included/), [Capacitor 9](https://capacitorjs.com/docs/updating/9-0) |
| Capacitor 9 needs Node 24, Xcode 27, Android Studio 2026.1.4, API 26 | Confirmed: Node 24+, Xcode 27+, Android Studio 2026.1.4+, `minSdkVersion` 26, iOS 16.0+; the template sets compile and target SDK 37 | [Capacitor: Updating to 9.0](https://capacitorjs.com/docs/updating/9-0) |
| Capacitor-wrapped Phaser games showed white screens on Android | Corrected: one unresolved Phaser 3 thread about a heavy 2560×1440 multiatlas game (blank textures, lag, half-filled screen, wrong orientation); replies blamed leading-slash asset paths or the game code, not Capacitor. Not a general Capacitor problem | [Phaser Discourse: Phaser 3 + Capacitor Android APK: white screens, texture rendering failures](https://phaser.discourse.group/t/phaser-3-capacitor-android-apk-white-screens-texture-rendering-failures-and-orientation-issues/15571) |
| `idb` is about 1 KB under ISC; `fake-indexeddb` and Playwright are Apache-2.0 | Confirmed: `idb` is about 1.19 KB brotli-compressed, ISC; `fake-indexeddb` and Playwright are Apache-2.0. Not checked: the licence of the Chromium build Playwright downloads | [idb (GitHub)](https://github.com/jakearchibald/idb), [fake-indexeddb (GitHub)](https://github.com/dumbmatter/fakeIndexedDB), [Playwright (GitHub)](https://github.com/microsoft/playwright) |
| Baloo 2 covers Latin and Devanagari under OFL; Baloo Tammudu 2 covers Telugu | Confirmed (Tammudu in chapter 3); downloading only the needed script part is confirmed too (25 December 2026): Fontsource's CSS uses `unicode-range` | [Fontsource: Baloo 2](https://api.fontsource.org/v1/fonts/baloo-2), [Fontsource: Baloo Tammudu 2](https://fontsource.org/fonts/baloo-tammudu-2/about), [Fontsource: install](https://fontsource.org/docs/getting-started/install) |
| HTML and Phaser Text join Telugu and Hindi letters correctly; bitmap fonts don't | Corrected: Phaser Text draws whole lines with canvas `fillText`, so the browser joins them, but with `letterSpacing` not 0, Phaser 4.2.1 draws one UTF-16 unit at a time and breaks them, so it stays at 0 (and typewriters step by clusters). Bitmap fonts map single characters to pictures, though no doc says outright that they don't join | [Phaser API docs: Text](https://phaser.io/oss/docs/api-documentation/class/gameobjects-text), [Phaser 4.2.1 Text.js source](https://unpkg.com/phaser@4.2.1/src/gameobjects/text/Text.js) |
| iPhone Safari reloads memory-heavy pages, with no published limit | Confirmed in chapter 3 (a user bug report) | [WebKit bug 300782](https://bugs.webkit.org/show_bug.cgi?id=300782) |
| Poki asks for under 8 MB at the start | Corrected (25 December 2026): the 8 MB target is confirmed (Poki's engine guide says 5 MB at first, 8 MB in total); no source gives "a couple of percent lost per MB", so the text no longer says it | [Poki requirements](https://sdk.poki.com/new-requirements), [Poki: web game engines](https://developers.poki.com/guide/web-game-engines) |
| US$25 is about ₹2,300, US$99 about ₹9,100; phone prices | Corrected (25 December 2026): the rupee was about 92 to the dollar in December 2026, so US$25 is about ₹2,300 and US$99 about ₹9,100 (the table's old figures were ₹2,100 and ₹8,500). Phone prices still not confirmed (searched 25 December 2026; retailer prices conflict) | [Pound Sterling Live: USD/INR 2026](https://www.poundsterlinglive.com/data/currencies/usd-pairs/USDINR-exchange-rate/history/2026) |
| Step 1 pins phaser 4.2.1, typescript 7.0.2, vite 8.3.6, vitest 5.1.0, Baloo 2 5.3.0; has no lockfile; CI uses `lts/*` and `npm install` | Confirmed by reading `package.json` (`@fontsource/baloo-2` 5.3.0), the repository root (no lockfile) and `ci.yml` (`actions/setup-node` with `lts/*`, `npm install --no-audit --no-fund`) | Local check |
| Pocket City used Phaser; Unity's mobile web targets high-end phones; GitHub's Mac runners are free for public repositories | Corrected: Pocket City very likely used Phaser (its developer's 2017 forum post; Pocket City 2 moved to Unity); Unity's blog said good results on high-end phones from the last two or three years, with mobile browser support coming in Unity 6, so "targets high-end phones" is a fair paraphrase, not a quote; standard GitHub-hosted runners, macOS included, are free in public repositories, larger runners are not | [HTML5GameDevs: [WIP][Phaser] Pocket City](https://www.html5gamedevs.com/topic/33199-wipphaser-pocket-city-a-mobile-city-building-game), [Unity blog: Web runtime updates](https://unity.com/blog/engine-platform/web-runtime-updates-enhance-browser-experience), [GitHub Docs: GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [GitHub Docs: GitHub-hosted runners reference](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) |

## Review notes

- The tick schedule now separates fast growth of newly zoned lots (30 to 80 ticks) from the monthly upgrade check, and a held-calendar state lets roads and homes go up before the first month starts, as chapter 1's walk-through needs.
- Transport and the business owner now have a home in code and saves: transit, landmark and tourism modules, an underground layer and view, line drawing, stakes, upgrades, price levels and seasonal specials.
- The clock keeps its own time and uses `setFPSLimit`, "moving" is defined for the 30 fps idle rule, and the sim budgets are one table with a clear worker trigger.
- Fixed four ways the game would fail on real phones: missing features over home Wi-Fi, the away card never showing after a fresh start, test scenes overwriting real cities, and Safari refusing Share and Copy after an async step.
- The iPhone storage facts were corrected: 7 days of Safari use, Home Screen apps keep their own storage, and `persist()` can be refused. The Home Screen hint moved to the ₹1 lakh moment.
- The Phaser 4.3.0 facts come from the changelog: chapter 3's 3D feature is real (World3D), and the upgrade is timed before the day-and-night tint, compared by frame time.
- Added a "when each piece arrives" table, a respect test for protected sites, every package in a pinned-versions table, Pixabay kept out of the licence allow-list for now, a daily backup, and saved undo records.
- Open departures from earlier chapters: speeds run more ticks (chapter 1), two file renames (chapter 1), hashed atlas names and Low on first start for 2 GB phones (chapter 3).
- Cross-checked on 24 December 2026 against the other chapters and updated to match them: the data folder lists chapter 2's and chapter 8's tables, `?simprof` joins the debug views, looks that must survive a reload use a seeded look hash instead of `Math.random`, and while paused only things with a build timer wait as plots, while roads and city services work at once.
- **Follows chapter 9's accepted review proposals (25 December 2026):** the frame-rate cap divides evenly into the screen's refresh rate (for example 45 or 30 on a 90 Hz screen), and a steady 30 is preferred to an uneven 50. `?perf` records the refresh rate and frame pacing, and a shimmer check runs while panning far out. Measured in step 0, built in step 3, checked at every release.

## Sources

Research notes:
- [Engine and open source](../../research/topics/engine-and-open-source.md)
- [Simulation](../../research/topics/simulation.md)
- [Controls, app stores and sound](../../research/topics/controls-app-stores-and-sound.md)
- [Extras](../../research/topics/extras.md)
- [Talks, player trends and process](../../research/topics/talks-player-trends-and-process.md)
- [Transport](../../research/topics/transport.md)
- [Factorio](../../research/games/factorio.md)
- [Pocket City 2](../../research/games/pocket-city-2.md)
- [Research index](../../research/README.md)

Plan and decisions:
- [Chapter 1: Gameplay and goals](01-gameplay-and-goals.md)
- [Chapter 3: The look](03-the-look.md)
- [Decisions](../../decisions.md)

Step 1 code read: `package.json`, `vite.config.ts`, `.github/workflows/ci.yml`, `index.html`, `src/main.ts`, `src/sim/city.ts`, `src/sim/rng.ts`, `src/sim/terrain.ts`, and the file sizes in `src/`.

External sources: the links in the Checked facts table above.
