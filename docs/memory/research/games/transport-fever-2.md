# Transport Fever 2

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Transport Fever 2 (Urban Games, Switzerland, 2019) is a calm transport tycoon game. You do not build the towns yourself. You lay roads, railways, bus and tram lines, harbours and airports between them. The towns then grow by themselves when people and goods can reach where they need to go. A game can run from 1850 to today, so the trains, buses, buildings and even the music change with the years. Players love watching their little world come alive like a model railway. They also love the detailed vehicles and the colour maps that show traffic, pollution and where people travel. Critics say it gets too easy once you make money. It rarely explains why something fails, it has too many windows, and big cities make it stutter. The most useful lessons for our game: (1) show players exactly why a neighbourhood grows or shrinks, as a few plus and minus reasons; (2) tag every building, vehicle, outfit and song with an era, so Hyderabad changes over time by itself; (3) do the maths for the crowds but only draw a few cute walkers and buses, so cheap phones stay smooth.

## At a glance

| | |
|---|---|
| Developer | Urban Games GmbH, an independent studio in Schaffhausen, Switzerland. Two brothers founded it in spring 2013 (thegg.net press release; German Wikipedia). This is its third game, after Train Fever (2014) and Transport Fever (2016). Good Shepherd Entertainment (formerly Gambitious) published the PC version and Nacon published the Console Edition. The studio says each of its games became profitable within the first weeks after launch (urbangames.com). |
| Released | Announced 24 Apr 2019. Four pre-release 'Development Highlights' video diaries ran May-Oct 2019. The closed beta in autumn 2019 drew more than 10,000 applications, and testers were picked by lottery. Released on 11 Dec 2019 for Windows and Linux on Steam. macOS support and the Vulkan renderer arrived 23 Feb 2021. On 9 Mar 2023 came the Console Edition (PS4, PS5, Xbox One, Xbox Series X\|S), the PC Deluxe Edition and a free PC update with a controller UI and Steam Deck support. The 23 Sep 2024 Autumn Update, billed as 'the final major content update', added cross-platform mods and an in-game mod.io/Workshop browser. The last listed build is 35924 (19 Dec 2024). The sequel, Transport Fever 3, was announced in May 2025 and released 29 Sep 2026 on PC, PS5 and Xbox Series X\|S. |
| Platforms | Windows 7/8/10 (64-bit), Linux (Ubuntu 16.04+) and macOS 10.14+. Steam is the main store; a developer comment says the Deluxe Edition is also on Epic and GOG but not on the Mac App Store. Console Edition on PS4, PS5, Xbox One and Xbox Series X\|S; Steam Deck supported since 2023. There is no mobile, touch or web version. PC minimum spec: i5-2300 or FX-6300, 8 GB RAM, GTX 560 or HD 7850 with 2 GB. Recommended: i7-4770k or Ryzen 5 1600, 16 GB, GTX 1060 or RX 580 with 4 GB. Consoles are limited to Small and Medium maps; Large is also allowed on PS5 and Series X\|S. |
| Engine and tech | Proprietary in-house engine; in 2025 the studio said it had been developing it for almost 15 years (gamesmarket). The same engine line runs from Train Fever through TF1 to TF2. Rendering uses OpenGL 3.2 with GLSL 1.50 shaders. Vulkan was added in 2021 and is now the default, with OpenGL as fallback. Lighting is physically based, with atmospheric scattering (Rayleigh and Mie), HDR skyboxes with prefiltered (PMREM) sun and shadow maps, ambient occlusion (SSAO), bloom and grass. The 2023 update added terrain tessellation and texture streaming that unloads unused textures. All content is data-driven: Lua files define models (.mdl), constructions (.con files whose updateFn scripts build stations, towns and industries), configs, sound sets, playlists, climates and name lists. Binary formats are meshes (.msh/.msh.blob), materials (.mtl) and animations (.ani). There is a scripting API (reworked June 2020) with an in-game Lua console, a Model Editor, and a mod validator for console mods. Saves use zstd compression (2023). Mods come from the Steam Workshop and mod.io, and since Sep 2024 they work across platforms, consoles included. No source confirmed what language the engine itself is written in. |
| Team and development time | Train Fever started as a two-person project and grew to 3 developers plus 2 artists. It was funded by equity crowdfunding on Gambitious: 651 investors, target lowered from EUR 300k to EUR 250k, reached March 2013. A LinkedIn figure cited by German Wikipedia (undated) puts the studio at 21 employees. In Dec 2025 gamesmarket reported 'over 25 people on a permanent basis' and called it 'the second-largest Swiss development studio'. TF2 itself took about 3 years (TF1 shipped Nov 2016, TF2 Dec 2019). This is my inference; no source states it. Post-launch updates then ran 5 years (2019-2024). Transport Fever 3 took about 5 years and cost 'almost $25 million', largely self-financed from earlier sales. |
| Business model | Premium one-time purchase, no ads, and no microtransactions were found. Launch price was $40 / GBP 32 (PC Gamer). Steam India list price is Rs 1,600 standard and Rs 1,900 Deluxe; in Dec 2026 both were 80% off (Rs 320 and Rs 380). At launch there was a 10% launch-week discount plus 15% off for owners of the first game. Paid DLC on Steam is just two packs: the Deluxe Upgrade Pack (Rs 480, 'exclusive content', March 2023) and the Early Supporter Pack (Rs 250, five vehicle skins, free to anyone who bought Deluxe by 16 Mar 2023). The Console Edition is sold separately; its price was not verified. Five years of updates were free, community mods are free, and YouTubers may monetize footage. Note: TF3's ESRB rating lists 'In-Game Purchases', but that applies to TF3, not TF2. |

## Reception

Critics rated it solid to good; players rated it more warmly. Metacritic: PC 76 (15-16 critics), PS5 80 (4 critics), user score 7.7 (110 ratings). OpenCritic: top-critic average 76, 81% recommend, 16 reviews. Steam: 'Very Positive', 89% of 11,020 English reviews; last 30 days 82% of 144 (Dec 2026 snapshot). Scores: Digitally Downloaded 90 (4.5/5), GameStar 85, 4Players 84, PC Games 8/10, Quarter to Three 80, The Indie Game Website 80, God is a Geek 8/10, Gameblog 8/10, COGconnected 78 (PS5), PC Gamer 72, TheSixthAxis 7/10, Push Square 7/10 (PS5), Wccftech 7/10, CD-Action 65, Guardian 3/5, Famitsu 30/40. Sales: about 500,000 by Feb 2021, over 1,000,000 by 7 Jun 2023 (German Wikipedia), and 2M+ for the series by 2025. German Wikipedia lists a Swiss Game Award 2020. Critics keep using the same frames. PC Gamer called it a 'colour-flipped Cities: Skylines': you build the space between towns, and the towns grow themselves. German press praised its 'Modelleisenbahn-Flair' (model-railway feel). Rock Paper Shotgun (quoted via Wikipedia): 'A great management game is distinguished by its central lesson, and Transport Fever 2 has one worth learning.' Digitally Downloaded named that lesson: transport builds communities. TheSixthAxis said it 'Often feels more like a refined expansion than a sequel.'

**Praised**

