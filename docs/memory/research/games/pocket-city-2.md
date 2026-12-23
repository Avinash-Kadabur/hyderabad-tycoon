# Pocket City 2 (and Pocket City 1 for context)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Pocket City 2 is a small, cheerful city builder for phones made by essentially one developer in Canada. You build roads and zones from above, then drop into your city as a little avatar to walk, drive and play minigames. It costs about $5 once, with no ads or in-app purchases, and critics and players like it a lot. The most important fact for us: the first Pocket City (2018) was made with Phaser, the same engine we use, wrapped as a phone app with Cordova, using hand-drawn isometric tiles. It became a hit. The sequel moved to Unity only because it went fully 3D. What makes the series great: deep but friendly systems (roads carry power and water automatically), constant small rewards (XP for every tile, frequent unlocks, quests), and cute citizens who ask for things and cheer when you help. The most useful lessons for us: (1) stay on Phaser and invest in real isometric art instead of switching engines; (2) make citizens' speech bubbles and cheers our main feedback; (3) ship undo, clear demand bars and map overlays, and test performance on cheap phones early.

## At a glance

| | |
|---|---|
| Developer | Codebrew Games Inc., Toronto, Canada. It is in effect a one-person studio: the founder was a full-time software developer who started Pocket City 1 as a side project, then went full-time on games after its success. In the 2023 TouchArcade interview (read only through search snippets) he says the team is still only him. Pocket City 1 outsourced its audio. Pocket City 2 credits a nephew as a playtester who inspired some minigames (Apple editorial). |
| Released | Pocket City 1: iOS in mid-2018. Sources disagree on the date: 26 Jun (MobyGames), 31 Jul (App Store and TouchArcade review date) and 7 Aug (RAWG). Android followed. PC and Mac releases came later (2019 and 2022 per a search summary, unconfirmed). A post-launch 'December update' added regions and policies, both unlocked at city level 28. Pocket City 2: version 1.0 on iOS dated 26 Mar 2023, Android on 8 Apr 2023, and Steam (Windows and macOS) on 30 Mar 2025. iOS versions went from 1.0 up to 1.085 (4 Feb 2025); the big content update was 1.065 in May 2024, adding Survival mode, skyscrapers, research, gamepad support and throwable items. |
| Platforms | Pocket City 1: iOS, Android, Mac and PC, plus a browser page that could only view shared cities. Pocket City 2: iPhone and iPad (iOS 13+), Android, Apple Silicon Macs, visionOS 1.0+, and Steam for Windows 10 and macOS Big Sur. It supports PlayStation, Xbox and MFi gamepads, and both portrait and landscape play. |
| Engine and tech | Pocket City 1 was built with Phaser (HTML5/JavaScript) and wrapped for app stores with Cordova. MobyGames, ModDB and Indie Hive all say so, and the developer's own 2017 work-in-progress post on the HTML5GameDevs forum confirms Phaser ('used it for a year and a half on this game'). Its isometric tiles were hand-drawn in Photoshop and placed with 'some cartesian to isometric coordinate math'. Pocket City 2 moved to Unity: SteamDB detects Unity, the Burst compiler, Steamworks.NET and cURL, and the developer says in the interview that growing comfortable with Unity led him to add bigger features. Pocket City 2 is low-poly 3D and small: 319 MB on iOS and 350 MB on PC, with minimum PC specs of 4 GB RAM and DX10. For our project, Pocket City 1 is a commercial hit made in the same engine family we use (Phaser, wrapped in Cordova). |
| Team and development time | Solo developer, with outsourced audio on Pocket City 1. Pocket City 1 had at least about 18 months in Phaser by October 2017, about 9 months before launch, so roughly 2+ years in total. Pocket City 2 was announced as a teaser in October 2020 (TouchArcade) and released in March 2023, so about 2.5 years in public development. The App Store listing id 1533709428 dates the project to 2020. After launch, Pocket City 2 got about 2 years of steady updates. |
| Business model | Premium, pay once. No ads, no in-app purchases and no timers ('No microtransactions or long wait times' in the App Store copy). Pocket City 1 launched at $4.99 (later $2.99 in some regions or listings), and Android had a limited free version. Pocket City 2 costs $4.99 / £4.99 on mobile and $6.99 on Steam (₹345 in India, ₹172 on sale in December 2026). It has no DLC and supports Family Sharing. The developer kept the sequel at the same $5 price because the original's premium sales were good and he 'didn't feel a need for microtransactions'. He wants players to feel it was worth 'at least the price of a coffee' (second-hand via search snippet). Most revenue comes from mobile. He said Pocket City 2 climbed more slowly at launch than the original did. |

