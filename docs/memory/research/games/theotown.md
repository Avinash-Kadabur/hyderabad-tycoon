# TheoTown

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

TheoTown is a pixel-art city builder from a tiny German studio. It came out on Android in 2015, and on iPhone and PC in 2019. You lay roads, paint home, shop and factory zones, add power, water and services, and watch a small village grow into a big city. It has over 10 million downloads, about 93% positive reviews on Steam, and went viral in Indonesia in 2026. What makes it great: it runs on very cheap phones with 1 GB of memory, it has deep classic SimCity-style systems, and players can add their own buildings through an in-game plugin store. Its weak spots are a fiddly, tap-heavy interface, a thin tutorial, some crashes, and pushy paid diamonds on mobile. Lessons for us: (1) keep the art small and light, and make the city feel alive with a few moving vehicles rather than simulating every person; (2) define buildings as data files so new Hyderabad content is easy to add; (3) give players simple demand bars, one-finger drag tools with undo, and unlocks that arrive just when a problem appears.

## At a glance

| | |
|---|---|
| Developer | blueflower, a small independent German studio (address in Aschaffenburg per blueflower.io). Stores list the developer as 'Lobby', the alias of the lead developer and co-founder, with blueflower as publisher. Its legal form appears in sources as UG (haftungsbeschraenkt) on App Store listings, GbR in a third-party disclaimer, and GmbH in the theotown.com 2026 footer, which suggests the company changed form over time (inferred). A fan wiki says two German developers founded it. The game grew out of 'The City-Project', a 2010 work-in-progress city builder whose assets were reused in TheoTown. |
| Released | Android first public alpha in April 2015 (Wikipedia gives 11 or 16 April 2015). iOS on 20 May 2019. Windows, macOS and Linux on Steam on 5 June 2019. It is still actively updated in Dec 2026: iOS v1.13.11 was 'three days ago' when fetched, and v1.13.03 (27 Nov 2026) added achievements and a 'Strike!' disaster. Wikipedia calls the 'Transportation Update' the latest major update as of mid-2026. |
| Platforms | Android (Google Play, plus APKs on GitHub for devices without Google Play), iOS/iPadOS 15+ (also visionOS), Windows, macOS and Linux via Steam. It has cross-platform online regions and multiplayer, and supports 24 interface languages (no voice). |
| Engine and tech | A custom Java codebase. The engine is not officially confirmed. The studio's GitHub hosts forks of libGDX's gdx-pay (in-app purchases, patched for iOS) and luaj (a Java Lua interpreter, 'patched for performance'), which strongly suggests libGDX plus Java plus Lua. A Wikipedia draft says jPCT on Android and libGDX on the other platforms. An old fan guide names a 'stapel2D' engine, probably outdated. Via Wikipedia, the developer said they 'did not use a framework that would have allowed [them] to bring the game to other platforms', so porting from Android to iOS and Steam was hard. Plugins are JSON 'drafts' plus PNG sprites plus optional Lua scripts. The Lua API (doc.theotown.com) has 19 modules: Array, Builder, Building, Car, City, DSA, Debug, Draft, Drawing, Dynamic, GUI, NeighborCity, Runtime, Script, TheoTown, Tile, Util, Vector, string. Install size is about 120 MB on Android and about 200 MB on iOS, plus plugins. |
| Team and development time | A very small team, most likely 2 to a few core people (exact headcount not found). The developer told Eurogamer (via Wikipedia) that development took 'about two years' before the 2015 alpha. It has had 10+ years of live updates since. Translations, plugins and much content come from the community. |
| Business model | Different on each platform. Android: free-to-play with ads and IAPs. iOS: launched in 2019 as a premium paid app per a 2019 article, but it is now 'Free, offers in-app purchases'. Singapore App Store IAPs: 100 diamonds S$3.98, 250 S$6.98, 550 S$9.98, 2,630 S$39.98; Starter Packs S$3.98 and S$5.98; Unlimited Fast Speed S$9.98; Unlimited Tunnels S$9.98; Landmarks IV and VI S$8.98 each. A tracker listed 10 US IAPs at $2.99 to $29.99 (May 2026). Steam: one-time purchase, Rs 480 list price (Rs 240 on sale, Dec 2026), described as 'no ads, no in-app purchases', all content included. Diamonds are the premium currency. You earn them from rank-ups, a 7-day 'daily delivery' gift streak (rising to 250 on day 7 and resetting if you miss a day), rewarded ads (15 per ad, max 3 per hour), and friend invites (50 each, max 5). They buy landmarks (diamonds only), special buildings (Modern Hospital 75, Main Fire Station 60, Road Authority 120, Underground Wires 100, Buyback Center 150), add-on packs (a slime-attack pack at 70, a military bundle at 420), region upload (200) and 3x speed for 10 minutes (20 diamonds or one ad). Community plugins can be unlocked with a roughly 1-minute ad or diamonds (Katadata, Jan 2026). Most of these figures come from second-hand guides. |

