# Cities: Skylines II

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Cities: Skylines II (Colossal Order and Paradox, PC, October 2023) is a very detailed city builder. Every person, family, company and car is simulated: people go to school, find jobs, pick routes by time, cost and comfort, and post about the city on an in-game social feed. Its road tools, huge maps and choose-your-own-path progression were praised. But it launched running very badly. Its 3D people had no simpler far-away versions (even their teeth were fully modelled), almost everything cast expensive shadows, and the game drew far more detail than anyone could see. The studio chose to ship anyway, and reviews stayed 'Mixed' for years. In 2026 a new studio, Iceflake, is still fixing performance, and recent reviews are now 'Mostly Positive'. The most useful lessons for our game: (1) Set a speed target on a cheap phone first, and give every picture a simple far-away version. (2) Simulate numbers, not individual people: show only a few walkers and cars near the camera. (3) Make the simulation easy to read with colour overlays, simple 'why' tooltips and a friendly resident chat feed.

## At a glance

| | |
|---|---|
| Developer | Colossal Order (Finland) developed it from 2018 until the end of 2025. Paradox Interactive is the publisher. On 17 November 2025 Paradox and Colossal Order announced an amicable split after more than 15 years together. Colossal Order finished a few last updates, including the beta Asset Editor. From the start of 2026, development moved to Iceflake Studios, Paradox's own studio in Tampere, Finland. Iceflake's best-known earlier game is Surviving the Aftermath, and it also has a mobile-game background. |
| Released | Revealed 6 March 2023. Windows release 24 October 2023. The page says it was originally planned for late 2020, and development problems delayed it (Wikipedia, second-hand). Consoles were meant to launch the same day but slipped to spring 2024 (announced 28 September 2023), were delayed again in July 2024 over 'stability and performance', and as of December 2026 are still unreleased (the Wikipedia infobox says 2027). Key update dates: Paradox Mods with code and map modding beta on 25 March 2024; Economy 2.0 in June 2024; 'Detailer's Patch #2' in December 2024 (8 new roads and Traffic Routes); the Bridges & Ports expansion in October 2025; beta Asset Editor and asset mods in patch 1.5.2f1 on 4 December 2025; Paradox Mods out of beta in patch 1.5.7f1 on 29 April 2026; patch 1.6.4f1 on 10 November 2026; the Park Adventures expansion (Iceflake) in December 2026. |
| Platforms | Windows PC (Steam, Xbox PC app; I believe it was in PC Game Pass at launch, but I did not verify this). PS5 and Xbox Series X/S were announced but have still not shipped as of December 2026. No mobile version. |
| Engine and tech | Unity 2022.3 (2022.3.7 in the launch build, per an independent RenderDoc analysis). The simulation uses Unity DOTS (ECS plus the Burst compiler), with about 1,200 ECS systems by that analysis's estimate. Rendering uses HDRP on Direct3D 11. It does not use Unity's Entities Graphics. Instead it has its own rendering layer on BatchRendererGroup, with its own culling, character skinning and virtual texturing, because Entities Graphics' skinning and occlusion culling were still experimental. The UI is Coherent Gameface (HTML/CSS/JS with React, built with Webpack). Characters were generated with Didimo's Popul8 tool. Also used: InstaLOD in the asset pipeline and mod tools, and Odin Serializer. Patch 1.6.4f1 (November 2026) added upscaler support, with FSR4 still pending. The CEO later said: 'Our mistake was to bank on something that was not yet proven' (PC Gamer, 18 March 2026, about Unity/DOTS). |
| Team and development time | Development started in 2018, per press reports of the CEO's comments, so about 5 years to launch. I could not find the exact team size; Colossal Order is a small studio, often described as a few dozen people (not verified). From 2026, Iceflake's City Corner blog names a technical director and a lead programmer working on performance, and the team says it is working directly with Unity. |
| Business model | Premium, one-time purchase. It launched at $49.99 / £41.99. The Steam India price in December 2026 is ₹3,139 (₹2,197 on sale). Paid DLC is sold heavily on top: by December 2026 Steam lists about 30 items, including Creator Packs (community-made building sets sold as DLC, such as Skyscrapers, Modern Architecture and Supply Chains), paid radio stations (Cloud Lounge FM, Synth & Steel in December 2025, Smooth Vibes FM and Skyrail Radio in March 2026; Skyrail is 16 music tracks plus 13 DJ voice tracks), expansions (Bridges & Ports, Park Adventures) and Expansion Pass 2. Bundles include a Starter Edition, a Collection Bundle (23 items) and a Franchise Bundle with CS1. Free updates, free mods through Paradox Mods, and a free-to-play week on Steam from 12 November 2026. The 'Beach Properties' asset pack (March 2024) had only 4% positive Steam reviews and was withdrawn with refunds in April 2024. No ads and no in-app purchases inside the game. |

