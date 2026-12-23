# Parkitect

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Parkitect is a theme park building and management game for computers and consoles, made by Texel Raptor, a tiny indie team of about three core people using the Unity engine. It reached version 1.0 in 2018 after four and a half years and has sold about half a million copies. Players build rides, shops and paths, hire workers and keep guests happy. Its special idea is the park's 'backstage': shops need deliveries, workers carry boxes, and guests get less happy when they see staff areas, so players hide service paths behind trees, walls and hills. Decoration has a real job. A clean low-poly style with one shared colour palette, soft shadows and hundreds of tiny night lights looks charming yet runs on weak computers. The most useful lessons for our Hyderabad game: give beauty a purpose, with trees and parks that hide ugly service buildings and raise happiness, shown on a green-to-red map; make problems easy to read, with a list of what citizens think and a tap that jumps to the spot; and design for one-finger touch from day one, with a big undo button, because Parkitect's mouse-first controls struggled when moved to gamepads.

## At a glance

| | |
|---|---|
| Developer | Texel Raptor, a small indie studio based in Vancouver, Canada and Germany. The brief's 'Texel Raygun' is wrong: every source says Texel Raptor. Co-founders are Sebastian Mayer (programming and design, Germany) and Garret Randell (art and design, Vancouver). Music and sound came from Gordon McGladdery's Vancouver audio studio, A Shell in the Pit. BlitWorks ported and published the 2024 console versions (official blog; Wikipedia). |
| Released | Started March 2014 as a coaster-physics experiment in Unity. First screenshot posted on Reddit on 1 June 2014. Kickstarter ran 22 Aug to 21 Sep 2014. Pre-alpha builds went to backers and pre-orders (Wikipedia says Sept 2015; blog shows Pre-Alpha 4 on 30 Oct 2015). Steam Early Access opened 5 May 2016. Version 1.0 (campaign and tutorial) shipped 29 Nov 2018, about 4.5 years after the first prototype. Later releases: Taste of Adventure DLC (20 Nov 2019); Booms & Blooms DLC plus free v1.6 (2 Sep 2020); free 8-player co-op (8 Dec 2020); cross-platform multiplayer (Aug 2021); free content update (18 Apr 2024); consoles (3 Jul 2024); Dinos & Dynasties DLC (17 Sep 2025). By Nov 2025 it had almost 200 patches. |
| Platforms | PC: Windows, macOS and Linux (Steam and GOG; Epic also lists a Deluxe edition). Consoles since 3 Jul 2024: PS4, PS5, Xbox One and Xbox Series X\|S, sold as a 'Deluxe Edition' with the first two DLCs. Console versions have no mods, Workshop, scenario editor, custom images or music, or multiplayer. There is no Switch version: the devs call the game CPU-heavy and say 'the chances are very slim'. No mobile version. Minimum PC spec: Windows 7, 2.3 GHz i3, 4 GB RAM, Shader Model 3.0 / DX10 GPU, 2 GB disk. |
| Engine and tech | Unity (C#), upgraded over time: Unity 5 (2015), 5.2, then 5.4 in 2016 for GPU instancing and multithreaded rendering. In 2018 they switched from forward to deferred rendering, which made SSAO, screen-space reflections and decals cheap. Metal is the default on macOS. AI is built from Behaviour Trees (2014). Guest AI and pathfinding run on their own threads using custom code, because 'Unity... is making multithreading really difficult' (2018). Scenery line-of-sight is worked out on a background thread, and only for areas that changed. Almost every model shares one 256-colour palette texture, and a recolour shader gives 4 player colour slots. v1.6 (2020) reworked rendering to use newer GPU features, giving up to +50% in heavily decorated parks. Audio uses A Shell in the Pit's in-house Unity audio tool. Co-op multiplayer suffered desyncs, which hints at lockstep-style sync (not confirmed). Official Asset Editor is a Unity project on GitHub under GPL-3.0; mods ship through Steam Workshop and mod.io. |
| Team and development time | Three core people at Kickstarter time: one programmer, one artist, one composer/sound designer ('We're 3 developers, 2 from Vancouver and 1 from Germany', 2014). Tim Potze and Luuk Holleman ran the fan mod site Parkitect Nexus and were hired as contractors. They built official modding support and, over about 3 months, the line-of-sight scenery system. Patrick Wolschon (programmer) joined in 2019. Wikipedia also credits artists Gabby DaRienzo, Fabrice Magdanz and Julian Andino, plus a producer. Community members helped design the campaign scenarios. About 4.5 years to 1.0, about 2.5 of them in Early Access. Multiplayer took 6-9 months. Post-launch support has run 7+ years. The same core team has been working on their next game, Croakwood, since late 2020. |
| Business model | Premium, buy once. Steam base price US$29.99 (raised around the 1.0 launch; often 66% off in sales). Paid DLC, each shipped alongside a larger free update for everyone: Taste of Adventure $11.99 (2019; new 10-scenario campaign, themes, 8 rides), Booms & Blooms $7.99 (2020; fireworks/effects controller, rides), Dinos & Dynasties $5.99 (2025; 2 themes, 3 rides). Soundtrack DLC $7.99 (Dec 2018). Console Deluxe Edition US$29.99 / EUR24.99. No ads and no microtransactions. The devs say campaign progress 'coins cannot be bought with real money'. Funded by Kickstarter (goal 50,000, reported as CAD; raised about 63,730, with sources disagreeing on USD or CAD; about 2,000 backers mid-campaign; deliberately no stretch goals), then Early Access sales. Developer claim (Sept 2025): 'half a million copies sold across all platforms'. Third-party Steam estimates range widely, roughly 130k-870k copies. |

## Reception

A well-liked niche hit, seen as the modern heir to the classic sprite-era coaster tycoon games. Metacritic: 83 on PC, 68 on Xbox Series X|S. OpenCritic shows 82 (probably the Top Critic Average; the label was not visible). Destructoid gave 9/10 (Nov 2018). PC Gamer gave 77 (Dec 2018): 'pleasant to the point where it's almost a problem' but 'rather risk-averse'. Eurogamer rated it Recommended ('the finest theme park sim for years'). Rock Paper Shotgun did not score it; it was quoted as 'one of the most downright pleasant things I've played this year' and 'delightful and non-threatening'. VG247 called it 'the management sim I've been wanting for years'. Steam (Dec 2026): Very Positive, 94% of 4,798 English reviews, and 90% of the last 30 days. Console reviews (2024) were mixed, from 3/5 (TheXboxHub) to 8/10 (PlayStation Country), held back by controls. The common verdict: relaxing, good-looking and deeper than the old classics on logistics, but familiar in structure and rough in its UI.

**Praised**

- A faithful but modern successor to the 1990s isometric coaster tycoons, with strong nostalgia (the top Steam theme on Vaporlens; Destructoid, VG247).
- Building tools: 70+ ride types, detailed coaster track editing, terrain sculpting, custom facades built from basic shapes, and blueprints. PC Gamer: 'the coaster selection is particularly impressive'.
- Extra management depth: crates, depots, haulers, hidden employee paths and guest immersion. PC Gamer: it 'challenges you to think harder about the layout and upkeep of your park'.
- A clean, cohesive, charming low-poly look and a gentle pace that makes it easy to get absorbed.
- Runs well on modest and older hardware, partly thanks to the simple art and grid (players; Habrador's dev blog).
- Modding and sharing: about 30,000 Workshop items, scenario editor, landscape generator, sandbox, and official Build Challenge community events.
- 26-scenario campaign where each park has its own constraint, for example a long, narrow disused airfield.
- Free 8-player online co-op added two years after launch, and years of free updates alongside each paid DLC.

**Criticised**

- Derivative and risk-averse: 'The structure is the same as every other game of its ilk' and it 'never quite emerges from [RCT's] shadow' (PC Gamer).
- Stocking shops with haulers is 'a slow and tedious process'. The depot-and-tube network is efficient but 'much more expensive', and connecting tubes in 3D needs fiddly exact height matching (Habrador).
- UI friction: 'greyer than Britain in December', no Undo button, demolition is a two-step process, ride menus open in the middle of the screen on top of the ride, and paths only go in straight lines. Steam reviews still mention the missing undo/redo years later.
- Ratings feel like a black box: the scenery score jumps unpredictably, the game does not say why a ride is unpopular, and guests say they are broke even with cash machines nearby (Habrador).
- Weather barely matters (guests ride coasters in freezing weather, rain lasts about a day), and scenario goals feel repetitive ('keep guests happy').
- Performance drops in big parks (players cite 1,500+ guests), weak multi-core use, crashes in long sessions, and multiplayer desyncs at launch.
- Console port: 'a PC game with joypad support bolted on', coaster building 'an abject nightmare' with a d-pad, text 'simply tiny even on a large TV', plus save bugs and crashes.
- Smaller complaints: less RCT-style sound charm, music 'serviceable', DLC seen as essential or restrictive by some, a learning curve, and less terrain and graphics fidelity than Planet Coaster.

## Core loop and progression

Minute to minute, you lay grid paths (straight lines; drag-built, skipping and not charging for occupied tiles). You place flat rides, coasters (edit the track, test-run it, read a stats tooltip; community guides mention intensity and nausea stats), stalls, toilets, benches and bins, and set prices. You hire staff: janitors, mechanics, haulers, security against vandals, entertainers in costumes, and shopkeepers. You assign staff to zones, build staff rooms, and lay the supply chain (Deliveries building, then tubes, then depots, then hauler, then shop back door). You build employee-only paths and hide them with hedges, walls, terrain or custom facades. Then you read guest thoughts and fix what they complain about.

Within one session: scenario goals cover money, guest count and park rating; ride or shop profit; holding a goal at 100% for a set time (a countdown appears since v1.1); owning N land tiles; and optional goals such as a time challenge, 'no building while paused' or 'no blueprints'. Research teams unlock rides over time (progress shown as a filling vial; you can hire a second team). Marketing campaigns hand out free-entry, food or ride vouchers.

Over weeks: a 26-scenario campaign on a branching overworld map (Devlog 220, Nov 2018). Branches usually offer 2-3 scenarios, so a stuck player can switch. Winning earns 1 coin and finishing all optional goals earns a 2nd. Some points on the map need a coin count, and enough optional goals let you skip levels; together this works as a hard mode. A finished level can be replayed in sandbox with unlimited money, no goals, or extra rides. Taste of Adventure adds a 10-scenario campaign. Also: free sandbox, landscape generator, scenario editor, Workshop blueprints and parks, official Build Challenges (since 2017), and 8-player co-op (Dec 2020).

Difficulty and failure: light. The devs admitted in Oct 2017 that it was 'probably way too easy now to make a ton of money', and PC Gamer says reaching financial stability 'is not difficult'. Missing a time-challenge deadline may force a restart. Guests leave when needs go unmet (community guides).

What brings players back: creative building and decorating, sharing on Workshop, nostalgia, mods, and new free updates. Habrador recommends it for relaxing rather than challenge.

## Economy and simulation

Money in: guest spending at rides and shops. There is a park entry fee (implied by free-entry voucher campaigns) and ride prices can be set (Habrador mentions a free ride). Guests carry money and use cash machines. Money out: construction, land per tile (cost shown since v1.1), staff wages, research teams, marketing, maintenance, and stock.

Stock and trash flow (Devlogs 110-111, Aug 2016): shops consume crates. Crates leave the Deliveries building through pneumatic tubes or conveyors. Tubes are built like paths, take a full tile, and cost more underground. They reach a depot that the player assigns to specific shops. A hauler carries the last stretch, using shop back doors even when the route is longer. Trash goes from bins to janitors to a depot or trash chute, then is 'pumped' back to Deliveries. The devs cite Disney's AVAC vacuum trash system and admit goods tubes are a 'small liberty' kept for gameplay. Staff gain experience as they work (faster, tire more slowly) and train faster in a Staff Training Room (Nov 2017). Tired staff need a staff room. Since July 2018, guests who see staff resting on a public bench get a negative thought.

Under the hood, guests and staff are individual agents. Staff tasks go to the nearest free employee first, widening the search radius over time. If a target is unreachable, the task passes to someone else with a cooldown, 'because calculating paths requires relatively much time'. If the path disappears while carrying a crate, the worker returns it. If no storage is reachable, the crate is dropped for later pickup. If the shop is deleted, the task is cancelled (July 2014).

Guests: from Devlog 166 (Oct 2017), an Immersion stat set by their surroundings controls how fast happiness drops. It falls when they see haulers with crates, employee paths, staff rooms, depots or resting staff. Line-of-sight is calculated in 3D for every decoration piece from path tiles. Rides get a scenery rating, and track buried in rock scores lower. Covered rides keep running in rain, and guests close umbrellas on covered paths. Guests rate the scenery when leaving; that feeds the park rating, which sets how many guests come. There is 'no guest cap': better parks simply attract more.

Ride choice was retuned several times (Oct 2017). Guests holding a park map head straight for an attraction, food, cash machine or toilet. When choosing transport rides, guests weigh average station wait, ride time, and fee against distance (2015). Needs (from community guides, not official): hunger, thirst, toilet, tiredness (rises in long queues), nausea (vomiting; first-aid rooms; can vomit into bins since 2018), and happiness. Vandals kick over bins and benches.

Performance: 'Improving guest performance has been a constant task nearly every month.' Pathfinding moved to its own thread (2018). At x3 speed the guest AI runs 3 times as often, so 3,000 guests at x3 cost about the same as 9,000 at x1. A stress test ran 8,000 guests (about 1,500 on screen) at 65 FPS; the dev thought 2,000-2,500 realistic for a demo park.

Making the simulation readable:
- A thoughts overview where clicking an entry places markers where those thoughts happened.
- A per-guest activity log overlay.
- Legends on every overlay: scenery green-red (colour-blind mode added in 2021), rain protection, zones drawn as decals.
- Guest visualisers that highlight good and bad influences (v1.5).
- A Park Ratings tab (v1.2: ratings 'could previously only be found by hovering').
- Ride stats tooltip after a test run.
- Attraction list sortable by queue time (2024).
- Finance screen drawn as category bars with a last-month marker.

## Characters and agents

How they are designed:
- Guests are small, stylised low-poly people.
- In 2014 the artist replaced 'stick figures wearing different coloured shirts' (one rig, random haircut and shirt colour) with modular body parts stitched together at spawn. Clothing sets mix without re-rigging, giving varied skins, outfits, hair and colours, plus 'some facial expression'. Female guests came later. Winter hats arrived in v1.2. Guests carry umbrellas in rain.
- Personality comes from small behaviours: the programmer gave guests 'the ability to curiously look around and blink'.
- Names come from US Census name lists, weighted by frequency. The name seeds both looks and behaviour: '"John Smith" will always look and behave the same... I like the thought that these people are all unique somehow' (Feb 2015).
- Inner life shows through thoughts such as 'The scenery here is amazing!' (scenery thoughts roughly every 10 minutes, per a community guide), opinions, complaints about long queues, nausea and vomiting. Backers asked for vomit footprints and got them.
- Vandals visibly kick over bins and benches.
- Staff have distinct outfits and jobs: janitors with a sweeping animation, workmen given their own outfit in 2015, mechanics, haulers whose crates are the visible sign of 'backstage', security, shopkeepers, and entertainers with costumes (a raptor entertainer was modelled on a livestream; two more costumes came in 2024). The player can pick up an employee and drop them where needed.
- Fun extra: a 2016 Twitch integration let stream viewers spawn and follow their own guest.
- Voices: the first guest voice alone had 138 clips. By Oct 2015 there were about 1,700 clips from 13+ recorded voices; guests were asked to shout into the composer's booth.

How they are built:
- 3D models in Unity with a skeleton rig redesigned in 2014 so guests are 'easier... to animate', and keyframed animations (guest set replaced Nov 2014).
- The modular guests were 'more efficient, so more can appear on screen at once'.
- Later: GPU instancing (2016), extra work on off-screen guests, an LOD distance setting (2018), and multithreaded AI and pathfinding (2018).
- Scale: about 1,500 on screen out of 8,000 in a stress test at 65 FPS.
- A 2016 devlog fix reduced guests 'walking in circles on wide paths', described as 'a good tradeoff between an ideal solution and being performance friendly'.

Feedback to the player:
- Thoughts lists with location markers, guest windows (since v1.2 showing attractions visited and products bought), and activity logs.
- Visible states: vomit, umbrellas, vandalism, staff carrying crates or resting.
- Immersion and park ratings.

## Art and visuals

Style: clean, mostly flat-coloured low poly on a tile grid with a near-isometric camera. It was originally orthographic; in 2018 it got 'a bit more perspective'. Rotation and zoom are free but tilt is fixed (forum report). Its charm comes from cohesion: nearly every model is UV-mapped onto one shared 256-colour palette texture. A face only has to sit inside a palette square, and one texture means the GPU can batch. Four special palette pixels (red, green, blue, indigo) are player-recolourable slots (max 4 per object). Materials come in a few fixed variants (Diffuse or Specular, each also in transparent and night-glowing versions). The devs later said Parkitect 'was mostly using flat colors which made recoloring easy'.

Building variety: modular wall, roof and window sets; free decoration placement that snaps to grid centres and corners; players build custom facades from basic shapes; blueprints; themes (fantasy, adventure, candyland, Jurassic, classical); recolouring and resizing of older items (2024). A limitation the devs admitted later: doors and windows were baked into wall pieces, so each wall style needed special variants.

The 'Visuals Update' (Mar-Apr 2018, Beta 5):
- Deferred renderer.
- SSAO, which 'works very well with Parkitects clean art style' and is 'nearly free'.
- Screen-space reflections.
- Overhauled lighting and colour balance.
- A subtle tilt-shift by default for a miniature look, stronger for screenshots.
- Decals that project zone borders onto 3D terrain exactly, and vomit that stays visible on stairs.
- Lights: an internal tool to place and animate them. Over 6,000 animated lights with 'hundreds of tiny lights' per flat ride, lit at night and during rain ('parks no longer look dull in the rain').
- A night-mode toggle (2018), then an automatic day/night cycle (v1.6, Sep 2020).
- Fireworks shows synced to rides through an Effect Controller (2020).
- A 4K whole-park screenshot tool (F11).

Juice: trees sway gently in the wind, and paths, items and trees animate into place when built (2014). Build previews became opaque with shadows so height is readable (2018). Blocked builds highlight the colliding objects (2021). Flowing water got its own look, and water colour is adjustable. On the campaign map, a finished level's trophy building 'slams onto the map with a shockwave that pushes away the clouds'.

Staying fast: instancing ('tens or even hundreds of thousands of objects' in big parks), an LOD distance setting, a 30 FPS cap for laptops, cheaper scenery hiding during rain and night, flat-ride light animation moved to the GPU, and the v1.6 rendering rework. The devs later called building and submitting render instructions 'one of the biggest performance costs for Parkitect'.

## UI, UX and controls

PC controls are mouse and keyboard, with hotkeys and toolbar build menus.

Build-tool details worth copying:
- Drag-building highlights occupied tiles in red, skips them and does not charge for them (2014).
- Bounding boxes define the space each object needs.
- Snapping covers grid centres and corners at the same time, removing a toggle 'new players often missed'.
- Opaque previews with shadows.
- Colliding objects highlighted when a build is blocked.
- Track pieces auto-snap when the height difference is small (v1.2, to help newcomers reconnect a track).
- The track builder remembers a deleted segment's settings, and a block-section view shows safe stopping sections.
- Quick deletion: right-click and drag deletes only objects of the same type.
- Signs control where guests or staff may walk.

Information design:
- Finances as category bars with a small arrow for last month, in a green zone if spending is lower and a red zone if higher, and expandable details ('less overwhelming than a big table of numbers', 2015).
- A thoughts overview with click-to-mark locations, plus filters.
- A per-guest activity log; the fix for overlapping log boxes was the simplest option, which 'worked the best'.
- Overlays with legends (scenery, rain protection, zones, staff zones) and guest visualisers.
- Guest, ride and shop windows auto-close when another opens unless pinned ('reduce windows cluttering up the view', v1.2).
- Park Ratings tab, research shown as a filling vial, goal countdowns and progress numbers, an ongoing-events list showing ad campaigns, and an attraction list sortable by average queue time.
- 14 languages, using a translation system with no cryptic keys built early (2015).
- Larger UI-scale option (v1.2).

Onboarding: a tutorial only arrived at 1.0. A 2024 review says it 'doesn't even show you how to connect your track back to the beginning' and never mentions blueprints.

Main complaints: grey UI, no undo, two-step demolition, ride menus in the middle of the screen covering the ride, straight-line paths only, and clunky hotkeys and camera.

Touch, mobile and gamepad: there is no touch version. For consoles the devs said 'the PC version has clearly not been designed with gamepad controls in mind', so controls and UI needed big rework by the porting studio. Even so, reviewers found coaster building on a d-pad 'an abject nightmare' and text 'tiny even on a large TV'. The console controls cannot come back to PC because the two versions are 'separate programs built by different teams'.

## Audio

Music: by A Shell in the Pit (Vancouver), with a mix of 'active' energetic tracks, 'really calm ones' and spooky ambient tracks (Oct 2015 devlogs). Carnival flavour comes from recordings of a 1924 Wurlitzer band organ (Jan 2016). Rides have selectable music (3 more options in v1.2). PC players can add speakers that play custom music, and the Effect Controller triggers custom sound effects synced to fireworks and rides (2020). The soundtrack was sold as DLC (25 Dec 2018, US$7.99). Players call the music pleasant or 'serviceable but unremarkable', and some miss the older classics' sound charm (Vaporlens, minor theme).

Sound effects: in 2016 the team field-recorded at Vancouver's Playland amusement park, capturing 'mechanical, engine, and rattling sounds' while avoiding people and music. They cut the recordings into loops and layers. Each coaster uses five speed loops, including a lift-climb loop, edited to 'loop seamlessly so it can work for any coaster you build'. Crowd noise is recorded and layered on its own. About 200 sound files were added for decoration items (Jan 2016).

Voices: about 1,700 guest voice clips by Oct 2015.

Adaptive and technical: a studio interview says the near-orthographic camera 'introduces really weird attenuation issues'. The top of a tall tower can be about 100 m from a merry-go-round in the game world yet only a few pixels apart on screen. Unity had 'no native solution' for years, until the studio fixed it in its in-house Unity audio tool. The lesson: base volume on distance on screen, not distance in the 3D world.

## How it was made

Origin: a coaster-physics test in Unity (March 2014). The first gif was just 'lots of boxes placed along a curve'. A Reddit screenshot drew interest, and the artist joined through a Twitter call for artists.

Kickstarter (Aug 2014) had deliberately no stretch goals. The artist said stretch goals 'tended to do more harm than good to the developer', and extra money went into polish instead, to avoid overscoping.

Working style:
- Radical transparency: weekly devlogs from July 2014 (221+ 'Devlog Updates' by Nov 2018).
- Monthly alpha builds, where a feature ships only if complete: 'either the whole system is complete or the entire feature needs to get delayed'.
- Monthly Twitch art streams with YouTube timelapses, including streams where viewers picked which ride to build.
- Sandbox first; campaign and tutorial last (at 1.0).

Tools:
- An in-game ride-stats overview that replaced an external spreadsheet for balancing (2014).
- A bounding-box tool and a light-placement/animation tool.
- Custom Unity editors and Asset Store packages ('lets us work really quickly').
- Behaviour Trees for AI.
- A content pipeline 'to build things and get them into the game as fast as possible'.
- Coaster types share most of their code, needing 'only some parameter tweaks'.

Community: fan modders running Parkitect Nexus became contractors, built official mod support and spent about 3 months on the line-of-sight system. Community builders made campaign scenarios. Backer ideas went in. Influencer coverage helped. The 7-year retrospective says player input 'shaped the direction of Parkitect far more than we had expected'.

Talks: on 5 Dec 2018 the two co-founders appeared on GDC's Twitch channel to discuss their design philosophy, why management sims work 'despite being hard to play', and advice for indies in niche genres. I only read Game Developer's summary, not the video.

Post-launch: almost 200 patches, each paid DLC paired with a free update, multiplayer in 6-9 months, and the console port outsourced to BlitWorks.

What they would change, from later Croakwood devlogs (2024-2026):
- Doors and windows baked into wall pieces caused too many asset variants; Croakwood cuts holes with shaders.
- Submitting render instructions was the biggest cost; Croakwood uses custom GPU-driven indirect rendering (about 30 to 58 FPS on an M1 Mac mini).
- Croakwood replaced SSAO with voxel AO.
- Think about 'setting and art from the beginning'.
- Management games 'don't really feel fun to play for years', and 'committing to a multi-year big game project based on a tiny prototype is hard'.

Modding:
- Official Asset Editor (Unity project, GPL-3.0): models are UV-mapped to the 256-colour palette, material names must match the built-in ones, and FBX needs scale 100 so 1 unit = 1 tile.
- Mods can include lights, custom trains and custom image signs saved in savegames.
- About 30,000 Workshop items; mod.io for other stores.
- C# code mods via community tooling (dnSpy/BepInEx/Harmony, per community docs).

## Standout techniques

### Backstage vs. frontstage: needed-but-ugly infrastructure hurts guests who can see it, so scenery has a management job ('Maintaining the Illusion', in the Kickstarter pitch; line-of-sight system 2017).

- **Why it works:** It ties beauty to function. Every hedge, wall, hill or facade solves a problem, which turns decorating from a cosmetic chore into a spatial puzzle. It adds depth without new menus: Immersion speeds up or slows down happiness decay. Critics singled out the hidden employee paths as what sets the game apart from the classics.
- **How we could adapt it:** Make service buildings (garbage transfer point, bus depot, water tank, electrical substation, wholesale market yard) lower nearby happiness and land value unless trees, walls or parks screen them from homes. Run it on the 2D tile grid with a cheap check (radius minus screening tiles, or a few tile-line samples), and recompute only dirty tiles when something is built. Show a green-to-red 'pleasantness' overlay with a legend and a colour-blind-safe palette. Offer a cheap 'service lane' tile that trucks prefer and residents don't mind.

### Visible, physical logistics with graceful agent failure handling (staff AI, July 2014).

- **Why it works:** Goods carried on screen make the world feel alive and give road layout a reason. The failure rules stop agents getting stuck and stop CPU spikes from repeated pathfinding: nearest worker first with a widening radius, reassign with a cooldown when unreachable, return the crate if the path vanishes, cancel if the shop is deleted.
- **How we could adapt it:** A few cute cargo three-wheelers or hand-carts take goods from a market yard to shops. If a road is bulldozed they turn back, and the job re-queues with a cooldown. Keep it automatic, with no manual zoning: Parkitect's hauler micro was called 'slow and tedious'. Make distance a soft modifier on shop income, and let a second yard shorten trips.

### A readability package: aggregated thoughts with click-to-locate markers, legends on every overlay, a ratings tab instead of hover-only info, and finance bars with a last-month marker.

- **Why it works:** It boils thousands of agent states into a short ranked list and takes you straight to the problem. The devs kept moving hidden info into plain view (v1.2 ratings tab; v1.5 visualisers for good and bad influences). Where they didn't, critics complained: unpredictable scenery scores, unexplained unpopular rides.
- **How we could adapt it:** A 'City voices' bottom sheet listing the top 5 citizen joys and complaints with counts; tapping one flies the camera to pins on the map. Every overlay (traffic, pleasantness, service coverage) gets a 3-step legend. A one-line 'why?' on every building, such as 'Few customers: no bus stop within 4 tiles'. A money panel of category bars with a small last-month tick, tap to expand.

### Name-seeded modular characters with tiny idle behaviours (2014-2015).

- **Why it works:** Bodies stitched from interchangeable parts give lots of variety from few assets. Seeding looks and traits from the name makes each person consistent and 'unique somehow', and saves only need the seed. Looking around and blinking make crowds feel alive at low cost.
- **How we could adapt it:** Paper-doll 2D sprites in Phaser: body, skin tone, outfit (kurta, saree, salwar, school uniform, office lanyard, helmet) and accessory (umbrella, tiffin box), picked by hashing a generated name made from common first and last names (random combinations, never real people). Add idle tweens (bob, head turn). Tapping a citizen shows name, home, job and latest thought.

### A cohesive look from one shared palette, plus cheap global lighting and lots of tiny lights.

- **Why it works:** One palette texture guarantees colour harmony, makes recolouring trivial (4 slots) and batches well on the GPU. SSAO, subtle tilt-shift and thousands of small animated lights add depth, a 'miniature' feel and night-time magic. The game looks lovely without realism and runs on an i3 with integrated graphics.
- **How we could adapt it:** Pick a 32-64 colour Hyderabad palette (sandstone and lime-plaster beiges, bougainvillea pink, neem green, auto-rickshaw yellow-green, lake blue) and draw every sprite or code-drawn shape from it. Bake soft contact shadows and ambient occlusion into building sprites. Add a dusk/night tint with additive glow sprites (windows, street lamps, festival string lights) from one atlas. Use per-layer Phaser tints for recolourable roofs and walls. Offer an optional top/bottom gradient or blur for a miniature feel, switched off on low-end phones.

### An overworld campaign revealed under clouds, with branching 2-3 choices, coins for wins and optional goals, and trophy buildings that 'slam onto the map with a shockwave' (Devlog 220).

- **Why it works:** Progress is visible and celebratory. Branches prevent hard blocks, optional goals give a hard mode and level skips, and replaying in sandbox afterwards rewards mastery.
- **How we could adapt it:** When we add goals, show a stylised map of our own city regions where finishing a neighbourhood challenge drops a miniature of a real public landmark with a squash-and-stretch bounce, a dust ring, clouds parting and a short jingle. Optional goals earn extra stamps that unlock skips or cosmetics. Every finished area opens as a sandbox. All art, names and rewards must be our own.

### Real-world sound cut into seamless layered loops, with volume based on screen distance (A Shell in the Pit).

- **Why it works:** Field recordings feel authentic. Five speed loops per coaster fit any player-made layout, and about 1,700 voice clips avoid repetition. Using screen distance fixes the problem that a 3D-world distance can be large while the sources sit only a few pixels apart on an isometric camera.
- **How we could adapt it:** Build zone ambience loops from CC0 or self-recorded sounds: traffic hum, chai-stall clinks, market chatter, birds, a distant train. Set volume by on-screen distance from the viewport centre and zoom, and crossfade 2-3 layers as the camera moves. Give citizens many short, randomly pitched 'gibberish' blips instead of words.

### Treat performance as a standing monthly task with a fixed benchmark ('a constant task nearly every month').

- **Why it works:** Agent sims slowly get heavier. Parkitect kept them playable with instancing, AI and pathfinding threads, background-only visibility recompute for changed areas, task cooldowns, an LOD setting and a 30 FPS option. Big-park slowdown is still its most common technical complaint.
- **How we could adapt it:** Run the simulation in a Web Worker on a fixed tick and recompute only dirty tiles. Keep population statistical and animate a capped sample of walkers and vehicles. Cache static map layers to textures. Remember that faster game speeds multiply AI cost. Add a 30 FPS battery mode. Each month, test a saved benchmark city on a cheap Android phone.

## Pitfalls to avoid

- Turning logistics into chores: manual hauler zones and depot assignment were called 'slow and tedious'. Keep supply chains automatic and visual, with upgrades rather than micromanagement.
- Missing undo, two-step demolition, panels that open on top of the thing being edited, and a dull grey UI. Critics flagged these in 2018 and players still do. On a phone, undo and non-covering panels are even more important.
- Black-box ratings: the line-of-sight scenery score felt unpredictable, and the game never said why a ride was unpopular. Every number we show needs a readable 'why'.
- Systems with no consequence: weather (short rain, guests riding in freezing temperatures) added little. If we add monsoon or heat, it must change decisions (flooded low roads, umbrella and chai demand), or leave it out.
- Designing for one input and porting later: the mouse-first UI became 'a PC game with joypad support bolted on', with 'tiny' text even on a TV. Design for one-finger touch and large text from the start.
- Separate codebases per platform: console controls could never come back to PC because they were 'separate programs built by different teams'. Keep one web codebase for browser, Android and iPhone.
- Heavy agent simulation is CPU-bound: FPS drops past about 1,500 guests, and 'CPU-heavy' ruled out Switch. Cheap Android phones are far weaker, so budget agents early.
- Multiplayer cost 6-9 months and shipped with desyncs, especially when joining mid-game. Don't plan multiplayer for a one-person hobby project.
- Feeling derivative: it 'never quite emerges from [RCT's] shadow'. Our hook has to be Hyderabad's identity and our own mechanics, not genre familiarity.
- Long road and slow fun: 4.5 years to 1.0, and the devs say management games 'don't really feel fun to play for years'. Play-test the core loop early and ship small vertical slices.
- Modular-kit mistakes: baking doors and windows into wall pieces forced special pieces for every style. Design building kits as a base plus overlay parts.
- 3D utility networks that need exact height matching (tubes) were fiddly. Keep utilities on one layer.
- Tutorial gaps (never taught closing a coaster loop or using blueprints). Teach the one action every new player must do.

## Lessons for our game

- Give 'nicer' a gameplay job. Compute a per-tile pleasantness score: trees, parks, water and landmarks add; eyesores like dumps, depots and substations subtract unless screened. It raises happiness and land value. Show it as a green-to-red overlay with a legend, and recompute only changed tiles.
- Build a front-of-house and back-of-house city. Ugly-but-necessary services must be screened with greenery or walls, and a cheap 'service lane' tile lets delivery vehicles avoid residential streets. This is a spatial puzzle that also makes the city look better.
- Show life with a few representatives, not thousands of agents. Keep the economy statistical, and put a capped number of seeded citizens and delivery vehicles on screen walking real routes. When a road disappears they turn back, and jobs re-queue with a cooldown so nothing gets stuck.
- Seed citizens from a generated name so the same seed always gives the same look and job. Use paper-doll layers (skin, outfit, accessory) and tiny idle tweens. Tapping a person shows name, home, job and latest thought; saves store only the seed.
- Ship the readability tools in the first polish pass:
- a 'City voices' list with tap-to-locate pins
- a legend on every overlay
- a ratings tab, not hover-only info
- money shown as category bars with a last-month tick
- a one-line 'why?' on every building
- Touch-first build UX:
- tap to select; drag to paint roads and zones, skipping occupied tiles without charging
- show a fully opaque ghost with a shadow, red blocked tiles and the price before confirming
- a big Undo button
- one bottom sheet open at a time (pin to keep)
- auto-pan so a panel never covers the selected tile
- a UI-scale setting
- Art recipe for 'more realistic and nicer but cute':
- one fixed palette
- baked soft contact shadows and ambient occlusion on every sprite
- one consistent light direction
- constant small motion (swaying trees, blinking signs, steam from chai stalls)
- a dusk/night tint with additive glow lights
- optional miniature-style gradient
- free CC0 isometric packs (for example Kenney's) as a starting base, recoloured to our palette
- Add juice to milestones: unlocking a landmark should land with squash-and-stretch, a dust ring, clouds parting and a short jingle. Later, a revealed city map with branching neighbourhood challenges and optional goals can give long-term goals without any fail state.
- Performance budget for cheap phones:
- simulation in a Web Worker with a fixed tick
- dirty-tile recompute
- capped animated sprites
- cached static layers
- a 30 FPS battery mode
- a saved benchmark city tested monthly on a low-end Android device
Remember 3x game speed means about 3x the AI work.
- Process lessons from a three-person team that shipped: weekly short devlogs or play-test notes, features merged only when complete, no scope creep, and an in-game debug panel for economy stats (they replaced a spreadsheet with one). Audio: layered loops, volume by screen distance, many short varied voice blips, and only CC0 or self-made sounds.

## Confidence and gaps

High confidence: identity, timeline, prices, reception numbers, and the core design facts. Most claims come straight from Texel Raptor's own devlogs, store pages and press releases (dates noted inline). Correction to the brief: the studio is 'Texel Raptor', not 'Texel Raygun'.

Not confirmed or not found:
1) The official game wiki was blocked (Fandom returned 402, wiki.gg 401, a mirror needed bot verification). So the full guest needs list (hunger, thirst, toilet, tiredness, nausea), the full staff roster, ride rating names beyond intensity/nausea, the price model (entry fee implied by vouchers; ride prices from one blog) and wage figures rest on community guides and search snippets.
2) Steam Community guides were rate-limited (429). Destructoid, Niche Gamer, ModDB/mod.io and Kickstarter pages returned 403. The Destructoid 9/10 score comes via Wikipedia, OpenCritic and GOG.
3) The shared web-search budget ran out partway through, so I could not search YouTube. I did not watch the Dec 2018 GDC Twitch interview, timelapses or art streams; I only read Game Developer's summary. A Rock Paper Shotgun review page was never located.
4) Multiplayer sync method: desync patterns suggest lockstep, but the devs never said so.
5) Guest animation tech (skinned meshes vs baked), exact LOD rules, and the exact visibility algorithm (raycasts vs sampling) are not documented.
6) Kickstarter total currency (USD vs CAD) and the start date of backer pre-alphas (2014 vs 2015) conflict between sources.
7) The OpenCritic 82 / 50% labels were not visible on the page.
8) Sales: only the devs' 'half a million copies across all platforms' (Sept 2025); third-party revenue estimates vary widely and are not reliable.
9) Whether the automatic day/night cycle (v1.6) applies in all modes is unclear.
10) Vaporlens theme weights are automated aggregation, so treat them as indicative only.