## Reception

Players rate it highly and its audience is large and long-lived, but critics praise it less. Steam: 'Very Positive', 93% of 1,659 English reviews; 'Overwhelmingly Positive' recently, 96% of 108 in the last 30 days (Dec 2026). The Singapore App Store shows 4.9/5 from 431 ratings. Google Play passed 10M+ downloads (Wikipedia, April 2026). TouchArcade gave it 5/5, Game of the Week (May 2019) and a place among the best mobile games of 2019, praising its 'excellent animations' but saying it can feel overwhelming at first. 148Apps gave it 3.5/5 (30 May 2019): 'an incredibly detailed game' like SimCity 2000, with 'very rough edges', including a reproducible hard lock when building a train station. It went viral in Indonesia in January 2026 through Facebook groups, streamers and Indonesia-themed plugins (national monuments, parliament-style buildings), with players using it as a political or leadership roleplay sandbox. The developer responded with splash-screen messages to Indonesian players.

**Praised**

- A huge in-game plugin library and an active creator community. This is the most-cited positive in aggregated Steam review themes.
- Runs smoothly on weak PCs and cheap phones. Android minimum is roughly Android 6/7 with 1 GB RAM; PC minimum is a Pentium, 1 GB RAM and integrated graphics.
- Charming, nostalgic pixel art and lively animations (TouchArcade).
- Deep classic SimCity-2000-style simulation: 11 happiness criteria described as an 'ever-changing puzzle', plus services, disasters, transport and regions.
- Creative freedom with a sandbox mode, and a relaxing, low-stress, 'lose track of time' feel.
- Value for money on PC (cheap, one-time purchase, no ads).
- A slow, menu-driven pace that suits mobile (148Apps).

**Criticised**

- The UI is clunky, click-heavy and 'mobile-like' on PC, with no hotkeys. Players mis-tap zones, and there was no easy way to remove a zone (one user built a road over zones to erase them).
- Bugs, freezes, crashes and save corruption, especially in large cities and with many plugins. Launch problems on macOS (including Apple Silicon), Steam Deck and Linux.
- Mobile monetisation feels aggressive or pay-to-progress: diamonds, ad timers, and landmarks and key buildings locked behind premium currency. A fan site says diamonds arrived when build times were sped up and players called it 'pay to win'.
- Traffic, pollution and service mechanics feel unrealistic or tedious. Transit routes fail to connect, and trains and ships feel unhelpful.
- Progression gating: transit stays locked until population thresholds, so it is missing when the city needs it (148Apps). The late game feels shallow and repetitive, and even hard mode is too easy.
- Weak onboarding: a short (~5 minute) tutorial with unclear hints, so players turn to outside guides and wikis.
- Missing features players ask for: diagonal zoning, trams, an automatic day/night cycle, cloud saves, Steam Workshop. Multiplayer and online regions feel restrictive (login requirements, regional coins).
- Graphics are sometimes called blocky or dated, with blurry loading screens.

## Core loop and progression

Minute to minute, the player opens the build menu (hammer icon, top left), drags roads, paints R/C/I zones in strips or rectangles (with an optional 'Add Roads' toggle that lays streets along the zone), and connects power (wires; solar, wind and river plants need no road access) and water (underground pipes cover a 4-tile radius, so lay them about 8 tiles apart). Then they watch buildings construct and grow. The RCI demand bars and money tell them what to zone next, and they fix happiness problems by adding services, parks and transit. Speed controls are pause, 1x, 2x and 3x (the API has 0 to 4, where 4 is 'ultra fast'). Pausing lets you make big changes safely before illness or disasters hit. Construction takes real time and moved buildings rebuild (moving costs about 30% of the price; demolition refunds about 50% in some cases).