## Reception

Critics were mixed to positive about the design and harsh about performance. Metacritic (PC) is 74. Examples: PC Gamer 77 ('bigger than the original, but not quite better'), IGN 6/10, Game Informer 7.5, GamesRadar+ 2/5 ('Its promise is completely overshadowed by its technical problems'), Shacknews and VideoGamer 8/10. It was nominated for Best Sim/Strategy at The Game Awards 2023. Commercially strong: over 100,000 concurrent Steam players at launch and over 1 million copies sold by February 2024. Players turned negative during 2024 over performance, the empty-feeling simulation, missing mod tools and the Beach Properties DLC. A Paradox spokesperson said feedback had 'risen to toxic levels', and Paradox's deputy CEO admitted in October 2024 that the game shipped too early. As of December 2026, Steam shows all-time Mixed (58% of 35,694 English reviews) and recent Mostly Positive (76% of 920). By late 2025 and 2026, outlets were writing that it 'doesn't suck anymore' (The Drive, December 2025), and GameStar called the handover to Iceflake a first step to a better future.

**Praised**

- Road tools: grid tool, replace/upgrade tool, stacked roads, cut-and-fill through terrain, easier intersection rules, and right-click to cancel each step. Wccftech called them 'outstanding'; GamesRadar said the building tools are 'better than ever'.
- Deeper simulation on paper: households across generations, five education levels, companies that hire and shrink, and pathfinding that weighs time, comfort, money and behaviour.
- Far more freedom in progression: XP (expansion points) instead of population-only milestones, and development trees per service.
- Huge maps: up to 441 small tiles, roughly 5x CS1. Climates, seasons, day/night and weather were included at launch rather than sold as DLC.
- Detailed citizens and buildings that hold up close in Photo Mode.
- Patches since mid-2024 (Economy 2.0, road detailers, modding, asset editor) gradually brought recent reviews to Mostly Positive.

**Criticised**

- Very poor launch performance, even on high-end GPUs: very high polygon counts, missing LODs on props and people, about 6,700 draw calls per frame with 72% spent on shadows, and only frustum culling. The studio knowingly shipped below its own 30 FPS target.
- Late-game CPU slowdown: more people means more pathfinding requests. Still being worked on in 2026.
- The economy at launch felt fake and too easy: invisible government subsidies covered costs, imported services were almost free, and rent, demand and 'high rent' warnings didn't match the city's real state. Fixed in part by Economy 2.0 (June 2024).
- Cities felt empty or same-y: stadiums left unused (Gamereactor), and homes that 'look uncannily the same' (Destructoid). PC Gamer said cities felt emptier than CS1 with its years of DLC.
- Mod tools and the asset editor arrived years late. The developer called the missing mod support its 'biggest regret', and the editor was still in beta at the end of 2025.
- Paid DLC seen as low quality or poor value (Beach Properties 4% positive, refunded), and expansions delayed again and again.
- Consoles promised for launch are still unreleased 3+ years later.
- Bugs: citizens stuck in buildings, too many pathfinding requests, company counts exceeding buildings. Some were fixed only in 2026.

## Core loop and progression

Minute to minute: draw roads (freehand, curved or grid), zone along them (residential low/medium/high, commercial, industrial, office), place service buildings (power, water and sewage pipes, though roads also carry power and water to connected buildings), adjust taxes, fees, budgets and policies, and check info views for problems like traffic jams, low happiness or uncovered services. In one session: grow the town, react to Chirper complaints and info views, unlock the next milestone, buy map tiles, and set up districts and transit. Over weeks: a city of hundreds of thousands, megaprojects such as an International Airport or space centre, signature buildings, Photo Mode, mods, and new maps and climates.