## Reception

Both games are well liked by critics and players, mostly because they are full premium city builders on phones with no free-to-play tricks. Pocket City 1 got 5 stars and Game of the Week from TouchArcade, 4.5/5 from Pocket Gamer and 7.0 from Destructoid, and Kotaku called it 'a very good city-building game and a very good phone game'. Pocket City 2 got 5 stars and Game of the Week from TouchArcade, 8/10 from GamingonPhone (Mechanics 9, Graphics and Music 8, Controls and UI 8, Replayability 6, Value 9) and three positive critic reviews on Metacritic (too few for a Metascore). PC Gamer called it 'excellent' and said it 'could teach PC city builders a few tricks'. It was a 2023 Apple iPad Game of the Year finalist. Player scores: 4.5/5 from 121 ratings on the UK App Store, and 'Very Positive' on Steam (93% of 150 reviews, December 2026). Complaints are about depth in the late game, controls in Pocket City 1, and slow updates or no mod support on Steam.

**Praised**

- No microtransactions, ads or wait timers. Critics keep saying it plays like a freemium game but with none of the freemium tricks.
- Depth and accessibility balanced well: the big city-builder systems (RCI zones, services, taxes, imports and exports, disasters) without micromanagement such as power lines. In Pocket City 1, roads carry power and water.
- Touch UI: 'everything you ever want or need is never further than a couple of thumb taps away' (Kotaku, Pocket City 1).
- A 'just five more minutes' pull from fast progression, XP and quests (Pocket Gamer).
- Pocket City 2's free-roam avatar mode (walk, drive, talk to citizens, minigames) gives it a life-sim feel that PC Gamer compares to The Sims or Animal Crossing.
- Better metrics and data views in Pocket City 2, plus a research tree (GamingonPhone).
- Seasonal colour changes and the day/night cycle; the cute citizen 'Yeey!' sound when the mayor accepts a request.
- Value for money at about $5, and a small download.

**Criticised**

