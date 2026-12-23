# Timberborn (Mechanistry)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Timberborn is a city-building game made by Mechanistry, a small Polish studio of about 7 people at first and later about 13. You lead a colony of cute beavers in a world where humans are gone. It ran in Early Access from 2021 and reached version 1.0 in March 2026. It has sold over a million copies and has about 96% positive reviews on Steam.

Water is what makes it great. Rivers rise and fall, dry seasons (droughts) come on a timer, and you build dams and reservoirs to survive them. You can read the whole city's health by looking at the map: green land is watered and brown land is dying. The beavers are charming to watch, and a warm wooden art style keeps everything clear.

Players' main complaints are that the late game feels empty and that it is hard for beginners.

Three lessons for our game:
1. Pick one Hyderabad system, such as water and the monsoon, that shows clearly on the map and gives the game a seasonal rhythm.
2. Make happiness come in layers, so parks and landmarks really matter.
3. On phones, simulate people as numbers per neighbourhood, show only a few cute walkers, and plan long-term goals early.

## At a glance

| | |
|---|---|
| Developer | Mechanistry sp. z o.o., an independent Polish studio. Press materials say Warsaw, with staff spread across Poland; the 2021 early-access press release was datelined Gdańsk. Founded by brothers Bartłomiej (lead designer) and Kamil Dawidow (programmer behind the dynamic water system). Founding year is unclear: sources say 2018 or 2016. It self-publishes. Timberborn is its first game. |
| Released | Open alpha on 18 Nov 2019 (public reveal Oct 2019). Closed beta 18 Jun 2020. Steam Next Fest demo 26 Jan 2021. Early Access 15 Sep 2021. Seven major updates: U1 Dec 2021; U2 Sep 2022 (bots, terraforming); U3 Dec 2022 (storage, recycling); U4 May 2023 (farming, performance); U5 'Badwater' Jan 2024; U6 'Wonders of Water' 10 Oct 2024 (3D water, Wonders, official mods); U7 May 2025 (3D land, tubeways, ziplines). Version 1.0 launched 12 Mar 2026, moved from 5 Mar. 1.0 added 20+ automation buildings (sensors, relays, timers), new maps (Oasis, Pressure, Spillage), a visual overhaul, a reworked tutorial, building duplication and Steam achievements. |
| Platforms | PC (Windows) and macOS only, sold on Steam, GOG, Epic Games Store and Humble. Min spec: Windows 10, 4-core 1.7 GHz CPU, 8 GB RAM, GTX 950 / R9 380 with DX11, 3 GB disk. macOS 13+ needs Apple M1 or better. No console or mobile version has been announced; only fan requests and speculative articles exist as of Dec 2026. |
| Engine and tech | Unity, with a C# codebase. The interface moved from uGUI to Unity UI Toolkit (UXML/USS) over several months. Their custom UI work: a UXML attribute that localizes text automatically, tag-based localized sprites, image dropdowns, custom tooltips, a panel-stacking manager and 9-slice backgrounds. The UI ships in 12-15 languages, interface text only, no voice. Water runs as a custom grid simulation: a 2D or '2.5D' height-field model until Update 6 (Oct 2024), then full 3D water with stacked layers and communicating vessels. Update 7 added 3D land simulation. In Update 4 the devs replaced some Unity default systems with custom code (details not public). Official modding uses a Unity project on GitHub (mechanistry/timberborn-modding) that imports the game's DLLs and assets and builds mods into the right folders. Data definitions were called 'Specifications' and became 'Blueprints' in U7. |
| Team and development time | 7 people at the 2021 Early Access launch (Game Developer article and GameRant interview). 13 people 'distributed across Poland' in a later Unity case study, which is undated and probably from 2023-24. Named roles include a designer, a communications/community manager, programmers and an outside freelance composer (Zofia Domaradzka). Development ran about 6.5 years from the first public alpha (2019) to 1.0 (2026), 4.5 of them in Early Access. |
| Business model | Premium one-time purchase. Seen on Steam India on 23 Dec 2026: list price ₹1,500, on sale for ₹1,050 (30% off). The US price was not checked. The only paid DLC is the Soundtrack (₹345 list, 11 tracks). There are no ads, no in-app purchases and no paid expansions. All content came as free updates, about twice a year. The game is discounted often: since Update 1 it has kept a 20% discount, the threshold for Steam's wishlist emails. It has also run its own 'Earth Appreciation Festival' sale, giving 15% of revenue to charity. Sales: 130,000 copies in the first week of Early Access, over 1 million by 2023, and the '1 million+' figure was repeated at 1.0. Free Steam Workshop and official mod support. |

## Reception