- Cities grow on their own from your network. Villages spread around stations, connected towns thrive and isolated ones stay small. Digitally Downloaded: 'the street-level view of the city is gorgeous to watch grow over time.'
- About 200 detailed, historically modelled vehicles from Europe, America and Asia, each with a first-person cockpit camera. German press and TheSixthAxis singled out the Asian vehicle set and the new tropical climate.
- Modular stations, airports and harbours that grow with the network. TheSixthAxis says expansion 'works really well'; Steam reviewers call modular stations 'by far a welcome addition'.
- The map editor: TheSixthAxis called it 'brilliant', with a live mini-map preview that updates as settings change. Terrain painting and the ability to edit saved games are also praised.
- Industries level up or down with supply and demand. One Steam reviewer: 'SO FRIGGIN ENJOYABLE'.
- Clean, elegant presentation and careful onboarding through the campaign. Digitally Downloaded: the developers 'clearly thought very carefully about the on-boarding process' and 'at no stage does this game insult the intelligence'.
- Relaxed pace with no rivals: Quarter to Three preferred its calm to Anno 1800. Players also like that the calendar can be paused while vehicles keep running.
- Modding through Steam Workshop and mod.io, plus five years of free updates. On consoles the UI maps well to a controller (COGconnected, God is a Geek).
- The finance screen is clearer than in the first game about where money goes (TheSixthAxis).

**Criticised**

- Too easy, with no lasting challenge. Steam: 'There's 0% difficulty', 'I didn't borrow money once', 'It's now simply a railroad sandbox'. Wccftech said there is little challenge in any mode, and there are no AI or human rivals. The studio itself later called tycoon gameplay a 'major weakness' (gamesmarket).
- The economy is simplified. Towns demand only 2 cargo types by default ('way too simplified'), prices are fixed, and factories accept raw materials regardless of demand. TheSixthAxis: 'production doesn't start until the entire production chain has been completed.'
- Failures are not explained. Steam: 'The bigger problem is the lack of transparency.' Stations or factories stop and passengers ignore new lines with no clear reason, and TheSixthAxis notes the same problem.
- UI sprawl. 'Too many tabs; too many duplicate information windows; too large.' Line management is split across three menus, there is no Undo button, and line overviews are hard to read late in the game.
- Performance. Late-game stutter and crashes (TheSixthAxis). One Steam reviewer says the stuttering gets 'terrible' once a few cities reach about 1,000 people, and another drops to 30 fps or lower zoomed into cities. Consoles show frame-rate choppiness and texture pop-in in quality mode (Push Square, COGconnected).
- Slow pace: PC Gamer says it can 'move mightily slow at times'.
- The campaign works as a long extended tutorial. Players describe objectives as 'Transport cargo from THIS place to THIS place' and say some steps give instructions without showing how. COGconnected questioned its colonial-era framing.
- German press noted the lack of a day-night cycle and seasons.
- Chores pile up at scale. There is no automatic vehicle replacement, and upgrading a large fleet is 'a HUGE pain'. Any traffic in town costs growth, which players find harsh. Aircraft scale and flight times look odd next to the cities.

## Core loop and progression

MINUTE TO MINUTE
- Drag roads and rail and place modular stations; stations have a catchment area, and placing one highlights the buildings it covers and their cargo icons.
- Build a depot, buy vehicles, open the line manager and click stations in order to make a line, then send the vehicles onto it.
- Watch them run: you can follow a vehicle into its cockpit view or honk the horn with H.
- Fix bottlenecks shown by data layers and warnings: overcrowded stations, jams, unreachable terminals.
- Tune lines: loading modes (load if available, full load any, full load all) with min/max timers (default timeout is 3 real minutes), waypoints, terminal choice, train length versus platform length (a short platform halves loading speed).

ONE SESSION
- Connect two neighbouring towns by train, then add bus lines to reach the rest of each town, since station catchment is measured along streets.
- Complete one cargo chain, for example farm to grain to food plant to food delivered to a town's commercial district. A chain must be complete to earn.
- Avoid S- or U-shaped track, because maintenance is charged per metre of track while revenue uses straight-line distance.

OVER WEEKS
- A free game starts any decade from 1850 to 2000, and the calendar keeps going. New tech unlocks by year: electric trams and overhead wires in the 1910s, planes and cargo airfields in the 1920s, bus lanes in 1925, big cargo airports in 1950, cable-stayed bridges rated 320 km/h in 2000.
- Old vehicles go out of sale and pass their recommended lifespan, so you replace fleets by hand (there is no auto-replace).
- Towns climb building levels 1-4 and ask for new cargo types as they grow.
- The company headquarters building grows with a company score made of 16 kinds of points: company value, profit, fleet counts per mode, km of rail, electrified rail, bridges and tunnels, top speed, longest vehicle, oldest vehicle, and every 100,000 passengers or cargo units moved.

MODES
- Three campaigns of six missions each, set on three continents from the 19th century to the near future, with voice-over and cutscene frame stories. Each mission has a main goal plus 3 bonus tasks that earn medals. Steam says the campaigns total 20+ hours, but the wiki says about 10 hours per chapter.
- Free play with 50+ achievements.
- A map editor that can also edit saved games.
- Sandbox cheats: 'no cost' (infinite money), change date or money at will, and vehicles that never expire. Turning any cheat on disables all achievements but one.

DIFFICULTY AND FAILURE
- Four levels (easy, medium, hard, very hard) that change only the financial side.
- Since May 2022, advanced sliders scale maximum loan, interest, investment and maintenance costs, and how strongly public transport, private transport, cargo supply, overcrowding, congestion and emissions affect town growth.
- Further options set industry closure frequency, an industry density target (new industries spawn when the count falls below it), and how many cargo types towns demand.
- You start with a loan and can borrow in $500,000 steps, with the maximum loan rising by year. The sources I read document no hard bankruptcy screen. In practice failure means losing money early; once profitable, players say money stops mattering.

WHY PLAYERS COME BACK
- The model-railway pleasure of watching a living network.
- Era progression.
- Modding (cross-platform since 2024).
- Screenshots and video with the camera tool.
- Using it as a city builder: the top Steam guide is 'Using Transport Fever 2 as a City Builder'.

## Economy and simulation

MONEY
- Income: 'Tickets' per transport mode, for both passengers and cargo. Revenue rises with speed and with straight-line distance between pick-up and drop-off. Empty runs earn nothing, so back-hauls matter.
- One-time costs: vehicles; streets per metre (town street small 20, medium 40, large 60, extra large 80); track (standard 75, high-speed 150); add-ons as a share of street cost (bus lane 10%, tram track 20%, electrified tram 40%); stations, from a $1,200 road cargo stop to a $14.2M cargo airport; depots $10k-18k.
- Running costs: vehicle maintenance, scaled by a per-vehicle maintenance level (higher costs more but slows wear and emission growth); infrastructure maintenance (track by actual length, stations, depots, player-owned streets); monthly loan interest, which rises with difficulty.
- Company value is the bank balance plus infrastructure plus vehicles, and it feeds the headquarters score.
- Mods can set prices to -1 so the game auto-calculates them from the vehicle's stats, with scale factors.

AGENTS
- 'Every resident and cargo item is simulated individually' (wiki). In 2025 the studio described the whole game world as simulated, including individual residents, vehicles and processes.
- Each resident has a home and picks a workplace and a shop based on transport availability and a personal 'move preference' (the most time and money they will spend on public transport).
- Trips are on foot, by car or by public transport. Car owners compare time and cost. Before 1900, cars rarely compete; as cars get faster, people accept longer commutes; better public transport pulls drivers out of cars.
- Private cars drive by lanes, speeds and traffic.
- Cargo is demand-driven. After producing, an industry picks a destination among the reachable industries or town districts, and cargo filters on lines can restrict that.

TIME
- At 1x speed a day lasts 2 seconds, so a year is about 12 minutes (my calculation). Faster speeds shorten the day.
- Day length is adjustable. Production, consumption and vehicle lifetimes auto-scale with it to keep balance; for example, doubling day length doubles monthly production.
- Model lifespans use 730 units per year (1 unit = 12 hours).
- The simulation is deterministic (a 2022 patch fixed determinism at higher speeds), and speed throttling was added to prevent stutter.