In one session, the player expands into a new area, reaches the next city rank and unlocks its buildings, responds to fires, crime, disease and disasters (which players can also trigger for fun), and sets up bus or rail lines.

Over weeks: the rank ladder runs Hamlet, Village, Small Town, Town, Big Town, Large Town, Small City, City, Big City, Small Metropolis (rank 13), up to Megalopolis (rank 22). Example unlocks: landfill, small fire station and clinic at rank 1; cemetery and small police at 2; first school at 3; incinerator at 6; crematorium and SWAT at 10; prison at 13; a research HQ at 22 that unlocks research centers through upgrades. Ranks are driven by XP (the API exposes getXp/getRank). Regions are large maps (about 2.5, 10 or 40 square miles) split into sections. The first section is free, the second needs a 30-minute real-time wait, the third needs 1,000 inhabitants, and later ones must be next to an unlocked section. Neighbouring cities trade, and regions can be uploaded online to share with other players. Single stand-alone cities come in Small, Medium, Big and Huge.

Modes: Easy, Middle and Hard are money-constrained (avoid debt). Sandbox gives unlimited money and most buildings immediately (prerequisite chains still apply). The old 'free' mode was merged into sandbox. There is no story. Retention comes from a 7-day daily login gift streak, rewarded ads, achievements (added Nov 2026), new plugins, frequent updates, and sharing cities in communities. Failure is soft: debt and unhappiness, with no game-over screen found.

## Economy and simulation

Money is the 'Theon' (symbol T). Income comes from monthly taxes set separately for residential, commercial and industrial zones at 3 density levels (default 7% a month), plus 'Culture' income from landmarks and awards. Costs are building placement and upkeep. Raising taxes lowers happiness, but good services make citizens tolerate higher taxes. Diamonds are a separate premium currency, and the API supports named currencies, so plugins can add their own.

Demand works through RCI bars on an info screen. Bars above the line mean demand; below means oversupply. Higher happiness raises residential demand; a larger population raises commercial and industrial demand. The API exposes population by level (getPeople(0/1/2)), residential capacity, and commercial and industrial jobs per level. So the model is jobs versus housing per density tier, which looks statistical (aggregate counts), not individual citizens. Happiness is an average from 0 to 1 per category (park, health, transport, taxes, police, and others). 148Apps counts 11 criteria in four groups: resources (energy, water, waste, funeral), services (fire, health, police, education), lifestyle (taxes, parks, sports, religion, environment, culture) and transportation. The API docs warn that per-type happiness is expensive to compute and should not be queried every frame, a hint that it is computed on demand or in batches.

Time: 30-day months and 12-month years, with a fraction-of-day value used for animation.

Services use coverage radii and need road access. Emergency calls (fire, crime, illness) send vehicles over roads, so pavements or broken roads block them. Waste is handled by landfills (which must be emptied manually), incinerators or recycling. Deaths need cemeteries or crematoriums.

Transport covers roads, highways, buses, rail, airports, ships and tunnels, with vehicle and route management. countCars() counts active cars and trains, which suggests real moving vehicles on the road graph. A left-hand-traffic setting exists, which matters for India. A Dec 2026 update made pathfinding faster. An unofficial guide claims induced demand and that parked or stopping cars block arterials; this is unverified.

Readability comes from the RCI bars, coloured tiles for power coverage (blue powered, red unpowered), info panels for budget and RCI, and happiness by category. Players still say demand, taxes and unlocks are confusing and traffic feels unrealistic.

## Characters and agents

I found little evidence of individual citizen characters. People seem to exist mainly as aggregate population counts by wealth or density level, not named agents with thoughts. I could not confirm whether pedestrians are drawn.

The visible 'characters' are vehicles. Cars and trains travel on the networks (countCars). Buses, planes and ships run routes, with ship animations moddable since v1.13.11 and airplanes sellable since v1.13.07. Emergency vehicles (fire, police, ambulance, SWAT) drive to incidents, which shows on screen that a service is working.

Humour and personality come from disasters and packs, not from people: a slime-attack pack, UFO threats from the military pack, a 'Strike!' disaster (Nov 2026), a weather machine IAP. Splash screens carry the developer's own chatty messages, such as greetings to the Indonesian community in 2026. That gives the studio a personal voice in place of an advisor mascot.

