# Factorio (with the Space Age expansion)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Factorio is a PC and Nintendo Switch game by Wube Software, a small studio in Prague. You crash on an alien planet and build a factory that runs itself: drills feed conveyor belts, belts feed machines, machines feed research, until you launch a rocket. It took eight years to reach version 1.0 (2020), has sold millions of copies without ever going on sale, and is about 98% positive on Steam. It is great because the loop is simple (find the bottleneck, fix it, grow) and the polish is obsessive. Huge factories stay smooth because the code only updates things that are actually changing, and every machine shows what it is doing with icons, animation and sound. The most useful lessons for our Hyderabad city game: first, make the city explain itself, with small icons over buildings that need a road, power or customers, plus one-tap overlays. Second, keep the simulation cheap so cheap phones stay smooth: let idle buildings sleep and move vehicles along planned paths. Third, teach by doing: unlock new things when the player reaches milestones, show short tips that can be reopened, and choose fun over realism.

## At a glance

| | |
|---|---|
| Developer | Wube Software LTD., Prague, Czech Republic. Self-published. It started in 2012 as one person's hobby project. The founder is still company director and creative lead, and still writes code. It grew into a 'garage company' of 2 programmers and 1 artist, and the company was formally founded in September 2014 by two co-founders. The team works remotely across several countries (about page). |
| Released | Indiegogo crowdfunding ran 31 Jan to 3 Mar 2013 and raised EUR 21,626 against a EUR 17,000 goal. Alpha builds were sold on factorio.com before Steam. Steam Early Access opened 25 Feb 2016. 1.0 shipped 14 Aug 2020, brought forward from 25 Sep. 1.1 came in late 2020, and FFF #365 called it 'the final release of the vanilla game'. Switch version: 28 Oct 2022. The paid Space Age expansion and the free 2.0 update came out on 21 Oct 2024. Switch 2 Edition: 22 Dec 2025, with Space Age as DLC. 2.1 was announced in May 2026 as 'our last major update' (FFF #440), stayed experimental over summer 2026 and went stable on 23 Oct 2026 (FFF #449), with patches continuing into Nov 2026. The game is now in long-term support only: bug fixes, platform compatibility and modding. |
| Platforms | Windows, macOS and Linux, sold through Steam, GOG and Wube's own site. 2.1 adds native ARM64 Linux: the Valve Steam Frame is officially supported, Raspberry Pi 5 only as a headless server, and Asahi Linux on Apple Silicon unofficially. Nintendo Switch (2022) has no mods and no Space Age, because of RAM and CPU limits. Nintendo Switch 2 (Dec 2025) runs at 1080p handheld and up to 4K docked, has a Joy-Con mouse mode and gets Space Age. Cross-play works when game versions match. I found no official phone or tablet version. |
| Engine and tech | Wube's own C++ engine. The founder: 'there's no engine and we can change the structures of absolutely everything we want'. SDL handles windows, input and platform code, and the same SDL2 was reused for Switch 2. Rendering used the Allegro library until a 2018 rewrite (FFF #230/#251) to Wube's own renderer: OpenGL 3.2 first, DirectX planned, Metal via MoltenVK considered. Today's Steam minimum spec: a DirectX 11 GPU with 1 GB VRAM, 8 GB RAM and a 3 GHz quad-core CPU. Mods and scenarios use Lua; the API docs are generated from C++ source comments, and mods use text IDs that are mapped to numbers per save. Python is used for the web and for tools such as spritesheeter.py. The simulation runs at a fixed 60 updates per second (UPS) and is deterministic. Multiplayer is 'lockstep': only player inputs are sent, and checksums (CRCs) catch desyncs. Tools named in dev posts: Blender, Photoshop, After Effects, the Tracy profiler, OpenCppCoverage, and in-house CI and test servers. |
| Team and development time | Team size over time: 1 developer in 2012, 9 programmers by about 2021 (FFF #366), about 17 people in Nov 2020 (Wikipedia mirror), and 31 by Feb 2024. The about page lists 3 founders plus 28 staff: about 12 programmers (one also does QA), 6 3D artists, 2 concept/graphic artists, 2 operations developers, and one each for press/community, office admin, wiki admin, docs/writing, sound design and QA. The founder (2024): about 30 people, roughly one new hire every six months, and 'we don't want to just become a huge studio'. Time taken: about 8 years to 1.0. The expansion started in early 2021 (FFF #365) and shipped Oct 2024, about 3.5 years; the founder spent about 2 years focused on planet design. The final major update (2026) came 14 years after the start. The Switch port was essentially one programmer full-time from Feb 2021 to Oct 2022, about 10 months later than planned. |
| Business model | Premium one-time purchase. No ads, no microtransactions and no loot boxes. Big updates were free (1.0, 1.1, 2.0, 2.1). The base game costs USD 35, raised from 30 on 26 Jan 2023 because of inflation. The Space Age expansion also costs USD 35, including on Switch 2. Soundtracks are sold separately, and there is a merch shop. There has been a strict no-discount policy since 2016: the Steam page says they have 'no plans to take part in a sale or to reduce the price for the foreseeable future', framed as respecting people who paid full price. Sales: about 2M by early 2020, and 3.5M by Dec 2022 (about 500k a year). Space Age sold 400k in under a week and passed 1M by Oct 2025. |

## Reception

Steam, Dec 2026 snapshot: the base game is 'Overwhelmingly Positive' at 98% of about 119.7k English reviews (97% recent). Space Age is 'Very Positive' at 90% of about 4.4k English reviews; it launched at about 98%. Metacritic: PC 90 from 8 critics (user score 8.2), Switch 76 (user score 4.8). OpenCritic: top-critic average 82, 92% of critics recommend. At 1.0, PC Gamer gave 91 ('a manufacturing masterpiece'; 'Buy Factorio. Build Factorio. Become Factorio.') and IGN gave 8/10. Space Age got 92 from PC Gamer ('an immediate contender for the best expansion ever made') and 90 from GameStar. The Space Age launch set an all-time concurrent-player record (press reported over 90k). Players nicknamed it 'Cracktorio'. Critics agree it defines the factory genre; the usual caveat is how complex it is.

**Praised**

- Depth for players who love to optimise: IGN, 'almost endlessly enjoyable depth'. Paste: the loop 'may seem repetitive' but 'manages to be anything but'.
- Longevity: players 'will spend dozens, if not hundreds, of hours with it', and each tech tier changes how you solve problems and makes you rebuild.
- Technical excellence: huge factories at 60 updates per second, deterministic multiplayer, stability, and open weekly write-ups about optimisation.
- Building and quality-of-life tools: blueprints, ghost placement, construction robots, copy-paste of settings, the upgrade planner, undo and pipette.
- Modding: a built-in mod portal and a broad Lua API that supports huge overhaul mods.
- Space Age: four planets that each make you 'completely relearn how to build a functioning factory', plus space platforms and elevated rails, and a faster route to rockets (3 science types instead of 5).
- Developer conduct: years of large free updates, no drip-fed DLC, and transparency through the Friday Facts blog. The no-sale policy is praised by some players.

**Criticised**

- IGN called it 'dauntingly complex'. The first ~10 hours involve a lot of reading and trial and error. Checkpoint Gaming warned its 'slow pace and grind' will turn some players off, and LadiesGamers said it would 'appeal to only some players'.
- Visuals: the dark, gritty industrial look 'may need forgiving' (God is a Geek). The developers themselves later called the art 'too dark' and re-graded the colours (FFF #320).
- Enemies and combat strike some players as simple, repetitive or annoying, and many play with peaceful map settings (forum threads).
- The Switch port: Nintendo Life cited 'issues with the way the Switch port is presented and controls'. Metacritic 76, with a poor user score.
- The price and no-sale policy split opinion.
- Space Age: a vocal group found Gleba's spoiling-food mechanic a chore and hard to start. Others complain about the grind for quality tiers and the complexity of space platforms.
- Late-game management doesn't scale: global alerts get noisy with no per-type filtering (an alert config GUI arrived only in 2.1.18), managing more than ~2,000 robots is awkward, train tools are lacking, and very large bases eventually hit CPU limits.
- Big updates break mods and circuit designs, and 2.1 saves and blueprints cannot be downgraded.

## Core loop and progression

Minute to minute: you steer one engineer around a procedurally generated alien map (the premise is a crash landing). This is direct character movement, not a god camera. You mine ore, stone and wood by hand, hand-craft from a queue, and place burner drills and furnaces. Then come belts, inserters (robot arms) and assembling machines. You watch items flow, hover over machines to read their status, fix the first bottleneck you see (a starved machine, a full output, low power), and repeat. Spotting and removing bottlenecks is the core pleasure.

One session (1-3 hours): build the production line for the next science pack, expand power (steam, then solar or nuclear), open a new ore outpost and link it by rail, clear or hold off nests of the alien 'biters', and queue research.

Over weeks: the tech tree is driven by colour-coded science packs (base game: red, green, grey military, blue, purple, yellow, white space). It unlocks oil processing, trains, logistic and construction robots, modules and the rocket silo. Launching a rocket wins the base game, but play continues with megabases and infinite research.

2.0 changes to progression (FFF #376):
- 'Trigger technologies': early techs complete by crafting, mining or launching specific things rather than by spending science packs. You must have 'touched some crude oil' before deep oil research, so you never unlock things you can't use yet.
- The research queue is always on.
- New infinite 'recipe productivity' research.

Space Age: you build space platforms, which are self-contained flying factories that must shoot asteroids for fuel and ammo, and visit four planets, each with its own rules:
- Vulcanus: lava, tungsten and giant worms.
- Fulgora: recycling scrap, and nightly lightning you can harness for power.
- Gleba: farming with products that spoil, and new walking enemies.
- Aquilo: cold, heating, cryogenics and fusion.
Each planet makes a science pack you ship home. The final goal is the edge of the solar system, after which you can upload a snapshot of your save to the web 'Galaxy of Fame' (over 50k players by Oct 2025).

Difficulty and failure: freeplay has no hard game over. If the engineer dies, they respawn and their corpse holds the inventory. Pressure comes from the biters: they evolve with time, with pollution and with each nest you destroy, and your pollution cloud triggers their attacks. Map settings tune everything: peaceful, no enemies, 'deathworld', 'railworld', resource richness. There is also a tutorial campaign, scenarios, and co-op or PvP multiplayer.

What keeps people coming back:
- Endless 'one more fix' problem solving.
- Each tier invites a better rebuild, and growth is visible.
- Shareable blueprint strings, achievements, speedruns and mods.
- The community meme 'the factory must grow'.
The founder's stated aim is to raise the 'density of fun': less time searching, more time designing.

## Economy and simulation

There is no money at all. The 'economy' is physical flows: items per second on belts, megawatts on power networks, fluid in pipes, and science packs consumed by labs. What limits you: finite ore patches, power, space, distance, and enemy pressure (pollution spreads chunk by chunk, is absorbed by terrain and trees, and triggers attacks). Demand comes from inside the factory: each machine pulls the ingredients for its recipe, and labs set the overall demand.

Under the hood: one deterministic world simulation at a fixed 60 updates per second (UPS, counted separately from frames per second). Every entity is simulated individually, with no statistical shortcuts. Multiplayer is lockstep: every player simulates the same world, and only inputs are sent.

Named performance techniques:
1. Belts: neighbouring belts are merged into long 'transport lines' that store the gaps between items, not item positions. A free-flowing line only changes the gaps at its two ends, and on a blocked line the last non-zero gap is cached. Item movement got 50-100x faster and belts overall about 5-10x, taking factories from 25 UPS to 35-40 (FFF #176).
2. Idle machines sleep until they have work. The founder: optimise so 'you don't actually touch things when you don't need to'.
3. Lamps are counted by the power network instead of each lamp updating itself.
4. Roboports switch off when idle: 1 ms down to 0.025 ms per tick.
5. Radars share reference-counted map chunks, processed in buckets of one per tick (+3.6%).
6. Robots go into 'limbo': each stores its movement intention, the renderer predicts where it is, and the simulation updates it at most every 20 ticks while moving and 60 while still. This gave +10-25% in robot-heavy saves.
7. Multithreading is used only where determinism allows: belts, and read-only circuit components (a benchmark went from 131 s to 8.2 s, 14.9x). Threading the power network was dropped because the threads were 'waiting for memory, slowing each other'.
8. Enemy pathfinding is A*, guided by an abstract graph of the connected areas in each 32x32-tile chunk (searched in reverse and resumable). The graph is cached and ignores buildings, so placing a building never invalidates it; only terrain changes do. The pathfinder handles a fixed number of nodes per tick to spread the cost.
9. Fluids 2.0 replaced per-pipe flow with whole pipe 'segments' that hold one fluid. Throughput became predictable; the developers admit it is 'a fairly large step back' in realism.

Transport: two-lane belts, underground belts and splitters; trains with block signals and limits on how many trains a stop takes; logistic and construction robots; space platforms supplied by rockets.

How the simulation is made readable:
- Warning icons sit on each building until its status changes: no power, low power, missing fuel, fluid or construction material, train has no path, frozen, and so on.
- Global alerts last 5-30 s; clicking one jumps the camera there.
- An 'alt-mode' overlay shows each machine's recipe, its contents, and the direction of inserter arms.
- Production-vs-consumption graphs with one search box, power-network graphs, and tooltips with rates.
- 'Factoriopedia' (an in-game encyclopedia: Alt-click anything) answers 'what is this used for'.
- Robots are colour-coded on the map. An underground belt's link turns green at maximum reach, and 2.1 added arrows showing which belt lane items drop onto.
- Machines animate, glow and make sound only while working, so motion itself carries information.

## Characters and agents

Factorio has almost no 'people': no citizens, advisors, dialogue or voice acting. Character work goes into the player avatar, the enemies, and machines that behave like creatures.

The player engineer:
- Silent, nameless, realistically proportioned, in work armour. Personality comes only through actions. In multiplayer, players are told apart by a recolourable 'player colour' mask.
- How it was built (FFF #218): 21 Blender files (one per set of animations) were merged by Python scripts into one file with 21 scenes. There are 7 animations: idle, idle with gun, mining with and without a tool, running, running with gun, and corpse. Each has variants per armour tier, giving '>4,000 individual sprites', about double with high-res versions.
- Rendering would take 'over 40 hours on a single PC', so it is spread across several machines.
- The colour mask must be 0.5 alpha over desaturated areas, so that any player colour looks good.
- For anything that rotates, a separate image is rendered for every direction so the lighting stays consistent (FFF #411).

Biters, the main enemy (FFF #268):
- Insect-like, with cockroach-style movement, 2 strong front legs plus 4 back legs, and articulated mandibles.
- Deliberately both appealing and repulsive: players should 'feel sorry about planning massive biter massacres'.
- Walk cycles are matched to movement speed so they 'shouldn't slide around'.
- Size tiers, ranged spitters and worm turrets come from general game knowledge. They swarm in large numbers, so each one has to read clearly at a small size.

Space Age creatures:
- Gleba's five-legged 'pentapods' (stompers, strafers) share a procedural leg system with the spidertron vehicle. Each leg searches outward for free ground, and legs step in 'walking groups' (a five-pointed-star pattern). Knees and hips bend instead of the legs stretching, and leg sprites swap with orientation to keep lighting right. Optimisation (shared exclusion zones, jumping past obstacles; the worst case was ~6,400 collision checks per leg per tick) made spidertrons 2.15x faster.
- Vulcanus 'demolishers' are giant segmented worms. A segmented body needs 'in theory... only 1 animation frame', because big creatures normally need many directions and frames. Slicing segments at 45 degrees fixes draw-order 'popping'. Their speed is tuned so the player is 'always slightly faster and can escape', and the health bar should linger so the player can see regeneration. The design was moved from another planet to avoid looking like a famous sci-fi sandworm.

Mass agents:
- Construction and logistic drones are the 'workers', thousands at once, kept cheap by predicted movement (above). The player's own personal robots show green on the map.
- The renderer was benchmarked at about 25,000 sprites per frame at maximum zoom-out (FFF #251).
- Vehicles (car, tank, train, spidertron) get character from sound that follows activity, such as an idle-to-driving crossfade.

The tutorial mascot: a small robot that spoke in speech bubbles in the 0.17 'New Player Experience'. That tutorial was removed. The recorded lessons: use speech bubbles only when the game must pause, write objectives as direct instructions, and keep story text separate.

Feedback to the player comes through health bars, warning icons, explosions and death effects, and sounds.

## Art and visuals

Style: semi-realistic, gritty industrial sci-fi. Everything is built in 3D and pre-rendered into 2D sprites, seen from above at a slight angle on a square tile grid (orthographic, not isometric), with smooth zoom and a separate map view. The high-res sprite scale of 64 px per tile comes from modding knowledge and was not re-verified.

Why it looks good:
1. One consistent light direction is baked into every sprite, with separate shadow layers, so hundreds of different machines sit together.
2. Heavy hand-finishing: artists 'paint hand-drawn masks to enforce contrast, make edges clearer', so shapes read at small sizes. 'Human touch in Photoshop is always a very vital step' (FFF #194).
3. Constant motion that means something: belts, swinging inserter arms, glowing furnaces, smoke. Machines animate only when working.
4. A 2019 colour grade using a lookup table (LUT, a single colour-remapping pass): more light and saturation, better contrast between biomes, more colourful trees, and orange sand to break 'the general brown feeling'. Night became a desaturated, bluer palette instead of a black overlay, because the art was 'too dark' (FFF #320).

The art pipeline (FFF #146):
- The designer prototypes with placeholder art.
- The team sets guidelines for colours, animation, layers and mood.
- Blender modelling with several render layers (main, shadow, ambient occlusion, light, colour masks), using separate MODEL and RENDER scenes.
- Photoshop paint-over using Multiply and Screen layers.
- After Effects compositing (for example, additive blending for fire).
- A Python 'spritesheeter' outputs sprite sheets, Lua definitions and GIF previews.
- Rendering is spread across several machines.

Building variety: every machine is a hand-made model with tiers and animations. Terrain, ore, trees, rocks, cliffs and decorations are placed procedurally by map generation. For tile transitions (FFF #199), the team decided which tile the edge art is drawn on and preferred to forbid awkward shapes rather than multiply the art.

Day/night and weather:
- Lamps switch on in a staggered way: each lamp gets its own point within a darkness range, and the renderer and the power network use the same value (FFF #229).
- The home planet has no weather. Space Age adds planet effects such as Fulgora's lightning storms, plus fog and space-dust shaders.

Water (FFF #323): a cheap shader that samples a noise texture (a few iterations of fractal noise) instead of computing noise. Reflection, transparency and foam are stored in the RGB channels of a render target. Caching is per chunk, so only chunks containing water redraw, and water can be frozen on weak hardware.

How it stays fast:
- Sprite atlases with batching (one draw call per atlas).
- A fixed-size vertex buffer, and 4 vertices (80 bytes) per sprite instead of 6 (144 bytes).
- A virtual texture atlas paged in 128x128 tiles, falling back to lower-detail mip levels when data is missing (low-VRAM mode).
- Static terrain cached off-screen per chunk.
- Graphics options exist because an optimisation 'could improve performance on one PC, and worsen it on another'.
- Overdraw from semi-transparent sprites matters: a GTX 1060 renders a 1080p scene in about 1 ms, while integrated GPUs at 4K take about 10 ms.
- Switch 2 turns off light occlusion and animated water at 4K.
- 2.0 reportedly stopped shipping half-resolution sprites and downscales at runtime instead (a player's forum report).

## UI, UX and controls

Build tools:
- Place with rotation, and drag to lay whole lines of belts, poles or walls.
- 'Ghosts' let you place buildings you don't own yet; robots build them later.
- Blueprints: copy, paste, a library, and shareable text strings.
- Deconstruction and upgrade planners, copy-paste of machine settings, and the 'pipette' (grab the tool for whatever you point at).
- Fast-replace (place over a building to upgrade it), and undo/redo.
- 2.0 additions: an underground belt's link turns green at maximum reach, number fields accept maths ('10k', '10*50k'), robots are colour-coded on the map, and saves can be sorted by most recent.

Overlays: the alt-mode info icons (recipes, contents, inserter arrows); the map/remote view, which also opens when you click an alert; pollution on the map.

Data views: production-vs-consumption graphs with one search box that filters both panels, power graphs, logistic network and train overviews, and Factoriopedia. Factoriopedia opens with Alt-click on anything, answers 'what is this used for' (which was 'almost impossible' to find before), and has back/forward history.

Notifications: warning icons on the building last until its status changes. Alert icons next to the quickbar last 5-30 s; hovering shows arrows at the screen edge pointing to the problems, and clicking jumps there. Alerts can be toggled and muted (a config button was added in 2.1.18).

Onboarding:
- A three-level 'First Steps' tutorial that doubles as the demo.
- The 0.17 'New Player Experience' was scrapped. It did not match the founder's vision ('Vision alignment is very important'), and it hinted at story content that didn't exist ('It isn't what it says on the tin').
- Lessons recorded: players must be able to finish a level without reading story text; each channel (console, speech bubble, objective window) has one job; use speech bubbles only when the game must pause.
- The old tips screen appeared only at the start of a game and 'is rarely read'. It was rebuilt (FFF #361) as one index: tips unlock with progress (train tips only after railway research), each tip is a live scripted simulation running in the engine, and mods can add tips. The rule: 'only explain things that players actually don't get'.
- The main menu runs real factory simulations, because 'a static image immediately gets older while a real game simulation is updated automatically'.

UX rules from dev posts:
- When players keep 'misusing' a control, 'just make this usage correct': E now confirms and Esc cancels, and confirm buttons got a click sound.
- Prefer one consistent panel-wide feature over per-case patches.
- The GUI code was rewritten to use callback functions, removing thousands of lines.

Controller and touch:
- Factorio has 146 actions; a controller has 16 buttons and 2 sticks.
- The Switch port kept the PC screens but added a heuristic that moves focus between widgets with the stick, and a radial 'quick panel' (hold L).
- There are two cursor modes: a free cursor, and an auto mode that selects a nearby building. Selection frames are yellow when in range and red when out of range.
- The touch screen only teleports the cursor; there is no touch-native design.
- Switch 2 adds a mode that uses a Joy-Con as a mouse. Automatic switching based on how the controller is held was dropped as unreliable.
- The console versions were the weakest reviewed, mainly for controls.

## Audio

Music:
- The base game soundtrack is by an external composer: calm, ambient and electronic, sold separately.
- The Space Age soundtrack (2024), by a Czech composer, mixes electronics with a real orchestra recorded in a studio. It has about one hour per planet plus another for the home planet, over 5 hours in total.
- The loading-screen melody (the 'Factorio motif') recurs in every planet's music, in different arrangements.
- In space, ambient synth plays while the platform is parked and a rhythmic bass while it travels. Vulcanus uses long brass chords ('Dark, oppressive, hot and heavy. But also wonderful.'). Fulgora uses electric sounds recorded by tapping an audio jack.
- The music is deliberately not adaptive: 'We don't have a way for the engine to tell the music system what is happening in the game.' So it describes places and atmosphere, stays neutral 'without big emotional peaks', and aims to help players concentrate (FFF #406).

Sound design in 2.0 (FFF #396):
- Each machine has main working loops plus short 'accents' played on specific animation frames (the foundry has 12), so sound stays in sync at any speed instead of being stretched.
- Volume and pitch follow each machine's 'activity rate'. Cars crossfade from idle to driving with capped pitch, and trains sound different on elevated rails.
- A separate 'additional sounds' system replaced costly per-building logic for things like vehicles crossing different ground.
- Ambient sound is procedural because 'our maps are generated, not handmade'. Sounds attach to tiles and objects under conditions: water lapping near water, rustling leaves near trees, and unseen birds only when enough trees are near the listener. There are random pauses between sounds and limits by time of day and zoom; on Vulcanus, distant volcanoes rumble.
- Several distance falloff curves (linear, exponential, logarithmic, cosine, S-curve), plus falloff by zoom level.
- Night-only sounds (a darkness threshold), and volume changes for context: menu simulation, tips, inside a vehicle.
- Aggregation: copies of the same sound beyond a limit are cut or quietened, so big fights don't become 'a wall of noise'.
- Priority: the player's own building actions were raised, and some biter sounds lowered.
- Inventory items have their own sounds, grouped by material.
- An automated audio regression test suite.
- An ambient volume slider; some players found the ambience repetitive.
- The menu simulation added a click sound for green confirm buttons (FFF #362).

## How it was made

Origins: a solo hobby project in 2012, inspired by the Minecraft tech mods IndustrialCraft and BuildCraft. The founder wrote an engine 'built for that' because an existing engine he had used for Minecraft mods couldn't handle large builds. The game was crowdfunded in 2013, alpha builds were sold directly, and it then spent about 4.5 years in Steam Early Access.

Process:
- The designer prototypes each new building with placeholder art and refines it 'by observing it and playing with it'. Then the art team sets colours, animation, layers and mood.
- New versions go to a public 'experimental' branch before 'stable'. There are closed betas and internal playtest saves, which double as performance benchmarks.
- 2.1 stayed experimental 'over the whole summer' so modders had time to update. A 2.1 deathworld playtest found 'no big bugs, no desyncs or save corruptions'.
- The founder's performance loop: build a factory, find the bottleneck, optimise, build bigger. Profiling uses Tracy.

Testing:
- A testing habit since 2014, with unit and integration tests for determinism.
- 'Heavy mode' saves and reloads the game every tick and compares a checksum. The suite took ~530 s on a 10-core machine in 2019, and CI runs the tests after every commit.
- Every bug gets a test before it is fixed. GUI tests click through the real input layers. Code coverage is measured with OpenCppCoverage.
- For the Switch port, per-tick checksums across 2,417 tests caught differences between ARM and x86 behaviour.

Code culture (FFF #366, 'The only way to go fast is to go well!'):
- Remove duplication first. Manual building logic had about 5 copies, doubled for ghosts and doubled again for latency hiding.
- 'Working with tests feels slower but it is actually faster.'
- Growing from 1 to 9 programmers did not, by itself, make development faster.

Documentation: the founder uses old Friday Facts posts as internal reference, and the mod API docs are generated from C++ comments.

Modding: a Lua API, a built-in one-click mod portal, and text IDs. Mods are not available on Switch. In 2021 Wube hired the author of a famous large overhaul mod as concept artist; he later also worked on terrain, design and engine code, and left in 2026 to make his own games.

Stated values: 'always fun above realism', raise the 'density of fun', and 'put the ego aside' when a design isn't working. The founder doubted Gleba's design during development, and the team's willingness to criticise got it through.

Ports:
- Switch: one programmer worked by 'fail fast': find blockers early and build a playable vertical slice. A debug build took ~20 minutes to boot; the final game starts in about 70 s. The bar was 60 UPS for an average player's rocket-launch base. It shipped about 10 months late (the ninety-ninety rule).
- Switch 2: 'surprisingly easy' thanks to portable code and the same SDL2.

Talks and video: I found no GDC talk. I read the transcript of a 2024 Software Engineering Daily podcast with the founder. A Czech-language founder interview on YouTube was found by title only and not watched.

Other: in Jan 2026 the founder said he uses AI tools only for narrow questions and would not yet let them near the main code. 2.1 is the last major update, and some staff are now prototyping other games.

## Standout techniques

### Only simulate what changes: sleep, aggregate, predict

- **Why it works:** Simulation cost grows with activity, not world size. Belts store the gaps between items and update only the end gaps (50-100x faster item movement). Idle machines sleep. Roboports switch off when idle (1 ms to 0.025 ms per tick). Robots store a movement intention and update only every 20-60 ticks while the renderer predicts their position (+10-25%). Lamps are counted by the power network instead of updating one by one.
- **How we could adapt it:** Run a fixed 10-20 Hz simulation tick in plain TypeScript, separate from Phaser's 60 fps rendering. A building gets updates only when something it depends on changes (road connected, power on, customers arrive) and sleeps otherwise. Keep district totals (population, jobs, demand) up to date incrementally on events. Cars, buses and auto-rickshaws get a precomputed path plus a start time and are positioned by interpolation each frame; re-plan only on arrival or when a road is bulldozed. Handle street lights as one district-level switch.

### Make every state visible: status icons, jump-to alerts, one-key overlays, rate graphs, click-anything encyclopedia

- **Why it works:** Warning icons stay on a building until its problem is fixed. Alerts (5-30 s) jump the camera to the problem. Alt-mode reveals recipes, contents and arrows, and graphs compare production with consumption. Factoriopedia answers 'what is this used for'. Players can diagnose problems at a glance, without reading tables.
- **How we could adapt it:** Small, consistent icon bubbles over buildings (no road, no power, no water, no workers, no customers). An alert tray where tapping flies the camera to the problem. A thumb-reachable overlay button that cycles Zones / Traffic / Services / Land value. A money panel showing +/- rupees per minute with a simple income vs expense graph. Long-press on anything opens a short info card, replacing hover tooltips that phones can't do.

### Pre-rendered 3D to 2D sprite pipeline with hand-painted polish and colour masks

- **Why it works:** Blender renders consistent lighting and separate layers (main, shadow, glow, colour mask). A paint-over raises contrast so shapes read when small, and a script packs sheets plus data files. The game draws only cheap 2D sprites but looks rich, and masks allow recolouring.
- **How we could adapt it:** Model simple, chunky, cute low-poly Hyderabad buildings in free Blender. Render them with an orthographic isometric camera and one fixed light, exporting separate shadow and tint-mask passes. Paint over for warmth and pack them with a free atlas packer. Script the export in Blender Python so all art re-renders with one command. Tint masks let one house or auto-rickshaw model come in many colours.

### Colour grading and living light: a LUT, staggered dusk lamps, cheap animated water with fallbacks

- **Why it works:** One colour-remapping pass fixed a palette that was 'too dark' across the whole game at once, and made night a blue, desaturated mood rather than a black overlay. Lamps that switch on at slightly different moments feel alive. Water samples a noise texture rather than computing it, caches per chunk, and can be frozen on weak hardware.
- **How we could adapt it:** One full-screen colour-grade shader with a warm daytime look and a cozy blue-evening preset. Street lights and shop signs pop on in a staggered wave at dusk. Animate Hussain Sagar with a scrolling noise texture. Cache static ground per chunk in render textures. Put the shader, water and night lights behind a 'low graphics' switch for cheap phones.

### Teach by doing: trigger unlocks plus reopenable tips with live demos

- **Why it works:** 2.0 'trigger technologies' unlock when you craft, mine or build something, so new tools appear exactly when they are usable. Tips unlock with progress, live in one index and run real in-engine simulations. The team only explains 'things that players actually don't get', and when players keep using a control the 'wrong' way, it makes that usage correct.
- **How we could adapt it:** Unlock zones and landmarks by milestones: for example, the first 10 connected homes unlock a market street, and linking the Old City to a main road unlocks a heritage landmark. Add a tips panel with 3-second looping mini-scenes rendered by our own game engine. Never show one-off pop-ups that can't be reopened. When playtesters keep doing something 'wrong', change the game so it works.

### Fun over realism

- **Why it works:** Fluids 2.0 threw out realistic flow ('a fairly large step back' in realism) for pipe segments that 'just work'. The founder's rule is 'always fun above realism', and the giant worm is tuned so the player is 'always slightly faster and can escape'. Predictable rules let players plan, and planning is the fun.
- **How we could adapt it:** Model roads, water and power as simple connected/not-connected networks with capacity bars, and services as radius rules ('homes want a shop within 6 tiles'). Avoid realistic traffic jams that players can't reason about. In the sandbox, problems should slow growth, never wipe out the player's work.

### Juice and sound tied to real state, with mixing rules

- **Why it works:** Animation, glow and sound happen only when a machine is working, so the senses report the simulation. Short sound accents fire on specific animation frames, staying in sync at any speed, and volume and pitch follow activity. Copies of the same sound are capped, the player's own actions get priority, and ambience attaches procedurally to tiles (water, trees) because maps are generated.
- **How we could adapt it:** Shop shutters roll up and signs light only when the shop has customers, and IT-office windows glow when staffed. Each placement gets a soft 'thunk' plus a dust puff. Cap identical sounds (for example, at most 3 horns at once) and lower the ambience under the player's taps. Attach ambience to tile types and zoom: water near the lake, birds in parks with enough trees, crowd chatter in bazaars, traffic hum on main roads.

### Engineering discipline for a deterministic simulation: tests, CI, round-trip checks

- **Why it works:** Lockstep multiplayer forced determinism, and that made bugs reproducible. Heavy mode saves and reloads every tick and compares checksums. CI tests every commit, every bug gets a test before it is fixed, and 2,417 tests caught ARM vs x86 differences. 'Working with tests feels slower but it is actually faster.'
- **How we could adapt it:** With an AI writing most of the code: keep the simulation in a module with no Phaser imports and a seeded random number generator. Add headless Vitest tests that run 10,000 ticks and compare a state hash, a save-load-continue equality test, and a per-tick time budget for a large test city. Require a regression test with every bug fix the AI makes.

## Pitfalls to avoid

- Designing for mouse hover and keyboard first. Factorio's 146 actions had to be squeezed onto 16 buttons and 2 sticks, its touch screen only moves a cursor, and its console versions drew the worst reviews for controls. Design for one thumb from day one and never hide information behind hover.
- A tutorial that misrepresents the game. The 0.17 'New Player Experience' was thrown away because it didn't match the game's vision and hinted at story content that never existed ('It isn't what it says on the tin').
- Help shown once and never again. The old tips screen appeared only when a game started and was 'rarely read'.
- Realistic simulation that players can't predict. The old fluid flow needed wiki tables to understand and was called 'unpredictable, unintuitive, and at times, frustrating'.
- Mechanics that feel like chores. Gleba's spoiling food and the quality-tier grind put off a vocal group of players. In a cozy sandbox, avoid decay timers and punishment unless they are optional.
- Alert spam at scale. Global alerts without per-type filters turned into noise, and filtering arrived only in 2.1.18. Group repeats and let players mute by type.
- Management tools that don't scale. Handling thousands of robots and many trains became painful. Plan bulk actions early, such as acting on all buildings of one type or a whole district.
- A murky palette. The developers found their own art 'too dark' and had to re-grade the whole game. A cozy game needs bright values and controlled saturation from the start.
- Designs too close to someone else's IP. Wube moved its giant worm to another planet to avoid a famous sci-fi sandworm look-alike. Check our stylised characters and buildings the same way.
- Updates that break saves. 2.1 saves and blueprints cannot be downgraded, and circuit designs and mods broke. Version our save format and write migrations from day one.
- Underestimating the last 10%. The Switch port slipped about 10 months; polish, certification and store requirements took most of the time.
- Removing low-end assets without a good fallback. Players with little video memory reported degraded visuals after 2.0 stopped shipping half-resolution sprites (player forum claim).

## Lessons for our game

- Split the game into a deterministic simulation core (plain TypeScript, a fixed 10-20 ticks per second, seeded random numbers) and a Phaser layer that draws at 60 fps and smoothly moves things between ticks. This mirrors Factorio's fixed update rate and its robots with predicted movement, and keeps cheap phones smooth.
- Let idle buildings sleep and update only on events. Keep district totals up to date incrementally. Animate individual vehicles only near the camera, and keep everything else as numbers.
- The city must explain itself: status icon bubbles on buildings, a thumb-reachable overlay button, an alert tray that flies the camera to problems, a rupees-per-minute readout with a small graph, and long-press info cards instead of hover tooltips.
- Upgrade the art with a scripted Blender-to-sprite pipeline: chunky cute low-poly models, one light direction, separate shadow and tint-mask passes, a warm colour grade, packed atlases. Start with 5-6 hero assets (an Old City house, a bazaar shop, an IT office tower, a stylised real public landmark, an auto-rickshaw) to lock the style before making more.
- Budget for phone GPUs: atlases and batching, ground cached per chunk in render textures, few large semi-transparent overlays (Factorio measured overdraw costing about 10x more on integrated GPUs), and a low-graphics toggle for animated water, night lights and the colour grade. Test on a cheap Android phone every week.
- Touch-first building: drag to paint roads and zones with a live green/red ghost preview and running cost, a big undo button, 'tap a building to copy its tool' (Factorio's pipette), and range or coverage indicators while dragging (like the underground belt turning green at maximum reach).
- Progress through milestones that teach by doing (trigger unlocks), with a reopenable tips index of tiny live demos. Explain only what playtesters actually miss, and turn repeated 'mistakes' into correct actions.
- Choose legible rules over realism: connected/not-connected networks for roads, power and water, radius-based services, clear demand rules. In the no-fail sandbox, problems should slow growth, not destroy it.
- Tie juice to state, with mixing rules: a placement thunk and dust puff, lights and animations only when a building is working, staggered dusk lights, capped duplicate sounds, the player's actions loudest, and ambience attached to tile types.
- Guardrails for AI-written code: a regression test with every bug fix, a headless long-run hash test, a save-load round-trip test and a per-tick time budget in CI. Also use the cheap marketing Factorio used: a title screen that runs a live city, and a shareable city snapshot link (our web-first build makes this easy).

## Confidence and gaps

Confidence is high for the technical, UX, audio and art-pipeline claims, because they come straight from Wube's own Friday Facts posts. Confidence is medium for reception themes, which come from aggregators, reviews and forums; forum complaints reflect vocal groups, not surveys.

Gaps:
- No GDC talk by Wube was found. The only video found was a Czech-language founder interview on YouTube, seen by title only (not watched, no transcript). The one interview read in full was a podcast transcript, which is auto-generated, so wording may be slightly off ('role' probably means 'rule').
- The web-search budget, shared with other agents, ran out near the end. So these were not verified: PC controller and Steam Deck support details; any official statement about phone versions (I found none); the current rendering backends (DirectX 11, OpenGL, Metal, Vulkan?); the Lua version; the exact high-res sprite resolution (64 px per tile is from modding knowledge); base-game sales after Dec 2022; and the Space Age Metascore (Metacritic blocked the page).
- Several posts were seen only as search snippets: FFF #148, #60, #117, #194, #227, #230 and #411. Two process claims seen only in snippets were left out of the main fields: a UX-document-then-mockup workflow (FFF #277), and the character GUI taking 13 months and 3 programmers (FFF #338).
- The claim that 2.0 stopped shipping half-resolution sprites comes from a player forum post.
- Steam review figures are a Dec 2026 snapshot of a store localised to India. The Space Age review count (~4.4k English reviews against over 1M sales) looks low but is what the page showed.
- The concurrent-player record (over 90k) comes from secondary press.
- Biter size tiers, the science-pack colour list, two-lane belts and pollution absorption are general game knowledge, not re-sourced.
- Team-size history, crowdfunding totals and awards come from Wikipedia or a mirror.
- The PC Gamer 1.0 and 'final major update' articles were truncated, so their criticisms were not read.

## Sources

1. [Who are we? (Wube Software about page)](<https://factorio.com/about>): official. Team of 31 with a role breakdown; C++, SDL, Lua, Python; remote team
2. [Friday Facts #440 - 2.1 plan](<https://factorio.com/blog/post/fff-440>): dev-blog. May 2026: 2.1 is the last major update, its scope, experimental over summer, staff changes
3. [Friday Facts #449 (2.1 stable)](<https://factorio.com/blog/post/fff-449>): dev-blog. 23 Oct 2026: 2.1 stable; mixed rockets, optional Quality, drop arrows, ARM64 Linux
4. [Friday Facts #176 - Belts optimization for 0.15](<https://cf-www.factorio.com/blog/post/fff-176>): dev-blog. Gap-based transport lines; 50-100x item movement, 5-10x belts, 25 to 35-40 UPS
5. [Friday Facts #148 - Optimizations for 0.14](<https://factorio.com/blog/post/fff-148>): dev-blog. Belt lines merged into segments (search snippet only)
6. [Friday Facts #421 - Optimizations 2.0](<https://factorio.com/blog/post/fff-421>): dev-blog. Roboports off when idle, radar buckets, lamp savings, multithreaded combinators (14.9x), robot 'limbo', electric-network threading rejected
7. [Friday Facts #366 - The only way to go fast is to go well!](<https://cf-www.factorio.com/blog/post/fff-366>): dev-blog. Code quality, removing duplication, test-driven development, GUI rewrite, team growth
8. [Friday Facts #315 - New test servers](<https://cf-www.factorio.com/blog/post/fff-315>): dev-blog. Heavy mode (save/reload every tick plus checksum), suite timings, CI after each commit
9. [Friday Facts #60 - Tests all around](<https://factorio.com/blog/post/fff-60>): dev-blog. Start of the testing habit, determinism tests (search snippet only)
10. [Friday Facts #317 - New pathfinding algorithm](<https://cf-www.factorio.com/blog/post/fff-317>): dev-blog. Hierarchical abstract chunk graph, Reverse Resumable A*, caching
11. [Friday Facts #117 - Path Finder Optimisation I](<https://direct.factorio.com/blog/post/fff-117>): dev-blog. Pathfinder handles a constant number of nodes per tick (search snippet only)
12. [Friday Facts #146 - The GFX workflow](<https://cf-www.factorio.com/blog/post/fff-146>): dev-blog. Prototype, Blender layers, Photoshop masks, After Effects, Python spritesheeter
13. [Friday Facts #194](<https://direct.factorio.com/blog/post/fff-194>): dev-blog. 'Human touch in Photoshop' quote (search snippet only)
14. [Friday Facts #218 - Import bpy, Export player](<https://cf-www.factorio.com/blog/post/fff-218>): dev-blog. Player character: 7 animations, over 4,000 sprites, 40h render time, 0.5-alpha colour masks
15. [Friday Facts #411 - All about asteroids](<https://factorio.com/blog/post/fff-411>): dev-blog. One render per rotation so lighting matches (search snippet only)
16. [Friday Facts #268 - The modern Biter](<https://cf-www.factorio.com/blog/post/fff-268>): dev-blog. Biter anatomy, cockroach motion, appeal mixed with revulsion
17. [Friday Facts #425 (Behind the legs)](<https://factorio.com/blog/post/fff-425>): dev-blog. Procedural legs, walking groups, 2.15x spidertron speed-up
18. [Friday Facts #429 - Vulcanus Demolisher Enemies](<https://cf-www.factorio.com/blog/post/fff-429>): dev-blog. Segmented creature needing about 1 animation frame, 45-degree slices, escape-speed tuning, moved to avoid a sandworm association
19. [Friday Facts #251 - A Fistful of Frames](<https://factorio.com/blog/post/fff-251>): dev-blog. Sprite batching, fixed vertex buffer, 80 bytes per sprite, 25k-sprite benchmark
20. [Friday Facts #264 - Texture streaming](<https://factorio.com/blog/post/fff-264>): dev-blog. Virtual atlas with 128x128 pages, mip fallback, fill-rate and overdraw numbers
21. [Friday Facts #227 - Rendering, Trees & Scenario talk](<https://cf-www.factorio.com/blog/post/fff-227>): dev-blog. Optimisations offered as graphics options (search snippet only)
22. [Friday Facts #230 - Engine modernisation](<https://cf-www.factorio.com/blog/post/fff-230>): dev-blog. Allegro replaced by own renderer plus SDL (search snippet only)
23. [Friday Facts #320 - Color correction](<https://direct.factorio.com/blog/post/fff-320>): dev-blog. LUT grading, brighter palette, blue night palette, 'too dark'
24. [Friday Facts #229 - Taiwan report & Lamp staggering](<https://updater.factorio.com/blog/post/fff-229>): dev-blog. Staggered lamp switch-on synced between renderer and power network
25. [Friday Facts #323 - Animated water](<https://direct.factorio.com/blog/post/fff-323>): dev-blog. Cheap noise-texture water shader, RGB effect buffer, per-chunk caching, freeze fallback
26. [Friday Facts #199 - The story of tile transitions](<https://cf-www.factorio.com/blog/post/fff-199>): dev-blog. Which tile owns the transition art; restricting shapes
27. [Friday Facts #396 - Sound improvements in 2.0](<https://cf-www.factorio.com/blog/post/fff-396>): dev-blog. Frame-synced accents, activity rate, procedural ambience, aggregation, priority, audio tests
28. [Friday Facts #406 - Space Age Music](<https://cf-www.factorio.com/blog/post/fff-406>): dev-blog. Electronic plus orchestral, about 1h per planet, recurring motif, non-adaptive by design
29. [Friday Facts #342 - The new old tutorial](<https://cf-www.factorio.com/blog/post/fff-342>): dev-blog. Why the New Player Experience was removed; onboarding lessons
30. [Friday Facts #208 - Tips and tricks improvement](<https://cf-www.factorio.com/blog/post/fff-208>): dev-blog. Old tips GUI 'rarely read'; made reopenable
31. [Friday Facts #361 - Train stop limit, Tips and tricks](<https://cf-www.factorio.com/blog/post/fff-361>): dev-blog. Tips unlock with progress, live simulations, 'only explain things players don't get'
32. [Friday Facts #362 - Menu simulation, Spidertron, Ghost building, Confirm button](<https://factorio.com/blog/post/fff-362>): dev-blog. Live menu simulations; 'just make this usage correct'
33. [Friday Facts #397 - Factoriopedia](<https://factorio.com/blog/post/fff-397>): dev-blog. In-game encyclopedia, Alt-click access, used-in lookup, history
34. [Friday Facts #337 - Statistics GUI and Mod Debugger](<https://direct.factorio.com/blog/post/fff-337>): dev-blog. Production statistics redesign; one search box for both panels
35. [Friday Facts #388 - Smaller things for 2.0](<https://factorio.com/blog/post/fff-388>): dev-blog. Underground max-range indicator, maths in number fields, robot map colours, 64-bit tick
36. [Friday Facts #376 - Research and Technology](<https://cf-www.factorio.com/blog/post/fff-376>): dev-blog. Trigger technologies, always-on research queue, infinite productivity research
37. [Friday Facts #416 - Fluids 2.0](<https://cf-www.factorio.com/blog/post/fff-416>): dev-blog. Pipe segments replace realistic flow; realism traded for predictability
38. [Friday Facts #370 - The journey to Nintendo Switch](<https://cf-www.factorio.com/blog/post/fff-370>): dev-blog. 146 controls, focus heuristic, quick panel, 2,417 determinism tests, 70 s boot, slip
39. [Friday Facts #439 - Factorio and Space Age on Nintendo Switch 2](<https://factorio.com/blog/post/fff-439>): dev-blog. Joy-Con mouse mode, 60 UPS/FPS, SDL2 reuse, Tracy, Space Age over 1M sales
40. [Friday Facts #365](<https://factorio.com/blog/post/fff-365>): dev-blog. 1.1 final vanilla release; expansion begins; modder hired as concept artist
41. [Friday Facts #434 - Galaxy of Fame](<https://cf-www.factorio.com/blog/post/fff-434>): dev-blog. Upload a snapshot of a finished save to a public web galaxy
42. [Software Engineering Daily ep. 1762: Factorio (founder interview transcript)](<https://softwareengineeringdaily.com/wp-content/uploads/2024/10/SED1762-Factorio.txt>): interview. Custom engine reasons, 'fun above realism', 'density of fun', sleeping entities, team of ~30, hiring pace
43. [Push to Talk: Factorio's Creator Isn't (Yet) Using Claude Code](<https://www.pushtotalk.gg/p/factorio-claude-code>): interview. Jan 2026: founder's limited use of AI coding tools
44. [Factorio (Wikipedia)](<https://en.wikipedia.org/wiki/Factorio>): wiki. Timeline, crowdfunding, sales history, platforms, review scores, awards
45. [Factorio on Steam](<https://store.steampowered.com/app/427520/Factorio/>): store. 98% of ~119.7k English reviews, minimum specs, no-sale statement (Dec 2026 snapshot)
46. [Factorio: Space Age on Steam](<https://store.steampowered.com/app/645390/Factorio_Space_Age/>): store. 90% of ~4.4k English reviews; planet feature list
47. [OpenCritic: Factorio reviews](<https://opencritic.com/game/10005/view/reviews>): review. Top-critic average 82, 92% recommend; critic excerpts
48. [Metacritic: Factorio (PC)](<https://legacy.prod.metacritic.com/game/pc/factorio>): review. Metascore 90, user 8.2; Switch 76 (via search snippets)
49. [PC Gamer: Factorio review](<https://pcgamer.com/factorio-review>): review. 'Buy Factorio. Build Factorio. Become Factorio.' (page truncated)
50. [PC Gamer: Factorio Space Age review](<https://www.pcgamer.com/games/sim/factorio-space-age-review>): review. 92; 'immediate contender for the best expansion ever made'
51. [PC Gamer: Factorio is getting a price increase in response to inflation](<https://pcgamer.com/factorio-is-getting-a-price-increase-in-response-to-inflation>): article. USD 30 to 35 in Jan 2023 (search snippet)
52. [PC Gamer: Factorio has sold 3.5 million copies](<https://pcgamer.com/factorio-has-sold-35-million-copies>): article. 3.5M by Dec 2022 (search snippet)
53. [GamesRadar: Factorio never goes on sale, raising price](<https://www.gamesradar.com/factorio-the-base-building-hit-that-never-goes-on-sale-is-now-raising-its-price-to-account-for-inflation>): article. No-sale policy context (search snippet)
54. [GamingOnLinux: Space Age sold over 400,000 copies, player record](<https://www.gamingonlinux.com/2024/10/factorio-space-age-sold-over-400000-copies-and-sets-a-new-player-count-record>): article. Launch sales and concurrency record (search snippet)
55. [Game*Spark: Factorio concurrent players record](<https://www.gamespark.jp/article/2024/10/22/146243.html>): article. Over 90k concurrent at Space Age launch (search snippet)
56. [GamesRadar: Space Age launches to 98% positive reviews](<https://gamesradar.com/games/strategy/beloved-factory-management-game-factorio-launches-its-sequel-sized-dlc-to-98-percent-overwhelmingly-positive-reviews-and-an-all-time-player-count-record>): article. Launch-week reception (headline only)
57. [heise: Factorio final major update 2.1 is out](<https://www.heise.de/en/news/Factorio-Final-major-update-2-1-is-out-11499806.html>): article. 2.1 release and end of active development (search snippet)
58. [GamingOnLinux: Factorio 2.1 out with native ARM64 Linux](<https://www.gamingonlinux.com/2026/10/factorio-2-1-is-out-now-with-the-native-arm64-linux-build-to-run-on-steam-frame-raspberry-pi-and-more/>): article. ARM64 platforms and performance (search snippet)
59. [PC Gamer: Factorio's final major update is out now](<https://www.pcgamer.com/games/survival-crafting/after-14-years-of-development-factorios-final-major-update-is-out-now/>): article. 14 years of development framing (page truncated)
60. [Factorio Wiki: Alerts](<https://wiki.factorio.com/Alerts>): wiki. Alert types and durations, click-to-locate, config GUI since 2.1.18
61. [Factorio Wiki: Warnings](<https://wiki.factorio.com/Warnings>): wiki. Full list of on-building warning icons
62. [Factorio Wiki: Nintendo Switch version](<https://wiki.factorio.com/Nintendo_Switch_version>): wiki. Cursor modes, touch moves cursor only, no mods, Switch 2 details
63. [Factorio Wiki: Keyboard shortcuts](<https://wiki.factorio.com/Tutorial:Keyboard_shortcuts>): wiki. Alt info overlay description (search snippet)
64. [Factorio Wiki: Desynchronization](<https://wiki.factorio.com/Desynchronization>): wiki. Deterministic lockstep multiplayer (search snippet)
65. [Factorio Forums: An Honest Review from a Modding Player (May 2026)](<https://forums.factorio.com/viewtopic.php?p=692441>): forum. Late-game pain points: alerts, robot management, trains, quality
66. [Steam discussion on Gleba spoilage](<https://steamcommunity.com/app/427520/discussions/0/604155219069132917>): forum. Player complaints and defences (search snippet)
67. [Factorio Forums: Factorio flaws thread](<https://forums.factorio.com/viewtopic.php?p=358903>): forum. Older player critique of variety, biters, win condition (search snippet, ~2018)
68. [Factorio Forums: 2.0 half-resolution textures report](<https://forums.factorio.com/viewtopic.php?p=695268>): forum. Player claim about low-VRAM downscaling quality
69. [YouTube: Factorio founder interview (Czech, English subtitles)](<https://www.youtube.com/watch?v=CtALqDo9rX8>): video. Found by title in search only; not watched, no transcript read