TOWNS
- Growth = base population plus percentage modifiers shown in the town window:
  - Destinations: places reachable by public and private transport.
  - Supply: cargo delivered versus demanded. Fulfilled demands give up to +100% growth per district.
  - Quality penalties: overcrowded stations, traffic (especially private), and emissions (residential areas only).
- Districts: residential (green; homes; hurt by emissions), commercial (blue; demands goods, tools or food), industrial (yellow; jobs; demands construction materials, fuel or machines).
- Buildings sit on street parcels sized in 8 m steps, at levels 1-4 ('wealthier and large'). Capacity is counted in residents, shopping places or jobs.
- The chance of levelling up rises with supply rating and with low vacancy.
- By default a town has 2 demands (1 commercial, 1 industrial). Settings added in May 2022 allow up to 4 or 6 per district.
- Towns build and upgrade their own streets, except streets the player owns.

INDUSTRY
- 16 cargo types: 6 raw, 4 intermediate, 6 end products, across 16 industries. Example chains: coal plus iron ore to steel; oil to crude to fuel or plastic; logs to planks to tools or machines; stone to construction materials; grain to food.
- Processing plants level up when enough cargo is delivered onward and enough supply comes in. Storage is unlimited ('the storage is not limited anymore!').
- Cargo decays when a station is overloaded, shown as 'Transport' below 100%.
- An industry left unused for 10 years can be abandoned, with a 730-day countdown that new activity stops. New industries spawn toward a density target.
- TF3 has 32 industry types, 'twice as many' as TF2.

TRAFFIC AND NETWORK
- Lanes, traffic lights, one-way streets, bus lanes and roundabouts.
- Level-crossing barriers that road vehicles wait for, and pedestrians obey red lights (2021).
- 2024 changes: road vehicles prefer routes with fewer intersections, spread across lanes and overtake on multi-lane roads.
- Rail uses block signals, waypoints and 3-way switches (2024).
- Each station has terminals plus 'alternative terminals' used when the primary is busy. Where a vehicle decides which to use depends on its type: the last signal before the station for trains, the entrance for road vehicles, a waiting point outside the harbour for ships, the runway end for planes.
- A pathfinder flags unreachable terminals.
- Performance warning in the manual: towns placed close together slow the game because of the number of possible routes.

SERVICES
- There are no civic services (police, power and so on). 'Service' means the quality of your transport: station capacity, frequency and emissions.

HOW IT STAYS READABLE
- Sortable statistics tables for lines, vehicles, stations, towns and industries, with charts.
- The town window shows the growth tendency and each factor's percentage.
- Map layers: destinations, cargo, stations, street traffic, emissions, land use, track speed, navigable water, contours.
- Houses with a cargo demand show an icon over them.
- On-map HUD icons for costs and income can be filtered.
- A warnings button lists problems and jumps the camera to them.

## Characters and agents

DESIGN
- Citizens are small, realistic, anonymous 3D figures. They have no needs bubbles, thoughts, personality or humour; the player feels them through numbers in the town, station and line windows.
- Each person has a name: random first plus last names chosen by gender from regional, per-language lists (Europe: England, France, Germany, Italy, Netherlands, Norway, Spain, Sweden; Asia: Korea, Russia). Towns and streets also get names from lists ('High Street', 'Main Street'); the docs warn that too few town names cause duplicates.
- Clothing follows the era: character models carry yearFrom/yearTo availability (example 1850-1920), so crowds dress differently in 1880 and in 2000.
- Crew models are matched to driving licences (BUS, TRUCK, TRAM, RAIL, WATER, AIR, AIR_OUTDOOR). Bus drivers, train drivers and pilots appear automatically in seats, and a crew seat can be limited to the leading cab ('forward').
- Passengers sit visibly in vehicles. They only appear on seats listed in the vehicle's load configuration, and only for the PASSENGERS cargo type. Standing passengers and people waiting at stops or traffic lights play the 'idle' loop.
- Vehicles are the real characters. A dev diary calls them 'the actual heroes of the game'. Each has a first-person cockpit camera, a horn (H key; also sounds on departure), custom colours per vehicle or train, smoke particles and individual sound sets.
- Animals are individually simulated ambient characters (land animals, birds, fish):
  - They chain random movement types (idle, walk/fly/swim, run).
  - They flee predators: 'deers avoid bears'.
  - Birds and fish move in flocks set by a formation script.
  - They live where 'suitable area' score maps rate civilisation, forest, water, shore and ship traffic as good. They run from negative-score areas and can die if trapped.
  - Clicking one shows its name and description and can trigger animations: roar, intimidate, eat, 'baa', kick, sit down, even 'pee'. A first-person follow camera is available.
- There are no advisors or mascots in free play. The campaign uses voice-over frame stories and cutscenes, fully voiced in English and German.

BUILD
- Characters are 3D meshes with a level-of-detail (LOD) tree, bounding box and collider in .mdl files.
- They are skinned and animated: release notes mention 'animated or skinned models'. Animations are keyframe tracks or .ani files, triggered by events. The five looped person animations are walk, idle, sitting, driving (low car seat) and driving_upright.
- Variety comes cheaply from recolouring. A colorConfig holds several blocks of four RGB colours applied through a 4-channel 'color blend map' material, so one mesh gives many outfits. Cars use the same trick.
- Vehicles carry visible cargo through cargo slots and cargo bays:
  - DISCRETE cargo places individual crates or logs in a grid.
  - LEVEL cargo shows a bulk surface whose height tracks the load.
  - Models are picked at random per slot, with a shared seed so neighbouring slots match.
- The docs do not give how many people are on screen or how crowds are instanced. Performance measures that are documented: LOD switching by distance (visibleFrom/visibleTo), better CPU-core use (2021), and the warning that close-together towns multiply routes.

FEEDBACK TO THE PLAYER
- Crowds idle at busy stops, and stations shown red on the stations layer are overcrowded.
- Passenger silhouettes in vehicles and cargo piles show how full a vehicle is.
- Construction scaffolding and cranes appear on growing buildings (cranes added 2021).
- Station 'crowd' and 'cargo' ambient sounds, and industry 'producing' animations and sounds.

## Art and visuals

STYLE
- Realistic diorama, often called a model railway ('Modelleisenbahn-Flair').
- It looks good because of:
  - Physically based lighting.
  - Atmospheric scattering (Rayleigh and Mie haze tinted by sun colour, set per environment).
  - HDR skyboxes with prefiltered sun and shadow maps.
  - SSAO, bloom, dense grass.
  - Water with depth-colour ramps, wave normal maps and animated shoreline foam.
  - Ships with bow and stern waves.
  - Heavily detailed vehicles: 80+ models were reworked at high detail in 2023.

CLIMATES
- Three, which change only the look, not the simulation:
  - Temperate: grassland, forests, rivers, lakes, higher mountains.
  - Dry: deep canyons, plateaus, sparse vegetation.
  - Tropical: islands, palms.
- Each climate sets its own plants, colours, terrain textures and lighting.
- Players can paint about 30 terrain textures, free of charge 'as terrain painting has no influence on gameplay'.
- Trees and rocks can be placed singly or with a brush.

CAMERA
- Free 3D camera: pan, rotate, tilt, zoom to cursor.
- First-person cockpit view in every vehicle, and follow cameras for animals.
- Optional Camera Tool:
  - Stills up to 7680x4320 with 20-400 mm focal lengths and the UI hidden.
  - Keyframed videos (time, speed, focal length, sky rotation, camera attached to an entity) with fades, subtitles and voice-over. The same tool makes the campaign cutscenes.

BUILDING VARIETY
- Hand-made 3D models assembled by construction scripts.
- Town buildings are chosen 'depending on the growth and era'. They sit on street parcels in 8 m steps (example: 8 m wide by 16 m deep), at levels 1-4, by land use, with a random seed per placement.
- Buildings evolve 'from brick houses to skyscrapers' (Digitally Downloaded), and stations from small platforms to big hubs.
- Industries have looping 'forever' and 'producing' animations; roof fans loop.

