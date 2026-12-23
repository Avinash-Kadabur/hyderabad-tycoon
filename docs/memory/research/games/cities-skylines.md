# Cities: Skylines (2015), with a short section on Cities: Skylines II (2023)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Cities: Skylines (2015) is a PC city-building game made by a tiny Finnish studio of about nine people. It sold more than 12 million copies. You draw roads, paint zones next to them, and watch houses, shops and factories grow by themselves. Then you fix the next problem: traffic, power, or unhappy people. That 'one more road' loop is why people play for hundreds of hours. Under the hood, every citizen and car is a little agent. The game still stays fast because it only shows some of them, updates them a few times per second, and draws distant people very simply. Colour overlays make the hidden numbers easy to read. The sequel (2023) ran badly at launch because it drew tiny details nobody could see, such as citizens' teeth, with no simpler versions for far away. Most useful lessons for us: (1) make road-drawing the one satisfying main action, with zones filling in automatically; (2) run the city as simple numbers and add a small, capped crowd of cheap sprites for life; (3) add colour overlays and keep problems local and easy to spot, and test on a cheap phone from day one.

## At a glance

| | |
|---|---|
| Developer | Colossal Order (Tampere, Finland; founded 2009 by five developers; earlier made the transit sims Cities in Motion 1 and 2). Published by Paradox Interactive. Per Wikipedia, later Cities: Skylines (CS1) console ports and PC upkeep moved to Tantalus Media (2024). Cities: Skylines II (CS2) was by Colossal Order until Colossal Order ended its involvement (Paradox forum post 'An Update on Cities: Skylines II', 17 Nov 2025). Development then moved to Iceflake Studios. One GitHub mod page says the handover happened in January 2026, so the date is unconfirmed. |
| Released | CS1: announced 14 Aug 2014 at Gamescom; PC (Windows/macOS/Linux) released 10 Mar 2015; Xbox One 21 Apr 2017; PS4 15 Aug 2017; Switch 13 Sep 2018; Stadia 17 May 2022; PS5/Xbox Series 'remastered' version 15 Feb 2023. As read on Wikipedia in Dec 2026, but not checked elsewhere: a Switch 2 Expanded Edition (28 Oct 2026) and a 'LEGO Skylines' spin-off announced Aug 2026. CS2: PC 24 Oct 2023. The console version was delayed to spring 2024, then indefinitely in July 2024; Wikipedia now lists 2027. |
| Platforms | CS1: PC/Mac/Linux, then Xbox One, PS4, Switch, Stadia, PS5/Xbox Series. A separate VR spin-off, Cities: VR, was made by another studio. No official mobile version. CS2: Windows only so far; consoles still delayed. |
| Engine and tech | CS1: Unity, heavily extended. The team wrote its own code on top of Unity for dynamic water on large maps. Roads are node/segment graphs; each segment is turned into a Bézier curve, and one static road mesh is bent along it by a vertex shader. Mods are C# against the game's API and are shared on Steam Workshop. CS2: Unity with DOTS (the entity-component system) and the HDRP renderer on Direct3D 11. A third-party frame analysis found it did not appear to use Unity's Entities Graphics package. The official traffic page says the simulation uses multicore CPUs and has no hard agent limits. CS2 mods go through Paradox Mods (launched 25 Mar 2024) instead of Steam Workshop, so they can work across platforms. |
| Team and development time | CS1 was made by a team of about 9 (PCGamesN, 2015): one designer, a handful of artists and two programmers, including the CEO. Gamasutra described a 13-person studio at launch. The CEO said they 'doubled the programming resource by having two'. Before that, Cities in Motion 2 was built in Unity by 7 people in about 1.5 years. The studio began about 6 years before 2015. The exact CS1 development length is not stated; the concept was pitched to Paradox, which agreed after the troubled 2013 SimCity reboot. The sales target was 300,000 copies (Game Informer, 2021). |
| Business model | A premium one-time purchase. The CS1 launch price is usually given as US$29.99; I could not confirm this from a source. There are no ads and no in-app purchases. Long tail of paid DLC: 11+ expansions (After Dark 2015, Snowfall, Natural Disasters, Mass Transit, Green Cities, Parklife, Industries, Campus, Sunset Harbor, Airports, Plazas & Promenades; Wikipedia also lists Race Day, Mar 2026). There are also mini-expansions, cosmetic 'Content Creator Packs' made by modders with revenue sharing, and paid radio-station packs (Alpine Tunes, Piano Tunes, Deep Focus, Pop-Punk, etc.). Every paid DLC came with a free base-game update, modelled on Paradox's Crusader Kings II and Europa Universalis IV. The CEO said in 2021 there were 20+ DLC packs. CS2 is also premium with DLC; Wikipedia counted 13 DLCs by April 2025. Its Beach Properties DLC was pulled and refunded in April 2024 after the team admitted it was rushed. |

