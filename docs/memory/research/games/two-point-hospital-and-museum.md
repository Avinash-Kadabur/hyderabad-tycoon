# Two Point Hospital (2018) and Two Point Museum (2025), with bridging notes on Two Point Campus (2022)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Two Point Hospital (2018) and Two Point Museum (2025) are cosy British management games by Two Point Studios, a small team led by makers of the 1997 classic Theme Hospital, published by SEGA and built in Unity. In Hospital you build rooms and cure silly made-up illnesses, like a patient whose head is a light bulb. In Museum you send experts on expeditions, then show off what they find to delight visitors. Critics and players love them (Metacritic low-to-mid 80s, 93-95% positive on Steam) for the clay-toy look, the funny radio and announcer, and deep but friendly systems. The main complaints are repetition and too much staff micromanagement later in the game.

Best lessons for our game:
1) Choose a simple, chunky, toy-like style that reads clearly from far away, and add exaggerated, funny animation. Clarity beats detail.
2) Make the simulation easy to read: one-stat overlays, icons over people and buildings, alerts you can both see and tap, and an in-world radio that jokes about what you just did.
3) Give layered goals (stars per area, then endless goals) and remove repeat chores with undo, copy-paste and automation.

## At a glance

| | |
|---|---|
| Developer | Two Point Studios in Farnham, Surrey, UK. Gary Carr and Mark Webley (both worked on Bullfrog's Theme Hospital and at Lionhead) founded it with Ben Hymers (technical director, background in AI and character animation) on 26 Jul 2016, as Microsoft was closing Lionhead. SEGA signed a publishing deal in May 2017 and bought the studio in May 2019; it is now part of SEGA Europe. SEGA publishes. [Hospital] Red Kite Games and SEGA Hardlight co-developed the console versions. Key credits: designer Ben Huskins (co-created the trait system with Webley), art director Mark Smart, lead animator Chris Knott, audio by Cedar Studios with audio director Russell Shaw, who also worked on Theme Hospital. [Museum] The idea came from Hymers. Design director Ben Huskins, lead designer Luke Finlay-Maxwell, producer Jo Koehler (COO by 2026). The studio calls its output 'little people games', all set in one shared cartoon county, 'Two Point County' ('our Little Springfield'). |
| Released | [Hospital] PC/macOS/Linux on 30 Aug 2018 (Steam shows 29 Aug). PS4/Xbox One/Switch on 25 Feb 2020, after slipping from 'late 2019' for polish. Amazon Luna on 19 Nov 2020. Jumbo Edition on 5 Mar 2021. Paid DLC ran from Dec 2018 to 2021. The 'Full Health Collection' (game plus all DLC) was on Steam by Jul 2026; on Switch 2/PS5/Xbox Series it came out digitally on 16 Sep 2026 and physically on 6 Nov 2026 (per Wikipedia). [Campus, for context] 9 Aug 2022, delayed from 17 May 2022. [Museum] Announced Aug 2024. Explorer Edition early access from 28 Feb 2025; full launch on PC/PS5/Xbox Series on 4 Mar 2025; Switch 2 on 28 Oct 2025. Paid DLC: Fantasy Finds (Jul 2025), Zooseum (Dec 2025), Arty-Facts (May 2026), Rides & Relics (Oct 2026). A further Museum DLC was teased at the studio's 10th-anniversary stream in Jul 2026. |
| Platforms | [Hospital] Windows, macOS and Linux (Steam, with Workshop), PS4, Xbox One, Switch, Amazon Luna, and Xbox/PC Game Pass (in its third Game Pass sign-up period by 2022). The 2026 collection adds PS5, Xbox Series X\|S and Switch 2. [Museum] Windows, macOS, Linux/SteamOS (PC Gamer lists it as Steam Deck Verified), PS5, Xbox Series X\|S and Switch 2 (mouse controls were added after launch). I found no official phone or tablet version of any Two Point game. The nearest things are the controller-first console UI and Steam's 'Remote Play on Tablet' for Hospital. |
| Engine and tech | All three games use Unity and C#. [Series] Unity's case study (a vendor claim) says using Unity instead of an in-house engine saved about 6 months and 3-4 engineers, and that one rendering engineer handled every platform with URP. [Campus] Case-study details I could only read second-hand: URP plus Shader Graph for lighting and shading; DOTS/ECS plus Burst to share fast code across platforms; the SRP Batcher was essential (a Switch build without it cost about 30 ms per frame, and 'virtually everything onscreen is dynamic'); Unity Memory Profiler for Switch memory problems; help from Unity's Integrated Success team. [Museum] From Unity's blog interview with Hymers (Mar 2025): a custom 'Global Illumination-like lighting system that spreads light around beautifully'; most design data stored in ScriptableObjects that designers edit in the Inspector with custom drawers; a custom AI-graph editor window; an expedition-map 'tears' editor built with UI Toolkit; Backtrace for crash and error data on every platform. Job ads list the art and animation tools: Maya, Photoshop, PBR materials, HLSL or node-based shaders and URP for artists; Maya, Unity, C# and Python (Blender a plus) for technical animators. [Hospital] Analytics and telemetry were built in from launch. Minimum PC specs are low. Hospital: i3-6100, 4 GB RAM, GT 1030 or Intel HD 630. Museum: i3-8100, 6 GB RAM, GT 1030 or Intel UHD 630, DX11. |
| Team and development time | [Hospital] About 15 people at the start, roughly half veterans and half newcomers (MCV, 2019). Staff were picked quickly on limited funds after Lionhead closed. From founding (Jul 2016) to launch (Aug 2018) was about 2 years. In 2018 the average age was about 40 and every member held shares (Retronauts). [Campus] A UK team of about 45 (second-hand summary of the Unity case study). Much of it was built during COVID remote working, which the producer called hard; the team says it 'works best in person'. [Museum] Wikipedia lists 40 employees (undated). It was made between Campus (Aug 2022) and Mar 2025, so about 2.5 years; the exact start date isn't published. The studio turned 10 in Jul 2026. |
| Business model | Premium PC and console games. I found no ads and no paid in-game currency. [Hospital] US$29.99 on Steam, with big sales common (90% off on 23 Dec 2026). Seven paid expansions at $8.99 each: Bigfoot, Pebberley Island, Close Encounters, Off the Grid, Culture Shock, A Stitch in Time, Speedy Recovery. Item packs cost $3.99-4.99; Zombie Costume and SEGA 60th items were free; the soundtrack is $7.99; the Full Health Collection lists at $114.88. Free updates shipped alongside the paid DLC (11 updates by Mar 2019), including sandbox mode, the Interior Designer update with Steam Workshop, community challenges, copy-paste rooms and character customisation. Kudosh is a currency you earn by playing; it is not sold. Signing up for an email 'Hospital Pass' gave a free Golden Toilet item. Game Pass was a major source of players. [Museum] $29.99; Explorer Edition $39.99 (5 days early access plus extras such as Sonic outfits). DLC: Fantasy Finds $7.99; Zooseum, Arty-Facts and Rides & Relics $10.99 each; Explorer Upgrade Pack $11.99; soundtrack $6.99. Each paid DLC launches with a free update that gives away part of it (for example, Arty-Facts' first Undee Docks star is free in update 9.0). Seasonal events are free, and so are many crossover items (Dave the Diver sushi room, Cult of the Lamb, Angry Birds, Vampire Survivors, Dredge and others). |

## Reception

[Hospital] Metacritic: PC 83, Switch 85, PS4 82, Xbox One 85. PC Gamer 87, GamesRadar+ 5/5, IGN 8.4, GameSpot 8, Edge 8, Game Informer 7.5. Steam: 93% positive of 12,802 English-language reviews as shown on 23 Dec 2026. The PC version sold 1M units, and the game passed 5M players by Jun 2022, helped by Game Pass. It won Develop:Star Best Original IP and was nominated for the BAFTA for British Game and the Golden Joystick for PC Game of the Year. Steam review themes counted by Vaporlens: praise for being a Theme Hospital successor (53 mentions), easy to learn (18), visuals (13) and funny illnesses (11); complaints about repetition (52), DLC cost (21), staff management (14), patient management (11) and crashes or bugs (11). [Museum] Metacritic: PC 84, PS5 83. OpenCritic: Top Critic Average 85, 90% recommend, 133 reviews. IGN 9, Shacknews 9, PC Gamer 85, GamesRadar+ 4.5/5, Eurogamer 4/5, NoobFeed 70, Push Square 7, Hardcore Gamer 3/5, Famitsu 33/40. Steam: 95% positive of 5,561 English-language reviews ('Overwhelmingly Positive'). Nominated for The Game Awards 2025 Best Sim/Strategy, Golden Joystick 2025 Best Audio Design, and BAFTA 2026 British Game and Family. Consensus: Museum is the best and cosiest Two Point game and gives the most creative freedom. Both games draw complaints about repetition and late-game micromanagement.

**Praised**

- [Hospital] Humour: made-up illnesses named after puns, with visual gags (a lightbulb head, Cubism, Mock Star), slapstick, and a radio DJ that is funny without being 'try-hard'.
- [Hospital] Accessible but deep: a gentle start, interlocking systems, and fun bottleneck-solving. PC Gamer found 'no noticeable lull' after about 15 missions.
- [Hospital] Aardman/claymation-style characters and animation, timeless charm, and nostalgia for Theme Hospital.
- [Hospital] Useful overlays (for example a temperature view) and patient charts. Rooms can be dragged to a new spot even after they're built, which makes mistakes cheap to fix (Game Informer).
- [Hospital] Clear icons (heart = cured, crown = VIP, skull = death). The game is playable without sound (Can I Play That).
- [Hospital console] Several reviewers praised the controller scheme ('great controls', 'near-perfect'), though Empire found icons hard to read on a TV.
- [Museum] Building freedom: partition walls, non-rectangular rooms, a colour picker, wallpaper and floors, one-way and staff-only doors. 'The level of customisation is genuinely impressive' (HardwareZone).
- [Museum] The discovery loop of expeditions, returning crates and putting new finds on display. Each theme has its own mechanic: frozen exhibits need cold, fish need the right water temperature, and the Space museum has an alien language to decode.
- [Museum] Humour and animation: guests swallowed by a man-eating plant, guests licking amber, a farm that turns guests into clowns, and sardonic tannoy one-liners. GameWatcher said the radio and item descriptions 'do much of the heavy lifting'.
- [Museum] Teaches better and paces better than Hospital and Campus, and 'avoids the micromanagement trap' of Hospital's late game (Escapist). IGN praised 'an excellent interface'.
- [Museum] Accessibility settings: subtitles, UI scale, a 4-level status-icon filter, camera-shake and flash toggles, and separate tannoy, sound-effect and UI volume.
- [Museum] Smooth on PC (32 Steam review mentions of stable performance) and runs on Steam Deck.

**Criticised**

- [Hospital] Repetition: every new hospital starts from an empty plot. Late in the game it can take an hour or more just to get the basics working (Game Informer). PCWorld: 'most missions are interchangeable'.
- [Hospital] Late-game micromanagement of staff breaks, pay, training and profit/loss, which felt like 'boring paperwork' needed for 3 stars. Queues pile up while treatment rooms sit idle.
- [Hospital] Fiddly item placement and room design; repetitive music.
- [Hospital] At the time, radio and tannoy jokes had no subtitles, some alerts were audio-only, and visual alerts only showed if that area was on screen (Can I Play That, 2019).
- [Hospital] Complaints about DLC value, plus crashes and slowdown in big saves.
- [Museum] The expedition loop is repetitive and happens off-screen, so it 'feels like a mobile minigame'. Rewards are random and often duplicates, there's no way to automate it, and progress stalls while you wait for money or a team to return.
- [Museum] Late-game micromanagement and staff 'babysitting'; 'spreadsheets disguised as gameplay' (HardwareZone).
- [Museum] Unclear, 'obtuse' mechanics and thin guidance (25 Steam review mentions; PC Gamer). Having to destroy duplicate exhibits to earn Knowledge felt odd to reviewers.
- [Museum] Too forgiving: going into debt rarely matters, so there is little challenge. Only 5 main museums, against 15 hospitals in Hospital. The pop-up challenge maps are 'utterly forgettable' (Escapist).
- [Museum] A finicky, cluttered UI with multi-step actions; one reviewer's helipad, placed too close to a wall, could not be moved. Windows Central called the UI and controller support a step back from Campus. The Switch 2 version launched without mouse support and with performance problems.
- [Museum] Packing exhibits tightly often earns more than designing nicely, and the Kudosh currency nudges players toward efficiency over looks (TechRadar).
- [Museum] Guests can feel 'largely faceless' (GameWatcher). Some progression bugs and soft-locks at launch.

## Core loop and progression

[Hospital] Minute to minute:
- You drag out a room: reception, GP's Office, pharmacy, ward, diagnosis rooms, and one treatment room per illness with its own machine. The game adds the required items; you add decoration.
- You hire doctors, nurses, assistants and janitors from a list that shows each person's qualifications and traits, then set pay and training.
- Then you watch the flow and fix problems: queues while rooms sit idle, full bins, cold corridors, untrained or unhappy staff, a missing toilet or sink.

A patient's path is reception -> GP -> more diagnosis rooms until diagnosis certainty is high enough -> treatment, where the chance of success follows certainty. They leave cured (heart icon) or die (skull icon). The dead may come back as ghosts that only janitors with the Ghost Capture skill can vacuum up. Research unlocks new rooms and upgrades. Assistants run marketing campaigns aimed at chosen illnesses or staff skills.

One session is one hospital (level) with star objectives. A guide's example for a mid-campaign level: cure 60 patients, reach 65% reputation and run 3 marketing campaigns, for a reward of $10,000 or 100 Kudosh. One star unlocks the next hospital, and you can return later with new technology to earn 2-3 stars. Carr says the sweet spot is 'somewhere around two stars' and three is 'a bit full-on'. Every in-game year ends with an awards ceremony. Later levels add twists:
- epidemics with a limited number of vaccines
- health inspectors and VIPs
- cold or hot climates, extreme weather and disasters
- a state-run hospital that gets a budget instead of fees
- a teaching hospital
- limits on building space

The base game has 15 hospitals (per the Escapist). DLC adds new parts of the county; Pebberley Island alone brought 34 illnesses.

Over weeks:
- Kudosh, earned from objectives, inspections, staff requests and career goals, unlocks decoration. Research carries over, so new technology also works in earlier hospitals.
- Sandbox mode arrived in late 2018 because launch players said 'we want to be able to just create whatever we want'.
- There is also a challenge mode, community co-op challenges (the Superbug Initiative, Apr 2019), opt-in asynchronous leaderboards inspired by 'ghost' times in racing games, and Workshop decorations.
- Failure is soft (debt, loans, falling reputation). Carr says the series doesn't 'punish players or block progression behind win conditions'.

[Campus] Students stay through several academic years of about 20 minutes each. The overlapping years made the core loop complex, which the team later used as the reason to simplify Museum.

[Museum] Minute to minute:
- You split space into themed halls with partition walls and place exhibits, information stands and matching decorations.
- You set guest routes with one-way doors, staff-only doors and guided tours.
- You staff the ticket office, gift shop, café and toilets.
- You send partly trained Experts on expeditions across a county map: points of interest, survey levels, event cards with choices, seasons, and staff who can be injured or lost for good.
- Returning crates hold exhibits in 4 quality tiers: Average, Great, Epic, Pristine.
- You analyse duplicate exhibits to earn Knowledge, restore dusty or damaged pieces, and deal with thieves and 'meddling kids'.
- Each theme adds its own mechanic: frozen exhibits need cold, fish need the right water temperature, ghosts can break out, and Space has an alien language to decode.

The campaign has 5 main museums that unlock in a chain. According to guide data, Prehistory comes first, Supernatural and Marine open at Curator Class I, and Science and Space at Curator Class III. There are also 3 pop-up museums with set tasks, plus sandbox. Each museum has 5 campaign stars. After that come 'procedural stars to continue building up your museum empire', which continue 'effectively forever' (developer reply on Steam; players report 14-21 stars). Expedition progress and some objectives are shared between museums, so each museum feeds the others. Huskins says this was added because players stopped going back to Hospital and Campus maps once they had 3 stars.

Over weeks: themed paid DLC (fantasy, zoo, art, rides), free seasonal events whose map locations return every year and can be re-picked in settings, collaboration items, and mods. The difficulty is deliberately gentle; reviewers say debt rarely matters.

## Economy and simulation

[Hospital] Money in: diagnosis and treatment fees, cash from objectives and awards, and loans. Money out: rooms and items, salaries, research, marketing and upkeep. The main simulation rules:
- Patient numbers follow reputation.
- Hospital level depends on rooms and staff; a higher level brings more patients and better-qualified job applicants.
- Attractiveness goes up with plants, posters and paintings, and down with litter, full bins, broken machines and blocked toilets.
- Room prestige comes from size plus decoration. It keeps staff happy, and unhappy staff quit.
- Patients need food, drink, toilets, hygiene, entertainment and warmth. If needs go unmet or queues are long, they leave before treatment. Their final opinion depends mostly on whether the cure worked.
- Diagnosis certainty sets the chance of a successful treatment; low certainty can kill.
- Traits change behaviour and how people use objects. A surgeon who skips hand-washing spreads poor hygiene; chatty or argumentative staff stand idle; a coffee machine makes staff faster but sends them to the toilet more often.

Under the hood these are agent-based 3D 'little people'. Hymers said queues and corridor movement were the hardest part of going 3D: wall thickness, cell width, and stopping people overlapping. The designers tuned the systems so things don't 'spiral' if the player pauses briefly. There are three game speeds. Tick rates and algorithms are not published.

To make the simulation readable, Hospital uses:
- 'visualisation' overlays showing one factor at a time (temperature, hygiene; one also flags unhygienic staff)
- patient charts and finance graphs
- tannoy calls and icons on the map
- pause

[Campus] Students stay for years, with courses and relationships. Unity says Campus used ECS and Burst so its fast code could be shared across platforms.

[Museum] Money in: tickets, donations, gift shop and café sales, and guided tours. Money out: expeditions, salaries, building and marketing. Donations follow each exhibit's Buzz, though some guest types (professors, for example) donate based on Knowledge instead.

Buzz:
- An exhibit's quality tier sets its maximum.
- Nearby decorations give a decoration rating from 1 to 5.
- Each exhibit has adjacency rules: it wants a specific decoration or a neighbour from the same theme.
- New exhibits get extra Buzz, and marketing campaigns can target one exhibit type.
- Perks help: Buzz Boost (a percentage), Decoration Boost, Dust Deterrents.
- Buzz drops as exhibits get dusty or damaged, so Experts must restore them.

Knowledge comes from information stands nearby, from analysing duplicate exhibits, and from Knowledge perks worth +1 to +3 depending on quality.

There are 18 guest types with different tastes: children like interactive displays, professors like knowledge. The types follow the visitor personas real museums use, such as thrill-seekers and explorers. Guests also need toilets, food and cleanliness. Security guards collect money from donation boxes and catch thieves. Staff can be zoned to one wing or a single exhibit.

Hymers: 'The very core of Two Point Museum is simple' — guests visit, donate and leave — and optional systems sit on top. Character behaviour is written as AI graphs in a custom Unity editor, and tuning numbers live in ScriptableObjects. To make it readable, a Visualizations button opens overlays such as Exhibit Buzz, each exhibit's popup says which decoration it wants, status icons have a 4-level filter, and the tannoy gives hints.

Transport: neither game simulates traffic. Everyone walks within one site, and NoobFeed notes Museum has no transport or resource-bottleneck systems. Vehicles are only flavour, such as the helipads Museum expeditions leave from.

## Characters and agents

How they are designed

[Hospital] The people are 3D 'little people' with a deliberately 'naive', almost low-detail toy look. Their skin and clothing sit somewhere between a person and plastic, which the founders compare to Aardman's 'clayness'. The look was chosen to be 'future-proof' and clear on screen. A search summary of an art-director interview (I couldn't open the source) says oversized hands and feet keep them readable from the overhead camera.

Illnesses are visual costume gags. The art director says they were built from puns or by 'inverting what someone wanted'. Examples:
- Light-headedness: the head becomes a light bulb that gets unscrewed and replaced.
- Bloaty Head, Cubism, Mock Star, Animal Magnetism.
- Premature Mummification: the animator suggested feet-dragging and hammering on doors.

Real illnesses were ruled out ('You don't want to see someone with Tuberculosis'). Death is kept light: ghosts drift around until a janitor vacuums them up, and Carr says 'death shouldn't be this thing'.

Patients and staff each have a set of traits that combine into a personality: flirty, grumpy, shy, argumentative, unhygienic and so on. Minor traits appear first; rows and romance unlock later. Traits are shown in the hiring list. Characters look at each other, hold dance-offs in corridors, knock before entering rooms, hold props properly in their hands, and mumble when you zoom in.

[Museum] There are 18 guest types: science enthusiasts, goths, 'meddling kids', professors, vampires, aliens and more. DLC and seasonal events add dwarves, elves, goblins, hikers, yeti elders and witches. Families and groups of guests are new in Museum.

Guests act on exhibits instead of just walking past:
- the 'Big Chomper' plant swallows them and spits them back out
- the 'Clown Farm' turns them into clowns
- they lick ancient amber
- kids knock exhibits over
- a frozen caveman can thaw out and escape
- ghosts break out

Staff come in four kinds:
- Experts: go on expeditions, restore exhibits, learn skills such as Survival.
- Assistants: run tickets and shops.
- Janitors: clean, and work in the workshop.
- Security guards: collect donations, catch thieves, staff the camera room.

You can customise staff uniforms and rename exhibits, and zone staff to areas. Even so, some reviewers found the guests 'largely faceless'.

How they are built

They are skinned 3D characters made in Maya and animated for Unity. Hospital's lead animator wanted to 'get as much expression and character as we can for everybody'. Comic falls are exaggerated so they read from far away. [Hospital] Character customisation was added after launch. Technical animators keep up a real-time Unity animation pipeline (job ads ask for Maya, Unity, C# and Python).

No numbers on crowd size, level of detail or instancing were published. For Campus, Unity says 'virtually everything onscreen is dynamic', which is why draw-call batching (the SRP Batcher) and ECS/Burst were needed.

How they give feedback

- Icons over characters: heart = cured, crown = VIP, skull = death.
- Clicking a character shows satisfaction and health bars.
- The tannoy calls out missing staff.
- Staff make requests (pay rises, training) that earn Kudosh when you grant them.
- The slapstick itself shows problems before you open a menu: vomit puddles, angry queues, ghosts, unhappy guests.

## Art and visuals

[Hospital] The art is soft, claymation-like 3D that 'doesn't look too rendered', with a wonky handmade feel (Carr). It was chosen over realism so it would age like Theme Hospital's pixel art rather than like early 3D. Colours are bright and cartoony.
- Rooms get personality from posters, plants and themed decoration unlocked with Kudosh. Through Steam Workshop, players can import their own wallpapers, floors, rugs and pictures.
- Camera: a free 3D camera with zoom and rotation. On console it was reworked for twin sticks and given an Overview Mode.
- Building variety: player-drawn rooms whose size and decoration raise prestige. A hand-modelled machine for each illness is the star prop. Copy-paste rooms came later.
- Satisfying feedback: slapstick slips, ghosts being vacuumed up, machines that visibly transform patients, the yearly awards ceremony, and a heart that pops above each cured patient.
- Climate: cold or hot regions (radiators, air conditioning and a temperature overlay), plus extreme weather and disasters on some levels. I found no day/night cycle.
- Carr (2026) says Hospital's visuals and animation are 'less refined' than Museum's.

[Museum]
- Lighting: the biggest visual step up is a custom 'Global Illumination-like lighting system that spreads light around beautifully'. Hymers says turning it on took the game 'to the next level'. It also changed performance differently on each platform and exposed bugs.
- Freer building: partition walls allow any layout, not just box rooms. There are wallpapers, floor tiles and a colour picker for items. Later updates added foundations, gardens and outdoor areas.
- Content: 350+ decorative items. Exhibits are animated star pieces: 6 exhibit types, 30+ subcategories, 200+ exhibits.
- Arty-Facts DLC: an art studio where staff 'make' paintings, portraits and sculptures by combining artist-made parts, colours, filters, frames, materials and layouts. Sega cites 250M+ combinations and no generative AI.
- Seasons: free seasonal events (snow-dusted decorations, a gingerbread village) and seasons on the expedition map.

How they stay fast:
- URP with the SRP Batcher, Shader Graph, and ECS/Burst (on Campus).
- Low minimum specs (GT 1030 or Intel UHD 630 graphics).
- Museum is Steam Deck Verified. The Switch 2 port drew performance complaints at launch.

## UI, UX and controls

[Hospital] Webley said the team 'underestimated just how much work the UI was going to be'. Carr's goal was to 'make people think it's easy to use'. They chose large, readable icons over the small, dense icons common in PC strategy games.
- Building: rooms are rectangles you drag out, and the game places the required items. Rooms can be picked up and moved after building, which reviewers liked. Copy-paste rooms were added later.
- Information: overlays show one factor at a time (temperature, hygiene and so on). There are patient charts and finance screens, and pausing gives you time to read.
- Alerts: they come through the tannoy plus icons. A 2019 deaf-accessibility review found that radio and tannoy jokes had no subtitles, some alerts were sound-only, and visual alerts only showed if that part of the hospital was on screen.
- Onboarding: the tutorial teaches building, moving rooms, the camera and menus, and traits unlock gradually.
- Modding: Steam Workshop was built into the in-game UI so casual players would use it.
- Console (2020): a senior UI/UX artist led a 'console-first' redesign. Build menus open almost instantly, hiring and finances take a few button presses, the camera uses twin sticks, and there are hotkeys and an Overview Mode. Most reviewers liked it, though one found the icons hard to read on a TV.

[Museum]
- A Visualizations button in the bottom-left opens overlays such as Exhibit Buzz.
- Exhibit popups have tabs; one names the decoration that exhibit wants.
- The decoration catalogue is sorted by room, and items unlock when you need them. The Escapist says it teaches better than the earlier games.
- Accessibility: subtitles, UI scale, a 4-level status-icon filter, camera-shake and flash toggles, separate tannoy, sound-effect and UI volume, autosave frequency, key rebinding and edge scrolling.
- Criticisms: 'finicky' multi-step actions, a helipad that couldn't be moved after placing, a cluttered UI, and unclear systems. Windows Central called the UI and controller support a step back from Campus. Switch 2 launched without mouse support; it was added later, which Carr called 'the icing on the cake'.

Touch: no Two Point game ships on phones or tablets (Hospital only offers Steam Remote Play on a tablet). So the lessons for one-finger play come from the console redesign: big targets, few steps per action, a zoomed-out overview mode, and menus that open instantly.

## Audio

[Hospital] Cedar Studios (Phil French and Tom Puttick) made all the audio: music, sound effects, ambience, interface sounds and the radio adverts. Jack Le Breton and Tom Keech added extra music, and Russell Shaw was audio director.

Music:
- The brief was 'lift music', or 'elevator music with a jukebox feel'.
- Tracks didn't need to loop, so each runs 3-4 minutes. They started as guitar or piano riffs, then real percussion was added.
- Songs have no vocals so the DJ can talk over them. The exception is two fake chart hits by the fictional singer 'Jasmine Odyssey' (sung by Sophie Worsley), which the radio advertises.
- The soundtrack has 44 tracks, including Halloween remixes and themes for DLC areas.
- Players can add their own music.

Radio:
- The team first wanted Alan Partridge-style DJ links. As a demo, they cut clips from the real radio show Mid Morning Matters between music tracks.
- That became 'Two Point County Radio', with three DJ characters plus fake adverts. Wikipedia credits Marc Silk with the DJ voices; the character names (Sir Nigel Bickleworth, Harrison Wolff, Felicity Bellbottoms) come from fan sources.
- A separate tannoy announcer gives hints and calls for staff. A search snippet credits Jayne Webley with the tannoy voice; I couldn't verify this.

Sound effects:
- Every effect was recorded from scratch, with no sound libraries.
- The Chromotherapy machine was a thick yoghurt drink blown through straws onto an upturned umbrella. A reworked plunger sound plays when a new machine is built. They made an instrument from plastic pipes played with flip-flops.
- Ambience was recorded in a real hospital, on a Spanish beach at night, by a Scottish river and among trees in Guildford.
- Early effects sounded too realistic, so some (such as Cubism's) were made more 'bubbly'.
- Machine sounds had to stay in sync at all three game speeds, so the team cut many short audio files that trigger on cue.

[Museum] French and Puttick composed the music. The soundtrack has 39 tracks, including a version of 'Explorer's Theme' for each expedition map (Bone Belt, Two Point Sea, Netherworld, Digiverse and others) and Summer, Autumn and Winter versions of some tracks. So the music changes with location and season. The radio show 'Digging Deep' covers county mysteries and discoveries that tie into gameplay. The tannoy has sardonic one-liners ('Childish behaviour will be met with childish retribution'), and there are fake adverts. Tannoy, sound effects and UI each have their own volume slider. Museum was nominated for the Golden Joystick 2025 Best Audio Design award. Nothing public says which audio middleware (such as Wwise or FMOD) or what adaptive mixing they use.

## How it was made

[Hospital]
- Origins: Carr and Hymers were prototyping sim ideas in Lionhead's incubation team from Dec 2014. After Lionhead closed in 2016, they started Two Point with Webley. They considered Kickstarter and early access, then signed with SEGA, which wanted a Theme Park-style game.
- Process: there were no detailed design documents. Ideas are 'riffed on' and built, because 'you can't know if a design is good until you build it' (Carr). A small, experienced team meant little overhead between departments (Hymers).
- Illness design: group brainstorms. Many illnesses start from puns, others from a picture ('wouldn't it look great if we got a mummy into the game?'). Names changed along the way; Light-headedness began as 'Bulbous Head'.
- Funny bugs were sometimes kept as features. Patients first queued up to slip on vomit, because vomit had been set up like an arcade-machine interaction point.
- Hardest parts: the UI workload, queues and corridors in 3D, and finishing. Webley: 'Finishing a game like this is really, really hard', because small changes to one system break others.
- After launch they followed the continued-development model of Prison Architect and Cities: Skylines, guided by telemetry. There were 11 updates by Mar 2019. Steam Workshop arrived in Feb 2019 for custom wallpapers, floors, rugs, pictures and bundles.
- The 2020 console port got a 'console-first' UI and was delayed for polish.
- Two YouTube dev diaries: one on personality and traits (lead designer and lead animator, 2018) and one on console controls (senior UI/UX artist, 2020). I only read about them, not the videos themselves.

[Campus]
- Built during COVID; the producer says the team works best in person.
- Unity's support team helped with DOTS.
- Modding moved to mod.io, with Unity-based item modding (2022-23).

[Museum]
- Hymers came up with the idea. The team avoided leaning on nostalgia so the studio wouldn't be known only for Hospital.
- Research: they talked to museum professionals and took behind-the-scenes tours. Staff-only doors and visitor personas came from that.
- They deliberately made the core loop simpler than Campus's.
- They went freeform because Campus rooms all 'look quite similar'. Working partition walls and staff zoning were top community requests.
- Community playtesters gave 'invaluable' feedback.
- Designer-friendly Unity tools: ScriptableObjects, the AI-graph editor, and the expedition 'tears' editor built in UI Toolkit.
- The biggest hurdle was launching on several platforms at once: the new lighting changed performance on each platform. Backtrace and Unity's support team helped find the bugs.
- Modding, including custom wallpapers, was available at launch.

Studio lessons (Game Developer, 2023):
- Stay in one genre so tools and design know-how carry over (Bullfrog and Lionhead rebuilt engines and switched genres constantly).
- Avoid unproven technology; Kinect was their cautionary example.
- Commercial engines make schedules predictable.
- DLC lets launch be a beginning rather than the end.
- Avoid crunch and give staff control of their hours.

I found no GDC, Unite or Develop conference talk by the studio. The primary sources are written interviews, dev diaries and Unity material.

## Standout techniques

### Readability-first 'toy' art direction (Hospital, refined in Museum)

- **Why it works:** A deliberately low-detail look of clay or plastic toys, with chunky silhouettes and oversized hands and feet, stays clear from far above and at small sizes. It hides small art budgets and doesn't date. Exaggerated animation (big comic falls) makes every action readable at a glance.
- **How we could adapt it:** Write a one-page style guide for our code-drawn shapes:
- One fixed light direction, with three tones per block: lit top, mid left face, dark right face.
- Soft contact shadows at the base of buildings, rounded corners, and a warm limited palette taken from Hyderabad (limestone beige, saffron, lake blue, neem green).
- Tiny random wobble offsets so shapes feel handmade.
- Citizens drawn as peg-doll figures with big heads and chunky hands.
Test every asset at default zoom on a cheap Android: a home, a shop and an IT office must be easy to tell apart.

### Traits that combine, shown through small visible social animations (Hospital; extended to guests and exhibits in Museum)

- **Why it works:** A short list of traits multiplies into many personalities. When two meet (argumentative and grumpy, flirty and shy), the player sees a tiny story, which builds attachment and memorable moments at low cost. Traits also double as management levers, like the surgeon who doesn't wash his hands.
- **How we could adapt it:** Give each citizen or worker 1-2 traits from about 12 (chai lover, cricket fan, early riser, honks a lot, gossip). Each trait changes one stat and unlocks one short scene: street cricket on a quiet lane, a chat at a chai stall, dancing in a wedding procession. Tapping a person opens a card with their name, trait and a one-line joke.

### Grounded systems with absurd content, and jokes made from puns or 'inverted wishes'

- **Why it works:** Real-world logic (pay, toilets, queues) keeps the simulation easy to understand, while the jokes live in names, props and events. Huskins: 'if everything is absurd, then nothing feels absurd.' Made-up illnesses and artefacts also free the team from accuracy and sensitivity problems. Carr says mundane subjects make the best sims because they can be twisted.
- **How we could adapt it:** Keep roads, water, power, traffic and jobs realistic. Put the humour in made-up brand and shop names, event text and occasional silly incidents: a monsoon pothole 'lake' where kids sail paper boats, a peacock causing a traffic jam. Limit jokes on each screen so they stay special. Never joke about real communities, religions, castes or languages.

### An in-world commentary channel: radio DJ, tannoy announcer and fake adverts (all three games)

- **Why it works:** It delivers hints, alerts and personality without any new art. Museum's radio show talks about discoveries the player actually made, so the world feels like it is reacting. It also carries the series' humour through fake chart hits and ads.
- **How we could adapt it:** Add a text-first 'city radio' ticker driven by game events (a new landmark, a traffic jam, a water shortage, a milestone), mixed with tips and adverts for made-up local businesses. Pair every alert with a tappable marker on the map so nothing is sound-only; Hospital was criticised for exactly that.

### Layered stars: one star to move on, more for mastery, then endless stars and shared progress (Hospital to Museum)

- **Why it works:** A low first bar keeps every player moving, and mastery stars give experts a target. Museum's endless stars and progress shared across museums fixed the problem that players stopped after three stars. A yearly awards ceremony and the Kudosh currency give regular rewards.
- **How we could adapt it:** Give each area (Old City, Secunderabad, Banjara Hills, HITEC City) three starred goal sets; one star unlocks the next area, and after that the game generates endless goals. Add a cosmetic currency earned from goals that buys decorations and landmark variants, plus an end-of-year 'city awards' screen, even in sandbox.

### Star exhibits with quality tiers, decoration ratings and adjacency rules, shown on an overlay (Museum)

- **Why it works:** Decorating becomes a placement puzzle with a visible payoff: Buzz brings visitors, and visitors bring donations. The overlay makes an invisible number visible.
- **How we could adapt it:** Treat landmarks and parks as star pieces with a 'buzz' area around them. Nearby trees, lamps, fountains and buildings in a matching style raise a 1-5 rating that lifts land value and happiness. One tap shows the area as an overlay. Balance it so a beautiful layout earns as much as a dense one; Museum's dense layouts out-earned nice ones.

### Variety from combining hand-made parts (Museum's Arty-Facts; traits in all three games)

- **Why it works:** Sega says artist-made parts, colours, filters, frames, materials and layouts combine into 250M+ artworks. That gives huge variety in one consistent style, cheaply, with no generative AI.
- **How we could adapt it:** Build every house and shop from code-drawn parts: footprint, wall colour, roof (flat with water tank, tiled, or dome), balcony, awning, signboard and window grid. Weight the choices by area style (arches and domes in the Old City, glass in HITEC City) and seed them by tile position so a building looks the same every session.

### One problem at a time: overlays, status icons with a clutter filter, alerts on several channels, pause, big icons

- **Why it works:** Two Point chose big readable icons over the dense UI of PC strategy games, and overlays isolate one factor. Museum's 4-level icon filter and subtitles fixed clutter and sound-only alerts. The console redesign showed that fewer presses per action matters.
- **How we could adapt it:** Phone UI:
- A bottom bar within thumb reach, with buttons at least 48px.
- One overlay button that cycles traffic, water, power, happiness and land value as colour maps.
- Status bubbles over buildings with 3 filter levels.
- Alert banners that move the camera to the problem when tapped.
- A big pause button.

## Pitfalls to avoid

- [Hospital] Making players rebuild the same basics on every new map. Late hospitals took an hour or more just to start working. Carry unlocks over and offer templates and copy-paste from day one; Hospital only added copy-paste rooms after launch.
- [Hospital and Museum] A pile of late-game chores: staff breaks, pay, training and morale ('babysitting employees', 'spreadsheets disguised as gameplay'). Automate the boring parts by default and keep manual control optional.
- [Hospital] Sound-only alerts, unsubtitled jokes, and visual alerts that only show if that spot is on screen. Every message needs text plus a map marker you can jump to. Museum later added subtitles.
- [Museum] Off-screen, timer-gated loops with random duplicate rewards and no automation ('feels like a mobile minigame'). If we add off-map missions, keep them short, visible and varied.
- [Museum] Unclear systems and thin guidance, such as how Knowledge works and having to destroy duplicates. Explain each system with one tip at the moment it matters and a visible cause and effect.
- [Museum] Efficiency beating beauty: packed layouts out-earned nice ones, and the earned currency pushed efficiency. Make attractive layouts pay at least as well.
- [Museum] Too forgiving: debt rarely mattered, so goals had no tension. Even with no fail state, keep soft pressure, such as citizens moving away or growth stalling.
- [Museum] A finicky UI: multi-step actions, objects that can't be moved after placing, clutter. Always allow undo and moving things, and make common actions one tap.
- [Hospital] Slowdown and crashes in big saves, and repetitive music. Profile large cities early and add plenty of music variety.
- [Campus] Long-running overlapping systems made the core loop hard to read. Museum fixed this with a simple core loop ('guests visit, donate, leave') and optional depth on top.
- [Hospital and Museum] DLC value complaints (21 Steam review mentions for Hospital). If we ever sell extras, keep them optional and generous and pair them with free updates.
- [Museum on Switch 2] Shipping without the natural input (no mouse at launch) and with performance problems. Design and test touch-first on a cheap phone from the start.

## Lessons for our game

- Art: replace flat placeholder shapes with one consistent 'toy-town' style: three-tone lit blocks, soft base shadows, rounded chunky silhouettes and a warm Hyderabad palette. Judge every asset by whether it reads at default zoom on a cheap Android, not by how detailed it is. Two Point picked 'naive', low-detail art to be clear on screen and never date.
- People: add peg-doll citizens with oversized heads and hands and 4-6 cheap tween animations (walk bob, squash and stretch, pop-in, wave, celebrate). Keep the number on screen small. One tap opens a card with a made-up name, a trait and a funny thought.
- Readability: one overlay button that cycles single stats as colour maps; status bubbles with a clutter filter; every alert as banner text plus a map marker plus an optional sound; a pause button. These are the tools that made Two Point's simulation easy to follow.
- Goals, even in sandbox: three-star objectives per area, with one star unlocking the next area, then endless generated goals. Add a yearly 'city awards' screen, a cosmetic currency for decorations, and free seasonal events (monsoon, festivals) that come back every year and can be switched on or off, as in Museum.
- Landmarks as star pieces: Charminar, Golconda, Hussain Sagar and others get a visible 'buzz' area that nearby decoration raises on a 1-5 rating. Make beauty pay at least as well as density.
- Humour: keep city rules grounded and put jokes in names, events and a text 'city radio' that reacts to what the player just did. Use made-up brands in place of real companies. Keep jokes limited on each screen and always respectful; Two Point avoided real diseases and real civilisations for the same reason.
- Variety without new art: assemble buildings from code-drawn parts (roof, walls, signboard, balcony, colours) seeded by tile position and weighted by area style. This is the same idea as Museum's 250M-combination art studio.
- No tedium: undo, moving buildings, one-finger drag-to-paint for roads and zones, copy-paste of blocks, automatic staffing, and unlocks that carry over between areas. Repetitive rebuilding and micromanagement were the top complaints about both games.
- Data-driven content: keep buildings, traits, jokes, radio lines and goals in typed data files (our version of Two Point's ScriptableObjects) so the owner can tune them without code changes. Add simple error reporting and telemetry early; free options exist, and any paid tier should be optional and flagged.
- Performance and audio on a budget: draw each shape to a texture once and reuse it, split the static map into chunks, reuse character objects instead of creating new ones, and drop detail when zoomed far out. Two Point shipped on Intel UHD 630 and Switch and found every platform behaved differently, so test on a cheap phone early. Use long, gentle, vocal-free music, record homemade sound effects with a phone (free), and keep sounds in sync at every game speed.

## Confidence and gaps

High confidence:
- Release dates, platforms, US Steam prices (checked 23 Dec 2026 during a sale, so current prices are discounted; list prices are $29.99 each), review scores and award nominations.
- The core mechanics of both games, the use of Unity, and the audio production facts.
- The Museum tech quotes from Unity's blog interview.

Medium confidence:
- Campus' Unity case-study details (SRP Batcher saving about 30 ms per frame on Switch, DOTS/ECS/Burst, Shader Graph, Memory Profiler, a 'team of 45'). The case-study page now redirects, so these come from search snippets, a LinkedIn post and a second-hand summary.
- The radio DJ character names and the tannoy voice actor, which come from fan or secondary sources.
- The art-director quote about 'big hands and feet'. I saw it only in a search summary of a Fandom feature I couldn't open.
- Buzz and Knowledge rules, the Curator Class unlock chain, and the Hospital 1-star example, which come from fan guides and a Steam forum thread.

Not found or unconfirmed:
- Any GDC, Unite or Develop talk by Two Point Studios. None turned up; the primary material is written interviews and two YouTube dev diaries, and I could only read the video titles, not descriptions or transcripts.
- Published numbers for characters on screen, crowd level-of-detail or instancing methods, the pathfinding algorithm, the simulation tick rate, or audio middleware.
- Museum sales figures. The latest Hospital totals I found are 1M PC units and 5M+ players by Jun 2022.
- Whether either game has a day/night cycle.
- Whether Hospital's sandbox was free.
- Hospital's base level count of 15, which comes from one review.
- Any official phone or tablet version. I found none, so the touch lessons are extrapolated from the console controller redesign.

Pages I couldn't read: blocked or truncated pages included the NME 'Two Point Way' feature, the Fandom feature, the Epic Games Store design article, the Push Square interview, several GamesRadar and Windows Central pieces, Metacritic, the Nintendo Life Switch 2 review and the Two Point fan wikis.

The shared web-search limit (200 searches per turn) ran out partway through. After that I only fetched pages I had already found, so these were not searched: GitHub repositories, mods and tools for Two Point games, a full illness list, and more detail on the Switch 2 and console UI. The one repository listed, CorsixTH, is an open-source Theme Hospital clone rather than a Two Point project.

## Sources

1. [Two Point Hospital - Wikipedia](<https://en.wikipedia.org/wiki/Two_Point_Hospital>): wiki. Dates, credits, gameplay systems, development notes (3D queue problems, 'future-proof' claymation look, audio brief), reception, DLC, sales.
2. [Two Point Museum - Wikipedia](<https://en.wikipedia.org/wiki/Two_Point_Museum>): wiki. Platforms and dates, gameplay, endless stars, DLC and collaborations, review scores, award nominations.
3. [Two Point Studios - Wikipedia](<https://en.wikipedia.org/wiki/Two_Point_Studios>): wiki. Founding (26 Jul 2016), SEGA deal (May 2017) and acquisition (May 2019), 40 employees (undated).
4. [Two Point Campus - Wikipedia](<https://en.wikipedia.org/wiki/Two_Point_Campus>): wiki. Context: 20-minute academic years, scores, 1M players by Sep 2022.
5. [Expanding the Two Point universe (Unity blog interview with the technical director, Mar 2025)](<https://unity.com/blog/expanding-the-two-point-universe>): dev-blog/interview. Museum tech: GI-like lighting, ScriptableObjects, AI-graph editor, UI Toolkit tools, Backtrace, simpler loop than Campus, multiplatform pain.
6. [Putting the player experience first - Unity case study: Two Point Campus](<https://unity3d.com/case-study/two-point-campus>): official (vendor case study). Page now redirects. Its claims (6 months and 3-4 engineers saved, one rendering engineer on URP, SRP Batcher ~30 ms/frame on Switch, Shader Graph, Memory Profiler, DOTS) were read only through search snippets.
7. [LinkedIn post announcing the Two Point Campus Unity case study](<https://my.linkedin.com/posts/yi-ren-lim_two-point-campus-case-study-unity-activity-6995662472351281152-WJUB>): social post. Confirms Burst, URP and ECS were used for Campus' 9 Aug 2022 multiplatform launch.
8. [Medium summary of the Two Point Campus Unity case study](<https://medium.com/@alexanderhernandezg/two-point-campus-developers-explain-how-to-launch-a-successful-multi-platform-game-01dde8fd9150>): article (secondary). Could not open (403). The 'team of 45' figure was seen only in a search snippet.
9. [How Two Point Studios carved its simulation game niche (Game Developer, Aug 2023)](<https://www.gamedeveloper.com/business/how-two-point-studios-carved-its-simulation-game-niche>): interview. Founders on the 'naive' toy-like art, fake illnesses, no-punishment sandbox design, staying in one genre, DLC, crunch.
10. [When We Made... Two Point Hospital (MCV/Develop, Mar 2019)](<https://mcvuk.com/development-news/when-we-made-two-point-hospital/>): postmortem/interview. About 15-person team, trait system, character interactions, UI workload and big icons, Workshop built into the UI, how the SEGA deal happened.
11. [Two Point Hospital: The Developers Speak (Retronauts, 2018)](<https://retronauts.com/article/848/two-point-hospital-the-developers-speak>): interview. Clay look that ages well, humour as a way to bring people to deep games, no design documents, telemetry, light-hearted death, mundane themes.
12. [Two Point Hospital developer interview (PCGamesN, May 2018)](<https://www.pcgamesn.com/two-point-hospital/two-point-hospital-developer-interview>): interview. Training slots, marketing, scenario variety, 'around two stars' sweet spot, traits, hygiene visualisation.
13. [Interview: Two Point Hospital devs on their favourite diseases and slapstick vomit (TheSixthAxis, Apr 2018)](<https://www.thesixthaxis.com/2018/04/24/interview-two-point-hospital-devs-on-their-favourite-diseases-and-slapstick-vomit/>): interview. Illness brainstorming from puns and visuals, avoiding real diseases, exaggerated falls, the vomit-queue bug, regional variety, inspectors.
14. [Two Point Hospital personalities dev diary (PCGamesN)](<https://pcgamesn.com/two-point-hospital/two-point-hospital-personalities-dev-diary>): article about video. Traits combine into personalities; lead animator's quote on expression.
15. [Two Point Hospital Dev Diary - How to build a game with personality (press release, Apr 2018)](<https://www.cosmocover.com/newsroom/two-point-hospital-dev-diary-how-to-build-a-game-with-personality>): official press release. Dev diary with the lead designer and lead animator; traits create near-unlimited emergent situations.
16. [Two Point Hospital Dev Diary - How to build a game with personality (YouTube)](<https://www.youtube.com/watch?v=4E4zKpaknj0>): video. Only the title was readable; no description or transcript.
17. [Two Point Hospital console dev video (TheSixthAxis, Jan 2020)](<https://www.thesixthaxis.com/2020/01/29/two-point-hospital-ps4-switch-xbox-corona-virus-controller-port-developer/>): article about video. UI and controls reworked for console; delayed for polish; console version includes copy-paste rooms and character customisation.
18. [Two Point Hospital coming soon to Xbox One (Xbox Wire, Dec 2019)](<https://news.xbox.com/en-us/2019/12/11/two-point-hospital-coming-soon-xbox-one/>): official. Console controls: near-instant build menus, few presses for hiring and finance, twin-stick camera.
19. [Two Point Hospital developer video introduces console features (DualShockers)](<https://www.dualshockers.com/two-point-hospital-developer-video-shows-console-features/>): article. Search snippet only: 'console-first' UI redesigned around hotkeys.
20. [Two Point Hospital console version walkthrough (GamesRadar)](<https://www.gamesradar.com/two-point-hospital-console-version-video-walkthrough-shows-a-handy-new-feature>): article. Page truncated; hotkeys and the console-only Overview Mode seen only in a search snippet.
21. [Why Two Point Museum takes the management sim in a whole new direction (Xbox Wire, Feb 2025, by the design director)](<https://news.xbox.com/en-us/2025/02/27/two-point-museum/>): official/dev-written. 200+ exhibits, 18 guest types, 350+ decorations, expeditions, staff roles.
22. [Two Point Museum devs on the setting, lessons from Campus and post-launch plans (Shacknews)](<https://shacknews.com/article/140974/two-point-museum-interview>): interview. Players quit after three stars, hence shared progression; partition walls and colour picker; Campus hard under COVID.
23. [Two Point Museum interview (Kotaku, 2025)](<https://kotaku.com/two-point-museum-interview-devs-pc-typo-new-features-1851767715>): interview. 'If everything is absurd, then nothing feels absurd'; research with real museums; visitor personas; staff-only doors.
24. [Two Point Museum devs interview (Onemoregame, Feb 2025)](<https://onemoregame.ph/2025/02/two-point-museum-devs-interview/>): interview. Freeform building versus Campus rooms, risk/reward expeditions, exhibits as hero items, Big Chomper, Clown Farm, staff zoning, radio show, mods at launch.
25. [Two Point Studios looks back at 10 years from Hospital to Museum (Shacknews, 2026)](<https://www.shacknews.com/article/150023/two-point-studios-10th-anniversary-interview>): interview. Hospital more directed and less refined than Museum; a mechanic per theme; Switch 2 mouse support.
26. [10th anniversary interview (GamingTrend, Jul 2026)](<https://gamingtrend.com/interviews/we-talk-to-the-two-point-studios-team-about-more-than-two-points-on-their-10th-anniversary/>): interview. Families and groups of guests, foundations and gardens, accessibility philosophy, Full Health Collection, new Museum DLC teased.
27. [It's all a delicate balancing act in Two Point Hospital (Gamereactor)](<https://www.gamereactor.eu/news/690163/Its+all+a+delicate+balancing+act+in+Two+Point+Hospital/>): interview. Art director and lead animator; the coffee-machine trade-off example.
28. [Two Point Hospital E3 2018 preview (DualShockers)](<https://www.dualshockers.com/two-point-hospital-e3-2018-preview-pc/>): preview. Aardman-like 'timeless' style choice; one star to progress and return for three; public and teaching hospitals.
29. [Two Point Hospital wanted Alan Partridge to host its radio station (PC Gamer)](<https://www.pcgamer.com/two-point-hospital-wanted-fictional-dj-alan-partridge-to-host-its-in-game-radio-station>): interview. Radio demo built from real DJ clips between tracks; it became Two Point County radio.
30. [Cedar Studio on Two Point Hospital's music and sound effects (Production Expert, Oct 2018)](<http://www.production-expert.com/production-expert-1/2018/10/10/ever-wanted-to-create-sound-for-a-video-game-see-how-the-team-from-cedar-studio-created-the-music-amp-fx-for-the-game-two-point-hospital>): article/interview. 'Lift music' brief, non-looping tracks, all effects recorded from scratch, yoghurt/straw/umbrella foley, timing at faster game speeds.
31. [Creating sound for Two Point Hospital (Audient, Sep 2018)](<https://audient.com/news/2018/09/17/two-point-hospital-880/>): interview. Elevator music with a jukebox feel, plastic-pipe instrument, field recordings in a real hospital.
32. [Two Point Hospital on Steam](<https://store.steampowered.com/app/535930/>): store. Reviews (93% of 12,802 English), minimum specs, DLC list; USD prices via ?cc=us checked 23 Dec 2026 during a sale.
33. [Two Point Museum on Steam](<https://store.steampowered.com/app/2185060/>): store. Feature counts, reviews (95% of 5,561 English), minimum specs, DLC prices.
34. [Two Point Hospital Soundtrack (Steam)](<https://store.steampowered.com/app/1257570>): store. 44 tracks, credits, fictional singles, Halloween versions.
35. [Two Point Museum Soundtrack (Steam)](<https://store.steampowered.com/app/3550890/>): store. 39 tracks, including an Explorer's Theme per map and seasonal versions.
36. [Steam discussion: how stars work in Two Point Museum (developer reply)](<https://steamcommunity.com/app/2185060/discussions/0/552359157631616498>): forum. Developer: five stars per location is the campaign, then procedural stars 'effectively forever'.
37. [Two Point Museum on OpenCritic](<https://opencritic.com/game/17484/two-point-museum>): review aggregate. Top Critic Average 85, 90% recommend, 133 reviews; snippets including Switch 2 issues.
38. [Two Point Museum review (PC Gamer)](<https://www.pcgamer.com/uk/games/sim/two-point-museum-review/>): review. 85; 'obtuse aspects'; listed as Steam Deck Verified.
39. [Two Point Hospital review (PC Gamer)](<https://www.pcgamer.com/au/two-point-hospital-review>): review. 87; queues as the 'nemesis'; useful overlays.
40. [Two Point Hospital review: A Bittersweet Pill (Game Informer)](<https://www.gameinformer.com/review/two-point-hospital/a-bittersweet-pill>): review. 7.5; rebuilding each hospital, paperwork-style micromanagement, repetitive music; praised moving rooms.
41. [Two Point Hospital review (PCWorld)](<https://www.pcworld.com/article/3302157/two-point-hospital-review.html>): review. Search snippet only: quick pacing, 'most missions are interchangeable'.
42. [Two Point Hospital review (PCGamesN)](<https://www.pcgamesn.com/two-point-hospital/two-point-hospital-review>): review. Search snippet only: repetitive building; new challenges include extreme weather and natural disasters.
43. [Two Point Hospital console review (Empire)](<https://empireonline.com/gaming/reviews/two-point-hospital>): review. Could not open (402); 'icons barely stand out' on a TV seen only in a search snippet.
44. [Two Point Museum review (The Escapist)](<https://escapistmagazine.com/two-point-museum-upholds-the-franchises-high-standards-review>): review. Avoids Hospital's late micromanagement; 5 levels against 15; finicky UI; random expedition rewards.
45. [Two Point Museum review (GameWatcher)](<https://www.gamewatcher.com/Two-point-museum/review>): review. 7.5; expeditions 'like a mobile minigame', wants automation; faceless guests; cluttered UI.
46. [Two Point Museum review (HardwareZone)](<https://www.hardwarezone.com.sg/review-sega-two-point-museum-pc>): review. Micromanagement, staff babysitting, information overload.
47. [Two Point Museum review (TechRadar)](<https://www.techradar.com/gaming/two-point-museum-review>): review. List of accessibility settings, tannoy lines, too forgiving, dense layouts beat stylish ones.
48. [Two Point Museum review (NoobFeed)](<https://noobfeed.com/reviews/two-point-museum-review>): review. 70; repetitive expedition-driven loop; no transport or resource systems; easy.
49. [Two Point Museum review (Windows Central)](<https://windowscentral.com/gaming/two-point-museum-xbox-pc-review>): review. Only the headline and subtitle were readable; the 'step back' on UI and controller came from a search snippet.
50. [Deaf game review: Two Point Hospital (Can I Play That?, Feb 2019)](<https://caniplaythat.com/2019/02/24/deaf-game-review-two-point-hospital/>): review (accessibility). No subtitles for radio or tannoy; strong icons; sound-only alerts.
51. [Vaporlens: Two Point Hospital Steam review analysis](<https://vaporlens.app/app/535930/two_point_hospital>): review aggregate. Counts of praise and complaint themes.
52. [Vaporlens: Two Point Museum Steam review analysis](<https://vaporlens.app/app/2185060/two_point_museum>): review aggregate. Counts of praise and complaint themes.
53. [Two Point Hospital has hit 5m players (PCGamesInsider, Jun 2022)](<https://www.pcgamesinsider.biz/news/73074/two-point-hospital-has-hit-5m-players/>): article. 5M+ players; the role of Game Pass.
54. [Two Point Hospital DLC interview: introducing sandbox mode (Shacknews, Nov 2018)](<https://www.shacknews.com/article/108597/two-point-hospital-dlc-interview-introducing-sandbox-mode>): interview. Sandbox added after launch feedback.
55. [Two Point Hospital now has Workshop support and interior decorating (PC Gamer, Feb 2019)](<https://www.pcgamer.com/two-point-hospital-now-has-workshop-support-and-interior-decorating>): article. Details of the Interior Designer update.
56. [Two Point Campus will begin testing mod support 'very soon' (PC Gamer, Nov 2022)](<https://pcgamer.com/two-point-campus-will-begin-testing-mod-support-very-soon>): article. mod.io; recap of Hospital's Workshop.
57. [Technical Artist job ad, Two Point Studios (Hitmarker)](<https://hitmarker.net/jobs/sega-technical-artist-two-point-studios-703139>): job ad. Maya, Photoshop, PBR, HLSL or node shaders, URP, console optimisation.
58. [How to increase Buzz in Two Point Museum (GamerBlurb)](<https://gamerblurb.com/articles/how-to-increase-buzz-in-two-point-museum>): guide. Quality tiers, decoration, adjacency, decay, perks, Buzz overlay.
59. [Fantasy Finds DLC guest types explained (TheGameSlayer)](<https://thegameslayer.com/guides/two-point-museum-fantasy-finds-dlc-all-guest-types-explained/>): guide. Search snippet only: five DLC guest types.
60. [Two Point Museum star and unlock guide (Dot Esports; URL as returned by search)](<https://vip-develop.dotesports.com/?p=1517167>): guide. Not opened (site blocked); Curator Class unlock chain seen in a search snippet.
61. [Two Point Hospital Underlook Hotel guide (SegmentNext)](<https://segmentnext.com/two-point-hospital-underlook-hotel>): guide. Search snippet only: example 1-star objectives and reward.
62. [Arty-Facts DLC and generative AI (Zero1Gaming, May 2026)](<https://zero1gaming.io/news/two-point-museum-arty-facts-dlc-generative-ai>): article. Sega: artist-made parts combine into 250M+ artworks.
63. [Two Point Museum's Arty-Facts DLC: millions of artworks, no generative AI (PC Gamer, May 2026)](<https://pcgamer.com/games/strategy/two-point-museums-latest-dlc-features-a-buildable-studio-where-artists-can-create-millions-of-unique-artworks-and-theres-no-generative-ai-involved-whatsoever/>): article. Only the headline was readable.
64. [Patients in Two Point Hospital (Gamepressure guide)](<https://www.gamepressure.com/two-point-hospital/patients/z9b412>): guide. Patient needs, leaving early, overlays.
65. [The SEGA Lounge ep. 283: interview with Two Point Studios](<https://www.thesegalounge.com/videos/interview-with-mark-webley-gary-carr-luke-finlay-maxwell-of-two-point-studios-ep-283/>): video/podcast. Description only; no transcript read.
66. [Gone Gold podcast: Two Point Studios - the journey](<https://www.buzzsprout.com/2499905/episodes/17293612-two-point-studios-the-journey>): podcast. Page had no show notes; the tannoy voice credit was seen only in a search snippet.
67. [Two Point Hospital trivia (TV Tropes)](<https://tvtropes.org/pmwiki/pmwiki.php/Trivia/TwoPointHospital>): wiki (fan). Could not open (403); DJ character names and fictional singles seen in search snippets only.
68. [How Two Point Studios revived a forgotten classic (Fandom)](<https://www.fandom.com/articles/how-two-point-studios-made-two-point-hospital>): article. Could not open (402); the 'big hands and feet for readability' claim appeared only in a search summary.
69. [Approach to make AI similar to Two Point Hospital? (Unity Discussions)](<https://discussions.unity.com/t/approach-to-make-a-i-similar-to-in-two-point-hospital/807123>): forum. Community suggests utility AI plus NavMesh; no Two Point staff involved.
70. [CorsixTH (GitHub)](<https://github.com/CorsixTH/CorsixTH>): repo. Open-source Theme Hospital clone (Lua/C++), useful as a related reference for hospital-sim code; not a Two Point project.