On the build side, everything is 2D pixel-art sprites with frame animation. Because cars and people are not individually simulated, the game stays cheap enough for 1 GB RAM phones.

Feedback to the player comes from vehicles responding to calls, buildings visibly constructing and levelling up, and coloured overlay tiles. No advisor character was found.

## Art and visuals

2.5D isometric pixel art in the SimCity 2000 tradition. It sits on a fixed-angle tile grid with terrain heights (heightmap import and terrain tools), animated water (custom water is supported) and biomes. The art is hand-drawn sprites, with buildings picked at random per zone and density level. Huge variety comes from thousands of community plugin buildings, including real-world landmarks (Big Ben, Eiffel Tower, Statue of Liberty officially; Indonesian monuments via plugins).

Players love the pixel art for its charm and nostalgia, but some call it blocky or dated and complain of eye strain and blurry loading screens. TouchArcade singled out the animations: moving traffic, trains, planes, ships and construction.

Night mode is a manual toggle in settings (per a 2020 developer reply), not a day/night cycle. Some buildings have no lit night sprites, and players still ask for an automatic cycle. Plugin makers have built 'time of day' buildings. A weather machine is sold as an IAP; no full weather system was confirmed.

It stays fast because of the pixel art itself: small 2D sprites with no 3D, a fixed isometric camera, and a small install (Android about 120 MB). Minimum PC spec is 1 GB RAM with Intel integrated graphics. Dec 2026 patches note faster loading, drawing and pathfinding. Performance still drops in very large maps and with many plugins. Tile pixel size not confirmed.

## UI, UX and controls

Build menu: a hammer icon (top left) opens categories such as Transport (roads, rail, bus, airports), Zones (R/C/I in normal and dense versions, plus farms and harbours) and Supply (power, water, waste). Zoning is drag-to-paint, as a strip or rectangle, with an 'Add Roads' option. Zoned lots grow random buildings; you can bulldoze one to re-roll it or place a specific building by hand. Buildings can be moved for a fee (about 30%) and are then rebuilt.

Data views: RCI demand bars (three-bar button), a tax tab per zone, a budget screen, happiness by category, and coloured overlay tiles for power. Plugins can open these screens (INFO_BUDGET, INFO_RCI) and add their own GUI elements; the Tree Planter tool is an official UI plugin example.

Notifications: toasts and emergency calls.

Time bar: pause, 1x, 2x, 3x (3x for 10 minutes costs diamonds or an ad, or buy 'Unlimited Fast Speed').

Onboarding: a short tutorial of about 5 minutes plus hints. Players say it is not enough and lean on fan guides and wikis.

Mobile-specific: a slow, menu-driven pace suits touch (148Apps), plugins can be browsed in-game by category, popularity and recency with search and ratings (they apply after a reload), and it works offline.

Pain points: click-heavy menus, accidental zone taps with no easy delete-zone tool, no hotkeys on PC, and some info shown unclearly (the developers have since improved building-info clarity).

Not found: undo, pinch and drag specifics, or one-handed play design.

## Audio

Very little documentation. The studio publishes 'all the music that is used by TheoTown' in a public GitHub repo (three numbered music folders; composer, licence and track count not visible from the page). Steam lists no audio localisation. Review summaries rarely mention sound; one notes soothing background music that suits relaxing play. A Dec 2026 patch mentions 'sound stability' fixes. No evidence of adaptive music or detailed ambient or feedback-sound design was found. Treat this as a gap.

## How it was made

Origins: grew from 'The City-Project' (a 2010 YouTube work-in-progress), reusing its assets. About two years of development to the 2015 Android alpha (Eurogamer interview, via Wikipedia).

Tech: a custom Java codebase, likely libGDX. The studio forked gdx-pay for iOS IAPs and luaj 'patched for performance'. Not choosing a cross-platform framework at first made porting to iOS and Steam hard, which took 4 years (2015 to 2019).