## Reception

CS1 was a major critical and commercial hit. Metacritic scores: PC 85, PS4 81, Xbox One 81, Switch 67. Destructoid 9/10, Game Informer 8.75, IGN 8.5, PC Gamer 86, GameSpot 8, The Escapist 5/5 ('finest city builder in over a decade'). It was widely seen as taking SimCity's place as the leading city builder. Sales: 250k in 24 hours (a Paradox record), 1M in a month, 6M by March 2019, 12M by June 2022; it is Paradox's best-selling game. It was the #2 most-watched game on Twitch at launch after Paradox gave streamers keys two weeks early. Stockholm used it for transport planning, and in Kraków a YouTuber's model of a road interchange led officials to have the design re-analysed and redesigned. CS2 scored Metacritic 74 (PC) with 'Mixed' user reviews at launch. It sold 1M+ by Feb 2024. Reviewers liked the gameplay depth but criticised performance, bugs and economy problems.

**Praised**

- The depth and scale of the simulation: every citizen and vehicle is a real agent you can follow, and traffic is modelled rather than faked.
- Very good road tools: curves, free-form roads, multiple road types; road building as a pleasure in itself.
- Value for money at a low launch price, and huge creative freedom in the sandbox.
- Districts and policies let you give parts of the city their own character.
- Modding and Steam Workshop: 3,000+ items on day one, 20k+ within a month, 200k+ by 2020.
- Ongoing free updates alongside each DLC, and a good relationship with the community (the CEO called this the biggest success).
- Tilt-shift 'miniature' look and large maps (up to 25 tiles, 81 with mods).

**Criticised**

- Few scenarios, disasters or random events at launch (IGN); low challenge. Gridlocked vehicles being teleported away made the game feel too easy for some players.
- Weak tutorial and onboarding.
- Lane choice looks dumb: vehicles queue in one lane while others are empty, and players read this as a bug.
- Chirpy, the Twitter-like feed, was disliked even before launch: there were 'Kill the bird!' threads and a mod to remove it.
- No seasons or day/night cycle at launch; day/night was added in After Dark, and the team says it regrets having no seasons.
- CS1 base game had small oversights that modders found, such as no way to reverse a one-way road.
- CS2: poor performance even on high-end PCs, tiny details rendered without LODs (the 'teeth' story), a broken or unbalanced economy at launch, a rushed DLC, no consoles, and modding not ready at launch.

## Core loop and progression

Minute-to-minute: draw a road, paint zones (residential, commercial, industrial, office) along it, connect power, water and sewage, watch buildings grow by themselves, then check the info views to find the next problem (traffic jam, no fire coverage, noise, unhappy citizens) and fix it with another road, service building or policy. You never place homes directly. Zones only grow along roads, and buildings level up from 1 to 5 based on local conditions such as land value, services and education. Buildings that lack services or land value can become abandoned. This is the 'one more road' loop. Each fix opens up new growth and creates the next small problem, and traffic is the endless puzzle; the developers say many players optimise traffic for hours once they understand the basics.

One session: you start with a 2×2 km map tile, a highway exit and starting money. You grow through population milestones (the first, 'Little Hamlet', is around 500 people; I did not confirm the exact list). Milestones unlock services (schools, fire, police, health, garbage), taxes and policies, mass transit and extra map tiles. You can buy up to 25 tiles (10×10 km), or 81 with mods. Unique buildings and monuments act as long-term goals.

Over weeks: there is no win condition. It is a sandbox with optional pre-packaged mods (Unlock All, unlimited money, hard mode). Players keep coming back for city 'projects' (beautification, realistic layouts, transit networks), the large DLC and Workshop content, and sharing screenshots and videos. Failure is soft: bankruptcy is possible but easy to avoid, and since gridlocked cars teleport away, jams never fully stop the city.

CS2 changed progression because CS1 milestones depended only on population, so the only way forward was 'build more residential'. CS2 instead uses XP. Passive XP is paid 16 times per in-game day for population and happiness growth. Active XP is given straight away for placing service buildings, signature buildings and roads. There are 20 milestones (from Tiny Village to Megapolis). Each gives money, Development Points and Expansion Permits, and the points are spent in a separate tech tree for each service. The stated goal is that 'a small town next to the airport is a valid choice'.