Very positive throughout. Steam shows Overwhelmingly Positive: 96% of 25,403 English reviews all-time and 99% of 1,302 recent reviews (Dec 2026). The rating held through all of Early Access; a Unity case study cites about 18,000 reviews at an earlier date. On OpenCritic the top-critic average is about 86 with 94% recommending, from 17 reviews, mostly 8-9.5/10 after 1.0. Metacritic listings show critic scores around 80-82. The Early Access launch peaked at over 12,300 concurrent players, and the Badwater update brought a post-launch peak of about 10,900. Critics call it one of the most original city builders in years because of water management and vertical building. The repeated complaints are the late game, onboarding, and the lack of goals or a campaign.

**Praised**

- Water as the core mechanic: dams, floodgates, reservoirs and irrigation feel new for the genre. Reviewers say 'when the water math clicks, this thing is dangerously hard to put down' (GameGeeker, second-hand).
- Droughts and later toxic badtides replace the usual 'winter' threat, so each cycle has a clear survive-the-dry-season rhythm.
- Vertical building (stacked homes, platforms, stairs, ziplines, tubeways). Players kept building tall structures even after the colony was safe.
- Charming beavers that are 'delightful' to watch. They take breaks such as standing on balconies to look over the city, which makes them feel like more than automatons (Ctrl blog, 2021).
- A polished 'lumberpunk' wooden-machinery look. Critics describe it as 'easy to understand, tough to master'.
- A long, steady stream of free updates and a responsive developer. Each update added a visual, easy-to-explain feature.
- The 1.0 automation (sensors, logic gates, timers, relays) gives the late game something to optimise.
- Good performance for its class at early access (it ran well on Linux via Proton), plus a strong modding scene and map editor.

**Criticised**

- Late game goes empty: 'once your colony has enough food and water, then you're pretty much done' (Ctrl blog). It becomes a sandbox with no clear objectives (several 2026 reviews; Try Hard Guides says the challenge faded as the mechanics became familiar).
- No objective-based campaign or story mode. Newcomers can feel lost (The Games Machine, SECTOR.sk, NextPlay).
- Weak or insufficient tutorial and a steep learning curve (Game8, Invision). New players often run out of food or water by the end of the first drought. The tutorial was reworked for 1.0.
- Water can be chaotic. It takes the easiest route, so a small change can flood the colony.
- Some rules feel unintuitive. For example, beavers needed stairs to get in and out of water, which the reviewer found strange for beavers.
- Beaver AI and pathing struggle in complex vertical builds (JsemGamer).
- Large colonies get slow. Player reports describe slowdown from a few hundred beavers, about 2 fps at around 2,000, and 1-5 second autosave stalls. One player claims the game uses only about 2 threads (unverified).
- Only two factions, and replay value seems low for a 1.0 release (Game8).
- Early on, unmet happiness had no penalties and tech could be unlocked in any order, so the needs system felt shallow (2021 review). Later updates deepened it.
- Badwater (U5) was 'too brutal for casual players', and the devs had to tone it down.

## Core loop and progression

Setting: humans are gone, and beavers rebuild in a post-apocalyptic river valley. The developers call the theme 'beavers vs. the environment', with water as 'our antagonist, really'.

Minute to minute: place buildings, paths, stairs and dams on a 3D tile grid. Assign beavers to jobs (lumberjacks, gatherers, farmers, builders). Watch water levels and stockpiles. Set floodgates and sluices. Adjust priorities.

Session rhythm: a cycle of temperate (wet) season, then drought, and later badtides (toxic badwater). During the wet season the player stores water behind dams, fills water tanks and stockpiles food. During drought, rivers dry up, crops beyond the shrinking irrigation die, and the colony lives off its reserves. Each cycle is a 'did I prepare enough?' test.

Progression: Science points, made by beavers in an Inventor workshop, unlock buildings and upgrades in a tech tree; one fan wiki gives the Water Dump at 250 science. Advanced buildings need metal salvaged from ruins ('scavenging'). Population grows through breeding: Folktails breed in Lodges when the couple has no negative needs, while Iron Teeth use breeding pods. Districts split a big colony into semi-independent settlements that share goods. Bots, from Update 2, are mechanical workers with 'Condition' instead of needs. Terraforming and dynamite reshape land. Late-game Wonders arrived in U6, and 1.0 added automation logic (sensors, AND/OR/NOT/XOR, timers, relays).

Factions: Folktails (nature-friendly farmers) and Iron Teeth (industrial). Each has its own buildings, food chains, needs buildings and look. Iron Teeth unlock after Folktails reach well-being 15 (per the fan wiki).