Modding: plugins live in TheoTown/plugins/<folder> and use JSON 'drafts' with a unique id and a type (building, road, script, and others), PNG sprites, and Lua scripts with callbacks such as script:init() and script:update(). Global libraries include Drawing, GUI, Debug.toast and Debug.info. One script can attach to many drafts. City data available to scripts includes money, income, taxes, population, jobs, happiness, rank and XP, date, speed and left-side traffic. There is an in-game plugin store, a forum Plugin Showcase, a plugin creation guide, 'Plugin Creator tools', and third-party visual plugin builders.

Process: live updates every few days to weeks (iOS 1.13.03, .07, .09, .10 and .11 all in Nov to Dec 2026), with fixes driven by community feedback ('players first' on the studio site). Translations are community-sourced (24 languages; GitHub contributions being phased out). APKs are published on GitHub for regions without Google Play, which matters for emerging markets. Online regions use servers, and a reported Jan 2026 Indonesian surge strained logins.

No GDC talk or formal postmortem was found.

## Standout techniques

### A data-driven content format (JSON drafts plus PNG sprites plus small Lua hooks) that the core game itself uses, and that is opened to players through an in-game plugin store

- **Why it works:** Thousands of community buildings and landmarks give endless variety that a 2-person team could never draw. Local communities localise the game themselves, as Indonesian players did with national monuments, which fed its 2026 viral wave. Plugins are the most-praised feature on Steam.
- **How we could adapt it:** Define every building, zone tier and landmark in our Phaser game as a JSON entry (id, footprint, sprite key, cost, unlock rank, service radius, effects), never hard-coded. That lets the AI assistant add Hyderabad content by adding data, and leaves the door open to user-made packs later (for example neighbourhood packs for Old City or Gachibowli-style areas).

### Tiny 2D pixel-art isometric sprites, plus aggregate (statistical) citizens, plus a modest number of animated vehicles

- **Why it works:** It runs on 1 GB RAM Android phones and integrated graphics with a roughly 120 MB install, which made it go viral in a price-sensitive market. Vehicles moving to emergencies give life and feedback without simulating each person.
- **How we could adapt it:** Keep the population as counts per zone tier, and show 'life' with a capped pool of pooled sprites (autos, buses, scooters, a few pedestrians) that are just cosmetic. Use one texture atlas and frame animation. Target 1 GB RAM devices and measure.

### Rank ladder with named city tiers that unlock service buildings

- **Why it works:** Clear, frequent goals ('reach Town to unlock the fire station'), with a named title as the reward. The ladder paces how much the player has to learn.
- **How we could adapt it:** Use our own tier names (for example basti, mohalla, town, city, metro). Unlock landmarks and IT parks at tiers. Avoid TheoTown's mistake of gating the fix (transit) far behind the problem (traffic).

### RCI demand bars plus per-category happiness breakdown plus coloured coverage tiles

- **Why it works:** Turns a hidden model into simple 'what should I build next' signals and a checklist of what is wrong.
- **How we could adapt it:** Show three always-visible demand bars (homes, shops, IT offices) and a tap-to-open 'why are people unhappy' list with icons. On mobile, make each item tappable so it jumps to the matching build tool.

### Drag-to-zone strips or rectangles with an auto-road option

- **Why it works:** One gesture lays out a whole block with its access roads, which cuts tap count on touch screens.
- **How we could adapt it:** Add one-finger drag zoning with an 'add road edge' toggle and a live cost preview before release, plus a clear erase-zone tool, which TheoTown players lacked.

### Sections of a large map unlocked by milestones (first free, second by timer, third at 1,000 people)

- **Why it works:** Keeps early maps small (cheaper to simulate and less overwhelming) and makes expansion feel like a reward.
- **How we could adapt it:** Start in one Hyderabad district and unlock neighbouring districts (Old City, then Secunderabad, then HITEC-style IT belt) by population or landmarks, so each chunk loads only when needed.

### Left/right-side traffic setting and region-specific content

- **Why it works:** Lets players in left-driving countries feel at home, at low cost.
- **How we could adapt it:** Make left-hand traffic the default for our India setting, with Indian vehicle types and signage in made-up brand names.

## Pitfalls to avoid