JUICE
- Scaffolding and construction cranes on growing buildings.
- Construction particles.
- Smoke and steam particles on vehicles (particle frequency and lifetime are tunable, with a performance warning).
- Hover outlines.
- Yellow highlights on buildings a build will demolish; red and blue tints on road sections an upgrade will change or that already match.
- White highlight on buildings in a station's catchment.
- On-map money icons.
- Doors, horns and wheel clacks timed to the action (see audio).

DAY/NIGHT AND WEATHER
- No day-night cycle or seasons in TF2; German press criticised this, and TF3 added a day-night cycle.
- No weather system is documented. Players can adjust sun position and colour in advanced settings.

STAYING FAST
- Per-model LOD lists ('at least one LOD... recommended to include more if the model has a large number of tris') and bounding boxes for culling.
- Simple decorations placed as standalone models for performance.
- Texture streaming and unloading; terrain texture quality set separately; terrain tessellation (2023).
- Graphics presets from Low to Very High (grass off on Low) and VSync capped at 30 or 60.
- Map-size caps: Small 8x8 km up to Very Large 16x16 km. Experimental sizes up to 24x24 km need 16 GB RAM, and consoles are limited to Small and Medium.
- Many patches improved LODs for stations, depots, ships and aircraft, plus memory and rendering.

## UI, UX and controls

LAYOUT
- Top left: data-layer dropdown and HUD icon filters (Vehicles; Buildings; Misc = industries, towns, costs and income).
- Top centre: a warnings button whose icon turns red on new warnings. Warnings name the problem ('interrupted town connections', 'trains mutually blocked'), and clicking one jumps to the spot.
- Top right: pause menu.
- Bottom left: bank balance (click for finances and headquarters), plus 12-month earnings, passengers moved and cargo moved.
- Central toolbar: line manager, vehicle manager, construction (road, rail, water, air), landscaping, bulldozer.
- Right: five statistics tools (lines, vehicles, stations, towns, industries) as sortable tables that open detail windows with Overview, Charts, Finances and similar tabs.

BUILD TOOLS
- Click-drag roads and track; grey end handles can be grabbed again to adjust.
- Straight or curved street modes; track automatically forms a gentle arc and has a minimum radius.
- Snapping to nearby streets, with 45 and 90 degree guidelines. SHIFT gives precision; C turns snapping off.
- A slope arrow with auto terrain alignment or manual up/down steps; a bridge or tunnel is proposed automatically when the height gap is large enough.
- Buildings that will be demolished are highlighted yellow with a warning, and their cost is added to the preview.
- Upgrade and replace tools tint the sections that need the change red and those that already match blue.
- Modular stations have a CONFIGURE mode: add 10 m road modules or 40 m rail modules, and see each module's cost on hover.
- Placing a station highlights covered buildings in white with cargo icons.
- 2024 added automatic snapping for depots and harbours, roads snapping alongside roads, one-click bridge and tunnel replacement, and better construction guidelines and tooltips.

LINE MANAGER
- New Line, then Add Station by clicking stations; the line loops back to the first stop.
- Problems show as yellow or red arrows, and a 'wrench' button tries to reassign terminals automatically.
- Waypoints, lane choice for road vehicles, line colours and filters.

OVERLAYS
- Contour (white to green).
- Navigable water.
- Land use: green residential, blue commercial, yellow industrial, more saturated for higher levels.
- Track speed: red to blue, with number boxes.
- Destinations: green public transport, blue private, saturation for volume, filterable to one town.
- Cargo flows.
- Stations: overcrowded ones in red.
- Street traffic: jammed red, light blue.
- Emissions: red, with a centre-of-screen readout.

ONBOARDING
- The campaign is the tutorial: the first missions introduce controls and tools 'step by step'.
- Context help (F1, a toolbar '?' button, or a stick press on controller) changes with whatever window or tool is open.
- A guide system highlights features in yellow and gives short hints when a feature is first used or the player seems stuck; it can be switched off.
- Tooltips appear after 1 second and show hotkeys.
- In 2023 the studio posted short videos on signals, traffic jams and route problems.
- Notification settings cover vehicle end-of-life alerts (interval and message type), town cargo needs, and industry closure or spawning.
- Weak spots players report: too many windows and tabs, line management spread over three menus, no Undo, subtle catchment highlight, and the cargo layer clashing with the station highlight.

CONTROLLER (closest thing to touch)
- 'Controller UI' mode (2023) on consoles, PC and Steam Deck.
- Left stick pans; right stick rotates and tilts; triggers zoom; A places; B twice dismisses.
- Y opens a radial menu: layers, statistics, finances, date, free camera, music player, HUD filters.
- LB and RB act on list items, with on-screen button prompts, deadzone and sensitivity sliders, and UI scale 75-200%.
- If both mouse and controller are connected, the game asks which to use on first start.
- COGconnected found the camera 'hard-to-tame' when connecting segments on a gamepad.

TIME CONTROLS
- Pause, speed cycling, day length, and separate calendar speed: the date can stop while vehicles keep moving.

## Audio

MUSIC
- The English Wikipedia infobox credits Admiral James T., a Swiss solo musician who also scored Train Fever. The series page also lists J.J. Ipsen, but I could not tell for which game.
- COGconnected describes the music as instrumental and 'varied', but muted it to hear the trains, planes and vehicles.
- Music is chosen by playlist and by year. Tracks carry yearFrom/yearTo, and 'The list of the tracks will update everytime the year changes', so the music can follow the era. I could not confirm that the built-in playlists use era ranges.
- An in-game music player (toolbar or radial menu) shows track names.
- Settings: toggles for music, menu music, voice-over, bulldozer sounds and construction sounds; volume channels for master, effects, music and voice-over.
- Voice-over only in the campaign, in English and German.

VEHICLE SOUND
- Built from data-driven sound sets.
  - Looped 'tracks' (engine, rolling) have pitch and loudness curves driven by speed, power, brake deceleration, side force, weight, axle count and curve radius.
  - One-shot 'events' pick a random file from a list.
- Helpers include:
  - brake noise that scales with deceleration, quieter on modern vehicles;
  - squeal that scales with speed and side force over switches;
  - axle clacks that get louder with weight per axle;
  - steam chuffs that get faster with speed;
  - road-vehicle idle and drive sounds with set pitch coefficients.
- Events: openDoors after arriving at a station, closeDoors before leaving, horn on departure (rail and water) and on the H key, sonicBoom above the speed of sound, land when a plane's wheels touch down.
- refDist sets how far each sound carries.

AMBIENT SOUND
- Town buildings, stations and industries fire random events about every n seconds, with n from 1 to 64:
  - 'underConstruction' for buildings;
  - 'crowd01' and 'cargo01' for stations;
  - 'production01' for industries.
- The soundscape therefore follows what is happening and where the camera is.

NOT FOUND
- Adaptive music that reacts to tension or success.
- UI sound design.

## How it was made

HERITAGE
- Train Fever began as a two-person prototype and was crowdfunded through Gambitious equity shares (651 investors, 2012-13).
- Community requests changed its scope: cargo was added and the map grew to 256 km2.
- Transport Fever (2016) and TF2 (2019) kept the same in-house engine, improved over about 15 years. Each game reused and extended the tech instead of switching engines.