Difficulty and failure: Easy, Normal and Hard presets plus Custom (drought duration multiplier, handicap %, cycle counts, badtide settings). A colony can fail: beavers die of thirst (about 5.7 days without water) or hunger (about 5 days without food). There are no scripted scenarios; maps come with set starting conditions and a map editor. The demo had a cycle limit, and players liked to bypass it.

What keeps players coming back: harder maps and difficulties, two factions, an engineering-puzzle 'build it beautiful and tall' sandbox, regular free updates (about two a year, each with a showcase feature), mods and the Workshop. The known weakness is the lack of end goals once water and food are solved.

## Economy and simulation

Money: Timberborn appears to have no currency. Its economy is physical goods (logs, planks, food, water, gears, metal, treated planks, books and so on) plus Science points that act as the unlock currency. I infer this from the store page and wikis, which never mention money; no single source says it outright. Goods move between workplaces and storage, carried by beavers, so throughput depends on walking distance, workforce and well-being.

Demand comes from population needs. Basic needs: Hunger, Thirst, Sleep, Shelter, Injury, Wet Fur, and Contamination from badwater. Higher needs: Nutrition (food variety), Social Life (campfires, rooftop terraces, agoras), Fun (lido, carousel, books), Aesthetics (nearby decorations such as shrubs, lanterns, roofs, statues) and Awe (nearby monuments). Each satisfied need adds Well-Being points; unmet needs subtract points and show a red bar. Well-Being tiers, up to 72+, give bonuses to Work Speed (up to 260% after U7), kit Growth Speed, Movement Speed and Life Expectancy. Needs decay daily; attractions decay faster than decorations. Unmet basic needs carry concrete penalties: hunger -50% work speed and short shifts, thirst -25% movement, exhaustion makes beavers unemployable and they fall asleep where they stand, and contaminated beavers refuse to work.

Simulation: every beaver is a pathfinding agent with needs and a job, simulated individually rather than as statistics. Water is a grid-based fluid simulation. Before U6 it was a 2D height-field, a 'sheet' laid over the terrain with height = ground + depth per tile; a player analysis says water flowed only between orthogonal neighbours (unverified). U6 (Oct 2024) made it fully 3D: stacked water layers with buildings in between, communicating vessels, water flowing over buildings, aqueducts and underwater tunnels. Evaporation is lost per exposed surface tile, so wide shallow pools dry faster than deep narrow reservoirs (fan wiki). Irrigation (green land where crops and trees grow) spreads from water, and its radius depends on depth, so during drought the green zone visibly shrinks and the farthest crops die first. Badwater is a second fluid that contaminates land and beavers. Early versions sent water down fixed channels with only water wheels; dams and physics came 'relatively late' (dev interview). U7 added 3D land simulation.

Tick rates and algorithms: not published. Players suspect that water simulation and cross-district pathing are the main CPU costs.

Transport: no vehicles. Beavers walk paths and stairs; later tubeways and ziplines carry them faster. Districts (with no range limit since U4) cut walking distances, and goods move between districts by distribution routes. Power: water wheels and other mechanical sources drive machines through shafts (lumberpunk).

How the game makes the simulation readable: the water level is the visible state of the economy. You can see the reservoir drop, the irrigated green shrink and the land go brown in drought. Status icons appear above individual beavers with unmet needs. Panels show Well-Being as colony, district and individual averages, with a breakdown of how many beavers meet each need. A drought countdown and cycle timer let players plan. 1.0 reportedly added a district overview panel (population, food, water, power), traffic path highlighting, more detailed production tooltips and configurable drought and low-resource notifications. These 1.0 UI claims come only from timberborn.org, an unofficial site that may not be reliable.

## Characters and agents

Design: the beavers are the brand. The studio jokingly calls the game 'a beaver propaganda tool' and wants beavers to be a better-known species in games. The concept started as humanoid platypuses and switched to beavers for their engineering reputation ('they build things with wood'). The emotional goal, from the devs: make players feel affection for the beavers, shown as 'happy farmhands' who work the fields, eat well and sleep well. Running in-jokes in community messaging ('Beavers do not eat fish!', 'Glory to the beavers!') give the brand a light humorous voice.