- Click-heavy, menu-deep UI. The top UI complaint is that it is clunky and needs too many taps. Keep core tools one tap from the main screen and offer undo.
- No easy way to erase or edit zones, so players mis-tap and cannot fix it. Always ship an erase tool and an undo.
- Gating the solution far behind the problem: transit locked until high population while traffic already hurts. Unlock fixes when the need appears.
- A thin tutorial (about 5 minutes) with unclear hints, so players rely on outside wikis. Teach in context, one system at a time, at the moment it is unlocked.
- Pay-to-progress monetisation on mobile (premium currency for landmarks and key services, ad timers of 3 ads per hour, region upload fees) creates 'pay to win' resentment. If we ever monetise, keep it optional and cosmetic, and never lock core city services.
- Building on a framework that could not easily target other platforms cost about 4 years to reach iOS and PC. We already use Phaser, a web stack with Capacitor-style wrappers, so keep it that way.
- Late-game shallowness, repetition and too-easy difficulty. Plan mid- and late-game goals (landmark chains, district specialisation).
- Stability: hard locks (the train station bug), save corruption, and crashes in big cities or with many plugins. Use autosave with backups, cap map size, and measure performance on low-end phones.
- No automatic day/night and buildings without night sprites. If we add night, every sprite needs a night version or a lighting overlay.
- Online features with heavy login or server requirements frustrate players and can buckle under sudden viral spikes. Stay offline-first.

## Lessons for our game

- Treat 1 GB RAM Android phones as our target device. TheoTown's light pixel art and small install were a named reason it went viral in Indonesia in 2026, a market similar to India.
- Switch to a small, consistent isometric sprite style (pixel art or flat vector) with frame animation. Moving vehicles and construction animations create the 'nicer, alive' feel more cheaply than realism.
- Make all content data-driven (JSON definitions for buildings, landmarks, zone tiers and unlocks). That lets the AI assistant add Hyderabad buildings quickly and allows content packs later.
- Simulate population as counts per zone and tier, and use a capped pool of cosmetic vehicles and walkers for life. Never simulate every citizen on mobile.
- Give the player always-visible demand bars and a per-category happiness breakdown, with each issue linked to the build tool that fixes it.
- Use a named rank ladder of our own Hyderabad-flavoured tiers to pace unlocks. Unlock each fix (transit, water, police) when its problem first appears, not long after.
- Grow the map in unlockable districts to keep early play focused and simulation cheap on phones.
- Make one-finger drag zoning with auto-roads, plus erase and undo, first-class. TheoTown's biggest complaints are UI friction and accidental taps.
- Default to left-hand traffic and Indian vehicle types such as autos, buses and two-wheelers, with made-up brand names.
- Ship small, frequent updates and give the developer a friendly voice (splash or loading-tip messages). It builds community cheaply.

## Confidence and gaps

I used all 30 searches and page reads.

High confidence: release dates, platforms, Steam price and scores, App Store IAPs, the plugin and Lua architecture, the City API fields, and the Indonesian 2026 virality.

Medium confidence: the engine. libGDX plus luaj is inferred from GitHub forks, not officially stated; Wikipedia-draft and fan sources conflict (jPCT, stapel2D).

Second-hand or possibly outdated: the rank ladder, diamond earning rates and costs, region section rules, and tax default (from Level Winner and a fan site); the Eurogamer interview quotes (read only through Wikipedia; the original was not retrieved); and the review themes from Vaporlens (an AI aggregator).

Not found or not confirmed:
- Exact team size and company history.
- How the traffic simulation works internally (agents versus statistics, tick rate). Cars appear to be real moving vehicles but citizens appear to be aggregate counts; this is unconfirmed.
- Whether pedestrians are drawn.
- Tile and sprite pixel sizes.
- Music composer, style and licence.
- Detailed touch gestures (pinch, drag, undo).
- Tutorial structure.
- Current Android-specific ad and IAP setup (the Google Play page did not load).
- What the 2026 'Transportation Update' changed.
- Whether a GDC talk or postmortem exists (none found).

Several pages did not load: the official forum FAQ (redirect loop), the fandom history page (HTTP 402), TouchArcade (HTTP 503) and Google Play (truncated). Prices are from the Singapore App Store and the Indian Steam store in Dec 2026 and vary by region.

## Sources