Progression (official dev diary #10): there are 20 milestones, from 'Tiny Village' to 'Megapolis', each unlocked by expansion points (XP). Passive XP is granted 16 times per in-game day, based on growth in population and happiness. Active XP is granted instantly for placing or upgrading service buildings, building signature buildings, and extending roads. Each milestone pays out money, development points and expansion permits (amounts rise with each milestone). It also unlocks services, policies, districts, zone types, higher loan limits, and control over taxes and service fees. Each service has its own development tree with tiers and branches. Tier 1 is free, later nodes cost points, and the player chooses the order. Reaching every milestone gives enough points to unlock the whole tree. The stated design reason: CS1 tied milestones to population, so the only path was 'zone more houses'. XP lets someone build a small town next to an international airport without using Unlock All. Map: you start with 9 tiles and can buy up to 441. Signature buildings unlock at milestones and give XP and land-value bonuses.

Time: one day/night cycle is one in-game month, and a year is 12 in-game days (per the climate diary; a GamesRadar report gives a different figure). Difficulty and failure: there is no hard fail state. Pressure comes from going bankrupt (after Economy 2.0 there are no hidden subsidies), people leaving, homelessness, disasters (forest fires in dry weather, hail in cold weather) and traffic. There is an Unlock All option for sandbox players. What keeps people coming back: large-scale creative building, beating traffic, mods and Photo Mode.

## Economy and simulation

Under the hood: agent-based. Every citizen, household, company and vehicle is an ECS entity, updated by about 1,200 DOTS/Burst systems spread over all CPU cores. Pathfinding runs on many cores and there is 'no hard cap' on agents, so hardware is the only limit. I found no evidence that simulation runs on the GPU, apart from about 1.5 ms of simulation compute shaders, probably for water. I could not find the exact tick rate in any source.

Money model (Economy 2.0 dev diary, 3 June 2024): four groups take part — the city, households, companies, and abstracted 'investors'. Money moves through sources and sinks, both inside the city and to and from the outside world. The city's main costs are building and running services, and roads. Changes in June 2024:
(a) Removed the government subsidies that quietly covered costs as the city grew.
(b) Raised service running costs a lot.
(c) Importing services from outside connections now costs a fee that scales with population, behind a policy toggle that is off by default.
(d) Household demand now depends on size and wealth. Wealthy households and families want low density (the most expensive per household); students, poorer households and singles want high density. New households appear based on average happiness, homelessness, residential tax, free school places and open jobs.
(e) Commercial demand follows what households actually buy, and households must pay rent and the garbage fee before shopping.
(f) Work needed per product is now a preset value instead of being calculated at game start. Goods are cheaper for industrial buyers and full price for commercial buyers. Wages were raised so people can afford housing.
(g) Rent: the hidden 'virtual landlord' was removed, so building upkeep is split among renters. Rent now comes from land value, zone type, building level, lot size and a space multiplier. 'High rent' warnings now appear only when a household really can't afford its rent.
(h) Unemployment benefit now runs out, and people who can't find work or pay rent eventually leave.
Land value improvements came earlier, in patch 1.1.0f1.

Citizens: 4 age groups and 5 education levels (elementary, high school for teens, college, university). Teens and adults weigh earning now against studying for more pay later. Happiness = well-being plus health. Well-being comes from about 12 factors: power, water, sewage, garbage, air/ground/noise pollution, service coverage, crime risk, post, internet, apartment size and goods. Conditions (sick, injured, homeless, evacuated, and others) cannot be removed directly; the player must fix the cause. Companies have workplace complexity levels matched to education, and grow or shrink with performance; unfilled skilled jobs lower efficiency. Crime: the chance rises as well-being falls, alarms call the police, patrols arrive after a delay, and criminals may escape. Tourists stay in hotels; city attractiveness (parks, landmarks) sets how many come. Weather moves leisure indoors or outdoors.

Traffic (official traffic AI page): route cost combines Time, Comfort, Money (fuel, parking fees) and Behaviour (willingness to make risky moves like U-turns), weighted by age: teens care about money, adults about time, seniors about comfort. Vehicles use all lanes, overtake, go around blockages and make way for emergency vehicles. Accident chance is calculated per road segment and depends on road condition, lighting and weather. Parking supply and fees change where people go. Long jams make agents re-route. Through-traffic between outside connections is simulated but doesn't affect the economy. Service vehicles are sent by lowest total cost, counting where each vehicle will be after its current job.

Making it readable: info views (traffic flow and volume with red jams, happiness, healthcare, workplace availability, and others), tooltip breakdowns of happiness, info panels for each household and citizen, Chirper posts, the Lifepath journal, and radio news tied to city events.

Performance lesson from 2026 (Iceflake City Corner #4, April 2026): the world changes constantly, so 'nothing can be precomputed ahead of time or baked in'. Late-game slowdown comes from more pathfinding requests as population grows. Planned fixes are smarter pathing and fewer simulated people per building ('reducing population density to better reflect a city's scale'). Fixes already shipped: citizens no longer get stuck in buildings or send too many path requests, and bicycle use was limited because it caused the same problem.

## Characters and agents

DESIGN: Citizens are realistic 3D people (not stylised), in 4 clearly different age groups (child, teen, adult, senior), with many body types and ethnicities. The goal was a realistic, inclusive population reflecting real city demographics. Clothing covers jobs (firefighters, police, office workers, motorcyclists) plus winter and summer outfits. Each citizen has a name, home address, job, education, happiness and a household, often several generations. Personality shows through choices rather than dialogue: teens choose cheap transport, adults fast transport, seniors comfortable transport. Shopping depends on household type (teen households buy electronics, senior households buy financial services). Some teens prefer working to studying. Pets are given to random owners and are purely cosmetic: no effect on happiness, resources, garbage or noise. Humour and voice come through Chirper, the in-game social feed: citizens post about services, unmet needs, praise when needs are met, and life events like moving in together, breakups and new jobs. 'Likes' show how much a topic matters. The 'Follow citizen' feature adds a person to a list, and the Lifepath Journal then logs their life (school, marriage, jobs, moves, illness, death of old age) and their Chirper posts. There is an achievement for following people ('You Little Stalker', per press). Selecting a citizen plays a sound cue that reflects their age, gender and mood; animals have their own cues.

BUILD: Characters came from Didimo's Popul8 tool. Starting from a detailed base mesh in Colossal Order's style, sliders generate varied people. The garment-fitting tool fitted clothes to new body shapes with 'about 95% accuracy', and animations were adapted to different body shapes (Game Developer article; promotional). CS1 had only about 50 citizen models. The claimed memory-optimised format and batch rendering (many characters per draw call) allowed 'up to 10,000 characters' on screen.

Reality at launch (RenderDoc analysis): about 56,000 vertices per character before hair, clothes and accessories, with NO levels of detail (LODs, simpler far-away versions). The teeth mesh alone had 6,108 vertices (vs 1,060 in Didimo's default). In the test frame, 13 sets of teeth were drawn with no visible pixels. Colossal Order said the teeth were not the main cause of the slowdown. A November 2023 patch added LODs for characters, and Iceflake (2026) simplified the teeth further by removing the 'veneers'. Vehicles and service vehicles act as agents with routes and visible behaviour (yielding, overtaking, U-turns for emergency vehicles), and siren style follows the map's theme (European or North American). Feedback to the player: info panels, happiness tooltip breakdown, Chirper, Lifepath, selection sounds, and visible crowds and traffic.

## Art and visuals

Style: realistic, almost photographic, rendered with Unity HDRP. It uses a deferred G-buffer, GTAO ambient occlusion, screen-space reflections and global illumination, volumetric sky, 4 cascaded shadow maps at 2048 px each, TAA, a custom virtual texturing system for static objects, and physically based materials. A free camera from street level to the whole region, plus Photo Mode for close-ups (this is why citizens were made so detailed). Two building and road 'themes' at launch, European and North American, chosen per map. Later Creator Packs and DLC added regional sets (for example San Francisco and a 'Downtown Market Set'). Ten launch maps, some based on real places (River Delta on Shanghai, Lakeland on the Finnish town of Savonlinna). Each map has one of 3 basic climates with 4 seasons, snow cover in cold months, longer winter nights, rain and hail. Day/night is included. Buildings are hand-modelled zoned buildings with level-ups, plus unique signature and service buildings. Reviewers still found rows of homes same-y.

Juice: buildings appear, traffic flows visibly, accidents have physics, and the camera can follow agents. 'Juice' was not a design focus; the appeal is realism.

How it (didn't) stay fast, per the RenderDoc analysis at launch: about 121 million input vertices and 36 million triangles per frame in a town of about 1,000 people at night. Cascaded shadows took about 40 ms of an 87.8 ms frame. 4,828 of 6,705 draw calls were shadows, and almost every object cast a shadow, many covering fewer than 100 shadow-map pixels. The shadow-resolution setting was not wired to anything. A pile of logs had 100,000+ vertices and showed only in the shadow pass; clotheslines had 25,000+ vertices; a parking booth had 40,000+ with props merged into the building mesh, so props couldn't be culled one by one. Only frustum culling existed, with no occlusion culling, and the main menu rendered a full 3D city behind the UI (under 10 FPS on an RTX 3080 in the menu). Most buildings did have LODs, but props, pipes and people did not. Broken motion vectors blocked DLSS/FSR2 at launch; upscaler support only arrived in November 2026. In April 2026, Iceflake still named LOD models, water simulation and terrain as producing 'too many polygons'.

## UI, UX and controls

The UI is built in HTML/CSS/JS with React (Coherent Gameface) on top of the Unity scene, and its cost was negligible in profiling. This is relevant for a web game: a DOM/React-style HUD is fine as long as it stays simple.

Build tools:
- Road tool modes: straight, curved, continuous, grid (drag start and end points and the grid is built for you), and replace/upgrade (add trees, change the layout, bus lanes, tram tracks).
- Stacked roads, cut-and-fill through terrain, and simpler intersection placement.
- Right mouse button cancels the current step; the bulldoze tool removes things.
- Roads (not highways) carry power and water, so far fewer utility lines need drawing.
- Detailer's Patch #2 (December 2024) added 8 roads and a 'Traffic Routes' view.
- Later updates (2026) are removing limits on road and building placement and terrain shaping.

Data and overlays: info views for traffic (flow and volume, jams in red), single-road details (condition, flow, volume), happiness, health/deathcare, workplaces, land value and others. Info panels for each building, household and citizen with tooltip breakdowns. A progression screen with development trees. Chirper feed. Followed Citizens list and Lifepath Journal. A radio mini-player that shows emergency broadcasts and can jump the camera to the disaster.

Notifications: icons over problem buildings and 'high rent' warnings (which since Economy 2.0 appear only for real affordability problems). I did not find details on the tutorial in the sources I read. The 2026 Iceflake work adds UI refinements and more options.

Mods and editor: the Paradox Mods browser is built into the game, with playsets (mod lists) that can be shared, followed creators, and the option to manage mods while logged out. Nothing touch- or mobile-specific: the controls assume mouse and keyboard, and the console controller version has not shipped.

## Audio

Music: all in-game music plays through a radio feature. There are two networks. 'Public Citizen Radio' is publicly funded, plays classical and mixed popular music, carries public service announcements and has no ads. 'Urban City Radio' is commercial pop with ads. Each network has genre stations, some with a host/DJ, plus a music-only option. The radio also airs news based on real city events and problems, and a disaster interrupts the broadcast with an alert. The Early Disaster Warning System building sounds an alarm, and the mini-player can jump to the disaster site. Composer Jonne Valtonen (who also scored CS1) wrote a menu piece and a 'themes' piece with day, evening and night themes, reusing motifs from the main theme. They were recorded with the Staatskapelle Weimar (70+ players), with Jani Laaksonen doing the sample conversion and mixing. Paid radio-station DLCs keep coming (for example Skyrail Radio: 60 minutes, 16 tracks, 13 DJ voice tracks).

Ambience: layers that always follow the camera and change with zone type, weather and events (rain adds a layer). Zoned areas sound different depending on camera distance, and how many shops there are changes the sound.

Building audio: most service buildings and upgrades have their own looping sounds showing what they do and whether they are working. Short random 'spot' sounds add variety. Sounds react to time of day and temperature (schools are silent at night, and birdsong plays only above a temperature threshold). Large buildings use a sound source that moves with the camera. Signature buildings have a category loop that sets them apart from zoned buildings.

Performance: 'audio grouping' limits how many sound sources play at once based on camera distance and how many sources are nearby, switching between close and distant versions so a far highway is still heard. Vehicle sounds change with speed. Citizen and animal selection cues reflect mood, age and type. Middleware (FMOD or Wwise) is not stated.

## How it was made

Started in 2018 on Unity, betting early on DOTS/ECS for a multi-core simulation with very large numbers of agents. Because Unity's DOTS rendering was not finished, Colossal Order wrote its own culling, GPU skinning, virtual texturing and a BatchRendererGroup glue layer. The independent analysis argues this unfinished, home-made layer (weak culling, missing LODs, every object casting shadows) caused most of the GPU cost. The CEO later said the studio 'completely overestimated' Unity: 'Our mistake was to bank on something that was not yet proven' (PC Gamer, March 2026).

Characters came from an external tool (Didimo Popul8). Assets went through InstaLOD. Pre-launch marketing ran about 15+ feature dev diaries (Road Tools #1, Maps & Themes #7, Climate & Seasons #8, Progression #10, Citizens #11, Sound & Music #12, Traffic AI, Economy, and a 'Behind the Scenes' series including 'Citizen Characters').

In September 2023 the minimum PC specs were raised, and consoles were delayed. Before launch the studio admitted it would miss its own 30 FPS target, but chose not to delay because performance 'is not a deal-breaker for all the players' and delay would be 'unfair' (Game Developer, 25 October 2023). It promised the problems were 'not deeply rooted in the game's foundation'.

After launch:
- Patches 1.0.12/1.0.13 and a November 2023 LOD pass.
- Paradox Mods with code and map mods in March 2024; the CEO called the missing launch mod support 'the biggest regret we have'.
- Economy 2.0 in June 2024 (making the economy harder and more transparent).
- Detailer patches.
- The asset editor proved 'more technically challenging than initially anticipated' and shipped only in beta in December 2025 as Colossal Order's parting update.
- In 2026 Iceflake started the 'City Corner' blog. #4 (April 2026) covers performance: GPU problems from LODs, water and terrain polygons; CPU problems from pathfinding as population grows. They built an in-game benchmark/telemetry tool to collect data on which hardware and areas to target, and are working with Unity. #15 (12 November 2026) says there is 'not one magical line of code' and that performance is 'a large beast to conquer', and describes ongoing work to make citizens, companies, households and services behave more consistently while costing less performance.

Modding today: code, map and asset mods through Paradox Mods (not the Steam Workshop), with shareable playsets. Paradox Mods left beta in April 2026.

## Standout techniques

### Progression by XP from many kinds of action (passive XP 16 times per day from population and happiness growth, plus instant XP for building services, landmarks and roads), leading to 20 milestones and per-service development trees where the player picks the order

- **Why it works:** It rewards a well-run small town as well as sheer size, gives a steady stream of small rewards (money, points, permits, new tools), and lets players choose their own route instead of 'zone more houses'.
- **How we could adapt it:** Give 'growth points' for both city health (population, happiness) and actions (building a clinic, finishing a road link, placing a landmark). Milestones named after our own made-up neighbourhood stages unlock zones, services and real Hyderabad landmarks. Add a small choice tree per service, such as transport: bus, then metro, then MMTS-style rail. Keep it to 3-4 tiers so it works on a phone screen.

### Follow-a-citizen life story plus a social feed in which citizens comment on services and life events

- **Why it works:** It turns statistics into stories and emotion. Complaints act as a built-in hint system, and 'likes' show how much the community cares about an issue. This is the warmest part of a very technical game.
- **How we could adapt it:** A cosy 'gossip feed' of short, funny, original posts from made-up Hyderabadi residents (traffic on the flyover, the new park, power cuts, biryani-shop openings with invented brand names). Let the player 'follow' one family and see a short journal of milestones. It is all text and icons, so it costs almost nothing to run.

### Info views: colour overlays on the whole map for one variable each (traffic flow with red jams, happiness, service coverage, land value), plus tooltips that break each number into its parts

- **Why it works:** The simulation is too deep to see directly. A single tap that recolours the map makes cause and effect obvious, and the breakdown tooltips say exactly what to fix.
- **How we could adapt it:** In Phaser, draw a tinted tile layer per overlay (green to red) with 4-5 overlays: traffic, happiness, water/power, land value and noise. One button cycles them. Tap a tile to see a 3-line breakdown such as 'Happiness 62: +park, -noise, -no clinic'. Cheap to draw, and very readable on a small screen.

### Route choice from a weighted cost (time, comfort, money, behaviour), with weights by age group, and service vehicles sent by lowest total cost counting where each vehicle will be after its current job

- **Why it works:** A few numbers give believable, varied behaviour (teens take the bus, adults drive the highway, seniors walk to nearby shops) without scripting, and it makes building transit matter.
- **How we could adapt it:** Use a simple version on the tile grid: each trip picks bus, auto-rickshaw-style taxi, two-wheeler or car by cost = time + fare + comfort, with 2-3 resident types. Route trips between zones (A* on a small road graph, cached) rather than for every person.

### Audio grouping by camera distance, with near and far versions, plus building sounds that react to state, time and temperature

- **Why it works:** It keeps the soundscape rich while capping how many sounds play at once, and sound quietly tells you what a place is doing (a school silent at night, a working plant humming).
- **How we could adapt it:** With the Web Audio API or Phaser sound: at most 3-4 ambient loops picked by the dominant zone on screen (market chatter, traffic and horns, birds and park, IT-office hum) and crossfaded as the camera pans or zooms. Add a short pleasant 'plink' on every build. Use free CC0 sounds only.

### Roads carry power and water to the buildings connected to them; the grid road tool builds a whole block in one drag

- **Why it works:** It removes tedious pipe and cable drawing so the player focuses on layout. Drawing a grid in one gesture is fast and satisfying.
- **How we could adapt it:** This suits one-finger touch perfectly: roads supply utilities automatically within N tiles of a plant, and a 'block' tool drags a rectangle to place a road grid with zoning ready to paint. Show a ghost preview and the cost before the finger lifts.

### Economy redesigned around transparency (Economy 2.0): no hidden subsidies, real rent from land value, density and size, and demand driven by real household spending

- **Why it works:** Players trust and enjoy a system where they can trace money from source to sink. Invisible safety nets make the economy feel fake and too easy.
- **How we could adapt it:** Even in sandbox mode, show a simple monthly money flow (taxes in, service upkeep out, road upkeep out) and make demand bars come from visible causes (jobs vs homes vs shops). Hide nothing, but keep the numbers few.

## Pitfalls to avoid

- Shipping knowingly below the performance target. The studio missed its own 30 FPS goal and launched anyway, which caused years of 'Mixed' reviews. For us: set a frame budget on a cheap Android phone and make it a release gate.
- Detail nobody can see: 56,000-vertex citizens with fully modelled teeth, a 100,000-vertex log pile that only showed in the shadow pass, 25,000-vertex clotheslines. For us, the equivalent is huge sprite sheets, high-resolution textures for things seen at 20 px, and per-person animation when zoomed out.
- No level of detail for people and props, and props merged into building meshes so they couldn't be hidden one by one. Every visual must have a 'far away' version or be hidden at low zoom.
- Expensive lighting everywhere: every object cast a dynamic shadow (40 ms of an 88 ms frame), and a settings slider that wasn't connected to anything. For us: bake shadows into the art and make sure every quality setting really does something.
- Rendering a full 3D city behind the main menu (under 10 FPS in the menu). Keep menus and loading screens cheap.
- Betting on unfinished engine technology (early DOTS) and then building the missing pieces yourself. Use stable, documented features of Phaser and the browser, and avoid experimental APIs.
- Simulation cost growing with population (pathfinding requests) until big cities slow down; the developers are now cutting the number of simulated people per building. Plan from day one for one simulated agent to stand for many residents.
- Hidden 'safety nets' that made the economy fake and too easy, and warnings (high rent) that didn't match reality. Players notice when numbers lie.
- Promising mods, an editor and consoles at launch and delivering them 2-3+ years later. Only promise what exists.
- Selling low-quality paid content (Beach Properties: 4% positive, refunded) while the base game was still broken.
- Measuring too late: the benchmark/telemetry tool arrived in 2026, 2.5 years after launch.

## Lessons for our game

- Set a performance budget now and test it on a real low-end Android phone in the mobile browser, for example a steady 30 FPS with a medium city at full zoom-out. Add a built-in FPS/debug overlay and a 'stress test' city scene that we run before every release (Iceflake built its benchmark tool 2.5 years too late).
- Give every visual a near/far version: full building sprites with people, cars and props when zoomed in; simplified sprites with no people and few props when zoomed out; and colour blocks per zone at the furthest zoom. Hide small decorations below a zoom threshold instead of drawing them tiny.
- Bake lighting and shadows into the art (a soft drop-shadow in the sprite) instead of computing them, and use texture atlases so Phaser can batch many tiles into few draw calls. Make the day/night look a single tint on the whole scene, not per-object lighting.
- Separate the simulation from what is shown: keep population as numbers per zone tile, and show only a small capped pool of walkers and vehicles near the camera (for example 50-150 sprites), recycled as the camera moves. One visible walker stands for many residents.
- Run the simulation on a fixed, slow tick (a few times per second or per in-game hour), spread work across frames, and cache routes between zones. Never pathfind per person per frame; rate-limit path requests, the CS2 late-game bottleneck.
- Make the city readable with one-tap colour overlays (traffic, happiness, power/water, land value) and 3-line 'why' tooltips. Add a cosy, funny resident chat feed in English/Hinglish/Telugu flavour with invented names and brands, which doubles as a hint system.
- Use XP-style progression from both city health and actions, with milestones that unlock real Hyderabad landmarks (Charminar, Golconda Fort, Hussain Sagar's Buddha statue, Cyber Towers-style IT areas with made-up company names) and a tiny per-service choice tree. This keeps the sandbox goal-driven without a fail state.
- Keep the economy honest and visible: a simple monthly money-flow panel and demand bars driven by real causes, with no hidden subsidies. If we add helpers, say so on screen.
- Cut tedium for one-finger touch: roads carry utilities automatically, a drag-a-block road grid tool, paint-zoning along roads, and a ghost preview with cost before the finger lifts. Use undo instead of right-click cancel.
- Keep a lightweight DOM/HTML HUD (CS2's HTML/React UI cost almost nothing), but keep the title screen and menus static images, not a live city render. Only announce features that already work.

## Confidence and gaps

High confidence: the launch tech stack and rendering costs (one detailed independent RenderDoc analysis of patch 1.0.11f1; its timings may be inflated by the tool, as its author notes), and the official dev-diary mechanics (citizens, traffic, progression, sound, Economy 2.0 part one). Also high: the developer change (November 2025 to Iceflake in 2026), Steam review numbers and prices (read in December 2026, Indian-rupee pricing), and City Corner #15 (November 2026).

Medium (second-hand or search summaries only): Economy part two rent details, climate and season timing (sources disagree), road tools, asset editor dates, review quotes, the CEO's 'overestimated Unity' and 'biggest regret' interviews (only headlines and short quotes were readable), and City Corner #4 (read via PCGamesN, not the original post).

Not found or not confirmed:
- Team size.
- Exact simulation tick rate and update intervals.
- The full list of the 20 milestone names and XP thresholds (the CS2 wiki page failed to load).
- Tutorial and onboarding design.
- Exact content of the November 2023 LOD patch.
- Measured FPS improvements across patches.
- Audio middleware.
- Whether it was on PC Game Pass at launch (from memory, unverified).
- Launch Ultimate Edition price.
- Whether the Asset Editor has left beta.
- Details of Park Adventures (December 2026).
- No GDC talk by Colossal Order or Iceflake on CS2 was found.

All 30 allowed searches and page reads were used. Notably skipped: reading the City Corner #4 original, Economy part two in full, the 'Behind the Scenes: Citizen Characters' diary, and a Rock Paper Shotgun April 2024 retrospective. Some search-summary snippets may contain small errors, and claims taken only from summaries are marked in the sources notes.

## Sources

1. [Cities: Skylines II (Wikipedia)](<https://en.wikipedia.org/wiki/Cities:_Skylines_II>): wiki. Release dates, console delays, developer change, LOD patch, review scores, sales, DLC list, Beach Properties
2. [Why Cities: Skylines 2 performs poorly (independent RenderDoc analysis)](<https://blog.paavo.me/cities-skylines-2-performance/>): article. Primary technical teardown: Unity 2022.3.7, DOTS, HDRP, BatchRendererGroup, Gameface UI, draw calls, vertex counts, shadow cost, missing LODs and culling
3. [Citizen Simulation & Lifepath (Dev Diary #11)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/citizen-simulation-lifepath>): official. Citizens, households, education, happiness factors, crime, tourists, Chirper, Lifepath, pets
4. [Dev Diary: Economy part one (Economy 2.0)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/news/dev-diary-economy-part-one>): dev-blog. June 2024 economy rework: subsidies removed, demand, production, wages, import fee
5. [Dev Diary: Economy part two](<https://www.paradoxinteractive.com/games/cities-skylines-ii/news/dev-diary-economy-part-two>): dev-blog. Rent changes (virtual landlord removed, rent formula, high-rent warning); known only from a search summary, not read in full
6. [Traffic AI (feature page / dev diary)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/traffic-ai>): official. Pathfinding cost (time/comfort/money/behaviour), lanes, accidents, parking, service dispatch, info views
7. [Game Progression (Dev Diary #10)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/game-progression>): official. 20 milestones, XP sources, development trees, design reasons
8. [Sound & Music (Dev Diary #12)](<https://paradoxinteractive.com/games/cities-skylines-ii/features/sound-music>): official. Radio networks, orchestral recording, ambience layers, building audio, audio grouping
9. [Climate & Seasons (Dev Diary #8)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/climate-seasons>): official. Climates, seasons, day/night timing; known from a search summary
10. [Road Tools (Dev Diary #1)](<https://paradoxinteractive.com/games/cities-skylines-ii/features/road-tools>): official. Grid and replace tools, stacked roads, utilities in roads; known from a search summary
11. [City Corner #15 - The Road So Far (12 November 2026)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/news/the-road-so-far>): dev-blog. Iceflake status: patch 1.6.4f1, upscalers, ongoing performance and simulation work, Park Adventures
12. [Cities Skylines 2's performance is still struggling, and the devs need your help (PCGamesN, 10 April 2026)](<https://www.pcgamesn.com/cities-skylines-2/performance-blog>): article. Summary of City Corner #4: LOD, water and terrain polygons; pathfinding CPU load; benchmark tool; teeth simplified
13. [Populating the city builder of the future: character diversity in Cities: Skylines II (Game Developer)](<https://www.gamedeveloper.com/programming/populating-the-city-builder-of-the-future-a-deep-dive-into-character-diversity-in-cities-skylines-ii>): article. Didimo Popul8 pipeline, garment fitting, up to 10,000 characters claim (partly promotional)
14. [Cities: Skylines II devs avoided delay to prioritize player enjoyment (Game Developer, 25 October 2023)](<https://gamedeveloper.com/business/-i-cities-skylines-ii-i-devs-avoided-delay-to-prioritize-player-enjoyment>): article. 30 FPS target missed; decision not to delay
15. [Cities: Skylines 2 boss says they 'completely overestimated' the Unity engine's capabilities (PC Gamer, 18 March 2026)](<https://www.pcgamer.com/games/sim/cities-skylines-2-boss-says-they-completely-overestimated-the-unity-engines-capabilities>): interview. CEO quote on betting on unproven tech; only the headline and quote were readable
16. [Paradox and Colossal Order part ways (PC Gamer)](<https://www.pcgamer.com/games/city-builder/after-the-bungled-launch-of-cities-skylines-2-paradox-interactive-and-colossal-order-part-ways-as-development-moves-to-a-new-studio>): article. November 2025 split, Iceflake takeover; known from a search summary
17. [Cities: Skylines II on Steam](<https://store.steampowered.com/app/949230/Cities_Skylines_II/>): official. December 2026 prices (INR), DLC count, review percentages, system requirements
18. [Asset Mods patch notes (Paradox)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/news/asset-mods-patch-notes>): official. Patch 1.5.2f1, beta Asset Editor, 4 December 2025; known from a search summary
19. [Cities: Skylines 2 review (PC Gamer)](<https://pcgamer.com/cities-skylines-2-review>): review. Score 77 and verdict; body text was not readable
20. [Cities: Skylines 2 review (GamesRadar+)](<https://www.gamesradar.com/cities-skylines-2-review>): review. 2/5; 'promise overshadowed by technical problems'; known from a search summary
21. [Cities: Skylines 2 boss says lack of mod support is the 'biggest regret we have' (PC Gamer)](<https://pcgamer.com/cities-skylines-2-boss-says-lack-of-mod-support-is-the-biggest-regret-we-have>): interview. Known from a search summary only
22. [Cities: Skylines II is secretly a car game and it doesn't suck anymore (The Drive, December 2025)](<https://www.thedrive.com/news/cities-skylines-ii-is-secretly-a-car-game-and-it-doesnt-suck-anymore>): article. Later positive reassessment; known from a search summary only
