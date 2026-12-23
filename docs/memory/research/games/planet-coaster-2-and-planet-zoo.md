# Planet Coaster 2 (2024) and Planet Zoo (2019) by Frontier Developments, with Planet Coaster 1 (2016) and Planet Zoo 2 (Oct 2026) as context

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Planet Coaster 2 (2024) and Planet Zoo (2019) are 3D building-and-management games from Frontier, a UK studio. In Planet Coaster 2 you build a theme park with water slides and pools, either piece by piece or from ready-made 'blueprints', and keep thousands of visitors happy. In Planet Zoo you build habitats and care for very lifelike animals, each with its own needs and genes. Players love the creative freedom, the charming crowds and the animals. They dislike fiddly menus, too much micromanagement and, for Planet Coaster 2, a rough launch that Frontier repaired with months of free updates.

Three lessons matter most for our Hyderabad city game. First, let the people be the dashboard: visitors' faces, moods and voices show problems before you open a menu, so our citizens should show simple moods and short, funny thoughts. Second, move crowds cheaply: Frontier's crowd system gives every destination one shared 'direction map' instead of planning a path for every person, and that trick could let a cheap phone show a busy city. Third, keep menus shallow and make every warning suggest a fix.

## At a glance

| | |
|---|---|
| Developer | Frontier Developments plc (Cambridge, UK) made and published all of them. [PC2] Credits: director Rich Newbold, producer Gerard Huke, designer Laurence Oldham, Principal Lead Designer Dave Bamber, Tech Lead Simon Jordan, senior executive producer Adam Woods. [PZ] Credits: game director Piers Jackson, producer Steve Wilkins, designer James Taylor, artist Marc Cox. Gameplay/engineering lead James Lockett, principal designer Jim Stimpson, senior designer David Bamber, lead animator Chris Marsh, principal animation programmer Ollie Powell, Head of UI Thomas Linthe (Console Edition). [PC1, which the tech comes from] Crowd tech by principal programmer Owen McCarthy, guest language by senior audio designer James Stant, lead artist Sam Denney. Frontier CEO is Jonny Watts. |
| Released | [PC1] Windows on 17 Nov 2016. Console Edition on 10 Nov 2020. [PZ] Windows on 5 Nov 2019. Console Edition (PS5, Xbox Series X\|S) on 26 Mar 2024. [PC2] Leaked June 2024, revealed 11 Jul 2024, released 6 Nov 2024 on all platforms at once. Free updates continued to Update 13 on 9 Dec 2026. [PZ2] Announced 5 Nov 2025, released 13 Oct 2026. |
| Platforms | [PC2] Windows (Steam, Epic), PS5 (PS5 Pro enhanced, native 4K), Xbox Series X\|S (Xbox Play Anywhere). Cross-platform co-op, shared saves and Frontier Workshop sharing. Steam Deck Verified with a preset. [PZ] Windows with Steam Workshop. Console Edition on PS5 and Xbox Series X\|S with Frontier Workshop and a console animal exchange. [PZ2] PC, PS5 and Xbox Series X\|S from day one. I found no mobile or touch version of any of these games. |
| Engine and tech | Frontier's own Cobra engine. Wikipedia lists PC1 as 'Cobra Engine v4', and Frontier calls PC2's engine the '4th generation of our cross-platform technology'. [PZ] It uses an entity-component-system design. Identical data for all instances of a type is stored side by side, so the CPU cache works well and 'thousands of instances' run. Systems such as crowd navigation, animal behaviour and staff logic run in parallel whenever a core is free. They are kept loosely coupled so the game can scale and many developers can work at once. [PC1] The crowd moves on flow/potential fields, not one path per guest (see economy_and_simulation). Audio uses the Wwise middleware (a Frontier developer's forum post). [PC2] Global illumination lighting and improved water. Consoles are locked at 30 fps. Base PS5 and Series X render 1440p upscaled to 4K, Series S 960p upscaled to 1440p, PS5 Pro native 4K. PC minimum spec: i5-6600K/Ryzen 5 2600, GTX 1060 6GB, 16 GB RAM, 25 GB (SSD recommended). PC2 on DX12 is a forum claim only, not verified. [PZ console] Content streams on demand from the SSD, and only visible content is loaded. File formats seen in the modding tools: .ovl/.ovs archives, .ms2 models, .manis animations, .fgm materials, .bnk sound banks. |
| Team and development time | I found no official team size for any title. [PC1] Wikipedia reports about US$6M of development and US$1.5M of marketing. It was announced in Jan 2015, had paid alphas in Mar and May 2016, and shipped Nov 2016. [PZ] Sources disagree. Edge (seen only as a search snippet) says about two years, starting with a 'very small' core team. A Frontier forum post says 2.5 years. Frontier's PZ2 blog mentions 'over 7 years' of work on the original, which probably counts post-launch support. One graduate programmer worked on animal behaviour for 2+ years (Game Developer). [PC2] The director said only 'we've been working on Planet Coaster 2 for a while now'. It came 8 years after PC1. Company context: Frontier made layoffs in late 2023 after F1 Manager and a Warhammer RTS underperformed, then refocused on management sims. |
| Business model | Premium games with paid DLC. No ads, no in-game currency purchases, no free-to-play. Each paid pack ships alongside a free update ('there's always a free component', CEO). [PC2] US$49.99 standard (Xbox listing). Steam India lists ₹2,000 (₹600 at 70% off, Dec 2026). The Deluxe edition adds the Vintage Funfair Ride Pack (10 rides), and pre-orders got a Bonus Ride Collection. Paid packs: Thrill-Seekers, Sorcery, Toybox, Parades (the largest, £14.99/$18.99, 25 Jun 2026), Silver Screen (19 Aug 2026: 7 rides, 650+ scenery items, 100+ animatronics), Spooktacular (Oct 2026), Mechanical Marvels (9 Dec 2026), plus a soundtrack DLC. The CEO called paid DLC from Sep 2025 'the start of our monetization reboot'. Sales: about 400k units in two months (reported), 600k in nine months (CEO). The Planet Coaster franchise was about 25% of Frontier's FY25 revenue. [PZ] About 20-22 paid packs, mostly animal packs, up to the Asia Animal Pack (25 Jun 2025). Steam lists 22 DLC items and base ₹2,149. It sold 1M+ by about May 2020. The CEO says Planet Zoo is about 25% of revenue, with 'amazing sustain rates, 20 PDLC packs. This is exemplar', and each pack aims to 'add more gameplay value'. |

## Reception

[PC2] Critics liked it, players were split at first. Metacritic: PC 76 (39 critics), PS5 76, Xbox Series X 82. OpenCritic: Top Critic Average 78, 84% recommend (52 reviews). Scores: IGN 8/10, PC Gamer 80, Shacknews 8, TheGamer 4/5, Tom's Guide 4/5, TechRadar 4/5, GamesRadar+ 3.5/5, Eurogamer 2/5. Rock Paper Shotgun called it 'fiddlesome busywork'. Steam was 'Mixed' at launch. The CEO said recent Steam reviews went from 41% to 81% after six free updates. In Dec 2026 Steam shows 75% of 9,148 English reviews (Mostly Positive) and 80% recent (Very Positive). [PZ] Metacritic 81, OpenCritic 81% recommend (67 reviews), Game Informer 7/10, PC Gamer 75 (per a search snippet). Steam: 91% of 43,284 English reviews (Very Positive). It won Gamescom 2019 Best Simulation and a 2020 Webby, and was BAFTA-nominated. [PZ2, context] Metacritic PC 84, PS5 81, Xbox 79. Scores: IGN 9, Destructoid 9.5, PC Gamer 60. Nominated at The Game Awards 2026. Steam all-time 'Mixed' (61-68%) because of launch crashes, recovering to 89% recent by Dec 2026.

**Praised**

- [PC2] Flexible creation tools. The new scale tool, scenery brush, twinning, scenery attached to rides, and an overhauled path tool (line/stamp/edit, plazas).
- [PC2] Water parks. Pools you can shape freely, flumes, lazy rivers. Many reviewers said the water attractions alone justify buying it.
- [PC2] Charm and personality. Pool animations give guests 'more personality beyond gawking, screaming, and blowing chunks' (PC Gamer). Voiced tutorials and fun first-person guest and coaster cameras.
- [PC2] Visuals: more realistic lakes and beaches, global illumination, more terrain textures. Runs well on mid-range PCs and is playable at about 30 fps on Steam Deck.
- [PC2] Dynamic weather, cross-platform co-op on a shared save (up to 4 players), Franchise leaderboards, a more engaging Career than PC1 (Tom's Guide).
- [PZ] Lifelike, well-researched animals with believable behaviour, layered procedural and hand-made animation, and distinct calls.
- [PZ] Serious focus on welfare, conservation and education. Releasing animals to the wild is rewarded.
- [PZ] Deep building tools for beautiful themed zoos. Sandbox and economic challenge modes are much more fun than Career (Game Informer).
- [PZ2] Aquatic and flying species. Watching animals has a 'soothing, almost therapeutic quality' (PC Gamer).

**Criticised**

- [PC2] Interface. Eurogamer called it an 'exhausting UI'. Basics like benches and bins are buried under custom construction, and reaching a ride or bench takes several clicks.
- [PC2] Shallow management. PC Gamer said management remains 'a secondary concern'. Others called it 'uninspired' and 'passive'.
- [PC2] Launch content gaps compared with PC1: hotels, some themes, animatronics, fireworks, security and vandalism, Steam Workshop. Eurogamer saw these as 'cynical spaces for DLC'.
- [PC2] Guest AI bugs: guests clump into a 'big ball' and get stuck, refuse to queue, or panic forever (fixed in Update 2). Odd flume ratings, guests clipping through objects in water rides.
- [PC2] Performance was the most common Steam complaint. Paths easily trap guests by accident (GamesRadar). Notifications name problems but give few fixes (Shacknews).
- [PC2] Too much Career chatter, some 'grating' narrators. No gamepad remapping at launch.
- [PZ] Steep learning curve and heavy micromanagement of guests, staff and animal happiness. Career felt like a long checklist tutorial that 'left a terrible first impression'. UI always needs 'one more hoop than necessary' (Game Informer).
- [PZ] Slow (CPU-bound) in big zoos. Players report 16-20 fps at about 8,000 guests.
- [PZ] The online animal market broke at launch and filled with cheap warthogs. Weather felt random (snow in August).
- [PZ Console Edition] The move from mouse to controller was not fully pulled off. Placement is 'fiddly' and the Square button does too many jobs.
- [PZ2] Crashes and stability problems at launch. Menus 'a tangled spider's web'. Same micromanagement complaints. 'Frequent and terrible dad jokes'.

## Core loop and progression

[PC2] Minute to minute: draw paths, plazas, queues and staff-only paths. Drop rides, flumes, pools and shops from blueprints, or build coasters, flumes and scenery piece by piece (3,000+ items). Decorate around each attraction, because nearby scenery raises its appeal and Prestige, which lets you charge more. Set prices. Hire staff and assign them to zones and schedules. Lay power (generators and distributors, each with a range) and water (pumps and filters with a coverage radius). Then watch and react through notifications (crowding, idle staff, guests who can't reach something), heatmaps, the guest panel and first-person guest or ride cameras. Respond to weather: shade and sunscreen for sun, umbrellas and shelter for rain.

One session is usually a Career scenario. Each has a light story (Coaster Coast boss Oswald B. Thompson, returning Eugene Newton, rival Kenta Suzuki whose land comes with building restrictions) and objectives. Example: build a flume that ends in a pool, plus a walkway, changing rooms, lifeguards, pass sellers, janitors and mascots. The first scenarios work as the tutorial. Other modes: Sandbox (unlimited money, everything unlocked) and Challenge.

Over weeks, players keep going through:
- Franchise mode: linked parks, time-limited cross-platform leaderboards (daily income, cash balance), co-op where up to 4 players take turns on one save.
- Frontier Workshop: share blueprints and whole parks across platforms.
- Regular free updates and paid packs. Many PC1 features came back after launch: security guards, buildable restaurants, round-bottomed flumes, fireworks, parades.

Pressure: I found no hard 'game over' in the sources. Pressure comes from objectives, money, park rating and the guest experience. Guests arrive in organised waves, so there are rush hours and quiet times. Guests who leave early 'take their money with them' until the next wave.

[PZ] Minute to minute: build a habitat barrier (strength grade, height and climbability set per species). Paint terrain to match the species, plant foliage from its home biome, add shelters, water and enrichment. Buy animals with cash or Conservation Credits. Place keeper huts and powered water treatment, and assign keepers to work zones. Add guest paths, shops, viewing glass and education signs or speakers. Watch welfare bars and notifications.

One session: one of 12 Career scenarios (the first 3 are tutorials; narrator Nancy Jones, franchise owner Bernie Goodwin), or Sandbox, or Challenge (economic), or online Franchise.

Over weeks: breed animals and manage genetics. Each animal's genome sets life expectancy, size, health and fertility, is inherited, and inbreeding hurts offspring. Release prime-age, good-gene animals to the wild for Conservation Credits, which unlock rarer species. Research with vets and mechanics unlocks items and fills in the Zoopedia. Franchise has community conservation challenges and a shared player animal market. About 20 DLC animal packs added more.

Time runs fast. A fan wiki says a Planet Zoo year is about 18 real minutes (about 60 in PZ2; unverified), so animals age and breed within one session.

How you fail: animals sicken or die (starvation, disease, age) or escape over weak or climbable barriers. Unhappy guests vandalise, and protesters appear when welfare is poor.

What keeps players coming back: emergent animal behaviour, creative showpieces and sharing (Steam Workshop), new species packs, and simply relaxing while watching animals.

## Economy and simulation

MONEY

[PC2] Income:
- Park entry and/or per-ride tickets. Guides disagree on which works better. Too high an entry fee leaves guests less money for rides.
- Shops for food, drink and gifts. Gifts fill the 'Luxury' need, and guests' diets make shop variety matter.
- Priority Passes to skip queues, and Pool Passes sold at Guest Services.
- Loans.

Costs: construction, staff wages (morale also needs break rooms and pay), power (guests prefer solar but it costs more), maintenance and research.

What drives demand:
- Every ride, flume and pool has a Prestige rating, raised by nearby scenery.
- Rides have Excitement/Fear/Nausea (EFN) ratings, and each guest has limits for height, speed and g-force.
- Guests have 8 needs: mood, entertainment, hunger, thirst, toilet, nausea, energy, panic. Heatmaps also track luxury and sunburn.
- Moods build up over the whole stay into a 'Guest Experience' score. This replaced PC1's single happiness meter.
- Utilities: power reaches rides through distributors with a range. Pools need pumps and filters with a coverage radius, plus lifeguards, which affect park rating. Weather (sun, rain, later snow and thunderstorms) shifts what guests want.

[PZ] Income:
- Gate tickets. The official guide warns that if the price is too high, guests won't enter at all.
- Donations at habitats. A guide claims thriving animals bring up to 20% more, unverified.
- Shops.
- Conservation Credits (CC), a second currency. You earn it by releasing animals (prime age, good genes and high interest earn more) and by trading on the online Franchise market. CC unlocks rarer animals. Animals bought with cash can't be traded, but their babies can.

Costs: wages (keepers, vets, mechanics, security, vendors), research, food, water treatment.

Feedback loops:
- Welfare raises breeding chances and donations. Poor welfare brings protesters.
- Disease was redesigned before release. It now triggers only when cleanliness falls below a threshold, then spreads fast and hard.
- Behind-the-scenes logistics were simplified on purpose: 'realism isn't always interesting or fun'.
- The live market crashed early. A logging server's disk filled up, which stopped the system that stocked the market, and it flooded with warthogs and peafowl.

UNDER THE HOOD

[PC1 crowd, Owen McCarthy, Game Developer 2017] Target: 10,000 guests.
- Every 'goal' gets its own flow field: rides, shops, facilities, a performing entertainer, a bin that isn't full, each piece of litter.
- A wave spreads out from the goal across the path grid. Each cell stores the reversed direction the wave arrived from. A guest just reads the vector in its cell, with no A* per guest. The team bet that 'a few hundred goals' would be cheaper than '10,000 individual paths'.
- Fields never interact directly. Guests interact through a shared density and velocity field built from everyone, which creates lanes, jams and flow around blockages.
- Grid: 4 m × 4 m segments of 4×4 cells, created only where paths exist. 'Virtual connections' link overlapping paths, which was the hardest part. Each segment stores a heightmap, so guest height is a lookup, not a raycast.
- Small goals (bins, entertainers) spread only a short distance to save memory.
- Fields update less often than every frame, with front and back buffers. Updates are independent, so they run in parallel without locks, can span several frames, yield to more important work, and speed up when the CPU is idle.
- Gridlock fix: guests stuck head-on for a while shrink their collision radius. Some points have zero velocity ('dead zones'), which trapped janitors between pieces of litter, so only the litter nearest each janitor is activated.
- Families move as one particle. Members can drift within a radius, because rigid formations looked wrong at corners.
- Undo/redo must restore the crowd data exactly.
- Guest Brain (PC1): individual needs (tiredness, hunger, toilet). Families avoid thrill rides. Guests choose between walking and in-park transport rides. There is no road traffic. Transport means transport rides.

[PZ] Animals are separate AI agents with their own pathing (wccftech, search snippet). The engine is ECS with parallel systems. Tick rates are not published.

Cost at scale: these games are CPU-bound. PZ players report 27-30 fps at 6,500 guests and 16-20 fps at 8,000. Many cap guests at 5,500-6,000, and one player doubled fps by emptying the zoo of animals. PC2 reportedly launched with a 6,000-guest cap (forum reports). Its removal on PC was reported but not confirmed.

HOW THE SIMULATION IS MADE READABLE
- Guests' faces and body language. Frontier called the crowd a 'living user interface'.
- Planco voice tone: happy crowds blend, unhappy ones stand out.
- Click a guest to see how they and their group are enjoying the park. The Guests tab shows demographics, average needs and highlighted thoughts.
- Heatmaps: red means a big issue, blue means fine. They cover needs, moods, ailments, staff morale, power and water. Update 1.7.0 added a percentage breakdown for each need.
- PZ habitat panels: 'aim for green'. Welfare bars turn red or orange, keeper workload is colour-coded, and the radar colours water status (blue treated, green at risk, red diseased, black unpowered).
- Animal behaviour itself, such as hiding when stressed.
- The Zoopedia, unlocked step by step through research.

## Characters and agents

GUESTS [PC1 → PC2]

Design:
- Stylised 'chunky, playful' humans. PZ reuses the same family of humans.
- Each guest has an individual 'guest brain' with needs, preferences (families shy away from thrill rides) and choices (walk or take a transport ride).
- Faces react visibly to rides, queues and food: hunger, nausea, impatience, needing the toilet. Frontier's first dev diary called the crowd a 'living user interface'.
- PC2 redesigned the guests: 'more diversity of character models' and 'broader animations to show how they're feeling'.
- PC2 guests have 8 needs, dietary restrictions, ride limits for height, speed and g-force, and moods that last the whole stay. They arrive in waves.
- Bespoke pool and swimmer animations. Panicking swimmers need lifeguards, and nobody drowns.
- Humour is slapstick: screaming, vomiting, sunburn.

Voice:
- Planco, an invented language of 7,000+ words that replaces English word for word. Frontier rejected pure gibberish ('lacking coherence') and a small phoneme kit ('limited').
- Sounds follow mood: smooth and hissing when happy, harsh and choppy when unhappy.
- The same language voices staff, a park radio DJ, ride announcers and animatronics. Unhappy vendors' greetings 'turn to grunts'.

How they are built [PC1, Game Developer]:
- Bone poses are stored for each frame, with simple blending between the two nearest frames instead of expensive bone-space blending. Transitions use cheaper model-space cross-fades.
- Legs animate in lockstep so transitions don't break the skeleton.
- 4-5 walk cycles, each under 2 seconds, chain together with no blending.
- 8+ minutes of reaction animations per skeleton type.
- Groups are one simulation particle.
- Detailed sound only near the camera.
- How many on screen: a 10,000 target in PC1, a reported 6,000 cap in PC2, 6,000-8,000 in large PZ zoos.
- A PZ forum user saw guests animate at a lower frame rate when zoomed in, which may be an animation LOD (unverified).

STAFF [PC2]
- Janitors, mechanics, vendors, ride attendants (new) and lifeguards (new). Security guards came back in a later update.
- 10 costumed entertainers at launch roam the paths and lift guests' mood.
- Morale depends on break rooms and salary. Staff zones and schedules (for example, a vendor at one shop during set hours).
- PC1 janitors used litter as goals.

STORY CHARACTERS
- [PC2] Career: optimistic boss Oswald B. Thompson, Eugene Newton, rival Kenta Suzuki. Fully voiced. Reviewers found some 'over-the-top' or 'grating', with too much chatter.
- [PZ] Calm Welsh narrator Nancy Jones and pun-loving franchise owner Bernie Goodwin. The plot has a buyout by Dominic Myers.
- [PZ2] Criticised for 'frequent and terrible dad jokes'.

ANIMALS [PZ]

Design:
- Every animal is an individual with desires and needs, and an inherited genome (life expectancy, size, health, fertility). Alpha males fight.
- Each species has a signature idle behaviour that sets its mix of activities: zebras and elephants herd, lions lie down, flamingos stand together in water. Designers cut competing behaviours so the signature reads.
- Each species has its own attitude to crowds. Red pandas are shy and retreat when many guests watch. Prey animals get stressed when watched too much. Plants that block sight lines reduce stress.
- Bears check for headroom before standing up.
- Predators can kill other animals but never guests. Clever animals escape over climbable barriers.
- Each animal has a 'core challenge'. Species are not simple upgrades of each other, and one habitat layout can't fit them all.

How they are built:
- 'Crazy detailed' rigs, 'too good for any games' (Chris Marsh).
- Animation layers (head look, foot planting, ragdoll) produce behaviour 'you wouldn't have expected'.
- An 'additive partial' system randomly varies eyes, ear flicks and tail swishes, so walk cycles never repeat.
- Breathing is procedural. Each species gets costly 'identity' animations and sounds, such as big-cat chuffing.
- Procedural climbing lets chimps use player-built structures, after more than a year of coder work (snippet).
- Animators visit partner zoos. Riggers collect as much reference as they can.
- PZ2 pushes the layering further (head, ear and tail layers with new blends).

Feedback: what the animal visibly does (hiding, stress), welfare bars and notifications.

## Art and visuals

STYLE
- 'Chunky, playful' stylised realism. Concept artists 'squash' real references (such as Art Deco for the Silver Screen pack) into that look.
- Underneath sits grounded mechanical accuracy. PC1 rides model hydraulic catch cars and electromagnets, and PC Gamer reports the game blocks designs that couldn't work.
- [PZ] Near-photoreal, zoo-researched animals next to the same stylised guests. Much of the UI and asset kit is reused from PC (console reviewers).

WHY IT LOOKS GOOD
- Dense layered scenery around every attraction. Players have a gameplay reason to add it, because scenery raises appeal and Prestige.
- Strong theme sets: PC2 ships 9 themes, including Viking and Mythology. Packs add hundreds of pieces (Silver Screen: 650+ scenery items, 100+ animatronics).
- Something is always moving: animated coaster pieces (the 'headline feature'), animatronics, guests reacting.
- Concept process (Jack Griffin, Principal Concept Artist; Bryan van der Linden, Senior Concept Artist):
  - Find 'exactly the right few images and words', and decide what to include and exclude.
  - Fix the era, then the architecture.
  - Draw big overviews, then break buildings into reusable components.

BUILDING VARIETY
- Hand-made modular pieces that players assemble piece by piece (PC2 3,000+, PZ 1,000+), plus blueprints for themed rides, shops, pools and scenery groups.
- PC2 adds scaling, mirroring/'twinning', scenery attached to rides, a brush that paints groups of similar items (it needs manual tidying), and preset patterns for every ride.
- Terrain: a voxel terrain editor (PC1). PC2 adds more terrain textures and better water.

CAMERA
- Free 3D orbit and zoom, plus first-person guest and ride cameras.
- Edge called PC1's camera 'fiddly'.

LIGHTING AND COLOUR
- PC2 has global illumination and colourblind palettes.
- A camera light hotkey. Lakes and beaches with light ripples.

DAY, NIGHT AND WEATHER
- Evening and night exist: PC2 fireworks are timed with the sequencer, and Update 10 added 'evening-illuminated entertainers'. The details of the day cycle are unverified.
- [PC2] The series' first dynamic weather. Sun causes sunburn, rain sends guests looking for umbrellas. Snow and thunderstorms with lightning came in later updates (reported). Early players asked for a way to turn weather off.
- [PZ] Weather shifts gradually through the day, picked by the biome's probabilities. Animals shelter in rain or snow and dive into water in heat. Players complained of snow in August and animals ignoring rain. [PZ2] ties weather to seasons (fan wiki).

JUICE (satisfying feedback)
- An event sequencer works like a video-editing timeline for animated scenery, effects, audio and lighting, and can be triggered by rides. Example: a flamethrower fires as a coaster passes.
- Synchronised ride launches and video billboards (Update 2).
- Splashy pool animations.
- Guest screams, vomiting and reaction faces.

HOW IT STAYS FAST
- Consoles are locked at 30 fps with dynamic upscaling.
- A Complexity Meter caps how heavy a shared or console park can get. PC1's Console Edition had a similar counter.
- [PZ console] Streams only visible textures and content.
- Crowd and animation shortcuts (flow fields, baked animation frames, detailed sound only near the camera).
- Large parks still drop frames.
- [PC2] TechRadar saw 65+ fps on an RTX 3080 at Ultra. Steam Deck runs at about 30 fps drawing about 20 W, under 2 hours of battery.

## UI, UX and controls

BUILD TOOLS [PC2]
- Paths: Line Builder, Stamp Builder and Edit tools. Paths can now be drawn, not only placed piece by piece. Plazas. Queue paths and staff-only paths.
- Placement aids: toggle snapping distance, angle snap (P), tap Z to rotate 90° or hold Z to rotate freely, duplicate (Ctrl+D), undo/redo (Ctrl+Z/Y), raise or lower path (U/J).
- Keyboard shortcuts are printed in the UI.
- Radial menus from the console editions were expanded and now work with keyboard too.
- 'Double clicking or holding A on controller will open the editing tools for that feature' (Bamber).
- Blueprints include their paths and queues.
- Coasters: better smoothing (strength and direction). Some rides have no auto-complete for closing a loop, so matching station height took 'trial and error' (TechRadar).

OVERLAYS AND DATA
- Heatmaps for guest needs, moods, ailments, staff morale, power and water. Red means a big issue, blue means fine.
- The management menu's Guests tab shows demographics, average needs and highlighted thoughts. Update 1.7.0 added a percentage breakdown for each need.
- Park zones show staff performance stats. A Schedule View assigns staff to zones.
- Prestige and Excitement/Fear/Nausea ratings for each attraction. A weather forecast panel (reported in a guide, unverified).
- [PZ] Requirement panels for each habitat (terrain, foliage, shelter, barrier grade and height; 'aim for green'). A colour-coded radar for water, keeper workload colours, welfare bars, a Zoopedia revealed through research.

NOTIFICATIONS
- They flag crowding, idle staff and guests who can't reach things. Shacknews: the game was 'keen on telling me what the problem areas were, but offered little in terms of recommendations'.
- [PZ] Constant stress alerts.

TUTORIAL AND ONBOARDING
- [PC2] The first career scenarios are fully voiced tutorials, and reviewers rated the voice acting well. Some found the chatter too much.
- [PZ] The first 3 of 12 career scenarios are tutorials. Game Informer: 'Planet Zoo doesn't offer adequate guidance for its complexities' and the career 'left a terrible first impression'.

WHAT CRITICS DISLIKED
- [PC2] 'Exhausting' UI (Eurogamer). Basics buried in menus. Several clicks to reach a bench or ride (SDHQ). Paths make it easy to trap guests by accident.
- [PZ] 'One more hoop than necessary'.
- [PZ2] 'A tangled spider's web' of menus (PC Gamer).

ACCESSIBILITY [PC2]
- Interface scaling, colourblind palettes, a mono mix, an option to mute other audio during dialogue.
- No gamepad remapping at launch.

CONTROLLER AND CONSOLE (the closest thing to touch)
- [PZ Console Edition] Head of UI Thomas Linthe: 'we opted to rebuild the UI and controls from scratch'. New panels point to objective locations.
- One-press access to objectives, notifications and heatmaps. Shortcuts from info panels, filtering, radial-menu shortcuts.
- A search button (Y) that reviewers called 'essential'. Every element shows its button prompt.
- Weaknesses: one button (Square) does too many jobs, and placing items on a pad stayed 'fiddly'.
- James Lockett: 'We've learned a lot about translating a complex management sim to feel easy to use with a controller.'
- None of these games has a touch or mobile version, so there is no direct touch evidence.

## Audio

MUSIC
- [PC1] 'You, Me & Gravity' by Jim Guthrie and JJ Ipsen.
- [PZ] JJ Ipsen and Jim Guthrie.
- [PC2] 'You, Me & Fluidity', led by JJ Ipsen. Frontier cites 15 new in-game tracks by Ipsen for 'international flair'. The album sold as DLC is about 80 tracks and 3.5 hours, including ambient remixes and park-area music by other team composers (Reddit/SteamDB).
- [PZ2] 'You, Me & Sanctuary' (JJ Ipsen), also sold as DLC.
- The sources I read did not describe how music adapts, so that is unknown.

GUEST VOICE
- Planco is an invented language of 7,000+ words that follows English grammar, swapping English for Planco word for word. Frontier wanted guests readable 'at a glance' and was inspired by Simlish.
- Scripts were printed in three columns (English, Planco, pronunciation). Bilingual voice actors sounded most natural, and the director sat in the recording room with them.
- Long vowels act as 'adhesive' between words. Hard consonants (p, b, t) are mostly saved for sound-effect words.
- Tone carries the meaning: happy guests sound smooth and hissing, unhappy ones harsh and choppy. Happy crowds blend together, unhappy ones grab attention. Vendors' greetings decay to grunts.

CROWD SOUND [PC1]
- No sound source per guest. Crowd density from the movement simulation drives a general ambience on a fixed grid of cells.
- Distinct sounds and conversations are layered only onto guests nearest the camera.
- Guests sometimes react to audio in the park.
- Frontier and Audiokinetic wrote a 3-part series 'Using Data to Generate Dynamic Crowd Audio' (blocked, 403, not read).
- Middleware is Wwise. A Frontier developer said this is why PC1's custom user music didn't carry over easily.

FIELD RECORDING [PC1]
- Recordist Watson Wu had a whole US theme park to himself and recorded while riding.
- G-forces knocked a battery out of his recorder, so he taped it down and rode 'seven more times'.

ANIMALS [PZ]
- Lead Sound Designer Benjamin Scholey's team sources real calls from libraries, zoos and recordists, and studies documentaries and videos.
- Each call is matched to an emotional state; the bear was the hardest. Signature calls are planned with the animators (big-cat chuffing).
- Game Informer praised 'the noise of crowds, protesters, and distinct animal vocalizations'.

FEEDBACK AND ADAPTIVE SOUND
- Ride screams, mood-dependent voices, and the event sequencer for timed audio on rides.
- Adaptive layers follow crowd density, guest mood and distance from the camera.

## How it was made

ENGINE AND ARCHITECTURE
- In-house Cobra engine. ECS with each type's data stored side by side. Systems scheduled in parallel and kept loosely coupled: 'Keeping things loosely connected where we can, makes it easier to scale things up' (James Lockett, PZ).

CROWD PROTOTYPE [PC1]
- Started on a flat grid.
- Early stress test: a few hundred goals and about 10,000 agents. Memory went slightly over budget and the single-threaded CPU load was heavy.
- Fixed with buffered, lock-free, parallel field updates spread across frames.
- Designers later added curved and raised paths, and they 'just worked' because the crowd system only takes in shapes.
- Undo/redo had to restore the crowd data exactly.

PROCESS [PC1]
- Announced Jan 2015 as 'Coaster Park Tycoon'.
- Paid alphas (Mar and May 2016) focused on modular building and paths, guided by community feedback.
- Lead artist Sam Denney spent 4 months prototyping wooden coasters less than a year before launch. He gave new colleagues an hour-long talk on ride mechanisms.
- Cedar Point debuted its real Steel Vengeance coaster in the game.

PROCESS [PZ]
- A 'very small' core team first worked out the hard design questions (Edge, second-hand).
- Research: photos and video, zoo visits, behind-the-scenes encounters with species that can be met ethically (lemurs, red pandas), and real animal-care manuals for habitat rules.
- Behaviours were checked across group sizes and habitats.
- The building tools took 'months of iteration' to balance freedom with usability.
- Design rule: 'realism isn't always interesting or fun' (Jim Stimpson). Logistics were simplified and some rough edges left for players to discover.
- Disease was redesigned before release.
- Lesson from beta and launch: the online market's stocking system silently stopped when a logging server's disk filled up.

CONSOLE EDITIONS
- UI and controls rebuilt from scratch, and fast SSD streaming used.
- The PC and Jurassic World Evolution console editions informed the decisions.

PROCESS [PC2]
- Community requests were reviewed and prioritised. Water parks were the top request.
- After launch the CEO admitted 'we probably took our finger off the gas'. Frontier spent months in 'recovery mode' with six free updates, which restored PC1 features and fixed AI. Recent Steam reviews went from 41% to 81%.
- Stated lessons: 'We need to be player-centric' and 'You look after the game, and the game will look after you', which they applied to Jurassic World Evolution 3.

ART PIPELINE
- Same concept process as described under art_and_visuals: a few images and words, then era, then architecture, then reusable components.

TALKS AND POSTMORTEMS
- I found no GDC talk on PC2 or PZ.
- Best primary sources: Game Developer deep dives on PC1 crowds (Jan 2017), the Planco language (Jul 2017) and Planet Zoo's simulation (Jan 2020).
- Frontier dev diaries: PC1 #1 'The Individual Experience' and #5 'The Guest Brain'.
- Planet Zoo developer journals on behaviours, climbing, weather and biomes (seen only as search titles and snippets).

MODDING
- PC1 and PZ use Steam Workshop for blueprints and parks. PC2 uses the cross-platform Frontier Workshop, and players criticised the missing Steam Workshop.
- Community tools: OpenNaja cobra-tools (GPL-3.0, Python 3.11+). It extracts and repacks .ovl/.ovs archives, has editors for .ms2 models, .manis animations, .fgm materials, matcol and .bnk audio, and a Blender plugin. It is mostly used for Jurassic World Evolution and PZ new-species mods and breaks after game updates. Its terms forbid profiting from ported assets.
- ACSE is a script extender for gameplay mods in PZ.

## Standout techniques

### Crowds steered by one shared 'direction map' per destination (flow fields), not a path per person [PC1 crowd tech, Game Developer 2017]

- **Why it works:** The cost grows with the number of destinations, not the number of people: a few hundred fields replace 10,000 individual paths. A shared density and velocity field produces lanes, jams and flow around blockages for free. Fields are double-buffered and rebuilt in parallel over several frames, so editing paths never stalls a frame. Each walker's step is just a lookup.
- **How we could adapt it:** On our isometric grid, run a breadth-first search over road tiles from each destination type (any shop, any IT office, home districts, each landmark). Store one direction byte per tile in a Uint8Array. Mark fields dirty when the player builds or bulldozes a road, and rebuild them over a few frames into a back buffer while walkers keep using the old one. Keep a per-tile people count that slows walkers in crowded tiles, so an Old City bazaar feels packed. Only animate walkers near the camera and keep everyone else as numbers per tile. This is cheap enough for a low-end Android phone.

### Citizens as a 'living user interface' [PC1 Dev Diary #1, PC2 guest redesign]

- **Why it works:** Guests' faces and body language show hunger, nausea, impatience or delight. Tapping a guest shows how their group is enjoying the park, and the management tab surfaces notable thoughts. Players read the simulation by looking at the world, not spreadsheets, and they start to care about the little people.
- **How we could adapt it:** Give our shape-drawn citizens 3-4 mood states that read at phone zoom: posture, a colour tint, a small icon shown only when a need is unmet. One tap opens an original one-line thought in local flavour (about traffic, chai, the commute) plus where they live and work. Add a 'what people are saying' feed in the city panel. Never use the games' characters, mascots or lines.

### Sound that reports mood and crowd density [PC1 Planco language and crowd audio]

- **Why it works:** The invented language encodes mood in its sound (smooth when happy, harsh when unhappy), so 'happy crowds blend together while unhappy ones draw the player's attention'. Crowd ambience is driven by a density grid, with detailed voices only near the camera. It is cheap, and the ear catches problems before the eye does.
- **How we could adapt it:** Make one free/CC0 ambience loop per district type (old bazaar, IT park, lakeside, residential), crossfaded by camera position, with volume set by local population. Mix in a 'grumble' layer (honks, mutters) when local happiness is low. Optionally give a tapped citizen a short burst of our own invented syllables, made with free tools such as jsfxr. Flag any paid sound packs as optional.

### Traffic-light overlays and requirement panels [PC2 heatmaps, PZ habitat panels]

- **Why it works:** Problems that exist in space are shown in space, with colour coding (PC2: red = big issue, blue = fine; PZ: 'aim for green'; coloured water status and staff workload). It removes menu digging and teaches the systems by showing them.
- **How we could adapt it:** Add one overlay button that a single finger cycles through happiness, service coverage (water/power, later police and fire), traffic and land value, tinting tiles red to green. Tapping a red tile explains why and offers a 'fix it' shortcut (for example, 'no water here: place a water tank'). This avoids PC2's alerts that name problems but don't suggest fixes.

### Layered animation with random extra motion, plus one signature behaviour per species [PZ animals; PC1 walk cycles]

- **Why it works:** Animals mix base loops with randomly triggered extra motion (eyes, ear flicks, tail swishes), procedural breathing, head-look and foot-planting layers, so no cycle visibly repeats. Each species gets one expensive 'identity' animation, and designers trimmed competing behaviours so it reads instantly. PC1 got crowd variety by chaining 4-5 short walk cycles with no blending.
- **How we could adapt it:** In Phaser, add cheap procedural tweens on top of the drawn shapes: 1-2% breathing scale, a bob while walking, blinks, a random idle flourish every few seconds, each with a random phase per instance. Give every zone, building type and landmark one original signature motion: steam from a tea stall, smoke from a biryani pot, office windows lighting up at dusk, an auto-rickshaw wobble, pigeons lifting off a monument plaza.

### Blueprints on top of piece-by-piece building, plus sharing [PC1/PC2/PZ]

- **Why it works:** Casual players drop a finished themed ride, shop or pool in one action. Experts build from thousands of modular pieces (PC2 3,000+) with scaling and mirroring. Workshop sharing adds years of community content.
- **How we could adapt it:** Ship pre-made 'neighbourhood stamps' (an Old City lane block, an IT campus block, a lakeside promenade) that a player places in one tap, then allow optional decorating with props. Later, share layouts as a short text code or URL. This needs no server, so it suits a free hobby project.

### Needs that point to a buildable answer, shifted by time, weather and thresholds [PC2 guests, PZ disease]

- **Why it works:** In PC2, sun causes sunburn (answer: shade or sunscreen) and rain sends guests to shelter (answer: umbrellas and cover). Guests arrive in waves, giving rush hours and quiet times, and diets and ride limits make variety matter. PZ's disease triggers only below a cleanliness threshold, so it is fair and readable. Every problem has a clear answer, and demand keeps changing.
- **How we could adapt it:** Add morning and evening commute waves to the IT district. Monsoon days raise demand for covered bus stops and drainage, and summer heat raises demand for parks and water. Festival days spike shop demand. Use threshold events with warnings, for example garbage above a limit leads to a mosquito outbreak. Add toggles for weather and events, since PC2 players asked for a way to turn weather off.

### A visible performance budget [PC2 console Complexity Meter; guest caps]

- **Why it works:** The meter limits how heavy a shared park can get so every platform stays smooth, and players understand why the limit exists. PC2 shipped with a reported 6,000-guest cap, and PZ players cap guests at about 6,000 because the game is CPU-bound.
- **How we could adapt it:** Set hard budgets for animated walkers, vehicles and moving props. Measure frame rate at runtime and quietly reduce animated citizens and effects on slow phones. Optionally show a 'city detail' meter, and always prefer degrading visuals over slowing the simulation.

## Pitfalls to avoid

- Launching a sequel with less than the original. PC2 lacked PC1's hotels, some themes, animatronics, fireworks, security and vandalism, and Steam Workshop. Players read the gaps as DLC bait ('cynical spaces for DLC'), and recent Steam reviews fell to 41% before months of free updates. Never remove features players already have between versions.
- Deep, nested menus for everyday items. Benches and bins were buried in PC2, a bench or ride took several clicks to reach, and the UI was 'exhausting'. PZ needed 'one more hoop than necessary' and PZ2 was 'a tangled spider's web'. On a phone this is fatal.
- Alerts that name a problem without a fix ('keen on telling me what the problem areas were, but offered little in terms of recommendations').
- Micromanagement fatigue. PZ juggled guest, staff and animal happiness, and PC2 added staff zones, schedules, power and water upkeep. Reviewers of PZ and PZ2 called it more exhausting than enjoyable. Automate routine chores.
- A long checklist career as the first experience. PZ's career 'left a terrible first impression', while its sandbox and challenge modes were far more fun. PC2 and PZ2 narrators were 'grating' with too much chatter or dad jokes.
- Visible agent AI failures. PC2 guests balled up and got stuck, refused to queue, or panicked forever. PC1 janitors got stuck in flow-field 'dead zones'. Plan fallbacks: give up a target, re-pick a goal, shrink collision when stuck.
- Build tools that let players break things by accident. PC2 paths easily trapped guests, and some coaster loops needed trial and error to close. Validate placements and warn before the player cuts off a district.
- CPU-bound slowdown as the population grows. PZ drops to 16-20 fps at about 8,000 guests, and PC2's minimum spec is high, with under 2 hours of Steam Deck battery. Budget for cheap Android from day one.
- Random weather not tied to season (snow in August in PZ), animals that ignore it, and no way to turn it off (early PC2).
- Fragile online economies. PZ's shared animal market broke when its stocking system silently stopped. Avoid live online economies in a hobby web game.
- Shipping unstable builds. PZ2 launched with crashes, and Frontier admitted stability 'has been below what we would expect'. Missing basics such as gamepad remapping at launch also hurt.

## Lessons for our game

- Make citizens the main feedback channel. Give each citizen 3-4 mood states readable at phone zoom (posture, colour tint, an icon only when a need is unmet). Tap a person for an original one-line thought and where they live and work. Add a 'what people are saying' feed. (From PC1/PC2's 'living user interface'.)
- Move people with flow fields, not per-person pathfinding. Keep one direction field per destination type on the road grid, rebuilt over a few frames into a back buffer when roads change. Add a per-tile crowd count for congestion. Animate only walkers near the camera and keep the rest as numbers. Aim for steady 30-60 fps on a cheap Android phone.
- Build one overlay system early. A single-finger toggle cycles happiness, coverage, traffic and land value as red-to-green tile tints. Every warning includes 'show me' plus a suggested fix, which closes the gap critics found in PC2.
- Keep management light. Use radius-based service coverage and a few budget sliders, not per-worker schedules or zones. Introduce new systems one at a time, so the depth comes without the micromanagement fatigue of PZ/PZ2.
- Make common actions take 1-2 taps. Open a radial or context menu at the finger (the console editions' radial menus show this pattern). Add a 'recent items' tray and search. Never bury roads, homes, shops or offices under custom-build menus.
- Offer 'neighbourhood stamps' (blueprints) alongside free placement, so a beginner can drop a finished Old City lane or IT campus in one tap. Allow optional decorating later. Share layouts as a short text code with no server.
- Give each zone and landmark a signature look and one signature animation, plus cheap procedural micro-motion (breathing, bobbing, random idle flourishes with random phase) so the city never looks frozen. Keep one coherent 'chunky, cute' style and simplify real references into it, as Frontier 'squashes' real styles. All art stays original.
- Add dynamic demand that always has a buildable answer: commute waves to the IT district, monsoon and heat days, festival spikes. Use threshold events (for example garbage above a limit causes an outbreak) with early warnings, and let players toggle weather and events.
- Do audio cheaply and adaptively. Use one free/CC0 ambience loop per district type, crossfaded by camera position and scaled by population. Add a grumble layer when happiness is low, and soft, rewarding sounds for placing, earning and unlocking. Flag any paid packs as optional.
- Ship small and complete, then grow with frequent free updates. Never drop features players had, keep a tutorial of 2-3 short, skippable goals, and open sandbox from minute one. Frontier's own lesson after PC2 was to be 'player-centric'.

## Confidence and gaps

High confidence: release dates, platforms, credits, scores, Steam stats (Dec 2026 snapshot), PC1 crowd and Planco tech (primary Game Developer deep dives), PZ simulation design (Game Developer 2020), PC2 interview facts (GamingBolt, Gameranx), and Frontier's own sales and recovery statements (earnings call).

Medium or low confidence, and gaps:
1. Frontier's own sites blocked the fetch tool (HTTP 403): planetcoaster.com, planetzoogame.com, Frontier forums and the zaonce CMS. So did Audiokinetic's 3-part crowd-audio series and several outlets (GameSkinny, PushSquare, WCCFTech, Edge/PressReader, PCGH, GameDaily). Their content came only from search snippets. This covers the official management deep dive, player guides, dev journals and the 'living user interface' dev diary.
2. No GDC talk on PC2 or PZ was found. I could not confirm whether PC2 still uses the PC1 flow-field crowd system, or how PZ animal pathing works.
3. YouTube dev diaries were identified by title and ID only. I did not watch them or read transcripts.
4. No team sizes. PZ development time conflicts (2 vs 2.5 years vs 'over 7 years' including live support). PC2 dev time unknown.
5. Several numbers come from guides or forums and are unverified: PZ donation +20%, PZ time scale (about 18 min per year), PC2's 6,000-guest cap and its later removal, PC2 on DX12, a PC2 weather forecast panel, Update 8 snow and storms, fps anecdotes.
6. Simulation tick rates and internal update frequencies are not published.
7. Some reviews were truncated (PC Gamer, GamesRadar), so I relied on excerpts and OpenCritic. Eurogamer's 2/5 excerpt on OpenCritic is internally inconsistent.
8. The musical style of the soundtracks is not described in what I read, and I found no adaptive-music details.
9. None of these games has a touch or mobile version, so touch lessons are inferred from controller ports.
10. PZ2 is covered only at summary level.
11. The shared web-search budget ran out near the end, so I could not check further (for example, the PC1 Console Edition UI interview and Audiokinetic details).

## Sources

1. [Game Design Deep Dive: Creating believable crowds in Planet Coaster](<https://www.gamedeveloper.com/audio/game-design-deep-dive-creating-believable-crowds-in-i-planet-coaster-i->): article (developer interview). Jan 2017, Owen McCarthy (principal programmer). Flow fields, 10k guests, grid, buffering, gridlock fixes, animation and audio tricks. Primary and most important.
2. [Game Design Deep Dive: Creating a new language for Planet Coaster](<https://gamedeveloper.com/audio/game-design-deep-dive-creating-a-new-language-for-i-planet-coaster-i->): dev-blog. Jul 2017, James Stant. Planco: 7,000+ words, mood-coded sounds, recording process.
3. [Designing the simulation of the wild and wonderful Planet Zoo](<https://www.gamedeveloper.com/game-platforms/designing-the-simulation-of-the-wild-and-wonderful-i-planet-zoo-i->): interview. Jan 2020. Cobra ECS, parallel systems, behaviour design, disease redesign, market-seeding failure.
4. [Planet Zoo's animal animation tools are 'too good for games' (PCGamesN)](<https://www.pcgamesn.com/planet-zoo/planet-zoo-animals-animation>): interview. Apr 2019, Chris Marsh and Ollie Powell. Animation layers, random extra-motion system, identity animations.
5. [Planet Coaster 2 Interview: Water Parks, Coaster Customization, PS5 Pro (GamingBolt)](<https://gamingbolt.com/planet-coaster-2-interview-water-parks-coaster-customization-ps5-pro-enhancements-and-more/amp>): interview. 2024, Dave Bamber and Simon Jordan. Guest Moods, waves, new needs, 30 fps/resolution targets, Complexity Meter, radial menus.
6. [Planet Zoo: Console Edition Interview: UI Changes, Porting Challenges (GamingBolt)](<https://gamingbolt.com/?p=583003>): interview. 2024, Thomas Linthe and James Lockett. UI rebuilt from scratch, radial shortcuts, SSD streaming.
7. [Planet Coaster 2 interview with Rich Newbold (Gameranx)](<https://gameranx.com/features/id/505037/article/planet-coaster-2-interview-waterpark-attractions-management-updates-multiplayer-details-more/>): interview. Aug 2024. Staff zones and schedules, heatmaps, async co-op, Franchise leaderboards.
8. [Frontier Developments H2 FY2025 earnings call transcript (StockAnalysis)](<https://stockanalysis.com/quote/aim/FDEV/transcripts/315390-h2-2025/>): official (investor call). 2025. PC2 600k units in 9 months, reviews 41% to 81%, six free updates, 'player-centric', PZ 'exemplar' with 20 PDLC.
9. [Planet Coaster 2 (Wikipedia)](<https://en.wikipedia.org/wiki/Planet_Coaster_2>): wiki. Credits, dates, review scores, Update 2.
10. [Planet Zoo (Wikipedia)](<https://en.wikipedia.org/wiki/Planet_Zoo>): wiki. Credits, Console Edition date, genome, species counts, sales, DLC list, awards.
11. [Planet Coaster (Wikipedia)](<https://en.wikipedia.org/wiki/Planet_Coaster>): wiki. PC1 dates, Cobra v4, $6M budget, sales, reception.
12. [Planet Zoo 2 (Wikipedia)](<https://en.wikipedia.org/wiki/Planet_Zoo_2>): wiki. Oct 2026 release, scores, awards (context).
13. [Planet Coaster 2 on Steam](<https://store.steampowered.com/app/2688950/Planet_Coaster_2/>): official (store). Dec 2026 snapshot: review %, DLC list, features (global illumination), system requirements.
14. [Planet Zoo on Steam](<https://store.steampowered.com/app/703080/Planet_Zoo/>): official (store). 91% of 43k reviews, 22 DLC, specs.
15. [Planet Zoo 2 on Steam](<https://store.steampowered.com/app/3219030/Planet_Zoo_2/>): official (store). Mixed 68% all-time, 89% recent (Dec 2026).
16. [Planet Coaster 2 on OpenCritic](<https://opencritic.com/game/17583/planet-coaster-2>): review aggregate. 78 average, 84% recommend, excerpts (Eurogamer, IGN, PC Gamer...).
17. [Planet Coaster 2 critic reviews (Metacritic)](<https://legacy.prod.metacritic.com/game/pc/planet-coaster-2/critic-reviews>): review aggregate. Per-platform Metascores, via search snippet.
18. [Planet Coaster 2: The Diary of a Park Management Intern (Xbox Wire)](<https://news.xbox.com/en-us/2024/09/13/planet-coaster-2-the-diary-of-a-park-management-intern/>): official (Frontier PR). Sep 2024. Power and water heatmaps, pools, sunburn, price, editions.
19. [Planet Coaster 2 Is Out Now: 10 Tips (Xbox Wire)](<https://news.xbox.com/en-us/2024/11/06/planet-coaster-2-tips/>): official (Frontier PR). Nov 2024. 3,000+ items, Prestige, EFN, co-op for 4, staff morale.
20. [Deep Dive: Mastering Management (planetcoaster.com)](<https://www.planetcoaster.com/news/2024-09-25/deep-dive-mastering-management>): official. 403 to fetch. Used search snippets only (8 needs, heatmaps, zones, lifeguards).
21. [Planet Coaster 2 Park Management player guide](<https://planetcoaster.com/player-guides/park-management>): official. 403. Snippet only: needs list, red/blue heatmaps, solar preference.
22. [Planet Coaster 2's Career Mode will test your water slide-building skills (Shacknews)](<https://shacknews.com/article/141391/planet-coaster-2-preview-pc>): article (preview). Sep 2024. Career structure, notification criticism.
23. [Planet Coaster 2 review (TechRadar)](<https://www.techradar.com/gaming/planet-coaster-2-review>): review. Nov 2024. Tools, path overhaul, utilities, accessibility, performance.
24. [Planet Coaster 2 review (PC Gamer)](<https://www.pcgamer.com/games/sim/planet-coaster-2-review>): review. Nov 2024, 80. Excerpt only (page truncated).
25. [Planet Coaster 2, As Told By Steam Reviews (Kotaku)](<https://kotaku.com/planet-coaster-2-reviews-steam-worth-it-1851707808>): article. Nov 2024. Player praise and complaint themes.
26. [Beginner's tips for Planet Coaster 2 (Kotaku)](<https://kotaku.com/planet-coaster-2-pathing-weather-beginner-tips-1851695155>): article (guide). Nov 2024. Guests ball up, hotkeys, entertainers, weather behaviour.
27. [Planet Coaster 2 is surprisingly playable on the Steam Deck (SteamDeckHQ)](<https://steamdeckhq.com/news/planet-coaster-2-is-suprisingly-playable-on-the-steam-deck-but-is-an-uneven-sequel-first-impressions/>): review. Nov 2024. 30 fps, ~20 W, missing features, UI clicks.
28. [Slide into 15 minutes of Planet Coaster 2 water parks (The Sixth Axis)](<https://www.thesixthaxis.com/2024/08/02/slide-into-15-minute-of-planet-coaster-2-water-parks-and-coaster-changes/>): article. Aug 2024. Guest redesign: more models, broader mood animations.
29. [How Planet Coaster 2's artists made Hollywood work as a theme park (Creative Bloq)](<https://www.creativebloq.com/3d/video-game-design/how-planet-coaster-2s-artists-made-hollywood-work-as-a-theme-park>): interview. Aug 2026. Chunky, playful style; concept process; pack numbers.
30. [Planet Coaster making-of (PCGamesN)](<https://pcgamesn.com/planet-coaster/planet-coaster-making-of>): article. Nov 2018. Grounded realism, wooden coaster prototype, Cedar Point.
31. [Planet Coaster will rely on sophisticated 'Guest Brains' (PC Gamer)](<https://pcgamer.com/planet-coaster-will-rely-on-sophisticated-guest-brains-to-determine-attendee-behaviour>): article. Oct 2016. Guest brain: needs, families, transport choice.
32. [To record Planet Coaster's audio, a sound designer took over an entire theme park (PC Gamer)](<https://pcgamer.com/to-record-planet-coasters-audio-a-sound-designer-took-over-an-entire-theme-park>): article. Nov 2016. Watson Wu field recording.
33. [Planet Zoo review: Wearing Down Barriers (Game Informer)](<https://www.gameinformer.com/review/planet-zoo/planet-zoo-review-wearing-down-barriers>): review. Nov 2019, 7/10. Onboarding, UI and micromanagement criticism.
34. [Planet Zoo animals: feeding, breeding, and managing stress (PCGamesN)](<https://www.pcgamesn.com/planet-zoo/animals-feeding-breeding-stress>): article (guide). Nov 2019. Genetics traits, alpha males, keepers, stress feedback.
35. [Planet Zoo habitat: cleanliness, barriers, and animal welfare (PCGamesN)](<https://www.pcgamesn.com/planet-zoo/habitat-cleanliness-barriers-terrain>): article (guide). Nov 2019. Barrier grades, water status colours, terrain 'aim for green'.
36. [Planet Zoo management gameplay (PCGamesN)](<https://pcgamesn.com/planet-zoo/management-game-planet-zoo-gameplay>): article. Apr 2019. Education gauge, Zoopedia via research, Piers Jackson quotes.
37. [Planet Zoo 2 review (PC Gamer)](<https://www.pcgamer.com/games/sim/planet-zoo-2-review/>): review. Oct 2026, 60. Micromanagement, 'tangled' menus, dad jokes.
38. [New Planet Zoo tech lets you build a parkour paradise for Chimpanzees (PC Gamer)](<https://www.pcgamer.com/new-planet-zoo-tech-lets-you-build-a-parkour-paradise-for-chimpanzees>): article. Jun 2019. Partial read. Procedural chimp climbing detail from search snippet.
39. [Planet Zoo is using procedural animation... (GamesRadar)](<https://www.gamesradar.com/planet-zoo-is-using-procedural-animation-to-create-the-most-realistic-animals-we-have-ever-seen-in-a-video-game>): article. Headline and snippet only: procedural plus handcrafted animation, procedural breathing.
40. [OpenNaja cobra-tools](<https://github.com/OpenNaja/cobra-tools>): repo. Community Cobra-engine modding suite (GPL-3.0). File formats, Blender plugin.
41. [Planet Zoo Developer Journal: Weather (Frontier forums)](<https://forums.frontier.co.uk/threads/developer-journal-weather.518931>): dev-blog. 403. Snippet only: gradual biome-based weather, animal reactions.
42. [Warning: Hard limit for 6000 guests (Frontier forums)](<https://forums.frontier.co.uk/threads/warning-hard-limit-for-6000-guests-and-parks-are-smaller-than-planco1.629146>): forum. Snippet only. PC2 launch guest cap reports.
43. [Planet Zoo performance discussion (Steam Community)](<https://steamcommunity.com/app/703080/discussions/0/3463848715774781580>): forum. Snippets only. CPU-bound fps anecdotes at 6.5k-8k guests (anecdotal).
44. [Interview: Designing the audio for Planet Coaster (MCV)](<https://mcvuk.com/?p=27955>): interview. Snippet only. Stant and Planco.
45. [From kazoos to trash cans, how animal sounds are made in games (PC Gamer)](<https://www.pcgamer.com/how-animal-sounds-are-made-in-games>): article. Snippet only. PZ vocalisations mapped to emotional states.
46. [The Music of Planet Coaster 2: You, Me & Fluidity (SteamDB)](<https://steamdb.info/app/3299720>): database. Soundtrack DLC. Track-count detail from search snippets.
47. [Planet Coaster Dev Diary #5: The Guest Brain (video listing)](<https://gamesystemrequirements.com/video/planet-coaster-dev-diary-5-the-guest-brain-11048>): video. YouTube ID cuQh7IJCrs4 per a third-party listing. Not watched.
48. [Dev Diary #1: The Individual Experience (planetcoaster.com)](<https://planetcoaster.com/planet-coaster-1/news/pc/dev-diary-1-individual-experience>): official/video. 403. 'Living user interface' phrasing from search snippets.
49. [Planet Coaster 2: Parades DLC floats into the game next week (The Sixth Axis)](<https://www.thesixthaxis.com/2026/06/18/planet-coaster-2-parades-dlc-floats-into-the-game-next-week/>): article. Jun 2026. 2026 DLC and free-update cadence (snippet).
50. [Planet Coaster 2 spring roadmap (PC Gamer)](<https://www.pcgamer.com/games/strategy/planet-coaster-2s-spring-roadmap-splashes-down-with-round-bottomed-flumes-coming-in-march-and-buildable-restaurants-arriving-in-april>): article. 2025. Post-launch feature restoration (headline and snippet).
51. [Planet Coaster 2 Update 2 (PC Gamer)](<https://pcgamer.com/games/strategy/planet-coaster-2s-latest-update-adds-synchronised-rides-customisable-video-billboards-and-stops-guests-suffering-from-perpetual-panic>): article. Feb 2025. Perpetual-panic fix, synced rides (headline).
52. [Planet Zoo: Console Edition review (The Sixth Axis)](<https://www.thesixthaxis.com/2024/04/05/planet-zoo-console-edition-review>): review. Snippet only. Button prompts, overloaded Square button.
53. [Planet Zoo review (Gamereactor)](<https://embed.gamereactor.eu/planet-zoo-review/>): review. Snippet only. Tutorial scenarios, Nancy Jones, Bernie Goodwin.
54. [Is Planet Zoo 2 worth it? (GameBrief)](<https://www.gamebrief.net/blog/is-planet-zoo-2-worth-it-2026>): article. Oct 2026 snippet: Steam Mixed 61% at launch, crashes.