1. [TheoTown - Wikipedia](<https://en.wikipedia.org/wiki/TheoTown>): wiki. Developer, release dates, Eurogamer interview quotes (two years of development, porting difficulty, name origin), TouchArcade and 148Apps reception, 10M+ downloads, Indonesia 2026.
2. [TheoTown on Steam](<https://store.steampowered.com/app/1084020/TheoTown/>): official. Price (Rs 480, Rs 240 on sale Dec 2026), 'no ads, no IAP', review scores (93% of 1,659; 96% of 108 recent), system requirements, 24 languages, cross-platform multiplayer.
3. [TheoTown official site](<https://theotown.com>): official. Feature list, links to forum, plugin showcase and Lua API; blueflower GmbH footer.
4. [blueflower studio site](<https://blueflower.io/>): official. Small independent German studio, players-first philosophy, offline play and plugin system.
5. [TheoTown Lua API - Introduction](<https://doc.theotown.com/topics/00-intro.md.html>): official. Plugin folder, JSON drafts, Lua callbacks (init, update), Drawing and Debug libraries.
6. [TheoTown Lua API - index](<https://doc.theotown.com/>): official. List of 19 API modules.
7. [TheoTown Lua API - City module](<https://doc.theotown.com/modules/City.html>): official. Reveals simulation data: population by level, jobs, taxes per RCI level, happiness categories (expensive to compute), rank and XP, calendar, speeds 0-4, left-side traffic, countCars.
8. [TheoTown-Team GitHub organisation](<https://github.com/TheoTown-Team>): repo. Forks of gdx-pay (libGDX IAP) and luaj (patched for performance), the music repo, the TreePlanterTool plugin example, and Android APK releases.
9. [TheoTown-Team/music](<https://github.com/TheoTown-Team/music>): repo. All in-game music published; README details not visible.
10. [TheoTown on the App Store (Singapore)](<https://apps.apple.com/sg/app/theotown/id1459639864>): official. Free with IAP; IAP list and prices; 4.9/5 (431 ratings); version history for Nov-Dec 2026.
11. [148Apps TheoTown review](<https://www.148apps.com/reviews/theotown-review/>): review. 3.5/5 (May 2019): detailed simulation, 11 happiness criteria, train-station hard lock, transit gated by population.
12. [Gurugamer: TheoTown is the premium city builder you've always wanted](<https://gurugamer.com/mobile-games/theotown-is-the-premium-city-builder-that-youve-always-wanted-3504>): article. 2019: iOS launched as premium while Android was F2P with ads and IAP.
13. [Level Winner TheoTown beginner's guide](<https://www.levelwinner.com/theotown-beginners-guide-tips-tricks-strategies/>): article. Second-hand: rank ladder and unlocks, diamond earning and costs, region sections, modes, zoning, power and water radii, taxes.
14. [Tips for TheoTown (fan site) - IAPs and About](<https://sites.google.com/site/tipsfortheotown/iaps>): wiki. Fan site, no longer updated: IAPs buy buildings, ranks, money and triple speed; diamonds tied to faster build times.
15. [Vaporlens TheoTown review summary](<https://vaporlens.app/app/1084020/theo_town.md>): article. Likely AI-generated aggregation of Steam reviews; used only for recurring praise and complaint themes.
16. [Steam discussion on sandbox/free mode](<https://steamcommunity.com/app/1084020/discussions/0/2963922521573625265>): forum. Via search snippet: developer says the free mode was merged into sandbox.
17. [Steam discussion on night mode](<https://steamcommunity.com/app/1084020/discussions/0/1639788130269944234>): forum. Via search snippet: night mode is a manual setting (2020); some buildings lack lights.
18. [Katadata: Viral di Indonesia, bagaimana spesifikasi game TheoTown?](<https://katadata.co.id/amp/lifestyle/varia/69656c167f885/viral-di-indonesia-bagaimana-spesifikasi-game-theotown>): article. 13 Jan 2026: minimum specs (Android 6/7, 1 GB RAM), storage sizes, plugins unlocked by ~1-minute ad or diamonds.
19. [Katadata: 7 fakta viralnya game TheoTown](<https://katadata.co.id/amp/lifestyle/varia/6964be066cf3f/7-fakta-viralnya-game-theotown-yang-sedang-ramai-dimainkan-player-indonesia/>): article. 12 Jan 2026: reasons for the Indonesian viral wave, local landmark plugins, Facebook community, developer splash-screen messages.
20. [TheoTown traffic guide (unofficial)](<https://theotown.pages.dev/posts/theotown-traffic-guide>): article. Search snippet only; unverified claims about induced demand and parked cars blocking roads.