PRE-RELEASE PROCESS FOR TF2
- Announced Apr 2019 with a promise to 'regularly publish blog posts and commented gameplay videos'.
- Four 'Development Highlights' video diaries: World Editing (May 2019), Infrastructure (Jun), Simulation (Aug: town growth, cargo, data layers), Vehicles (Oct). Each explained 'how we incorporated feedback from the previous game'.
- A July 2019 Berlin press event with a historic train ride and a first playable build.
- A lottery-based closed beta with more than 10,000 applications.
- A 'Feedback very welcome' post saying the team reads Steam and fan-forum comments but cannot act on every request.

PIPELINE AND TOOLS
- Everything is data:
  - .mdl models with LOD trees, metadata (availability years, auto cost and maintenance, emissions), seat and cargo slots, and camera configs;
  - .con construction scripts (stations, towns, industries, assets) whose updateFn returns models, edges, terrain alignment and ground textures;
  - Lua configs for climates, environments, sound sets, playlists, name lists and missions.
- The base game uses the same formats mods use, so modders can override or extend almost anything.
- Tools: Model Editor, in-game debug tools (for example animal score maps), a Lua console (2020), shader hot-reload (AltGr+R), the Camera Tool (also used for mission cutscenes), and a mod validator for console mods.

POST-LAUNCH
- Five years of free builds:
  - Mar 2020: memory and LOD work.
  - Jun 2020: reworked scripting API, suspension bridges.
  - Feb 2021: Mac and Vulkan.
  - Jul 2021: multi-core simulation, construction cranes, borderless window.
  - May 2022: advanced difficulty settings, dynamic industries, extra town demands.
  - Mar 2023: controller UI and Steam Deck, 80+ vehicles reworked, zstd saves, texture streaming.
  - Sep 2024: cross-platform mods and in-game mod browser, snapping, traffic improvements.
- The team responded to complaints over time: towns' two-demand limit became configurable, difficulty sliders arrived, and a train load-speed penalty was added with a switch to turn it off.

COMMUNITY AND MODDING
- Central to the game: Steam Workshop and mod.io, transportfever.net, and a 2025 modding contest.
- Community GitHub projects include an unofficial multiplayer mod (the base game is single-player only), TF2-to-TF3 vehicle converters, and a UI mod that draws supply links between industries, which fills a readability gap.
- The studio has hired some active community members full-time (gamesmarket).

WHAT THE DEVELOPERS SAY THEY WOULD CHANGE
- In Dec 2025, about TF3:
  - 'Enhanced tycoon gameplay', which they called a major weakness of the predecessor; money becomes 'one of many factors' rather than the main limit.
  - A flatter learning curve.
  - Better usability, accessibility and performance.
  - Not releasing early or unfinished.
  - More community involvement and fuller modding tools.
- TF3 dev posts:
  - 'Success is no longer just about profit, but about planning ahead, adapting.'
  - Town levels from hamlet to metropolis, limited by reputation, happiness, traffic, noise and pollution.
  - Company progression that unlocks landmarks, headquarters upgrades and perks.
  - Players can 'Decide how much individual aspects such as noise, pollution, or town reputation should matter', or switch them off for a relaxed game.
  - Advice to tackle 'one demand or problem at a time'.
  - New tutorials and a guide system, a redesigned UI, day/night lighting, time-sensitive cargo, per-line train priorities.
  - Closed beta with 30,000+ sign-ups, and a curated mods programme with grants.

GDC TALKS AND POSTMORTEMS
- None found. No web search could be run (see gaps).

## Standout techniques

### Growth that answers your network, with the reasons on screen

- **Why it works:** Each town window shows a growth trend made of a base value plus named percentages: reachable destinations by public and private transport, cargo supply (up to +100% per district), and penalties for overcrowded stations, traffic and emissions. When you lay a line, a number moves and the town builds; when growth stalls, the cause has a name. That cause-and-effect is the 'central lesson' critics praise.
- **How we could adapt it:** Give every neighbourhood card 3-5 plus/minus chips, for example '+18% jobs reachable', '+10% shops nearby', '-6% traffic', '-4% no bus stop'. Recompute them once per in-game month and animate the chip that changed after the player builds. Keep the formula simple and documented in our own data so the AI assistant can tune it.

### One colour language across map layers, plus a 'where do people go' flow layer

- **Why it works:** The land-use layer uses the same green/blue/yellow as the zones. Red always means a problem (jams, overcrowding, emissions), saturation means volume, and the destinations layer can be filtered to a single town. You read the city without opening a table.
- **How we could adapt it:** Add 3-4 one-tap overlays (zones, traffic, happiness/wishes, coverage) drawn as tile tints on top of the iso map, reusing the build-palette colours. Tapping a neighbourhood draws animated dotted arcs to where its residents work and shop. Show one overlay at a time so they never clash.

### Era tags on everything

- **Why it works:** Vehicles, people's clothing, town buildings, construction types, music tracks and even features (overhead wires 1910, bus lanes 1925, cargo airfields 1920) carry yearFrom/yearTo. Buildings are chosen 'depending on the growth and era'. The world restyles itself as the calendar runs, with no special-case code, and that creates long-term progression.
- **How we could adapt it:** Give every sprite set and data entry era fields: buildings, vehicles (for example cycle-rickshaw, then auto-rickshaw, then bus, then metro train), citizen outfits, music tracks and landmark unlocks. Era 1 shows Old City-style houses and bazaars; a later era brings the IT district. The look and soundtrack change by themselves as eras unlock.

### Make the simulation physically visible

- **Why it works:** Cargo shows on wagons, as countable crates or as a bulk pile whose height tracks the load. Passengers sit in seats and crew appear by vehicle type. Crowds idle at busy stops, scaffolding and cranes go up on growing buildings, and industries animate while producing. Players read the state at a glance, and this is most of the game's charm.
- **How we could adapt it:** Draw cheap 2D state sprites: a bus with 0-4 head silhouettes by occupancy, shop fronts with goods stacks that shrink when supply runs low, a few waiting figures at a stop when demand is high, and a scaffold overlay with a dust puff and a coin chime when a plot levels up. These cost almost nothing in Phaser and make the city feel alive.

### Calendar time separate from motion, with the economy scaled to day length

- **Why it works:** At 1x a day lasts 2 s. Players can slow or stop the calendar while vehicles keep moving, and production and vehicle lifetimes rescale automatically when day length changes. Players explicitly praise being able to 'pause' time and still watch the network run.
- **How we could adapt it:** Add a cozy 'Freeze time' button: no bills, ageing or growth ticks, but traffic, walkers and ambient animation keep playing so the city stays alive for admiring and decorating. Keep one setting for day length and derive all economy rates from it.

### Forgiving build tools with colour-coded previews

- **Why it works:** Building stays readable before you commit. Snapping, 45/90 degree guides, automatic bridges and tunnels, grabbable end handles and a live cost preview reduce the precision needed. Colours say what will happen: yellow means this gets demolished, red means this section changes, blue means it already matches, white means inside the catchment. The 2024 update kept adding automatic snapping because precision was a pain point.
- **How we could adapt it:** For one finger: drag a translucent ghost that snaps to the iso grid, with a cost bubble floating above the finger, not under it. Tint tiles green (ok), red (blocked) or yellow (will bulldoze). Show coverage rings for bus stops while dragging, since touch has no hover. Add big Confirm and Cancel buttons and an Undo stack, which TF2 never had.

### Layered, in-context help and actionable warnings