- Late-game repetition and replay value: once the land is unlocked and filled, it is unclear what comes next (GamingonPhone 6/10 for replayability; Pocket Gamer on Pocket City 1 says late stages become upgrade, demolish, rearrange).
- Pocket City 1 controls: road and zone placement felt fiddly, with no undo button and an awkward way to re-place starting blocks (Pocket Gamer).
- Pocket City 1 land expansion: a landlord character sells small plots that cost more each time, which feels grindy (Indie Hive).
- Pocket City 1 performance: the phone heats up, some players reported crashes, and it needed options for reduced effects, lower resolution and a 30 FPS cap.
- Pocket City 2's life-sim and social parts could have gone deeper (TouchArcade). It has no real story.
- Some players found traffic too easy to solve and asked for road types to have real trade-offs. They also missed Pocket City 1's food and resource consumption economy (one Reddit-mirror anecdote, unverified).
- Steam (2025–26): requests for Workshop and mod support, Mac heat and save bugs, a 'time stopped' bug, a top thread asking 'Is this game Dead?', and requests for more languages. No developer replies were visible.
- Little information is shown while building (Kotaku's one complaint about Pocket City 1).

## Core loop and progression

Minute to minute (overhead mode): lay roads, paint residential, commercial and industrial zones in blocks (common layouts are 4x4, sometimes 4x9), place utilities and services, and watch the R/C/I demand bars in the top right (green, blue, orange). Buildings construct over a few seconds (up to about 20 s in Pocket City 1), and many can build at once, which gives frequent small rewards. Tap citizen speech bubbles and request icons. Accepting a request makes the citizens cheer 'Yeey!'. Quests appear as a sealed-scroll icon and ask you to build X, talk to residents or chase away raccoons, paying XP and money.

XP and levels drive unlocks. Every grid square built gives XP (40 XP per square in Pocket City 2, so a 4-square police station gives 160). Buying food or books at shops gives XP boosts. Events also give XP (block parties, fireworks shows, festivals, parades), as do stopping crime, putting out fires and finishing quests. Most buildings are gated by level: hospital at level 13, hydro power at 20, large power plant at 28, water treatment at 34, parliament at 48, fusion power at 85. Pocket City 1's later update gated regions and policies at level 28.

Within a session, Pocket City 2 adds avatar mode. You drop into the 3D city to walk or drive, talk to NPCs, find loot and hidden treasures in parks, and play minigames: Rideshare Driver (score is passengers delivered before time runs out; traffic rules are optional, and you can smash fences and use turbo off truck ramps; pays about $45k and 1,000 XP), street racing, flying a plane, a fire helicopter and a police minigame. A paraglider, inspired by a famous open-world game per the interview snippet, is also mentioned. You can customise the avatar with outfits, hats and mounts, and own and decorate a home. Citizen relationships improve through encounters and events, and they unlock buildings.

Over weeks: you earn Research Points at milestones for a perk tree (Green Energy unlocks wind and solar; there are also bank income and tourism perks). Mega Projects are long, expensive builds with big city-wide payoffs, such as the Mega Mall added in 1.041. City Competitions pit you against named NPC rival towns, and beating them unlocks unique buildings (a waste power plant). You can build several cities in one region with different terrain, which boost each other's economies and can transfer money between them. Skyscrapers and building upgrades raise density.

Modes: campaign or regular (three difficulties in Pocket City 1; Easy pricing is quoted in guides), Sandbox (infinite money, all land, instant or fast build) and Survival (added May 2024). There is no hard fail state in normal play. Pressure comes from upkeep beating income, loans at about 2% daily interest, and disasters (fires, storms, tornados, crime sprees at higher levels) that can wreck districts and can also be triggered on purpose. What brings players back: dense short-term rewards (build, then XP, then unlock), a steady stream of quests and requests, and the avatar mode as a change of pace. The weak spot is the endgame once all land is filled.

## Economy and simulation

Money in. Property tax from occupied residential grids (about $4/day per grid per Android Police), income tax (on an average salary of about $100/day), and sales tax from commercial zones. All three rates are set under Stats > Cash, and each feeds a 'tax satisfaction' that affects happiness and migration (GamingonPhone). Other income: banks (free, up to 20; loan limit scales with bank count; loans up to $100k at about 2% daily interest), billboards ($500, then +$50/day), tourism (airports, hotels, Mega Projects), selling goods (a Resources tab for imports and exports), minigame payouts, and transfers between cities in a region.

Money out. Daily upkeep on zones, roads and most buildings, which guides warn can exceed income. Example costs on Easy: street road $100, dirt $10, light rail $200, power plant $10k, police or fire station $15k plus $500/day, hospital $20k plus $500/day (treats 50 patients/day; community health centre treats 10/day), landfill 30,000 kg capacity and cannot be demolished, waste incinerator 15,000 kg/day, recycling centre $250k plus $10k/day.

Simulation model. It looks mostly statistical and grid-based rather than a full agent simulation, but there is no developer write-up, so this is inferred. Roads carry power and water, and services reach 2 tiles from a road. This removes SimCity-style pipe and power-line micromanagement (in Pocket City 1 highways did not carry utilities, which created a placement puzzle). Coverage-radius services (police, fire, health, parks) must be spread out. Waste disposal is city-wide. Pocket City 2 added sewage and waste chains (drain beside water, then lagoon, then treatment plant) with a sewage warning meter. Industry creates jobs but pollutes, and homes next to industry get lower happiness and income. Happiness combines safety, environment, health, traffic congestion and taxes, and it drives growth. Supply and demand show as R/C/I bars. Pocket City 1 had a resource economy where people consumed food and buildings consumed goods; one player says it felt thinner in Pocket City 2.

Traffic is a congestion overlay that you fix with more or better roads, highways, buses, light rail, subways or 'sky rail' (unlocked by level). One player says traffic is not hard to solve. Density rises by upgrading buildings, which become taller and give more money and jobs. Skyscrapers came later.

Readability. A Stats screen with four tabs (Metrics: income, population, happiness, housing, health; Resources; Research; Cash). Map overlays for Zones, Fire/Crime coverage gaps, Traffic, Environment (pollution), Health coverage, and a Building finder. Street-level speech bubbles show citizens' complaints and requests. Seasonal colour tells you the time of year. Tick rate is not published. Time is counted in in-game days.

## Characters and agents

Design. Pocket City 1 swapped SimCity's dry advisors for named, cartoon helper characters, one per system (banking, emergency services, and so on). Examples: a quest-giving advisor and a greedy landlord who sells land plots. Kotaku notes this replaces the classic advisor panel. Citizens appear as tiny figures with speech bubbles when you zoom to street level, and you can watch crimes and fires happen live. In Pocket City 2 the citizens are low-poly 3D cartoon people. They do small life-like things (grilling burgers in their yards), make requests the mayor can accept (answered with a cheerful 'Yeey!' sound), and build relationships with you through encounters and events, which unlock buildings. There are critters with personality too: raccoons you shoo away, as a quest. The player is a customisable mayor avatar (outfits, hats, mounts, a home to decorate) who walks, drives, glides and flies around the city. Rival towns are characters at the city level (named NPC cities in competitions). The humour is light and slapstick (rideshare driving through fences, turbo ramps).

Build. Pocket City 2 is low-poly 3D in Unity. No details were found on rigging, animation counts, crowd or LOD systems, or how many agents are on screen. The small install (about 320–350 MB) and modest PC specs (4 GB RAM, DX10) suggest simple, low-poly characters shared across the city. Pocket City 1 used 2D sprites in Phaser.

Feedback role. Citizens are the game's 'UI with a face'. Speech bubbles and request icons point out problems (crime, traffic, needs). Accepting a request triggers a cute sound and animation. Quests come from characters rather than from a menu.

## Art and visuals

Pocket City 1: crisp isometric 2D tiles hand-made in Photoshop and placed with cartesian-to-isometric math in Phaser. Kotaku said it looked like a classic 1990s isometric city builder 'remade with a hi-res sheen'. Zoning is colour-coded and readable. It offered graphics options (reduced effects, lower resolution, 30 FPS cap) because it heated phones.

Pocket City 2: fully 3D, but it keeps the isometric-style overhead planning camera, then lets the camera drop to street level and third person for the avatar. The style is low-poly, bright and cartoony (Steam tags: Cartoony, Colorful, Family Friendly, Relaxing). Seasons recolour the whole city: vibrant in summer, white in winter, orange in autumn. There is a full day/night cycle, and weather and storms appear as disasters. Building variety comes from zone growth (extra residential styles and zone-size options were added in 1.027), upgrades that make buildings taller, skyscrapers, landmarks and special buildings (amusement park, university, mega mall). Hover cars came in 1.031.

Juice: construction animations with many building at once, events with their own music, festivals, parades, fireworks, and cheering citizens. It stays fast through low-poly geometry and a small asset set (319 MB). The iOS version notes list 'memory and battery optimisations' early on. The Steam version got 'updated visuals' and a larger maximum city size, which suggests mobile caps city size for performance. Mac players reported heat. GamingonPhone said the graphics 'were not upgraded'; the reviewer was probably comparing to trailers or expectations, which is ambiguous.

## UI, UX and controls

Built for touch first: Pocket City 1 was praised because everything is 'a couple of thumb taps away'. There is a build menu of categories (roads, zones, power, water, services, recreation), drag to paint roads and zones, and tap to inspect. Both portrait and landscape work. A pause button was added after launch. Pocket City 2 later added alternate vehicle controls and gamepad support, and the PC version got revised controls and UI.

Data views: the four-tab Stats screen (Metrics, Resources, Research, Cash), R/C/I demand bars always on screen, and six map overlays (Zones, Fire/Crime, Traffic, Environment, Health, Building finder). There is a sewage warning meter. Quest and request icons float over the map (a sealed scroll with a question mark).

Onboarding: a quest chain from a friendly advisor character, plus level-gated unlocks that drip-feed tools so the menu starts small. Sandbox removes the gates.

Known UX failures in Pocket City 1: no undo for roads and zones, fiddly placement, no rotation for rectangular buildings, and too little information shown while placing. Settings let players trade visuals for battery and heat.

## Audio

Pocket City 1's audio was outsourced (developer forum post). Reviewers call the music decent but not memorable, and the sound effects good. Pocket City 2's music and sound are described as minimal. Events like block parties have their own music tracks. The most-mentioned sound is the citizens' 'Yeey!' cheer when the mayor accepts a request: a small, cute voice clip used as a reward. Steam lists full audio in English only. The PC version mentions 'updated audio'. No information was found on adaptive music or ambient city soundscapes.

## How it was made

Pocket City 1 (2016–2018). A solo developer working evenings beside a day job built it in Phaser (JavaScript/HTML5), wrapped with Cordova for iOS and Android. The tiles are hand-drawn isometric art from Photoshop, positioned with cartesian-to-isometric coordinate math. Audio was outsourced. He shared progress publicly on the HTML5GameDevs forum (October 2017 WIP thread, with a GIF demo) and on social media. Other Phaser developers were surprised Phaser could look that polished in isometric. The code is closed source. The goal was 'the depth of classic desktop city builders with a modern mobile interface', iOS and Android first, PC later. After launch it got free content updates (regions, policies). Because it was a web-tech game, a browser viewer for shared cities was cheap to offer. It ran hot on phones and needed quality settings.

Pocket City 2 (about 2020–2023). It began as 'a more polished version with better graphics and new buildings'. As the developer got comfortable with Unity, the scope grew to full 3D, free-roam avatar, minigames and co-op. Many features were player requests from Pocket City 1 that were 'not possible due to technical constraints' of the original tech (interview, second-hand). Free roam was inspired by an open-world adventure game, hence the paraglider. A nephew playtested and inspired minigames. It launched premium at the same price. After launch there were about 25 iOS builds over 2 years: languages, residential styles, hover cars, police minigame, competitions, Mega Mall, Survival mode, skyscrapers, research, gamepad. Then a Steam port in March 2025 with a bigger city cap.

What it says about solo development: keep the scope tight, ship, then grow with free updates. No dev blog, GDC talk or postmortem was found. Modding is not supported, and Steam players keep asking for Workshop support.

## Standout techniques

### Infrastructure carried by roads (roads carry power and water; services reach 2 tiles from a road)

- **Why it works:** It keeps the planning puzzle (coverage, placement, cost) but removes the most tedious part of city builders: laying pipes and power lines. This is the main reason critics say it feels deep yet friendly on a phone.
- **How we could adapt it:** Make every road tile carry electricity and water automatically, with services covering N tiles from the road. Keep one or two exceptions that create interesting choices, such as an elevated expressway or flyover that carries no utilities, so players still think about where to put it.

### Dense XP-per-action progression with level-gated unlocks

- **Why it works:** Every square built gives XP (40 per tile), so even a small session moves the bar. Unlocks arrive often and keep the build menu small for beginners. Quests and events also pay XP.
- **How we could adapt it:** Give XP per tile built and per request answered, and unlock buildings and districts by level: start with basic homes and kirana-style shops, then later IT offices, metro, and landmark slots. Show the next unlock clearly. In sandbox, unlock everything.

### Citizens as the interface: speech bubbles, requests and a cheering reward sound

- **Why it works:** Problems and goals come from cute people on the map instead of spreadsheets. Accepting a request with a 'Yeey!' cheer is a tiny, cheap, very satisfying feedback loop that reviewers remember.
- **How we could adapt it:** Spawn small request bubbles over homes and shops (for example 'need a bus stop', 'too much traffic', 'want a park'). One tap accepts and turns it into a quest. Reward with an original short cheer sound, confetti or rangoli-style particles, and XP.

### Named helper characters instead of advisor panels

- **Why it works:** A quest-giving advisor and system characters (bank, emergency services, landlord) give the game personality and make onboarding feel like a conversation.
- **How we could adapt it:** Create 3–5 original local helper characters, each owning a system (money, services, traffic, culture), who deliver the tutorial and quests in short, friendly lines. Use made-up names and designs.

### Coverage and data overlays plus always-visible demand bars

- **Why it works:** R/C/I bars tell you what to build next at a glance. Overlays for crime, fire, health, traffic and pollution turn hidden stats into colours on the map. Reviewers specifically praised Pocket City 2's improved metrics.
- **How we could adapt it:** Show three demand bars (homes, shops, IT) in the HUD. Add a one-tap overlay switcher that tints tiles (coverage green to red, traffic heat, pollution) and is readable on a small screen.

### Change of pace: street-level mode and minigames

- **Why it works:** Dropping into your own city lets you enjoy what you built and adds variety, which reduces late-game boredom. Minigames give a burst of income or XP.
- **How we could adapt it:** A full 3D avatar mode is out of scope for Phaser and a hobby team. A cheap version: a 'zoom in' moment that follows one auto-rickshaw or citizen through your streets, or a simple tap-to-deliver rideshare minigame on the existing isometric map that pays money.

### Season and event recolouring for a whole-city mood

- **Why it works:** Recolouring the whole palette (summer bright, winter white, autumn orange) plus festivals and parades makes a static city feel alive without new buildings.
- **How we could adapt it:** Use palette and tint shifts in Phaser for monsoon, summer and winter, and for festival nights (lights and lamps on buildings). Run timed block-party-style events that give XP and play their own music.

### Free-update cadence after a premium launch

- **Why it works:** Small, steady updates (residential styles, new vehicles, mega projects, modes) kept reviews positive and the game visible for years without monetisation pressure.
- **How we could adapt it:** Plan the game as a small core plus a list of add-on 'content drops' (one landmark, one district style, one event each). That suits a hobby pace and gives players a reason to return to the web link.

## Pitfalls to avoid

- No undo and fiddly drag placement (Pocket City 1's biggest control complaint). Ship undo, a preview ghost with a cost label, and easy cancel from day one.
- Grindy land expansion, where plots cost more each time and stay small. If we gate map areas, make the gates feel like progress (unlock a named neighbourhood), not a tax.
- Thin endgame once all land is filled. Plan late-game goals (landmarks, mega projects, density upgrades, events) before players run out of things to do.
- Traffic too easy to solve, with road types that are only upgrades. Give transport options real trade-offs (cost, noise, utilities, space).
- Phone heating and battery drain (Pocket City 1 in Phaser on 2018 phones). Cap the frame rate (30 FPS option), render only what is visible, and add a low-quality setting from the start. Test on a cheap Android phone.
- Rectangular buildings that can't be rotated. Support rotation or square footprints.
- Too little information while building. Show what the tile will do (coverage radius, cost, upkeep) during placement.
- Scope creep from 'a more polished version' to full 3D took about 2.5 years even for an experienced solo developer. Keep our ambitions in step with a hobby schedule.
- Going quiet after launch. Steam players asked 'Is this game Dead?' and mod requests got no visible replies. Post a short public roadmap or changelog.
- Dropping a system players loved (Pocket City 1's food and goods consumption economy) in a sequel without explaining why.

## Lessons for our game

- Phaser can ship a commercial, critically praised mobile city builder: Pocket City 1 used Phaser plus Cordova with hand-drawn isometric tiles and cartesian-to-isometric math, exactly our architecture. Our 'make it nicer' step should be better 2D isometric art, not a forced engine change. Its later move to Unity was driven by its jump to 3D and free roam, not by city-building needs.
- Swap our code-drawn shapes for proper isometric sprite art, like Pocket City 1's hand-made tiles. Use free CC0 isometric packs or AI-assisted original art with a consistent palette and outline style. Keep footprints square, or support rotation.
- Make roads carry power and water automatically and give services a coverage radius from roads. This gives depth without micromanagement and suits one-finger play.
- Add XP per tile built plus level-gated unlocks, and keep the first build menu tiny. Use quests from a friendly local helper character as the tutorial.
- Make citizens the feedback system: request bubbles over buildings, accepted with one tap, with a cheerful sound and particles. This is cheap to build in Phaser and adds a lot of charm.
- Add an always-visible R/C/I-style demand bar (homes, shops, IT offices) and a one-tap overlay switcher (coverage, traffic, pollution). Readable stats are what make a sandbox satisfying.
- Build for performance on cheap phones from day one: a 30 FPS cap option, reduced-effects mode, culling of off-screen tiles, and battery-friendly idle behaviour. Pocket City 1 got heat complaints.
- Add mood cheaply: whole-city palette shifts for seasons and monsoon, a day/night tint, and festival events with their own music and lights.
- Ship undo, placement preview and cost labels before adding content.
- Plan late-game content (landmarks as mega projects, district upgrades, rival-city challenges) so the sandbox doesn't go stale once the map is full.

## Confidence and gaps

High confidence: solo developer; premium with no IAP or ads; Unity for Pocket City 2 (SteamDB plus interview snippet); Phaser for Pocket City 1 (three databases plus the developer's own forum post; Cordova comes only from Indie Hive, medium confidence); platforms, version history, store ratings and mechanics numbers from the Android Police guide (costs are for Easy difficulty and may have changed in updates).

Gaps and uncertainties: TouchArcade pages (interview and both reviews) were blocked (403/503), so interview details come only from search-engine summaries. These include the paraglider and open-world inspiration, 'price of a coffee', 'team is still only him', most revenue from mobile, features limited by the original's tech, and a slower launch than Pocket City 1. MobyGames and the Google Play page were unreadable, so there is no Android install count. Pocket City 1's exact release date varies across sources (June–August 2018), and the PC/Mac release years (2019 and 2022) are unconfirmed. The Pocket City 1 launch price was $4.99 per TouchArcade versus $2.99 per Indie Hive (probably a later price or region). Co-op conflicts: the App Store and Steam list real-time co-op with a friend, but GamingonPhone (April 2023) says there is no online play; it may have been added later or missed.

Not found: any dev blog, postmortem, GDC talk or Reddit AMA by the developer; technical details on the simulation (tick rate, agent versus statistical model; I inferred grid-based statistical); character rigging, animation, crowd/LOD tech or citizen counts; music composer or adaptive audio; Pocket City 1 Phaser performance techniques (the canvas versus WebGL question is unknown). Sales numbers are not public. All 30 calls were used. I did not read Metacritic user reviews, the Destructoid or iMore full reviews, Reddit directly, or YouTube dev videos.

## Sources

1. [(WIP)(Phaser) Pocket City - a mobile city building game (HTML5GameDevs forum, Oct 2017)](<https://www.html5gamedevs.com/topic/33199-wipphaser-pocket-city-a-mobile-city-building-game>): forum (developer post). Primary: developer confirms Phaser (~1.5 years), Photoshop iso tiles, cartesian-to-iso math, outsourced audio, closed source.
2. [Pocket City - Indie Hive review](<https://indie-hive.com/pocket-city/>): review. Tech stack Cordova/JavaScript/Phaser; Pocket City 1 features, advisor and landlord characters, performance options, criticisms.
3. [Pocket City (2018) - MobyGames](<https://www.mobygames.com/game/127433/pocket-city/>): database. Engine listed as Phaser; release date (read via search snippet; page returned 403).
4. [Pocket City - ModDB](<https://www.moddb.com/games/pocket-city>): database. Engine Phaser (via search snippet only).
5. [Pocket City 2 interview (TouchArcade, Apr 2023)](<https://toucharcade.com/2023/04/11/pocket-city-2-mobile-interview-price-legend-of-zelda-city-builder-game-future-codebrew-games/>): interview. Solo dev, side-project origin, Unity, scope growth, open-world-inspired paraglider, pricing rationale, mobile revenue share. Page blocked (403/503); read only via search snippets.
6. [Pocket City 2 review (TouchArcade)](<https://toucharcade.com/2023/04/18/pocket-city-2-review-mobile-iphone-ipad-premium-city-builder/>): review. 5 stars; wanted deeper life-sim and social parts (search snippets only; page 403).
7. [Pocket City 2 on Steam](<https://store.steampowered.com/app/3566200>): official store. Steam release 30 Mar 2025, features, min specs, 93% of 150 positive, iPad GOTY 2023 finalist, PC-specific changes.
8. [SteamDB - Pocket City 2](<https://steamdb.info/app/3566200>): database. Unity engine, Burst, Steamworks.NET detected; $6.99 price (via search snippet).
9. [Pocket City 2 - App Store (UK)](<https://apps.apple.com/gb/app/pocket-city-2/id1533709428>): official store. £4.99, no IAP, 4.5/121, 319 MB, platforms incl. visionOS, full version history 1.0 to 1.085.
10. [Apple 'Games We Love' editorial on Pocket City 2](<https://apps.apple.com/lu/ipad/story/id1680953670>): official editorial. Solo dev in Toronto, went full-time, chose fully 3D, nephew playtester, rideshare minigame, raccoons, burgers.
11. [PC Gamer - This great new city building mobile game could teach PC city builders a few tricks](<https://pcgamer.com/this-fantastic-new-city-building-mobile-game-could-teach-pc-city-builders-a-few-tricks>): article. Campaign quests, sandbox, multi-city regions with fund transfers, sharing; page truncated.
12. [Pocket City 2 game review (GamingonPhone)](<https://gamingonphone.com/reviews/pocket-city-2-game-review>): review. 8/10 with sub-scores; taxes and loans, seasons, 'Yeey!' sound, replayability concerns, says no online play (conflicts with store's co-op claim).
13. [Pocket City 2 guide (Android Police)](<https://www.androidpolice.com/pocket-city-2-guide/>): guide. Detailed costs, levels, road utilities, service capacities, XP per tile, overlays, Stats tabs.
14. [Pocket City review (Pocket Gamer, 2018)](<https://www.pocketgamer.com/pocket-city/pocket-city-review-an-addictive-city-builder-without-the-wait-time/>): review. 4.5/5; happiness factors, highways lack utilities, no undo, late-game repetition.
15. [Pocket City is a damn fine city-building game (Kotaku, 2018)](<https://kotaku.com/pocket-city-is-a-damn-fine-city-building-game-1828075635>): review. Touch UI praise, character advisors, speech bubbles at street level, comparison to a classic isometric city builder.
16. [Pocket City review (TouchArcade, 2018)](<https://toucharcade.com/2018/07/31/pocket-city-review/>): review. 5 stars, Game of the Week, $5 no IAP (search snippets only).
17. [Pocket City review (Destructoid)](<https://www.destructoid.com/review-pocket-city/>): review. 7.0 score (search snippet only).
18. [Pocket City 2 Steam discussions](<https://steamcommunity.com/app/3566200/discussions>): forum. Thread titles 2025–26: Workshop and mod requests, Mac heat and save bugs, 'Is this game Dead?'.
19. [r/PocketCity mirror](<https://lr.eu.psf.lt/r/pocketcity>): forum. One player anecdote: traffic easy, misses Pocket City 1 resource economy (search snippet; unverified).
20. [Pocket City 2 release dates (VGTimes)](<https://vgtimes.com/games/pocket-city-2/release-dates/>): database. Android release 8 Apr 2023 (search snippet).
21. [Hands-On with the Pocket City December Update (148Apps)](<https://www.148apps.com/tag/december-update/>): article. Pocket City 1 regions and policies at level 28 (search snippet).