## Economy and simulation

Money: tax income from zones (rates can be set per zone type and density), minus upkeep for services and roads, transit fares, loans, and costs for importing and exporting power, water and goods. Demand is shown as R/C/I bars. According to a community wiki these run from -50 to +50, with 0 meaning balanced, and the residential bar really means 'demand for workers', not 'demand for houses'. Land value comes from parks, services and nearby amenities, minus pollution, noise and crime, and drives building level, density and tax. These finer details come from fan wikis and guides.

Under the hood (CS1): individual agents. Citizens have names, ages, education and workplaces, and the stated design rule was to 'show every citizen and choice rather than faking numbers'. The internal target was cities of about 1M people, so not everyone can be on the streets at once. There is a cap on how many citizens and vehicles are simulated on roads at the same time. Citizens who are not shown still 'count' as travelling, so commuters you can't see don't penalise you. Vanilla limits are 16,383 moving and 32,767 parked vehicles (from a multiplayer mod's developer notes). Destinations have a capacity, and when they fill up they create more demand.

Traffic (official Gamasutra deep dive, 2015):
- Citizens choose the fastest route and pick between walking, transit and car based on car ownership, congestion and the transit on offer. Pedestrians use separate paths, and trips can mix walking and transit.
- Vehicles belong to a building or citizen, so they always have a home to return to. They plan the whole route once and only recalculate if the path changes, and they pick a lane early for their next turn.
- Path cost is based on congestion, speed limit and direction.
- Cars are simple physics objects that steer toward several target points ahead of them along a spline, so they brake before curves.
- Conflicts are first-come-first-served: each car projects a 'watch out' segment, and when two segments cross, speed and distance decide who yields. Traffic lights simply block target points from entering the junction.
- Car movement is simulated about 4 times per second, and rendering blends between two simulation frames so motion looks smooth; harder decisions run even less often.
- Design trade-offs: frequent lane changes caused chaos, so lane changes were limited. When a whole network jammed, the congestion overlay turned every road red and new players couldn't find the real bottleneck, so gridlocked vehicles teleport back to their origin. That keeps the original bottleneck visible. A mod can turn this off.

Readability:
- 19 info views (Dev Diary 9), such as traffic, power, water, pollution, land value, happiness and districts. Each is a colour overlay over a desaturated city.
- A traffic overlay highlights the worst spots.
- Coverage radii appear when you place services.
- Building info panels show the level-up bar and what is holding the building back.
- Chirpy messages voice citizens' needs.
- Districts are painted freely with a brush and show their active policies as icons under the district name.

CS2 simulation:
- Rebuilt economy: households have income, expenses and resources, and go shopping when supplies run low. Money moves through sources and sinks, and the economy can produce layoffs and homelessness. There are 36 resources: 10 raw, 18 material goods, 8 immaterial.
- Pathfinding weighs time, comfort, money and behaviour, and the weights differ by age group (seniors care most about comfort, teens about money).
- Parking, parking fees, accidents (chance per road segment, raised by bad weather and poor lighting) and rerouting around jams.
- Vehicles spread across all lanes.
- Service dispatch uses distance along the actual roads instead of straight-line distance.
- No hard agent cap.
- The economy needed a major 'Economy 2.0' rework in 2024, which shows how hard a fully agent-based economy is to balance.

## Characters and agents

Design:
- Citizens ('cims') are realistic, small, low-detail 3D people in everyday clothes, not mascots. Each has a generated name, age, education level, home and workplace, and you can click one and follow them.
- Their personality comes mostly from Chirpy, a social feed with a blue-bird mascot where named citizens post short, often joking complaints and praise ('need more police', 'traffic again!'). The team first considered an in-game newspaper but chose a Twitter-like feed as 'more modern'.
- Chirpy is the main source of character and humour, and also the most disliked feature. Players wrote 'Kill the bird!' threads and the 'Chirpy Exterminator' mod. Lesson: a mascot that interrupts the player annoys them.
- Vehicles act as characters: service trucks, hearses, garbage trucks, buses and police cars visibly carry out the simulation.

Build (CS1, from the modding asset guide):
- Citizens are rigged 3D meshes bound to one of a few built-in skeleton templates. The template sets the animation, AI type, gender, age group and walk speed.
- Each citizen has a main mesh, seen close up, and a separate distance (LOD) mesh. The guide says the LOD mesh can be under 100 triangles, has no skeleton and is not animated.
- LOD textures are packed into one shared texture atlas, so many distant people can be drawn cheaply.
- Textures must be the same size (powers of two such as 512×512), with low saturation and brightness kept below about 140 RGB so they sit well in the lighting.
- Not everyone is drawn: only part of the population is shown in the streets at once (see the simulation caps).
- The game plays at a tilt-shift scale where people are tiny, so very little character detail is ever needed.

CS2:
- Adds the 'Lifepath' journal, where you follow favourite citizens through school, work, shopping, hospital and retirement, plus an expanded Chirper and a Happiness info view.
- Selecting a citizen plays a short sound that reflects their age, gender and mood.
- Pets and animals are simulated too.

The CS2 cautionary tale:
- Character models were very detailed, including individually modelled teeth, and had no lower-detail versions.
- Colossal Order said the teeth themselves were not a significant cost but admitted that missing LODs were a performance problem they were fixing.
- A third-party RenderDoc analysis of one frame measured about 87.8 ms (about 11 fps) and roughly 36M triangles processed across passes.
- About 72% of draw calls (4,828 of 6,705) were shadow passes, and objects were culled poorly.
- A third-party mod page claims about 56k vertices per citizen with no LOD; not verified.

## Art and visuals

Style: realistic but slightly toy-like. Tilt-shift depth-of-field makes the city look like a miniature model, and the camera zooms from street level out to the whole region. Buildings are hand-made 3D models grouped by zone, density and level (1 to 5). Growables of the same level are mixed for variety, and specialisations come from district policies such as farming, forestry, ore, oil, tourism and leisure. Later DLC added themes, European/'Pearls From the East' styles and specialised districts. The Workshop added hundreds of thousands of player-made buildings and props, so variety stops being a problem for the studio.

Roads and junctions are generated: shader-bent meshes along Bézier segments, with automatic intersection meshes. This makes free-form curved roads look clean, and the RPS piece 'Why road-building in Cities: Skylines is a pleasure' praised exactly this. Segments have a maximum length, which helps them follow terrain and keeps collision and rendering cheap.

Lighting: sunny daytime at launch. Day/night arrived with After Dark (2015) and snow maps with Snowfall (2016). The team regrets not having seasons. Colour grading uses selectable colour lookup tables (LUTs) per map theme; this is from my own knowledge of the game, not a source I checked.

Juice: buildings rise from foundations when zones grow, cars and pedestrians flow visibly, and abandoned or burned buildings look clearly different. Problem icons float over buildings (no power, no water, garbage, sick people).

Staying fast in CS1: the cap on shown agents, simulation at about 4 Hz with blending between frames, low-poly atlased LODs for people, one shared road mesh bent by a shader, and the tilt-shift scale where details are hidden.

CS2 went higher-fidelity with HDRP, and missing LODs, shadow cost and weak culling are the main reasons for its launch performance. The CEO's 2021 statement 'prioritise simulation and gameplay over visuals' is the philosophy CS1 followed and CS2 drifted away from.

## UI, UX and controls

Build tools: road tools with straight, curved, free-form and upgrade modes (upgrade changes a road's type, lanes or direction in place). Zoning is painted with fill, marquee and brush tools along a grid that appears beside roads. A separate brush paints district boundaries, and policies are switched on per district or for the whole city. Service buildings show their coverage radius before you place them. Bulldoze tool. Map tiles are bought from a region view.

Overlays: 19 info views (Dev Diary 9), some with tabs. Each view is a colour heatmap over a greyed-out city, which makes one system easy to read at a time. The traffic view is the main diagnostic tool, and the team changed the simulation itself (teleporting gridlocked vehicles) to keep it readable.

Notifications: floating problem icons over buildings; Chirpy messages from citizens; milestone pop-ups that list what was unlocked; R/C/I demand bars in the HUD.

Onboarding: critics called the tutorial weak. Unlocking things through milestones acts as the real tutorial, since features show up one at a time.

Controls: built for mouse and keyboard. The console ports from 2017 on show it can work on a gamepad, but nothing was designed for touch or phones.

CS2 adds the Lifepath journal, a Happiness info view, tech trees in a 'Progressions' screen, and a radio mini-player that can jump the camera to a disaster.

## Audio

CS1: orchestral, uplifting soundtrack by Finnish composer Jonne Valtonen with Jani Laaksonen; the album is about 2 hours long. Fans call it 'uplifting and epic but not exactly relaxing' (a fan opinion on the Steam forum). From 2017 there are in-game radio stations, and Paradox sold extra genre stations as cheap DLC (Alpine Tunes is 16 tracks and about 1 hour; also Piano Tunes, Deep Focus, Pop-Punk and others), which made music an ongoing revenue stream.

CS2 (official 'Sound & Music' feature page):
- All in-game music comes through the radio: two networks, one public (classical and miscellaneous, public announcements, no ads) and one commercial (pop, with ads), plus a music-only station.
- Hosts and talk shows, news based on real events in your city, and emergency broadcasts that interrupt the music during disasters. The radio mini-player can jump to the disaster.
- The menu theme was recorded by the Staatskapelle Weimar orchestra (70+ players, two 3-hour sessions in one day). The composer described how hard it was to write a recognisable recurring motif.
- Ambience follows the camera and changes with zone type, weather and events. Sounds are grouped by camera distance and the number of nearby sources, so far-off highways stay audible without drowning out everything else. A commercial zone's sound changes with how many shops it has.
- Buildings have looping sounds with short random sounds layered on top. Schools go quiet at night, and birdsong only plays above a certain temperature.
- Vehicle sound changes with speed, and the siren style follows the city's theme.
- Clicking a citizen plays a short sound reflecting their age, gender and mood.

## How it was made

Studio history: Cities in Motion (in-house engine) was a mass-transit business sim. The team scrapped the custom engine ('impossible to sustain… without huge resources') and moved to Unity for Cities in Motion 2 (7 people, about 1.5 years). Cities in Motion 2 taught them transit networks, day/night and rush-hour timetables, and showed how deeply players mod ('players broke the game to pieces'). Staff pitched ideas on an internal wiki, and the Skylines concept came from there. Paradox had earlier turned down a more political city-sim pitch ('we couldn't take them on head-to-head… a niche version'), then approved Skylines after the failed 2013 SimCity reboot left a gap in the market.

Process: prototype early to prove an idea is fun, and plan time for reworks, because 'when entering production, there's not so much room for prototyping'. The team was about 9 with only 2 programmers, so the scope was cut: day/night and seasons were dropped and the focus stayed on roads, zoning, services and traffic. Designers without coding experience were seen as a plus ('frees them from technical limits').

Modding was a core pillar from day one: C# mods, an asset editor and a map editor, all on Steam Workshop. By 2021 four team members had come from the modding community. Mods such as Move It and Metro Overhaul influenced official features (for example a free overground metro). Still, the CEO noted that the most popular mod had about 300k subscribers when the game had over 1M owners, so most players never mod. Post-launch, the team split into one team making DLC and free updates and another experimenting on a new project. After Dark added day/night after players asked for it.

Developer writing: Gamasutra/Game Developer 'Game Design Deep Dive: Traffic systems in Cities: Skylines' (2015) by the programmers and lead designer; Paradox forum dev diaries 1–9+ (roads, zoning, simulation, districts and policies, info views); interviews with PCGamesN, PC Gamer, Game Informer and Wired.

CS2: built on Unity DOTS/ECS and HDRP. The team said Unity's tools were still maturing during development. They raised the minimum PC specs a month before launch and warned that performance might fall short. After launch they ran a weekly 'CO Word of the Week' forum post to communicate with players. The Beach Properties DLC was pulled and refunded in April 2024. The economy was reworked in 2024, Paradox Mods launched in March 2024, and development moved to Iceflake in 2025–26.

## Standout techniques

### The road is the main tool: zones only appear along roads, and buildings grow by themselves

- **Why it works:** Drawing a road is one simple, satisfying action that creates new buildable land and leads to the next decision. The player plans while the city fills in the details, and that is what drives the 'one more road' loop.
- **How we could adapt it:** Keep one-finger road drawing as the main action. Zone strips should appear along new roads so one tap or drag fills them, and homes, shops and IT offices should grow on their own in a few stages, with a short build animation.

### Change the simulation so it stays readable (gridlocked vehicles teleport back to their origin)

- **Why it works:** The developers saw that a realistic total jam turned every road red and players couldn't find the real problem. They deliberately gave up some realism so the bottleneck stays visible and failure stays local.
- **How we could adapt it:** Make sure problems never spread across the whole city. If our traffic or service system jams, reset it softly and highlight the one worst road or block with a pulsing marker, which suits our sandbox with no fail state.

### Colour heatmap overlays over a greyed-out city (19 info views)

- **Why it works:** Turning one hidden number (traffic, land value, coverage, happiness) into colour on the map lets players spot problems at a glance and see the system working.
- **How we could adapt it:** Add 3–5 overlay buttons (Traffic, Happiness, Services, Land value) that grey out the isometric map and tint tiles. In Phaser this can be a tint on tiles or a separate overlay layer, which is cheap on phones.

### Simulate fewer agents than you show statistics for, update them at a low rate, and blend between updates

- **Why it works:** CS1 aimed for about 1M citizens but only shows a capped subset on the streets. Cars update about 4 times a second and rendering blends between two simulation states. Most of the city is just numbers, and the visible agents are there for life and readability.
- **How we could adapt it:** Run the city economy as per-tile statistics on a slow tick (for example 1–4 Hz), and spawn a capped pool of 20–60 visible walkers and autos (reused sprite pool) that move between ticks with tweens. Cap based on the device's frame rate.

### Very cheap distance detail for people: LOD under 100 triangles, not animated, packed into a shared texture atlas

- **Why it works:** People are tiny at city zoom, so close-up detail is wasted. CS2 skipped this (detailed citizens, teeth, no LODs, and costly shadows) and paid for it with an 11 fps launch frame analysis.
- **How we could adapt it:** Keep all characters in one sprite atlas, use 2–4 frame walk cycles, swap to a single still frame or a coloured dot when zoomed out, and never draw shadows per character (bake a simple blob shadow into the sprite).

### Districts and policies painted on the map

- **Why it works:** Painting an area and giving it a name and rules lets players add their own identity on top of the simulation. It is cheap to build and gives a lot of creative ownership.
- **How we could adapt it:** Let players paint named neighbourhoods (Old City, IT district, lakeside, and so on) and switch on 1–3 simple, cozy policies per area (for example 'tree-lined streets', 'night market', 'no heavy trucks'), each with a visible effect.

### Unlocks and a small tech tree that reward many play styles (CS2's XP fix for CS1's population-only milestones)

- **Why it works:** Population-only milestones push everyone to 'spam homes'. XP for happiness and for placing services, plus spendable points, makes many paths valid and gives short-term goals.
- **How we could adapt it:** Give 'growth points' for population, happiness and placing services, and let players spend them to unlock Hyderabad landmarks and building types in any order.

### Citizen voices that show the simulation (Chirpy) and adaptive ambient sound

- **Why it works:** Short, funny messages from named citizens explain needs in human terms. Ambient sound that follows the camera and the type of area (busy market, quiet homes, rain) makes the city feel alive without any extra UI.
- **How we could adapt it:** Add a small, easy-to-dismiss feed of cute citizen 'thought bubbles' about needs (with made-up names and gentle humour), throttled so it never interrupts. Add 2–3 looping ambience layers that crossfade by zoom level and by what is under the camera.

## Pitfalls to avoid

- Spending detail on things nobody can see (CS2's teeth and full-detail characters with no LOD): set a strict budget per sprite and per frame, and test on a cheap Android phone from day one.
- Too many draw calls and shadows (72% of CS2's draw calls were shadows): avoid real-time shadows; bake soft shadows into art and batch sprites using atlases.
- A mascot or notification system that interrupts and nags (Chirpy backlash): keep feedback optional, rate-limited and easy to mute.
- Realistic gridlock that fills the screen with red and hides the real cause: design failure to stay local and easy to read.
- Population-only progression that rewards spamming homes: reward variety, services and happiness.
- Lane and agent behaviour that looks stupid (all cars queuing in one lane) gets read as a bug; if agents are visible, their behaviour has to look plausible.
- Weak tutorial (criticised in CS1): teach through staged unlocks and short contextual hints on a phone.
- Shipping before performance targets are met, then raising minimum specs and delaying platforms (CS2): treat 'smooth on a cheap phone' as a release gate, not something to fix later.
- An over-ambitious economy that is hard to balance (CS2 needed 'Economy 2.0'): start with simple, readable numbers and add depth slowly.
- Shipping a rushed paid add-on on top of a struggling base game (CS2 Beach Properties refunded): fix the base game first.

## Lessons for our game

- Build everything around one great gesture: dragging a road with one finger, with zone strips filling in automatically beside it. Make the drag snap and feel good: smooth preview, cost label, haptic tick and a little puff when the road is placed.
- Use statistics for the city and agents for decoration: simulate demand, happiness and money per tile on a slow tick (1–4 Hz), and show a small capped pool of walkers, autos and buses that move between ticks with tweens.
- Add colour overlays early (Traffic, Happiness, Services, Land value) as greyed-out map plus tint. This is the cheapest way to make the simulation readable on a small screen.
- Design failures to be local and fixable: never let one jam or one outage cascade over the whole city, and always highlight the single worst spot.
- Plan levels of detail for characters from the start: atlas sprites, 2–4 frame walk cycles, a still frame or dot when zoomed out, no per-character shadows. This avoids CS2's mistake on cheap phones.
- Grow buildings in visible stages (for example 3 levels) driven by land value and nearby services. This gives free progress feedback and makes 'more realistic and nicer' a matter of better per-level art, not more systems.
- Use XP-style 'growth points' that reward happiness and service placement, and spend them on unlocking real Hyderabad landmarks in any order, so players have short goals without a fail state.
- Let players paint named neighbourhoods with 1–3 cozy policies. This is cheap to build and gives creative ownership in a sandbox.
- Give citizens a voice in a gentle, throttled feed or thought bubbles with made-up names and kind humour, and always let players mute it.
- Keep scope tiny, as Colossal Order did: about 9 people and 2 programmers shipped CS1 by cutting day/night and seasons. Ship the core loop first and add day/night, weather and festivals later as 'free updates'.

## Confidence and gaps

I hit the 30-call limit. Confidence is high for:
- Identity, sales and review scores (Wikipedia, cross-checked with PCGamesN).
- How traffic works and why gridlocked cars teleport (the developers' own Gamasutra article).
- The CS1 team size and process (PCGamesN, Game Informer).
- The citizen LOD rules (modding guide).
- CS2 progression, traffic and audio (official Paradox pages).

Medium confidence:
- CS2 performance figures. They come from news and search summaries of a third-party RenderDoc analysis, not the original. I avoided fetching it because its domain contains a personal name.
- The about 56k vertices per citizen figure comes from one GitHub page and is unverified.

Not confirmed:
- CS1 launch price of US$29.99 (from memory).
- The exact list of CS1 milestones and population thresholds; only 'Little Hamlet' at about 500 was confirmed.
- Citizen-instance limits (only vehicle limits were confirmed).
- Use of colour LUTs (my own knowledge, no source checked).
- Details of the CS1 simulation tick and threading. Dev Diary 7 (Simulation) and Dev Diary 9 (Info Views) failed to load, so I have no list of the 19 info views or their colour schemes.

Conflicting or unchecked:
- Wikipedia (as read Dec 2026) lists a Switch 2 edition (Oct 2026), LEGO Skylines (announced Aug 2026), the Race Day expansion (Mar 2026), and Iceflake taking over CS2 in Nov 2025. A GitHub page says January 2026 for the handover. None of these were checked against primary sources.
- Team size at launch: 9 (PCGamesN/Eurogamer) versus 13 (Gamasutra), probably different points in time.

Not reached:
- The Rock Paper Shotgun road-building article, the Unity case study (redirect not followed), and the 2014 dev diaries on roads and zoning.
- Any GDC talk; I found none for CS1.
- The CO 'Word of the Week' performance posts.
- Detailed review text (PC Gamer, IGN); I only read summaries.
- Workshop and mobile/touch specifics: there is no official mobile version, so the touch advice is my own inference.

## Sources

1. [Cities: Skylines (Wikipedia)](<https://en.wikipedia.org/wiki/Cities:_Skylines>): wiki. Release dates, platforms, credits, Metacritic and review scores, sales milestones, DLC list, modding counts, real-world use. Some 2026 items (Switch 2 edition, LEGO Skylines, Race Day) were not checked elsewhere.
2. [Cities: Skylines II (Wikipedia)](<https://en.wikipedia.org/wiki/Cities:_Skylines_II>): wiki. CS2 release, Metacritic 74, console delays, teeth/LOD statement, Paradox Mods, Beach Properties refund, handover to Iceflake.
3. [Game Design Deep Dive: Traffic systems in Cities: Skylines (Gamasutra/Game Developer, 2015)](<https://www.gamedeveloper.com/design/game-design-deep-dive-traffic-systems-in-i-cities-skylines-i->): dev-blog. Primary source: Bézier road segments with vertex-shader meshes, pathfinding costs, about 4 Hz movement with blending, the reasons for teleporting gridlocked vehicles, lane-change limits.
4. [How Colossal Order touched the clouds: the making and success of Cities: Skylines (PCGamesN)](<https://www.pcgamesn.com/cities-skylines/how-colossal-order-touched-the-clouds-the-making-and-success-of-cities-skylines>): interview. Team of about 9 with 2 programmers, moving from in-house tech to Unity, prototyping process, origin of Chirpy, modding stats, launch sales.
5. [Colossal Order CEO talks six years of Cities: Skylines (Game Informer, 2021)](<https://www.gameinformer.com/interview/2021/03/12/colossal-order-ceo-talks-six-years-of-cities-skylines>): interview. Features that were cut (day/night, seasons), regrets, DLC strategy, mod influence, design philosophy, 300k sales target.
6. [Cities: Skylines Paradox Con article (PCGamesN)](<https://pcgamesn.com/cities-skylines/cities-skylines-paradox-con>): article. Only the search snippet was read: the earlier political pitch and the 'niche version' quote.
7. [Development Notes: Citizen Traffic AI (CSM multiplayer mod wiki)](<https://github.com/CitiesSkylinesMultiplayer/CSM/wiki/Development-Notes:-Citizen-Traffic-AI>): repo. Vanilla vehicle limits: 16,383 moving, 32,767 parked.
8. [Citizen Asset Creation (Cities Skylines Modding guide)](<https://cslmodding.info/asset/citizen/>): wiki. Citizen meshes, skeleton templates, LOD mesh under 100 triangles and not animated, shared LOD texture atlas, texture rules.
9. [Cities: Skylines II feature: Game Progression (Paradox)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/game-progression>): official. XP milestones (passive 16 times a day, plus active), 20 milestones, development points and trees, why CS1's population-only milestones were changed.
10. [Cities: Skylines II feature: Traffic AI (Paradox)](<https://paradoxinteractive.com/games/cities-skylines-ii/features/traffic-ai>): official. Path cost weighs time, comfort, money and behaviour; parking, accidents, lane spreading; differences from CS1; multicore, no hard agent limits.
11. [Cities: Skylines II feature: Sound & Music (Paradox)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/features/sound-music>): official. Radio networks, adaptive ambience, audio grouping, citizen selection sounds, orchestra recording.
12. [Why Cities: Skylines 2 performs poorly (independent blog)](<https://blog.paavo.me/cities-skylines-2-performance/>): article. Not opened directly. Figures (87.8 ms frame, 72% of draw calls on shadows, about 36M triangles, missing LODs, HDRP/D3D11, Entities Graphics not used) come from search summaries of it and from PC Gamer, OSnews and Tom's Hardware coverage.
13. [A tech analysis of Cities: Skylines 2 proves it's rendering WAY too many polygons (PC Gamer)](<https://www.pcgamer.com/a-tech-analysis-of-cities-skylines-2-proves-its-rendering-way-too-many-polygons-making-cyberpunk-2077-look-like-minecraft-in-comparison/>): article. Only the headline and lede were readable; it confirms the polygon-overload finding.
14. [Cities: Skylines 2 developer: 'Yes, our characters have teeth…' (PC Gamer)](<https://www.pcgamer.com/cities-skyline-2-dev-says-yes-our-characters-have-teeth-no-the-characters-teeth-are-not-affecting-performance>): article. Seen in search results only: Colossal Order said teeth are not significant but LODs are being fixed.
15. [CS2PerformancePatcher (GitHub)](<https://github.com/NspxMiguel/CS2PerformancePatcher>): repo. Search snippet only: claims about 56k vertices per citizen with no LOD and that Iceflake is improving LODs and shadows. Unverified.
16. [Cities: Skylines Dev Diary 8: Districts and Policies (Paradox forum)](<https://forum.paradoxplaza.com/forum/developer-diary/cities-skylines-dev-diary-8-districts-and-policies.831059/>): dev-blog. Search snippet only: city-wide and per-district policies; industry specialisation needs a district. The page did not load.
17. [Cities: Skylines Dev Diary 9: Info Views (Paradox forum)](<https://forum.paradoxplaza.com/forum/developer-diary/cities-skylines-dev-diary-9-info-views.833752/>): dev-blog. Search snippet only: 19 info views, policy icons under district names. The page did not load.
18. [Cities: Skylines II citizen simulation / economy coverage (Paradox, GamesRadar, Shacknews)](<https://www.paradoxinteractive.com/games/cities-skylines-ii/news/dev-diary-economy-part-one>): official. Search snippets: household budgets, money sources and sinks, 36 resources, Lifepath, layoffs and homelessness, Economy 2.0 (2024).
19. [Skylines Wikia: Zoning](<https://community.fandom.com/w:c:skylines:Zoning>): wiki. Search snippet only: R/C/I bars run from -50 to +50, and residential demand reflects demand for workers.