- **Why it works:** Context help changes with the open tool or window. The guide system highlights a feature in yellow on first use or when the player seems stuck. Tooltips show hotkeys. The warnings button turns red, names the problem and jumps the camera to it, and the line manager's wrench button tries an automatic fix. Players learn at the moment of need instead of from a front-loaded tutorial.
- **How we could adapt it:** Add a bell icon with a count. Each alert is a plain sentence ('Banjara Hills homes can't reach any shops'). Tapping it flies the camera there and offers a one-tap fix ('Build road here?'). Add first-use hints per tool and simple stuck detection, for example a zone with no road access after 30 s triggers a hint.

### Data-driven content with prices calculated from stats

- **Why it works:** Every model, building, station, sound set, playlist and name list is a data file in the same format mods use. Cost and maintenance can be set to -1 and calculated from stats with scale factors. A small team, plus thousands of modders, can add content without touching engine code, and balance stays consistent.
- **How we could adapt it:** Define buildings, vehicles and landmarks as JSON entries: id, zone, level 1-4, footprint, era, capacity, price 'auto'. Price is derived from capacity, level and footprint by one formula. The AI coding assistant can then add a new Hyderabad building by adding data and art, and the owner can rebalance by editing one formula.

## Pitfalls to avoid

- Money stops mattering. Once profitable, players never borrow ('There's 0% difficulty'). The studio later called tycoon depth a major weakness and in TF3 made money 'one of many factors'. A sandbox with no fail state needs goals other than cash.
- Failures nobody explains. Factories idle until the whole chain exists, cargo silently decays at overloaded stations, and passengers ignore a new line. Players call this 'lack of transparency'. Every 'not working' state needs a one-tap 'why'.
- Window and tab sprawl: duplicate info windows and line management split over three menus. On a phone, one bottom sheet per object is the limit.
- No Undo. Critics flagged it, and on touch, mistaken taps are far more common than with a mouse.
- Feedback too subtle to see: the catchment shown only as faint white brightening, and the cargo layer clashing with the station highlight. Players asked for a clear circle or outline.
- Simulating every person and route until the game stutters. Players report heavy stutter around 1,000-population cities on PCs, the manual warns that close-together towns slow the game, and consoles needed map-size caps. A cheap Android phone has far less headroom.
- Oversimplifying the wrong thing, and fixed prices: towns accepting only 2 cargo types drew complaints until settings added more. Let depth grow with city size rather than cutting it everywhere.
- Penalties that feel unavoidable or unfair, such as 'any traffic in town will cost you growth'. Every penalty needs a visible, affordable fix.
- Chores at scale: no automatic vehicle replacement, and upgrading big fleets is 'a HUGE pain'. Automate upkeep in a cozy game.
- A tutorial campaign of long, repetitive 'deliver X to Y' missions that sometimes give instructions without showing how. Teach in context instead.
- Camera fighting the build tool on non-mouse input: on a gamepad the camera was 'hard-to-tame' when connecting segments. On touch, lock the camera while a build drag is active.
- Careless handling of real history: a reviewer questioned the campaign's colonial-era framing. For Hyderabad, celebrate landmarks and culture, and keep conflict out of a cozy game.
- Inconsistent scale and time, such as aircraft oddly sized against cities and flights taking about a month at 3x. Pick one stylised scale and keep to it.
- A flat world: no day-night cycle or seasons was a common press criticism, and TF3 added day/night. A cheap lighting tint cycle is high value for little cost.

## Lessons for our game

- Make growth a readable equation. Each neighbourhood gets a base growth plus 3-5 named modifiers (road access, jobs reachable, shops nearby, services, minus traffic or noise), shown as chips with a trend arrow and recomputed each in-game month. This copies the shape of TF2's town window, not its content.
- Use plot levels 1-4 with simple level-up odds. As in TF2, the chance of upgrading rises when the plot is well supplied and nearly full. Every upgrade plays a 1-2 s scaffold sprite, dust puff and chime, and higher levels get more saturated colours in the zone overlay.
- Tag every asset with an era, and unlock real landmarks by era and city size. Old City-style houses, bazaars and older landmarks come first; the IT district, metro and modern skyline come later. Tag vehicles, citizen outfits and music tracks the same way so Hyderabad visibly modernises without new code.
- Simulate numbers and animate a sample. Keep the simulation as aggregate flows between neighbourhoods, updated per in-game day and spread across frames. Spawn a capped, pooled set of walkers and vehicles that follow those flows; my suggestion is about 100-150 sprites on low-end phones. Hide pedestrians and small props when zoomed out (level of detail by zoom). TF2's per-person simulation is what makes big cities stutter on PCs.
- Ship 3-4 one-tap overlays with a strict colour language: the same colours as the zone buttons, red only for problems, saturation for intensity. Add a tap-a-neighbourhood 'where do people go' arc view. One overlay at a time.
- Design build tools for one thumb. Drag a ghost with grid snapping; show a cost bubble offset above the finger; tint tiles green, red or yellow (yellow = will bulldoze); show coverage rings while placing, because touch has no hover; lock the camera during a drag; use big Confirm, Cancel and Undo buttons.
- Add cozy time controls: pause, 1x, 2x, 3x, plus 'Freeze time', which stops bills and ageing while the city keeps animating, the feature TF2 players praised. Make terrain decoration (trees, flowers, paths) free, as TF2 does for terrain painting.
- Replace a tutorial campaign with context hints. Show a first-use hint per tool, use simple stuck detection, and add a bell for alerts: each alert is one plain sentence, tapping flies the camera there, and a one-tap fix is offered where possible. Never require reading a manual.
- Give goals beyond money. Add a civic pride landmark, like TF2's headquarters that grows from 16 kinds of score, fed by many small achievements: people housed, IT jobs created, landmarks unlocked, bus riders, parks. Add neighbourhood wish icons over buildings, like TF2's cargo-demand icons, as gentle goals in a no-fail sandbox.
- Keep content data-driven and sound cheap. Store buildings, vehicles and landmarks as JSON with era, level, footprint, capacity and an auto-calculated price. Play ambient sounds per zone (bazaar chatter, office hum, construction clank) at random 5-60 s intervals near the camera, add one-shot sounds for build, cash and level-up, and keep separate toggles for music, effects and construction sounds. Add a simple photo mode that hides the UI so players can share their city.

## Confidence and gaps

METHOD LIMITS
- The shared WebSearch budget was already used up when this task started, so no web searches ran. Every source was a direct fetch of an official, wiki, review or forum URL I already knew or found linked from those pages. No search engines, proxies or archives were used.
- Blocked or unreadable: Rock Paper Shotgun, The Guardian, GameStar, PC Games, 4Players, Wccftech, Push Square, Reddit, a Steam guide (rate-limited), YouTube watch pages and Steam news article pages. Their views come second-hand through Wikipedia, OpenCritic or Metacritic snippets, the YouTube channel feed and the Steam news RSS feed.
- I watched no videos. The four 2019 'Development Highlights' diaries are videos; I read only their short text posts, which hold little detail.

NOT FOUND
- No GDC talk, postmortem or long developer interview about TF2 itself. The best developer statements are the Dec 2025 gamesmarket article and the TF3 dev posts, which describe TF3 changes; I read them as implied lessons from TF2.

UNCONFIRMED OR CONFLICTING
- Team size during TF2's development. Figures found: 21 employees (undated LinkedIn figure cited by German Wikipedia) and 25+ permanent staff (2025).
- TF2's development time: the ~3 years is my inference from release dates.
- The language the engine is written in.
- How many agents are simulated or shown on screen, and how crowds are instanced. Not documented.
- Whether the built-in music playlists are era-gated: the mechanism exists, but I could not confirm it is used. Music style is barely described. The composer credit comes from the Wikipedia infobox, and the series page also lists a second composer.
- Campaign length: 'over 20 hours' total on Steam versus about 10 hours per chapter on the wiki.
- Vehicle count: 'nearly 200' (Wikipedia) versus 'over 200' (official).
- Sales: about 500k by Feb 2021, over 1M by Jun 2023 (German Wikipedia only), 2M+ for the series per gamesmarket, while the 2026 Steam post just says 'million-selling'.
- The Swiss Game Award appears only on German Wikipedia.
- Console Edition price not verified.
- Whether there is a hard bankruptcy or game-over state is not documented in the pages read.
- That the HUD 'costs and income' icons are floating money labels is my reading of the UI manual.
- TF3 publishing: gamesmarket (Dec 2025) says self-published, while Steam news (May 2026) announces a Paradox partnership. The timeline is consistent but the details were not verified.
- Steam review percentages and Steam India prices are a Dec 2026 snapshot (prices seen during a sale).

CONFIDENCE
- High for mechanics, UI, audio and tech details from the official wiki and release notes.
- Medium for reception themes, since some come from snippets and user reviews.
- Low on team and process details.

## Sources

1. [Transport Fever 2 - Wikipedia (English)](<https://en.wikipedia.org/wiki/Transport_Fever_2>): wiki. Release dates, publishers (Good Shepherd, Nacon), composer, review scores, sales (~500k by Feb 2021), RPS and Digitally Downloaded quotes, TF3 dates, reference URLs
2. [Transport Fever 2 - Steam store page](<https://store.steampowered.com/app/1066780/Transport_Fever_2/>): official. Features, India prices, DLC list and prices, 89% of 11,020 reviews, system requirements, languages
3. [Transport Fever 2 official site (home)](<https://www.transportfever2.com/>): official. News, TF3 announcement link, community links, YouTube channel ID
4. [TF2 official - Features](<https://www.transportfever2.com/game-info/features/>): official. Modular stations, data layers for traffic and emissions, map editor, terrain painting
5. [TF2 official - Game overview](<https://www.transportfever2.com/game-info/overview/>): official. Over 10 economic chains, individually simulated animals, physics-based lighting, platforms
6. [TF2 official - Press page](<https://www.transportfever2.com/about/press/>): official. Fact sheet: genre, modes, publisher, release date
7. [Transport Fever 3 Is Coming (TF2 site)](<https://www.transportfever2.com/7189-2/>): official. TF3 announcement, May 2025; 'five years of passion'; closed beta
8. [Transport Fever 3 official site](<https://www.transportfever3.com/>): official. TF3 out now, editions, day/night, tycoon and sandbox modes
9. [Transport Fever 3 press page](<https://www.transportfever3.com/press/>): official. TF3 fact sheet (release 29 Sep 2026, modes)
10. [Celebrating 10 years of Transport Fever](<https://www.transportfever3.com/news/10-years/>): official. Studio reflections, 'million-selling series', post-launch plans
11. [Urban Games studio site](<https://www.urbangames.com/>): official. Founded 2013, Swiss, games profitable within weeks, release timeline
12. [Urban Games careers](<https://www.urbangames.com/career/>): official. Open roles; no tech stack listed
13. [Urban Games press](<https://www.urbangames.com/press/>): official. Streamer/monetization policy
14. [Urban Games largely self-financed $25m budget for Transport Fever 3 (gamesmarket)](<https://www.gamesmarket.global/urban-games-largely-self-financed-25-million-budget-for-transport-fever-3/>): article. In-house engine ~15 years, 25+ staff, series 2M+ sales, studio's stated weaknesses and lessons from TF2
15. [Train Fever - Wikipedia](<https://en.wikipedia.org/wiki/Train_Fever>): wiki. Origins, crowdfunding (651 investors), early team size, same engine lineage
16. [Transport Fever (series) - Wikipedia](<https://en.wikipedia.org/wiki/Transport_Fever>): wiki. Series Metacritic scores, composers, TF3 publisher note
17. [Transport Fever 2 - Wikipedia (German)](<https://de.wikipedia.org/wiki/Transport_Fever_2>): wiki. Schaffhausen, German review scores, criticism (easy economy, no day/night or seasons, campaign as tutorial), Swiss Game Awards 2020
18. [Urban Games - Wikipedia (German)](<https://de.wikipedia.org/wiki/Urban_Games>): wiki. Founded spring 2013 by two brothers, 21 employees (LinkedIn, undated), TF2 over 1M sold by 7 Jun 2023
19. [Transport Fever - Wikipedia (German)](<https://de.wikipedia.org/wiki/Transport_Fever>): wiki. TF1 criticisms (fiddly controls, simple economy, no competitors), in-house engine
20. [TF2 Wiki - start page](<https://www.transportfever2.com/wiki/doku.php?id=start>): wiki. Official wiki index
21. [TF2 Wiki - Release notes](<https://www.transportfever2.com/wiki/doku.php?id=releasenotes>): official. All post-launch changes 2019-2024: performance, LOD, traffic, difficulty settings, controller UI
22. [TF2 Wiki - Game manual index](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual>): wiki. Manual chapter list
23. [TF2 Wiki - Simulation overview](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:simulationoverview>): wiki. Individual agents, move preference, mode choice, day = 2 s, auto-scaling, close-together towns hurt performance
24. [TF2 Wiki - Towns](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:towns>): wiki. Growth factors, districts, demands, supply rating, vacancy, level-up
25. [TF2 Wiki - Industries and cargos](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:industriescargos>): wiki. 16 cargo types, chains, levels, closure countdown, spawning
26. [TF2 Wiki - Company and finances](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:companyandfinances>): wiki. Loans, costs, company value, headquarters score sources
27. [TF2 Wiki - Statistics and data layers](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:statisticsdatalayers>): wiki. All statistics views and overlay colour schemes
28. [TF2 Wiki - Lines and vehicles](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:linesvehicles>): wiki. Line creation, terminals, wrench fix, loading modes, no automatic replacement, cockpit camera, horn
29. [TF2 Wiki - User interface](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:userinterface>): wiki. HUD layout, warnings button, radial menu, HUD filters
30. [TF2 Wiki - Beginners guide](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:beginnersguide>): wiki. Campaign recommended as tutorial; 3 chapters x 6 missions
31. [TF2 Wiki - Controls](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:controls>): wiki. Mouse/keyboard and controller mappings
32. [TF2 Wiki - Free game](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:freegame>): wiki. Difficulty levels, advanced sliders, cheats, climates, vehicle sets, date unlocks
33. [TF2 Wiki - Vehicles](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:vehicles>): wiki. Lifespan, power and tractive effort, era availability
34. [TF2 Wiki - Campaign](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:campaign>): wiki. 3 chapters, about 10 h each, main goal plus 3 bonus tasks, medals
35. [TF2 Wiki - Camera tool](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:cameratool>): wiki. 8K stills, keyframed video, used for cutscenes
36. [TF2 Wiki - In-game help](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:ingamehelp>): wiki. Context help, guide system with yellow highlights, tooltips
37. [TF2 Wiki - Stations and depots](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:stationsdepots>): wiki. Modular stations, catchment along streets, overload, costs
38. [TF2 Wiki - Streets and tracks](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:streetstracks>): wiki. Drag-build, snapping, guides, automatic bridges and tunnels, colour-coded upgrade tools, per-metre costs
39. [TF2 Wiki - Map sizes](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:mapsizes>): wiki. Map dimensions; console limits; 16 GB RAM for experimental sizes
40. [TF2 Wiki - Settings](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:settings>): wiki. Graphics presets, audio channels and toggles, UI scale, Controller UI
41. [TF2 Wiki - Tips and tricks](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:tipstricks>): wiki. Revenue by speed and straight-line distance, maintenance per track length, early-game advice
42. [TF2 Wiki - Landscaping](<https://www.transportfever2.com/wiki/doku.php?id=gamemanual:landscaping>): wiki. Terrain tools; about 30 paint textures; painting free because it has no gameplay effect
43. [TF2 Wiki - Modding index](<https://www.transportfever2.com/wiki/doku.php?id=modding>): wiki. Modding chapter list, console mod validator
44. [TF2 Wiki - Modding introduction](<https://www.transportfever2.com/wiki/doku.php?id=modding:introduction>): wiki. Mod structure, mod.lua, .con, .mdl
45. [TF2 Wiki - People (modding)](<https://www.transportfever2.com/wiki/doku.php?id=modding:people>): wiki. Character era availability, 4-colour recolour, crew licences, 5 looped animations
46. [TF2 Wiki - .mdl resource type](<https://www.transportfever2.com/wiki/doku.php?id=modding:resourcetypes:mdl>): wiki. LOD tree, colliders, animations, auto cost, lifespan units, particles
47. [TF2 Wiki - Animals (modding)](<https://www.transportfever2.com/wiki/doku.php?id=modding:animals>): wiki. Animal behaviour, flocks, predators, score maps, click-triggered animations
48. [TF2 Wiki - Construction types](<https://www.transportfever2.com/wiki/doku.php?id=modding:constructiontypes>): wiki. Town buildings: 8 m parcels, levels 1-4, era-based, scaffolding
49. [TF2 Wiki - Construction basics](<https://www.transportfever2.com/wiki/doku.php?id=modding:constructionbasics>): wiki. .con scripts, params UI, terrain alignment, simple constructions for performance
50. [TF2 Wiki - Shaders](<https://www.transportfever2.com/wiki/doku.php?id=modding:shaders>): wiki. OpenGL 3.2 / GLSL 1.50, Vulkan, shader groups
51. [TF2 Wiki - Sound sets](<https://www.transportfever2.com/wiki/doku.php?id=modding:soundsets>): wiki. Looped tracks and one-shot events, pitch/gain curves, ambient random events
52. [TF2 Wiki - Playlists](<https://www.transportfever2.com/wiki/doku.php?id=modding:playlists>): wiki. Year-gated music tracks
53. [TF2 Wiki - Environments](<https://www.transportfever2.com/wiki/doku.php?id=modding:environments>): wiki. Atmospheric scattering, sun, water, skybox
54. [TF2 Wiki - Climates](<https://www.transportfever2.com/wiki/doku.php?id=modding:climates>): wiki. Climate definition, plants, colours, terrain textures, lighting
55. [TF2 Wiki - Names](<https://www.transportfever2.com/wiki/doku.php?id=modding:names>): wiki. Gendered regional person names, town and street name lists
56. [TF2 Wiki - Scripting basics](<https://www.transportfever2.com/wiki/doku.php?id=modding:scriptingbasics>): wiki. Lua mod scripts, scripting API
57. [TF2 Wiki - Vehicle basics](<https://www.transportfever2.com/wiki/doku.php?id=modding:vehiclebasics>): wiki. Cargo bays (DISCRETE/LEVEL), seats, emissions auto-calculation
58. [TF2 Wiki - Vehicle advanced topics](<https://www.transportfever2.com/wiki/doku.php?id=modding:vehicleadvancedtopics>): wiki. Seat providers, cargo slot providers, bogies, lights
59. [TF2 news archive (pages 1, 10, 11, 12)](<https://www.transportfever2.com/home/news-archive/page/11/>): dev-blog. 2019 announcement, dev diary schedule, Berlin press event, beta; pages 1, 10 and 12 also read
60. [Development Highlights: World Editing](<https://www.transportfever2.com/development-highlights-world-editing/>): dev-blog. Dev diary episode 1 (video-based; text only read)
61. [Development Highlights: Infrastructure](<https://www.transportfever2.com/development-highlights-infrastructure/>): dev-blog. Dev diary episode 2 (video-based; text only read)
62. [Development Highlights: Simulation](<https://www.transportfever2.com/development-highlights-simulation/>): dev-blog. Dev diary episode 3: town growth, cargo, data layers (text only read)
63. [Development Highlights: Vehicles](<https://www.transportfever2.com/development-highlights-vehicles/>): dev-blog. 'The actual heroes of the game: the vehicles'; beta drew 10,000+ applications
64. [TF2 Console Edition and PC Deluxe Edition launch](<https://www.transportfever2.com/transport-fever-2-console-edition-and-pc-deluxe-edition-launch-today/>): official. Console UI, Steam Deck, 80+ reworked vehicles, Early Supporter Pack
65. [TF2 Autumn Update officially released](<https://www.transportfever2.com/autumn-update-officially-released/>): official. Final major update: cross-platform mods, snapping, traffic
66. [Transport Fever YouTube channel feed](<https://www.youtube.com/feeds/videos.xml?channel_id=UCwU5oERCBunenjDsAMDikqQ>): video. Read titles and descriptions only (TF3 First Look episodes, TF2 Autumn Update video, TF2 how-to shorts); did not watch videos
67. [Transport Fever 2 Steam news RSS feed](<https://store.steampowered.com/feeds/news/app/1066780/>): official. TF3 dev posts on tycoon redesign, customisable difficulty, Paradox partnership, curated mods, beta 30,000+
68. [PC Gamer - Transport Fever 2 review](<https://www.pcgamer.com/transport-fever-2-review/>): review. 72/100, $40/GBP 32, 'colour-flipped Cities: Skylines', slow pace (only first part readable)
69. [Digitally Downloaded - Review: Transport Fever 2 (PC)](<http://www.digitallydownloaded.net/2019/12/review-transport-fever-2-pc.html>): review. 4.5/5, onboarding praise, 'transport builds communities', no rivals
70. [TheSixthAxis - Transport Fever 2 review](<https://www.thesixthaxis.com/2020/01/13/transport-fever-2-review/>): review. 7/10, no Undo, unclear production feedback, late-game performance
71. [COGconnected - TF2 Console Edition review](<https://cogconnected.com/review/transport-fever-2-console-edition-review/>): review. 78, controller UI mapping, camera issues, PS5 frame-rate choppiness, music muted to hear vehicles
72. [OpenCritic - Transport Fever 2](<https://opencritic.com/game/8722/transport-fever-2>): review. 76 average, 81% recommend, outlet snippets (Wccftech, Push Square, God is a Geek, Guardian)
73. [Metacritic - Transport Fever 2](<https://www.metacritic.com/game/transport-fever-2/>): review. PC 76, PS5 80, user score 7.7, critic snippets
74. [Steam user reviews - top rated (positive)](<https://steamcommunity.com/app/1066780/reviews/?browsefilter=toprated&filterLanguage=english>): forum. Player praise and complaint themes with playtime
75. [Steam user reviews - top rated (negative)](<https://steamcommunity.com/app/1066780/negativereviews/?browsefilter=toprated&filterLanguage=english>): forum. Too easy, opaque failures, UI sprawl, stutter at ~1,000-population cities
76. [Steam discussions - General](<https://steamcommunity.com/app/1066780/discussions/0/>): forum. Recurring cargo and logistics confusion threads
77. [Steam discussion - Better coverage range indication?](<https://steamcommunity.com/app/1066780/discussions/0/565927365042122333/>): forum. Catchment highlight too faint; hover-preview workaround
78. [Steam community guides - Transport Fever 2](<https://steamcommunity.com/app/1066780/guides/>): forum. Top guide is 'Using Transport Fever 2 as a City Builder'
79. [thegg.net press release - TF2 coming to Steam on December 11th](<http://thegg.net/press-releases/the-transport-themed-tycoon-sim-transport-fever-2-is-coming-to-steam-on-december-11th/>): article. Studio in Schaffhausen, founded 2013; TF1 sold over half a million
80. [GameWatcher - TF2 launch trailer, releases on Steam today](<https://www.gamewatcher.com/news/transport-fever-2-steam-launch-trailer>): article. Launch discounts (10% + 15% loyalty)
81. [GitHub topic: transport-fever-2](<https://github.com/topics/transport-fever-2>): repo. Community tools: multiplayer mod, TF2-to-TF3 converters, supply-links UI mod (low-star repos)