Process note: three early search queries included the public names of the game's credited developers, against the brief's privacy rule. No private data was involved, and later queries avoided names.

## Sources

1. [Seven years of Parkitect (7th-anniversary retrospective, Nov 2025)](<https://www.texelraptor.com/blog/seven-years-of-parkitect>): dev-blog. Timeline, team roles, Nexus contractors, ~200 patches, ~30k mods, multiplayer took 6-9 months
2. [Parkitect - Wikipedia](<https://en.wikipedia.org/wiki/Parkitect>): wiki. Credits, release dates, consoles 2024, Metacritic 83 PC / 68 Xbox, Kickstarter total
3. [Steam store page (Parkitect, app 453090), INR and US views, Dec 2026](<https://store.steampowered.com/app/453090/Parkitect/?cc=us>): official. US$29.99 price, DLC prices, 70+ ride types, 26 scenarios, 94% of 4,798 reviews, min specs, 14 languages
4. [Watch: Parkitect's developers explain the design of their theme park sim (Game Developer, Dec 2018)](<https://gamedeveloper.com/design/watch-i-parkitect-s-i-developers-explain-the-design-of-their-theme-park-sim>): talk. Summary of a GDC Twitch interview; only the article was read, not the video
5. [Sit team behind Parkitect, finally a proper theme park simulator (GamingTrend interview, Sept 2014)](<https://gamingtrend.com/interviews/sit-team-behind-parkitect-finally-proper-theme-park-simulator>): interview. Behind-the-scenes focus, Settlers influence, no stretch goals, Unity pipeline
6. [Texel Raptor discusses amusement park sim Parkitect (Cliqist, Sept 2014)](<https://cliqist.com/2014/09/18/texel-raptor-discusses-amusement-park-sim-parkitect/>): interview. 3-person team, views on stretch goals, transparency through weekly devlogs
7. [Texel Raptor blog, Updates 1-3 (July 2014)](<https://www.texelraptor.com/blog/page:63/tag:Parkitect>): dev-blog. Behaviour Trees, staff task failure handling, drag-build red tiles, ride stats tool
8. [Parkitect Updates 14-17 (Oct-Nov 2014)](<https://www.texelraptor.com/blog/page:59/tag:Parkitect>): dev-blog. Modular guest bodies stitched at spawn, new rig, clothing variety
9. [Parkitect Update 15](<https://www.texelraptor.com/blog/update-15>): dev-blog. Guests look around and blink; aim to move beyond stick figures
10. [Parkitect Updates 32-34 (Feb 2015)](<https://www.texelraptor.com/blog/page:60>): dev-blog. Overview of finance UI, activity log, translation system, raptor entertainer
11. [Parkitect Update 32](<https://www.texelraptor.com/blog/update-32>): dev-blog. Finance screen as category bars with last-month arrow
12. [Parkitect Update 33](<https://www.texelraptor.com/blog/update-33>): dev-blog. Guest activity log overlay; how guests choose transport routes
13. [Parkitect Update 34](<https://www.texelraptor.com/blog/update-34>): dev-blog. Census names seed appearance and behaviour; simplest fix for overlapping text boxes
14. [Parkitect Updates 66-69 (Oct 2015)](<https://www.texelraptor.com/blog/page:45/tag:Parkitect>): dev-blog. ~1,700 voice clips, music tracks, staff outfits
15. [Parkitect Updates 77-80 (Dec 2015-Jan 2016)](<https://www.texelraptor.com/blog/page:48>): dev-blog. Twitch guest spawning, Wurlitzer band organ, ~200 deco sound files
16. [Devlog Update 80](<https://www.texelraptor.com/blog/devlog-update-80>): dev-blog. Fix for guests walking in circles on wide paths, traded against performance
17. [Devlog Update 85](<https://www.texelraptor.com/blog/devlog-update-85>): dev-blog. Staff Room introduced; first dark ride
18. [Devlog Update 105](<https://www.texelraptor.com/blog/devlog-update-105>): dev-blog. Field recording at Playland; five speed loops per coaster
19. [Devlog Update 106](<https://www.texelraptor.com/blog/devlog-update-106>): dev-blog. Unity 5.4 instancing; parks with tens to hundreds of thousands of objects
20. [Devlog Update 110](<https://www.texelraptor.com/blog/devlog-update-110>): dev-blog. Deliveries building, tubes, depots, trash flow, design reasoning
21. [Devlog Update 111](<https://www.texelraptor.com/blog/devlog-update-111>): dev-blog. Crates to depots, staff use shop back doors
22. [Devlog Update 164 + Alpha 18](<https://www.texelraptor.com/blog/devlog-update-164-alpha-18>): dev-blog. Ride-choice tuning; 'way too easy' to make money
23. [Devlog Update 165](<https://www.texelraptor.com/blog/devlog-update-165>): dev-blog. Line-of-sight scenery rating; utility infrastructure penalised; green/red overlay
24. [Devlog Updates 166-169 (Oct-Nov 2017)](<https://www.texelraptor.com/blog/page:19/tag:Parkitect>): dev-blog. Immersion stat, park rating link, background-thread visibility, thoughts markers, staff XP
25. [Devlog 185 Visuals Update 1/3 and Beta 4](<https://www.texelraptor.com/blog/page:15/tag:Parkitect>): dev-blog. Deferred renderer, SSAO, more perspective, tilt-shift, LOD setting
26. [Devlog 186 Visuals Update 2/3](<https://www.texelraptor.com/blog/devlog-update-186-visuals-update-23>): dev-blog. Decals for zone borders, rain-protection overlay, legends on overlays
27. [Devlog 187 Visuals Update 3/3](<https://www.texelraptor.com/blog/devlog-update-187-visuals-update-33>): dev-blog. 6,000+ animated lights, night mode, light tool
28. [Devlog Update 188 + Beta 5](<https://www.texelraptor.com/blog/devlog-update-188-beta-5>): dev-blog. Visuals overhaul changelog: night, lights in rain, SSR, screenshot tool
29. [Devlog Updates 186-189 listing](<https://www.texelraptor.com/blog/page:14/tag:Parkitect>): dev-blog. Dates and +25% performance in Beta 5
30. [Devlog Update 194](<http://www.texelraptor.com/blog/devlog-update-194>): dev-blog. Unity multithreading pain; 8,000-guest stress test, ~1,500 on screen at 65 FPS
31. [Devlog Update 195](<https://www.texelraptor.com/blog/devlog-update-195>): dev-blog. Pathfinding thread, x3 speed costs, no guest cap, test hardware
32. [Devlog Update 204](<https://www.texelraptor.com/blog/devlog-update-204>): dev-blog. Guests lose immersion seeing staff resting; vomiting into bins
33. [Devlog 210/211 (Sept 2018)](<https://www.texelraptor.com/blog/page:8/tag:Parkitect>): dev-blog. Opaque previews with shadows, snapping to centres and corners, enclosed-space scenery fix, 30 FPS option
34. [Devlog Update 220 (campaign map)](<https://www.texelraptor.com/blog/devlog-update-220>): dev-blog. Overworld, clouds, coins, branching, trophy slam
35. [Release / Version 1.1 / Version 1.2 posts](<https://www.texelraptor.com/blog/page:5/tag:Parkitect>): dev-blog. Post-launch UX fixes: ratings tab, pinned windows, track snapping, research vial
36. [Taste of Adventure and v1.5 posts](<https://www.texelraptor.com/blog/page:9>): dev-blog. Guest visualisers, new goal types, marketing vouchers, ride stats tooltip
37. [Announcing Taste of Adventure](<https://www.texelraptor.com/blog/announcing-the-parkitect-taste-of-adventure-update>): dev-blog. 10-scenario DLC campaign, rides, free update features
38. [Announcing Booms & Blooms](<https://www.texelraptor.com/blog/announcing-the-parkitect-booms-blooms-update>): dev-blog. Effect Controller fireworks, rendering rework, $7.99
39. [Parkitect free content update (Apr 2024)](<https://www.texelraptor.com/blog/parkitect-free-content-update>): dev-blog. Recolouring old items, entertainer costumes, queue-time sorting
40. [Parkitect is coming to consoles on July 3rd](<https://www.texelraptor.com/blog/parkitect-is-coming-to-consoles-on-july-3rd>): dev-blog. BlitWorks port, gamepad rework, missing features, separate codebases
41. [GOG Parkitect changelog page 4](<https://www.gog.com/forum/parkitect/changelog/page4>): official. Multiplayer notes, v1.6 automatic day/night and +50% performance, colour-blind deco view
42. [Dinos & Dynasties press release (Sept 2025)](<https://www.gamespress.com/Parkitect-Announces-and-Releases-New-DLC-Dinos-Dynasties>): official. Half a million copies sold; ~30,000 mods; $5.99
43. [Croakwood Devlog #12 - A Tale Of Optimization (Aug 2026)](<https://www.texelraptor.com/blog/croakwood-devlog-12-a-tale-of-optimization>): dev-blog. Render submission was Parkitect's biggest cost; indirect rendering
44. [Croakwood devlogs #5-#7 (blog page 4)](<https://www.texelraptor.com/blog/page:4>): dev-blog. Comparisons: Parkitect flat colours, doors baked into walls, SSAO, water
45. [The road to our second game, parts 1-2](<https://www.texelraptor.com/blog/page:7>): dev-blog. Prototype lessons: art and setting early, logistics hard to design
46. [The road to our second game, part 3 + Croakwood Devlog #1](<https://www.texelraptor.com/blog/page:5/tag:Croakwood>): dev-blog. 'Management games don't feel fun for years'; decoration affecting gameplay
47. [Parkitect Mod Community docs - Materials](<https://parkitect-mod-community-docs.readthedocs.io/en/latest/tutorials/parkitect_asset_editor/material.html>): wiki. Shared 256-colour palette texture, 4 recolour slots, material list (community docs)
48. [Parkitect Mod Community docs - Custom Color](<https://parkitect-mod-community-docs.readthedocs.io/en/latest/tutorials/parkitect_asset_editor/custom_color.html>): wiki. Recolour defaults in the Asset Editor
49. [Parkitect/ParkitectAssetEditor (GitHub)](<https://github.com/Parkitect/ParkitectAssetEditor>): repo. Official modding tool, GPL-3.0
50. [Parkitect review (PC Gamer, Dec 2018)](<https://www.pcgamer.com/uk/parkitect-review/>): review. 77/100; praise and the UI/hauler criticisms
51. [Parkitect review (PC Gamer, US page)](<https://www.pcgamer.com/parkitect-review/>): review. Hauler/depot cost, employee paths hidden by hedges, Megaquarium comparison
52. [Theme park sim Parkitect is leaving Early Access (PC Gamer, Nov 2018)](<https://www.pcgamer.com/theme-park-sim-parkitect-is-leaving-early-access>): article. 1.0 date, 26-scenario branching campaign
53. [Parkitect is reviving the classic rollercoaster sim (PC Gamer, Apr 2018)](<https://www.pcgamer.com/au/parkitect-is-reviving-the-classic-rollercoaster-sim>): interview. Only the opening was readable (dev quote about adding something new)
54. [OpenCritic - Parkitect reviews](<https://opencritic.com/game/3830/-/reviews>): review. Critic blurbs and scores; 82 / 50% headline numbers without visible labels
55. [Parkitect: Deluxe Edition review (TheXboxHub, Jul 2024)](<https://www.thexboxhub.com/parkitect-deluxe-edition-review/>): review. 3/5; controller coaster builder and save bugs
56. [Parkitect: Deluxe Edition PS5 review (PlayStation Country, Jul 2024)](<https://www.playstationcountry.com/?p=23778>): review. 8/10; joypad 'bolted on', tiny text
57. [Vaporlens Steam review analysis - Parkitect](<https://vaporlens.app/app/453090/parkitect.md>): article. Weighted Steam review themes (automated aggregation; treat as indicative)
58. [Parkitect management game (Habrador blog, May 2019)](<https://blog.habrador.com/2019/05/parkitect-management-game.html>): article. A game developer's critique: tubes, opaque scenery rating, weather, pathfinding
59. [Making your park look pretty in Parkitect is going to get important (GamingOnLinux, Oct 2017)](<https://www.gamingonlinux.com/2017/10/making-your-park-look-pretty-in-parkitect-is-going-to-get-important>): article. 'Maintaining the Illusion' Kickstarter pitch wording
60. [The dream work environment (A Sound Effect interview with A Shell in the Pit)](<https://asoundeffect.com/the-dream-work-environment/>): interview. Orthographic camera audio attenuation problem and fix
61. [Steam community guide: Parkitect tips (id 2692859803)](<https://steamcommunity.com/sharedfiles/filedetails/?id=2692859803>): forum. Page rate-limited (429); only search-result snippets used (signs, staff rooms, scenery thoughts, hauler zones)
62. [Game*Spark Kickstarter news (Aug 2014)](<https://www.gamespark.jp/article/2014/08/27/51127.html>): article. Search snippet only: C$50,000 goal
63. [Parkitect Beta 5 night mode (GamingOnLinux, Apr 2018)](<https://gamingonlinux.com/2018/04/parkitect-beta-5-is-out-with-a-night-mode-that-makes-your-park-look-awesome>): article. Search snippet only: night toggle, tilt-shift