Each faction has its own look and personality. Folktails are nature-loving and farm-y; Iron Teeth are industrious, with breeding pods, a Motivatorium, coffee and a decorative clock. Beavers have no voices or spoken lines (interface localisation only), and personality comes from behaviour. They take breaks, stand on balconies looking over the city, socialise at campfires, swim (they couldn't for a long time in early builds), read books and sleep. Life cycle: kits grow into adults, age, and die of old age or from hunger, thirst or contamination; Well-Being extends lifespan. Bots, called 'golems' until U3, are a contrasting mechanical worker type with 'Condition' instead of needs, so they skip the care layer. An early idea where worn-out bots exploded and poisoned nearby beavers was cut as 'mostly irritating'.

Feedback to the player: status icons float above a beaver when a need is unmet, and a selected beaver's panel shows its needs bars (red = negative). Slower work and movement visibly signal low well-being. The 2021 critique that starving beavers died without affecting anyone else's mood suggests emotional consequences were thin early on.

How they are built: stylised low-poly 3D beavers in Unity, many on screen as individual agents. I found no primary source on rigging, animation counts, crowd or LOD techniques. Known performance facts: the devs spent about 6 months before U4 on framerate and lag spikes in 'large colonies with hundreds of moving pieces', got up to 80% higher framerate, and replaced some of Unity's default systems with custom ones. Players still report heavy slowdown at roughly 1,000-2,000 beavers.

## Art and visuals

Style: 'lumberpunk', meaning steampunk-style machinery built from wood (water wheels, shafts, gears, wooden towers and platforms) on stylised low-poly 3D terrain with a voxel-like stepped tile grid. The studio says wooden engineering is central to both the look and the mechanics. Colour: the devs named gold/yellow tones 'melded with the lighter colors of wood' as the key visual theme, set against blue water and green irrigated land that turns brown in drought, so the most important state is shown by colour.

Influences: European villages (Greek and Polish thatched styles) and hobbit homes. They deliberately DROPPED curved roofs and round doors in favour of 'map clarity and verticality'. Readable, stackable box shapes beat ornament. One reviewer compared the overall feel to early-2000s CD-ROM strategy games (The Settlers, RollerCoaster Tycoon 3).

Camera: free 3D orbit, zoom and tilt over a tile map. 1.0 reportedly smoothed the camera and added a free-look mode (unofficial-site claim).

Building variety: hand-modelled modular buildings per faction. Vertical stacking (platforms, stairs, overhangs) creates variety without procedural generation. Decorations, roofs, banners (custom banner graphics in 1.0) and monuments let players personalise.

Lighting: a day/night cycle. A 2022 patch added dawn and dusk with unique lighting, variable shadow length and a skybox that gradually changes from day to night. 1.0 brought a 'visual overhaul': lower overall brightness, and per the unofficial site higher-res terrain, better water shaders, more dramatic day/night, new vegetation models and animations, without higher hardware requirements. Seasons change the whole landscape palette: wet = green and blue, drought = dried brown, badtide = toxic water colour. That is the strongest visual 'weather' system.

Juice: water flowing, filling and spilling over dams; water wheels turning; beavers bustling. One effect, waterfall foam, was abandoned after many attempts.

Staying fast: the minimum spec is a GTX 950-class GPU, so the art style is cheap to render. They also did custom engine-system replacements (U4). Water and agent count remain the bottlenecks.

## UI, UX and controls

UI tech: rebuilt in Unity UI Toolkit, an HTML/CSS-like approach (UXML + USS). Results reported by the developers: merge conflicts fell from several a week to zero; UI prototypes went from 1-3 days to hours; design iteration went from weeks to at most a week; waiting on art assets went from days to hours. It also made UI scaling and hideable menus practical. Game logic was separated from UI logic, so UI parts can be tested alone.

Screen structure (wiki.gg UI category): a main screen with a toolbar (13 sub-pages of build categories), Manage Settlement, Time controls (game speed), Population Management, Object Detail panels for the selected building or beaver, Actions, status icons over beavers, key bindings, and a tutorial.

Build tools: tile placement with drag for paths and repeated buildings, plus building duplication and copying building settings (1.0). Floodgate and sluice controls. Priority settings. 1.0 reportedly added build-menu search and better categories (unofficial-site claim).

Information design: Well-Being breakdowns (colony, district, individual; how many beavers meet each need), a drought or badtide countdown, and production and consumption tooltips. Visual overlays of water depth and contamination, and irrigation shown directly on the terrain colour.

Notifications: drought warnings, low resources and building damage; these are configurable in 1.0 (unofficial-site claim).

Onboarding: the tutorial was reworked for 1.0 to 'introduce new players to core concepts more gradually'. Before that, critics repeatedly called it weak, and new players often failed their first drought. The demo was designed for failure-friendliness: short, so 'players don't lose much progress, and you can still have fun if you fail'. It showed locked content greyed out, had prominent Wishlist and Feedback buttons, and ended a run with an easy-to-share summary screen.

Feedback channels: a public FeatureUpvote board and a Discord (about 40k members); deliberately no public roadmap.

Touch or mobile: none. The game is PC/Mac, mouse and keyboard; no controller or console version was found.

## Audio

Composer: Zofia Domaradzka, a Warsaw freelance game composer, wrote the full soundtrack. It is sold as an 11-track DLC album. The studio had no in-house composer. Direction from the designer: sound should be 'Industrial, but beaver: not human'. Early medieval-sounding drafts were rejected. A secondary aggregator source, unverified, describes the score as instrumental and rooted in European folk with modern arrangement, evoking both wilderness and engineering.

Adaptive element: Mechanistry's press release says the soundtrack has instrumental differences between wet seasons and droughts, so the music follows the game's main state. No technical details were given.

Community audio: 'The Shores of Beaver Bay' was a sea-shanty arrangement by the composer, with community-written lyrics and a chorus made from player recordings sent in during a May 2022 'Timberborn Sing-along'. It was revealed at the Save & Sound festival (July 2022) and added to the credits. Fans also recorded their own shanties.

There is no voice acting; Steam lists interface text only for all 15 languages. Ambient and UI feedback sounds (water, wood, machinery) were not documented in the sources I found.

## How it was made

Origin: the founders first considered an MMO and chose city builders instead. The concept went from humanoid platypuses to beavers. Water started as fixed channels with only water wheels; dams and physics came 'relatively late', and the water system (Kamil Dawidow) became the identity. Inspirations they name: SimCity, Settlers, Zeus, Factorio, Cities: Skylines, Ringworld. They ask of each feature whether it would work in their game.

Process: a public open alpha in Oct 2019 (about 17k wishlists in year one) was followed by a redesign and an invite-only closed beta. Oct 2020 brought the first water-physics build, a trailer and new key art. The Jan 2021 Next Fest demo was the third most played, with 100k+ players and +91k wishlists in three weeks. They reached about 261k wishlists before Early Access.

Early Access lasted 4.5 years with about two big free updates a year, each built around one visual, easy-to-explain feature (bots, badwater, 3D water, ziplines, automation). An Experimental branch, used by about 10% of players, gets everything first. Updates launch on Thursdays with mid-size creator coverage through the weekend. The team keeps long feature wishlists from yearly company meetings, builds only a fraction, and takes player votes into account (vertical architecture, wonders and sluices were player-driven). Cut features: an Iron Teeth kindergarten (a 'balancing nightmare'), exploding bots, bot recycling and waterfall foam. The comms lead says failed ideas are 'the nature of gamedev' and that this is an advantage of Early Access. No public roadmap: 'we'd rather do that than promise something and then start delaying stuff.'

Tools: Unity and C#. UI Toolkit replaced uGUI because uGUI prefabs were not human-readable and caused several merge conflicts a week. A custom 2D, then 3D, water simulation. Custom replacements for some Unity default systems after about 6 months of benchmarking for U4.

Modding: official support since U6 (Oct 2024) after 'many long months' of work. Hundreds of assets were migrated to a data-driven format (Specifications, renamed Blueprints in U7). A GitHub Unity project (mechanistry/timberborn-modding) imports game DLLs and assets and builds mods into the right folders. The 1.0 goal: 'copy the template, and the mod is ready'. Two staff programmers made popular mods in their spare time, and community mods have inspired official features. Steam Workshop and a map editor are included.

Marketing lessons from the studio's own Game Developer postmortem: mid-size creators who actually play the genre worked best; YouTube and TikTok post-boosting worked best by 2024, Facebook ads stopped being cost-effective and Reddit, Twitter and Google ads were weak; aim each update at a Steam front-page feature. A last-minute backend change at launch hour took the store page down for about 30 minutes.

There is no GDC talk on Timberborn in my sources. A Game Developer deep dive, 'Designing the dynamic irrigation and water systems in Timberborn' (Feb 2023), is cited by Wikipedia, but I could not retrieve its text.

## Standout techniques

### One signature natural system as the 'antagonist' (water), shown directly in the world

- **Why it works:** The whole economy hangs off one physical, visible quantity: water level and irrigated green. Players read the colony's health by looking at the landscape, not at charts, and every building decision is an engineering puzzle around it. It also made the game easy to market ('beavers build dams').
- **How we could adapt it:** Pick ONE Hyderabad-specific pressure and make it visible on the map. Water fits: summer water shortages, lakes and tanks, and monsoon flooding. Use a cheap tile-based system, not real fluid physics: lake and reservoir tiles show a fill level, neighbourhoods near water or pipes look green and lively, and far ones look dusty in summer. Keep it sandbox-friendly. Shortage lowers happiness and growth instead of killing anyone, which fits our no-fail-state rule.

### A seasonal cycle with a countdown (wet season then drought) as the play rhythm

- **Why it works:** It gives a sandbox a natural 'prepare, then survive' heartbeat. Each cycle is a short test with a clear deadline, a short session fits one or two cycles, and the season also changes the music and the landscape colours, so the state is felt as well as seen.
- **How we could adapt it:** Use Hyderabad's real seasons: hot summer, monsoon, pleasant winter. Show a small season dial in the top bar with 'days to monsoon' or 'summer coming'. Summer raises water demand; monsoon refills lakes but can flood low roads. Swap the palette, using a tint over the whole map or a different tile set per season, and swap the music mix per season. Festivals such as Bonalu or Bathukamma could arrive with the seasons and give demand boosts. A soft challenge, no fail state.

### Layered needs and tiered Well-Being with concrete, visible bonuses

- **Why it works:** Basic needs (food, water, sleep, shelter) keep people alive. Higher needs (social, fun, aesthetics, awe from monuments) give tiered bonuses to work speed, movement and lifespan. Decorations and landmarks have a mechanical point, not just looks, and players get an endless 'make them happier' goal after survival is solved.
- **How we could adapt it:** Neighbourhood happiness = basic services (water, power, transport) + nicer things (parks, chai stalls, markets, temples and mosques by distance) + 'awe' from nearby landmarks such as Charminar and Golconda. Show tiers such as 'Content → Happy → Thriving' with a clear perk at each: faster growth, more tax, attracting IT offices. Compute it per zone or per district (statistics), not per citizen, so it stays cheap on phones.

### Per-character status icons and visible idle behaviour

- **Why it works:** Floating icons over a beaver with an unmet need, plus visible breaks such as looking out from balconies or sitting at campfires, turn numbers into stories and make players care. Reviewers single out watching the beavers as 'delightful'.
- **How we could adapt it:** Show a small number of decorative citizens, rickshaws, scooters and street vendors that wander roads, capped at maybe 30-60 sprites on screen. Each zone shows a tiny speech-bubble icon when it is unhappy: a water drop, a bus, a power bolt. Tapping a building shows the residents' top complaint in one short line. The people are cosmetic; the simulation stays statistical.

### Clarity over ornament in the art, with a tight signature palette

- **Why it works:** The devs dropped curved roofs and round doors to keep the map readable and stackable, and anchored the look on gold/yellow and light wood. A restricted palette plus clear silhouettes reads well at small sizes and keeps rendering cheap (min spec GTX 950).
- **How we could adapt it:** Define 4-6 base colours for our Hyderabad look: warm sandstone and ochre (Old City), Charminar-limestone cream, neem green, and glass-blue for the IT district. Keep building silhouettes simple and blocky, so they read at phone zoom and draw cheaply in Phaser. Spend detail only on landmarks.

### Each update built around one visual, easy-to-explain feature

- **Why it works:** Bots, toxic water, 3D water, ziplines, automation: each was screenshot-friendly and gave creators and press a hook, and the cadence of about two updates a year kept the community alive for 4.5 years without a public roadmap.
- **How we could adapt it:** Plan our milestones as headline features that make a good share-able screenshot: 'Monsoon arrives', 'Metro line', 'Hussain Sagar lake and Buddha statue', 'IT district skyline at night'. Avoid promising dates publicly; keep a private list and ship when ready.

### A failure-friendly, short demo or first session with greyed-out locked content and a shareable summary

- **Why it works:** A short session meant failing cost little. Showing locked items greyed out teased depth. An end-of-run summary screen made players share results. It drove 100k+ demo players and +91k wishlists.
- **How we could adapt it:** For a web link game: a first 10-minute 'starter Hyderabad' with locked landmarks shown greyed in the build menu, and an end-of-session card ('Your city: 2,340 people, 3 landmarks, happiest area: Banjara Hills-style district') sized for WhatsApp sharing.

### Data-driven content and HTML-like UI separated from game logic

- **Why it works:** Moving to a markup/stylesheet UI and a data format (Blueprints) cut UI iteration from weeks to days, removed merge conflicts and made official modding possible.
- **How we could adapt it:** Keep all building, zone and landmark definitions in plain JSON or TypeScript data files that the AI assistant can edit safely. Build menus and panels as HTML/CSS over the Phaser canvas, kept away from the simulation code. That makes responsive phone layouts, translations (Telugu, Hindi, Urdu, English) and tweaks much easier.

## Pitfalls to avoid

- Empty late game. Once food and water were solved, 'the game won't throw any more challenges at you'. Plan long-term goals early (landmark unlock chains, neighbourhood milestones, optional challenges), not after launch.
- No goals or campaign confuses newcomers. A pure sandbox needs gentle objectives or a checklist, even without a fail state.
- Weak tutorial and first-cycle wipeouts. New players often failed the first drought. Teach one concept at a time and make the first 'pressure' mild and clearly signposted.
- Chaotic simulation punishes small edits. Water taking the easiest route could flood a colony from a tiny change. Preview the consequences before a build is confirmed (ghost overlay showing affected area) and keep systems predictable.
- Unintuitive rules, such as beavers needing stairs to get out of water. Avoid rules that break players' real-world expectations without a visual hint.
- Simulating thousands of individual agents with pathfinding hurts performance: slowdown at hundreds, about 2 fps at around 2,000, autosave stalls. On a cheap Android phone, simulate citizens as numbers per zone and cap visible sprites. Save in small chunks, or off the main thread, to avoid hitches.
- Difficulty spikes in updates. Badwater was 'too brutal for casual players' and had to be tuned down. Keep new pressures optional or scalable.
- Irritating mechanics such as exploding bots. Prototype risky ideas cheaply and cut what playtesters find annoying rather than fun.
- Pathing and AI struggling in complex layouts. Keep the road and connection logic simple and debuggable (grid road graph, clear 'not connected' warnings).
- Launch-day risk: a last-minute backend change at launch hour broke the store page. Freeze changes before any public release.

## Lessons for our game

- Choose one signature, visible system that is unique to Hyderabad (water and seasons is the strongest candidate) and let it drive both play and the look of the map, the way water does in Timberborn. Make it tile-based and cheap, not physics.
- Add a season clock (summer, monsoon, winter) with a top-bar countdown. Each season changes demand, map tint and music mix, giving the sandbox a 5-10 minute rhythm that fits phone sessions.
- Make happiness layered and rewarding: basic services first, then 'nice things' (parks, markets, places of worship by radius), then 'awe' from real landmarks. Each tier gives a visible perk, so decorations and landmarks matter mechanically.
- Make the state readable without menus: green, lively tiles where serviced and dusty, dull ones where not; small floating need icons (water, bus, power) over unhappy zones; a one-line 'top complaint' on tap.
- Keep the art clear and blocky with a fixed small palette. The Timberborn devs dropped ornate roofs for readability, so save detail for landmarks and keep ordinary buildings simple so they read at phone zoom and render fast.
- Simulate citizens as numbers per zone. Use a capped crowd of cosmetic walkers and vehicles (dozens, not thousands) for life and charm; Timberborn's per-agent design is the reason it slows down in big cities.
- Plan the long game early: a chain of landmark unlocks, neighbourhood growth milestones (Old City to IT district) and optional goals, so the sandbox doesn't feel 'done' once services are covered.
- Build a failure-friendly first session: a short guided start, locked landmarks shown greyed out to tease, and a shareable end-of-session city card for WhatsApp.
- Keep content data-driven (JSON or TS data for buildings and landmarks) and UI as HTML/CSS over the Phaser canvas, separate from the simulation. This sped up Timberborn's iteration hugely and suits an AI-assisted workflow.
- Ship in themed milestones, each with one screenshot-able headline feature. Collect feedback through a simple feedback link and avoid public dated roadmaps.

## Confidence and gaps

High confidence: release dates, Unity engine, team sizes at the two dated points (7 in 2021; 13 in the undated Unity case study), sales over 1M, Steam review figures, price in INR as of 23 Dec 2026, Soundtrack as the only DLC, marketing numbers, UI Toolkit results, art-direction quotes and cut features. All of these come from developer or official sources.

Medium confidence: the needs and well-being numbers, which come from the community wiki.gg (some pages are stubs; the Wellbeing page lists odd extra factions). Difficulty presets and Custom parameters were seen only in search snippets. That there is no money currency is inferred, not stated outright by a source.

Low confidence: timberborn.org's specific 1.0 claims (district overview panel, traffic highlighting, configurable notifications, 15-25% FPS gain, HTTP automation components). It is an unofficial site and these were not cross-checked. Player-reported performance thresholds (about 2 fps at 2,000 beavers; 2 threads) are anecdotal.

Not found or not read:
- The Game Developer water-systems deep dive (Feb 2023), which is the key primary source on the water algorithm. The URL I guessed returned a listing page. Tick rates, grid resolution and the flow algorithm therefore remain unconfirmed.
- No source on beaver rigging, animation, LOD or crowd tech, or how many agents render on screen.
- No GDC talk found.
- Full 1.0 patch notes; the Neowin 1.0 review was blocked (403), and the PC Gamer 1.0 article body was truncated.
- The US/EUR price.
- Ambient and UI sound design details; there is no composer interview on technique.
- Studio founding year (2016 vs 2018) and HQ (Warsaw vs Gdańsk) conflict between sources.
- No console or mobile port found as of Dec 2026, but I did not check official social channels.

I did not watch any videos. All 30 calls were used.

## Sources

1. [Timberborn - Wikipedia](<https://en.wikipedia.org/wiki/Timberborn>): wiki. Release timeline, update list, Unity engine, composer, 1M sales by 2023, OpenCritic 94%.
2. [Lumberpunk city builder Timberborn launches into 1.0 (Mechanistry press release)](<https://mechanistry.com/press/lumberpunk-city-builder-timberborn-launches-into-1-0-with-new-features-bonus-content-more>): official. 1.0 date 12 Mar 2026, features, automation, storefronts, 1M+ sales, quotes.
3. [Timberborn on Steam](<https://store.steampowered.com/app/1062090/Timberborn/>): official. Price in INR (seen 23 Dec 2026), Soundtrack DLC, review counts 96% of 25,403, system requirements, features, 15 languages.
4. [Deep dive: How we got one million players to give a dam about Timberborn (Game Developer)](<https://www.gamedeveloper.com/marketing/deep-dive-how-we-got-one-million-players-to-give-a-dam-about-timberborn>): dev-blog. Studio's own marketing postmortem: 7-person team, wishlist numbers, demo design, update cadence, ads, creators, no roadmap.
5. [Unity case study: Timberborn UI Toolkit](<https://unity.com/resources/timberborn>): official. 13-person team, uGUI to UI Toolkit migration, iteration-time and merge-conflict numbers, localisation tooling.
6. [Gamepressure: 'Kindergarten still lives in my memory' - Timberborn devs on cut features, mod support and platypuses](<https://www.gamepressure.com/newsroom/kindergarten-still-lives-in-my-memory-timberborn-devs-on-cut-feat/zf8ab4>): interview. Cut features, origin as platypuses, water came late, modding goals for 1.0.
7. [GameRant: Timberborn interview - droughts, E3 2021, beaver propaganda](<https://gamerant.com/timberborn-interview-mechanistry-beaver-civilization-builder/>): interview. Art direction (gold/wood palette, dropped curved roofs for clarity), water as antagonist, inspirations, music direction, team of 7.
8. [Post-apocalyptic beavers sing a sea shanty (Mechanistry press)](<https://mechanistry.com/press/post-apocalyptic-beavers-sing-a-sea-shanty>): official. Composer, community sea shanty, music differs between wet season and drought.
9. [PC Gamer: Beaverpunk city builder update boosts framerate, crop yields by as much as 80%](<https://www.pcgamer.com/beaverpunk-city-builder-update-boosts-framerate-crop-yields-by-as-much-as-80>): article. U4 performance work, dev quote about large colonies, custom replacements for Unity systems (truncated).
10. [OpenCritic: Timberborn reviews](<https://opencritic.com/game/16318/timberborn/reviews>): review. ~86 average, 94% recommend, 17 reviews with verdicts (2023-2026).
11. [Ctrl blog: Timberborn - a cute beaver colony sim with an unrewarding late game](<https://www.ctrl.blog/entry/review-timberborn-colonysim/>): review. Oct 2021 review (7/10): beaver charm, water chaos, late-game emptiness, stairs complaint.
12. [Timberborn Wiki (wiki.gg): Wellbeing](<https://timberborn.wiki.gg/wiki/Wellbeing>): wiki. Well-Being tiers and bonuses, bots' Condition. Lists four factions including unclear entries; treat cautiously.
13. [Timberborn Wiki (wiki.gg): Needs](<https://timberborn.wiki.gg/wiki/Needs>): wiki. Need categories, penalties, starvation and thirst timings, faction-specific buildings (stub page).
14. [Timberborn Wiki (wiki.gg): UI](<https://timberborn.wiki.gg/wiki/UI>): wiki. UI category structure only.
15. [timberborn.org: Timberborn 1.0 what's new](<https://timberborn.org/articles/timberborn-1-0-whats-new-complete-guide>): article. Unofficial fan site; detailed 1.0 UI and visual claims not confirmed by the developer. Low confidence.
16. [mechanistry/timberborn-modding (GitHub)](<https://github.com/mechanistry/timberborn-modding>): repo. Official Unity modding tools: imports DLLs and assets, builds mods.
17. [Search results: Timberborn difficulty (wiki.gg Difficulty page and Steam threads)](<https://timberborn.wiki.gg/wiki/Difficulty>): wiki. Read only via search snippets: Easy, Normal and Hard plus Custom with drought and badtide parameters.
18. [Search results: Timberborn console release fan requests](<https://timberborn.featureupvote.com/suggestions/326091/comment/619521>): forum. Read only via search snippets: no official console announcement found.
